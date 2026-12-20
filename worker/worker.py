#!/usr/bin/env python3
"""KTMC Secrets worker (MANUAL posting mode).
Prepares post kits (title card + story image + caption + image URLs) for admins,
moves images to GitHub, merges accounts, pushes notifications, purges, storage guard.
No Instagram API calls."""
import base64, hashlib, io, json, os, re, time
import requests
from PIL import Image, ImageDraw, ImageFont
from google.oauth2 import service_account
from google.auth.transport.requests import Request as GRequest

DB   = os.environ["FIREBASE_DB_URL"].rstrip("/")
REPO = os.environ["GH_IMAGE_REPO"]; BRANCH = os.environ.get("GH_BRANCH","main")
GH   = {"Authorization":"Bearer "+os.environ["GH_IMAGE_PAT"],"Accept":"application/vnd.github+json"}
SITE = os.environ.get("SITE_URL","")
NOW  = int(time.time()*1000)
SCOPES=["https://www.googleapis.com/auth/firebase.database","https://www.googleapis.com/auth/userinfo.email","https://www.googleapis.com/auth/cloud-platform"]
_creds=None

def token():
    global _creds
    if _creds is None:
        _creds=service_account.Credentials.from_service_account_info(json.loads(os.environ["FIREBASE_SA_JSON"]),scopes=SCOPES)
    if not _creds.valid: _creds.refresh(GRequest())
    return _creds.token

def rtdb(method,path,data=None,params=None):
    p=dict(params or {})
    if os.environ.get("FIREBASE_DB_SECRET"): p["auth"]=os.environ["FIREBASE_DB_SECRET"]
    else: p["access_token"]=token(); p["auth_variable_override"]=json.dumps({"uid":"system-worker"})
    r=requests.request(method,f"{DB}/{path}.json",params=p,json=data,timeout=120)
    r.raise_for_status(); return r.json() if r.text else None

def gh_put(path,content:bytes,msg):
    url=f"https://api.github.com/repos/{REPO}/contents/{path}"
    body={"message":msg,"content":base64.b64encode(content).decode(),"branch":BRANCH}
    r=requests.get(url,params={"ref":BRANCH},headers=GH,timeout=60)
    if r.status_code==200: body["sha"]=r.json()["sha"]
    r=requests.put(url,headers=GH,json=body,timeout=120); r.raise_for_status()
    return f"https://raw.githubusercontent.com/{REPO}/{BRANCH}/{path}"

def normalize_img(b:bytes,maxw=1080)->bytes:
    im=Image.open(io.BytesIO(b)).convert("RGB")
    if im.width>maxw: im=im.resize((maxw,round(im.height*maxw/im.width)))
    r=im.width/im.height
    if r<0.8:  h=round(im.width/0.8); top=(im.height-h)//2; im=im.crop((0,top,im.width,top+h))
    if r>1.91: w=round(im.height*1.91); left=(im.width-w)//2; im=im.crop((left,0,left+w,im.height))
    out=io.BytesIO(); im.save(out,"JPEG",quality=90); return out.getvalue()

FONT_DIR=os.path.join(os.path.dirname(__file__),"fonts")
def font(name, size):
    path = os.path.join(FONT_DIR, name)
    if not os.path.exists(path) or os.path.getsize(path) < 10000:
        print(f"Warning: Font {name} missing or empty, using default.")
        return ImageFont.load_default()
    try:
        return ImageFont.truetype(path, size)
    except Exception as e:
        print(f"Warning: Cannot load font {name}: {e}, using default.")
        return ImageFont.load_default()

def wrap(draw, text, f, maxw):
    lines = []; line = ""
    for ch in text:
        if ch == "\n": lines.append(line); line = ""; continue
        if draw.textlength(line + ch, font=f) <= maxw: line += ch
        else: lines.append(line); line = ch
    lines.append(line); return lines

def render_card(sub, bg_url, W, H):
    if bg_url:
        try:
            bg = Image.open(io.BytesIO(requests.get(bg_url, timeout=60).content)).convert("RGB")
            sc = max(W / bg.width, H / bg.height)
            bg = bg.resize((round(bg.width * sc), round(bg.height * sc)))
            bg = bg.crop(((bg.width - W) // 2, (bg.height - H) // 2, (bg.width - W) // 2 + W, (bg.height - H) // 2 + H))
        except Exception as e:
            print(f"BG load failed: {e}, using default blue.")
            bg = Image.new("RGB", (W, H), (10, 20, 40))
    else:
        bg = Image.new("RGB", (W, H), (10, 20, 40))

    ov = Image.new("RGBA", (W, H), (8, 16, 34, 150))
    bg = Image.alpha_composite(bg.convert("RGBA"), ov).convert("RGB")
    d = ImageDraw.Draw(bg)

    fb = font("Inter-Bold.ttf", 46)
    fs = font("Inter-Bold.ttf", 34)
    d.text((60, 54), "KTMC SECRETS", font=fb, fill=(255, 255, 255))
    d.text((60, 112), "#" + sub["category"].capitalize(), font=fs, fill=(160, 185, 235))

    title = sub["title"] if sub["title"] != "N/A" else "#ktmcsecrets" + sub["day"] + str(sub["seq"]).zfill(2)
    size = 72 if H == 1080 else 84
    
    while size > 34:
        ft = font("NotoSansTC-Bold.ttf", size)
        lines = wrap(d, title, ft, W - 120)
        if len(lines) <= 9 and len(lines) * size * 1.25 <= H - 330: break
        size -= 4

    y = (H - len(lines) * size * 1.25) // 2
    for ln in lines:
        d.text((60, y), ln, font=ft, fill=(255, 255, 255))
        y += round(size * 1.25)

    d.text((60, H - 96), "No. " + sub["code"], font=fs, fill=(200, 215, 245))
    d.text((W - 360, H - 96), time.strftime("%Y-%m-%d", time.localtime(sub["createdAt"] / 1000)), font=fs, fill=(200, 215, 245))
    
    out = io.BytesIO()
    bg.save(out, "JPEG", quality=92)
    return out.getvalue()

def censor(text,words):
    for w in words or []:
        if w: text=re.sub(re.escape(w),lambda m:"*"*len(m.group()),text,flags=re.I)
    return text

def norm_hash(body): return hashlib.sha256(re.sub(r"[\W_]+","",body.lower())).hexdigest()
CATS={"school":"#ktmcsecretsSchool","feelings":"#ktmcsecretsFeelings","family":"#ktmcsecretsFamily","searching":"#ktmcsecretsSearching","self":"#ktmcsecretsSelf","report":"#ktmcsecretsReport","friends":"#ktmcsecretsFriends","others":"#ktmcsecretsOthers"}

def make_caption(sub,words):
    body=censor(sub["body"],words)
    return (body+"\n\n"+CATS[sub["category"]]+" #ktmcsecrets #ktmcsecrets"+sub["day"]+str(sub["seq"]).zfill(2)+"\nNo. "+sub["code"])[:2200]

def notify(uid,title,body): rtdb("POST",f"notifications/{uid}",{"title":title,"body":body,"ts":NOW,"read":False})

def move_uploads():
    for pid,idxs in (rtdb("GET","uploads") or {}).items():
        sub=rtdb("GET",f"submissions/{pid}")
        if not sub: rtdb("DELETE",f"uploads/{pid}"); continue
        
        # FIX: Firebase RTDB 自動將 0,1,2 的 key 轉換為 List
        if isinstance(idxs, list):
            items = [(str(i), v) for i, v in enumerate(idxs) if v is not None]
        else:
            items = (idxs or {}).items()
            
        for idx,dataurl in sorted(items):
            url=gh_put(f"img/{pid}/{idx}.jpg",normalize_img(base64.b64decode(dataurl.split(",",1)[1])),f"img {pid}/{idx}")
            rtdb("PUT",f"submissions/{pid}/images/{idx}",url); rtdb("DELETE",f"uploads/{pid}/{idx}")

def move_bg(settings):
    sec=rtdb("GET","secrets") or {}
    if sec.get("bgData"):
        url=gh_put("assets-bg/bg.jpg",normalize_img(base64.b64decode(sec["bgData"].split(",",1)[1]),1080),"background")
        rtdb("PUT","settings/bgUrl",url+f"?v={NOW}"); rtdb("DELETE","secrets/bgData")

def prepare_kits(settings,hashes):
    """queued -> prepare kit (stay queued, admin posts manually).
       update_queued -> prepare kit -> update_manual."""
    for pid,sub in (rtdb("GET","submissions") or {}).items():
        try:
            if sub["status"] not in ("queued","update_queued"): continue
            h=norm_hash(sub["body"])
            if sub["status"]=="queued" and h in hashes and hashes[h]!=pid and not sub.get("allowDuplicate"):
                rtdb("PATCH",f"submissions/{pid}",{"status":"rejected","remark":"Duplicate of "+hashes[h],"rejectedAt":NOW,"dupOf":hashes[h]})
                notify(sub["uid"],"Submission rejected","Duplicate of "+hashes[h]); continue
            if sub.get("images") is None and (rtdb("GET",f"uploads/{pid}",{"shallow":"true"}) or {}): continue
            letter=sub["code"][-1]
            card=gh_put(f"img/{pid}/card-{letter}.jpg",render_card(sub,settings.get("bgUrl"),1080,1080),"card "+sub["code"])
            story=gh_put(f"img/{pid}/story-{letter}.jpg",render_card(sub,settings.get("bgUrl"),1080,1920),"story "+sub["code"]) if settings.get("storyEnabled",True) else card
            
            # FIX: images 同樣可能被轉換為 List
            imgs_raw = sub.get("images", {})
            if isinstance(imgs_raw, list):
                user = [v for v in imgs_raw if v is not None]
            else:
                user = [imgs_raw[k] for k in sorted(imgs_raw)]
                
            kit={"cardUrl":card,"storyUrl":story,"caption":make_caption(sub,settings.get("censorWords")),"images":[card]+user[:9],"readyAt":NOW}
            patch={"kit":kit,"lastError":None}
            if sub["status"]=="update_queued": patch["status"]="update_manual"
            rtdb("PATCH",f"submissions/{pid}",patch)
            rtdb("PUT",f"contentHashes/{h}",pid); hashes[h]=pid
        except Exception as e:
            rtdb("PATCH",f"submissions/{pid}",{"lastError":str(e)[:300],"retries":sub.get("retries",0)+1})
            if sub.get("retries",0)>=2:
                for a in (rtdb("GET","admins") or {}): notify(a,"Kit preparation failed",pid+" "+str(e)[:150])

def process_merges():
    for h,cl in (rtdb("GET","mergeClaims") or {}).items():
        if cl.get("status")!="open": continue
        frm,to=cl["fromUid"],cl["toUid"]
        mr=rtdb("GET",f"mergeRequests/{frm}") or {}
        if mr.get("token")!=h: rtdb("DELETE",f"mergeClaims/{h}"); continue
        moved=0
        for pid,sub in (rtdb("GET","submissions") or {}).items():
            if sub.get("uid")==frm:
                rtdb("PATCH",f"submissions/{pid}",{"uid":to})
                rtdb("PUT",f"userSubmissions/{to}/{pid}",True)
                rtdb("DELETE",f"userSubmissions/{frm}/{pid}"); moved+=1
        for kh,v in (rtdb("GET","keyIndex") or {}).items():
            if v.get("uid")==frm: rtdb("PATCH",f"keyIndex/{kh}",{"uid":to})
        for pid,hashv in (rtdb("GET",f"unlocks/{frm}") or {}).items():
            rtdb("PUT",f"unlocks/{to}/{pid}",hashv)
        rtdb("DELETE",f"unlocks/{frm}")
        fu=rtdb("GET",f"users/{frm}") or {}; tu=rtdb("GET",f"users/{to}") or {}
        patch={}
        if fu.get("prefs") and not tu.get("prefs"): patch["prefs"]=fu["prefs"]
        if fu.get("policyAccept") and not tu.get("policyAccept"): patch["policyAccept"]=fu["policyAccept"]
        if patch: rtdb("PATCH",f"users/{to}",patch)
        rtdb("DELETE",f"users/{frm}")
        try:
            requests.post(f"https://identitytoolkit.googleapis.com/v1/projects/{_creds.project_id}/accounts:delete",
                headers={"Authorization":"Bearer "+token()},json={"localId":frm},timeout=60)
        except Exception as e: print("anon delete:",e)
        rtdb("DELETE",f"mergeRequests/{frm}"); rtdb("DELETE",f"mergeClaims/{h}")
        notify(to,"Guest submissions merged",str(moved)+" submission(s) moved to this account.")

def flag_takedowns():
    for tid,tk in (rtdb("GET","takedowns") or {}).items():
        if tk["status"]!="open": continue
        rtdb("PATCH",f"takedowns/{tid}",{"status":"manual"})
        for a in (rtdb("GET","admins") or {}): notify(a,"Manual takedown needed",tk["postId"])

def push_and_purge():
    cutoff=NOW-30*864e5
    for uid,ns in (rtdb("GET","notifications") or {}).items():
        toks=[v["token"] for v in (rtdb("GET",f"fcmTokens/{uid}") or {}).values()]
        for nid,n in (ns or {}).items():
            if n["ts"]<cutoff: rtdb("DELETE",f"notifications/{uid}/{nid}"); continue
            if not n.get("pushSent"):
                for tk in toks:
                    r=requests.post(f"https://fcm.googleapis.com/v1/projects/{_creds.project_id}/messages:send",
                        headers={"Authorization":"Bearer "+token()},
                        json={"message":{"token":tk,"notification":{"title":n["title"],"body":n["body"]},"webpush":{"fcm_options":{"link":SITE}}}},timeout=60)
                    if r.status_code in (404,410) or "UNREGISTERED" in r.text:
                        for tid,v in (rtdb("GET",f"fcmTokens/{uid}") or {}).items():
                            if v["token"]==tk: rtdb("DELETE",f"fcmTokens/{uid}/{tid}")
                rtdb("PUT",f"notifications/{uid}/{nid}/pushSent",True)
    for pid,sub in (rtdb("GET","submissions") or {}).items():
        expired=(sub["status"]=="rejected" and sub.get("rejectedAt",NOW)<cutoff) or (sub["status"]=="published" and sub.get("publishedAt",NOW)<NOW-90*864e5)
        if expired:
            owner=sub.get("uid")
            for path in [f"submissions/{pid}",f"uploads/{pid}",f"userSubmissions/{owner}/{pid}"]: rtdb("DELETE",path)
            for h,v in (rtdb("GET","keyIndex") or {}).items():
                if v.get("postId")==pid: rtdb("DELETE",f"keyIndex/{h}")

def storage_guard():
    used=0
    for node in ["submissions","posts","uploads","notifications","tickets","users","keyIndex","mergeClaims","mergeRequests"]:
        data=rtdb("GET",node)
        used+=len(json.dumps(data,ensure_ascii=False).encode()) if data else 0
    repo_kb=requests.get(f"https://api.github.com/repos/{REPO}",headers=GH,timeout=60).json().get("size",0)
    repo_b=repo_kb*1024
    manual=rtdb("GET","system/manualPause") or {}
    paused=bool(manual.get("paused")) or used>850_000_000 or repo_b>4_500_000_000
    reason=manual.get("reason") if manual.get("paused") else ("Database storage is near the free 1 GB limit. Submissions are paused while we archive old records." if used>850_000_000 else ("Image storage is near GitHub's recommended limit. Submissions are paused." if repo_b>4_500_000_000 else None))
    rtdb("PUT","system/status",{"paused":paused,"reason":reason,"usedBytes":used,"repoBytes":repo_b,"heartbeat":NOW,"updatedAt":NOW,"postMode":"manual"})

def main():
    settings=rtdb("GET","settings") or {}
    move_bg(settings); move_uploads()
    hashes=rtdb("GET","contentHashes") or {}
    prepare_kits(settings,hashes)
    process_merges(); flag_takedowns(); push_and_purge(); storage_guard()
    print("worker done (manual mode)")

if __name__=="__main__": main()
