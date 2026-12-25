/* 生地练 · 由同步后的答题记录推导打卡与静态收藏。照片复用 yan/geo，署名逐项保留。 */
"use strict";
const REWARD_CATALOG=[
  {
    "id": "ak47",
    "name": "AK-47",
    "country": "苏联",
    "kind": "步枪",
    "imageAlt": "AK-47 实物照片",
    "image": "./assets/rewards/ak47.png",
    "credit": {
      "author": "Cpl. D.A. Haynes",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "source": "https://commons.wikimedia.org/wiki/File:AK-47_type_II.png"
    }
  },
  {
    "id": "m4a1",
    "name": "M4A1",
    "country": "美国",
    "kind": "卡宾枪",
    "imageAlt": "M4A1 实物照片",
    "image": "./assets/rewards/m4a1.png",
    "credit": {
      "author": "Source: PEO Soldier Derivative: User:MathKnight",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "source": "https://commons.wikimedia.org/wiki/File:M4A1-flattop.png"
    }
  },
  {
    "id": "mp5",
    "name": "MP5",
    "country": "德国",
    "kind": "冲锋枪",
    "imageAlt": "MP5 实物照片",
    "image": "./assets/rewards/mp5.jpg",
    "credit": {
      "author": "Heckler_&amp;_Koch_MP5.jpg : Samuli Silvennoinen derivative work: Regi51",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Heckler_%26_Koch_MP5-2.jpg"
    }
  },
  {
    "id": "aug",
    "name": "Steyr AUG",
    "country": "奥地利",
    "kind": "步枪",
    "imageAlt": "Steyr AUG 实物照片",
    "image": "./assets/rewards/aug.png",
    "credit": {
      "author": "MoserB",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Steyr_AUG_5,56_mm_noBG.png"
    }
  },
  {
    "id": "famas",
    "name": "FAMAS F1",
    "country": "法国",
    "kind": "步枪",
    "imageAlt": "FAMAS F1 实物照片",
    "image": "./assets/rewards/famas.jpg",
    "credit": {
      "author": "Rama",
      "license": "CC BY-SA 2.0 fr",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/fr/deed.en",
      "source": "https://commons.wikimedia.org/wiki/File:FAMAS_F1_with_bayonet.jpg"
    }
  },
  {
    "id": "p90",
    "name": "FN P90",
    "country": "比利时",
    "kind": "个人防卫武器",
    "imageAlt": "FN P90 实物照片",
    "image": "./assets/rewards/p90.jpg",
    "credit": {
      "author": "DickClarkMises",
      "license": "CC0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "source": "https://commons.wikimedia.org/wiki/File:FN_P90_PDW.jpg"
    }
  },
  {
    "id": "scar",
    "name": "FN SCAR-L",
    "country": "比利时",
    "kind": "步枪",
    "imageAlt": "FN SCAR-L 实物照片",
    "image": "./assets/rewards/scar.png",
    "credit": {
      "author": "Mitch Barrie；背景移除：Auge=mit",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "source": "https://commons.wikimedia.org/wiki/File:FN_SCAR-L_noBG.png"
    }
  },
  {
    "id": "g36",
    "name": "G36",
    "country": "德国",
    "kind": "步枪",
    "imageAlt": "G36 实物照片",
    "image": "./assets/rewards/g36.png",
    "credit": {
      "author": "Quelle: DomoK / Freisteller, Erweiterung, Bildbearbeitung &amp; Retusche von Auge=mit",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Gewehr_G36_noBG.png"
    }
  },
  {
    "id": "glock",
    "name": "GLOCK 19",
    "country": "奥地利",
    "kind": "手枪",
    "imageAlt": "GLOCK 19 实物照片",
    "image": "./assets/rewards/glock.jpg",
    "credit": {
      "author": "Martin1998cz",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Glock_19_Gen_4_white_background.JPG"
    }
  },
  {
    "id": "deagle",
    "name": "Desert Eagle",
    "country": "美国 / 以色列",
    "kind": "手枪",
    "imageAlt": "Desert Eagle 实物照片",
    "image": "./assets/rewards/deagle.jpg",
    "credit": {
      "author": "DeepThunder",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Desert_Eagle_Chrome_(cropped).JPG"
    }
  },
  {
    "id": "aw",
    "name": "AW · Psg 90",
    "country": "英国",
    "kind": "狙击步枪",
    "imageAlt": "AW · Psg 90 实物照片",
    "image": "./assets/rewards/aw.png",
    "credit": {
      "author": "Mr Bullitt",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Accuracy_International_Arctic_Warfare_-_Psg_90_G24.png"
    }
  },
  {
    "id": "m16",
    "name": "M16A1",
    "country": "美国",
    "kind": "步枪",
    "imageAlt": "M16A1 实物照片",
    "image": "./assets/rewards/m16.jpg",
    "credit": {
      "author": "U.S. Marine Corps photo illustration by Sgt. James Stanfield",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "source": "https://commons.wikimedia.org/wiki/File:M16A1_rifle.jpg"
    }
  }
];
// Published rules are append-only: never edit an effective historical rule.
const REWARD_RULES=Object.freeze([
  Object.freeze({version:1,from:"2026-12-24",target:20})
]);
const REWARD_START=REWARD_RULES[0].from;
function rewardRuleForDay(day,rules=REWARD_RULES){
  let active=null;
  for(const rule of rules){if(rule.from>day)break;active=rule}
  return active;
}
const REWARD_AUDIO="./assets/rewards/checkin.mp3";
const REWARD_SOUND_KEY="shengdi-reward-sound-v1", REWARD_CELEBRATED_KEY="shengdi-reward-celebrated-v1:";
const REWARD_EIGHT_HOURS=8*3600000;
function rewardDay(ts){return new Date(ts+REWARD_EIGHT_HOURS).toISOString().slice(0,10)}
function rewardPrev(day){return new Date(Date.parse(day+"T00:00:00Z")-86400000).toISOString().slice(0,10)}
function rewardEditionName(n){return ["经典卡","银辉卡","金边卡","星空典藏卡"][n]||"第 "+(n+1)+" 辑纪念卡"}
function rewardCard(i){const edition=Math.floor(i/REWARD_CATALOG.length),card=REWARD_CATALOG[i%REWARD_CATALOG.length];return {...card,edition,editionName:rewardEditionName(edition),index:i}}
function rewardCompute(attempts,knownIds,now=Date.now(),rules=REWARD_RULES){
  const today=rewardDay(now),todayTarget=rewardRuleForDay(today,rules)?.target??rules[0].target,byDate=new Map(),wrong=new Set(),corrected=new Set();
  // Immutable answer events are already synchronized. Derive deterministic, nonduplicate reward dates,
  // counting at most one graded response per question per China calendar day.
  const ordered=attempts.filter(a=>a&&knownIds.has(a.id)&&typeof a.correct==="boolean"&&Number.isSafeInteger(a.time)&&a.time>=0&&a.time<=now&&((Number.isInteger(a.choice)&&a.choice>=0&&a.choice<=15)||(typeof a.choice==="string"&&a.choice.trim().length>0)))
    .slice().sort((a,b)=>a.time-b.time||a.id.localeCompare(b.id)||Number(a.correct)-Number(b.correct));
  for(const a of ordered){
    const day=rewardDay(a.time);
    if(a.correct){if(wrong.has(a.id)&&rewardRuleForDay(day,rules))corrected.add(a.id);wrong.delete(a.id)}else wrong.add(a.id);
    if(!rewardRuleForDay(day,rules))continue;
    if(!byDate.has(day))byDate.set(day,new Set());
    byDate.get(day).add(a.id);
  }
  const days=[...byDate.entries()].filter(([day,ids])=>ids.size>=rewardRuleForDay(day,rules).target).map(([day])=>day).sort();
  const full=new Set(days),todayIds=byDate.get(today)||new Set();
  let run=0,best=0,previous="";
  for(const day of days){run=previous===rewardPrev(day)?run+1:1;best=Math.max(best,run);previous=day}
  let streak=0,cur=full.has(today)?today:rewardPrev(today);
  while(full.has(cur)){streak++;cur=rewardPrev(cur)}
  const cards=days.map((date,i)=>({...rewardCard(i),date}));
  return {today,todayTarget,todayIds,todayCount:todayIds.size,todayComplete:full.has(today),days,cards,streak,best,corrected:corrected.size,next:rewardCard(days.length)};
}
let rewardEditionView=null, rewardAudio=null,rewardDialog=null,rewardSoundFallback=true;
const rewardMemorySeen=new Set();
function rewardStatus(now=Date.now()){return rewardCompute(state.attempts,new Set(questionBank().map(q=>q.id)),now)}
function rewardSoundEnabled(){
  try{const v=localStorage.getItem(REWARD_SOUND_KEY);return v===null?rewardSoundFallback:v!=="0"}catch(_){return rewardSoundFallback}
}
function rewardSetSound(on){rewardSoundFallback=on;try{localStorage.setItem(REWARD_SOUND_KEY,on?"1":"0")}catch(_){}if(!on)rewardStopSound()}
function rewardMarkSeen(day){
  if(rewardMemorySeen.has(day))return false;
  try{if(localStorage.getItem(REWARD_CELEBRATED_KEY+day)==="1")return false;localStorage.setItem(REWARD_CELEBRATED_KEY+day,"1")}catch(_){}
  rewardMemorySeen.add(day);return true;
}
function rewardStopSound(){
  if(rewardAudio){try{rewardAudio.pause();rewardAudio.currentTime=0}catch(_){}}
}
function rewardPlaySound(force=false){
  if(!force&&!rewardSoundEnabled())return Promise.resolve(false);
  try{
    if(!rewardAudio){rewardAudio=new Audio(REWARD_AUDIO);rewardAudio.preload="auto"}
    rewardStopSound();rewardAudio.volume=0.8;
    return Promise.resolve(rewardAudio.play()).then(()=>true).catch(()=>false);
  }catch(_){return Promise.resolve(false)}
}
function rewardStartDaily(){
  const r=rewardStatus(),bank=questionBank(),pr=progress(),pool=shuffled(bank.filter(q=>!r.todayIds.has(q.id)));
  pool.sort((a,b)=>(pr.get(a.id)?.attempts>0)-(pr.get(b.id)?.attempts>0));
  const n=r.todayComplete?10:Math.max(1,r.todayTarget-r.todayCount);
  if(!pool.length){startPractice("全部","全部",10,"全部","全部");return}
  start(pool.slice(0,n),"每日打卡练习");
}
function rewardHome(){
  const r=rewardStatus(),n=Math.min(r.todayCount,r.todayTarget),left=Math.max(0,r.todayTarget-n);
  return '<section class="card checkin-card"><div class="checkin-top"><div><div class="small">每日打卡 · 北京时间</div><h3>'+(r.todayComplete?'今日打卡成功':'今天的学习挑战')+'</h3></div><span class="checkin-count">'+n+'<small> / '+r.todayTarget+'</small></span></div>'+bar(pct(n,r.todayTarget))+
  '<div class="checkin-prize"><img alt="" src="'+h(r.next.image)+'"><div><strong>'+(r.todayComplete?'下一张收藏卡':'今日奖励')+' · '+h(r.next.name)+'</strong><small>'+h(r.next.editionName)+' · '+(r.todayComplete?'明日继续打卡解锁':'再答 '+left+' 道不同的题即可解锁')+'</small><button class="reward-text-button" data-reward="detail" data-index="'+r.next.index+'">图鉴与图片署名</button></div></div>'+
  '<div class="checkin-actions"><button class="primary" data-act="daily">'+(r.todayComplete?'继续练习 10 题':'开始 '+left+' 题')+'</button><button class="secondary" data-page="collection">收藏馆</button></div><div class="checkin-meta"><span>连续打卡 '+r.streak+' 天</span><span>已收藏 '+r.cards.length+' 张</span><button class="reward-text-button" data-reward="sound" aria-pressed="'+rewardSoundEnabled()+'">'+(rewardSoundEnabled()?'♫ 音乐开':'♫ 音乐关')+'</button></div></section>';
}
function rewardSessionHint(){const r=rewardStatus(),n=Math.min(r.todayCount,r.todayTarget);return '<div class="checkin-session"><span>'+(r.todayComplete?'✓ 今日打卡成功':'今日打卡 '+n+' / '+r.todayTarget)+'</span><span>'+(r.todayComplete?'奖励已解锁':'还差 '+(r.todayTarget-n)+' 题')+'</span></div>'}
function rewardCredit(c){return '<details class="reward-credit"><summary>图片来源与授权</summary><p>'+h(c.credit.author)+' · <a href="'+h(c.credit.licenseUrl)+'" target="_blank" rel="noopener noreferrer">'+h(c.credit.license)+'</a> · <a href="'+h(c.credit.source)+'" target="_blank" rel="noopener noreferrer">原始照片</a></p></details>'}
function rewardCardArt(c,unlocked){
  return '<div class="reward-art '+(unlocked?'':'locked')+'">'+(unlocked?'<img src="'+h(c.image)+'" alt="'+h(c.imageAlt)+'" loading="lazy">':'<span aria-hidden="true">◇</span>')+'</div>';
}
function rewardCollection(){
  const r=rewardStatus(),active=Math.floor(r.cards.length/REWARD_CATALOG.length),last=Math.max(active,3);
  const ed=Math.max(0,Math.min(last,rewardEditionView===null?active:rewardEditionView));
  const count=Math.min(REWARD_CATALOG.length,Math.max(0,r.cards.length-ed*REWARD_CATALOG.length));
  const achieved=(label,done,detail)=>'<div class="reward-achievement '+(done?'earned':'')+'"><span>'+ (done?'✓':'◇')+'</span><div><strong>'+label+'</strong><small>'+detail+'</small></div></div>';
  return header("装备收藏馆",r.cards.length+" 张已收藏")+'<section class="card collection-head"><div><h3>'+h(rewardEditionName(ed))+'</h3><p>'+count+' / '+REWARD_CATALOG.length+' 张 · 每日达标解锁一张 · 今日目标 '+r.todayTarget+' 题</p></div>'+bar(pct(count,REWARD_CATALOG.length))+'<div class="reward-edition-nav"><button class="quiet" data-reward="edition" data-edition="'+(ed-1)+'" '+(ed===0?'disabled':'')+'>‹ 上一辑</button><span>第 '+(ed+1)+' 辑</span><button class="quiet" data-reward="edition" data-edition="'+(ed+1)+'" '+(ed===last?'disabled':'')+'>下一辑 ›</button></div></section>'+
  '<div class="reward-grid">'+REWARD_CATALOG.map((c,i)=>{const index=ed*REWARD_CATALOG.length+i,owned=!!r.cards[index],card=rewardCard(index);return '<button class="reward-card edition-'+Math.min(ed,3)+' '+(owned?'owned':'unowned')+'" data-reward="detail" data-index="'+index+'" aria-label="'+h(c.name)+'，'+(owned?'已解锁':'未解锁')+'">'+rewardCardArt(c,owned)+'<div class="reward-card-name">'+h(c.name)+'</div><div class="reward-card-meta">'+(owned?h(r.cards[index].date):'第 '+(index+1)+' 次打卡解锁')+'</div></button>'}).join("")+'</div>'+
  header("学习成就","")+'<div class="card reward-achievements">'+achieved("七日坚持",r.best>=7,Math.min(r.best,7)+" / 7 天连续打卡")+achieved("错题攻克",r.corrected>=30,Math.min(r.corrected,30)+" / 30 道不同错题已复习答对")+achieved("三十日探索",r.best>=30,Math.min(r.best,30)+" / 30 天连续打卡")+'</div>'+
  '<p class="small reward-footnote">卡片按打卡日期自动解锁，已收集的款式不会因断签而清空。图鉴仅作静态收藏。照片作者与授权见每张卡片。同步答题记录后即可在其他设备恢复打卡与收藏进度。</p>';
}
function rewardSettings(){
  return '<section class="card reward-settings"><div class="row"><div><h3>打卡音乐</h3><p>TAKEDISKRUSH（嘉豪进行曲）· 15 秒</p></div><button class="secondary" data-reward="sound" aria-pressed="'+rewardSoundEnabled()+'">'+(rewardSoundEnabled()?'已开启':'已静音')+'</button></div><div class="actions"><button class="quiet" data-reward="preview">试听片段</button><button class="quiet" data-reward="stop">停止播放</button></div><p class="small">当日首次达标时播放；音乐开关仅影响本机，不影响奖励或同步。</p><p class="small" data-reward-audio-status role="status"></p></section>';
}
function rewardClose(){
  rewardStopSound();const d=rewardDialog;if(!d)return;
  rewardDialog=null;
  if(typeof d.close==="function"&&d.open)d.close();else d.remove();
}
function rewardOpen(content){
  if(rewardDialog)rewardClose();
  const d=document.createElement("dialog");d.className="reward-dialog";d.setAttribute("aria-label","收藏奖励");d.innerHTML=content;
  d.addEventListener("close",()=>{if(rewardDialog===d){rewardDialog=null;rewardStopSound()}d.remove()});
  document.body.appendChild(d);rewardDialog=d;
  if(typeof d.showModal==="function")try{d.showModal()}catch(_){d.setAttribute("open","")}else d.setAttribute("open","");
  return d;
}
function rewardShowDetail(index){
  const r=rewardStatus();if(!Number.isInteger(index)||index<0||index>=Math.max(4,Math.floor(r.cards.length/REWARD_CATALOG.length)+1)*REWARD_CATALOG.length)return;
  const c=rewardCard(index),owned=r.cards[index],preview=index===r.next.index;
  rewardOpen('<div class="reward-modal-body"><div class="reward-modal-top"><span class="reward-kicker">'+h(c.editionName)+'</span><button class="quiet" data-reward="close" aria-label="关闭">×</button></div><h2>'+h(c.name)+'</h2>'+rewardCardArt(c,!!owned||preview)+'<p>'+h(c.country)+' · '+h(c.kind)+'</p><p class="small">'+(owned?'打卡解锁于 '+h(owned.date):'完成第 '+(index+1)+' 次每日打卡解锁')+'</p>'+((owned||preview)?rewardCredit(c):'')+'<button class="primary wide" data-reward="close">返回收藏馆</button></div>');
}
function rewardCelebrate(before,after){
  if(!before||!after||before.today!==after.today||before.todayComplete||!after.todayComplete||!rewardMarkSeen(after.today))return false;
  const c=after.cards.find(x=>x.date===after.today);if(!c)return false;
  // Play synchronously within the answer button's trusted user gesture, before any async save.
  const d=rewardOpen('<div class="reward-modal-body reward-reveal edition-'+Math.min(c.edition,3)+'"><div class="reward-modal-top"><span class="reward-kicker">今日学习任务完成</span><button class="quiet" data-reward="close" aria-label="关闭">×</button></div><h2>打卡成功！</h2><p>'+(after.todayTarget??REWARD_RULES[0].target)+' 道不同题已完成 · 新收藏卡解锁</p>'+rewardCardArt(c,true)+'<div class="reward-unlock-name">'+h(c.name)+'</div><p class="small">'+h(c.editionName)+' · 累计 '+after.cards.length+' 张</p>'+rewardCredit(c)+'<div class="reward-modal-actions"><button class="quiet" data-reward="replay">♫ 播放音乐</button><button class="quiet" data-reward="stop">停止播放</button></div><p class="small" data-reward-audio-status role="status"></p><button class="primary wide" data-reward="close">继续学习</button></div>');
  if(rewardSoundEnabled())rewardPlaySound().then(ok=>{if(!ok&&rewardDialog===d){const s=d.querySelector("[data-reward-audio-status]");if(s)s.textContent="自动播放受限制，点击“播放音乐”即可。"}});
  else {const s=d.querySelector("[data-reward-audio-status]");if(s)s.textContent="本机已静音。"}
  return true;
}
function rewardAudioStatus(message){
  const root=rewardDialog||document;
  const el=root.querySelector("[data-reward-audio-status]");if(el)el.textContent=message;
}
document.addEventListener("click", e=>{
  const b=e.target.closest?.("[data-reward]");if(!b||b.disabled)return;
  switch(b.dataset.reward){
    case "sound":rewardSetSound(!rewardSoundEnabled());render();break;
    case "edition":rewardEditionView=Number(b.dataset.edition);render();break;
    case "detail":rewardShowDetail(Number(b.dataset.index));break;
    case "close":rewardClose();break;
    case "stop":rewardStopSound();rewardAudioStatus("已停止播放");break;
    case "preview":case "replay":rewardPlaySound(true).then(ok=>rewardAudioStatus(ok?"正在播放15秒打卡片段":"无法播放，请检查浏览器音频权限。"));break;
  }
});
document.addEventListener("visibilitychange",()=>{if(document.hidden)rewardStopSound()});
