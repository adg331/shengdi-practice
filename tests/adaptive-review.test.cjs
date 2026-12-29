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
/* V17: all fixtures are synthetic local records, never stored in the production cloud. */
const clone=x=>JSON.parse(JSON.stringify(x));
run(`globalThis.english=builtin.filter(q=>q.subject==="英语"&&q.type==="single").slice(0,80);
globalThis.bio=builtin.filter(q=>q.subject==="生物"&&q.type==="single").slice(0,80);
globalThis.geo=builtin.filter(q=>q.subject==="地理"&&q.type==="single").slice(0,80);
globalThis.history=builtin.filter(q=>q.subject==="历史"&&q.type==="single").slice(0,80);
globalThis.yesterday=Date.now()-86400000;
globalThis.event=(q,correct,time)=>({id:q.id,correct,time,choice:0,self:false});
globalThis.score=q=>progress().get(q.id).reviewScore;
globalThis.sessionQuestions=()=>session.items.map(id=>questionBank().find(q=>q.id===id));
globalThis.groupCounts=()=>Object.fromEntries(["生物","地理","历史"].map(s=>[s,sessionQuestions().filter(q=>q.subject===s).length]));`);
// One error costs two correct responses, but future correct answers cannot bank credits.
assert.deepEqual(clone(run(`(()=>{const q=english[0],out=[];state.attempts=[];for(const [i,right] of [true,false,true,true,true,false,false,true,true,true,true].entries()){state.attempts.push(event(q,right,yesterday+i));out.push(score(q))}return out})()`)),[0,2,1,0,0,2,4,3,2,1,0]);
run('state.attempts=[false,false,true,true].map((right,i)=>event(english[0],right,yesterday+i))');
assert.equal(run('score(english[0])'),2);
assert.equal(run('progress().get(english[0].id).streak'),2);
assert.ok(run('wrongItems("英语",false).some(q=>q.id===english[0].id)'),"Repeated errors need more review even after two correct answers");
run('page="wrong";wrongSubject="英语";render()');assert.match(nodes["#main"].innerHTML,/累计答错 2 次/);assert.match(nodes["#main"].innerHTML,/待巩固 2/);
run('state.attempts.push(event(english[0],true,yesterday+5),event(english[0],true,yesterday+6));render()');
assert.equal(run('score(english[0])'),0);assert.ok(run('wrongItems("英语",true).some(q=>q.id===english[0].id)'));
assert.ok(!run('wrongItems("英语",false).some(q=>q.id===english[0].id)'));
// Out-of-order synced attempts + exact repeats: score is reproducible, no mutation of attempt records.
assert.deepEqual(clone(run(`(()=>{let q=english[1],arr=[event(q,true,yesterday+3),event(q,false,yesterday+1),event(q,false,yesterday+2)],dup=[...arr,{...arr[1]}],saved=JSON.stringify(dup);return [progress([q],arr).get(q.id).reviewScore,progress([q],arr.slice().reverse()).get(q.id).reviewScore,progress([q],dup).get(q.id).reviewScore,JSON.stringify(dup)===saved]})()`)),[3,3,3,true]);
assert.deepEqual(clone(run(`(()=>{let q=english[1],arr=[event(q,true,yesterday),event(q,false,yesterday)];return [progress([q],arr).get(q.id).reviewScore,progress([q],arr.slice().reverse()).get(q.id).reviewScore]})()`)),[1,1]);
// Correct answers and wrong answers from previous days count for review but not today.
run(`state.attempts=[];for(let i=0;i<10;i++){for(let j=0;j<i+1;j++)state.attempts.push(event(english[i],false,yesterday+i*100+j))}state.attempts.push(event(english[9],false,Date.now()));
state.attempts.push(event(english[10],true,yesterday));
globalThis.expectedTop=wrongItems("英语",false).filter(q=>!rewardStatus().todayIds.has(q.id)).slice(0,6).map(q=>q.id).sort();page="home";render()`);
assert.match(nodes["#main"].innerHTML,/英语打卡/);assert.match(nodes["#main"].innerHTML,/生地打卡/);assert.match(nodes["#main"].innerHTML,/历史打卡/);
assert.equal((nodes["#main"].innerHTML.match(/开始 20 题/g)||[]).length,3);
assert.deepEqual(clone(run("DAILY_GROUPS.map(g=>[g.id,g.name,[...g.subjects]])")),[["english","英语打卡",["英语"]],["combined","生地打卡",["生物","地理"]],["history","历史打卡",["历史"]]]);
assert.match(nodes["#main"].innerHTML,/30% 错题/);
click({act:"daily",dailyGroup:"english"});
assert.equal(run("session.items.length"),20);
assert.equal(run("sessionQuestions().every(q=>q.subject==='英语')"),true);
assert.equal(run("session.items.some(id=>rewardStatus().todayIds.has(id))"),false);
assert.deepEqual(clone(run('sessionQuestions().filter(q=>isPending(progress().get(q.id))).map(q=>q.id).sort()')),clone(run('expectedTop')));
assert.equal(run('(()=>{const p=progress();return sessionQuestions().filter(q=>!isPending(p.get(q.id))).every(q=>p.get(q.id).attempts===0)})()'),true);
assert.equal(run("rewardStatus().todayCount"),1,"Launching a quiz cannot affect the reward state");
// Equal scores prefer the item whose most recent attempt is older.
run('state.attempts=[event(english[20],false,yesterday+100),event(english[21],false,yesterday)]');
assert.equal(run('wrongItems("英语",false)[0].id'),run('english[21].id'));
// Shortage: use new questions instead, and when all questions are pending use as many as available.
assert.deepEqual(clone(run(`(()=>{let p=progress(),items=practiceMix(english.slice(20,50),20,p);return [items.length,items.filter(q=>isPending(p.get(q.id))).length]})()`)),[20,2]);
run('state.attempts=english.slice(0,30).map((q,i)=>event(q,false,yesterday+i))');
assert.deepEqual(clone(run(`(()=>{let p=progress(),items=practiceMix(english.slice(0,25),20,p);return [items.length,items.filter(q=>isPending(p.get(q.id))).length,practiceMix(english.slice(0,7),20,p).length]})()`)),[20,20,7]);
// V25: biology/geography split 10/10; high-score history items cannot leak into that pool.
run(`state.attempts=[];for(const qs of [bio,geo,history])for(let i=0;i<8;i++)state.attempts.push(event(qs[i],false,yesterday+i));
for(let i=0;i<7;i++)for(let j=0;j<5;j++)state.attempts.push(event(bio[i],false,yesterday+500+i*10+j));
for(let i=0;i<8;i++)for(let j=0;j<12;j++)state.attempts.push(event(history[i],false,yesterday+1000+i*20+j));
globalThis.topMixed=wrongItems("全部",false).filter(q=>["生物","地理"].includes(q.subject)&&practiceEligible(q)).slice(0,6).map(q=>q.id).sort();page="home";render()`);
click({act:"daily",dailyGroup:"combined"});
assert.equal(run("session.items.length"),20);
assert.deepEqual(clone(run("groupCounts()")),{生物:10,地理:10,历史:0});
assert.deepEqual(clone(run('(()=>{const p=progress();return sessionQuestions().filter(q=>isPending(p.get(q.id))).map(q=>q.id).sort()})()')),clone(run("topMixed")));
assert.equal(run('sessionQuestions().every(q=>["生物","地理"].includes(q.subject))'),true);
run('state.attempts.push(...sessionQuestions().map((q,i)=>event(q,true,Date.now()-i)))');
click({act:"daily",dailyGroup:"combined"});
assert.equal(run('session.items.some(id=>rewardStatus().todayIds.has(id))'),false);
assert.deepEqual(clone(run("groupCounts()")),{生物:10,地理:10,历史:0});
// History is entirely separate, prioritizes six highest pending scores, and excludes today.
run('state.attempts.push(event(history[0],false,Date.now()));globalThis.topHistory=wrongItems("历史",false).filter(q=>practiceEligible(q)&&!rewardStatus().todayIds.has(q.id)).slice(0,6).map(q=>q.id).sort()');
click({act:"daily",dailyGroup:"history"});
assert.equal(run("session.items.length"),20);
assert.equal(run('sessionQuestions().every(q=>q.subject==="历史")'),true);
assert.equal(run('session.items.some(id=>rewardStatus().todayIds.has(id))'),false);
assert.deepEqual(clone(run('(()=>{const p=progress();return sessionQuestions().filter(q=>isPending(p.get(q.id))).map(q=>q.id).sort()})()')),clone(run("topHistory")));
// If biology is exhausted, fill only from geography; never borrow history.
run('state.attempts=builtin.filter(q=>q.subject==="生物").map((q,i)=>event(q,true,Date.now()-i));rewardStartDaily("combined")');
assert.equal(run('session.items.length'),20);assert.deepEqual(clone(run('groupCounts()')),{生物:0,地理:20,历史:0});
// History with only three remaining starts three, then disables only its own launcher.
run('state.attempts=builtin.filter(q=>q.subject==="历史"&&practiceEligible(q)).slice(0,-3).map((q,i)=>event(q,true,Date.now()-i));page="home";render()');
assert.match(nodes["#main"].innerHTML,/data-daily-group="history"[^>]*>.*?开始 3 题/);
click({act:"daily",dailyGroup:"history"});assert.equal(run('session.items.length'),3);
assert.equal(run('sessionQuestions().every(q=>q.subject==="历史")'),true);
run('state.attempts.push(...sessionQuestions().map(q=>event(q,true,Date.now())));page="home";render()');
assert.match(nodes["#main"].innerHTML,/data-daily-group="history" disabled/);
assert.doesNotMatch(nodes["#main"].innerHTML,/data-daily-group="combined" disabled/);
assert.doesNotMatch(nodes["#main"].innerHTML,/data-daily-group="english" disabled/);
click({act:"daily",dailyGroup:"history"});assert.equal(run('page'),"home");
run('state.attempts=builtin.filter(q=>q.subject==="英语").slice(0,-3).map((q,i)=>event(q,true,Date.now()-i));page="home";render()');
assert.match(nodes["#main"].innerHTML,/开始 3 题/);click({act:"daily",dailyGroup:"english"});assert.equal(run("session.items.length"),3);
run('state.attempts.push(...sessionQuestions().map(q=>event(q,true,Date.now())));page="home";render()');
assert.match(nodes["#main"].innerHTML,/今日可练的不同题已全部完成/);click({act:"daily",dailyGroup:"english"});assert.equal(run('page'),"home");
// Ordinary filtered practice also gets 30% pending, and dedicated review retains priority.
run('state.attempts=[];for(let i=0;i<10;i++)for(let j=0;j<i+1;j++)state.attempts.push(event(english[i],false,yesterday+i*100+j));startPractice("英语","全部",20,"全部","全部")');
assert.equal(run('(()=>{const p=progress();return sessionQuestions().filter(q=>isPending(p.get(q.id))).length})()'),6);
click({act:"reviewAll"});assert.deepEqual(clone(run('session.items')),clone(run('wrongItems("全部",false).slice(0,20).map(q=>q.id)')));
// Grading immediately updates the visible review score; launch buttons always start 20,
// even if only a single answer remains until the next common reward threshold.
run('state.attempts=english.slice(0,19).map((q,i)=>event(q,true,Date.now()-i));state.attempts.push(event(english[19],false,yesterday));page="home";render()');
assert.match(nodes["#main"].innerHTML,/再答 1 道不同的题/);
click({act:"daily",dailyGroup:"english"});assert.equal(run('session.items.length'),20);
run('start([english[19]],"QA");selected=activeQ().answer;submit()');
assert.match(nodes["#main"].innerHTML,/累计答错 1 次 · 待巩固值 1/);
assert.equal(run('rewardStatus().todayRounds'),1);assert.equal(audioCalls.length,1);assert.equal(dialogs.length,1);click({reward:"close"});
run('state.attempts.push(...bio.slice(0,19).map((q,i)=>event(q,true,Date.now()-i)));start([bio[19]],"QA");selected=activeQ().answer;submit()');
assert.equal(run('rewardStatus().todayRounds'),2);assert.equal(audioCalls.length,2);assert.equal(dialogs.length,1);
click({reward:"close"});
// Third earned card comes from the history entrance without changing the first two cards.
const savedCards=clone(run('rewardStatus().cards'));
run('state.attempts.push(...history.slice(0,19).map((q,i)=>event(q,true,Date.now()-i)));start([history[19]],"QA");selected=activeQ().answer;submit()');
assert.equal(run('rewardStatus().todayRounds'),3);
assert.equal(audioCalls.length,3);assert.equal(dialogs.length,1);
assert.deepEqual(clone(run('rewardStatus().cards.slice(0,2)')),savedCards);
click({reward:"close"});
console.log("PASS V17/V25: review +2/-1, floor zero, history and synced event dedup/order, pending/mastered UI, high-score and oldest first, 30% mix, new-first fill, three group buttons, biology/geography 10/10, independent history, shortage and same-day exclusion, exact 20/40/60 rewards.");
