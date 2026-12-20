firebase.initializeApp(FIREBASE_CONFIG);
const auth = firebase.auth(), db = firebase.database();
auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL);
auth.useDeviceLanguage();
if (typeof USE_EMULATOR !== "undefined" && USE_EMULATOR) {
  auth.useEmulator("http://127.0.0.1:9099");
  db.useEmulator("127.0.0.1", 9000);
}
const EMAIL_ON = (typeof ENABLE_EMAIL_PASSWORD === "undefined") ? true : ENABLE_EMAIL_PASSWORD;

const ICON={
 menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
 bell:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
 home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
 feed:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>',
 edit:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>',
 list:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>',
 mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
 doc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
 shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
 gear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
 grid:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>',
 logout:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
 login:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>',
 play:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>'
};

const I18N = {
en:{
 tag:"maryknoller's forum · not affiliated with school", home:"Home", feed:"Feed", submit:"Submit", mine:"My Submissions", contact:"Contact", terms:"Terms", privacy:"Privacy", settings:"Settings", admin:"Admin", logout:"Sign out", login:"Sign in", paused:"The platform is paused", pausedWhy:"Reason", enableNotif:"Enable notifications to learn when your submission is approved or rejected.", enable:"Enable", feedEmpty:"No published posts yet.", more:"Load more", viewig:"View on Instagram", published:"Published", urgentShort:"Urgent", identity:"Identity", category:"Category", urgent:"Urgent (priority review)", titleF:"Title (shown on the Instagram title card)", titlePh:"Type a title, or N/A to show the hashtag number instead", bodyF:"Context (25–2000 characters)", bodyPh:"Write at least 25 characters…", typofix:"Allow the team to fix typos", imagesF:"Images (optional)", imgHint:"Up to 9 images · JPEG/PNG/WebP · max 8 MB each · auto-compressed. The title card takes the 10th carousel slot. Images and title cannot be changed after submitting (Instagram limitation).", privacyNote:"Your account is used ONLY for editing/deleting and notifications. Your name, email and photo are never published. Please use a PERSONAL account — never your school account.", send:"Submit", min25:"Please write at least 25 characters.", dailyFull:"Today's submission slots (99) are full. Please try tomorrow.", okTitle:"Submission received", okBody:"Your code is", okWait:"New submissions are checked daily and posted within 3 days.", keyTitle:"Your edit key — save it now", keyWarn:"As a guest you cannot edit or delete from 'My Submissions' on another device. This key is the ONLY way to manage this post elsewhere. We store only its hash and cannot recover it. Tip: sign in with a personal account to avoid keys.", copy:"Copy", copied:"Copied", close:"Close", cancel:"Cancel", confirm:"Confirm", mineEmpty:"Nothing here yet. Submit something, or unlock a guest post with its key on the sign-in page.", edit:"Edit context", del:"Delete", locked:"Title and images are locked (Instagram cannot edit them after posting). Only the context can be edited; each edit raises the version letter.", submittedAt:"Submitted", remark:"Admin remark", save:"Save and re-submit", delConfirm:"Delete this submission permanently?", takedown:"Request takedown", takedownSent:"Takedown request sent. The team will process it.", editSaved:"Edit saved. New version:", st_pending:"Pending review", st_queued:"Approved · awaiting manual post", st_publishing:"Publishing…", st_published:"Published", st_rejected:"Rejected", st_update_queued:"Edit queued", st_update_manual:"Edit awaiting manual apply", st_error:"Processing error", st_failed:"Failed", settingsT:"Settings", lang:"Language", theme:"Theme", auto:"Auto (by local time)", light:"Light", dark:"Dark", themeHint:"Auto: light 07:00–19:00, dark otherwise, based on your device clock.", notifSet:"Browser notifications", device:"Detected device", account:"Account", anon:"Guest (anonymous)", upgrade:"Upgrade guest to a real account (keeps your submissions):", keys:"Guest keys stored on this device", nokeys:"None", deleteAcc:"Delete my account", deleteAccWarn:"This deletes your sign-in. Published posts stay online; pending ones become unmanageable. Continue?", tourReplay:"Replay guide", loginT:"Sign in to KTMC Secrets", loginWarn:"Use your PERSONAL account. NEVER use your school account — the platform is not affiliated with the school and school administrators may access school accounts.", guest:"Continue as guest (anonymous)", guestHint:"Guests can submit, but need a generated key to edit/delete later.", email:"Email", pass:"Password", signin:"Sign in", signup:"Create account", reset:"Forgot password?", resetSent:"Reset email sent.", verifyBanner:"Your email is not verified yet.", resend:"Resend verification", verifySent:"Verification email sent.", mergeNote:"This Google account already exists. Signing in and merging your guest submissions…", mergeDone:"Guest submissions merged.", keyBoxT:"Have an edit key?", keyBoxH:"Paste the key you received as a guest to edit or delete that post from this device.", keyBtn:"Unlock post", keyBad:"Key not found. Check for typos.", deviceUsed:"This device already registered an account. One account per device — please sign in with the existing account instead.", banned:"This account or device is banned from the portal.", errGeneric:"Sign-in failed. Check your details and try again.", errEmail:"That email address looks invalid.", errDisabled:"This account has been disabled.", errCred:"Email or password is incorrect.", errEmailUsed:"An account already exists with this email. Sign in instead.", errWeak:"Password too weak (min 6 characters).", errMany:"Too many attempts. Please wait a while and try again.", errPopup:"The sign-in window was closed or blocked. Try again.", errExists:"This email is registered with a different sign-in method. Use that method, or upgrade from guest to merge.", errRecent:"For security, please sign out, sign in again, then retry.", errNotEnabled:"This sign-in method is not enabled in Firebase Console yet.", errNetwork:"Network error. Check your connection.", errDomain:"This domain is not authorized. Add it in Firebase Console → Authentication → Settings → Authorized domains.", errCode:"Verification code invalid or expired.", contactT:"Contact us", contactIntro:"Questions about the platform, advice, complaints, privacy requests — everything is handled online.", type:"Type", advice:"Advice", complaint:"Complaint", takedownReq:"Post removal request", dataReq:"Personal data access / correction", other:"Other", msg:"Message", replyEmail:"Reply-to email (optional)", sendMsg:"Send", contactOk:"Received. We reply by email or in-app notification.", takedownHint:"To remove a post about yourself: DM @ktmcsecrets on Instagram with your class, class number, the reason, and a photo of the BACK of your student ID. The ID image is used only for verification and deleted afterwards. Post authors can delete their own posts directly here.", notifT:"Notifications", notifEmpty:"No notifications.", markall:"Mark all read", gMenu:"Welcome! The menu button at the top-left opens navigation: pages, settings, sign out. Use a PERSONAL account — never your school account.", gDrawer:"Everything lives in this drawer: Feed, Submit, My Submissions, Contact, Terms, Privacy, Settings.", gSubmit:"To post: title + at least 25 characters + up to 9 images, then Submit. You get a code like 261220-01A. Guests also get a secret edit key — save it.", gFeed:"The Feed shows published posts. Tap a post body to expand or collapse it.", gMine:"My Submissions: edit the context (version A→B→C…), delete while pending, or request takedown after publishing. Title & images stay locked.", gBell:"The notifications button at the top-right shows approval / rejection notices. Open it to enable browser push.", gSettings:"Settings: Theme (auto by local time, or force light/dark) and Language (EN / 繁中). Replay this guide here anytime.", next:"Next", skip:"Skip", done:"Done", devMobile:"Mobile", devTablet:"Tablet", devDesktop:"Desktop", portrait:"Portrait", landscape:"Landscape", cat_school:"School", cat_feelings:"Feelings", cat_family:"Family", cat_searching:"Searching", cat_self:"Self", cat_report:"Report", cat_friends:"Friends", cat_others:"Others", id_student:"Student", id_alumni:"Alumni", id_staff:"Faculty / Staff", id_guest:"Guest", nApproved:"Submission approved", nRejected:"Submission rejected", nPublished:"Your post is live", nRemoved:"Your post was removed", nEdit:"Edit received", loading:"Loading…", err:"Something went wrong. Please try again.", editLockMsg:"This post has been approved or is currently being processed for publishing. To ensure data consistency, editing is temporarily disabled. You can edit it again after it is published.", policyT:"Terms & Privacy Policy", policyAgain:"Please confirm the policies again before this action.", policySeen:"I have read and understand the above", policyAccept:"Accept and continue", policyDecline:"Decline", policyDeclined:"You declined the policies. You have been signed out.", policyFull:"Read the full documents:", policyH_terms:"Terms of Use & Disclaimer", policyH_rules:"Submission Rules", policyH_pics:"Personal Information Collection Statement", policyH_privacy:"Privacy Policy (summary)",
 policyTerms:["The platform has the final right to decide whether to post a submission; anything mentioning illegal topics/information will not be posted.","The platform may edit submissions (typo fixes; sensitive words replaced with *).","Not affiliated with the school or other KTMC social-media accounts; owned and created by KTMC students, not by KTMC.","The platform bears no responsibility for any controversy arising from a post once published.","The Instagram DM inbox only answers questions about the platform.","All submissions represent neither the school nor the platform.","Once published, original image payloads and unnecessary identity links are removed from the review records (see retention).","New submissions are checked daily and posted within 3 days; urgent ones are reviewed first.","If duplicates are found (same text or same content in the admin team's view), only one is published.","One account per device; abusers will have their account and device banned.","Use a PERSONAL account, never your school account. Accounts are only for editing/deleting and notifications and are never published.","Only the context can be edited (version A→B→C…); title and images are locked because Instagram cannot edit them after posting. Edits to published posts are re-reviewed."],
 policyRules:["No excessive pornography, violence, personal attacks or discriminatory text.","Sensitive words and profane language are replaced with *.","Images must not contain inappropriate language/imagery or obvious trolling.","Write at least 25 characters (max 2000). Type N/A if there is no specific title.","Up to 9 images, max 8 MB each (JPEG/PNG/WebP, auto-compressed); the title card takes the 10th carousel slot.","Code format YYMMDD-01A; the submission date and time are recorded.","Censoring covers profanity, slurs/discrimination, full names and abbreviations, sensitive and political topics."],
 policyPics:["Your data is used to follow up submissions, manage your account (edit/delete/notifications only), handle enquiries/complaints/removal requests, and for the purposes stated on screen. Providing data is voluntary; guests may post anonymously.","Unless permitted or required by law, we will not disclose your data in a way that identifies you. Your account name, email and photo are never published.","Retention: rejected submissions 30 days; management records of published posts 90 days; notifications 30 days; verification ID photos 7 days. Guest keys are stored only as SHA-256 hashes and cannot be recovered.","Under the Personal Data (Privacy) Ordinance you may access or correct your data via the Contact page or email; electronic copies are free and we reply within 40 days. We are online-only: no paper forms or postal address."],
 policyPrivacy:["Held: account records, submission records, device-feature hash and ban records, notifications, contact messages, removal-verification data.","Purposes: review/publish, author edit/delete, notifications, anti-abuse, handling requests.","Processors: Google Firebase, GitHub, Meta/Instagram. Data may be stored outside Hong Kong. No ad trackers; TLS in transit; least-privilege database rules.","Safeguards: admin access control, hashed keys, automatic expiry purges, storage monitoring that pauses the platform near the free limit.","Privacy enquiries: Contact page or the email shown there."]
  username: "Username or Email",
  usernameHint: "You can use either your username or email to sign in.",
  errUsernameNotFound: "Username not found. Please check for typos.",
  signupEmailRequired: "Please use an email address to sign up. You can set a username later in settings.",
},
zh:{
 tag:"maryknoller 的交流平台 · 與學校無關", home:"主頁", feed:"帖文", submit:"投稿", mine:"我的投稿", contact:"聯絡我們", terms:"使用條款", privacy:"私隱政策", settings:"設定", admin:"管理", logout:"登出", login:"登入", paused:"平台已暫停", pausedWhy:"原因", enableNotif:"開啟通知，以得知你的投稿獲批准或被拒絕。", enable:"開啟", feedEmpty:"暫時未有已發佈帖文。", more:"載入更多", viewig:"在 Instagram 查看", published:"已發佈", urgentShort:"優先", identity:"身份", category:"投稿類別", urgent:"需要優先處理", titleF:"標題（顯示於 Instagram 標題圖）", titlePh:"輸入標題；如沒有特定標題請打 N/A，將改用標記編號", bodyF:"描述（25–2000 字）", bodyPh:"請至少寫 25 字……", typofix:"允許團隊修正錯別字", imagesF:"加入圖片（可選）", imgHint:"最多 9 張 · JPEG/PNG/WebP · 每張上限 8MB · 自動壓縮。標題圖會佔用第 10 個輪播位置。提交後標題及圖片不能更改（Instagram 限制）。", privacyNote:"你的帳戶只用作編輯／刪除及接收通知。姓名、電郵及相片絕不會公開。請使用個人帳戶 — 切勿使用學校帳戶。", send:"提交", min25:"請至少寫 25 字。", dailyFull:"今日投稿名額（99）已滿，請明天再試。", okTitle:"已收到投稿", okBody:"你的編號為", okWait:"新投稿每日檢查，並會於 3 天內發佈。", keyTitle:"你的編輯密鑰 — 請立即保存", keyWarn:"訪客在其他裝置上無法透過「我的投稿」編輯或刪除。此密鑰是在其他裝置管理此投稿的唯一方法。我們只儲存其雜湊值，無法替你找回。建議：以個人帳戶登入即可免用密鑰。", copy:"複製", copied:"已複製", close:"關閉", cancel:"取消", confirm:"確認", mineEmpty:"暫時沒有紀錄。去投稿，或在登入頁以密鑰解鎖訪客投稿。", edit:"編輯描述", del:"刪除", locked:"標題及圖片已鎖定（Instagram 發佈後無法更改）。只有描述可以編輯；每次編輯版本字母會自動遞增。", submittedAt:"提交時間", remark:"管理員備註", save:"儲存並重新提交", delConfirm:"永久刪除此投稿？", takedown:"要求移除帖文", takedownSent:"已送出移除要求，團隊將盡快處理。", editSaved:"已儲存編輯。新版本：", st_pending:"審核中", st_queued:"已批准 · 待手動發文", st_publishing:"發佈中…", st_published:"已發佈", st_rejected:"已拒絕", st_update_queued:"編輯排隊中", st_update_manual:"編輯待人工套用", st_error:"處理錯誤", st_failed:"失敗", settingsT:"設定", lang:"語言", theme:"主題", auto:"自動（按本地時間）", light:"淺色", dark:"深色", themeHint:"自動：07:00–19:00 淺色，其餘時間深色，按你裝置的時鐘。", notifSet:"瀏覽器通知", device:"偵測到的裝置", account:"帳戶", anon:"訪客（匿名）", upgrade:"將訪客升級為正式帳戶（保留你的投稿）：", keys:"此裝置儲存的訪客密鑰", nokeys:"沒有", deleteAcc:"刪除我的帳戶", deleteAccWarn:"這會刪除你的登入。已發佈帖文會保留；審核中的投稿將無法再管理。確定？", tourReplay:"重看引導", loginT:"登入 KTMC Secrets", loginWarn:"請使用個人帳戶。切勿使用學校帳戶 — 本平台與學校無關，學校管理員可能存取學校帳戶。", guest:"以訪客身份繼續（匿名）", guestHint:"訪客可以投稿，但日後需以系統產生的密鑰編輯／刪除。", email:"電郵", pass:"密碼", signin:"登入", signup:"建立帳戶", reset:"忘記密碼？", resetSent:"已寄出重設電郵。", verifyBanner:"你的電郵尚未驗證。", resend:"重新發送驗證", verifySent:"已寄出驗證電郵。", mergeNote:"此 Google 帳戶已有帳戶。正在登入並合併你的訪客投稿…", mergeDone:"訪客投稿已合併。", keyBoxT:"持有編輯密鑰？", keyBoxH:"貼上你以訪客身份投稿時取得的密鑰，即可在此裝置編輯或刪除該投稿。", keyBtn:"解鎖投稿", keyBad:"找不到密鑰，請檢查輸入。", deviceUsed:"此裝置已註冊帳戶。每部裝置只限一個帳戶 — 請改用現有帳戶登入。", banned:"此帳戶或裝置已被禁止使用本平台。", errGeneric:"登入失敗，請檢查資料後再試。", errEmail:"電郵格式不正確。", errDisabled:"此帳戶已被停用。", errCred:"電郵或密碼不正確。", errEmailUsed:"此電郵已有帳戶，請直接登入。", errWeak:"密碼太弱（至少 6 位）。", errMany:"嘗試次數過多，請稍後再試。", errPopup:"登入視窗被關閉或擋住，請再試。", errExists:"此電郵已用其他登入方式註冊。請用該方式登入，或由訪客升級以合併。", errRecent:"為安全起見，請登出後重新登入，再試一次。", errNotEnabled:"此登入方式尚未喺 Firebase Console 啟用。", errNetwork:"網絡錯誤，請檢查連線。", errDomain:"此網域未獲授權。請喺 Firebase Console → Authentication → Settings → Authorized domains 加入目前網址。", errCode:"驗證碼無效或已過期。", contactT:"聯絡我們", contactIntro:"平台查詢、建議、投訴、私隱要求 — 全部於網上處理。", type:"類型", advice:"建議", complaint:"投訴", takedownReq:"要求移除帖文", dataReq:"查閱／改正個人資料", other:"其他", msg:"訊息", replyEmail:"回覆電郵（可選）", sendMsg:"送出", contactOk:"已收到。我們會以電郵或站內通知回覆。", takedownHint:"如要求移除涉及你的帖文：請在 Instagram 私訊 @ktmcsecrets，提供班別、學號、原因，並附上學生證背面相片。證件相片只作核實用途，核實後即刪除。投稿者本人可直接在本站刪除自己的帖文。", notifT:"通知", notifEmpty:"沒有通知。", markall:"全部標為已讀", gMenu:"歡迎！左上角選單按鈕開導航：頁面、設定、登出。請用個人帳戶 — 切勿用學校帳戶。", gDrawer:"所有功能都喺呢個抽屜：帖文、投稿、我的投稿、聯絡、條款、私隱、設定。", gSubmit:"投稿：標題＋至少 25 字＋最多 9 張圖，然後提交。你會得到如 261220-01A 嘅編號。訪客另獲一條編輯密鑰 — 請保存。", gFeed:"帖文區顯示已發佈帖文。點一下內文可以展開／收起。", gMine:"我的投稿：編輯描述（版本 A→B→C…）、審核期間刪除、發佈後要求移除。標題與圖片保持鎖定。", gBell:"右上角通知按鈕顯示批准／拒絕通知。打開它可以開啟瀏覽器推送。", gSettings:"設定：主題（按本地時間自動，或強制淺／深）同語言（EN／繁中）。隨時喺度重看引導。", next:"下一步", skip:"略過", done:"完成", devMobile:"手機", devTablet:"平板", devDesktop:"桌面", portrait:"直向", landscape:"橫向", cat_school:"校園", cat_feelings:"感情", cat_family:"家庭", cat_searching:"尋人", cat_self:"自我", cat_report:"投訴", cat_friends:"朋友", cat_others:"其他", id_student:"學生", id_alumni:"校友", id_staff:"教職人員", id_guest:"訪客", nApproved:"投稿已獲批准", nRejected:"投稿被拒絕", nPublished:"你的帖文已發佈", nRemoved:"你的帖文已移除", nEdit:"已收到編輯", loading:"載入中…", err:"發生錯誤，請再試。", editLockMsg:"此帖文已獲批准或正準備發佈。為確保資料一致性，暫時無法編輯。請等待發佈完成後再進行修改。", policyT:"使用條款及私隱政策", policyAgain:"進行此操作前，請再次確認條款。", policySeen:"我已閱讀並明白上述內容", policyAccept:"接受並繼續", policyDecline:"不接受", policyDeclined:"你已拒絕條款，並已被登出。", policyFull:"閱讀完整文件：", policyH_terms:"使用條款及免責聲明", policyH_rules:"投稿規則", policyH_pics:"收集個人資料聲明", policyH_privacy:"私隱政策（摘要）",
 policyTerms:["本平台對是否發佈投稿擁有最終決定權；涉及違法內容或資訊的投稿一律不予發佈。","本平台有權修改投稿（修正錯別字；以「*」代替敏感字眼）。","本平台與學校及其他 KTMC 社交媒體帳戶無關；由 KTMC 學生創立及營運，並非由學校擁有。","帖文一經發佈，本平台不會就其引起的爭議承擔任何責任。","Instagram 私訊收件箱只回覆與本平台有關的問題。","所有投稿內容不代表學校或本平台立場。","投稿一經發佈，圖片原始檔及不必要的識別連結會從審核紀錄中移除（見保留時間）。","新投稿每日檢查，於 3 天內發佈；優先處理者先審。","如發現重複投稿（相同文字或團隊認為內容相同），只發佈其中一則。","每部裝置只限一個帳戶；濫用者會被封禁帳戶及裝置。","請使用個人帳戶，切勿使用學校帳戶。帳戶只作編輯／刪除及通知用途，絕不會公開。","只有描述可以編輯（版本 A→B→C…）；標題及圖片因 Instagram 發佈後無法更改而鎖定。已發佈帖文的編輯須重新審核。"],
 policyRules:["投稿不能含有過度色情、暴力、人身攻擊和歧視成分的文字。","敏感字眼和不雅語言會以「*」代替。","圖片不能含有不雅用語、圖像或明顯惡搞成份。","請至少寫 25 字（上限 2000 字）；如沒有特定標題請打 N/A。","圖片最多 9 張，每張上限 8MB（JPEG/PNG/WebP，自動壓縮）；標題圖佔第 10 個輪播位置。","編號格式 YYMMDD-01A；提交日期及時間會被記錄。","文字刪改範圍：不雅語言、侮辱及歧視字眼、全名及姓名縮寫、敏感及政治議題。"],
 policyPics:["你的資料用來跟進投稿、管理帳戶（僅作編輯／刪除及通知）、處理查詢／投訴／移除要求，及／或熒幕上所述用途。提供資料全屬自願；訪客可匿名投稿。","除非法例容許或規定，我們不會以足以辨識你身分的方式披露資料。帳戶姓名、電郵及相片絕不會公開。","保留時間：被拒投稿 30 天；已發佈帖文管理紀錄 90 天；通知 30 天；核實證件相片 7 天。訪客密鑰只以 SHA-256 雜湊儲存，無法還原。","根據《個人資料（私隱）條例》，你可透過「聯絡我們」頁或電郵查閱／改正資料；電子副本免費，40 天內回覆。本組織純屬網上運作，不設紙本表格或郵寄地址。"],
 policyPrivacy:["持有：帳戶紀錄、投稿紀錄、裝置特徵雜湊及封禁紀錄、通知、聯絡訊息、移除核實資料。","用途：審核／發佈、投稿者編輯／刪除、通知、防濫用、處理要求。","處理者：Google Firebase、GitHub、Meta／Instagram。資料可能儲存於香港境外。無廣告追蹤；傳輸以 TLS 加密；資料庫採最小權限規則。","保障：管理員權限管制、密鑰雜湊、自動清除過期資料、接近免費儲存上限時自動暫停平台。","私隱查詢：「聯絡我們」頁或該頁所示電郵。"]
  username: "帳號或電郵",
  usernameHint: "你可以使用帳號或電郵登入。",
  errUsernameNotFound: "找不到此使用者名稱，請檢查輸入是否正確。",
  signupEmailRequired: "註冊時請使用電子郵件，之後可在設定中綁定使用者名稱。",
}};
const CATS={school:"#ktmcsecretsSchool",feelings:"#ktmcsecretsFeelings",family:"#ktmcsecretsFamily",searching:"#ktmcsecretsSearching",self:"#ktmcsecretsSelf",report:"#ktmcsecretsReport",friends:"#ktmcsecretsFriends",others:"#ktmcsecretsOthers"};
const ERR={"auth/invalid-email":"errEmail","auth/user-disabled":"errDisabled","auth/user-not-found":"errCred","auth/wrong-password":"errCred","auth/invalid-credential":"errCred","auth/invalid-login-credentials":"errCred","auth/missing-password":"errCred","auth/missing-email":"errEmail","auth/email-already-in-use":"errEmailUsed","auth/weak-password":"errWeak","auth/too-many-requests":"errMany","auth/popup-closed-by-user":"errPopup","auth/cancelled-popup-request":"errPopup","auth/redirect-cancelled-by-user":"errPopup","auth/redirect-operation-pending":"errPopup","auth/account-exists-with-different-credential":"errExists","auth/credential-already-in-use":"errExists","auth/requires-recent-login":"errRecent","auth/operation-not-allowed":"errNotEnabled","auth/admin-restricted-operation":"errNotEnabled","auth/unauthorized-domain":"errDomain","auth/invalid-api-key":"errNetwork","auth/network-request-failed":"errNetwork","auth/invalid-verification-code":"errCode","auth/invalid-verification-id":"errCode","auth/code-expired":"errCode","PERMISSION_DENIED":"err","WRITE_TOO_BIG":"err"};
const errMsg=e=>t(ERR[e&&e.code]||"errGeneric");
const IGNORE_REDIRECT=["auth/redirect-cancelled-by-user","auth/no-auth-event-yet","auth/redirect-operation-pending"];

const S={user:null,isAdmin:false,prefs:JSON.parse(localStorage.getItem("kts_prefs")||"{}"),status:{},settings:{},device:{},notifs:{}};
const t=k=>(I18N[S.prefs.lang||"en"][k]??I18N.en[k]??k);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $=s=>document.querySelector(s);
const toast=m=>{const d=document.createElement("div");d.className="toast";d.textContent=m;document.body.appendChild(d);setTimeout(()=>d.remove(),3500)};
const sha256=async s=>{const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")};
const randHex=async n=>{const b=crypto.getRandomValues(new Uint8Array(n));return[...b].map(x=>x.toString(16).padStart(2,"0")).join("")};
const savePrefs=()=>{localStorage.setItem("kts_prefs",JSON.stringify(S.prefs));if(S.user)db.ref(`users/${S.user.uid}/prefs`).set(S.prefs).catch(()=>{})};

function detectDevice(){
  const ua=navigator.userAgent,w=innerWidth,h=innerHeight;
  const mobile=/Android|iPhone|iPod|Mobile/i.test(ua)||(navigator.userAgentData?.mobile??false);
  const tablet=!mobile&&(/iPad|Tablet/i.test(ua)||(navigator.maxTouchPoints>1&&Math.min(w,h)>600));
  S.device={type:mobile?"mobile":tablet?"tablet":"desktop",w,h,orient:w>=h?"landscape":"portrait"};
  document.documentElement.dataset.device=S.device.type;
  document.documentElement.dataset.orient=S.device.orient;
}
addEventListener("resize",detectDevice);addEventListener("orientationchange",()=>setTimeout(detectDevice,150));
function applyTheme(){
  const m=S.prefs.theme||"auto";let mode=m;
  if(m==="auto"){const h=new Date().getHours();mode=(h>=7&&h<19)?"light":"dark"}
  document.documentElement.dataset.theme=mode;
}
setInterval(applyTheme,60000);
function applyI18n(){
  document.documentElement.lang=S.prefs.lang==="zh"?"zh-Hant":"en";
  if(S.prefs.lang)auth.languageCode=S.prefs.lang==="zh"?"zh-TW":"en";
  document.querySelectorAll("[data-i18n]").forEach(e=>e.textContent=t(e.dataset.i18n));
  document.querySelectorAll("[data-i18n-ph]").forEach(e=>e.placeholder=t(e.dataset.i18nPh));
  document.querySelectorAll("[data-lang]").forEach(e=>e.style.display=(e.dataset.lang===(S.prefs.lang||"en"))?"":"none");
  renderHeader();
}

function renderHeader(){
  if(document.body.dataset.page!=="admin"){
    let h=$("#top");
    if(!h){h=document.createElement("header");h.id="top";h.className="top";document.body.prepend(h)}
    const unread=Object.values(S.notifs).filter(n=>!n.read).length;
    h.innerHTML=`<div class="brand"><span class="mark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3h7l11 11-7 7L3 10V3z"/><circle cx="7.5" cy="7.5" r="1.5"/></svg></span><span class="bt"><b>KTMC Secrets</b><small>${esc(t("tag"))}</small></span></div>
     <div class="actions">
       <button class="iconbtn" id="bellBtn" aria-label="Notifications">${ICON.bell}${unread?`<span class="badge">${unread}</span>`:""}</button>
       <button class="iconbtn" id="menuBtn" aria-label="Menu">${ICON.menu}</button>
     </div>`;
    $("#menuBtn").onclick=openDrawer;$("#bellBtn").onclick=openNotifs;
  }
  let f=$("#foot");
  if(!f){f=document.createElement("footer");f.id="foot";document.body.appendChild(f)}
  f.innerHTML=`©2026 KTMC Secret - All rights reserved<br><a href="terms.html">${t("terms")}</a> · <a href="privacy.html">${t("privacy")}</a> · <a href="contact.html">${t("contact")}</a>`;
}
function openDrawer(){
  let d=$("#drawer"),sc=$("#scrim");
  if(!d){
    d=document.createElement("nav");d.id="drawer";d.className="drawer";document.body.appendChild(d);
    sc=document.createElement("div");sc.id="scrim";sc.className="scrim";document.body.appendChild(sc);sc.onclick=closeDrawer;
  }
  const u=S.user,page=document.body.dataset.page,hash=location.hash||"#feed";
  const act=href=>{
    if(page==="index")return href==="index.html#"+hash.slice(1)?" on":"";
    return href===page+".html"?" on":"";
  };
  const item=(href,ic,key)=>`<a href="${href}" class="${act(href)}"><span class="ic">${ICON[ic]}</span><span>${t(key)}</span></a>`;
  const btn=(id,ic,key)=>`<button class="link" id="${id}"><span class="ic">${ICON[ic]}</span><span>${t(key)}</span></button>`;
  d.innerHTML=`<h2>KTMC Secrets</h2>
   <div>
     ${item("index.html#feed","home","home")}
     ${item("index.html#feed","feed","feed")}
     ${item("index.html#submit","edit","submit")}
     ${item("index.html#mine","list","mine")}
   </div>
   <div class="dsep"></div>
   <div>
     ${item("contact.html","mail","contact")}
     ${item("terms.html","doc","terms")}
     ${item("privacy.html","shield","privacy")}
   </div>
   <div class="grow"></div>
   <div class="dsep"></div>
   <div>
     ${S.isAdmin?item("admin.html","grid","admin"):""}
     ${u?btn("dTour","play","tourReplay"):""}
     ${btn("dSettings","gear","settings")}
     ${u?btn("dLogout","logout","logout"):item("login.html","login","login")}
   </div>`;
  $("#dSettings").onclick=()=>{closeDrawer();openSettings()};
  if($("#dTour"))$("#dTour").onclick=()=>{closeDrawer();setTimeout(()=>tour(S.user?.uid||"x"),250)};
  if(u)$("#dLogout").onclick=async()=>{await auth.signOut();location.href="login.html"};
  d.classList.add("open");sc.classList.add("show");
}
const closeDrawer=()=>{$("#drawer")?.classList.remove("open");$("#scrim")?.classList.remove("show")};

function openNotifs(){
  let p=$("#notifPanel");
  if(!p){p=document.createElement("div");p.id="notifPanel";p.className="notifpanel card";document.body.appendChild(p)}
  const list=Object.entries(S.notifs).sort((a,b)=>b[1].ts-a[1].ts);
  
  p.innerHTML=`<h3 style="margin-bottom:12px;">${t("notifT")}</h3>
    ${("Notification"in window)&&Notification.permission==="default"?`<div class="banner" style="margin-top:0; margin-bottom:12px;">${t("enableNotif")} <button class="btn ghost sm" id="npEnable">${t("enable")}</button></div>`:""}
    <div class="notif-panel-scroll">
    ${list.length?list.map(([id,n])=>`
      <div class="card notif-item ${n.read?'':'unread'}" data-nid="${id}" style="padding:12px; margin-bottom:10px; box-shadow:none; border:1px solid var(--line);">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <b style="font-size:14px; flex:1; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${esc(n.title)}</b>
          ${!n.read ? '<span style="width:8px;height:8px;background:var(--ac);border-radius:50%;flex:none" title="Unread"></span>' : ''}
        </div>
        <div class="muted" style="font-size:11px; margin: 4px 0;">${new Date(n.ts).toLocaleString()}</div>
        <div style="font-size:13px; color:var(--ink2); display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden;">${esc(n.body)}</div>
      </div>
    `).join(""):`<p class="muted" style="text-align:center; padding:30px 10px;">${t("notifEmpty")}</p>`}
    </div>
    <div class="row" style="margin-top:12px; border-top:1px solid var(--line); padding-top:12px;">
      <button class="btn ghost sm" id="npRead">${t("markall")}</button>
      <button class="btn sm" id="npClose">${t("close")}</button>
    </div>`;
    
  p.classList.add("open");

  $("#npClose").onclick=()=>p.classList.remove("open");
  $("#npEnable")&&($("#npEnable").onclick=enablePush);
  $("#npRead").onclick=async()=>{
    const up={};
    Object.entries(S.notifs).forEach(([id,n])=>{if(!n.read)up[`notifications/${S.user.uid}/${id}/read`]=true});
    if(Object.keys(up).length){
      await db.ref().update(up);
      toast(t("markall"));
    }
    p.classList.remove("open");
  };

  // ✨ 點擊單一通知展開詳情並標記已讀 (升級為信件樣式)
  p.querySelectorAll(".notif-item").forEach(el => {
    el.onclick = async () => {
      const nid = el.dataset.nid;
      const n = S.notifs[nid];
      if(!n) return;

      // 確保內容存在，若為空則顯示提示 (防止管理員沒打字就按回覆)
      const content = (n.body && n.body.trim()) ? esc(n.body) : `<span class="muted">(No content provided)</span>`;

      // 1. 彈出 Dialog 顯示完整內容
      dialog(`
        <div style="display:flex; align-items:center; gap:12px; margin-bottom:16px; padding-bottom:12px; border-bottom:1px solid var(--line);">
          <div style="width:40px;height:40px;border-radius:50%;background:var(--acs);display:grid;place-items:center;flex:none;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--ac)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
          </div>
          <div style="flex:1; min-width:0;">
            <h2 style="margin:0; font-size:16px; line-height:1.3;">${esc(n.title)}</h2>
            <div class="muted" style="font-size:11.5px; margin-top:4px;">${new Date(n.ts).toLocaleString()}</div>
          </div>
        </div>
        
        <div style="background:var(--panel); border:1px solid var(--line); border-radius:10px; padding:16px; margin-bottom:20px;">
          <p style="white-space:pre-wrap; word-break:break-word; line-height:1.65; font-size:14.5px; color:var(--text); margin:0;">${content}</p>
        </div>

        <div class="row" style="justify-content:flex-end;">
          <button class="btn sm" onclick="document.getElementById('dlg').close()">${t("close")}</button>
        </div>
      `);

      // 2. 如果未讀，標記為已讀並更新 UI
      if(!n.read) {
        try {
          await db.ref(`notifications/${S.user.uid}/${nid}/read`).set(true);
          el.classList.remove("unread");
          el.style.opacity = "0.75";
          const dot = el.querySelector('span[title="Unread"]');
          if(dot) dot.remove();
          renderHeader();
        } catch(e) { console.error("Mark read failed:", e); }
      }
    };
  });
}

function dialog(html){let d=$("#dlg");if(!d){d=document.createElement("dialog");d.id="dlg";document.body.appendChild(d)}d.oncancel=null;d.innerHTML=html;if(!d.open)d.showModal();return d}
const closeDlg=()=>$("#dlg")?.close();
function promptDialog(label,type){
  return new Promise(res=>{
    const d=dialog(`<h2>${esc(label)}</h2><input id="pdIn" type="${type||"text"}" style="margin-top:10px"><div class="row" style="margin-top:12px"><button class="btn ghost" id="pdNo">${t("cancel")}</button><button class="btn" id="pdOk">${t("confirm")}</button></div>`);
    d.oncancel=e=>{e.preventDefault();closeDlg();res(null)};
    $("#pdNo").onclick=()=>{closeDlg();res(null)};
    $("#pdOk").onclick=()=>{const v=$("#pdIn").value;closeDlg();res(v||null)};
  });
}

const TOUR=[
  {sel:"#menuBtn",k:"gMenu"},
  {sel:"#drawer",k:"gDrawer",before:()=>openDrawer(),after:()=>closeDrawer()},
  {sel:"#tab-submit",k:"gSubmit",before:()=>{location.hash="submit"}},
  {sel:"#tab-feed",k:"gFeed",before:()=>{location.hash="feed"}},
  {sel:"#tab-mine",k:"gMine",before:()=>{location.hash="mine"}},
  {sel:"#bellBtn",k:"gBell"},
  {sel:"#dlg",k:"gSettings",before:()=>openSettings(),after:()=>closeDlg()}
];
function tour(uid){
  if(document.body.dataset.page!=="index")return;
  $("#tourVeil")?.remove();
  const veil=document.createElement("div");veil.id="tourVeil";veil.className="tour-veil";
  veil.innerHTML=`<div class="tour-spot" id="tourSpot"></div>
    <div class="tour-tip below" id="tourTip">
      <span class="arr" id="tourArr"></span>
      <div class="tour-dots" id="tourDots"></div>
      <p id="tourTxt"></p>
      <div class="row"><button class="btn ghost sm" id="tourSkip">${t("skip")}</button><button class="btn sm" id="tourNext">${t("next")}</button></div>
    </div>`;
  document.body.appendChild(veil);
  let i=0;
  const spot=$("#tourSpot"),tip=$("#tourTip"),arr=$("#tourArr"),dots=$("#tourDots"),txt=$("#tourTxt");
  const place=()=>{
    const st=TOUR[i];const el=$(st.sel);
    if(!el){next(true);return}
    el.scrollIntoView({block:"nearest",behavior:"smooth"});
    const r=el.getBoundingClientRect(),pad=8;
    spot.style.top=(r.top-pad)+"px";spot.style.left=(r.left-pad)+"px";
    spot.style.width=(r.width+pad*2)+"px";spot.style.height=(r.height+pad*2)+"px";
    txt.textContent=t(st.k);
    dots.innerHTML=TOUR.map((_,x)=>`<span class="${x===i?"on":""}"></span>`).join("");
    $("#tourNext").textContent=i===TOUR.length-1?t("done"):t("next");
    requestAnimationFrame(()=>{
      const th=tip.offsetHeight,tw=tip.offsetWidth;
      let below=r.bottom+th+26<innerHeight;
      let top=below?r.bottom+14:r.top-th-14;
      top=Math.max(10,Math.min(top,innerHeight-th-10));
      let left=Math.max(10,Math.min(r.left+r.width/2-tw/2,innerWidth-tw-10));
      tip.classList.toggle("below",below);tip.classList.toggle("above",!below);
      tip.style.top=top+"px";tip.style.left=left+"px";
      arr.style.left=Math.max(16,Math.min(r.left+r.width/2-left-6,tw-28))+"px";
    });
  };
  function next(silent){
    const cur=TOUR[i];
    if(cur&&cur.after&&!silent)cur.after();
    i++;
    if(i>=TOUR.length){finish();return}
    const st=TOUR[i];
    if(st.before)st.before();
    setTimeout(place,260);
  }
  function finish(){
    veil.remove();
    if(uid&&uid!=="x")localStorage.setItem("kts_tour_"+uid,"1");
  }
  $("#tourNext").onclick=()=>next(false);
  $("#tourSkip").onclick=finish;
  addEventListener("resize",place);
  place();
}

const POLICY_SECTIONS=[["policyH_terms","policyTerms"],["policyH_rules","policyRules"],["policyH_pics","policyPics"],["policyH_privacy","policyPrivacy"]];
function showPolicy(opts){
  const d=dialog(`<h2>${t("policyT")}</h2>
   ${opts.reconfirm?`<p class="muted" style="margin-top:6px">${t("policyAgain")}</p>`:""}
   <div style="max-height:44dvh;overflow:auto;border:1px solid var(--line);border-radius:var(--rs);padding:12px;margin:10px 0;font-size:13px">
     ${POLICY_SECTIONS.map(([h,k])=>`<h3 style="margin:10px 0 6px">${t(h)}</h3><ul style="padding-left:18px">${t(k).map(x=>`<li style="margin-bottom:5px">${esc(x)}</li>`).join("")}</ul>`).join("")}
   </div>
   <p class="muted">${t("policyFull")} <a href="terms.html" target="_blank" rel="noopener">${t("terms")}</a> · <a href="privacy.html" target="_blank" rel="noopener">${t("privacy")}</a></p>
   <label style="display:flex;gap:8px;align-items:center;margin-top:10px"><input type="checkbox" id="polSeen" style="width:auto"><span>${t("policySeen")}</span></label>
   <div class="row" style="margin-top:12px"><button class="btn ghost" id="polNo">${t("policyDecline")}</button><button class="btn" id="polYes" disabled>${t("policyAccept")}</button></div>`);
  d.oncancel=e=>{e.preventDefault();closeDlg();opts.onDecline&&opts.onDecline()};
  $("#polSeen").onchange=e=>{$("#polYes").disabled=!e.target.checked};
  $("#polYes").onclick=async()=>{try{await db.ref(`users/${S.user.uid}/policyAccept`).set({v:POLICY_VERSION,ts:Date.now(),seen:true})}catch(_){}closeDlg();opts.onAccept&&opts.onAccept()};
  $("#polNo").onclick=()=>{closeDlg();opts.onDecline&&opts.onDecline()};
}
function confirmPolicy(){return new Promise(res=>showPolicy({reconfirm:true,onAccept:()=>res(true),onDecline:()=>res(false)}))}

function openSettings(){
  const u=S.user,dv=S.device;
  const keys=JSON.parse(localStorage.getItem("kts_keys")||"[]");
  const d=dialog(`<h2>${t("settingsT")}</h2>
   <label>${t("lang")}</label><select id="setLang"><option value="en">English</option><option value="zh">繁體中文</option></select>
   <label>${t("theme")}</label><select id="setTheme"><option value="auto">${t("auto")}</option><option value="light">${t("light")}</option><option value="dark">${t("dark")}</option></select>
   <p class="muted">${t("themeHint")}</p>
   <label>${t("notifSet")}</label><button class="btn ghost sm" id="setNotif">${t("enable")}</button>
   <label>${t("device")}</label><p class="muted">${t("dev"+dv.type[0].toUpperCase()+dv.type.slice(1))} · ${dv.w}×${dv.h} · ${t(dv.orient)}</p>
   <label>${t("account")}</label>
   <p class="muted">${u?(u.isAnonymous?t("anon"):(esc(u.email||u.displayName||u.providerData[0]?.providerId||u.uid))):"—"}</p>
   ${u?.isAnonymous?`<p class="muted" style="margin-top:6px">${t("upgrade")}</p><div class="providers" id="upg"></div>`:""}
   <label>${t("keys")}</label>${keys.length?keys.map(k=>`<div class="key" style="font-size:12px;margin-bottom:6px">${esc(k.postId)} · ${esc(k.key)}</div>`).join(""):`<p class="muted">${t("nokeys")}</p>`}
   <div class="row" style="margin-top:14px">
     ${u?`<button class="btn ghost" id="setTour">${t("tourReplay")}</button>`:""}
     ${u?`<button class="btn danger" id="setDel">${t("deleteAcc")}</button>`:""}
     <button class="btn" id="setClose">${t("close")}</button>
   </div>`);
  $("#setLang").value=S.prefs.lang||"en";$("#setTheme").value=S.prefs.theme||"auto";
  $("#setLang").onchange=e=>{S.prefs.lang=e.target.value;savePrefs();applyI18n();closeDlg();route()};
  $("#setTheme").onchange=e=>{S.prefs.theme=e.target.value;savePrefs();applyTheme()};
  $("#setNotif").onclick=enablePush;
  $("#setClose").onclick=closeDlg;
  if($("#setTour"))$("#setTour").onclick=()=>{closeDlg();setTimeout(()=>tour(u.uid),250)};
  if(u?.isAnonymous){const g=$("#upg");PROVIDERS.forEach(([id,label])=>{const b=document.createElement("button");b.textContent=label;b.onclick=()=>upgradeAnon(id);g.appendChild(b)})}
  if(u)$("#setDel").onclick=deleteAccount;
}

const PROVIDERS=[["google.com","Google"]];
const providerFor=id=>{const p=new firebase.auth.GoogleAuthProvider();p.setCustomParameters({prompt:"select_account"});return p};
const isMobile=()=>S.device.type==="mobile";

async function deviceHash(){
  let h=localStorage.getItem("kts_dev");
  if(!h){h=await sha256([navigator.userAgent,navigator.platform,screen.width+"x"+screen.height,screen.colorDepth,Intl.DateTimeFormat().resolvedOptions().timeZone,navigator.language,navigator.hardwareConcurrency||0,navigator.deviceMemory||0].join("|"));localStorage.setItem("kts_dev",h)}
  return h;
}
async function claimDeviceIfNeeded(user){
  if(user.isAnonymous)return true;
  const h=await deviceHash(),snap=await db.ref(`deviceClaims/${h}`).get();
  const fresh=Math.abs(new Date(user.metadata.creationTime)-new Date(user.metadata.lastSignInTime))<60000;
  if(snap.exists()&&snap.val()!==user.uid){
    if(fresh){try{await user.delete()}catch(_){await auth.signOut()}toast(t("deviceUsed"));return false}
    return true;
  }
  if(!snap.exists()){
    try{await db.ref(`deviceClaims/${h}`).set(user.uid)}catch(_){
      const again=await db.ref(`deviceClaims/${h}`).get();
      if(again.exists()&&again.val()!==user.uid&&fresh){try{await user.delete()}catch(_){}toast(t("deviceUsed"));return false}
    }
  }
  return true;
}
async function signInProvider(id){
  const p = providerFor(id);
  
  // 1. 優先嘗試 Popup (手機版現代瀏覽器大多已支援)
  try {
    await auth.signInWithPopup(p);
    // 登入成功，手動跳轉以確保狀態同步
    window.location.href = "index.html"; 
    return;
  } catch (popupErr) {
    console.warn("Popup failed, checking fallback:", popupErr.code);
    
    // 2. 只有當 Popup 被明確阻擋或環境不支援時，才使用 Redirect
    const blockedCodes = [
      "auth/popup-blocked", 
      "auth/operation-not-supported-in-this-environment",
      "auth/cancelled-popup-request",
      "auth/network-request-failed" // 某些舊版手機瀏覽器會將 popup 誤報為網路錯誤
    ];
    
    if (blockedCodes.includes(popupErr.code)) {
      try {
        // 3. 執行 Redirect 前，先清除可能殘留的舊狀態
        localStorage.removeItem("kts_merge"); 
        
        await auth.signInWithRedirect(p);
        // Redirect 不會立即返回，這裡不需要做任何事
      } catch (redirectErr) {
        console.error("Redirect also failed:", redirectErr);
        toast(errMsg(redirectErr));
      }
    } else {
      // 4. 其他錯誤 (如帳號已存在、網域未授權等) 直接顯示提示
      toast(errMsg(popupErr));
    }
  }
}
async function completeMerge(cred,fromUid,token){
  const res=await auth.signInWithCredential(cred);
  await db.ref(`mergeClaims/${token}`).set({fromUid,toUid:res.user.uid,ts:Date.now(),status:"open"});
  localStorage.removeItem("kts_merge");
  toast(t("mergeNote"));
}
async function upgradeAnon(id){
  const anon=S.user,p=providerFor(id);
  const startMerge=async()=>{const token=await randHex(32);await db.ref(`mergeRequests/${anon.uid}`).set({token,ts:Date.now()});return token};
  try{
    if(isMobile()){
      const token=await startMerge();
      localStorage.setItem("kts_merge",JSON.stringify({fromUid:anon.uid,token}));
      await anon.linkWithRedirect(p);return;
    }
    await anon.linkWithPopup(p);toast(t("done"));closeDlg();afterAuth(auth.currentUser);
  }catch(e){
    if(e.code==="auth/credential-already-in-use"||e.code==="auth/account-exists-with-different-credential"){
      if(!e.credential)return toast(errMsg(e));
      const token=await startMerge();
      try{await completeMerge(e.credential,anon.uid,token)}catch(e2){toast(errMsg(e2))}
    }else if(["auth/popup-blocked","auth/operation-not-supported-in-this-environment"].includes(e.code)){
      const token=await startMerge();
      localStorage.setItem("kts_merge",JSON.stringify({fromUid:anon.uid,token}));
      await anon.linkWithRedirect(p);
    }else toast(errMsg(e));
  }
}
async function reauth(user){
  const pid=user.providerData[0]?.providerId;
  if(pid==="password"){
    const pw=await promptDialog(t("pass"),"password");
    if(!pw)throw{code:"auth/requires-recent-login"};
    await user.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(user.email,pw));
  }else{
    await user.reauthenticateWithPopup(providerFor(pid));
  }
}
async function deleteAccount(){
  const u=S.user;if(!u)return;
  if(!confirm(t("deleteAccWarn")))return;
  const doDelete=async()=>{await db.ref(`users/${u.uid}`).remove().catch(()=>{});await u.delete();location.href="login.html"};
  try{await doDelete()}
  catch(e){
    if(e.code==="auth/requires-recent-login"){
      try{await reauth(u);await doDelete()}catch(e2){toast(errMsg(e2))}
    }else toast(errMsg(e));
  }
}

async function afterAuth(user){
  if(!user){S.user=null;S.isAdmin=false;S.notifs={};renderHeader();route();return}
  if(await db.ref(`banned/${user.uid}`).get().then(s=>s.exists())||await db.ref(`bannedDevices/${await deviceHash()}`).get().then(s=>s.exists())){await auth.signOut();toast(t("banned"));return}
  if(!(await claimDeviceIfNeeded(user)))return;
  S.user=user;
  const pa=(await db.ref(`users/${user.uid}/policyAccept`).get()).val();
  if(!pa||pa.v!==POLICY_VERSION){
    showPolicy({reconfirm:false,
      onAccept:()=>finishAuth(user),
      onDecline:async()=>{
        const fresh=Math.abs(new Date(user.metadata.creationTime)-new Date(user.metadata.lastSignInTime))<60000;
        try{if(fresh||user.isAnonymous)await user.delete();else await auth.signOut()}catch(_){try{await auth.signOut()}catch(__){}}
        toast(t("policyDeclined"));location.href="login.html";
      }});
    return;
  }
  finishAuth(user);
}
async function finishAuth(user){
  const h=await deviceHash();
  const uref=db.ref(`users/${user.uid}`);
  const us=(await uref.get()).val()||{};
  await uref.update({provider:user.isAnonymous?"anonymous":(user.providerData[0]?.providerId||"password"),email:user.email||null,name:user.displayName||null,emailVerified:!!user.emailVerified,createdAt:us.createdAt||Date.now(),lastSeen:Date.now(),deviceHash:us.deviceHash||h});
  if(us.prefs){S.prefs={...S.prefs,...us.prefs};localStorage.setItem("kts_prefs",JSON.stringify(S.prefs))}
  S.isAdmin=(await db.ref(`admins/${user.uid}`).get()).exists();
  applyTheme();applyI18n();
  db.ref(`notifications/${user.uid}`).orderByChild("ts").limitToLast(50).on("value",s=>{S.notifs=s.val()||{};renderHeader()});
  if(document.body.dataset.page==="login"){location.href="index.html";return}
  if(!localStorage.getItem("kts_lang_"+user.uid)&&!S.prefs.lang){pickLanguageThen(()=>tour(user.uid))}
  else if(!localStorage.getItem("kts_tour_"+user.uid)){tour(user.uid)}
  if("Notification"in window&&Notification.permission==="default"){const b=document.createElement("div");b.className="banner";b.innerHTML=`${t("enableNotif")} <button class="btn ghost sm" id="bnEnable">${t("enable")}</button>`;$("main").prepend(b);$("#bnEnable").onclick=async()=>{await enablePush();b.remove()}}
  if(EMAIL_ON&&user.email&&!user.emailVerified&&user.providerData[0]?.providerId==="password"){
    const b=document.createElement("div");b.className="banner";b.innerHTML=`${t("verifyBanner")} <button class="btn ghost sm" id="bnVerify">${t("resend")}</button>`;$("main").prepend(b);
    $("#bnVerify").onclick=async()=>{try{await user.sendEmailVerification();toast(t("verifySent"))}catch(e){toast(errMsg(e))}};
  }
  route();
}
function pickLanguageThen(next){
  const d=dialog(`<h2>Language / 語言</h2><div class="row" style="margin-top:12px"><button class="btn" id="lEn">English</button><button class="btn ghost" id="lZh">繁體中文</button></div>`);
  const pick=l=>{S.prefs.lang=l;savePrefs();localStorage.setItem("kts_lang_"+S.user.uid,"1");applyI18n();closeDlg();next&&next()};
  $("#lEn").onclick=()=>pick("en");$("#lZh").onclick=()=>pick("zh");
}
async function enablePush(){
  try{
    if(!("Notification"in window)||!S.user)return toast(t("err"));
    const perm=await Notification.requestPermission();if(perm!=="granted")return;
    const reg=await navigator.serviceWorker.register("firebase-messaging-sw.js");
    const token=await firebase.messaging().getToken({vapidKey:VAPID_KEY,serviceWorkerRegistration:reg});
    if(token){const id=(await sha256(token)).slice(0,20);await db.ref(`fcmTokens/${S.user.uid}/${id}`).set({token,ts:Date.now(),ua:navigator.userAgent.slice(0,120)});toast(t("done"))}
    firebase.messaging().onMessage(p=>{toast((p.notification?.title||"")+" "+(p.notification?.body||""))});
  }catch(e){toast(t("err"))}
}

db.ref("system/status").on("value",s=>{S.status=s.val()||{};renderPause()});
db.ref("settings").on("value",s=>{S.settings=s.val()||{}});
function renderPause(){
  $("#pauseBanner")?.remove();
  if(S.status.paused){const b=document.createElement("div");b.id="pauseBanner";b.className="banner bad";b.innerHTML=`<b>${t("paused")}</b> — ${t("pausedWhy")}: ${esc(S.status.reason||"")}`;$("main")?.prepend(b)}
}

async function compressImage(file){
  if(!/image\/(jpeg|png|webp)/.test(file.type))throw new Error("type");
  if(file.size>8*1024*1024)throw new Error("size");
  const bmp=await createImageBitmap(file),max=1080;
  const sc=Math.min(1,max/Math.max(bmp.width,bmp.height));
  const c=document.createElement("canvas");c.width=Math.round(bmp.width*sc);c.height=Math.round(bmp.height*sc);
  c.getContext("2d").drawImage(bmp,0,0,c.width,c.height);
  let q=.85,url=c.toDataURL("image/jpeg",q);
  while(url.length>900000&&q>.4){q-=.1;url=c.toDataURL("image/jpeg",q)}
  if(url.length>900000)throw new Error("size");
  return url;
}

const letter=v=>String.fromCharCode(64+v);
const dayStr=(d=new Date())=>String(d.getFullYear()).slice(2)+String(d.getMonth()+1).padStart(2,"0")+String(d.getDate()).padStart(2,"0");

async function submitPost(f){
  const u=S.user;if(!u)return location.href="login.html";
  if(!(await confirmPolicy()))return;
  if(f.body.trim().length<25)return toast(t("min25"));
  const day=dayStr();
  const tx=await db.ref(`counters/${day}`).transaction(v=>{const n=(v||0)+1;return n<=99?n:undefined});
  if(!tx.committed||tx.snapshot.val()==null)return toast(t("dailyFull"));
  const seq=tx.snapshot.val(),pid=`${day}-${String(seq).padStart(2,"0")}`,now=Date.now(),dh=await deviceHash();
  const sub={uid:u.uid,deviceHash:dh,code:pid+"A",day,seq,version:1,status:"pending",title:f.title.trim()||"N/A",body:f.body.trim(),category:f.category,identity:f.identity,urgent:f.urgent,allowFix:f.allowFix,createdAt:now,updatedAt:now};
  await db.ref(`submissions/${pid}`).set(sub);
  const up={[`userSubmissions/${u.uid}/${pid}`]:true};
  f.images.forEach((dataUrl,i)=>up[`uploads/${pid}/${i}`]=dataUrl);
  let key=null,hash=null;
  if(u.isAnonymous){
    const raw=crypto.getRandomValues(new Uint8Array(10));
    const A="ABCDEFGHJKMNPQRSTVWXYZ23456789";
    key=[...raw].map(b=>A[b%32]).join("").replace(/(.{4})/g,"$1-").replace(/-$/,"");
    hash=await sha256(key);
    up[`keyIndex/${hash}`]={uid:u.uid,postId:pid,createdAt:now};
  }
  try{ await db.ref().update(up); }catch(e){ await db.ref(`submissions/${pid}`).remove().catch(()=>{}); throw e; }
  if(key){
    const ks=JSON.parse(localStorage.getItem("kts_keys")||"[]");ks.push({postId:pid,key});localStorage.setItem("kts_keys",JSON.stringify(ks));
    const d=dialog(`<h2>${t("okTitle")}</h2><p style="margin:8px 0">${t("okBody")} <b>${pid}A</b></p><h3 style="margin-top:12px">${t("keyTitle")}</h3><div class="key" style="margin:10px 0">${key}</div><p class="muted">${t("keyWarn")}</p><div class="row" style="margin-top:12px"><button class="btn ghost" id="kCopy">${t("copy")}</button><button class="btn" id="kClose">${t("close")}</button></div>`);
    $("#kCopy").onclick=()=>{navigator.clipboard.writeText(key);toast(t("copied"))};
    $("#kClose").onclick=closeDlg;
  }else{
    dialog(`<h2>${t("okTitle")}</h2><p style="margin:8px 0">${t("okBody")} <b>${pid}A</b></p><p class="muted">${t("okWait")}</p><div class="row" style="margin-top:12px"><button class="btn" onclick="document.getElementById('dlg').close()">${t("close")}</button></div>`);
  }
}
async function myPosts(){
  const u=S.user;if(!u)return[];
  const own=(await db.ref(`userSubmissions/${u.uid}`).get()).val()||{};
  const keys=JSON.parse(localStorage.getItem("kts_keys")||"[]");
  const pids=new Set(Object.keys(own));
  for(const k of keys){
    pids.add(k.postId);
    const hash=await sha256(k.key);
    const un=await db.ref(`unlocks/${u.uid}/${k.postId}`).get();
    if(!un.exists()){try{await db.ref(`unlocks/${u.uid}/${k.postId}`).set(hash)}catch(_){}}
  }
  const out=[];
  for(const pid of pids){const s=await db.ref(`submissions/${pid}`).get();if(s.exists())out.push([pid,s.val()])}
  return out.sort((a,b)=>b[1].createdAt-a[1].createdAt);
}
async function editPost(pid,sub,newBody){
  if(!(await confirmPolicy()))return;
  if(newBody.trim().length<25)return toast(t("min25"));
  if(newBody.trim()===sub.body)return toast(t("err"));
  if(sub.version>=26)return toast(t("err"));
  const v=sub.version+1,status=sub.status==="published"?"update_queued":"pending";
  try {
    await db.ref(`submissions/${pid}`).update({body:newBody.trim(),version:v,code:sub.day+"-"+String(sub.seq).padStart(2,"0")+letter(v),status,updatedAt:Date.now(),remark:null});
    toast(t("editSaved")+" "+sub.day+"-"+String(sub.seq).padStart(2,"0")+letter(v));
  } catch (e) {
    console.error("Edit failed:", e);
    toast(t("err") + " (" + (e.code || e.message) + ")");
    throw e;
  }
}
async function deletePost(pid,sub){
  if(!(await confirmPolicy()))return;
  if(!confirm(t("delConfirm")))return;
  if(sub.status==="published"){
    await db.ref("takedowns").push({uid:S.user.uid,postId:pid,ts:Date.now(),status:"open"});
    return toast(t("takedownSent"));
  }
  const up={[`submissions/${pid}`]:null,[`uploads/${pid}`]:null,[`userSubmissions/${S.user.uid}/${pid}`]:null,[`unlocks/${S.user.uid}/${pid}`]:null};
  for(const k of JSON.parse(localStorage.getItem("kts_keys")||"[]"))if(k.postId===pid)up[`keyIndex/${await sha256(k.key)}`]=null;
  await db.ref().update(up);route();
}

function route(){
  const page=document.body.dataset.page;
  if(page==="index")routeIndex();
  if(page==="login")initLogin();
  if(page==="contact")initContact();
}
function routeIndex(){
  const hash=(location.hash||"#feed").slice(1);
  ["feed","submit","mine"].forEach(k=>{const el=$("#tab-"+k);if(el)el.style.display=k===hash?"":"none";const b=$("#tb-"+k);if(b)b.classList.toggle("on",k===hash)});
  if(hash==="feed")loadFeed();
  if(hash==="submit")initSubmit();
  if(hash==="mine")loadMine();
}
addEventListener("hashchange",routeIndex);
// 將 Firebase 回傳的 Object 或 Array 統一轉為純圖片 URL 陣列
function normalizeImages(imgs) {
  if (!imgs) return [];
  if (Array.isArray(imgs)) return imgs.filter(u => u && typeof u === 'string');
  return Object.values(imgs).filter(u => u && typeof u === 'string');
}
let feedCursor=null;
async function loadFeed(reset=true){
  const wrap=$("#feedList");if(!wrap)return;
  if(reset){wrap.innerHTML=`<p class="muted">${t("loading")}</p>`;feedCursor=null}
  let q=db.ref("posts").orderByChild("publishedAt").limitToLast(24);
  if(feedCursor)q=db.ref("posts").orderByChild("publishedAt").endBefore(feedCursor).limitToLast(24);
  const snap=await q.get();const rows=Object.entries(snap.val()||{}).sort((a,b)=>b[1].publishedAt-a[1].publishedAt);
  if(reset)wrap.innerHTML="";
  if(!rows.length&&reset){wrap.innerHTML=`<div class="card" style="text-align:center;border-style:dashed"><p class="muted">${t("feedEmpty")}</p></div>`;$("#feedMore").style.display="none";return}
  rows.forEach(([pid,p])=>{feedCursor=p.publishedAt;
    const c=document.createElement("div");c.className="card post";
    c.innerHTML=`<div><span class="chip">${esc(p.code)}</span><span class="chip">${t("cat_"+p.category)}</span><span class="chip">${t("id_"+p.identity)}</span>${p.urgent?`<span class="chip warn"><i class="dot"></i>${t("urgentShort")}</span>`:""}</div>
     <h3 style="margin-top:8px">${esc(p.title==="N/A"?"#ktmcsecrets"+p.code.replace("-","").slice(0,8):p.title)}</h3>
     <div class="body clamp">${esc(p.body)}</div>
     ${(() => { const postImgs = normalizeImages(p.images); return postImgs.length ? `<div class="imgs">${postImgs.slice(0,9).map(u=>`<img loading="lazy" src="${esc(u)}" alt="">`).join("")}</div>` : ""; })()}
     <div class="muted" style="margin-top:8px">${t("published")}: ${new Date(p.publishedAt).toLocaleString()} ${p.permalink?`· <a target="_blank" rel="noopener" href="${esc(p.permalink)}">${t("viewig")}</a>`:""}</div>`;
    c.querySelector(".body").onclick=e=>e.currentTarget.classList.toggle("clamp");
    wrap.appendChild(c)});
  $("#feedMore").style.display=rows.length<24?"none":"";
}
function initSubmit(){
  const form=$("#submitForm");if(!form||form.dataset.ready)return;form.dataset.ready="1";
  if(!S.user){form.innerHTML=`<div class="banner">${t("privacyNote")}</div><a class="btn" href="login.html">${t("login")}</a>`;return}
  let imgs=[];
  $("#fImgs").onchange=async e=>{
    const files=[...e.target.files];
    if(files.length+imgs.length>9){toast("Max 9");e.target.value="";return}
    for(const f of files){try{imgs.push(await compressImage(f))}catch(err){toast(t("err")+" ("+err.message+")")}}
    e.target.value="";drawThumbs();
  };
  function drawThumbs(){const w=$("#thumbs");w.innerHTML="";imgs.forEach((u,i)=>{const d=document.createElement("div");d.className="th";d.innerHTML=`<img src="${u}"><button type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>`;d.querySelector("button").onclick=()=>{imgs.splice(i,1);drawThumbs()};w.appendChild(d)})}
  $("#fBody").oninput=e=>$("#bodyCount").textContent=e.target.value.trim().length+" / 2000";
  form.onsubmit=async e=>{e.preventDefault();
    $("#fSend").disabled=true;
    try{await submitPost({title:$("#fTitle").value,body:$("#fBody").value,category:$("#fCat").value,identity:$("#fId").value,urgent:$("#fUrgent").checked,allowFix:$("#fTypo").checked,images:imgs});form.reset();imgs=[];drawThumbs();$("#bodyCount").textContent="0 / 2000"}
    catch(err){toast(errMsg(err)||t("err"))}
    $("#fSend").disabled=false;
  };
}
async function loadMine(){
  const wrap=$("#mineList");if(!wrap)return;
  if(!S.user){wrap.innerHTML=`<a class="btn" href="login.html">${t("login")}</a>`;return}
  wrap.innerHTML=`<p class="muted">${t("loading")}</p>`;
  const rows=await myPosts();
  if(!rows.length){wrap.innerHTML=`<div class="card" style="text-align:center;border-style:dashed"><p class="muted">${t("mineEmpty")}</p></div>`;return}
  wrap.innerHTML="";
  rows.forEach(([pid,p])=>{
    const c=document.createElement("div");c.className="card";
    const stCls=p.status==="published"?"ok":p.status==="rejected"||p.status==="failed"?"bad":"warn";
    c.innerHTML=`<div><span class="chip">${esc(p.code)}</span><span class="chip ${stCls}">${t("st_"+p.status)}</span><span class="chip">${t("cat_"+p.category)}</span></div>
     <h3 style="margin-top:8px">${esc(p.title)}</h3><div class="body clamp">${esc(p.body)}</div>
     <div class="muted" style="margin-top:6px">${t("submittedAt")}: ${new Date(p.createdAt).toLocaleString()}</div>
     ${p.remark?`<div class="banner bad" style="margin-top:8px"><b>${t("remark")}:</b> ${esc(p.remark)}</div>`:""}
     <div class="row" style="margin-top:10px"><button class="btn ghost" data-a="edit">${t("edit")}</button><button class="btn danger" data-a="del">${p.status==="published"?t("takedown"):t("del")}</button></div>`;
    c.querySelector('[data-a="edit"]').onclick=()=>{
      if(["queued","publishing","update_queued","update_manual"].includes(p.status)){
        dialog(`<h2>${t("locked")}</h2><p class="muted" style="margin:8px 0">${t("st_"+p.status)}</p><p>${t("editLockMsg")}</p><div class="row" style="margin-top:12px"><button class="btn" onclick="document.getElementById('dlg').close()">${t("close")}</button></div>`);
        return;
      }
      const d=dialog(`<h2>${t("edit")} · ${esc(p.code)}</h2><p class="muted" style="margin:8px 0">${t("locked")}</p><label>${t("titleF")}</label><input value="${esc(p.title)}" disabled><label>${t("bodyF")}</label><textarea id="eBody">${esc(p.body)}</textarea><div class="row" style="margin-top:12px"><button class="btn ghost" id="eCancel">${t("cancel")}</button><button class="btn" id="eSave">${t("save")}</button></div>`);
      $("#eCancel").onclick=closeDlg;
      $("#eSave").onclick=async()=>{try{await editPost(pid,p,$("#eBody").value);closeDlg();loadMine()}catch(_){/* handled in editPost */}};
    };
    c.querySelector('[data-a="del"]').onclick=()=>deletePost(pid,p).catch(()=>toast(t("err")));
    wrap.appendChild(c);
  });
}

function initLogin(){
  if($("#loginBox").dataset.ready)return;$("#loginBox").dataset.ready="1";
  
// 設定 8 秒超時，避免 getRedirectResult 永遠 hang 住
const redirectTimeout = new Promise((_, reject) => 
  setTimeout(() => reject(new Error("Redirect result timeout")), 8000)
);

Promise.race([auth.getRedirectResult(), redirectTimeout])
  .then(async r => {
    const mi = JSON.parse(localStorage.getItem("kts_merge") || "null");
    if(r && r.user && mi){
      localStorage.removeItem("kts_merge");
      await db.ref(`mergeRequests/${mi.fromUid}`).remove().catch(()=>{});
    }
  })
  .catch(async e => {
    // 如果是超時，靜默忽略；如果是真正的錯誤，則處理
    if(e.message === "Redirect result timeout") {
      console.log("No redirect result detected within timeout.");
      return;
    }
    
    if(IGNORE_REDIRECT.includes(e && e.code)) return;
    const mi = JSON.parse(localStorage.getItem("kts_merge") || "null");
    if(mi && (e.code==="auth/credential-already-in-use" || e.code==="auth/account-exists-with-different-credential") && e.credential){
      try{ await completeMerge(e.credential, mi.fromUid, mi.token); }
      catch(e2){ toast(errMsg(e2)); }
    } else if(e.code) {
      toast(errMsg(e));
    }
  });

  const grid=$("#provGrid");
  if(grid)PROVIDERS.forEach(([id,label])=>{const b=document.createElement("button");b.type="button";b.textContent=label;b.onclick=()=>signInProvider(id);grid.appendChild(b)});
  const gb=$("#googleBtn");if(gb)gb.onclick=()=>signInProvider("google.com");
  $("#guestBtn").onclick=async()=>{try{await auth.signInAnonymously()}catch(e){toast(errMsg(e))}};

  // ✨ NEW: Username/Email Sign In Logic
  $("#emailSignin").onclick=async()=>{
    const input = $("#lUsername").value.trim();
    const pass = $("#lPass").value;
    if(!input || !pass) return toast(t("errCred"));
    
    let email = input;
    
    // If input doesn't look like an email, treat it as a username
    if(!input.includes("@")){
      try {
        const snap = await db.ref(`usernames/${input.toLowerCase()}`).get();
        if(snap.exists()){
          email = snap.val();
        } else {
          return toast(S.prefs.lang==="zh" ? "找不到此使用者名稱" : "Username not found");
        }
      } catch(e) {
        console.error("Username lookup failed:", e);
        return toast(t("errNetwork"));
      }
    }
    
    try{
      await auth.signInWithEmailAndPassword(email, pass);
    }catch(e){
      toast(errMsg(e));
    }
  };

  // ✨ NEW: Signup with Username mapping
  $("#emailSignup").onclick=async()=>{
    const input = $("#lUsername").value.trim();
    const pass = $("#lPass").value;
    if(!input || !pass) return toast(t("errCred"));
    
    let email = input;
    let username = null;
    
    // If user typed a username instead of email during signup, we need an email field
    // For simplicity, we require EMAIL for signup, but allow setting username after
    if(!input.includes("@")){
      return toast(S.prefs.lang==="zh" ? "註冊時請使用電子郵件，之後可在設定中綁定使用者名稱" : "Please use an email address to sign up. You can set a username later in settings.");
    }
    
    try{
      const r=await auth.createUserWithEmailAndPassword(email, pass);
      await r.user.sendEmailVerification().catch(()=>{});
      toast(S.prefs.lang==="zh" ? "註冊成功！驗證信已寄出" : "Account created! Verification email sent.");
    }catch(e){
      toast(errMsg(e));
    }
  };

  $("#emailReset").onclick=async()=>{
    const input = $("#lUsername").value.trim();
    if(!input) return toast(t("emailLinkNeed"));
    
    let email = input;
    if(!input.includes("@")){
      try {
        const snap = await db.ref(`usernames/${input.toLowerCase()}`).get();
        if(snap.exists()) email = snap.val();
        else return toast(S.prefs.lang==="zh" ? "找不到此使用者名稱" : "Username not found");
      } catch(e) { return toast(t("errNetwork")); }
    }
    
    try{await auth.sendPasswordResetEmail(email);toast(t("resetSent"))}catch(e){toast(errMsg(e))}
  };
}
async function unlockByKey(){
  const raw=$("#keyInput").value.trim().toUpperCase().replace(/\s/g,"");
  if(!raw)return;
  try{
    if(!auth.currentUser)await auth.signInAnonymously();
    const hash=await sha256(raw);
    const ki=(await db.ref(`keyIndex/${hash}`).get()).val();
    if(!ki)return toast(t("keyBad"));
    await db.ref(`unlocks/${auth.currentUser.uid}/${ki.postId}`).set(hash);
    const ks=JSON.parse(localStorage.getItem("kts_keys")||"[]");
    if(!ks.find(k=>k.postId===ki.postId))ks.push({postId:ki.postId,key:raw});
    localStorage.setItem("kts_keys",JSON.stringify(ks));
    location.href="index.html#mine";
  }catch(_){toast(t("keyBad"))}
}

function initContact(){
  $("#cEmail").textContent=CONTACT_EMAIL;$("#cEmail").href="mailto:"+CONTACT_EMAIL;
  $("#igLink").textContent="@"+IG_HANDLE;$("#igLink").href="https://instagram.com/"+IG_HANDLE;
  const form=$("#contactForm");if(form.dataset.ready)return;form.dataset.ready="1";
  form.onsubmit=async e=>{e.preventDefault();
    try{
      if(!auth.currentUser)await auth.signInAnonymously();
      await db.ref("tickets").push({uid:auth.currentUser.uid,type:$("#cType").value,message:$("#cMsg").value.trim(),replyTo:$("#cReply").value.trim()||null,ts:Date.now(),status:"open"});
      form.reset();toast(t("contactOk"));
    }catch(_){toast(t("err"))}
  };
}

// ---- Lightbox (圖片點擊放大功能) ----
function showLightbox(url) {
  let lb = $("#lightbox");
  if (!lb) {
    lb = document.createElement("div");
    lb.id = "lightbox";
    lb.className = "lightbox";
    lb.onclick = () => lb.classList.remove("show"); // 點擊背景關閉
    document.body.appendChild(lb);
  }
  lb.innerHTML = `<img src="${esc(url)}" alt="Preview">`;
  lb.classList.add("show");
}

// 全域點擊監聽 (Event Delegation)：自動攔截所有縮圖的點擊事件
document.addEventListener('click', function(e) {
  // 判斷點擊的是否為 Admin Queue 的縮圖、Kit 的縮圖、或前台 Feed 的圖片
  if (e.target.matches('.thumbs .th img, .post .imgs img, .card.post img')) {
    e.preventDefault();
    e.stopPropagation(); // 避免觸發外層的展開/收合事件
    const src = e.target.src;
    if (src) showLightbox(src);
  }
});

detectDevice();applyTheme();applyI18n();renderHeader();
auth.onAuthStateChanged(afterAuth);
if(document.body.dataset.page==="index")routeIndex();
if(document.body.dataset.page==="contact")initContact();
if(document.body.dataset.page==="login")initLogin();
