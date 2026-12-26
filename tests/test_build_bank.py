#!/usr/bin/env python3
"""Regression tests for the modular bank builder, using only synthetic data."""
import copy
import importlib.util
import json
from pathlib import Path
import tempfile
import unittest
import sys

sys.dont_write_bytecode = True
spec = importlib.util.spec_from_file_location("bank_builder", Path(__file__).resolve().parents[1] / "scripts/build_bank.py")
builder = importlib.util.module_from_spec(spec)
spec.loader.exec_module(builder)


class BuilderTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        (self.root / "banks").mkdir()
        self.subjects = [
            {"id": "biology", "name": "生物", "enabled": True, "questionBank": "banks/biology.json"},
            {"id": "history", "name": "历史", "enabled": False, "questionBank": "banks/history.json"},
        ]
        (self.root / "subjects.js").write_text("const SUBJECTS = Object.freeze(" + json.dumps(self.subjects, ensure_ascii=False) + ".map(Object.freeze));", encoding="utf-8")
        self.bio = {"id":"TEST-BIO", "subject":"生物","topic":"合成知识点","prompt":"合成选择题甲", "type":"single","options":["甲","乙","丙","丁"],"answer":0,"source":"合成测试","kind":"测试"}
        self.his = {**self.bio, "id":"TEST-HIS","subject":"历史","prompt":"合成历史选择题"}
        self.shared = {"papers":{}, "description":"合成测试题库", "dedupmap":{}}
        self.put("banks/biology.json", {"subject":"生物","questions":[self.bio]})
        self.put("banks/history.json", {"subject":"历史","questions":[self.his]})
        self.put("banks/shared.json", self.shared)
        self.put("banks/question-order.json", ["TEST-HIS","TEST-BIO"])
        self.put("bank.json", {})
        (self.root / "index.html").write_text('''<script type="application/json" id="builtin">[]</script>
<script type="application/json" id="papers">{}</script>
<script type="application/json" id="dedupmap">{}</script>''', encoding="utf-8")
        (self.root / "sw.js").write_text('const FILES=["./","./index.html"];', encoding="utf-8")

    def put(self, path, val):
        (self.root / path).write_text(builder.pretty(val), encoding="utf-8")

    def add(self, *qs):
        self.put("banks/history.json", {"subject":"历史","questions":[self.his, *qs]})

    def test_generate_order_and_append_new_id(self):
        new = {**self.his, "id":"TEST-HIS-NEW","prompt":"合成历史新题"}
        self.add(new)
        outputs, bank, counts, _, _ = builder.generated(self.root)
        self.assertEqual([q["id"] for q in bank["questions"]], ["TEST-HIS","TEST-BIO","TEST-HIS-NEW"])
        self.assertEqual(json.loads(outputs["banks/question-order.json"]), ["TEST-HIS","TEST-BIO","TEST-HIS-NEW"])
        self.assertEqual(counts, {"生物":1,"历史":2})
        self.assertEqual(json.loads(outputs["bank.json"]), bank)
        for path, value in outputs.items():
            (self.root / path).write_text(value, encoding="utf-8")
        self.assertEqual(builder.generated(self.root)[0], outputs)

    def test_duplicate_id_rejected(self):
        self.add({**self.his,"prompt":"不同内容但 ID 相同"})
        with self.assertRaisesRegex(builder.BankError, "duplicate question ID"):
            builder.assemble(self.root)

    def test_duplicate_content_even_if_options_reordered(self):
        self.add({**self.his, "id":"TEST-HIS-NEW","options":["乙","甲","丙","丁"],"answer":1})
        with self.assertRaisesRegex(builder.BankError, "possible duplicate question content"):
            builder.assemble(self.root)

    def test_answer_encoding_and_subject_rejected(self):
        self.add({**self.his,"id":"TEST-HIS-NEW","prompt":"新题","answer":4})
        with self.assertRaisesRegex(builder.BankError, "invalid answer encoding"):
            builder.assemble(self.root)
        self.add({**self.his,"id":"TEST-HIS-NEW","prompt":"新题","subject":"生物"})
        with self.assertRaisesRegex(builder.BankError, "subject must be 历史"):
            builder.assemble(self.root)

    def test_missing_published_id_rejected(self):
        self.put("banks/biology.json", {"subject":"生物","questions":[]})
        with self.assertRaisesRegex(builder.BankError, "ordered questions missing"):
            builder.assemble(self.root)

    def test_orphan_alias_rejected(self):
        self.put("banks/shared.json", {**self.shared,"dedupmap":{"OLD":{"id":"MISSING","choiceMap":None}}})
        with self.assertRaisesRegex(builder.BankError, "invalid or shadowed alias"):
            builder.assemble(self.root)

    def test_missing_and_uncached_original_asset(self):
        self.put("banks/shared.json", {**self.shared,"papers":{"HIS-1":{"title":"合成原卷","file":"synthetic.pdf","source":"测试","qfile":"HIS-1","start":1,"end":1,"afile":None,"astart":None,"aend":None}}})
        self.his.update(paper="HIS-1",qpage=1,qend=1)
        self.add()
        with self.assertRaisesRegex(builder.BankError, "original paper image missing"):
            builder.generated(self.root)
        asset = self.root / "assets/HIS-1/001.webp"
        asset.parent.mkdir(parents=True)
        asset.touch()  # Only tests path existence, not image decoding.
        outputs, _, _, count, added = builder.generated(self.root)
        self.assertEqual(count,1)
        self.assertEqual(added,1)
        self.assertIn("./assets/HIS-1/001.webp", outputs["sw.js"])

    def test_fill_reference_and_script_safe(self):
        self.add({**self.his,"id":"TEST-FILL","type":"fill","prompt":"合成填空 </script>","options":[],"answer":None,"reference":"合成答案"})
        outputs, _, _, _, _ = builder.generated(self.root)
        self.assertIn(r"\u003c/script>", outputs["index.html"])
        self.assertNotIn("合成填空 </script>", outputs["index.html"])
        self.add({**self.his,"id":"TEST-FILL","type":"fill","prompt":"合成填空","options":[],"answer":None})
        with self.assertRaisesRegex(builder.BankError, "fill needs"):
            builder.assemble(self.root)

    def test_english_grading(self):
        q = {**self.his, "id":"ENG-TEST", "subject":"英语", "type":"fill",
             "prompt":"The ____ (organize) is helpful.", "options":[], "answer":None,
             "skillCategory":"词形变换", "knowledgePoint":"organize",
             "wordFamily":[{"word":word, "description":"test"} for word in ["organize","organization","organized"]],
             "reference":"organization", "grading":{"mode":"exact","accepted":["organization","organisation"],"caseSensitive":False}}
        builder.validate_question(q, "英语", {})
        for grading in [
            {"mode":"exact","accepted":[],"caseSensitive":False},
            {"mode":"exact","accepted":["organization","ORGANIZATION"],"caseSensitive":False},
            {"mode":"exact","accepted":["organization"],"caseSensitive":0},
            {"mode":"fuzzy","accepted":["organization"],"caseSensitive":False},
            {"mode":"exact","accepted":["organization "],"caseSensitive":False},
        ]:
            with self.subTest(grading=grading), self.assertRaises(builder.BankError):
                builder.validate_question({**q, "grading":grading}, "英语", {})
        for overrides in [{"prompt":"____ and ____"}, {"reference":"organisation"}, {"skillCategory":"invalid"}, {"wordFamily":[]}, {"grading":None}]:
            with self.subTest(overrides=overrides), self.assertRaises(builder.BankError):
                builder.validate_question({**q, **overrides}, "英语", {})
        with self.assertRaisesRegex(builder.BankError, "limited to English"):
            builder.validate_question({**q, "subject":"历史"}, "历史", {})

    def test_english_phrase_contract(self):
        q = {**self.his, "id":"ENG-PH-TEST", "subject":"英语", "type":"single",
             "prompt":"Please wait ____ me.", "options":["for","of","at","with"], "answer":0,
             "skillCategory":"重点短语", "knowledgePoint":"wait for",
             "phraseMeaning":"等待", "phraseExerciseType":"固定搭配选择",
             "explanation":"wait for + 等待对象。"}
        builder.validate_question(q, "英语", {})
        for override in [{"phraseMeaning":""}, {"phraseExerciseType":"填空"}, {"explanation":""},
                         {"type":"fill","options":[],"answer":None,"reference":"for"}]:
            with self.subTest(override=override), self.assertRaises(builder.BankError):
                builder.validate_question({**q, **override}, "英语", {})

    def test_duplicate_json_key_rejected(self):
        with self.assertRaisesRegex(builder.BankError, "duplicate JSON object key"):
            builder.parse('{"id":1,"id":2}')


if __name__ == "__main__":
    unittest.main(verbosity=2)
