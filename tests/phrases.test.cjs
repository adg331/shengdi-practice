/* V15 key-phrase UI and single-choice regression; synthetic local storage only. */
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


// Page-by-page inventory transcribed from the supplied PDF's 重点短语 sections.
const expected=[
[
"die out",
"a type of",
"be related to",
"general education",
"go back a long way",
"be similar to",
"alphabetical order",
"play an important role",
"be talented in",
"either ... or ...",
"as ... as ...",
"come from",
"different kinds of",
"prefer to"
],
[
"flight schedule",
"price tag",
"for a moment",
"without hesitation",
"go up",
"go down",
"write down",
"instead of",
"the rest of",
"challenge ... to ...",
"order sb. to do sth.",
"in ancient times",
"stand for",
"turn into",
"thanks to",
"be known as",
"used to be",
"too ... to ...",
"(not) as ... as ..."
],
[
"connect to",
"bring big changes to",
"mobile payment",
"take ... for example",
"rubbish bin",
"social media",
"in person",
"the general public",
"all the time",
"stay in touch with",
"the number of",
"in other words"
],
[
"steam locomotive",
"crewed spacecraft",
"on foot",
"a number of",
"take place",
"for instance",
"large amounts of",
"international trade",
"depend on",
"3D printer",
"without doubt",
"of all time",
"make fun of",
"traffic jam"
],
[
"Beijing opera",
"host family",
"snake its way",
"culture shock",
"deal with",
"feel at home",
"place of interest",
"so far",
"introduce ... to ...",
"be different from",
"come over (to)",
"keep in touch with"
],
[
"make jokes about",
"succeed in",
"be tired of",
"go on board",
"be jealous of",
"be full of",
"take over",
"no longer",
"make sure",
"wait for",
"at a time",
"make one's way to",
"sail away",
"except for",
"pull ... into ...",
"fill ... with ...",
"under attack",
"order sb. to do sth.",
"turn around"
],
[
"flash card",
"make a point of doing sth.",
"last but not least",
"natural disaster",
"figure out",
"make up",
"play an important role in",
"so that",
"as well as",
"plenty of",
"cut down",
"thanks to"
],
[
"grow up",
"care for",
"in short",
"have no choice but to do",
"run free",
"lie around",
"complain about",
"in addition",
"catch the eye of sb.",
"bark at",
"be pleased to do sth.",
"advise sb. (not) to do sth.",
"find out",
"be full of"
]
];
const qs=bank.questions.filter(q=>/^ENG-G8A-PH-U0[1-8]-\d{3}$/.test(q.id));
const counts=[35,47,30,35,30,47,30,36],positions=[0,0,0,0],kinds={};
const cfg=json('subjectConfig("英语")');
assert.equal(qs.length,290);
for(let u=1;u<=8;u++){
 const prefix="ENG-G8A-PH-U0"+u+"-",batch=qs.filter(q=>q.id.startsWith(prefix));
 assert.equal(batch.length,counts[u-1]);
 assert.deepEqual([...new Set(batch.map(q=>q.knowledgePoint))],expected[u-1]);
 for(const phrase of expected[u-1]){
  const set=batch.filter(q=>q.knowledgePoint===phrase);
  assert.ok(set.length===2||set.length===3,"2–3 items for "+phrase);
  assert.equal(new Set(set.map(q=>q.phraseExerciseType)).size,set.length);
  assert.equal(new Set(set.map(q=>q.phraseMeaning)).size,1);
  assert.ok(set.some(q=>q.phraseExerciseType==="语境短语选择"));
 }
 for(let i=0;i<batch.length;i++){
  const q=batch[i];assert.equal(q.id,prefix+String(i+1).padStart(3,"0"));
  assert.equal(q.subject,"英语");assert.equal(q.grade,8);assert.equal(q.semester,"八上");
  assert.equal(q.topic,cfg.chapters[u-1][0]);assert.equal(q.semesterChapter,q.topic);
  assert.equal(q.skillCategory,"重点短语");assert.equal(q.kind,"八上英语重点短语专项");
  assert.equal(q.type,"single");assert.equal("grading" in q,false);
  assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4);
  assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<4);positions[q.answer]++;
  assert.equal(q.sourcePages,String(u));assert.match(q.source,/八上英语复习资料.pdf/);assert.match(q.answerOrigin,/非真题/);
  assert.ok(q.phraseMeaning&&q.explanation);kinds[q.phraseExerciseType]=(kinds[q.phraseExerciseType]||0)+1;
 }
}
assert.deepEqual(positions,[73,73,72,72]);
assert.deepEqual(kinds,{"语境短语选择":116,"固定搭配选择":87,"易混短语辨析":58,"中英文释义选择":29});
assert.equal(new Set(qs.map(q=>q.prompt)).size,290);
run("render()");click({substart:"英语"});
assert.equal(run("page"),"practice");assert.match(nodes["#main"].innerHTML,/词形变换/);assert.match(nodes["#main"].innerHTML,/重点短语/);
change("gradeFilter","八年级");change("semesterFilter","八上");
change("skillFilter","词形变换");change("kindFilter","八上英语词形变换专项");change("typeFilter","fill");
assert.equal(run("filteredBank().length"),72);
change("skillFilter","重点短语");
assert.equal(run("gradeFilter"),"八年级");assert.equal(run("semesterFilter"),"八上");
assert.equal(run("kindFilter"),"全部");assert.equal(run("typeFilter"),"全部");
assert.equal(run("filteredBank().length"),290);
const typeSelect=nodes["#main"].innerHTML.match(/<select id="typeFilter">([\s\S]*?)<\/select>/)[1];
assert.match(typeSelect,/value="single"/);assert.doesNotMatch(typeSelect,/value="fill"|value="multi"/);
const kindSelect=nodes["#main"].innerHTML.match(/<select id="kindFilter">([\s\S]*?)<\/select>/)[1];
assert.match(kindSelect,/八上英语重点短语专项/);assert.doesNotMatch(kindSelect,/八上英语词形变换专项/);
change("topic",cfg.chapters[0][0]);assert.equal(run("filteredBank().length"),35);
change("count","10");click({act:"practice"});
assert.ok(run('session.items.length===10&&session.items.every(id=>questionBank().find(q=>q.id===id).skillCategory==="重点短语")'));
assert.match(run("session.label"),/重点短语/);
ctx.target=qs.find(q=>q.phraseExerciseType==="固定搭配选择");
run('start([target],"短语测试")');
assert.doesNotMatch(nodes["#main"].innerHTML,/class="word-family"|正确答案：|id="fillInput"/);
click({choice:String((ctx.target.answer+1)%4)});click({act:"submit"});
assert.equal(run("state.attempts[0].correct"),false);assert.equal(run("state.attempts[0].self"),false);
assert.match(nodes["#main"].innerHTML,/正确答案：/);assert.match(nodes["#main"].innerHTML,/class="word-family"/);
assert.ok(nodes["#main"].innerHTML.includes(ctx.target.phraseMeaning));
assert.ok(run('wrongItems("英语").some(q=>q.id===target.id)'));assert.ok(run('rewardStatus().todayIds.has(target.id)'));
run('start([target],"复习");selected=target.answer;submit()');
assert.equal(run("state.attempts[1].correct"),true);assert.equal(run('stats("英语").all.length'),2);
run('page="practice";render()');change("skillFilter","词形变换");change("typeFilter","fill");
assert.equal(run("filteredBank().length"),72);
(async()=>{
 await run("save()");
 assert.equal(JSON.parse(storage.get("shengdi2027-state")).attempts.length,2);
 vm.runInContext(read("sync.js"),ctx);
 assert.deepEqual(json('syncFromRow(syncToRow("synthetic",syncCanonical(state.attempts[0]),"synthetic"))'),JSON.parse(storage.get("shengdi2027-state")).attempts[0]);
 console.log("PASS V15: 290 single-choice phrase questions, 116 source entries, exact mix, skill switching, unit filters, scoring, phrase feedback, wrong list, reward and sync codec.");
})().catch(e=>{console.error(e);process.exitCode=1});
