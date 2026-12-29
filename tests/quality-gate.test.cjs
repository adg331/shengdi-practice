const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm"),assert=require("node:assert/strict");
const root=path.resolve(__dirname,".."),html=fs.readFileSync(path.join(root,"index.html"),"utf8");
const nodes={};for(const id of ["builtin","papers","dedupmap"]){nodes["#"+id]={textContent:html.match(new RegExp('<script type="application/json" id="'+id+'">([\\s\\S]*?)</script>'))[1]}}
nodes["#main"]={innerHTML:""};
const events={},storage=new Map(),dialogs=[],audioCalls=[];
let fixed=Date.parse("2026-12-29T08:00:00Z");
class Clock extends Date{constructor(...a){super(...(a.length?a:[fixed]))}static now(){return fixed}}
class FakeAudio{constructor(src){this.src=src;this.currentTime=0}play(){audioCalls.push(this.src);return Promise.resolve()}pause(){}}
function dialog(){const handlers={},status={textContent:""};return {open:false,innerHTML:"",setAttribute(k){if(k==="open")this.open=true},showModal(){this.open=true},close(){this.open=false;handlers.close?.()},remove(){const i=dialogs.indexOf(this);if(i>=0)dialogs.splice(i,1)},addEventListener(k,fn){handlers[k]=fn},querySelector(){return status}}}
const document={querySelector:s=>nodes[s]||null,querySelectorAll:()=>[],createElement:()=>dialog(),body:{appendChild:d=>dialogs.push(d)},addEventListener:(k,fn)=>(events[k]||=[]).push(fn)};
const ctx={Date:Clock,console,document,window:{scrollTo:()=>{}},Audio:FakeAudio,localStorage:{getItem:k=>storage.has(k)?storage.get(k):null,setItem:(k,v)=>storage.set(k,v)},syncSchedule:()=>{},syncMini:()=>"",syncPanel:()=>"",syncBinding:null,confirm:()=>true};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root,"subjects.js"),"utf8"),ctx);
vm.runInContext(fs.readFileSync(path.join(root,"rewards.js"),"utf8"),ctx);
const script=html.match(/<script>\s*"use strict";([\s\S]*?)<\/script>/)[1].replace(/load\(\)\.then\(\(\)=>\{if\(migrateState\(\)\)save\(\);syncInit\(\);render\(\)\}\);/,"");
vm.runInContext(script,ctx);
const run=s=>vm.runInContext(s,ctx);
function click(data){const b={dataset:data,disabled:false};for(const fn of events.click)fn({target:{dataset:data,closest:s=>s==="button"||s==="[data-reward]"&&data.reward?b:null}})}
/* V18: synthetic records only; verify independent quality-selection and reward contracts. */
const clone=x=>JSON.parse(JSON.stringify(x));
const bank=JSON.parse(fs.readFileSync(path.join(root,'bank.json'),'utf8')).questions;
const statusHold=new Set(['ocr_check','partial','source_check','original_only']);
const expected=bank.filter(q=>statusHold.has(q.textStatus)||(q.type==='fill'&&!(typeof q.reference==='string'&&q.reference.trim()))).map(q=>q.id).sort();
assert.deepEqual(clone(run('builtin.filter(q=>!practiceEligible(q)).map(q=>q.id).sort()')),expected);
assert.equal(run('questionBank().length'),bank.length);
const repaired=bank.filter(q=>/^PAPER-22-地理II-02[123]$/.test(q.id));
assert.equal(repaired.length,3);
for(const [i,q] of repaired.entries()){
  assert.equal(q.textStatus,'manual_checked');assert.equal(q.type,'fill');assert.equal(q.answer,null);
  assert.ok(q.reference&&q.fillScope&&q.requiresFigure);assert.equal(q.qpage,27);assert.equal(q.apage,37);
  assert.equal(q.prompt.match(/____/g).length,[6,4,6][i]);
  assert.equal(q.grading,undefined,"Previously self-graded fill must remain self-graded");
}
// V19: reviewed original papers and answers; the number of visible blanks must
// agree with the scope. Previously held IDs are eligible and still self-graded.
const batches=[
  ["PAPER-12-",{"031":5,"032":6,"033":5,"065":8,"066":8}],
  ["PAPER-18-",{"031":5,"032":5,"033":4,"034":4}],
  ["PAPER-30-",{"031":5,"032":3,"033":4,"034":5}],
  ["PAPER-32-",{"031":5,"032":4,"033":5,"034":5}],
  ["PAPER-34-",{"031":5,"032":3,"033":5,"034":4}],
  ["PAPER-36-",{"031":5,"032":5,"033":4,"034":5}],
  ["PAPER-22-地理III-",{"031":9,"032":8,"033":5,"034":2}]
];
let v19Count=0;
for(const [prefix,counts] of batches) for(const [suffix,count] of Object.entries(counts)){
  const id=prefix+suffix,q=bank.find(q=>q.id===id);
  assert.ok(q,id);assert.equal(q.textStatus,"manual_checked",id);
  assert.equal(q.type,"fill",id);assert.equal(q.answer,null,id);
  assert.deepEqual(q.options,[],id);assert.equal(q.grading,undefined,id);
  assert.match(q.textOrigin,/对照原卷第.*页图像逐项核对/);
  assert.match(q.answerOrigin,/原卷参考答案第.*页/);
  assert.ok(q.reference.trim(),id);
  assert.equal(q.prompt.match(/____/g).length,count,id);
  assert.ok(q.fillScope.includes("共"+count+"空"),id);
  assert.equal(run('practiceEligible(builtin.find(q=>q.id==='+JSON.stringify(id)+'))'),true,id);
  assert.equal(run('needsSelfGrade(builtin.find(q=>q.id==='+JSON.stringify(id)+'))'),true,id);
  v19Count++;
}
assert.equal(v19Count,29);
assert.ok(expected.includes("PAPER-12-034"),"Source answer for question 34(3) is absent; keep held until verified.");
// V20: previously held scanned-paper and recent district exam fills. Do not
// change their ID or grading; source/answer evidence, blank count and UI matter.
const v20Batches=[
  ["PAPER-01-",{"026":5,"027":3,"028":3,"029":5,"030":5}],
  ["PAPER-00-",{"026":4}],
  ["PAPER-22-生物I-",{"026":6,"027":6,"028":5,"029":4,"030":6,"031":6,"032":5}],
  ["PAPER-22-生物II-",{"026":13,"027":6,"028":8,"029":3,"030":6,"031":6}],
  ["PAPER-22-地理I-",{"026":2,"027":6,"028":5,"029":5,"030":4,"031":8}],
  ["PAPER-22-地理II-",{"024":5,"025":5,"026":4,"027":4,"029":6,"030":8}],
  ["PAPER-33-",{"031":6,"032":7}],
  ["PAPER-35-",{"031":7,"032":5}]
];
let v20Count=0;
for(const [prefix,counts] of v20Batches) for(const [suffix,count] of Object.entries(counts)){
  const id=prefix+suffix,q=bank.find(q=>q.id===id);
  assert.ok(q,id);assert.equal(q.textStatus,"manual_checked",id);
  assert.equal(q.type,"fill",id);assert.equal(q.answer,null,id);
  assert.deepEqual(q.options,[],id);assert.equal(q.grading,undefined,id);
  assert.match(q.textOrigin,/对照原卷第.*页图像逐项核对/);
  assert.match(q.answerOrigin,/原卷参考答案第.*页/);
  assert.ok(q.reference.trim(),id);
  assert.equal(q.prompt.match(/____/g).length,count,id);
  assert.ok(q.fillScope.includes("共"+count+"空"),id);
  assert.equal(run('practiceEligible(builtin.find(q=>q.id==='+JSON.stringify(id)+'))'),true,id);
  assert.equal(run('needsSelfGrade(builtin.find(q=>q.id==='+JSON.stringify(id)+'))'),true,id);
  v20Count++;
}
assert.equal(v20Count,35);
assert.ok(bank.filter(q=>/^PAPER-33-03[12]$/.test(q.id)).every(q=>!q.material),"Cross-question OCR residue removed");
const qReflex=bank.find(q=>q.id==="PAPER-22-生物I-029");
assert.match(qReflex.fillScope,/原答案中和原图标号不符/);
assert.match(qReflex.reference,/神经中枢.*效应器.*神经冲动.*脊髓/);
// V21: remaining source-verified fill questions; preserve self-grading, reject
// the four with unavailable or conflicting evidence.
const v21Batches=[
  ["PAPER-16-",{"029":4,"030":6,"031":3,"032":5}],
  ["PAPER-20-",{"031":5,"033":5,"034":5}],
  ["PAPER-21-",{"031":5,"032":4,"033":4,"034":5}],
  ["PAPER-22-生物III-",{"021":3,"022":6,"023":3,"024":5,"025":4}],
  ["PAPER-14-",{"031":8,"032":8}],
  ["PAPER-24-",{"031":4,"032":5}],
  ["PAPER-25-",{"031":6,"032":5}],
  ["PAPER-26-",{"031":6,"032":4}],
  ["PAPER-27-",{"031":7}],
  ["PAPER-28-",{"031":3,"032":2}],
  ["PAPER-29-",{"031":6,"032":4}],
  ["TERM26-03-",{"026":9,"027":7,"028":10,"029":5}]
];
let v21Count=0;
for(const [prefix,counts] of v21Batches) for(const [suffix,count] of Object.entries(counts)){
  const id=prefix+suffix,q=bank.find(q=>q.id===id);
  assert.ok(q,id);assert.equal(q.textStatus,"manual_checked",id);
  assert.equal(q.type,"fill",id);assert.equal(q.answer,null,id);
  assert.deepEqual(q.options,[],id);assert.equal(q.grading,undefined,id);
  assert.match(q.textOrigin,/对照原卷第.*页图像逐项核对/);
  assert.match(q.answerOrigin,/原卷参考答案第.*页/);
  assert.ok(q.reference.trim(),id);
  assert.equal(q.prompt.match(/____/g).length,count,id);
  assert.ok(q.fillScope.includes("共"+count+"空"),id);
  assert.equal(run('practiceEligible(builtin.find(q=>q.id==='+JSON.stringify(id)+'))'),true,id);
  assert.equal(run('needsSelfGrade(builtin.find(q=>q.id==='+JSON.stringify(id)+'))'),true,id);
  v21Count++;
}
assert.equal(v21Count,33);
for(const id of ["PAPER-12-034","PAPER-20-032","PAPER-22-生物III-026","PAPER-27-032"]) {
  assert.ok(expected.includes(id),id+" must remain held until conflicting or missing evidence is resolved");
}
assert.match(bank.find(q=>q.id==="PAPER-16-031").fillScope,/呼吸作用与呼吸过程混淆/);
assert.match(bank.find(q=>q.id==="TERM26-03-027").prompt,/地势特征：____/);
// V22: source-verified multiple-choice text, exact historic answer encoding and
// option position; no blanks, placeholders, or missing option flags.
const v22Batches=[
  ["PAPER-00-",{"008":"A","009":"C","010":"C","011":"B","012":"D","013":"A","014":"C","015":"D","016":"B","017":"A","018":"C","019":"D","020":"C","021":"D","022":"A","023":"B","024":"B","025":"D"}],
  ["PAPER-01-",{"005":"D","006":"C","007":"B","008":"D","009":"C","010":"B","011":"C","012":"B","014":"B","015":"D","016":"C","017":"A","018":"C","019":"D","020":"C","022":"B","023":"C","024":"B","025":"B"}],
  ["PAPER-04-",{"013":"D","080":"CD"}],
  ["PAPER-18-",{"020":"A"}]
];
let v22Count=0;
for(const [prefix,answers] of v22Batches) for(const [suffix,letters] of Object.entries(answers)){
  const id=prefix+suffix,q=bank.find(q=>q.id===id);
  assert.ok(q,id);assert.equal(q.textStatus,"manual_checked",id);
  assert.equal(q.type,letters.length===1?"single":"multi",id);
  const code=letters.length===1?letters.charCodeAt(0)-65:[...letters].reduce((bits,c)=>bits|(1<<(c.charCodeAt(0)-65)),0);
  assert.equal(q.answer,code,id);assert.equal(q.grading,undefined,id);
  assert.equal(q.options.length,4,id);assert.ok(q.options.every(o=>typeof o==="string"&&o.trim()),id);
  assert.ok(!q.optionMissing?.length&&!q.optionImage,id);
  assert.match(q.textOrigin,/对照原卷第.*页图像逐项核对/);
  assert.match(q.answerOrigin,/原卷参考答案第.*页/);
  assert.equal(run('practiceEligible(builtin.find(q=>q.id==='+JSON.stringify(id)+'))'),true,id);
  assert.equal(run('needsSelfGrade(builtin.find(q=>q.id==='+JSON.stringify(id)+'))'),false,id);
  v22Count++;
}
assert.equal(v22Count,40);
for(const id of ["PAPER-02-062","PAPER-04-020","PAPER-04-031","PAPER-01-013","PAPER-01-021"]) {
  assert.ok(expected.includes(id),id+" missing option or problematic original wording: must stay held");
}
assert.deepEqual(bank.find(q=>q.id==="PAPER-00-008").options,["①③","③④","①②","②④"]);
assert.match(bank.find(q=>q.id==="PAPER-00-011").material,/河西走廊/);
assert.match(bank.find(q=>q.id==="PAPER-00-014").material,/年平均气温14℃以上/);
assert.match(bank.find(q=>q.id==="PAPER-01-015").options[3],/⑤表示含碳的有机物/);
assert.match(bank.find(q=>q.id==="PAPER-04-080").material,/白天｜33｜33\n晚上｜12｜22/);
run('globalThis.choiceSample=builtin.find(q=>q.id==="PAPER-00-008");start([choiceSample],"QA")');
assert.match(nodes['#main'].innerHTML,/节约粮食/);assert.match(nodes['#main'].innerHTML,/①③/);
assert.ok(!nodes['#main'].innerHTML.includes('原文待核对'));assert.ok(!/<img\b/.test(nodes['#main'].innerHTML));
run('selected=choiceSample.answer;submit()');
assert.equal(run('state.attempts[0].id'),"PAPER-00-008");assert.equal(run('state.attempts[0].correct'),true);
assert.equal(run('state.attempts[0].self'),false);
run('state.attempts=[];globalThis.multiSample=builtin.find(q=>q.id==="PAPER-04-080");start([multiSample],"QA")');
assert.match(nodes['#main'].innerHTML,/白天｜33｜33/);assert.match(nodes['#main'].innerHTML,/晚上｜12｜22/);
run('selected=multiSample.answer;submit()');assert.equal(run('state.attempts[0].choice'),12);
assert.equal(run('state.attempts[0].correct'),true);
run('state.attempts=[]');

// V23: restored choices from the three 2021 pre-exam biology papers.
const v23Batches=[
  [
    "PAPER-22-生物I-",
    {
      "001": "C",
      "002": "A",
      "003": "C",
      "004": "C",
      "005": "C",
      "006": "A",
      "007": "B",
      "008": "C",
      "009": "C",
      "010": "B",
      "011": "B",
      "012": "D",
      "013": "D",
      "015": "A",
      "017": "C",
      "018": "D",
      "019": "B",
      "020": "A",
      "021": "A",
      "022": "A",
      "023": "D",
      "024": "C",
      "025": "D"
    }
  ],
  [
    "PAPER-22-生物II-",
    {
      "001": "A",
      "002": "B",
      "004": "A",
      "005": "D",
      "006": "B",
      "008": "A",
      "009": "D",
      "010": "B",
      "011": "C",
      "012": "A",
      "013": "B",
      "014": "C",
      "015": "C",
      "016": "C",
      "018": "B",
      "019": "C",
      "021": "B",
      "022": "D",
      "024": "A",
      "025": "C"
    }
  ],
  [
    "PAPER-22-生物III-",
    {
      "005": "C",
      "006": "B",
      "007": "B",
      "008": "D",
      "010": "B",
      "013": "B",
      "014": "D",
      "015": "A",
      "016": "B",
      "017": "C",
      "018": "D",
      "020": "D"
    }
  ]
];

let v23Count=0;
for(const [prefix,answers] of v23Batches) for(const [suffix,letter] of Object.entries(answers)){
  const id=prefix+suffix,q=bank.find(q=>q.id===id);
  assert.ok(q,id);assert.equal(q.textStatus,"manual_checked",id);
  assert.equal(q.type,"single",id);assert.equal(q.answer,letter.charCodeAt(0)-65,id);
  assert.equal(q.grading,undefined,id);assert.equal(q.options.length,4,id);
  assert.ok(q.options.every(o=>typeof o==="string"&&o.trim()),id);
  assert.ok(!q.optionMissing?.length&&!q.optionImage,id);
  assert.match(q.textOrigin,/对照原卷第.*页图像逐项核对/);
  assert.match(q.answerOrigin,/原卷参考答案第.*页/);
  assert.equal(run('practiceEligible(builtin.find(q=>q.id==='+JSON.stringify(id)+'))'),true,id);
  assert.equal(run('needsSelfGrade(builtin.find(q=>q.id==='+JSON.stringify(id)+'))'),false,id);
  v23Count++;
}
assert.equal(v23Count,55);
const v23Held=["PAPER-22-生物I-014","PAPER-22-生物I-016","PAPER-22-生物II-003","PAPER-22-生物II-007","PAPER-22-生物II-017","PAPER-22-生物II-020","PAPER-22-生物II-023","PAPER-22-生物III-009","PAPER-22-生物III-011","PAPER-22-生物III-019"];
for(const id of v23Held) assert.ok(expected.includes(id),id+" source issue must remain held");
assert.deepEqual(bank.find(q=>q.id==="PAPER-22-生物I-010").options,["②④","①②④","②③","①③④"]);
assert.equal(bank.find(q=>q.id==="PAPER-22-生物I-023").requiresFigure,true);
assert.match(bank.find(q=>q.id==="PAPER-22-生物III-008").material,/温度｜37℃｜37℃｜37℃｜0℃｜100℃/);
assert.deepEqual(bank.find(q=>q.id==="PAPER-22-生物II-022").options,["图A","图B","图C","图D"]);
run('globalThis.v23Sample=builtin.find(q=>q.id==="PAPER-22-生物II-022");start([v23Sample],"QA")');
assert.match(nodes['#main'].innerHTML,/图D/);assert.ok(!/<img\b/.test(nodes['#main'].innerHTML));
click({act:'toggleOriginal'});assert.match(nodes['#main'].innerHTML,/assets\/22\/008\.webp/);
click({view:'paper',delta:'1'});assert.match(nodes['#main'].innerHTML,/assets\/22\/009\.webp/);
run('selected=v23Sample.answer;submit()');assert.equal(run('state.attempts[0].id'),"PAPER-22-生物II-022");
assert.equal(run('state.attempts[0].correct'),true);assert.equal(run('state.attempts[0].self'),false);
run('state.attempts=[]');


// V24: original-source geography choice review, with retained image labels and shared stems.
const v24Batches=[
  [
    "PAPER-22-地理I-",
    {
      "001": "A",
      "002": "B",
      "003": "B",
      "004": "B",
      "005": "B",
      "006": "D",
      "007": "D",
      "020": "A",
      "021": "C",
      "022": "B",
      "023": "B",
      "024": "C"
    }
  ],
  [
    "PAPER-22-地理II-",
    {
      "008": "A",
      "009": "A",
      "010": "C",
      "011": "D",
      "012": "B",
      "013": "D",
      "014": "C",
      "015": "B",
      "016": "D",
      "017": "C",
      "018": "C",
      "019": "D",
      "020": "B"
    }
  ],
  [
    "PAPER-22-地理III-",
    {
      "012": "C",
      "013": "C",
      "014": "D",
      "015": "D",
      "016": "A",
      "017": "A",
      "018": "B",
      "019": "B",
      "021": "C",
      "022": "D",
      "023": "A",
      "024": "C",
      "025": "D",
      "026": "A",
      "027": "D",
      "028": "C",
      "029": "D",
      "030": "C"
    }
  ]
];

let v24Count=0;
for(const [prefix,answers] of v24Batches) for(const [suffix,letter] of Object.entries(answers)){
  const id=prefix+suffix,q=bank.find(q=>q.id===id);
  assert.ok(q,id);assert.equal(q.textStatus,"manual_checked",id);
  assert.equal(q.type,"single",id);assert.equal(q.answer,letter.charCodeAt(0)-65,id);
  assert.equal(q.grading,undefined,id);assert.equal(q.options.length,4,id);
  assert.ok(q.options.every(o=>typeof o==="string"&&o.trim()),id);
  assert.ok(!q.optionMissing?.length&&!q.optionImage,id);
  assert.match(q.textOrigin,/对照原卷第.*页图像逐项核对/);
  assert.match(q.answerOrigin,/原卷参考答案第.*页/);
  assert.equal(run('practiceEligible(builtin.find(q=>q.id==='+JSON.stringify(id)+'))'),true,id);
  assert.equal(run('needsSelfGrade(builtin.find(q=>q.id==='+JSON.stringify(id)+'))'),false,id);
  v24Count++;
}
assert.equal(v24Count,43);
for(const id of ["PAPER-22-地理I-008","PAPER-22-地理I-019","PAPER-22-地理I-025","PAPER-22-地理III-020"]){
  assert.ok(expected.includes(id),id+" original ambiguity or inconsistent answer must stay held");
}
assert.equal(bank.find(q=>q.id==="PAPER-22-地理I-001").material,bank.find(q=>q.id==="PAPER-22-地理I-002").material);
assert.equal(bank.find(q=>q.id==="PAPER-22-地理I-002").requiresFigure,true);
assert.deepEqual(bank.find(q=>q.id==="PAPER-22-地理II-015").options,["①②","②③","③④","①④"]);
assert.deepEqual(bank.find(q=>q.id==="PAPER-22-地理II-019").options,["陇海—京广","陇海—宝成","陇海—京九","陇海—京沪"]);
assert.match(bank.find(q=>q.id==="PAPER-22-地理III-015").material,/32\.6%.*16\.6%.*13\.5%.*15\.7%.*21\.6%/);
assert.match(bank.find(q=>q.id==="PAPER-22-地理III-030").material,/2015年10月29日/);
run('globalThis.v24Sample=builtin.find(q=>q.id==="PAPER-22-地理II-008");start([v24Sample],"QA")');
assert.match(nodes['#main'].innerHTML,/图A/);assert.ok(!/<img\b/.test(nodes['#main'].innerHTML));
click({act:'toggleOriginal'});assert.match(nodes['#main'].innerHTML,/assets\/22\/025\.webp/);
run('selected=v24Sample.answer;submit()');
assert.equal(run('state.attempts[0].id'),"PAPER-22-地理II-008");assert.equal(run('state.attempts[0].correct'),true);
assert.equal(run('state.attempts[0].self'),false);
run('state.attempts=[]');

const q23=repaired.find(q=>q.id.endsWith('023'));
assert.match(q23.material,/2\.5亿美元/);assert.match(q23.prompt,/阿尔卑斯山峰/);assert.match(q23.reference,/冰岛.*大西洋.*欧盟.*发达.*C、B/);
assert.ok(!/BAW|SLANG|原卷（4）为简答/.test(q23.prompt));
run('globalThis.repaired=builtin.filter(q=>/^PAPER-22-地理II-02[123]$/.test(q.id))');
assert.equal(run('repaired.every(practiceEligible)'),true);
assert.equal(run('repaired.every(q=>needsSelfGrade(q))'),true);
run('start([repaired[2]],"QA")');
assert.match(nodes['#main'].innerHTML,/共6空/);assert.match(nodes['#main'].innerHTML,/2\.5亿美元/);
assert.ok(!/<img\b/.test(nodes['#main'].innerHTML));assert.ok(!nodes['#main'].innerHTML.includes('冰岛、大西洋'));
click({act:'toggleOriginal'});assert.match(nodes['#main'].innerHTML,/assets\/22\/027\.webp/);
click({act:'toggleOriginal'});run('selected="冰岛；大西；欧盟；发达；C；B";submit()');assert.match(nodes['#main'].innerHTML,/冰岛、大西洋/);
click({self:'1'});assert.equal(run('state.attempts.length'),1);assert.equal(run('state.attempts[0].id'),q23.id);assert.equal(run('state.attempts[0].self'),true);
// Synthetic quarantined questions in the full bank, separate from the published catalog.
run([
'state.attempts=[];globalThis.held1={...repaired[0],id:"QA-HOLD-OCR",textStatus:"ocr_check",prompt:"乱码 QA-GARBLED",topic:"QA-quality-only"};',
'globalThis.held2={...repaired[1],id:"QA-HOLD-NO-REF",textStatus:"source_text",reference:" ",topic:"QA-quality-only"};',
'globalThis.regular=builtin.find(q=>q.subject==="地理"&&q.type==="single"&&practiceEligible(q));',
'state.imported=[held1,held2];globalThis.event=(q,correct,time)=>({id:q.id,choice:qtype(q)==="fill"?"QA":0,correct,time,self:qtype(q)==="fill"});',
'globalThis.old=Date.now()-86400000;',
'for(let i=0;i<10;i++)state.attempts.push(event(held1,false,old+i));',
'state.attempts.push(event(held2,false,old+20),event(regular,false,old+30));',
'globalThis.sel=()=>session.items.map(id=>questionBank().find(q=>q.id===id));'
].join('\n'));
assert.equal(run('practiceEligible(held1)'),false);assert.equal(run('practiceEligible(held2)'),false);
assert.equal(run('practiceEligible({...held1,textStatus:"source_check"})'),false);
assert.equal(run('practiceEligible({...held1,textStatus:"partial"})'),false);
assert.equal(run('practiceEligible({...held1,textStatus:"original_only"})'),false);
assert.equal(run('practiceEligible({...held1,textStatus:"manual_checked"})'),true);
assert.equal(run('practiceEligible({...regular,textStatus:"figure_options"})'),true);
assert.equal(run('progress().get(held1.id).reviewScore'),20);
assert.ok(run('wrongItems("全部",false).some(q=>q.id===held1.id)'));
assert.equal(run('practiceMix([held1,held2,regular],20).length'),1);
const total=run('questionBank().length');
assert.equal(total,bank.length+2);
// In all automatic pickers, even a very high-priority held item is never selected.
for(const [group,subjects] of [["english",["英语"]],["combined",["生物","地理"]],["history",["历史"]]]){
  click({act:'daily',dailyGroup:group});
  assert.equal(run('session.items.length'),20);assert.equal(run('sel().every(practiceEligible)'),true);
  assert.equal(run('sel().every(q=>'+JSON.stringify(subjects)+'.includes(q.subject))'),true);
}
run('startPractice("全部","全部",0,"全部","全部")');assert.equal(run('session.items.length'),bank.length-expected.length);assert.equal(run('sel().every(practiceEligible)'),true);
run('page="practice";subject="地理";topic="QA-quality-only";render()');
assert.match(nodes['#main'].innerHTML,/0 道可练 · 2 道待核对/);
assert.match(nodes['#main'].innerHTML,/data-act="practice" disabled/);
click({act:'practice'});assert.equal(run('page'),"practice");
click({act:'reviewAll'});assert.deepEqual(clone(run('session.items')),[run('regular.id')]);
run('page="wrong";wrongSubject="全部";showMastered=false;render()');assert.match(nodes['#main'].innerHTML,/1 道可练 · 2 道待核对/);assert.match(nodes['#main'].innerHTML,/暂缓练习 · 查看原卷/);assert.ok(!nodes['#main'].innerHTML.includes('QA-GARBLED'));
click({act:'redo'});assert.deepEqual(clone(run('session.items')),[run('regular.id')]);
// Direct source view preserves wrong counters, hides garbled prompt, never records a grade.
click({single:'QA-HOLD-OCR'});assert.match(nodes['#main'].innerHTML,/本题暂缓练习/);assert.ok(!nodes['#main'].innerHTML.includes('QA-GARBLED'));assert.ok(!nodes['#main'].innerHTML.includes('submitAnswer'));
assert.ok(!/<img\b/.test(nodes['#main'].innerHTML));
click({act:'toggleOriginal'});assert.match(nodes['#main'].innerHTML,/assets\/22\/027\.webp/);
const before=run('JSON.stringify(state.attempts)');run('selected="QA";record(true);submit()');assert.equal(run('JSON.stringify(state.attempts)'),before);
click({act:'qualityBack'});assert.equal(run('page'),'wrong');
assert.equal(run('progress().get(held1.id).reviewScore'),20);
// Quarantined historical questions still count toward original rewards. Exhausting eligible
// questions must not cause the held ones (or another group) to leak into the new pool.
run('state.attempts=[];globalThis.historic=Array.from({length:20},(_,i)=>({...held1,id:"QA-HOLD-HISTORY-"+i}));state.imported.push(...historic);state.attempts=historic.map((q,i)=>event(q,false,Date.now()-i));');
assert.equal(run('historic.length'),20);assert.equal(run('rewardStatus().todayCount'),20);assert.equal(run('rewardStatus().cards.length'),1);
const reward=run('JSON.stringify(rewardStatus().cards)');
run('page="home";render()');assert.equal(run('JSON.stringify(rewardStatus().cards)'),reward);
assert.equal(run('questionBank().length'),total+20);
run('state.attempts=questionBank().filter(q=>practiceEligible(q)&&DAILY_GROUPS[1].subjects.includes(q.subject)).map((q,i)=>event(q,true,Date.now()-i));page="home";render()');
assert.equal(run('dailyGroupPool(DAILY_GROUPS[1],questionBank(),rewardStatus()).length'),0);
click({act:'daily',dailyGroup:'combined'});assert.equal(run('page'),'home');
assert.match(nodes['#main'].innerHTML,/data-daily-group="combined" disabled/);
assert.doesNotMatch(nodes['#main'].innerHTML,/data-daily-group="history" disabled/);
click({act:'daily',dailyGroup:'history'});assert.equal(run('session.items.length'),20);assert.equal(run('sel().every(q=>q.subject==="历史"&&practiceEligible(q))'),true);
run('page="settings";render()');assert.match(nodes['#main'].innerHTML,/V25 · /);assert.match(nodes['#main'].innerHTML,/道待核对/);
console.log("PASS V18–V25: quality holds never enter automatic practice/review, repaired source sample eligible and self-graded, original image opt-in, held history/counters/reward preserved, counts and empty-pool behavior.");
