/* Exercise the production UI, filters and import with synthetic history questions.
 * No network, real user data or Supabase writes. */
"use strict";
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm"),assert=require("node:assert/strict");
const root=path.resolve(__dirname,".."),read=f=>fs.readFileSync(path.join(root,f),"utf8");
const html=read("index.html"),bank=JSON.parse(read("bank.json"));
const nodes={"#main":{innerHTML:""}},events={},storage=new Map();
for(const id of ["builtin","papers","dedupmap"])nodes["#"+id]={textContent:html.match(new RegExp('<script type="application/json" id="'+id+'">([\\s\\S]*?)</script>'))[1]};
const ctx={console,Date,window:{scrollTo(){}},document:{querySelector:s=>nodes[s]||null,querySelectorAll:()=>[],addEventListener:(k,fn)=>(events[k]||=[]).push(fn)},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},syncSchedule:()=>{},syncMini:()=>"",syncPanel:()=>"",syncBinding:null,confirm:()=>true};
vm.createContext(ctx);
for(const f of ["subjects.js","rewards.js"])vm.runInContext(read(f),ctx,{filename:f});
vm.runInContext(html.match(/<script>\s*"use strict";([\s\S]*?)<\/script>/)[1].replace(/load\(\)\.then\(\(\)=>\{if\(migrateState\(\)\)save\(\);syncInit\(\);render\(\)\}\);/,""),ctx);
const run=s=>vm.runInContext(s,ctx),json=s=>JSON.parse(run("JSON.stringify("+s+")"));
const click=data=>{const b={dataset:data,disabled:false};for(const fn of events.click)fn({target:{dataset:data,closest:s=>s==="button"?b:null}})};
const change=(id,value)=>{for(const fn of events.change)fn({target:{id,value}})};
const history=bank.questions.filter(q=>q.subject==="历史");
const hasHistory=history.length>0;
assert.equal(run("builtin.length"),bank.questions.length);
assert.ok(json("allSubjects()").includes("生物"));assert.ok(json("allSubjects()").includes("地理"));
assert.equal(json("allSubjects()").includes("历史"),hasHistory||run('subjectConfig("历史").enabled'));
run("render()");
assert.match(nodes["#main"].innerHTML,/data-substart="生物"/);
assert.match(nodes["#main"].innerHTML,/data-substart="地理"/);
if(!hasHistory&&!run('subjectConfig("历史").enabled'))assert.doesNotMatch(nodes["#main"].innerHTML,/data-substart="历史"/);
assert.equal(run('bySubject(builtin,"生物").length'),bank.questions.filter(q=>q.subject==="生物").length);
assert.equal(run('bySubject(builtin,"地理").length'),bank.questions.filter(q=>q.subject==="地理").length);
assert.ok(json('examGroups(builtin)').some(e=>e.subjects.includes("生物")&&e.subjects.includes("地理")));
// Real bank metadata: unmarked questions remain unmarked.
assert.ok(run('builtin.some(q=>qGrade(q)==="未标注")'));
assert.equal(run('qGrade({semester:"八上"})'),"八年级");
assert.equal(run('qSemester({grade:8})'),"未标注");
run('page="practice";render()');
assert.match(nodes["#main"].innerHTML,/id="gradeFilter"/);
assert.match(nodes["#main"].innerHTML,/id="semesterFilter"/);
click({picksubject:"地理"});change("gradeFilter","八年级");
assert.ok(run('filteredBank().length>0&&filteredBank().every(q=>q.subject==="地理"&&qGrade(q)==="八年级")'));
change("semesterFilter","八上");
assert.ok(run('filteredBank().every(q=>q.semester==="八上")'));
click({picksubject:"生物"});
assert.equal(run('gradeFilter'),"全部");assert.equal(run('semesterFilter'),"全部");
assert.ok(run('filteredBank().every(q=>q.subject==="生物")'));
// V12 protected original history batch (future new questions may be appended).
const hcfg=json('subjectConfig("历史")');
assert.equal(hcfg.enabled,true);
const hmap=new Map(history.map(q=>[q.id,q]));
const singles=[0,0,0,0];
for(let l=1;l<=21;l++){
  const prefix="HIS-G8A-L"+String(l).padStart(2,"0")+"-";
  const chapter=hcfg.chapters.find(([title])=>title.startsWith("第"+String(l).padStart(2,"0")+"课 "));
  assert.ok(chapter,"lesson "+l);
  assert.equal(chapter[1],null);
  for(let n=1;n<=12;n++){
    const q=hmap.get(prefix+String(n).padStart(3,"0"));
    assert.ok(q,prefix+n);
    assert.equal(q.topic,chapter[0]);assert.equal(q.semesterChapter,chapter[0]);
    assert.equal(q.grade,8);assert.equal(q.semester,"八上");
    assert.equal(q.kind,"八上历史重点知识专项");
    assert.match(q.answerOrigin,/非真题/);
    assert.ok(q.source.includes(l<=12?"八上1-12课重点知识.pdf":"八上13-21课重点知识.pdf"));
    const pages=q.sourcePages.split("-").map(Number);
    assert.ok(pages.every(v=>Number.isInteger(v)&&v>=1&&v<=(l<=12?15:11)));
    assert.ok(q.knowledgePoint&&q.explanation&&q.prompt);
    if(n<=8){assert.equal(q.type,"single");assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<4);singles[q.answer]++;}
    else if(n===9){assert.equal(q.type,"multi");assert.ok([3,5,6,9,10,12].includes(q.answer));}
    else {assert.equal(q.type,"fill");assert.equal(q.answer,null);assert.ok(q.reference);assert.match(q.prompt,/____/);}
    if(n<=9)assert.equal(new Set(q.options).size,4);
    else assert.equal(q.options.length,0);
  }
}
assert.deepEqual(singles,[42,42,42,42]);
click({picksubject:"历史"});change("gradeFilter","八年级");change("semesterFilter","八上");change("kindFilter","八上历史重点知识专项");
assert.ok(run('filteredBank().length>=252'));
change("topic",hcfg.chapters[0][0]);
assert.ok(run('filteredBank().length>=12&&filteredBank().every(q=>q.topic==='+JSON.stringify(hcfg.chapters[0][0])+')'));
run('lessonSubject="历史";page="lessons";render()');
assert.match(nodes["#main"].innerHTML,/第01课 鸦片战争/);
assert.match(nodes["#main"].innerHTML,/第21课 人民解放战争的胜利/);
click({chapter:hcfg.chapters[0][0]});
assert.equal(run('activeQ().subject'),"历史");
assert.equal(run('activeQ().topic'),hcfg.chapters[0][0]);
console.log("PASS V12: original 252-question history batch, 21 chapters, metadata and answer formats, UI filters and lesson launch.");
const fixture=[
 {id:"COMPAT-HIS-SINGLE",subject:"历史",grade:8,semester:"八上",semesterChapter:"合成历史章节",topic:"合成历史知识点",type:"single",prompt:"合成历史选择题（测试）",options:["甲","乙","丙","丁"],answer:0},
 {id:"COMPAT-HIS-FILL",subject:"历史",grade:7,semester:"七下",semesterChapter:"合成历史填空章节",topic:"合成历史填空",type:"fill",prompt:"合成历史填空题（测试）",reference:"合成参考答案"}
];
(async()=>{
  ctx.fixtureFile={text:async()=>JSON.stringify({questions:fixture})};
  await run("importBank(fixtureFile)");
  assert.match(run("status"),/新增 2 题/);
  assert.equal(run('state.imported.length'),2);
  assert.equal(run('state.imported[0].semester'),"八上");
  assert.equal(run('state.imported[0].grade'),8);
  assert.equal(run('state.imported[0].semesterChapter'),"合成历史章节");
  assert.ok(json("allSubjects()").includes("历史"));
  run('page="home";render()');assert.match(nodes["#main"].innerHTML,/data-substart="历史"/);
  click({page:"practice"});click({picksubject:"历史"});change("gradeFilter","八年级");change("semesterFilter","八上");
  assert.ok(json("filteredBank().map(q=>q.id)").includes(fixture[0].id));
  assert.ok(!json("filteredBank().map(q=>q.id)").includes(fixture[1].id));
  assert.ok(run('filteredBank().every(q=>q.subject==="历史"&&qGrade(q)==="八年级"&&qSemester(q)==="八上")'));
  run('lessonSubject="历史";page="lessons";render()');
  assert.match(nodes["#main"].innerHTML,/合成历史章节/);
  assert.doesNotMatch(run('lessonLink(state.imported[0])'),/\/geo\//);
  click({chapter:"合成历史章节"});
  assert.equal(run("activeQ().id"),fixture[0].id);
  click({choice:"1"});click({act:"submit"});
  assert.equal(run("state.attempts.length"),1);assert.equal(run("state.attempts[0].correct"),false);
  run('page="wrong";render()');click({wsubject:"历史"});
  assert.ok(json("wrongItems().map(q=>q.id)").includes(fixture[0].id));
  assert.match(nodes["#main"].innerHTML,/合成历史选择题/);
  run('page="report";render()');click({reportsubject:"历史"});
  assert.equal(run('stats("历史").all.length'),1);
  assert.equal(run('stats("地理").all.length'),0);
  assert.match(nodes["#main"].innerHTML,/正确率 0%/);
  assert.ok(run('rewardStatus().todayIds.has(state.imported[0].id)'));
  run('start([state.imported[1]],"填空测试");selected="合成参考答案";submit();selfGrade(true)');
  assert.equal(run("state.attempts.length"),2);assert.equal(run("state.attempts[1].correct"),true);
  await run("save()");
  assert.equal(JSON.parse(storage.get("shengdi2027-state")).attempts.length,2);
  assert.equal(run("state.schema"),1);
  console.log("PASS multi-subject: subject registry, actual bank counts, grade/semester filters, history import, home, chapter, single/fill grading, wrong list, subject report and daily check-in.");
})().catch(e=>{console.error(e);process.exitCode=1});
