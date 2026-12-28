const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm"),assert=require("node:assert/strict");
const root=path.resolve(__dirname,".."),html=fs.readFileSync(path.join(root,"index.html"),"utf8");
const nodes={};for(const id of ["builtin","papers","dedupmap"]){nodes["#"+id]={textContent:html.match(new RegExp('<script type="application/json" id="'+id+'">([\\s\\S]*?)</script>'))[1]}}
nodes["#main"]={innerHTML:""};
const events={},storage=new Map(),dialogs=[],audioCalls=[];
let fixed=Date.parse("2026-12-28T08:00:00Z");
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
/* Synthetic local events only; no real user/cloud access. */
const crypto=require("node:crypto");
const clone=x=>JSON.parse(JSON.stringify(x));
const catalog=clone(run("REWARD_EXPANDED_CATALOG"));
assert.equal(catalog.length,120);
for(const prop of ["id","name","image"])assert.equal(new Set(catalog.map(c=>c[prop])).size,120,"Duplicate "+prop);
const hashes=new Set(),credits=JSON.parse(fs.readFileSync(path.join(root,"assets/rewards/v2/credits.json"),"utf8"));
const cache=JSON.parse(fs.readFileSync(path.join(root,"sw.js"),"utf8").match(/const FILES=(\[.*?\]);/)[1]);
assert.equal(Object.keys(credits).length,108);
for(const c of catalog){
  const data=fs.readFileSync(path.join(root,c.image)),sha=crypto.createHash("sha256").update(data).digest("hex");
  assert.ok(!hashes.has(sha),"Duplicate image");hashes.add(sha);assert.ok(cache.includes(c.image),"Image missing from offline cache");
  assert.ok(c.credit.author&&c.credit.license&&c.credit.licenseUrl&&c.credit.source);
  if(credits[c.id]){const source=credits[c.id];assert.equal(sha,source.sha256);assert.equal(data.length,source.downloadBytes);
    for(const prop of ["author","license","licenseUrl","source"])assert.equal(c.credit[prop],source[prop]);}
}
assert.ok(cache.includes("./assets/rewards/v2/credits.json"));
run(`globalThis.ids=new Set(builtin.map(q=>q.id));globalThis.english=builtin.filter(q=>q.subject==="英语"&&q.type==="single").slice(0,60);globalThis.geo=builtin.filter(q=>q.subject==="地理"&&q.type==="single").slice(0,60);
globalThis.rows=(qs,t)=>qs.map((q,i)=>({id:q.id,time:t+i,choice:0,correct:i%2===0,self:false}));
globalThis.oldDay=Date.parse("2026-12-27T08:00:00Z");globalThis.newDay=Date.parse("2026-12-28T00:00:00Z");
globalThis.hist=rows(english,oldDay);globalThis.calc=(a,now=Date.now(),rules=REWARD_RULES)=>rewardCompute(a,ids,now,rules);`);
assert.equal(run("calc(hist).cards.length"),1,"Old excess answers cannot retroactively unlock more");
assert.equal(run("calc(hist).cards[0].key"),"v1:0");
assert.equal(run("calc(hist,oldDay+60000).todayRounds"),1);
for(const [count,rounds,progress] of [[0,0,0],[19,0,19],[20,1,0],[39,1,19],[40,2,0],[60,3,0]]){
  const got=clone(run(`(()=>{let a=[...hist,...rows([...english.slice(0,20),...geo.slice(0,20),...english.slice(20,40)].slice(0,${count}),newDay)];a.push(...a.slice(-10));let r=calc(a);return [r.todayCount,r.todayRounds,r.todayProgress,r.cards.length,r.streak,r.best,r.todayLeft]})()`));
  assert.deepEqual(got,[count,rounds,progress,1+rounds,rounds?2:1,rounds?2:1,20-progress]);
}
assert.equal(run('calc([...rows(english.slice(0,19),oldDay),...rows(geo.slice(0,1),newDay)]).cards.length'),0);
assert.equal(run('calc([...rows(english.slice(0,20),newDay),...rows(english.slice(0,20),newDay+86400000)],newDay+86401000).cards.length'),2);
assert.equal(run('calc([...rows(english.slice(0,20),newDay),...rows(geo.slice(0,19),newDay+86400000)],newDay+86401000).todayProgress'),19);
// More than 12 historic awards retain their original series (test a later synthetic cutoff).
const migration=clone(run(`(()=>{
  const rules=[REWARD_RULES[0],{...REWARD_RULES[1],from:"2027-02-01"}],first=Date.parse("2027-01-01T00:00:00Z"),start=Date.parse("2027-02-01T00:00:00Z");
  let historic=[];for(let d=0;d<15;d++)historic.push(...rows(english.slice(0,20),first+d*86400000));
  let recent=[];for(let d=0;d<37;d++)recent.push(...rows(english,start+d*86400000));
  const now=start+37*86400000,legacy=calc(historic,now,[rules[0]]),a=calc([...historic,...recent],now,rules),b=calc([...historic,...recent].reverse(),now,rules);
  const g=rewardGroups(a);
  return {preserved:legacy.cards.every((c,i)=>JSON.stringify(c)===JSON.stringify(a.cards[i])),uniqueKeys:new Set(a.cards.map(c=>c.key)).size,total:a.cards.length,firstNew:a.cards[15].key,last:a.cards.at(-1).key,distinct:new Set(a.cards.map(c=>c.id)).size,same:JSON.stringify(a.cards)===JSON.stringify(b.cards),archive:g.some(g=>g.archived&&g.name==="银辉卡"),groups:g.length};
})()`));
assert.deepEqual(migration,{preserved:true,uniqueKeys:126,total:126,firstNew:"v2:12",last:"v2:122",distinct:120,same:true,archive:true,groups:12});
assert.equal(run(`(()=>{
 const a=calc(rows(geo.slice(0,40),newDay)),b=calc([...hist,...rows(geo.slice(0,40),newDay)]);return a.cards.every(c=>b.cards.some(x=>x.key===c.key))
})()`),true,"Late historic sync must not remove previously unlocked identities");
// Simulated real quiz button events, two complete subject rounds.
run('state.attempts=rows(english.slice(0,19),newDay);render()');
assert.match(nodes["#main"].innerHTML,/再答 1 道不同的题/);
click({act:"daily",dailyGroup:"english"});assert.equal(run("session.items.length"),20);assert.equal(run("rewardStatus().todayIds.has(session.items[0])"),false);
run('start([english[19]],"英语 QA")');click({choice:"0"});click({act:"submit"});
assert.equal(run("rewardStatus().todayRounds"),1);assert.equal(dialogs.length,1);assert.equal(audioCalls.length,1);assert.match(dialogs[0].innerHTML,/第 1 轮达标/);
click({reward:"close"});run('page="home";render()');assert.match(nodes["#main"].innerHTML,/今日已获 1 张/);assert.match(nodes["#main"].innerHTML,/开始 20 题/);
run('state.attempts.push(...rows(geo.slice(0,19),newDay));start([geo[19]],"地理 QA")');click({choice:"0"});click({act:"submit"});
assert.equal(run("rewardStatus().todayRounds"),2);assert.equal(dialogs.length,1);assert.equal(audioCalls.length,2);assert.match(dialogs[0].innerHTML,/第 2 轮达标/);click({reward:"close"});
run('start([geo[19]],"重复 QA")');click({choice:"0"});click({act:"submit"});assert.equal(run("rewardStatus().todayCount"),40);assert.equal(audioCalls.length,2);assert.equal(dialogs.length,0);
assert.equal(run('rewardMarkSeen("2026-12-28",1)'),false);assert.equal(run('rewardMarkSeen("2026-12-28",2)'),false);
assert.equal(run('rewardStatus().streak'),1);
run('page="collection";render()');assert.match(nodes["#main"].innerHTML,/第 1 \/ 10 辑/);assert.match(nodes["#main"].innerHTML,/2 \/ 120/);
click({reward:"edition",edition:"1"});assert.match(nodes["#main"].innerHTML,/新图鉴 · 第 2 辑/);
assert.equal(run('rewardGroups(rewardStatus()).length'),10);
// First expanded card after 12 classics, details must resolve by stable key.
run('state.attempts=rows([...builtin.filter(q=>q.type==="single").slice(0,260)],newDay);rewardEditionView=null;render()');
assert.equal(run('rewardStatus().cards[12].key'),"v2:12");
click({reward:"detail",key:"v2:12",index:"12"});assert.match(dialogs[0].innerHTML,/Fedorov M1916/);assert.match(dialogs[0].innerHTML,/CC BY-SA 4.0/);click({reward:"close"});
// Counts survive midnight; no partial remainder carried forward.
fixed=Date.parse("2026-12-29T00:00:00+08:00");assert.equal(run("rewardStatus().todayCount"),0);assert.equal(run("rewardStatus().cards.length"),13);
assert.equal(run('rewardStatus().todayRounds'),0);
console.log("PASS V16: 120 distinct licensed assets; historic one/day; 20/40/60 cross-subject; dedup, midnight, no revoked identities, legacy archive, cycle rollover, separate audio/UI milestones and offline paths.");
