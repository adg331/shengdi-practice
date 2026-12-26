#!/usr/bin/env python3
"""Build and validate the published bank, preserving published ID order.

sources: subjects.js -> banks/<subject>.json; banks/shared.json; banks/question-order.json
outputs: bank.json and the three generated JSON blocks in index.html; append required paper assets to sw.js.
By default --check only; --write explicitly updates generated files after all validation passes.
"""
import argparse
import hashlib
import json
from pathlib import Path
import re
import sys
import unicodedata

ROOT = Path(__file__).resolve().parents[1]
REGISTRY = re.compile(r"const SUBJECTS\s*=\s*Object\.freeze\((\[[\s\S]*?\])\.map\(Object\.freeze\)\);")
CACHE_LIST = re.compile(r"const FILES=(\[[\s\S]*?\]);")
SAFE_ID = re.compile(r"[A-Za-z0-9_-]+\Z")
SEMESTERS = {"七上", "七下", "八上", "八下", "九上", "九下"}


class BankError(ValueError):
    pass


def require(condition, message):
    if not condition:
        raise BankError(message)


def unique_object(pairs):
    value = {}
    for key, item in pairs:
        require(key not in value, f"duplicate JSON object key: {key}")
        value[key] = item
    return value


def parse(text):
    return json.loads(text, object_pairs_hook=unique_object, parse_constant=lambda x: (_ for _ in ()).throw(BankError(f"invalid JSON constant {x}")))


def read_json(path):
    return parse(path.read_text(encoding="utf-8"))


def pretty(value):
    return json.dumps(value, ensure_ascii=False, indent=2, allow_nan=False) + "\n"


def compact(value):
    return json.dumps(value, ensure_ascii=False, separators=(",", ":"), allow_nan=False)


def safe_script_json(value):
    # Protect HTML's raw-text script parser without changing ordinary '<' characters.
    return re.sub(r"<(?=/?script\b|!--)", lambda _: r"\u003c", compact(value), flags=re.I)


def normalized(value):
    return "".join(unicodedata.normalize("NFKC", str(value or "")).split())


def content_fingerprint(q):
    # Option order is deliberately ignored for detecting duplicate question content.
    # Different visual source regions are not assumed to contain identical figures.
    visual = (q.get("paper"), q.get("qpage"), q.get("number")) if q.get("requiresFigure") or q.get("optionImage") or q.get("optionMissing") else None
    fields = [q["subject"], q["type"], normalized(q["prompt"]),
              sorted(normalized(o) for o in q["options"]), normalized(q.get("material")),
              q.get("materialTable"), q.get("image"), visual]
    return hashlib.sha256(compact(fields).encode("utf-8")).hexdigest()


def validate_question(q, subject, papers):
    require(isinstance(q, dict), f"{subject}: question must be an object")
    ident = q.get("id")
    require(isinstance(ident, str) and ident.strip() == ident and 0 < len(ident) <= 150, f"{subject}: invalid question ID {ident!r}")
    require(q.get("subject") == subject, f"{ident}: subject must be {subject}")
    for field in ("topic", "prompt", "source", "kind"):
        require(isinstance(q.get(field), str) and q[field].strip(), f"{ident}: missing or empty {field}")
    typ, opts, answer = q.get("type"), q.get("options"), q.get("answer")
    require(typ in ("single", "multi", "fill"), f"{ident}: unsupported question type {typ!r}")
    require(isinstance(opts, list) and all(isinstance(o, str) for o in opts), f"{ident}: invalid options")
    if typ == "fill":
        require(opts == [] and "answer" in q and answer is None, f"{ident}: fill must use empty options and null answer")
        require(bool(q.get("reference") or q.get("apage")), f"{ident}: fill needs a textual reference or answer-page reference")
    else:
        require(len(opts) == 4, f"{ident}: exactly four option positions required")
        require(type(answer) is int and (0 <= answer <= 3 if typ == "single" else 1 <= answer <= 15), f"{ident}: invalid answer encoding")
        # OCR gaps/figure options are only allowed if the original paper is linked and the problem is explicitly marked.
        if len(set(opts)) != 4 or any(not o.strip() for o in opts):
            require(q.get("paper") and (q.get("optionImage") or q.get("optionMissing")) and q.get("textStatus"), f"{ident}: incomplete or repeated options must carry a marked original-paper reference")
    if subject == "英语":
        require(q.get("skillCategory") in ("词形变换", "重点短语", "典型句式", "语法专项"), f"{ident}: invalid English skill category")
        require(isinstance(q.get("knowledgePoint"), str) and q["knowledgePoint"].strip(), f"{ident}: missing knowledge point")
        if q["skillCategory"] == "词形变换":
            family = q.get("wordFamily")
            require(isinstance(family, list) and 3 <= len(family) <= 30 and all(isinstance(x, dict) and isinstance(x.get("word"), str) and x["word"].strip() and isinstance(x.get("description"), str) and x["description"].strip() for x in family), f"{ident}: invalid word family")
            words = [x["word"].lower() for x in family]
            require(len(set(words)) == len(words), f"{ident}: duplicate word family entry")
            target = q.get("reference") if typ == "fill" else opts[answer] if typ == "single" else None
            require(isinstance(target, str) and target.lower() in words, f"{ident}: answer missing from word family")
            require(typ in ("single", "fill") and (typ != "fill" or "grading" in q), f"{ident}: word formation needs single choice or exact fill grading")
        if q["skillCategory"] == "重点短语":
            require(typ == "single" and "grading" not in q, f"{ident}: key phrases must use single-choice grading")
            require(isinstance(q.get("phraseMeaning"), str) and q["phraseMeaning"].strip(), f"{ident}: missing phrase meaning")
            require(q.get("phraseExerciseType") in ("语境短语选择", "固定搭配选择", "易混短语辨析", "中英文释义选择"), f"{ident}: invalid phrase exercise type")
            require(isinstance(q.get("explanation"), str) and q["explanation"].strip(), f"{ident}: missing phrase explanation")
    if "grading" in q:
        require(subject == "英语" and typ == "fill", f"{ident}: grading is limited to English fill")
        g = q["grading"]
        require(isinstance(g, dict) and g.get("mode") == "exact" and type(g.get("caseSensitive")) is bool, f"{ident}: invalid exact grading contract")
        accepted = g.get("accepted")
        require(isinstance(accepted, list) and 1 <= len(accepted) <= 10 and all(isinstance(a, str) and re.fullmatch(r"[A-Za-z]+(?:[-' ][A-Za-z]+)*", a) for a in accepted), f"{ident}: invalid accepted answers")
        norm = accepted if g["caseSensitive"] else [a.lower() for a in accepted]
        require(len(set(norm)) == len(norm), f"{ident}: duplicate accepted answers")
        require(q.get("reference") == accepted[0] and q["prompt"].count("____") == 1 and not q.get("paper"), f"{ident}: exact grading needs matching reference and one blank")
    if "grade" in q:
        require(type(q["grade"]) is int and q["grade"] in (7, 8, 9), f"{ident}: invalid grade")
    if "semester" in q:
        require(q["semester"] in SEMESTERS, f"{ident}: invalid semester")
        if "grade" in q:
            require(q["grade"] == {"七": 7, "八": 8, "九": 9}[q["semester"][0]], f"{ident}: grade/semester mismatch")
    if q.get("paper"):
        require(q["paper"] in papers, f"{ident}: unknown original paper {q['paper']}")
        p = papers[q["paper"]]
        lo, hi = q.get("qpage"), q.get("qend")
        require(type(lo) is int and type(hi) is int and p["start"] <= lo <= hi <= p["end"], f"{ident}: invalid question page range")
        if q.get("apage") is not None:
            lo, hi = q.get("apage"), q.get("aend")
            require(p.get("afile") and type(lo) is int and type(hi) is int and p["astart"] <= lo <= hi <= p["aend"], f"{ident}: invalid answer page range")
    elif q.get("apage") is not None:
        raise BankError(f"{ident}: answer page without original paper")
    if q.get("image"):
        require(isinstance(q["image"], str) and re.fullmatch(r"data:image/(?:png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+", q["image"], flags=re.I), f"{ident}: image must be an embedded supported image")
    return ident


def paper_paths(papers):
    require(isinstance(papers, dict), "papers must be an object")
    paths = set()
    for paper_id, p in papers.items():
        require(isinstance(p, dict), f"paper {paper_id}: invalid metadata")
        for field in ("title", "file", "source"):
            require(isinstance(p.get(field), str) and p[field].strip(), f"paper {paper_id}: missing {field}")
        require(p.get("qfile"), f"paper {paper_id}: missing qfile")
        for file_key, start_key, end_key in (("qfile", "start", "end"), ("afile", "astart", "aend")):
            f = p.get(file_key)
            if not f:
                require(p.get(start_key) is None and p.get(end_key) is None, f"paper {paper_id}: page range without {file_key}")
                continue
            lo, hi = p.get(start_key), p.get(end_key)
            require(isinstance(f, str) and SAFE_ID.fullmatch(f), f"paper {paper_id}: unsafe asset folder")
            require(type(lo) is int and type(hi) is int and 1 <= lo <= hi <= 2000, f"paper {paper_id}: invalid {file_key} page range")
            for n in range(lo, hi + 1):
                paths.add(f"./assets/{f}/{n:03d}.webp")
    return paths


def registry(root):
    match = REGISTRY.search((root / "subjects.js").read_text(encoding="utf-8"))
    require(match is not None, "subjects.js must retain its JSON registry literal")
    subjects = parse(match.group(1))
    require(isinstance(subjects, list) and subjects, "empty subject registry")
    ids, names = set(), set()
    for s in subjects:
        require(isinstance(s, dict), "invalid subject configuration")
        ident, name = s.get("id"), s.get("name")
        require(isinstance(ident, str) and SAFE_ID.fullmatch(ident) and ident not in ids, f"invalid/duplicate subject ID: {ident}")
        require(isinstance(name, str) and name.strip() and name not in names and name != "全部", f"invalid/duplicate subject name: {name}")
        require(s.get("questionBank") == f"banks/{ident}.json", f"{ident}: questionBank must be banks/{ident}.json")
        ids.add(ident)
        names.add(name)
    return subjects


def assemble(root):
    subjects = registry(root)
    shared = read_json(root / "banks/shared.json")
    require(isinstance(shared, dict) and set(shared) == {"papers", "description", "dedupmap"}, "shared.json must contain papers, description and dedupmap")
    papers, description, aliases = shared["papers"], shared["description"], shared["dedupmap"]
    require(isinstance(description, str) and description.strip(), "missing bank description")
    required_assets = paper_paths(papers)
    by_id, hashes, counts = {}, {}, {}
    for s in subjects:
        data = read_json(root / s["questionBank"])
        require(isinstance(data, dict) and set(data) == {"subject","questions"} and data["subject"] == s["name"] and isinstance(data["questions"], list), f"{s['questionBank']}: invalid subject bank")
        counts[s["name"]] = len(data["questions"])
        for q in data["questions"]:
            ident = validate_question(q, s["name"], papers)
            require(ident not in by_id, f"duplicate question ID: {ident}")
            h = content_fingerprint(q)
            require(h not in hashes, f"possible duplicate question content: {ident} / {hashes.get(h)}; review manually, never delete published IDs automatically")
            by_id[ident], hashes[h] = q, ident
    require(isinstance(aliases, dict), "dedupmap must be an object")
    for old, mapping in aliases.items():
        require(old not in by_id and isinstance(mapping, dict) and mapping.get("id") in by_id, f"invalid or shadowed alias: {old}")
        c = mapping.get("choiceMap")
        require(c is None or (isinstance(c, list) and len(c) == 4 and all(type(x) is int for x in c) and sorted(c) == [0, 1, 2, 3]), f"invalid alias choice map: {old}")
    order = read_json(root / "banks/question-order.json")
    require(isinstance(order, list) and all(isinstance(x, str) for x in order) and len(set(order)) == len(order), "invalid/duplicate question order")
    missing = [ident for ident in order if ident not in by_id]
    require(not missing, f"ordered questions missing from source banks: {', '.join(missing[:8])}")
    seen = set(order)
    order += [ident for ident in by_id if ident not in seen]
    return {"questions": [by_id[ident] for ident in order], "papers": papers, "description": description, "dedupmap": aliases}, order, counts, required_assets


def generated(root):
    bank, order, counts, required_assets = assemble(root)
    html = (root / "index.html").read_text(encoding="utf-8")
    for script_id, key in (("builtin", "questions"), ("papers", "papers"), ("dedupmap", "dedupmap")):
        pattern = re.compile(r'(<script type="application/json" id="' + script_id + r'">)([\s\S]*?)(</script>)')
        require(len(list(pattern.finditer(html))) == 1, f"missing or duplicate embedded bank block: {script_id}")
        html = pattern.sub(lambda m: m[1] + safe_script_json(bank[key]) + m[3], html, count=1)
    sw = (root / "sw.js").read_text(encoding="utf-8")
    match = CACHE_LIST.search(sw)
    require(match is not None, "Service Worker cache manifest not found")
    cached = parse(match[1])
    require(isinstance(cached, list) and all(isinstance(x, str) for x in cached) and len(set(cached)) == len(cached), "invalid/duplicate Service Worker cache paths")
    for name in sorted(required_assets):
        require((root / name).is_file(), f"original paper image missing: {name}")
    missing = sorted(required_assets - set(cached))
    if missing:
        sw = sw[:match.start(1)] + compact(cached + missing) + sw[match.end(1):]
    outputs = {"bank.json": pretty(bank), "index.html": html, "banks/question-order.json": pretty(order), "sw.js": sw}
    return outputs, bank, counts, len(required_assets), len(missing)


def write_atomic(path, content):
    temp = path.with_name(path.name + ".tmp")
    temp.write_text(content, encoding="utf-8")
    temp.replace(path)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--write", action="store_true", help="Update the validated generated files (append new IDs/assets only)")
    mode.add_argument("--check", action="store_true", help="Check generated outputs are current; default")
    args = parser.parse_args()
    try:
        outputs, bank, counts, asset_count, added = generated(ROOT)
        drift = [p for p, value in outputs.items() if (ROOT / p).read_text(encoding="utf-8") != value]
        if drift and not args.write:
            raise BankError("generated outputs out of date: " + ", ".join(drift) + "; run python3 scripts/build_bank.py --write, review changes, and bump SW cache version if runtime changes")
        for p in drift:
            write_atomic(ROOT / p, outputs[p])
        print("PASS bank build: " + " / ".join(f"{name} {count}" for name, count in counts.items()) +
              f"; {len(bank['questions'])} questions; {len(bank['papers'])} original papers; {len(bank['dedupmap'])} aliases; {asset_count} original-paper images")
        print("Updated: " + ", ".join(drift) if drift else "Generated outputs are byte-identical.")
        if added:
            print(f"Appended {added} paper assets; bump CACHE version in sw.js before release.")
        return 0
    except (BankError, OSError, ValueError, TypeError, KeyError) as exc:
        print(f"BANK BUILD FAILED: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
