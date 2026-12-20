/* assets/admin.js — MANUAL posting mode, sidebar UI, no text symbols */
const AK={
en:{kit:"Post kit (manual)",hint:"Worker prepared everything below. Copy the caption, save the images, post on Instagram yourself.",
 caption:"Caption (censored + hashtags + code)",copy:"Copy caption",copied:"Copied",img:"Image",open:"Open",save:"Download",
 markPub:"Mark published",markApp:"Mark edit applied",markRem:"Mark removed (IG post deleted)",permalink:"Instagram post URL (optional)",
 preparing:"Kit not ready yet — run the worker.",
 takedowns:"Takedown requests",take:"Request takedown",manualNote:"Manual mode: delete the post in the IG app first, then press Mark removed.",
 mode:"Posting mode: MANUAL.",storyOn:"Generate story image",words:"Censor words (comma separated)",bg:"Title-card background",saveSet:"Save settings",
 ok:"Done",emptyQ:"No submissions in queue.",
 qTitle:"Review Queue",pubTitle:"Published Posts",tickTitle:"Contact & Complaints",banTitle:"Ban Management",setTitle:"Platform Settings",sysTitle:"System Status",
 reply:"Reply",replyClose:"Reply & close",replyFrom:"Reply from KTMC Secrets",
 banAcc:"Ban account",bannedAccs:"Banned accounts",bannedDev:"Banned devices",resetClaim:"Reset device claim",reason:"Reason",
 hb:"Worker heartbeat",stale:"stale",pauseWhy:"Manual pause reason",pause:"Pause",resume:"Resume",none:"None"},
zh:{kit:"發文包 (手動)",hint:"直接複製下方的 Caption，並長按/右鍵儲存圖片，然後自己去 Instagram 發文。",
 caption:"Caption (已加 Hashtag 與編號)",copy:"複製 Caption",copied:"已複製",img:"圖片",open:"開啟",save:"下載圖片",
 markPub:"標記已發佈",markApp:"標記編輯已套用",markRem:"標記已移除（IG 帖文已刪）",permalink:"Instagram 帖文連結（可選）",
 preparing:"發文包未準備好 — 請執行 Worker。",
 takedowns:"移除要求",take:"提出移除",manualNote:"手動模式：先喺 IG App 刪除帖文，再按標記已移除。",
 mode:"發文模式：手動。",storyOn:"產生 Story 圖",words:"刪改字（逗號分隔）",bg:"標題圖背景",saveSet:"儲存設定",
 ok:"完成",emptyQ:"目前沒有待處理的投稿。",
 qTitle:"審核佇列",pubTitle:"已發佈帖文",tickTitle:"聯絡與投訴",banTitle:"封禁管理",setTitle:"平台設定",sysTitle:"系統狀態",
 reply:"回覆",replyClose:"回覆並關閉",replyFrom:"KTMC Secrets 回覆",
 banAcc:"封禁帳戶",bannedAccs:"已封禁帳戶",bannedDev:"已封禁裝置",resetClaim:"重置裝置認領",reason:"原因",
 hb:"Worker 心跳",stale:"過久",pauseWhy:"手動暫停原因",pause:"暫停",resume:"恢復",none:"沒有"}
};
const L=k=>AK[S.prefs.lang||"en"][k]||AK.en[k];
const A={subs:{},users:{},tickets:{}};
const CATS_MAP={"school":"#ktmcsecretsSchool","feelings":"#ktmcsecretsFeelings","family":"#ktmcsecretsFamily","searching":"#ktmcsecretsSearching","self":"#ktmcsecretsSelf","report":"#ktmcsecretsReport","friends":"#ktmcsecretsFriends","others":"#ktmcsecretsOthers"};

// 將 Firebase 回傳的 Object 或 Array 統一轉為純圖片 URL 陣列
function normalizeImages(imgs) {
  if (!imgs) return [];
  if (Array.isArray(imgs)) return imgs.filter(u => u && typeof u === 'string');
  return Object.values(imgs).filter(u => u && typeof u === 'string');
}

function initSidebar(){
  const items=document.querySelectorAll('.nav-item');
  const contents=document.querySelectorAll('.tab-content');
  const menuBtn=$("#adminMenuBtn"),sidebar=$("#adminSidebar");
  if(menuBtn&&sidebar)menuBtn.onclick=()=>sidebar.classList.toggle('open');
  items.forEach(item=>{
    item.onclick=e=>{
      e.preventDefault();
      items.forEach(i=>i.classList.remove('active'));
      item.classList.add('active');
      const target=item.dataset.t;
      contents.forEach(c=>c.classList.remove('active'));
      $(`#adm-${target}`).classList.add('active');
      if(window.innerWidth<=860)sidebar.classList.remove('open');
      ({queue:admQueue,published:admPublished,tickets:admTickets,bans:admBans,settings:admSettings,system:admSystem})[target]();
    };
  });
}
function updateBadges(){
  const pendingCount=Object.values(A.subs).filter(p=>["pending","queued","update_queued"].includes(p.status)).length;
  const ticketCount=Object.values(A.tickets).filter(k=>k.status==="open").length;
  const q=$("#badge-queue");
  if(q){if(pendingCount>0){q.textContent=pendingCount;q.style.display="inline-block"}else q.style.display="none"}
  const tk=$("#badge-tickets");
  if(tk){if(ticketCount>0){tk.textContent=ticketCount;tk.style.display="inline-block"}else tk.style.display="none"}
}
const gate=setInterval(()=>{
  if(!S.user){$("#adminGate").innerHTML=`<a class="btn" href="login.html">${t("login")}</a>`;return}
  clearInterval(gate);
  if(!S.isAdmin){$("#adminGate").innerHTML="<p>Admins only.</p>";return}
  $("#adminGate").style.display="none";$("#adminApp").style.display="block";
  initSidebar();
  db.ref("submissions").on("value",s=>{A.subs=s.val()||{};updateBadges();if($("#adm-queue").classList.contains("active"))admQueue()});
  db.ref("tickets").on("value",s=>{A.tickets=s.val()||{};updateBadges();if($("#adm-tickets").classList.contains("active"))admTickets()});
  admQueue();
},400);

const censor=x=>{let o=x;(S.settings.censorWords||[]).forEach(w=>{if(w)o=o.replace(new RegExp(w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"gi"),m=>"*".repeat(m.length))});return o};
async function author(uid){if(!A.users[uid])A.users[uid]=(await db.ref(`users/${uid}`).get()).val()||{};return A.users[uid]}
const notify=(uid,title,body)=>db.ref(`notifications/${uid}`).push({title,body,ts:Date.now(),read:false});

async function saveImg(url,name){
  try{
    const r=await fetch(url);const b=await r.blob();
    const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=name;
    document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
  }catch(_){window.open(url,"_blank")}
}

function buildFrontendKit(p) {
  const body = censor(p.body, S.settings.censorWords);
  const catTag = CATS_MAP[p.category] || "#ktmcsecretsOthers";
  const codeTag = "#ktmcsecrets" + p.day + String(p.seq).padStart(2,"0");
  const caption = `${body}\n\n${catTag} #ktmcsecrets ${codeTag}\nNo. ${p.code}`;
  const imgs = normalizeImages(p.images);
  return { caption, images: imgs };
}

function kitPanel(pid,p){
  const kit = p.kit ? { caption: p.kit.caption, images: normalizeImages(p.kit.images) } : buildFrontendKit(p);
  return `<div class="card" style="background:var(--panel)">
    <h3>${L("kit")}</h3><p class="muted">${L("hint")}</p>
    <label>${L("caption")}</label><textarea readonly style="min-height:120px">${esc(kit.caption)}</textarea>
    <button class="btn ghost sm" data-copy style="margin-top:6px">${L("copy")}</button>
    <div class="thumbs" style="margin-top:10px">
      ${kit.images.map((url, i) => `
        <div class="th" style="width:120px;height:auto;display:flex;flex-direction:column;gap:4px;">
          <img src="${esc(url)}" style="width:100%;aspect-ratio:1;object-fit:cover;border-radius:6px;border:1px solid var(--line);cursor:zoom-in;" class="admin-thumb-img">
          <div class="muted" style="font-size:.7rem;text-align:center;">${L("img")} ${i+1}</div>
          <div style="display:flex;gap:4px;">
            <button class="btn ghost sm" data-dl="${i}" style="padding:4px 6px;font-size:.7rem;flex:1;min-width:0;">${L("save")}</button>
            <a class="btn ghost sm" target="_blank" rel="noopener" href="${esc(url)}" style="padding:4px 6px;font-size:.7rem;flex:1;min-width:0;text-align:center;">${L("open")}</a>
          </div>
        </div>
      `).join("")}
    </div>
    <div class="row" style="margin-top:10px">
      ${p.status==="update_manual"?`<button class="btn" data-app>${L("markApp")}</button>`:`<button class="btn" data-pub>${L("markPub")}</button>`}
    </div>
  </div>`;
}

function wireKit(c,pid,p){
  const kit = p.kit ? { caption: p.kit.caption, images: normalizeImages(p.kit.images) } : buildFrontendKit(p);
  const cp=c.querySelector("[data-copy]");
  if(cp)cp.onclick=()=>{navigator.clipboard.writeText(kit.caption);toast(L("copied"))};
  
  const dlImgs = kit.images.map((u, i) => ({u, n: `img${i+1}`}));
  c.querySelectorAll("[data-dl]").forEach(b=>b.onclick=()=>{
    const idx = +b.dataset.dl;
    if(dlImgs[idx]?.u) { toast("Downloading..."); saveImg(dlImgs[idx].u, `${pid}-${dlImgs[idx].n}.jpg`); }
  });

  c.querySelectorAll(".admin-thumb-img").forEach(img => {
    img.onclick = (e) => { e.stopPropagation(); if(typeof showLightbox === 'function') showLightbox(img.src); };
  });

  const pb=c.querySelector("[data-pub]");
  if(pb)pb.onclick=async()=>{
    const per=await promptDialog(L("permalink"),"text");
    await db.ref(`posts/${pid}`).set({code:p.code,title:p.title,body:censor(p.body,S.settings.censorWords),category:p.category,identity:p.identity,urgent:p.urgent,images:kit.images,permalink:per||null,publishedAt:Date.now(),version:p.version,manual:true});
    await db.ref(`submissions/${pid}`).update({status:"published",publishedAt:Date.now(),permalink:per||null});
    await notify(p.uid,t("nPublished"),p.code+(per?" "+per:""));
    toast(L("ok"));
  };
  const ab=c.querySelector("[data-app]");
  if(ab)ab.onclick=async()=>{
    await db.ref(`submissions/${pid}`).update({status:"published"});
    await db.ref(`posts/${pid}`).update({body:censor(p.body,S.settings.censorWords),code:p.code,version:p.version});
    await notify(p.uid,t("nPublished"),p.code);
    toast(L("ok"));
  };
}

async function admQueue(){
  const w=$("#adm-queue");w.innerHTML=`<h2>${L("qTitle")}</h2>`;
  const rows=Object.entries(A.subs).filter(([,p])=>["pending","queued","update_queued","update_manual","rejected","error","failed"].includes(p.status))
    .sort((a,b)=>(b[1].urgent-a[1].urgent)||(a[1].createdAt-b[1].createdAt));
  if(!rows.length){w.innerHTML+=`<p class="muted">${L("emptyQ")}</p>`;return}
  for(const [pid,p] of rows){
    const u=await author(p.uid);
    const imgs=(await db.ref(`uploads/${pid}`).get()).val()||p.images||{};
    const c=document.createElement("div");c.className="card";
    c.innerHTML=`<div><span class="chip">${esc(p.code)}</span><span class="chip ${p.status==="rejected"||p.status==="failed"?"bad":p.status==="pending"?"warn":"ok"}">${t("st_"+p.status)}</span>
      ${p.urgent?`<span class="chip warn"><i class="dot"></i>${t("urgentShort")}</span>`:""}${p.dupOf?`<span class="chip bad">= ${esc(p.dupOf)}</span>`:""}</div>
      <h3 style="margin-top:8px">${esc(p.title)}</h3><div class="body">${esc(p.body)}</div>
      <div class="thumbs">${Object.values(imgs).slice(0,9).map(x=>`<div class="th"><img src="${esc(typeof x==="string"?x:"")}"></div>`).join("")}</div>
      <table style="margin-top:10px"><tr><th>uid</th><td>${esc(p.uid)}</td></tr>
      <tr><th>provider / email</th><td>${esc(u.provider||"?")} · ${esc(u.email||"—")} · ${esc(u.name||"—")}</td></tr>
      <tr><th>identity / device</th><td>${t("id_"+p.identity)} · ${esc((p.deviceHash||"").slice(0,16))}…</td></tr>
      <tr><th>submitted</th><td>${new Date(p.createdAt).toLocaleString()} · typo-fix: ${p.allowFix?"Y":"N"}</td></tr>
      ${p.lastError?`<tr><th>error</th><td>${esc(p.lastError)}</td></tr>`:""}</table>
      ${["queued","update_manual"].includes(p.status)?kitPanel(pid,p):""}
      <label>${t("remark")}</label><textarea class="rmk" style="min-height:60px">${esc(p.remark||"")}</textarea>
      <div class="row" style="margin-top:10px">
        ${["pending","rejected","error","failed"].includes(p.status)?`<button class="btn" data-a="ok">Approve</button><button class="btn danger" data-a="no">Reject</button>`:""}
      </div>`;
    if(["queued","update_manual"].includes(p.status))wireKit(c,pid,p);
    const ok=c.querySelector('[data-a="ok"]');if(ok)ok.onclick=async()=>{await db.ref(`submissions/${pid}`).update({status:p.status==="update_manual"?"update_queued":"queued",approvedAt:Date.now(),approvedBy:S.user.uid,allowDuplicate:true,lastError:null});await notify(p.uid,t("nApproved"),p.code);admQueue()};
    const no=c.querySelector('[data-a="no"]');if(no)no.onclick=async()=>{const r=c.querySelector(".rmk").value.trim();if(!r)return toast(L("reason"));await db.ref(`submissions/${pid}`).update({status:"rejected",remark:r,rejectedAt:Date.now(),rejectedBy:S.user.uid});await notify(p.uid,t("nRejected"),p.code+" — "+r);admQueue()};
    w.appendChild(c);
  }
}
async function markRemoved(pid){
  const sub=(await db.ref(`submissions/${pid}`).get()).val()||{};
  const owner=sub.uid;
  const up={[`posts/${pid}`]:null,[`submissions/${pid}`]:null,[`uploads/${pid}`]:null,[`userSubmissions/${owner}/${pid}`]:null};
  for(const [uid,mp] of Object.entries(await db.ref("unlocks").get().then(s=>s.val()||{})))if(mp[pid])up[`unlocks/${uid}/${pid}`]=null;
  for(const [h,v] of Object.entries(await db.ref("keyIndex").get().then(s=>s.val()||{})))if(v.postId===pid)up[`keyIndex/${h}`]=null;
  for(const [tid,v] of Object.entries(await db.ref("takedowns").get().then(s=>s.val()||{})))if(v.postId===pid)up[`takedowns/${tid}`]=null;
  await db.ref().update(up);
  if(owner)await notify(owner,t("nRemoved"),pid);
  toast(L("ok"));admPublished();
}
async function admPublished(){
  const w=$("#adm-published");const posts=(await db.ref("posts").get()).val()||{};
  w.innerHTML=`<h2>${L("pubTitle")}</h2><p class="muted">${L("manualNote")}</p>`;
  Object.entries(posts).sort((a,b)=>b[1].publishedAt-a[1].publishedAt).forEach(([pid,p])=>{
    const c=document.createElement("div");c.className="card";
    c.innerHTML=`<span class="chip">${esc(p.code)}</span> <b>${esc(p.title)}</b>
      <div class="muted">${new Date(p.publishedAt).toLocaleString()} ${p.permalink?`· <a href="${esc(p.permalink)}" target="_blank" rel="noopener">Instagram</a>`:""}</div>
      <div class="row" style="margin-top:8px"><button class="btn danger sm" data-tk>${L("take")}</button><button class="btn ghost sm" data-rm>${L("markRem")}</button></div>`;
    c.querySelector("[data-tk]").onclick=async()=>{await db.ref("takedowns").push({uid:S.user.uid,postId:pid,ts:Date.now(),status:"open",byAdmin:true});toast(L("ok"))};
    c.querySelector("[data-rm]").onclick=async()=>{if(confirm(L("markRem")+"?"))await markRemoved(pid)};
    w.appendChild(c);
  });
  const tks=(await db.ref("takedowns").get()).val()||{};
  const open=Object.entries(tks).filter(([,v])=>v.status!=="done");
  if(open.length){
    const h=document.createElement("h3");h.textContent=L("takedowns");h.style.marginTop="20px";w.appendChild(h);
    open.forEach(([tid,v])=>{
      const c=document.createElement("div");c.className="card";
      c.innerHTML=`<span class="chip warn">${esc(v.status)}</span> <b>${esc(v.postId)}</b> <span class="muted">${v.byAdmin?"admin":"user"} · ${new Date(v.ts).toLocaleString()}</span>
        <div class="row" style="margin-top:8px"><button class="btn danger sm">${L("markRem")}</button></div>`;
      c.querySelector("button").onclick=async()=>{if(confirm(L("markRem")+"?"))await markRemoved(v.postId)};
      w.appendChild(c);
    });
  }
}
async function admTickets(){
  const w=$("#adm-tickets");w.innerHTML=`<h2>${L("tickTitle")}</h2>`;
  Object.entries(A.tickets).sort((a,b)=>b[1].ts-a[1].ts).forEach(([tid,k])=>{
    const c=document.createElement("div");c.className="card";
    c.innerHTML=`<span class="chip ${k.status==="open"?"warn":"ok"}">${esc(k.status)}</span><span class="chip">${esc(k.type)}</span>
      <div class="muted">${new Date(k.ts).toLocaleString()} · reply-to: ${esc(k.replyTo||"—")} · uid ${esc(k.uid)}</div>
      <div class="body">${esc(k.message)}</div>
      ${k.status==="open"?`<label>${L("reply")}</label><textarea class="rep" style="min-height:60px"></textarea><button class="btn sm" style="margin-top:8px">${L("replyClose")}</button>`:`<div class="muted">${L("reply")}: ${esc(k.reply||"")}</div>`}`;
    const b=c.querySelector("button");if(b)b.onclick=async()=>{const r=c.querySelector(".rep").value.trim();await db.ref(`tickets/${tid}`).update({status:"closed",reply:r,closedAt:Date.now()});await notify(k.uid,L("replyFrom"),r);admTickets()};
    w.appendChild(c);
  });
}
async function admBans(){
  const w=$("#adm-bans");const banned=(await db.ref("banned").get()).val()||{};const bd=(await db.ref("bannedDevices").get()).val()||{};
  w.innerHTML=`<h2>${L("banTitle")}</h2><div class="card"><h3>${L("banAcc")}</h3><label>uid</label><input id="banUid"><label>${L("reason")}</label><input id="banWhy">
    <button class="btn danger sm" id="banGo" style="margin-top:10px">Ban</button>
    <h3 style="margin-top:16px">${L("bannedAccs")}</h3>${Object.entries(banned).map(([u,v])=>`<div class="row" style="align-items:center"><span class="muted">${esc(u)} — ${esc(v.reason||"")}</span><button class="btn ghost sm" data-un="${esc(u)}">Unban</button></div>`).join("")||`<p class="muted">${L("none")}</p>`}
    <h3 style="margin-top:16px">${L("bannedDev")}</h3>${Object.entries(bd).map(([h,v])=>`<div class="row" style="align-items:center"><span class="muted">${esc(h.slice(0,20))}… — ${esc(v.reason||"")}</span><button class="btn ghost sm" data-und="${esc(h)}">Unban</button></div>`).join("")||`<p class="muted">${L("none")}</p>`}
    <h3 style="margin-top:16px">${L("resetClaim")}</h3><label>device hash</label><input id="dcHash"><button class="btn ghost sm" id="dcGo" style="margin-top:8px">Reset</button></div>`;
  $("#banGo").onclick=async()=>{const u=$("#banUid").value.trim();if(!u)return;const h=(await db.ref(`users/${u}/deviceHash`).get()).val();await db.ref(`banned/${u}`).set({reason:$("#banWhy").value,ts:Date.now(),by:S.user.uid});if(h)await db.ref(`bannedDevices/${h}`).set({reason:"account ban",ts:Date.now()});admBans()};
  w.querySelectorAll("[data-un]").forEach(b=>b.onclick=async()=>{await db.ref(`banned/${b.dataset.un}`).remove();admBans()});
  w.querySelectorAll("[data-und]").forEach(b=>b.onclick=async()=>{await db.ref(`bannedDevices/${b.dataset.und}`).remove();admBans()});
  $("#dcGo").onclick=async()=>{await db.ref(`deviceClaims/${$("#dcHash").value.trim()}`).remove();toast(L("ok"))};
}
function admSettings(){
  const w=$("#adm-settings");const s=S.settings;
  w.innerHTML=`<h2>${L("setTitle")}</h2><div class="card"><p class="muted">${L("mode")}</p>
    <label>${L("bg")}</label><input type="file" id="bgFile" accept="image/jpeg,image/png">
    ${s.bgUrl?`<img src="${esc(s.bgUrl)}" style="width:120px;border-radius:8px;margin-top:8px">`:""}
    <label style="display:flex;gap:8px;align-items:center;margin-top:12px"><input type="checkbox" id="stStory" style="width:auto" ${s.storyEnabled!==false?"checked":""}><span>${L("storyOn")}</span></label>
    <label style="margin-top:12px">${L("words")}</label><textarea id="stWords" style="min-height:60px">${esc((s.censorWords||[]).join(", "))}</textarea>
    <button class="btn" id="stSave" style="margin-top:12px">${L("saveSet")}</button></div>`;
  $("#stSave").onclick=async()=>{
    await db.ref("settings").update({storyEnabled:$("#stStory").checked,censorWords:$("#stWords").value.split(",").map(x=>x.trim()).filter(Boolean)});
    const f=$("#bgFile").files[0];if(f){try{await db.ref("secrets/bgData").set(await compressImage(f))}catch(_){toast(t("err"))}}
    toast(L("ok"));
  };
}
function admSystem(){
  const w=$("#adm-system");const st=S.status;
  const pct=x=>Math.min(100,Math.round(x*100));
  w.innerHTML=`<h2>${L("sysTitle")}</h2><div class="card">
    <p class="muted">${L("hb")}: ${st.heartbeat?new Date(st.heartbeat).toLocaleString():"never"} ${st.heartbeat&&Date.now()-st.heartbeat>45*60000?`<b class="chip bad">${L("stale")}</b>`:""}</p>
    <label>RTDB — ${((st.usedBytes||0)/1e6).toFixed(1)} MB / 1000 MB</label><div class="meter"><i style="width:${pct((st.usedBytes||0)/1e9)}%"></i></div>
    <label>GitHub images — ${((st.repoBytes||0)/1e9).toFixed(2)} GB / 5 GB</label><div class="meter"><i style="width:${pct((st.repoBytes||0)/5e9)}%"></i></div>
    <p>Status: ${st.paused?`<span class="chip bad">PAUSED — ${esc(st.reason||"")}</span>`:'<span class="chip ok">running</span>'}</p>
    <label>${L("pauseWhy")}</label><input id="mpWhy">
    <div class="row" style="margin-top:10px"><button class="btn danger sm" id="mpOn">${L("pause")}</button><button class="btn ghost sm" id="mpOff">${L("resume")}</button></div></div>`;
  $("#mpOn").onclick=async()=>{await db.ref("system/manualPause").set({paused:true,reason:$("#mpWhy").value||"Maintenance"});toast(L("ok"))};
  $("#mpOff").onclick=async()=>{await db.ref("system/manualPause").remove();await db.ref("system/status").update({paused:false,reason:null});toast(L("ok"))};
}
