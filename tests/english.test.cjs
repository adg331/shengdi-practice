/* V14 word-formation UI and grading regression; synthetic local storage only. */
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

const english=bank.questions.filter(q=>/^ENG-G8A-U0[1-8]-\d{3}$/.test(q.id));
const units=[26,26,30,33,33,30,33,29],fills=[8,7,9,10,10,9,10,9],families=[8,8,9,10,10,9,10,9];
const singles=[0,0,0,0],cfg=json('subjectConfig("英语")');
assert.equal(cfg.enabled,true);assert.equal(english.length,240);
assert.equal(english.filter(q=>q.type==="fill").length,72);
for(let u=1;u<=8;u++){
 const prefix="ENG-G8A-U0"+u+"-",batch=english.filter(q=>q.id.startsWith(prefix));
 assert.equal(batch.length,units[u-1]);
 assert.equal(batch.filter(q=>q.type==="fill").length,fills[u-1]);
 assert.equal(new Set(batch.map(q=>q.knowledgePoint)).size,families[u-1]);
 for(let n=1;n<=batch.length;n++){
  const q=batch[n-1];
  assert.equal(q.id,prefix+String(n).padStart(3,"0"));
  assert.equal(q.subject,"英语");assert.equal(q.grade,8);assert.equal(q.semester,"八上");
  assert.equal(q.skillCategory,"词形变换");assert.equal(q.topic,cfg.chapters[u-1][0]);assert.equal(q.semesterChapter,q.topic);
  assert.equal(q.sourcePages,String(u));assert.match(q.answerOrigin,/非真题/);assert.match(q.source,/八上英语复习资料.pdf/);
  assert.ok(q.explanation&&q.wordFamily.length>=3);assert.equal(new Set(q.wordFamily.map(x=>x.word)).size,q.wordFamily.length);
  if(q.type==="single"){
   singles[q.answer]++;
   assert.equal(new Set(q.options).size,4);assert.ok(q.wordFamily.some(x=>x.word===q.options[q.answer]));
  }else{
   assert.equal(q.type,"fill");assert.equal(q.answer,null);assert.equal(q.options.length,0);
   assert.equal(q.grading.mode,"exact");assert.equal(q.reference,q.grading.accepted[0]);assert.equal(q.grading.caseSensitive,false);
   assert.equal((q.prompt.match(/____/g)||[]).length,1);
   ctx.fixtureQ=q;
   assert.equal(run('gradeEnglishFill(fixtureQ,fixtureQ.reference.toUpperCase())'),true);
   assert.equal(run('gradeEnglishFill(fixtureQ,fixtureQ.reference+"x")'),false);
   assert.equal(run('needsSelfGrade(fixtureQ)'),false);
  }
 }
}
assert.deepEqual(singles,[42,42,42,42]);
run("render()");
assert.match(nodes["#main"].innerHTML,/data-substart="英语"/);
click({substart:"英语"});
assert.equal(run("page"),"practice");assert.equal(run("subject"),"英语");
assert.match(nodes["#main"].innerHTML,/id="skillFilter"/);
assert.match(nodes["#main"].innerHTML,/词形变换/);
change("gradeFilter","八年级");change("semesterFilter","八上");change("skillFilter","词形变换");
change("typeFilter","fill");change("topic",cfg.chapters[0][0]);
assert.equal(run("filteredBank().length"),8);
assert.ok(run('filteredBank().every(q=>q.subject==="英语"&&q.type==="fill")'));
ctx.fillQ=english.find(q=>q.grading?.accepted.includes("organisation"));
assert.ok(ctx.fillQ);
run('start([fillQ],"词形变换测试")');
assert.match(nodes["#main"].innerHTML,/自动判分/);
assert.doesNotMatch(nodes["#main"].innerHTML,/词族对照|正确答案：/);
run('selected="  ORGANISATION  ";submit()');
assert.equal(run("state.attempts.length"),1);
assert.equal(run("state.attempts[0].correct"),true);
assert.equal(run("state.attempts[0].self"),false);
assert.match(nodes["#main"].innerHTML,/organization \/ organisation/);
assert.match(nodes["#main"].innerHTML,/词族对照/);
assert.doesNotMatch(nodes["#main"].innerHTML,/data-self=/);
run('selfGrade(false)');
assert.equal(run("state.attempts.length"),1);
run('start([fillQ],"错误答案测试");selected="organisatio";submit()');
assert.equal(run("state.attempts[1].correct"),false);
assert.ok(run('wrongItems("英语").some(q=>q.id===fillQ.id)'));
assert.equal(run('stats("英语").all.length'),2);
assert.ok(run('rewardStatus().todayIds.has(fillQ.id)'));
run('start([builtin.find(q=>q.subject==="历史"&&q.type==="fill")],"旧填空");selected="合成旧填空";submit()');
assert.match(nodes["#main"].innerHTML,/data-self="1"/);
assert.equal(run("state.attempts.length"),2);
run("selfGrade(true)");
assert.equal(run("state.attempts[2].self"),true);
assert.equal(run("state.attempts[2].correct"),true);
(async()=>{
 await run("save()");
 const saved=JSON.parse(storage.get("shengdi2027-state"));
 assert.equal(saved.attempts[0].choice,"  ORGANISATION  ");
 assert.equal(saved.attempts[0].self,false);assert.equal(saved.attempts.length,3);
 // Load the real sync codec without activating network or login in tests.
 vm.runInContext(read("sync.js"),ctx);
 assert.deepEqual(json('syncFromRow(syncToRow("synthetic",syncCanonical(state.attempts[0]),"synthetic"))'),saved.attempts[0]);
 console.log("PASS V14: 240 word-formation questions, 73 families, 70/30 mix, unit filters, automatic grading, feedback, review, check-in, old self-grade, sync codec.");
})().catch(e=>{console.error(e);process.exitCode=1});
