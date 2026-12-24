/* 生地练：单人、离线优先、追加式同步。无 CDN 或第三方 SDK。 */
"use strict";
const SYNC_KEYS = {config:"shengdi-sync-v1-config", session:"shengdi-sync-v1-session", binding:"shengdi-sync-v1-binding", last:"shengdi-sync-v1-last"};
const SYNC_TABLE = "shengdi_attempts_v1";
let syncConfig = null, syncSession = null, syncBinding = null, syncLast = null;
let syncReady = false, syncBusy = false, syncDirty = false, syncTimer = null, syncInterval = null, syncMessage = "", syncMode = "off", syncGeneration = 0;
let syncCycle = null;

function syncRead(key) {
  try { const v=localStorage.getItem(key); return v ? JSON.parse(v) : null; } catch (_) { return null; }
}
function syncWrite(key, value) {
  if (value===null) localStorage.removeItem(key); else localStorage.setItem(key,JSON.stringify(value));
}
function syncValidateConfig(raw) {
  const url=String(raw?.url||"").trim().replace(/\/$/,""), key=String(raw?.publicKey||"").trim();
  if (!/^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(url)) throw new Error("请填写 Supabase 项目的 HTTPS Project URL（*.supabase.co）。");
  let isPublic=/^sb_publishable_[A-Za-z0-9_-]+$/.test(key);
  if (!isPublic && /^eyJ[A-Za-z0-9_-]*\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(key)) {
    try { const b=key.split(".")[1].replace(/-/g,"+").replace(/_/g,"/"); isPublic=JSON.parse(atob(b)).role==="anon"; } catch (_) {}
  }
  if (!isPublic) throw new Error("只接受 Publishable key 或旧版 anon key，禁止 Admin/Secret/service_role key。");
  return {url:url.toLowerCase(),publicKey:key};
}
function syncStatusText() {
  if (!syncConfig) return "未配置 · 继续本机刷题";
  if (!syncSession) return syncMode==="error"&&syncMessage?"未登录 · "+syncMessage:"未登录 · 学习记录保存在本机";
  if (!navigator.onLine) return "当前离线 · 待联网同步";
  if (syncBusy) return "正在同步…";
  if (syncMode==="error") return "同步未完成 · "+syncMessage;
  if (syncDirty) return "有待同步的答题记录";
  if (syncLast?.time) return "最近同步 "+new Date(syncLast.time).toLocaleString("zh-CN",{hour12:false})+" · "+syncLast.count+" 条云端记录";
  return "已登录 · 等待首次同步";
}
function syncPanel() {
  const cfg=syncConfig||{};
  const bound=!!syncBinding, active=!!syncSession, disabled=syncBusy?'disabled':'';
  const configured=!!syncConfig, account=active?syncSession.email||"已登录":"";
  return '<section class="card sync-card" style="margin-bottom:14px"><div class="row"><h3>跨设备同步</h3><span class="tag">'+(active?'已登录':configured?'待登录':'本机模式')+'</span></div>'+
  '<p id="syncStatus" role="status" aria-live="polite">'+h(syncStatusText())+'</p>'+
  (active?'<p class="sync-account">'+h(account)+'</p><div class="actions"><button class="primary" data-sync-act="now" '+disabled+'>立即同步</button><button class="quiet" data-sync-act="logout" '+disabled+'>退出登录</button></div><p class="small">退出不会删除本机记录。再次登录同一个账号后继续合并同步。</p>':
  (configured?'<form data-sync-form="login" class="sync-form"><label for="syncEmail">账号邮箱</label><input id="syncEmail" type="email" autocomplete="username" required placeholder="在 Supabase 创建的邮箱"><label for="syncPassword">密码</label><input id="syncPassword" type="password" autocomplete="current-password" required placeholder="账号密码"><button class="primary wide" type="submit" '+disabled+'>登录并合并学习记录</button></form>':'<p>填写你的 Supabase 项目配置后，即可登录单用户账号。</p>')+
  '<details class="sync-config" '+(!configured?'open':'')+'><summary>云端连接配置</summary><form data-sync-form="config" class="sync-form"><label for="syncUrl">Project URL</label><input id="syncUrl" type="url" autocomplete="off" spellcheck="false" placeholder="https://项目ID.supabase.co" value="'+h(cfg.url||"")+'" '+(bound?'readonly':'')+' required><label for="syncKey">Publishable key（或 anon key）</label><input id="syncKey" type="text" autocomplete="off" spellcheck="false" value="'+h(cfg.publicKey||"")+'" placeholder="sb_publishable_…" required><button class="secondary wide" type="submit" '+disabled+'>保存连接配置</button></form>'+(bound?'<p class="small">本机已绑定此项目和账号；为避免串号，不允许改到其他项目。</p>':'')+'</details>')+
  '<p class="small" style="margin-top:9px">联网时同步答题记录，错题与统计在各设备根据记录重新计算。完整题库、图片及自定义导入题目仅存本机；密码仅用于 Supabase 登录认证，不写入同步表；不使用管理员密钥。'+(!active?'登录前请先确认本机记录属于该账号。':'')+'</p></section>';
}
function syncMini() {
  return '<div class="card row sync-mini" style="margin-top:12px"><div><h3>跨设备同步</h3><p id="syncMiniStatus">'+h(syncStatusText())+'</p></div><button class="secondary" data-act="settings">'+(syncSession?'查看':'设置')+'</button></div>';
}
function syncPaint(full=false) {
  const label=document.getElementById?.("syncStatus"), mini=document.getElementById?.("syncMiniStatus");
  if (label) label.textContent=syncStatusText();
  if (mini) mini.textContent=syncStatusText();
  if(full && page==="settings") render();
  if(page==="settings") document.querySelectorAll?.("[data-sync-act], [data-sync-form] button[type='submit']").forEach(el=>el.disabled=syncBusy);
}
function syncFail(e) {
  syncMode="error"; syncMessage=e instanceof Error?e.message:String(e);
  // Avoid leaking server payloads or credentials to the UI.
  syncMessage=syncMessage.slice(0,180); syncPaint();
}
function syncSafeSession(data, cfg=syncConfig) {
  if (!data?.access_token || !data?.refresh_token || !data?.user?.id) throw new Error("身份服务未返回有效会话。");
  const {id,email}=data.user;
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) throw new Error("无效账号标识。");
  return {url:cfg.url,userId:id,email:String(email||""),accessToken:String(data.access_token),refreshToken:String(data.refresh_token),expiresAt:Number(data.expires_at||Math.floor(Date.now()/1000)+Number(data.expires_in||3600))};
}
function syncStoreSession(s) { syncWrite(SYNC_KEYS.session,s); syncSession=s; }
function syncSessionMatches(s) {
  return !!(s && syncConfig && s.url===syncConfig.url && s.userId===syncBinding?.userId && s.accessToken && s.refreshToken && Number.isFinite(s.expiresAt));
}
async function syncRequest(path,{method="GET",body,token,headers={},cfg=syncConfig}={}) {
  // Only validated Supabase project origins; never send credentials to arbitrary host.
  if(!cfg) throw new Error("尚未配置云端项目。");
  const controller=new AbortController(), deadline=setTimeout(()=>controller.abort(),15000);
  try {
    const r=await fetch(cfg.url+path,{method,headers:{"apikey":cfg.publicKey,...(token?{"Authorization":"Bearer "+token}:{}),...(body!==undefined?{"Content-Type":"application/json"}:{}),...headers},body:body===undefined?undefined:JSON.stringify(body),signal:controller.signal,cache:"no-store",credentials:"omit",redirect:"error"});
    if(!r.ok) {
      const e=new Error(r.status===400&&path.includes("grant_type=password")?"账号或密码错误，或账号尚未确认。":r.status===401||r.status===403?"账号认证或云端权限校验失败。":r.status===404?"未找到同步数据表，请先执行后端配置 SQL。":r.status===429?"访问次数受限，请稍后再试。":"云端请求失败（HTTP "+r.status+"）。");
      e.httpStatus=r.status; throw e;
    }
    if(r.status===204) return null;
    const text=await r.text(); return text?JSON.parse(text):null;
  } catch(e) {
    if(e?.httpStatus) throw e;
    if(e?.name==="AbortError") throw new Error("连接超时，答题记录仍保存在本机。");
    throw new Error("网络连接失败，答题记录仍保存在本机。");
  } finally {clearTimeout(deadline);}
}
async function syncLogin(email,password) {
  if(syncBusy||!syncConfig) return;
  if(!globalThis.isSecureContext||!globalThis.crypto?.subtle) throw new Error("同步需要 HTTPS 或 localhost；本机刷题仍可使用。");
  if(!navigator.onLine) throw new Error("请联网后登录。");
  if(!syncBinding && !confirm("登录会将目前本机的答题记录合并到该账号。请确认这些记录属于你本人。")) return;
  syncBusy=true;syncMode="running";syncPaint();
  try {
    const data=await syncRequest("/auth/v1/token?grant_type=password",{method:"POST",body:{email,password}});
    const s=syncSafeSession(data);
    if(syncBinding&&(syncBinding.url!==s.url||syncBinding.userId!==s.userId)) throw new Error("本机仅允许原绑定账号；未上传任何记录。");
    // Verify RLS/table is reachable before binding local records.
    const owner=await syncRequest("/rest/v1/shengdi_sync_owner_v1?select=user_id&limit=1",{token:s.accessToken});
    if(!Array.isArray(owner)||owner.length!==1||owner[0].user_id!==s.userId)throw new Error("该账号不是后端允许的唯一同步账号；未上传任何记录。");
    const result=await syncRequest("/rest/v1/"+SYNC_TABLE+"?select=event_id&limit=1",{token:s.accessToken});
    if(!Array.isArray(result)) throw new Error("同步表无法读取。");
    const binding={url:s.url,userId:s.userId}; syncWrite(SYNC_KEYS.binding,binding);syncBinding=binding;
    syncStoreSession(s);syncGeneration++;
    syncDirty=true;syncMode="ready";syncMessage="";
  } catch(e) {syncFail(e);throw e;} finally {syncBusy=false;syncPaint(true);}
  await syncRun();
}
async function syncWithAuthLock(fn) {
  if(navigator.locks?.request) return navigator.locks.request("shengdi-sync-auth-v1",fn);
  return fn();
}
async function syncAccessToken(force=false,badToken="") {
  return syncWithAuthLock(async()=>{
    const stored=syncRead(SYNC_KEYS.session);
    if(syncSessionMatches(stored)) syncSession=stored;
    if(!syncSession) throw new Error("请先登录。");
    if ((!force || (badToken && badToken!==syncSession.accessToken)) && syncSession.expiresAt>Date.now()/1000+60) return syncSession.accessToken;
    try {
      const s=syncSafeSession(await syncRequest("/auth/v1/token?grant_type=refresh_token",{method:"POST",body:{refresh_token:syncSession.refreshToken}}));
      if(s.userId!==syncBinding?.userId||s.url!==syncBinding?.url) throw new Error("账号不匹配，请重新登录。");
      syncStoreSession(s);return s.accessToken;
    } catch(e) {
      if(e.httpStatus===400||e.httpStatus===401||e.httpStatus===403) {
        const recent=syncRead(SYNC_KEYS.session);
        if(syncSessionMatches(recent)&&recent.refreshToken!==syncSession.refreshToken&&recent.expiresAt>Date.now()/1000+15){syncSession=recent;return recent.accessToken;}
        syncStoreSession(null);syncGeneration++;syncPaint(true);throw new Error("登录已过期，请重新登录；本机记录未删除。");
      }
      throw e;
    }
  });
}
async function syncCloud(path,options={}) {
  let token=await syncAccessToken();
  try{return await syncRequest(path,{...options,token});}
  catch(e){if(e.httpStatus!==401)throw e;token=await syncAccessToken(true,token);return syncRequest(path,{...options,token});}
}
/* Natural-key SHA-256 ensures old backups and repeated imports do not create
   repeated attempts. Exact same question/time/answer/result is one event. */
function syncCanonical(old) {
  if(!old||typeof old!=="object")return null;
  const a=migrateAttempt(old);
  if(!a||typeof a.id!=="string"||!a.id.trim()||a.id.length>150||typeof a.correct!=="boolean"||
    !Number.isSafeInteger(a.time)||a.time<0||a.time>8640000000000000||
    !((typeof a.choice==="string"&&a.choice.length<=65536)||(Number.isInteger(a.choice)&&a.choice>=0&&a.choice<=15))) return null;
  return {id:a.id,choice:a.choice,correct:a.correct,time:a.time,self:!!a.self};
}
async function syncEvent(a) {
  const canonical=syncCanonical(a);if(!canonical) return null;
  const bytes=new TextEncoder().encode(JSON.stringify([canonical.id,canonical.choice,canonical.correct,canonical.time,canonical.self]));
  const digest=await crypto.subtle.digest("SHA-256",bytes);
  const key=Array.from(new Uint8Array(digest),v=>v.toString(16).padStart(2,"0")).join("");
  return {key,attempt:canonical};
}
async function syncIndex(attempts) {
  const map=new Map(); const invalid=[];
  // Small batches avoid unbounded promises for long histories.
  for(let i=0;i<attempts.length;i+=150) {
    const chunk=attempts.slice(i,i+150), events=await Promise.all(chunk.map(syncEvent));
    for(let j=0;j<events.length;j++){const e=events[j];if(e)map.set(e.key,e.attempt);else invalid.push(chunk[j]);}
  }
  return {map,invalid};
}
const syncSame=(a,b)=>a.id===b.id&&a.choice===b.choice&&a.correct===b.correct&&a.time===b.time&&!!a.self===!!b.self;
function syncSorted(map,invalid=[]) {
  return [...map.entries()].sort((a,b)=>a[1].time-b[1].time||a[0].localeCompare(b[0])).map(x=>x[1]).concat(invalid);
}
function syncFromRow(row) {
  return {id:row.question_id,choice:row.choice,correct:row.correct,time:Number(row.answered_at),self:row.self_graded};
}
function syncToRow(key,a,uid) {
  return {user_id:uid,event_id:key,question_id:a.id,choice:a.choice,correct:a.correct,answered_at:a.time,self_graded:a.self};
}
async function syncPull() {
  let cursor="",map=new Map(),n=0;
  // Keyset paging, not offset; even >1000 records are synchronized.
  for(let pageNo=0;pageNo<1000;pageNo++){
    const query=new URLSearchParams({select:"event_id,question_id,choice,correct,answered_at,self_graded",order:"event_id.asc",limit:"500"});
    if(cursor)query.set("event_id","gt."+cursor);
    const rows=await syncCloud("/rest/v1/"+SYNC_TABLE+"?"+query);
    if(!Array.isArray(rows))throw new Error("云端返回了无效的答题记录。");
    if(!rows.length)return {map,count:n};
    for(const row of rows) {
      if(!/^[0-9a-f]{64}$/.test(row.event_id)||row.event_id<=cursor)throw new Error("云端记录索引异常，请联系管理员。");
      cursor=row.event_id;
      const e=await syncEvent(syncFromRow(row));
      if(!e)throw new Error("云端答题数据格式异常，请先备份。");
      map.set(e.key,e.attempt);n++;
    }
  }
  throw new Error("云端记录数量超出单次同步范围，请保留本地备份。");
}
async function syncPush(items,uid) {
  for(let i=0;i<items.length;i+=100) {
    await syncCloud("/rest/v1/"+SYNC_TABLE+"?on_conflict=user_id,event_id",{
      method:"POST",headers:{"Prefer":"resolution=ignore-duplicates,return=minimal"},
      body:items.slice(i,i+100).map(([key,a])=>syncToRow(key,a,uid))
    });
  }
}
async function syncRun() {
  if(!syncReady||!syncSession||!syncConfig) return false;
  if(syncCycle)return syncCycle;
  if(!navigator.onLine){syncPaint();return false;}
  if(syncBusy)return false;
  syncBusy=true;syncMode="running";syncMessage="";syncPaint();
  const generation=syncGeneration;
  syncCycle=(async()=>{
    try {
      // Download before upload; union is append-only and retries are idempotent.
      const remote=await syncPull(), start=await syncIndex(state.attempts.slice());
      if(generation!==syncGeneration||!syncSession)throw new Error("会话已更改。");
      const missing=[...start.map].filter(([key])=>!remote.map.has(key));
      await syncPush(missing,syncSession.userId);
      if(generation!==syncGeneration||!syncSession)throw new Error("会话已更改。");
      // Re-read state at merge time: do not discard answers submitted during network operations.
      let currentArray,current;
      for(let tryNo=0;tryNo<4;tryNo++){
        currentArray=state.attempts;const count=currentArray.length;
        current=await syncIndex(currentArray.slice());
        if(currentArray===state.attempts&&count===state.attempts.length)break;
        current=null;
      }
      if(!current)throw new Error("答题记录持续变化，请稍后同步。");
      for(const [key,a] of remote.map)if(!current.map.has(key))current.map.set(key,a);
      for(const [key,a] of start.map)if(!current.map.has(key))current.map.set(key,a);
      const combined=syncSorted(current.map,current.invalid);
      const changed=combined.length!==state.attempts.length||combined.some((a,i)=>!state.attempts[i]||!syncSame(a,state.attempts[i]));
      const mergedCount=combined.length;
      if(changed){state.attempts=combined;await save();}
      const uploadedKeys=new Set([...remote.map.keys(),...missing.map(([k])=>k)]);
      syncDirty=[...current.map.keys()].some(k=>!uploadedKeys.has(k))||state.attempts.length!==mergedCount;
      syncLast={time:Date.now(),count:uploadedKeys.size};syncWrite(SYNC_KEYS.last,syncLast);
      if(current.invalid.length){syncMode="error";syncMessage=current.invalid.length+" 条异常本地记录未上传，已保留在本机。";}
      else {syncMode="ready";syncMessage="";}
      if(page!=="session"&&page!=="settings"&&changed)render();
      return true;
    } catch(e){syncFail(e);return false;}
    finally {
      syncBusy=false;syncCycle=null;syncPaint();
      if(syncDirty&&syncMode==="ready")syncSchedule(1000);
    }
  })();
  return syncCycle;
}
function syncSchedule(delay=1300) {
  syncDirty=true;syncPaint();
  if(!syncReady||!syncSession||!navigator.onLine)return;
  if(syncTimer)clearTimeout(syncTimer);
  syncTimer=setTimeout(()=>{syncTimer=null;syncRun();},delay);
}
async function syncLogout() {
  if(syncBusy||!syncSession)return;
  if(!confirm("退出登录？本机已保存的答题记录仍保留，重新登录同一账号后继续同步。"))return;
  const token=syncSession.accessToken;syncGeneration++;syncBusy=true;syncPaint();
  if(syncTimer)clearTimeout(syncTimer);syncTimer=null;
  try{if(navigator.onLine)await syncRequest("/auth/v1/logout?scope=local",{method:"POST",token});}catch(_){}
  try{syncStoreSession(null);}catch(_){syncSession=null;}
  syncBusy=false;syncMode="off";syncMessage="";syncPaint(true);
}
function syncInit() {
  try {
    syncBinding=syncRead(SYNC_KEYS.binding);syncLast=syncRead(SYNC_KEYS.last);
    const cfg=syncRead(SYNC_KEYS.config)||window.SHENGDI_SYNC_CONFIG;
    if(cfg?.url&&cfg?.publicKey){syncConfig=syncValidateConfig(cfg);if(syncBinding&&syncConfig.url!==syncBinding.url){syncConfig=null;throw new Error("配置与本机绑定项目不符，请恢复原连接配置。");}}
    const stored=syncRead(SYNC_KEYS.session);if(syncSessionMatches(stored))syncSession=stored;
  }catch(e){syncFail(e);}
  syncReady=true;
  if(syncSession){syncDirty=true;syncRun();}
  syncInterval=setInterval(()=>{if(syncSession&&navigator.onLine&&!document.hidden)syncRun();},45000);
  window.addEventListener("online",()=>{syncPaint();if(syncSession)syncRun();});
  window.addEventListener("offline",()=>syncPaint());
  window.addEventListener("focus",()=>{if(syncSession&&navigator.onLine)syncRun();});
  document.addEventListener("visibilitychange",()=>{if(!document.hidden&&syncSession&&navigator.onLine)syncRun();});
  window.addEventListener("storage",e=>{
    if(e.key===SYNC_KEYS.session){const current=syncRead(SYNC_KEYS.session);if(syncSessionMatches(current))syncSession=current;else if(!current){syncSession=null;syncGeneration++;}syncPaint(true);}
  });
  syncPaint(true);
}
document.addEventListener("submit",async e=>{
  const form=e.target.closest?.("[data-sync-form]");if(!form)return;e.preventDefault();
  if(syncBusy)return;
  try{
    if(form.dataset.syncForm==="config"){
      const cfg=syncValidateConfig({url:document.getElementById("syncUrl").value,publicKey:document.getElementById("syncKey").value});
      if(syncBinding&&syncBinding.url!==cfg.url)throw new Error("已绑定原项目；不能改到其他项目。");
      syncWrite(SYNC_KEYS.config,cfg);syncConfig=cfg;syncMode="off";syncMessage="";syncPaint(true);
    }else if(form.dataset.syncForm==="login"){
      const email=document.getElementById("syncEmail").value.trim(),pw=document.getElementById("syncPassword"),password=pw.value;pw.value="";
      await syncLogin(email,password);
    }
  }catch(e){syncFail(e);const label=document.getElementById("syncStatus");if(label)label.textContent=e.message;}
});
document.addEventListener("click",e=>{
  const button=e.target.closest?.("[data-sync-act]");if(!button||button.disabled)return;
  if(button.dataset.syncAct==="now")syncRun();
  if(button.dataset.syncAct==="logout")syncLogout();
});
