const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm"),assert=require("node:assert/strict");
const root=path.resolve(__dirname,".."),html=fs.readFileSync(path.join(root,"index.html"),"utf8");
const nodes={};for(const id of ["builtin","papers","dedupmap"]){nodes["#"+id]={textContent:html.match(new RegExp('<script type="application/json" id="'+id+'">([\\s\\S]*?)</script>'))[1]}}
nodes["#main"]={innerHTML:""};
const events={},storage=new Map(),dialogs=[],audioCalls=[];
const fixed=Date.parse("2026-12-24T08:00:00Z");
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
assert.equal(run('rewardDay(Date.parse("2026-12-23T15:59:59Z"))'),"2026-12-23");
assert.equal(run('rewardDay(Date.parse("2026-12-23T16:00:00Z"))'),"2026-12-24");
assert.ok(run('builtin.length')>=1734);
assert.equal(run('REWARD_CATALOG.length'),12);
assert.equal(run('rewardStatus().cards.length'),0);
run('render()');assert.match(nodes["#main"].innerHTML,/每日打卡/);assert.match(nodes["#main"].innerHTML,/开始 20 题/);
run('state.attempts=builtin.filter(q=>q.type==="single").slice(0,19).map(q=>({id:q.id,choice:0,correct:false,time:Date.now(),self:false})); state.attempts.push({...state.attempts[0]})');
assert.equal(run('rewardStatus().todayCount'),19);
click({act:"daily",dailyGroup:"combined"});
assert.equal(run('session.items.length'),20);
assert.equal(run('rewardStatus().todayIds.has(session.items[0])'),false);
run('start([builtin.filter(q=>q.type==="single")[19]],"QA")');click({choice:"0"});click({act:"submit"});
assert.equal(run('rewardStatus().cards.length'),1);assert.equal(dialogs.length,1);
assert.match(dialogs[0].innerHTML,/打卡成功/);assert.match(dialogs[0].innerHTML,/AK-47/);
assert.equal(audioCalls.length,1);assert.equal(audioCalls[0],"./assets/rewards/checkin.mp3");
click({reward:"close"});assert.equal(dialogs.length,0);
run('start([builtin.filter(q=>q.type==="single")[20]],"QA")');click({choice:"0"});click({act:"submit"});assert.equal(audioCalls.length,1);assert.equal(run('rewardStatus().cards.length'),1);assert.equal(dialogs.length,0);
run('page="collection";render()');assert.match(nodes["#main"].innerHTML,/装备收藏馆/);assert.match(nodes["#main"].innerHTML,/2026-12-24/);
click({reward:"detail",index:"0"});assert.match(dialogs[0].innerHTML,/Public domain/);click({reward:"close"});
click({reward:"sound"});assert.equal(run('rewardSoundEnabled()'),false);
assert.equal(run('rewardMarkSeen("2026-12-24")'),false);
const result=run(`(()=>{let arr=[];for(let d=0;d<13;d++)for(let i=0;i<20;i++)arr.push({id:builtin[i].id,choice:0,correct:i%2===0,time:Date.parse("2026-12-24T00:00:00Z")+d*86400000});
  const who=new Set(builtin.map(x=>x.id)),now=Date.parse("2027-01-05T23:00:00Z"),a=rewardCompute(arr,who,now,[REWARD_RULES[0]]),b=rewardCompute(arr.slice().reverse(),who,now,[REWARD_RULES[0]]);
  return JSON.stringify({n:a.cards.length,first:a.cards[0].id,thirteenth:a.cards[12].edition,best:a.best,consistent:JSON.stringify(a.cards)===JSON.stringify(b.cards)})})()`);
assert.deepEqual(JSON.parse(result),{n:13,first:"ak47",thirteenth:1,best:13,consistent:true});
// A future change must retain the card earned under the old threshold.
const ruleChange=run(`(()=>{const rules=[REWARD_RULES[0],{version:2,from:"2027-02-01",target:30}],ids=new Set(builtin.map(q=>q.id)),oldDay=Date.parse("2027-01-31T08:00:00Z"),newDay=Date.parse("2027-02-01T08:00:00Z"),rows=[];
for(let i=0;i<20;i++){rows.push({id:builtin[i].id,choice:0,correct:true,time:oldDay+i});rows.push({id:builtin[i].id,choice:0,correct:true,time:newDay+i})}
const a=rewardCompute(rows,ids,newDay+60000,rules);
for(let i=20;i<30;i++)rows.push({id:builtin[i].id,choice:0,correct:true,time:newDay+i});
const b=rewardCompute(rows,ids,newDay+60000,rules);
return JSON.stringify({before:a.cards.length,target:a.todayTarget,after:b.cards.length,retained:JSON.stringify(a.cards[0])===JSON.stringify(b.cards[0]),dates:b.cards.map(c=>c.date)})})()`);
assert.deepEqual(JSON.parse(ruleChange),{before:1,target:30,after:2,retained:true,dates:["2027-01-31","2027-02-01"]});

assert.equal(run(`(()=>{const now=Date.parse("2026-12-25T12:00:00Z"),ids=new Set(builtin.map(x=>x.id));let a=[];for(let i=0;i<31;i++){a.push({id:builtin[i].id,choice:0,correct:false,time:now-5000},{id:builtin[i].id,choice:1,correct:true,time:now-1000})}return rewardCompute(a,ids,now).corrected})()`),31);
assert.equal(run('rewardCompute([{id:"not-in-bank",choice:0,correct:true,time:Date.now()}],new Set(builtin.map(x=>x.id))).todayCount'),0);
assert.equal(run('rewardCompute([{id:builtin[0].id,choice:0,correct:true,time:Date.parse("2026-12-23T15:59:00Z")}],new Set(builtin.map(x=>x.id))).todayCount'),0);
run('state.attempts=[];rewardMemorySeen.clear();localStorage.setItem(REWARD_SOUND_KEY,"0");rewardCelebrate({today:"2099-01-01",todayComplete:false},{today:"2099-01-01",todayComplete:true,cards:[{...rewardCard(0),date:"2099-01-01"}]})');
assert.equal(audioCalls.length,1);assert.equal(dialogs.length,1);click({reward:"close"});
const all=run(`(()=>{let n=0;for(const q of builtin){session={items:[q.id],i:0,correct:0,wrongIds:[],label:'QA'};clearQuestion();const rendered=exam();if(practiceEligible(q)){if(!rendered.includes(h(q.prompt)))throw Error(q.id+' no prompt')}else{if(!rendered.includes('本题暂缓练习')||rendered.includes(h(q.prompt))||rendered.includes('submitAnswer'))throw Error(q.id+' held question rendered for grading')}if(/<img\\b/.test(rendered))throw Error(q.id+' default image');if(q.paper||q.image){showOriginal=true;if(!/<img\\b/.test(exam()))throw Error(q.id+' original hidden after open');showOriginal=false}n++}return n})()`);
assert.equal(all,run('builtin.length'));
(async()=>{const swCtx={URL,Response,Request,caches:{match:async()=>new Response(new Uint8Array([1,2,3,4,5]),{headers:{"Content-Type":"audio/mpeg"}})},self:{addEventListener(){},location:{origin:"https://example.test"}},fetch:()=>{throw new Error("unexpected network")}};vm.createContext(swCtx);vm.runInContext(fs.readFileSync(path.join(root,"sw.js"),"utf8"),swCtx);
const test=async(range,status,expected)=>{swCtx.req=new Request("https://example.test/assets/rewards/checkin.mp3",{headers:{range}});const res=await vm.runInContext("shengdiFetch(req)",swCtx);assert.equal(res.status,status);assert.deepEqual([...new Uint8Array(await res.arrayBuffer())],expected);return res};
const res=await test("bytes=1-3",206,[2,3,4]);assert.equal(res.headers.get("Content-Range"),"bytes 1-3/5");await test("bytes=-2",206,[4,5]);await test("bytes=5-",416,[]);
console.log("PASS: 20 unique daily answers; Beijing day boundary; no repeat reward/sound; collection editions, achievement, deterministic sync, mute, all quiz renders, audio byte-range cache.");
})().catch(e=>{console.error(e);process.exitCode=1});
