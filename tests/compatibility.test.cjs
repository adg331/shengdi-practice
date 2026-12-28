/* Upgrade gate: baseline is the real published V8 commit, not a regenerated snapshot.
 * Future releases are checked against the latest successful release tag as well. */
"use strict";
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm"),assert=require("node:assert/strict");
const {execFileSync}=require("node:child_process"),{webcrypto}=require("node:crypto");
const root=path.resolve(__dirname,".."),initial="884a7d0218b6ffefb8ef478202cbdedd82597103";
const git=(args)=>execFileSync("git",args,{cwd:root,encoding:"utf8"}).trim();
const arg=process.argv.indexOf("--base"),latest=arg>=0?process.argv[arg+1]:git(["tag","--list","shengdi-release-r*","--sort=-version:refname"]).split("\n").filter(Boolean)[0]||initial;
const base=git(["rev-parse","--verify",latest+"^{commit}"]);
const refs=[...new Set([initial,base])];
const read=f=>fs.readFileSync(path.join(root,f),"utf8");
const old=(ref,f)=>execFileSync("git",["show",ref+":"+f],{cwd:root,encoding:"utf8",maxBuffer:20*1024*1024});
const clone=x=>JSON.parse(JSON.stringify(x));
const fromJSON=(s,id)=>JSON.parse(s.match(new RegExp('<script type="application/json" id="'+id+'">([\\s\\S]*?)</script>'))[1]);
const bank=JSON.parse(read("bank.json")),html=read("index.html"),sw=read("sw.js");
const catalogIds=new Set(bank.questions.map(q=>q.id));
const verifyBank=(previous,current)=>{
  const map=new Map(current.questions.map(q=>[q.id,q]));
  assert.equal(map.size,current.questions.length,"Duplicate active question IDs");
  // Append only: published question order is stable across modular builds.
  assert.deepEqual(current.questions.slice(0,previous.questions.length).map(q=>q.id),previous.questions.map(q=>q.id),"Published question ordering changed or old ID removed");
  for(const [id,paper] of Object.entries(previous.papers||{})){
    assert.deepEqual(current.papers?.[id],paper,"Published original-paper metadata changed: "+id);
  }

  for(const q of previous.questions){
    const n=map.get(q.id);
    assert.ok(n,"Published question removed or renamed: "+q.id);
    assert.equal(n.subject,q.subject,"Published subject changed: "+q.id);
    assert.equal(n.type,q.type,"Published question type changed: "+q.id);
    assert.deepEqual(n.answer,q.answer,"Published answer encoding changed: "+q.id);
    assert.deepEqual(n.grading,q.grading,"Published grading contract changed: "+q.id);
    // Detect an exact permutation of the old options. Copy-editing option text remains allowed.
    if(q.type!=="fill"&&Array.isArray(q.options)&&Array.isArray(n.options)&&JSON.stringify(q.options)!==JSON.stringify(n.options))
      assert.notDeepEqual([...q.options].sort(),[...n.options].sort(),"Published option positions reordered: "+q.id);
  }
  for(const [id,m] of Object.entries(previous.dedupmap||{}))
    assert.deepEqual(current.dedupmap[id],m,"Published dedup/choice mapping changed: "+id);
  for(const [id,m] of Object.entries(current.dedupmap||{})){
    assert.ok(!map.has(id),"Dedup alias shadows active ID: "+id);
    assert.ok(map.has(m.id),"Dedup target is missing: "+id);
  }
};
for(const ref of refs){
  verifyBank(JSON.parse(old(ref,"bank.json")),bank);
  assert.equal(old(ref,"sync-config.js"),read("sync-config.js"),"Supabase project configuration changed without migration");
}
// Branding updates can never replace the identity of the installed PWA.
const manifest=JSON.parse(read("manifest.webmanifest"));
for(const ref of refs){
  const previous=JSON.parse(old(ref,"manifest.webmanifest"));
  for(const key of ["id","start_url","scope","display"])
    assert.equal(manifest[key],previous[key],"Published PWA identity changed: "+key);
}
assert.deepEqual(fromJSON(html,"builtin"),bank.questions,"Embedded question bank differs from bank.json");
assert.deepEqual(fromJSON(html,"papers"),bank.papers,"Embedded papers differ from bank.json");
assert.deepEqual(fromJSON(html,"dedupmap"),bank.dedupmap,"Embedded dedup map differs from bank.json");
const paths=JSON.parse(sw.match(/const FILES=(\[[\s\S]*?\]);/)[1]);
assert.equal(new Set(paths).size,paths.length,"Duplicate offline cache entries");
for(const name of paths)assert.ok(fs.existsSync(path.join(root,name)),"Offline resource missing: "+name);
for(const icon of manifest.icons){
  assert.ok(paths.includes("./"+icon.src),"Manifest icon not in offline cache: "+icon.src);
  const png=fs.readFileSync(path.join(root,icon.src));
  assert.equal(png.subarray(0,8).toString("hex"),"89504e470d0a1a0a","Expected PNG icon");
  assert.ok(icon.sizes.split(" ").includes(png.readUInt32BE(16)+"x"+png.readUInt32BE(20)),"Manifest icon size differs from PNG");
}
const touchIcon=html.match(/<link rel="apple-touch-icon" href="([^"]+)"/)?.[1];
assert.ok(touchIcon&&paths.includes("./"+touchIcon),"Apple touch icon not in offline cache");
assert.ok(manifest.icons.some(i=>i.src===touchIcon),"Apple touch icon must match a manifest icon");
assert.equal(html.match(/<meta name="apple-mobile-web-app-title" content="([^"]+)"/)?.[1],manifest.short_name,"Apple app name mismatch");

for(const name of ["./","./index.html","./subjects.js","./rewards.js","./sync.js","./sync-config.js","./assets/rewards/checkin.mp3"])assert.ok(paths.includes(name),"Required offline resource missing from manifest: "+name);
const runtime=/^(index\.html|bank\.json|subjects\.js|rewards\.js|sync\.js|sync-config\.js|manifest\.webmanifest|icon-[^/]+|assets\/)/;
const diff=git(["diff","--name-only",base,"--"]).split("\n").filter(Boolean);
if(diff.some(f=>runtime.test(f))){
  const getCache=s=>s.match(/const CACHE="([^"]+)"/)[1];
  assert.notEqual(getCache(sw),getCache(old(base,"sw.js")),"Runtime update requires a new Service Worker cache version");
}
assert.ok(!/indexedDB\.deleteDatabase\s*\(|localStorage\.clear\s*\(/.test(html+read("subjects.js")+read("sync.js")+read("rewards.js")+sw),"Destructive user-storage operation found");
function makeRuntime(source,{fixture=null,fallback=false}={}){
  const nodes={},events={},storage=new Map(),openCalls=[],writes=[];
  for(const id of ["builtin","papers","dedupmap"])nodes["#"+id]={textContent:JSON.stringify(fromJSON(source.html,id))};
  nodes["#main"]={innerHTML:""};
  let saved=fixture?clone(fixture):null;
  if(fixture&&fallback)storage.set("shengdi2027-state",JSON.stringify(fixture));
  const database={transaction(store,mode){
    assert.equal(store,"data","IndexedDB object store changed");
    const tx={objectStore(n){assert.equal(n,"data");return{get(k){
      assert.equal(k,"state","IndexedDB state key changed");const req={result:clone(saved)};
      queueMicrotask(()=>req.onsuccess?.());return req;
    },put(v,k){assert.equal(k,"state","IndexedDB state key changed");writes.push(clone(v));saved=clone(v);queueMicrotask(()=>tx.oncomplete?.())}}}};
    return tx;
  }};
  const context={console,Date,TextEncoder,crypto:webcrypto,queueMicrotask,confirm:()=>true,
    document:{querySelector:s=>nodes[s]||null,querySelectorAll:()=>[],getElementById:()=>null,addEventListener:(k,fn)=>(events[k]||=[]).push(fn)},
    window:{scrollTo(){},addEventListener(){}},navigator:{onLine:false,storage:{persist:async()=>true}},
    localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},
    indexedDB:{open(name,version){openCalls.push([name,version]);const r={result:database};
      queueMicrotask(()=>fallback?r.onerror?.():r.onsuccess?.());return r;}}
  };
  vm.createContext(context);
  if(source.subjects)vm.runInContext(source.subjects,context,{filename:"subjects.js"});
  vm.runInContext(source.rewards,context,{filename:"rewards.js"});
  vm.runInContext(source.sync,context,{filename:"sync.js"});
  const inline=source.html.match(/<script>\s*"use strict";([\s\S]*?)<\/script>/)[1];
  const boot=/load\(\)\.then\(\(\)=>\{if\(migrateState\(\)\)save\(\);syncInit\(\);render\(\)\}\);/;
  assert.match(inline,boot,"App boot changed: update compatibility harness to exercise migration explicitly");
  vm.runInContext(inline.replace(boot,""),context,{filename:"index-inline.js"});
  const run=s=>vm.runInContext(s,context);
  return {run,ctx:context,storage,openCalls,writes,get saved(){return saved}};
}
const initialBank=JSON.parse(old(initial,"bank.json")),qSingle=initialBank.questions.filter(q=>q.type==="single"),qMulti=initialBank.questions.find(q=>q.type==="multi"),qFill=initialBank.questions.find(q=>q.type==="fill"),alias=Object.keys(initialBank.dedupmap)[0];
const importQ={id:"COMPAT-SYNTHETIC-IMPORT",subject:"地理",topic:"测试",prompt:"合成兼容性测试题，不是真实记录",type:"single",options:["甲","乙","丙","丁"],answer:0,explanation:"",source:"兼容性测试",kind:"用户导入"};
const start=Date.parse("2026-12-24T02:00:00Z"),attempt=(id,choice,correct,time,self=false)=>({id,choice,correct,time,self});
const fixture={schema:1,imported:[importQ],attempts:[
  attempt(qSingle[0].id,0,false,start),attempt(qSingle[0].id,1,true,start+1000),
  attempt(qMulti.id,3,false,start+2000),attempt(qFill.id,"合成填空答案",false,start+3000,true),
  attempt(alias,0,true,start+4000),attempt(importQ.id,0,true,start+5000)
]};
const latestSource={html,subjects:read("subjects.js"),rewards:read("rewards.js"),sync:read("sync.js")};
const sourceAt=ref=>{const h=old(ref,"index.html");return {html:h,subjects:h.includes('src="./subjects.js"')?old(ref,"subjects.js"):null,rewards:old(ref,"rewards.js"),sync:old(ref,"sync.js")}};
const defaultV1=[{version:1,from:"2026-12-24",target:20}];
const getRules=x=>clone(x.run('typeof REWARD_RULES==="undefined"?'+JSON.stringify(defaultV1)+':REWARD_RULES'));
const candidate=makeRuntime(latestSource),rules=getRules(candidate);
function verifyRules(prior,current,checkFuture=false,today=new Date(Date.now()+8*3600000).toISOString().slice(0,10)){
  assert.ok(Array.isArray(current)&&current.length>=prior.length,"Previously published reward rules removed");
  assert.deepEqual(current.slice(0,prior.length),prior,"Previously published reward rule rewritten");
  for(let i=0;i<current.length;i++){
    const r=current[i];
    const expanded=r.mode==="multiple"&&r.catalog==="expanded";
    assert.deepEqual(Object.keys(r).sort(),expanded?["catalog","from","mode","target","version"]:["from","target","version"]);
    if(expanded)assert.ok(r.version>1,"Expanded collection requires a new rule version");
    assert.equal(r.version,i+1);
    assert.match(r.from,/^\d{4}-\d\d-\d\d$/);
    assert.equal(new Date(r.from+"T00:00:00Z").toISOString().slice(0,10),r.from,"Invalid reward rule date");
    assert.ok(Number.isInteger(r.target)&&r.target>0&&r.target<=bank.questions.length,"Invalid daily target");
    if(i)assert.ok(r.from>current[i-1].from,"Reward dates must increase");
    if(checkFuture&&i>=prior.length)assert.ok(r.from>today,"New reward rule must start after the current Beijing date");
  }
}
const prev=makeRuntime(sourceAt(base));
const currentSubjects=clone(candidate.run("SUBJECTS.map(s=>({id:s.id,name:s.name}))"));
assert.equal(new Set(currentSubjects.map(s=>s.id)).size,currentSubjects.length,"Duplicate subject ID");
assert.equal(new Set(currentSubjects.map(s=>s.name)).size,currentSubjects.length,"Duplicate subject name");
for(const name of new Set(bank.questions.map(q=>q.subject))) assert.ok(currentSubjects.some(s=>s.name===name),"Unregistered question subject: "+name);
if(sourceAt(base).subjects)for(const oldSubject of clone(prev.run("SUBJECTS.map(s=>({id:s.id,name:s.name}))")))assert.ok(currentSubjects.some(s=>s.id===oldSubject.id&&s.name===oldSubject.name),"Released subject removed or renamed: "+oldSubject.id);

verifyRules(defaultV1,rules);
verifyRules(getRules(prev),rules,true);
const oldCatalog=prev.run('JSON.stringify(REWARD_CATALOG.map(c=>c.id))');
assert.equal(candidate.run('JSON.stringify(REWARD_CATALOG.map(c=>c.id))'),oldCatalog,"Published collectible catalog order changed");
const cardMap='JSON.stringify(Array.from({length:240},(_,i)=>{let c=rewardCard(i);return [c.id,c.edition,c.editionName]}))';
assert.equal(candidate.run(cardMap),prev.run(cardMap),"Historical collectible editions or identities changed");
if(prev.run('typeof REWARD_EXPANDED_CATALOG!=="undefined"')){
  assert.equal(candidate.run('JSON.stringify(REWARD_EXPANDED_CATALOG)'),prev.run('JSON.stringify(REWARD_EXPANDED_CATALOG)'),"Published V2 catalog or metadata changed");
  const expandedMap='JSON.stringify(Array.from({length:360},(_,i)=>{let c=rewardExpandedCard(i);return [c.key,c.id,c.edition,c.editionName]}))';
  assert.equal(candidate.run(expandedMap),prev.run(expandedMap),"Published V2 collectible identity or edition changed");
}


// Prove the guard actually catches destructive changes, rather than just passing the good case.
const tiny={questions:[{id:"q1",type:"single",answer:0,options:["a","b","c","d"]}],dedupmap:{alias:{id:"q1",choiceMap:[0,1,2,3]}}};
assert.throws(()=>verifyBank(tiny,{questions:[],dedupmap:{}}),/removed/);
assert.throws(()=>verifyBank(tiny,{questions:[{...tiny.questions[0],answer:1}],dedupmap:tiny.dedupmap}),/encoding/);
assert.throws(()=>verifyBank(tiny,{questions:[{...tiny.questions[0],options:["b","a","c","d"]}],dedupmap:tiny.dedupmap}),/reordered/);
assert.throws(()=>verifyRules(defaultV1,[{...defaultV1[0],target:30}]),/rewritten/);
assert.throws(()=>verifyRules(defaultV1,[...defaultV1,{version:2,from:"2026-12-25",target:30}],true,"2026-12-25"),/after the current/);

// Validate the real old IndexedDB/localStorage loader and backup reader against candidate code.
async function loadSnapshot(rt){
  await rt.run("load()");rt.run("migrateState()");await rt.run("save()");
  return clone(rt.run("state"));
}
async function checkStoredData(ref){
  const oldSource=sourceAt(ref),before=makeRuntime(oldSource,{fixture}),after=makeRuntime(latestSource,{fixture});
  const a=await loadSnapshot(before),b=await loadSnapshot(after);
  assert.deepEqual(after.openCalls,[["shengdi2027-local",1]],"IndexedDB name/schema version changed");
  assert.deepEqual(b,a,"V8 learning data changed during load/migration");
  assert.deepEqual(after.saved,b,"IndexedDB save did not retain all records");
  assert.deepEqual(clone(after.run("SYNC_KEYS")),clone(before.run("SYNC_KEYS")),"Authentication or binding storage keys changed");
  assert.equal(after.run("SYNC_TABLE"),before.run("SYNC_TABLE"),"Cloud attempt table changed");
  // V17 adds derived review fields; the six published historical counters must remain identical.
  const snapshot='JSON.stringify([...progress().entries()].filter(([id,p])=>p.attempts>0).map(([id,{attempts,correct,wrong,streak,lastWrong,last}])=>[id,{attempts,correct,wrong,streak,lastWrong,last}]).sort((a,b)=>a[0].localeCompare(b[0])))';
  assert.equal(after.run(snapshot),before.run(snapshot),"Historical wrong/correct/streak counters changed");
  const wrong='JSON.stringify(wrongItems().map(q=>q.id).sort())';
  assert.equal(after.run(wrong),before.run(wrong),"Historical wrong-question list changed");
  for(const evt of fixture.attempts){
    before.ctx.inputEvent=evt;after.ctx.inputEvent=evt;
    const e0=clone(await before.run("syncEvent(inputEvent)")),e1=clone(await after.run("syncEvent(inputEvent)"));
    assert.deepEqual(e1,e0,"Cloud natural event key changed");
    after.ctx.event=e1;
    assert.deepEqual(clone(after.run('syncFromRow(syncToRow(event.key,event.attempt,"synthetic-owner"))')),e1.attempt,"Cloud row roundtrip changed");
  }
  const fall=makeRuntime(latestSource,{fixture,fallback:true});
  const f=await loadSnapshot(fall);assert.deepEqual(f,b,"localStorage fallback lost historical records");
  assert.deepEqual(JSON.parse(fall.storage.get("shengdi2027-state")),b,"Fallback save changed storage key");
  // Restore a real v1-format synthetic export, then merge it into an already-bound device.
  const restore=makeRuntime(latestSource);
  restore.ctx.oldBackup={text:async()=>JSON.stringify(fixture)};
  await restore.run("restore(oldBackup)");
  assert.deepEqual(clone(restore.run("state")),b,"Old backup restore lost records");
  restore.ctx.extra=attempt(qSingle[1].id,1,true,start+10000);
  restore.run('state.attempts.push(extra);syncBinding={userId:"synthetic-owner"}');
  await restore.run("restore(oldBackup)");
  const united=clone(restore.run("state.attempts"));
  assert.equal(united.length,b.attempts.length+1,"Bound restore did not merge append-only");
  assert.ok(united.some(x=>x.id===qSingle[1].id),"Bound restore lost a newer attempt");
}
function compareRewardHistory(ref){
  const prior=makeRuntime(sourceAt(ref)),priorRules=getRules(prior),fresh=makeRuntime(latestSource);
  const newRule=rules[priorRules.length],cutoff=newRule?Date.parse(newRule.from+"T00:00:00+08:00"):Infinity;
  const samples=[];
  // Generate old data in each previously published rule phase, including a just-short day.
  for(const rule of priorRules){
    const t=Date.parse(rule.from+"T12:00:00+08:00");
    for(let day=0;day<13;day++){
      const date=t+day*86400000;
      if(date>=cutoff)continue;
      const active=priorRules.filter(r=>Date.parse(r.from+"T00:00:00+08:00")<=date).at(-1);
      if(!active)continue;
      const target=active.target;
      const n=day===5?target-1:target;
      for(let i=0;i<n;i++)samples.push(attempt(initialBank.questions[i%initialBank.questions.length].id,0,i%2===0,date+i));
      if(n)samples.push({...samples.at(-1)});
    }
  }
  const testNow=Math.max(start,...samples.map(x=>x.time))+10000;
  const known=[...catalogIds],expr='JSON.stringify((()=>{let r=rewardCompute(fixtureAttempts,new Set(fixtureIds),fixtureNow);return {days:r.days,cards:r.cards.map(c=>[c.id,c.edition,c.editionName,c.date]),streak:r.streak,best:r.best,corrected:r.corrected}})())';
  for(const rt of [prior,fresh])Object.assign(rt.ctx,{fixtureAttempts:samples,fixtureIds:known,fixtureNow:testNow});
  assert.equal(fresh.run(expr),prior.run(expr),"Historically earned reward/card identity changed");
  if(priorRules.some(r=>r.mode==="multiple")&&!newRule){
    const multiRule=priorRules.find(r=>r.mode==="multiple"),t=Date.parse(multiRule.from+"T12:00:00+08:00"),more=[];
    for(let d=0;d<13;d++){let limit=[19,20,40,60,39,80][d%6];for(let i=0;i<limit;i++)more.push(attempt(initialBank.questions[i].id,0,i%3!==0,t+d*86400000+i));if(limit)more.push({...more.at(-1)})}
    const all=[...samples.filter(a=>a.time<t),...more],now=t+12*86400000+60000;
    const exact='JSON.stringify((()=>{let r=rewardCompute(fixtureAttempts,new Set(fixtureIds),fixtureNow);return {...r,todayIds:[...r.todayIds].sort()}})())';
    for(const rt of [prior,fresh])Object.assign(rt.ctx,{fixtureAttempts:all,fixtureIds:known,fixtureNow:now});
    assert.equal(fresh.run(exact),prior.run(exact),"V17 changed exact V16 rewards, keys, dates, rounds or partial progress");
  }
}
async function testCacheActivation(){
  let activate;const deleted=[],ctx={self:{location:{origin:"https://example.test"},clients:{claim:async()=>{}},addEventListener(k,fn){if(k==="activate")activate=fn}},caches:{keys:async()=>["shengdi-old-static","other-app-storage",sw.match(/const CACHE="([^"]+)"/)[1]],delete:async k=>deleted.push(k)}};
  vm.createContext(ctx);vm.runInContext(sw,ctx);let pending;activate({waitUntil:p=>pending=p});await pending;
  assert.deepEqual(deleted,["shengdi-old-static"],"PWA activation must only remove older static caches");
}
(async()=>{
  for(const ref of refs){await checkStoredData(ref);compareRewardHistory(ref)}
  await testCacheActivation();
  console.log("PASS upgrade gate: "+bank.questions.length+" stable/unique IDs; "+Object.keys(bank.dedupmap).length+" aliases; old IndexedDB, localStorage and backup/merge; cloud event hash, wrong-question statistics, reward rules and card identities; "+paths.length+" cache paths.");
  console.log("Compared against "+refs.map(x=>x.slice(0,8)).join(", ")+"; no actual user/cloud records accessed.");
})().catch(e=>{console.error(e);process.exitCode=1});
