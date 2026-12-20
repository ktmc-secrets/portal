/* assets/admin.js — admin controls, approvals, settings, bans, system */
const A={subs:{},users:{}};
const gate=setInterval(()=>{
  if(!S.user){$("#adminGate").innerHTML=`<a class="btn" href="login.html">${t("login")}</a>`;return}
  clearInterval(gate);
  if(!S.isAdmin){$("#adminGate").innerHTML="<p>⊘ Admins only.</p>";return}
  $("#adminGate").style.display="none";$("#adminApp").style.display="";
  document.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>{
    document.querySelectorAll("[data-t]").forEach(x=>x.classList.toggle("on",x===b));
    ["queue","published","tickets","bans","settings","system"].forEach(k=>$("#adm-"+k).style.display=k===b.dataset.t?"":"none");
    ({queue:admQueue,published:admPublished,tickets:admTickets,bans:admBans,settings:admSettings,system:admSystem})[b.dataset.t]();
  });
  db.ref("submissions").on("value",s=>{A.subs=s.val()||{};admQueue()});
},400);

const censor=(txt)=>{let out=txt;(S.settings.censorWords||[]).forEach(w=>{if(!w)return;out=out.replace(new RegExp(w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"gi"),m=>"*".repeat(m.length))});return out};
async function author(uid){if(!A.users[uid])A.users[uid]=(await db.ref(`users/${uid}`).get()).val()||{};return A.users[uid]}
const notify=(uid,title,body)=>db.ref(`notifications/${uid}`).push({title,body,ts:Date.now(),read:false});

async function admQueue(){
  const w=$("#adm-queue");w.innerHTML="";
  const rows=Object.entries(A.subs).filter(([,p])=>["pending","queued","publishing","error","failed","update_queued","update_manual","rejected"].includes(p.status))
    .sort((a,b)=>(b[1].urgent-a[1].urgent)||(a[1].createdAt-b[1].createdAt));
  if(!rows.length)w.innerHTML="<p class='muted'>Empty.</p>";
  for(const [pid,p] of rows){
    const u=await author(p.uid);
    const imgs=(await db.ref(`uploads/${pid}`).get()).val()||p.images||{};
    const c=document.createElement("div");c.className="card";
    c.innerHTML=`<div><span class="chip">${esc(p.code)}</span><span class="chip ${p.status==="rejected"?"bad":p.status==="pending"?"warn":"ok"}">${t("st_"+p.status)}</span>
      ${p.urgent?'<span class="chip warn">⚑ URGENT</span>':""}${p.dupOf?`<span class="chip bad">≈ duplicate of ${esc(p.dupOf)}</span>`:""}</div>
      <h3 style="margin-top:8px">${esc(p.title)}</h3>
      <div class="body">${esc(p.body)}</div>
      <div class="muted" style="margin-top:6px">Censored preview: ${esc(censor(p.body)).slice(0,300)}…</div>
      <div class="thumbs">${Object.values(imgs).slice(0,9).map(x=>`<div class="th"><img src="${esc(typeof x==="string"?x:"")}"></div>`).join("")}</div>
      <table style="margin-top:10px"><tr><th>uid</th><td>${esc(p.uid)}</td></tr>
      <tr><th>provider / email</th><td>${esc(u.provider||"?")} · ${esc(u.email||"—")} · ${esc(u.name||"—")}</td></tr>
      <tr><th>identity / device</th><td>${t("id_"+p.identity)} · ${esc((p.deviceHash||"").slice(0,16))}…</td></tr>
      <tr><th>submitted</th><td>${new Date(p.createdAt).toLocaleString()} · typo-fix: ${p.allowFix?"✓":"✕"}</td></tr>
      ${p.lastError?`<tr><th>error</th><td>${esc(p.lastError)}</td></tr>`:""}</table>
      <label>Reject remark</label><textarea class="rmk" style="min-height:60px">${esc(p.remark||"")}</textarea>
      <div class="row" style="margin-top:10px">
        <button class="btn" data-a="ok">✓ Approve → IG post + story</button>
        <button class="btn danger" data-a="no">✕ Reject</button>
        ${p.status==="update_manual"?'<button class="btn ghost" data-a="applied">✓ Mark edit applied in IG app</button>':""}
      </div>`;
    c.querySelector('[data-a="ok"]').onclick=async()=>{await db.ref(`submissions/${pid}`).update({status:p.status==="update_manual"||p.status==="update_queued"?"update_queued":"queued",approvedAt:Date.now(),approvedBy:S.user.uid,allowDuplicate:true,lastError:null});await notify(p.uid,t("nApproved"),p.code);admQueue()};
    c.querySelector('[data-a="no"]').onclick=async()=>{const r=c.querySelector(".rmk").value.trim();if(!r)return toast("Remark required");await db.ref(`submissions/${pid}`).update({status:"rejected",remark:r,rejectedAt:Date.now(),rejectedBy:S.user.uid});await notify(p.uid,t("nRejected"),p.code+" — "+r);admQueue()};
    c.querySelector('[data-a="applied"]')&&(c.querySelector('[data-a="applied"]').onclick=async()=>{await db.ref(`submissions/${pid}`).update({status:"published"});await db.ref(`posts/${pid}/body`).set(censor(p.body));await notify(p.uid,t("nPublished"),p.code);admQueue()});
    w.appendChild(c);
  }
}
async function admPublished(){
  const w=$("#adm-published");const posts=(await db.ref("posts").get()).val()||{};w.innerHTML="";
  Object.entries(posts).sort((a,b)=>b[1].publishedAt-a[1].publishedAt).forEach(([pid,p])=>{
    const c=document.createElement("div");c.className="card";
    c.innerHTML=`<span class="chip">${esc(p.code)}</span> <b>${esc(p.title)}</b>
      <div class="muted">${new Date(p.publishedAt).toLocaleString()} ${p.permalink?`· <a href="${esc(p.permalink)}" target="_blank" rel="noopener">IG ↗</a>`:""}</div>
      <div class="row" style="margin-top:8px"><button class="btn danger">⊘ Take down</button></div>`;
    c.querySelector("button").onclick=async()=>{if(!confirm("Take down "+p.code+"?"))return;await db.ref("takedowns").push({uid:S.user.uid,postId:pid,ts:Date.now(),status:"open",byAdmin:true});toast("Queued for worker")};
    w.appendChild(c);
  });
}
async function admTickets(){
  const w=$("#adm-tickets");const ts=(await db.ref("tickets").get()).val()||{};w.innerHTML="";
  Object.entries(ts).sort((a,b)=>b[1].ts-a[1].ts).forEach(([tid,k])=>{
    const c=document.createElement("div");c.className="card";
    c.innerHTML=`<span class="chip ${k.status==="open"?"warn":"ok"}">${esc(k.status)}</span><span class="chip">${esc(k.type)}</span>
      <div class="muted">${new Date(k.ts).toLocaleString()} · reply-to: ${esc(k.replyTo||"—")} · uid ${esc(k.uid)}</div>
      <div class="body">${esc(k.message)}</div>
      ${k.status==="open"?'<label>Reply (sent as notification)</label><textarea class="rep" style="min-height:60px"></textarea><button class="btn" style="margin-top:8px">✉ Reply & close</button>':`<div class="muted">Reply: ${esc(k.reply||"")}</div>`}`;
    const b=c.querySelector("button");if(b)b.onclick=async()=>{const r=c.querySelector(".rep").value.trim();await db.ref(`tickets/${tid}`).update({status:"closed",reply:r,closedAt:Date.now()});await notify(k.uid,"✉ Reply from KTMC Secrets",r);admTickets()};
    w.appendChild(c);
  });
}
async function admBans(){
  const w=$("#adm-bans");const banned=(await db.ref("banned").get()).val()||{};const bd=(await db.ref("bannedDevices").get()).val()||{};
  w.innerHTML=`<div class="card"><h2>⊘ Ban account</h2><label>uid</label><input id="banUid"><label>Reason</label><input id="banWhy">
    <button class="btn danger" id="banGo" style="margin-top:10px">Ban</button>
    <h2 style="margin-top:16px">Banned accounts</h2>${Object.entries(banned).map(([u,v])=>`<div class="row" style="align-items:center"><span class="muted">${esc(u)} — ${esc(v.reason||"")}</span><button class="btn ghost" data-un="${esc(u)}">Unban</button></div>`).join("")||"<p class='muted'>None</p>"}
    <h2 style="margin-top:16px">Banned devices</h2>${Object.entries(bd).map(([h,v])=>`<div class="row" style="align-items:center"><span class="muted">${esc(h.slice(0,20))}… — ${esc(v.reason||"")}</span><button class="btn ghost" data-und="${esc(h)}">Unban</button></div>`).join("")||"<p class='muted'>None</p>"}
    <h2 style="margin-top:16px">Reset device claim (allow re-registration)</h2><label>device hash</label><input id="dcHash"><button class="btn ghost" id="dcGo" style="margin-top:8px">Reset</button></div>`;
  $("#banGo").onclick=async()=>{const u=$("#banUid").value.trim();if(!u)return;const h=(await db.ref(`users/${u}/deviceHash`).get()).val();await db.ref(`banned/${u}`).set({reason:$("#banWhy").value,ts:Date.now(),by:S.user.uid});if(h)await db.ref(`bannedDevices/${h}`).set({reason:"account ban",ts:Date.now()});admBans()};
  w.querySelectorAll("[data-un]").forEach(b=>b.onclick=async()=>{await db.ref(`banned/${b.dataset.un}`).remove();admBans()});
  w.querySelectorAll("[data-und]").forEach(b=>b.onclick=async()=>{await db.ref(`bannedDevices/${b.dataset.und}`).remove();admBans()});
  $("#dcGo").onclick=async()=>{await db.ref(`deviceClaims/${$("#dcHash").value.trim()}`).remove();toast("✓")};
}
function admSettings(){
  const w=$("#adm-settings");const s=S.settings;
  w.innerHTML=`<div class="card"><h2>⚙︎ Platform settings</h2>
    <label>Title-card background (JPEG/PNG, replaced on next worker run)</label><input type="file" id="bgFile" accept="image/jpeg,image/png">
    ${s.bgUrl?`<img src="${esc(s.bgUrl)}" style="width:120px;border-radius:8px;margin-top:8px">`:""}
    <label style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="stStory" style="width:auto" ${s.storyEnabled!==false?"checked":""}><span>Auto-post a story after each post</span></label>
    <label>Edit policy for published posts (IG API cannot edit captions)</label>
    <select id="stEdit"><option value="manual">manual — admin edits caption in IG app</option><option value="repost">repost — worker deletes & republishes</option></select>
    <label>Censor words (comma separated; replaced with *)</label><textarea id="stWords" style="min-height:60px">${esc((s.censorWords||[]).join(", "))}</textarea>
    <label>IG user ID</label><input id="stIg" value="${esc(s.igUserId||"")}">
    <label>IG API base</label><select id="stBase"><option value="https://graph.facebook.com/v21.0">graph.facebook.com (FB-login; supports DELETE)</option><option value="https://graph.instagram.com/v21.0">graph.instagram.com (IG-login; no DELETE)</option></select>
    <label>IG access token (stored in /secrets, admin/worker only)</label><input id="stTok" type="password" placeholder="paste long-lived token">
    <label>Custom OIDC provider id (原生供應商, optional)</label><input id="stOidc" value="${esc(s.oidc?.providerId||"")}" placeholder="oidc.myprovider">
    <button class="btn" id="stSave" style="margin-top:12px">Save</button></div>`;
  $("#stEdit").value=s.editPolicy||"manual";$("#stBase").value=s.igApiBase||"https://graph.facebook.com/v21.0";
  $("#stSave").onclick=async()=>{
    await db.ref("settings").update({storyEnabled:$("#stStory").checked,editPolicy:$("#stEdit").value,censorWords:$("#stWords").value.split(",").map(x=>x.trim()).filter(Boolean),igUserId:$("#stIg").value.trim(),igApiBase:$("#stBase").value,oidc:{providerId:$("#stOidc").value.trim()}});
    if($("#stTok").value.trim())await db.ref("secrets/igToken").set({token:$("#stTok").value.trim(),expires:Date.now()+59*864e5});
    const f=$("#bgFile").files[0];if(f){try{await db.ref("secrets/bgData").set(await compressImage(f))}catch(_){toast("bg error")}}
    toast("✓");
  };
}
function admSystem(){
  const w=$("#adm-system");const st=S.status;
  const pct=x=>Math.min(100,Math.round(x*100));
  w.innerHTML=`<div class="card"><h2>◉ System</h2>
    <p class="muted">Worker heartbeat: ${st.heartbeat?new Date(st.heartbeat).toLocaleString():"never"} ${st.heartbeat&&Date.now()-st.heartbeat>45*60000?'<b class="chip bad">⚠︎ stale — check GitHub Actions</b>':""}</p>
    <label>RTDB storage (est.) — ${((st.usedBytes||0)/1e6).toFixed(1)} MB / 1000 MB (pause at 850)</label>
    <div class="meter"><i style="width:${pct((st.usedBytes||0)/1e9)}%"></i></div>
    <label>GitHub image repo — ${((st.repoBytes||0)/1e9).toFixed(2)} GB / 5 GB (pause at 4.5)</label>
    <div class="meter"><i style="width:${pct((st.repoBytes||0)/5e9)}%"></i></div>
    <p>Status: ${st.paused?`<span class="chip bad">⚠︎ PAUSED — ${esc(st.reason||"")}</span>`:'<span class="chip ok">✓ running</span>'}</p>
    <label>Manual pause reason</label><input id="mpWhy">
    <div class="row" style="margin-top:10px"><button class="btn danger" id="mpOn">Pause platform</button><button class="btn ghost" id="mpOff">Resume</button></div></div>`;
  $("#mpOn").onclick=async()=>{await db.ref("system/manualPause").set({paused:true,reason:$("#mpWhy").value||"Maintenance"});toast("Worker will apply within ~15 min")};
  $("#mpOff").onclick=async()=>{await db.ref("system/manualPause").remove();await db.ref("system/status").update({paused:false,reason:null});toast("✓")};
}
