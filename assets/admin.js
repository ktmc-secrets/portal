/* assets/admin.js — MANUAL posting mode with Sidebar UI */
const AK={
en:{kit:"Post kit (manual)",hint:"Worker prepared everything below. Copy the caption, save the images, post on Instagram yourself (title card first, then user images; story image for the story). Then come back and mark it.",
 caption:"Caption (censored + hashtags + code)",copy:"Copy caption",copied:"Copied",card:"Title card",story:"Story image",img:"Image",open:"Open",save:"Save",
 markPub:"✓ Mark published",markApp:"✓ Mark edit applied",markRem:"✕ Mark removed (IG post deleted)",permalink:"Instagram post URL (optional, paste after posting)",
 preparing:"Kit not ready yet — run the worker (Actions → ktmc-worker → Run workflow).",
 takedowns:"Takedown requests",take:"⊘ Request takedown",manualNote:"Manual mode: delete the post in the IG app first, then press Mark removed.",
 mode:"Posting mode: MANUAL (no Instagram API).",storyOn:"Generate story image",words:"Censor words (comma separated)",bg:"Title-card background",saveSet:"Save settings"},
zh:{kit:"發文包（手動）",hint:"worker 已準備好下面所有嘢。複製 caption、儲存圖片，自己去 Instagram 發文（標題圖在先，然後用戶圖；Story 用 Story 圖）。發完返嚟按標記。",
 caption:"Caption（已刪改＋hashtag＋編號）",copy:"複製 caption",copied:"已複製",card:"標題圖",story:"Story 圖",img:"圖片",open:"開啟",save:"儲存",
 markPub:"✓ 標記已發佈",markApp:"✓ 標記編輯已套用",markRem:"✕ 標記已移除（IG 帖文已刪）",permalink:"Instagram 帖文連結（可選，發完貼上）",
 preparing:"發文包未準備好 — 去 Actions → ktmc-worker → Run workflow 跑一次。",
 takedowns:"移除要求",take:"⊘ 提出移除",manualNote:"手動模式：先喺 IG App 刪除帖文，再按標記已移除。",
 mode:"發文模式：手動（無 Instagram API）。",storyOn:"產生 Story 圖",words:"刪改字（逗號分隔）",bg:"標題圖背景",saveSet:"儲存設定"}
};
const L=k=>AK[S.prefs.lang||"en"][k]||AK.en[k];
const A={subs:{},users:{},tickets:{}};

// Sidebar Navigation Logic
function initSidebar() {
  const items = document.querySelectorAll('.nav-item');
  const contents = document.querySelectorAll('.tab-content');
  
  // Mobile menu toggle
  const menuBtn = $("#adminMenuBtn");
  const sidebar = $("#adminSidebar");
  if(menuBtn && sidebar) {
    menuBtn.onclick = () => sidebar.classList.toggle('open');
  }

  items.forEach(item => {
    item.onclick = (e) => {
      e.preventDefault();
      // Update active state
      items.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      
      // Show corresponding content
      const target = item.dataset.t;
      contents.forEach(c => c.classList.remove('active'));
      $(`#adm-${target}`).classList.add('active');
      
      // Close sidebar on mobile
      if(window.innerWidth <= 860) sidebar.classList.remove('open');
      
      // Trigger render
      ({queue:admQueue,published:admPublished,tickets:admTickets,bans:admBans,settings:admSettings,system:admSystem})[target]();
    };
  });
}

function updateBadges() {
  const pendingCount = Object.values(A.subs).filter(p => p.status === 'pending' || p.status === 'queued' || p.status === 'update_queued').length;
  const ticketCount = Object.values(A.tickets).filter(t => t.status === 'open').length;
  
  const qBadge = $("#badge-queue");
  if(qBadge) {
    if(pendingCount > 0) { qBadge.textContent = pendingCount; qBadge.style.display = 'inline-block'; }
    else { qBadge.style.display = 'none'; }
  }
  
  const tBadge = $("#badge-tickets");
  if(tBadge) {
    if(ticketCount > 0) { tBadge.textContent = ticketCount; tBadge.style.display = 'inline-block'; }
    else { tBadge.style.display = 'none'; }
  }
}

const gate=setInterval(()=>{
  if(!S.user){$("#adminGate").innerHTML=`<a class="btn" href="login.html">${t("login")}</a>`;return}
  clearInterval(gate);
  if(!S.isAdmin){$("#adminGate").innerHTML="<p>⊘ Admins only.</p>";return}
  $("#adminGate").style.display="none";$("#adminApp").style.display="block";
  
  initSidebar();
  
  db.ref("submissions").on("value",s=>{A.subs=s.val()||{}; updateBadges(); if($("#adm-queue").classList.contains("active")) admQueue()});
  db.ref("tickets").on("value",s=>{A.tickets=s.val()||{}; updateBadges(); if($("#adm-tickets").classList.contains("active")) admTickets()});
  
  // Initial load
  admQueue();
},400);

const censor=x=>{let o=x;(S.settings.censorWords||[]).forEach(w=>{if(w)o=o.replace(new RegExp(w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"gi"),m=>"*".repeat(m.length))});return o};
async function author(uid){if(!A.users[uid])A.users[uid]=(await db.ref(`users/${uid}`).get()).val()||{};return A.users[uid]}
const notify=(uid,title,body)=>db.ref(`notifications/${uid}`).push({title,body,ts:Date.now(),read:false});
async function saveImg(url,name){
  try{const r=await fetch(url);const b=await r.blob();const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
  catch(_){window.open(url,"_blank")}
}
function kitPanel(pid,p){
  const k=p.kit;
  if(!k)return `<div class="banner">${L("preparing")}</div>`;
  const imgs=[{u:k.cardUrl,n:"card",l:L("card")},{u:k.storyUrl,n:"story",l:L("story")},...k.images.slice(1).map((u,i)=>({u,n:"img"+(i+1),l:L("img")+" "+(i+1)}))];
  return `<div class="card" style="background:var(--panel)">
    <h3>${L("kit")}</h3><p class="muted">${L("hint")}</p>
    <label>${L("caption")}</label><textarea readonly id="cap-${pid}" style="min-height:120px">${esc(k.caption)}</textarea>
    <button class="btn ghost sm" data-copy="${pid}" style="margin-top:6px">${L("copy")}</button>
    <div class="thumbs" style="margin-top:10px">${imgs.map((x,i)=>`<div class="th" style="width:110px;height:110px"><img src="${esc(x.u)}"><div class="muted" style="font-size:.7rem">${x.l}</div><button class="btn ghost sm" data-dl="${i}" style="padding:2px 6px;font-size:.7rem;position:static;width:auto;height:auto;border-radius:6px">${L("save")}</button> <a class="btn ghost sm" target="_blank" rel="noopener" href="${esc(x.u)}" style="padding:2px 6px;font-size:.7rem">${L("open")}</a></div>`).join("")}</div>
    <div class="row" style="margin-top:10px">
      ${p.status==="update_manual"?`<button class="btn" data-app="${pid}">${L("markApp")}</button>`:`<button class="btn" data-pub="${pid}">${L("markPub")}</button>`}
    </div></div>`;
}
function wireKit(c,pid,p){
  c.querySelector("[data-copy]")&&(c.querySelector("[data-copy]").onclick=()=>{navigator.clipboard.writeText(p.kit.caption);toast(L("copied"))});
  const imgs=[{u:p.kit?.cardUrl,n:"card"},{u:p.kit?.storyUrl,n:"story"},...(p.kit?.images||[]).slice(1).map((u,i)=>({u,n:"img"+(i+1)}))];
  c.querySelectorAll("[data-dl]").forEach(b=>b.onclick=()=>{const x=imgs[+b.dataset.dl];if(x?.u)saveImg(x.u,`${pid}-${x.n}.jpg`)});
  c.querySelector("[data-pub]")&&(c.querySelector("[data-pub]").onclick=async()=>{
    const per=await promptDialog(L("permalink"),"text");
    const k=p.kit;
    await db.ref(`posts/${pid}`).set({code:p.code,title:p.title,body:censor(p.body),category:p.category,identity:p.identity,urgent:p.urgent,images:k.images,permalink:per||null,publishedAt:Date.now(),version:p.version,manual:true});
    await db.ref(`submissions/${pid}`).update({status:"published",publishedAt:Date.now(),permalink:per||null});
    await notify(p.uid,t("nPublished"),p.code+(per?" "+per:""));
    toast("✓");
  });
  c.querySelector("[data-app]")&&(c.querySelector("[data-app]").onclick=async()=>{
    await db.ref(`submissions/${pid}`).update({status:"published"});
    await db.ref(`posts/${pid}`).update({body:censor(p.body),code:p.code,version:p.version});
    await notify(p.uid,t("nPublished"),p.code);
    toast("✓");
  });
}
async function admQueue(){
  const w=$("#adm-queue");w.innerHTML="<h2>審核佇列</h2>";
  const rows=Object.entries(A.subs).filter(([,p])=>["pending","queued","update_queued","update_manual","rejected","error","failed"].includes(p.status))
    .sort((a,b)=>(b[1].urgent-a[1].urgent)||(a[1].createdAt-b[1].createdAt));
  if(!rows.length)w.innerHTML+="<p class='muted'>目前沒有待處理的投稿。</p>";
  for(const [pid,p] of rows){
    const u=await author(p.uid);
    const imgs=(await db.ref(`uploads/${pid}`).get()).val()||p.images||{};
    const c=document.createElement("div");c.className="card";
    c.innerHTML=`<div><span class="chip">${esc(p.code)}</span><span class="chip ${p.status==="rejected"||p.status==="failed"?"bad":p.status==="pending"?"warn":"ok"}">${t("st_"+p.status)}</span>
      ${p.urgent?'<span class="chip warn">⚑</span>':""}${p.dupOf?`<span class="chip bad">≈ ${esc(p.dupOf)}</span>`:""}</div>
      <h3 style="margin-top:8px">${esc(p.title)}</h3><div class="body">${esc(p.body)}</div>
      <div class="thumbs">${Object.values(imgs).slice(0,9).map(x=>`<div class="th"><img src="${esc(typeof x==="string"?x:"")}"></div>`).join("")}</div>
      <table style="margin-top:10px"><tr><th>uid</th><td>${esc(p.uid)}</td></tr>
      <tr><th>provider / email</th><td>${esc(u.provider||"?")} · ${esc(u.email||"—")} · ${esc(u.name||"—")}</td></tr>
      <tr><th>identity / device</th><td>${t("id_"+p.identity)} · ${esc((p.deviceHash||"").slice(0,16))}…</td></tr>
      <tr><th>submitted</th><td>${new Date(p.createdAt).toLocaleString()} · typo-fix: ${p.allowFix?"✓":"✕"}</td></tr>
      ${p.lastError?`<tr><th>error</th><td>${esc(p.lastError)}</td></tr>`:""}</table>
      ${["queued","update_manual"].includes(p.status)?kitPanel(pid,p):""}
      <label>${t("remark")}</label><textarea class="rmk" style="min-height:60px">${esc(p.remark||"")}</textarea>
      <div class="row" style="margin-top:10px">
        ${["pending","rejected","error","failed"].includes(p.status)?`<button class="btn" data-a="ok">✓ Approve</button><button class="btn danger" data-a="no">✕ Reject</button>`:""}
      </div>`;
    if(["queued","update_manual"].includes(p.status))wireKit(c,pid,p);
    const ok=c.querySelector('[data-a="ok"]');if(ok)ok.onclick=async()=>{await db.ref(`submissions/${pid}`).update({status:p.status==="update_manual"?"update_queued":"queued",approvedAt:Date.now(),approvedBy:S.user.uid,allowDuplicate:true,lastError:null});await notify(p.uid,t("nApproved"),p.code);admQueue()};
    const no=c.querySelector('[data-a="no"]');if(no)no.onclick=async()=>{const r=c.querySelector(".rmk").value.trim();if(!r)return toast("Remark required");await db.ref(`submissions/${pid}`).update({status:"rejected",remark:r,rejectedAt:Date.now(),rejectedBy:S.user.uid});await notify(p.uid,t("nRejected"),p.code+" — "+r);admQueue()};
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
  toast("✓");admPublished();
}
async function admPublished(){
  const w=$("#adm-published");const posts=(await db.ref("posts").get()).val()||{};w.innerHTML=`<h2>已發佈帖文</h2><p class="muted">${L("manualNote")}</p>`;
  Object.entries(posts).sort((a,b)=>b[1].publishedAt-a[1].publishedAt).forEach(([pid,p])=>{
    const c=document.createElement("div");c.className="card";
    c.innerHTML=`<span class="chip">${esc(p.code)}</span> <b>${esc(p.title)}</b>
      <div class="muted">${new Date(p.publishedAt).toLocaleString()} ${p.permalink?`· <a href="${esc(p.permalink)}" target="_blank" rel="noopener">IG ↗</a>`:""}</div>
      <div class="row" style="margin-top:8px"><button class="btn danger sm" data-tk>${L("take")}</button><button class="btn ghost sm" data-rm>${L("markRem")}</button></div>`;
    c.querySelector("[data-tk]").onclick=async()=>{await db.ref("takedowns").push({uid:S.user.uid,postId:pid,ts:Date.now(),status:"open",byAdmin:true});toast("✓")};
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
  const w=$("#adm-tickets");w.innerHTML="<h2>聯絡與投訴</h2>";
  Object.entries(A.tickets).sort((a,b)=>b[1].ts-a[1].ts).forEach(([tid,k])=>{
    const c=document.createElement("div");c.className="card";
    c.innerHTML=`<span class="chip ${k.status==="open"?"warn":"ok"}">${esc(k.status)}</span><span class="chip">${esc(k.type)}</span>
      <div class="muted">${new Date(k.ts).toLocaleString()} · reply-to: ${esc(k.replyTo||"—")} · uid ${esc(k.uid)}</div>
      <div class="body">${esc(k.message)}</div>
      ${k.status==="open"?'<label>Reply</label><textarea class="rep" style="min-height:60px"></textarea><button class="btn sm" style="margin-top:8px">✉ Reply & close</button>':`<div class="muted">Reply: ${esc(k.reply||"")}</div>`}`;
    const b=c.querySelector("button");if(b)b.onclick=async()=>{const r=c.querySelector(".rep").value.trim();await db.ref(`tickets/${tid}`).update({status:"closed",reply:r,closedAt:Date.now()});await notify(k.uid,"✉ Reply from KTMC Secrets",r);admTickets()};
    w.appendChild(c);
  });
}
async function admBans(){
  const w=$("#adm-bans");const banned=(await db.ref("banned").get()).val()||{};const bd=(await db.ref("bannedDevices").get()).val()||{};
  w.innerHTML=`<h2>封禁管理</h2><div class="card"><h3>⊘ Ban account</h3><label>uid</label><input id="banUid"><label>Reason</label><input id="banWhy">
    <button class="btn danger sm" id="banGo" style="margin-top:10px">Ban</button>
    <h3 style="margin-top:16px">Banned accounts</h3>${Object.entries(banned).map(([u,v])=>`<div class="row" style="align-items:center"><span class="muted">${esc(u)} — ${esc(v.reason||"")}</span><button class="btn ghost sm" data-un="${esc(u)}">Unban</button></div>`).join("")||"<p class='muted'>None</p>"}
    <h3 style="margin-top:16px">Banned devices</h3>${Object.entries(bd).map(([h,v])=>`<div class="row" style="align-items:center"><span class="muted">${esc(h.slice(0,20))}… — ${esc(v.reason||"")}</span><button class="btn ghost sm" data-und="${esc(h)}">Unban</button></div>`).join("")||"<p class='muted'>None</p>"}
    <h3 style="margin-top:16px">Reset device claim</h3><label>device hash</label><input id="dcHash"><button class="btn ghost sm" id="dcGo" style="margin-top:8px">Reset</button></div>`;
  $("#banGo").onclick=async()=>{const u=$("#banUid").value.trim();if(!u)return;const h=(await db.ref(`users/${u}/deviceHash`).get()).val();await db.ref(`banned/${u}`).set({reason:$("#banWhy").value,ts:Date.now(),by:S.user.uid});if(h)await db.ref(`bannedDevices/${h}`).set({reason:"account ban",ts:Date.now()});admBans()};
  w.querySelectorAll("[data-un]").forEach(b=>b.onclick=async()=>{await db.ref(`banned/${b.dataset.un}`).remove();admBans()});
  w.querySelectorAll("[data-und]").forEach(b=>b.onclick=async()=>{await db.ref(`bannedDevices/${b.dataset.und}`).remove();admBans()});
  $("#dcGo").onclick=async()=>{await db.ref(`deviceClaims/${$("#dcHash").value.trim()}`).remove();toast("✓")};
}
function admSettings(){
  const w=$("#adm-settings");const s=S.settings;
  w.innerHTML=`<h2>平台設定</h2><div class="card"><p class="muted">${L("mode")}</p>
    <label>${L("bg")}</label><input type="file" id="bgFile" accept="image/jpeg,image/png">
    ${s.bgUrl?`<img src="${esc(s.bgUrl)}" style="width:120px;border-radius:8px;margin-top:8px">`:""}
    <label style="display:flex;gap:8px;align-items:center;margin-top:12px"><input type="checkbox" id="stStory" style="width:auto" ${s.storyEnabled!==false?"checked":""}><span>${L("storyOn")}</span></label>
    <label style="margin-top:12px">${L("words")}</label><textarea id="stWords" style="min-height:60px">${esc((s.censorWords||[]).join(", "))}</textarea>
    <button class="btn" id="stSave" style="margin-top:12px">${L("saveSet")}</button></div>`;
  $("#stSave").onclick=async()=>{
    await db.ref("settings").update({storyEnabled:$("#stStory").checked,censorWords:$("#stWords").value.split(",").map(x=>x.trim()).filter(Boolean)});
    const f=$("#bgFile").files[0];if(f){try{await db.ref("secrets/bgData").set(await compressImage(f))}catch(_){toast("bg error")}}
    toast("✓");
  };
}
function admSystem(){
  const w=$("#adm-system");const st=S.status;
  const pct=x=>Math.min(100,Math.round(x*100));
  w.innerHTML=`<h2>系統狀態</h2><div class="card">
    <p class="muted">Worker heartbeat: ${st.heartbeat?new Date(st.heartbeat).toLocaleString():"never"} ${st.heartbeat&&Date.now()-st.heartbeat>45*60000?'<b class="chip bad">⚠︎ stale</b>':""}</p>
    <label>RTDB (est.) — ${((st.usedBytes||0)/1e6).toFixed(1)} MB / 1000 MB</label><div class="meter"><i style="width:${pct((st.usedBytes||0)/1e9)}%"></i></div>
    <label>GitHub images — ${((st.repoBytes||0)/1e9).toFixed(2)} GB / 5 GB</label><div class="meter"><i style="width:${pct((st.repoBytes||0)/5e9)}%"></i></div>
    <p>Status: ${st.paused?`<span class="chip bad">⚠︎ PAUSED — ${esc(st.reason||"")}</span>`:'<span class="chip ok">✓ running</span>'}</p>
    <label>Manual pause reason</label><input id="mpWhy">
    <div class="row" style="margin-top:10px"><button class="btn danger sm" id="mpOn">Pause</button><button class="btn ghost sm" id="mpOff">Resume</button></div></div>`;
  $("#mpOn").onclick=async()=>{await db.ref("system/manualPause").set({paused:true,reason:$("#mpWhy").value||"Maintenance"});toast("Worker applies within ~15 min")};
  $("#mpOff").onclick=async()=>{await db.ref("system/manualPause").remove();await db.ref("system/status").update({paused:false,reason:null});toast("✓")};
}
