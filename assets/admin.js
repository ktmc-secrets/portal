/* KTMC Secrets — shared core. Firebase compat SDK (namespaced, per docs "Web version 8" tabs).
   No emojis; symbols only. Inter 400/700 only. */
firebase.initializeApp(FIREBASE_CONFIG);
const auth = firebase.auth(), db = firebase.database();
auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL);
auth.useDeviceLanguage(); // docs: apply browser language to auth emails/SMS until user picks
if (typeof USE_EMULATOR !== "undefined" && USE_EMULATOR) {
  auth.useEmulator("http://127.0.0.1:9099");
  db.useEmulator("127.0.0.1", 9000);
}

/* ---------------- i18n ---------------- */
const I18N = {
en:{
 tag:"maryknoller's forum · not affiliated with school",
 home:"⌂ Home", feed:"◈ Feed", submit:"✎ Submit", mine:"▤ My Submissions", contact:"✉ Contact", terms:"§ Terms", privacy:"§ Privacy", settings:"⚙︎ Settings", admin:"▦ Admin", logout:"⎋ Sign out", login:"▸ Sign in",
 paused:"The platform is paused", pausedWhy:"Reason",
 enableNotif:"Enable notifications to learn when your submission is approved or rejected.", enable:"Enable",
 feedEmpty:"No published posts yet.", more:"▾ Load more", viewig:"View on Instagram ↗", published:"Published",
 identity:"Identity", category:"Category", urgent:"Urgent (priority review)", titleF:"Title (shown on the Instagram title card)", titlePh:"Type a title, or N/A to show the hashtag number instead",
 bodyF:"Context (25–2000 characters)", bodyPh:"Write at least 25 characters…", typofix:"Allow the team to fix typos",
 imagesF:"Images (optional)", imgHint:"Up to 9 images · JPEG/PNG/WebP · max 8 MB each · auto-compressed. The title card takes the 10th carousel slot. Images and title cannot be changed after submitting (Instagram limitation).",
 privacyNote:"Your account is used ONLY for editing/deleting and notifications. Your name, email and photo are never published. Please use a PERSONAL account — never your school account.",
 send:"▸ Submit", min25:"Please write at least 25 characters.", dailyFull:"Today's submission slots (99) are full. Please try tomorrow.",
 okTitle:"Submission received", okBody:"Your code is", okWait:"New submissions are checked daily and posted within 3 days.",
 keyTitle:"Your edit key — save it now", keyWarn:"As a guest you cannot edit or delete from 'My Submissions' on another device. This key is the ONLY way to manage this post elsewhere. We store only its hash and cannot recover it. Tip: sign in with a personal account to avoid keys.",
 copy:"Copy", copied:"Copied", close:"Close", cancel:"Cancel", confirm:"Confirm",
 mineEmpty:"Nothing here yet. Submit something, or unlock a guest post with its key on the sign-in page.",
 edit:"✎ Edit context", del:"✕ Delete", locked:"Title and images are locked (Instagram cannot edit them after posting). Only the context can be edited; each edit raises the version letter.",
 submittedAt:"Submitted", remark:"Admin remark", save:"Save and re-submit",
 delConfirm:"Delete this submission permanently?", takedown:"Request takedown", takedownSent:"Takedown request sent. The team will process it.",
 editSaved:"Edit saved. New version:", st_pending:"Pending review", st_queued:"Approved · queued", st_publishing:"Publishing…", st_published:"Published", st_rejected:"Rejected", st_update_queued:"Edit queued", st_update_manual:"Edit awaiting manual apply", st_error:"Processing error", st_failed:"Failed",
 settingsT:"⚙︎ Settings", lang:"Language", theme:"Theme", auto:"Auto (by local time)", light:"Light", dark:"Dark",
 themeHint:"Auto: light 07:00–19:00, dark otherwise, based on your device clock.",
 notifSet:"Browser notifications", device:"Detected device", account:"Account", anon:"Guest (anonymous)", upgrade:"Upgrade guest to a real account (keeps your submissions):",
 keys:"Guest keys stored on this device", nokeys:"None", deleteAcc:"Delete my account", deleteAccWarn:"This deletes your sign-in. Published posts stay online; pending ones become unmanageable. Continue?",
 loginT:"Sign in to KTMC Secrets", loginWarn:"Use your PERSONAL account. NEVER use your school account — the platform is not affiliated with the school and school administrators may access school accounts.",
 guest:"▸ Continue as guest (anonymous)", guestHint:"Guests can submit, but need a generated key to edit/delete later.",
 email:"Email", pass:"Password", signin:"Sign in", signup:"Create account", reset:"Forgot password?", resetSent:"Reset email sent.",
 emailLink:"Email link (passwordless)", emailLinkSent:"Sign-in link sent. Open it on this device; the email is also verified.", emailLinkNeed:"Enter your email first.",
 verifyBanner:"Your email is not verified yet.", resend:"Resend verification", verifySent:"Verification email sent.",
 mergeNote:"This provider already has an account. Signing in and merging your guest submissions…", mergeDone:"Guest submissions merged.",
 phone:"Phone number (+852…)", phoneHint:"Free plan: only 10 SMS per day — please prefer other methods. Standard SMS rates may apply.", sendCode:"Send code", code:"SMS code", verify:"Verify", wait:"Wait",
 oidc:"Custom provider (OIDC)", keyBoxT:"Have an edit key?", keyBoxH:"Paste the key you received as a guest to edit or delete that post from this device.", keyBtn:"▸ Unlock post", keyBad:"Key not found. Check for typos.",
 deviceUsed:"This device already registered an account. One account per device — please sign in with the existing account instead.",
 banned:"This account or device is banned from the portal.",
 errGeneric:"Sign-in failed. Check your details and try again.", errEmail:"That email address looks invalid.", errDisabled:"This account has been disabled.", errCred:"Email or password is incorrect.", errEmailUsed:"An account already exists with this email. Sign in instead.", errWeak:"Password too weak (min 6 characters).", errMany:"Too many attempts. Please wait a while and try again.", errPopup:"The sign-in window was closed. Try again.", errExists:"This email is registered with a different sign-in method. Use that method, or upgrade from guest to merge.", errRecent:"For security, please sign out, sign in again, then retry.", errNotEnabled:"This sign-in method is not enabled yet.", errNetwork:"Network error. Check your connection.", errCode:"Verification code invalid or expired.",
 contactT:"✉ Contact us", contactIntro:"Questions about the platform, advice, complaints, privacy requests — everything is handled online.",
 type:"Type", advice:"Advice", complaint:"Complaint", takedownReq:"Post removal request", dataReq:"Personal data access / correction", other:"Other",
 msg:"Message", replyEmail:"Reply-to email (optional)", sendMsg:"▸ Send", contactOk:"Received. We reply by email or in-app notification.",
 takedownHint:"To remove a post about yourself: DM @ktmcsecrets on Instagram with your class, class number, the reason, and a photo of the BACK of your student ID. The ID image is used only for verification and deleted afterwards. Post authors can delete their own posts directly here.",
 notifT:"✦ Notifications", notifEmpty:"No notifications.", markall:"Mark all read",
 tourT:"Welcome to KTMC Secrets",
 tour1:"This is a student-run forum, not affiliated with the school. Sign in with a personal account (never your school account), or continue as a guest.",
 tour2:"To post: open '✎ Submit', choose identity and category, write a title and at least 25 characters, optionally add up to 9 images, then submit. You will get a code like 261220-01A. Guests also get a secret edit key — save it.",
 tour3:"To read: the '◈ Feed' tab shows published posts. '▤ My Submissions' lets you edit the context (version A→B→C…) or delete while pending. Title and images are locked because Instagram cannot edit them after posting.",
 tour4:"Theme: it switches automatically by your local time (light 07:00–19:00). To override: ☰ menu → ︎ Settings → Theme.",
 tour5:"Language: ☰ menu → ⚙︎ Settings → Language (English / 繁體中文). Auth emails and SMS follow this choice too.",
 tour6:"Notifications: the ✦ button at the top-right shows approval/rejection notices. Enable browser push so you know even when the tab is closed.",
 next:"▸ Next", skip:"Skip", done:"✓ Done",
 devMobile:"Mobile", devTablet:"Tablet", devDesktop:"Desktop", portrait:"Portrait", landscape:"Landscape",
 cat_school:"School", cat_feelings:"Feelings", cat_family:"Family", cat_searching:"Searching", cat_self:"Self", cat_report:"Report", cat_friends:"Friends", cat_others:"Others",
 id_student:"Student", id_alumni:"Alumni", id_staff:"Faculty / Staff", id_guest:"Guest",
 nApproved:"Submission approved", nRejected:"Submission rejected", nPublished:"Your post is live", nRemoved:"Your post was removed", nEdit:"Edit received",
 loading:"Loading…", err:"Something went wrong. Please try again.",
 policyT:"§ Terms & Privacy Policy", policyAgain:"Please confirm the policies again before this action.",
 policySeen:"I have read and understand the above", policyAccept:"✓ Accept and continue", policyDecline:"✕ Decline",
 policyDeclined:"You declined the policies. You have been signed out.", policyFull:"Read the full documents:",
 policyH_terms:"Terms of Use & Disclaimer", policyH_rules:"Submission Rules", policyH_pics:"Personal Information Collection Statement", policyH_privacy:"Privacy Policy (summary)",
 policyTerms:[
  "The platform has the final right to decide whether to post a submission; anything mentioning illegal topics/information will not be posted.",
  "The platform may edit submissions (typo fixes; sensitive words replaced with *).",
  "Not affiliated with the school or other KTMC social-media accounts; owned and created by KTMC students, not by KTMC.",
  "The platform bears no responsibility for any controversy arising from a post once published.",
  "The Instagram DM inbox only answers questions about the platform.",
  "All submissions represent neither the school nor the platform.",
  "Once published, original image payloads and unnecessary identity links are removed from the review records (see retention).",
  "New submissions are checked daily and posted within 3 days; urgent ones are reviewed first.",
  "If duplicates are found (same text or same content in the admin team's view), only one is published.",
  "One account per device; abusers will have their account and device banned.",
  "Use a PERSONAL account, never your school account. Accounts are only for editing/deleting and notifications and are never published.",
  "Only the context can be edited (version A→B→C…); title and images are locked because Instagram cannot edit them after posting. Edits to published posts are re-reviewed."],
 policyRules:[
  "No excessive pornography, violence, personal attacks or discriminatory text.",
  "Sensitive words and profane language are replaced with *.",
  "Images must not contain inappropriate language/imagery or obvious trolling.",
  "Write at least 25 characters (max 2000). Type N/A if there is no specific title.",
  "Up to 9 images, max 8 MB each (JPEG/PNG/WebP, auto-compressed); the title card takes the 10th carousel slot.",
  "Code format YYMMDD-01A; the submission date and time are recorded.",
  "Censoring covers profanity, slurs/discrimination, full names and abbreviations, sensitive and political topics."],
 policyPics:[
  "Your data is used to follow up submissions, manage your account (edit/delete/notifications only), handle enquiries/complaints/removal requests, and for the purposes stated on screen. Providing data is voluntary; guests may post anonymously.",
  "Unless permitted or required by law, we will not disclose your data in a way that identifies you. Your account name, email and photo are never published.",
  "Retention: rejected submissions 30 days; management records of published posts 90 days; notifications 30 days; verification ID photos 7 days. Guest keys are stored only as SHA-256 hashes and cannot be recovered.",
  "Under the Personal Data (Privacy) Ordinance you may access or correct your data via the Contact page or email; electronic copies are free and we reply within 40 days. We are online-only: no paper forms or postal address."],
 policyPrivacy:[
  "Held: account records, submission records, device-feature hash and ban records, notifications, contact messages, removal-verification data.",
  "Purposes: review/publish, author edit/delete, notifications, anti-abuse, handling requests.",
  "Processors: Google Firebase, GitHub, Meta/Instagram. Data may be stored outside Hong Kong. No ad trackers; TLS in transit; least-privilege database rules.",
  "Safeguards: admin access control, hashed keys, automatic expiry purges, storage monitoring that pauses the platform near the free limit.",
  "Privacy enquiries: Contact page or the email shown there."]
},
zh:{
 tag:"maryknoller 的交流平台 · 與學校無關",
 home:"⌂ 主頁", feed:"◈ 帖文", submit:"✎ 投稿", mine:"▤ 我的投稿", contact:"✉ 聯絡我們", terms:"§ 使用條款", privacy:"§ 私隱政策", settings:"⚙︎ 設定", admin:"▦ 管理", logout:"⎋ 登出", login:"▸ 登入",
 paused:"平台已暫停", pausedWhy:"原因",
 enableNotif:"開啟通知，以得知你的投稿獲批准或被拒絕。", enable:"開啟",
 feedEmpty:"暫時未有已發佈帖文。", more:"▾ 載入更多", viewig:"在 Instagram 查看 ↗", published:"已發佈",
 identity:"身份", category:"投稿類別", urgent:"需要優先處理", titleF:"標題（顯示於 Instagram 標題圖）", titlePh:"輸入標題；如沒有特定標題請打 N/A，將改用標記編號",
 bodyF:"描述（25–2000 字）", bodyPh:"請至少寫 25 字……", typofix:"允許團隊修正錯別字",
 imagesF:"加入圖片（可選）", imgHint:"最多 9 張 · JPEG/PNG/WebP · 每張上限 8MB · 自動壓縮。標題圖會佔用第 10 個輪播位置。提交後標題及圖片不能更改（Instagram 限制）。",
 privacyNote:"你的帳戶只用作編輯／刪除及接收通知。姓名、電郵及相片絕不會公開。請使用個人帳戶 — 切勿使用學校帳戶。",
 send:"▸ 提交", min25:"請至少寫 25 字。", dailyFull:"今日投稿名額（99）已滿，請明天再試。",
 okTitle:"已收到投稿", okBody:"你的編號為", okWait:"新投稿每日檢查，並會於 3 天內發佈。",
 keyTitle:"你的編輯密鑰 — 請立即保存", keyWarn:"訪客在其他裝置上無法透過「我的投稿」編輯或刪除。此密鑰是在其他裝置管理此投稿的唯一方法。我們只儲存其雜湊值，無法替你找回。建議：以個人帳戶登入即可免用密鑰。",
 copy:"複製", copied:"已複製", close:"關閉", cancel:"取消", confirm:"確認",
 mineEmpty:"暫時沒有紀錄。去投稿，或在登入頁以密鑰解鎖訪客投稿。",
 edit:"✎ 編輯描述", del:"✕ 刪除", locked:"標題及圖片已鎖定（Instagram 發佈後無法更改）。只有描述可以編輯；每次編輯版本字母會自動遞增。",
 submittedAt:"提交時間", remark:"管理員備註", save:"儲存並重新提交",
 delConfirm:"永久刪除此投稿？", takedown:"要求移除帖文", takedownSent:"已送出移除要求，團隊將盡快處理。",
 editSaved:"已儲存編輯。新版本：", st_pending:"審核中", st_queued:"已批准 · 排隊發佈", st_publishing:"發佈中…", st_published:"已發佈", st_rejected:"已拒絕", st_update_queued:"編輯排隊中", st_update_manual:"編輯待人工套用", st_error:"處理錯誤", st_failed:"失敗",
 settingsT:"⚙︎ 設定", lang:"語言", theme:"主題", auto:"自動（按本地時間）", light:"淺色", dark:"深色",
 themeHint:"自動：07:00–19:00 淺色，其餘時間深色，按你裝置的時鐘。",
 notifSet:"瀏覽器通知", device:"偵測到的裝置", account:"帳戶", anon:"訪客（匿名）", upgrade:"將訪客升級為正式帳戶（保留你的投稿）：",
 keys:"此裝置儲存的訪客密鑰", nokeys:"沒有", deleteAcc:"刪除我的帳戶", deleteAccWarn:"這會刪除你的登入。已發佈帖文會保留；審核中的投稿將無法再管理。確定？",
 loginT:"登入 KTMC Secrets", loginWarn:"請使用個人帳戶。切勿使用學校帳戶 — 本平台與學校無關，學校管理員可能存取學校帳戶。",
 guest:"▸ 以訪客身份繼續（匿名）", guestHint:"訪客可以投稿，但日後需以系統產生的密鑰編輯／刪除。",
 email:"電郵", pass:"密碼", signin:"登入", signup:"建立帳戶", reset:"忘記密碼？", resetSent:"已寄出重設電郵。",
 emailLink:"電郵連結登入（免密碼）", emailLinkSent:"已寄出登入連結，請在此裝置開啟；電郵同時完成驗證。", emailLinkNeed:"請先輸入電郵。",
 verifyBanner:"你的電郵尚未驗證。", resend:"重新發送驗證", verifySent:"已寄出驗證電郵。",
 mergeNote:"此供應商已有帳戶。正在登入並合併你的訪客投稿…", mergeDone:"訪客投稿已合併。",
 phone:"電話號碼（+852…）", phoneHint:"免費計劃每日只有 10 個短訊額度 — 請優先使用其他方式。短訊或按標準收費。", sendCode:"發送驗證碼", code:"短訊驗證碼", verify:"驗證", wait:"請稍候",
 oidc:"原生／自訂供應商（OIDC）", keyBoxT:"持有編輯密鑰？", keyBoxH:"貼上你以訪客身份投稿時取得的密鑰，即可在此裝置編輯或刪除該投稿。", keyBtn:"▸ 解鎖投稿", keyBad:"找不到密鑰，請檢查輸入。",
 deviceUsed:"此裝置已註冊帳戶。每部裝置只限一個帳戶 — 請改用現有帳戶登入。",
 banned:"此帳戶或裝置已被禁止使用本平台。",
 errGeneric:"登入失敗，請檢查資料後再試。", errEmail:"電郵格式不正確。", errDisabled:"此帳戶已被停用。", errCred:"電郵或密碼不正確。", errEmailUsed:"此電郵已有帳戶，請直接登入。", errWeak:"密碼太弱（至少 6 位）。", errMany:"嘗試次數過多，請稍後再試。", errPopup:"登入視窗被關閉，請再試。", errExists:"此電郵已用其他登入方式註冊。請用該方式登入，或由訪客升級以合併。", errRecent:"為安全起見，請登出後重新登入，再試一次。", errNotEnabled:"此登入方式尚未啟用。", errNetwork:"網絡錯誤，請檢查連線。", errCode:"驗證碼無效或已過期。",
 contactT:"✉ 聯絡我們", contactIntro:"平台查詢、建議、投訴、私隱要求 — 全部於網上處理。",
 type:"類型", advice:"建議", complaint:"投訴", takedownReq:"要求移除帖文", dataReq:"查閱／改正個人資料", other:"其他",
 msg:"訊息", replyEmail:"回覆電郵（可選）", sendMsg:"▸ 送出", contactOk:"已收到。我們會以電郵或站內通知回覆。",
 takedownHint:"如要求移除涉及你的帖文：請在 Instagram 私訊 @ktmcsecrets，提供班別、學號、原因，並附上學生證背面相片。證件相片只作核實用途，核實後即刪除。投稿者本人可直接在本站刪除自己的帖文。",
 notifT:"✦ 通知", notifEmpty:"沒有通知。", markall:"全部標為已讀",
 tourT:"歡迎使用 KTMC Secrets",
 tour1:"本平台由學生營運，與學校無關。請以個人帳戶登入（切勿使用學校帳戶），或以訪客身份繼續。",
 tour2:"投稿：開啟「✎ 投稿」，選擇身份及類別，填寫標題及至少 25 字描述，可附加最多 9 張圖片，然後提交。你會取得如 261220-01A 的編號。訪客另會取得一條編輯密鑰 — 請保存。",
 tour3:"瀏覽：「◈ 帖文」顯示已發佈帖文。「▤ 我的投稿」讓你在審核期間編輯描述（版本 A→B→C…）或刪除。標題及圖片已鎖定，因為 Instagram 發佈後無法更改。",
 tour4:"主題：按你本地時間自動切換（07:00–19:00 淺色）。手動更改：☰ 選單 → ⚙︎ 設定 → 主題。",
 tour5:"語言：☰ 選單 → ⚙︎ 設定 → 語言（English／繁體中文）。驗證電郵及短訊亦會跟隨此選擇。",
 tour6:"通知：右上角 ✦ 按鈕顯示批准／拒絕通知。開啟瀏覽器推送，即使關閉頁面也能收到。",
 next:"▸ 下一步", skip:"略過", done:"✓ 完成",
 devMobile:"手機", devTablet:"平板", devDesktop:"桌面", portrait:"直向", landscape:"橫向",
 cat_school:"校園", cat_feelings:"感情", cat_family:"家庭", cat_searching:"尋人", cat_self:"自我", cat_report:"投訴", cat_friends:"朋友", cat_others:"其他",
 id_student:"學生", id_alumni:"校友", id_staff:"教職人員", id_guest:"訪客",
 nApproved:"投稿已獲批准", nRejected:"投稿被拒絕", nPublished:"你的帖文已發佈", nRemoved:"你的帖文已移除", nEdit:"已收到編輯",
 loading:"載入中…", err:"發生錯誤，請再試。",
 policyT:"§ 使用條款及私隱政策", policyAgain:"進行此操作前，請再次確認條款。",
 policySeen:"我已閱讀並明白上述內容", policyAccept:"✓ 接受並繼續", policyDecline:"✕ 不接受",
 policyDeclined:"你已拒絕條款，並已被登出。", policyFull:"閱讀完整文件：",
 policyH_terms:"使用條款及免責聲明", policyH_rules:"投稿規則", policyH_pics:"收集個人資料聲明", policyH_privacy:"私隱政策（摘要）",
 policyTerms:[
  "本平台對是否發佈投稿擁有最終決定權；涉及違法內容或資訊的投稿一律不予發佈。",
  "本平台有權修改投稿（修正錯別字；以「*」代替敏感字眼）。",
  "本平台與學校及其他 KTMC 社交媒體帳戶無關；由 KTMC 學生創立及營運，並非由學校擁有。",
  "帖文一經發佈，本平台不會就其引起的爭議承擔任何責任。",
  "Instagram 私訊收件箱只回覆與本平台有關的問題。",
  "所有投稿內容不代表學校或本平台立場。",
  "投稿一經發佈，圖片原始檔及不必要的識別連結會從審核紀錄中移除（見保留時間）。",
  "新投稿每日檢查，於 3 天內發佈；優先處理者先審。",
  "如發現重複投稿（相同文字或團隊認為內容相同），只發佈其中一則。",
  "每部裝置只限一個帳戶；濫用者會被封禁帳戶及裝置。",
  "請使用個人帳戶，切勿使用學校帳戶。帳戶只作編輯／刪除及通知用途，絕不會公開。",
  "只有描述可以編輯（版本 A→B→C…）；標題及圖片因 Instagram 發佈後無法更改而鎖定。已發佈帖文的編輯須重新審核。"],
 policyRules:[
  "投稿不能含有過度色情、暴力、人身攻擊和歧視成分的文字。",
  "敏感字眼和不雅語言會以「*」代替。",
  "圖片不能含有不雅用語、圖像或明顯惡搞成份。",
  "請至少寫 25 字（上限 2000 字）；如沒有特定標題請打 N/A。",
  "圖片最多 9 張，每張上限 8MB（JPEG/PNG/WebP，自動壓縮）；標題圖佔第 10 個輪播位置。",
  "編號格式 YYMMDD-01A；提交日期及時間會被記錄。",
  "文字刪改範圍：不雅語言、侮辱及歧視字眼、全名及姓名縮寫、敏感及政治議題。"],
 policyPics:[
  "你的資料用來跟進投稿、管理帳戶（僅作編輯／刪除及通知）、處理查詢／投訴／移除要求，及／或熒幕上所述用途。提供資料全屬自願；訪客可匿名投稿。",
  "除非法例容許或規定，我們不會以足以辨識你身分的方式披露資料。帳戶姓名、電郵及相片絕不會公開。",
  "保留時間：被拒投稿 30 天；已發佈帖文管理紀錄 90 天；通知 30 天；核實證件相片 7 天。訪客密鑰只以 SHA-256 雜湊儲存，無法還原。",
  "根據《個人資料（私隱）條例》，你可透過「聯絡我們」頁或電郵查閱／改正資料；電子副本免費，40 天內回覆。本組織純屬網上運作，不設紙本表格或郵寄地址。"],
 policyPrivacy:[
  "持有：帳戶紀錄、投稿紀錄、裝置特徵雜湊及封禁紀錄、通知、聯絡訊息、移除核實資料。",
  "用途：審核／發佈、投稿者編輯／刪除、通知、防濫用、處理要求。",
  "處理者：Google Firebase、GitHub、Meta／Instagram。資料可能儲存於香港境外。無廣告追蹤；傳輸以 TLS 加密；資料庫採最小權限規則。",
  "保障：管理員權限管制、密鑰雜湊、自動清除過期資料、接近免費儲存上限時自動暫停平台。",
  "私隱查詢：「聯絡我們」頁或該頁所示電郵。"]
}};
const CATS={school:"#ktmcsecretsSchool",feelings:"#ktmcsecretsFeelings",family:"#ktmcsecretsFamily",searching:"#ktmcsecretsSearching",self:"#ktmcsecretsSelf",report:"#ktmcsecretsReport",friends:"#ktmcsecretsFriends",others:"#ktmcsecretsOthers"};
const ERR={"auth/invalid-email":"errEmail","auth/user-disabled":"errDisabled","auth/user-not-found":"errCred","auth/wrong-password":"errCred","auth/invalid-credential":"errCred","auth/invalid-login-credentials":"errCred","auth/missing-password":"errCred","auth/missing-email":"errEmail","auth/email-already-in-use":"errEmailUsed","auth/weak-password":"errWeak","auth/too-many-requests":"errMany","auth/popup-closed-by-user":"errPopup","auth/cancelled-popup-request":"errPopup","auth/account-exists-with-different-credential":"errExists","auth/credential-already-in-use":"errExists","auth/requires-recent-login":"errRecent","auth/operation-not-allowed":"errNotEnabled","auth/network-request-failed":"errNetwork","auth/invalid-verification-code":"errCode","auth/invalid-verification-id":"errCode","auth/code-expired":"errCode"};
const errMsg=e=>t(ERR[e&&e.code]||"errGeneric");

/* ---------------- state / helpers ---------------- */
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
  if(S.prefs.lang)auth.languageCode=S.prefs.lang==="zh"?"zh-TW":"en"; // docs: localizes emails + SMS + reCAPTCHA
  document.querySelectorAll("[data-i18n]").forEach(e=>e.textContent=t(e.dataset.i18n));
  document.querySelectorAll("[data-i18n-ph]").forEach(e=>e.placeholder=t(e.dataset.i18nPh));
  document.querySelectorAll("[data-lang]").forEach(e=>e.style.display=(e.dataset.lang===(S.prefs.lang||"en"))?"":"none");
  renderHeader();
}

/* ---------------- header / drawer / notifications / footer ---------------- */
function renderHeader(){
  let h=$("#top");
  if(!h){h=document.createElement("header");h.id="top";h.className="top";document.body.prepend(h)}
  const unread=Object.values(S.notifs).filter(n=>!n.read).length;
  h.innerHTML=`<button class="iconbtn sym" id="menuBtn" aria-label="Menu">☰</button>
   <div class="brand"><b>KTMC SECRETS</b><small>${esc(t("tag"))}</small></div>
   <button class="iconbtn sym" id="bellBtn" aria-label="Notifications">✦${unread?`<span class="badge">${unread}</span>`:""}</button>`;
  $("#menuBtn").onclick=openDrawer;$("#bellBtn").onclick=openNotifs;
  let f=$("#foot");
  if(!f){f=document.createElement("footer");f.id="foot";document.body.appendChild(f)}
  f.innerHTML=`©2026 KTMC Secret - All rights reserved<br><span class="muted" style="color:#b9c7e2"><a href="terms.html" style="color:#dbe4f5">${t("terms")}</a> · <a href="privacy.html" style="color:#dbe4f5">${t("privacy")}</a> · <a href="contact.html" style="color:#dbe4f5">${t("contact")}</a></span>`;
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
  const item=(href,ic,key)=>`<a href="${href}" class="${act(href)}"><span class="ic">${ic}</span><span>${t(key)}</span></a>`;
  const btn=(id,ic,key)=>`<button class="link" id="${id}"><span class="ic">${ic}</span><span>${t(key)}</span></button>`;
  d.innerHTML=`<h2>☰ KTMC Secrets</h2>
   <div>
     ${item("index.html#feed","⌂","home")}
     ${item("index.html#feed","◈","feed")}
     ${item("index.html#submit","✎","submit")}
     ${item("index.html#mine","▤","mine")}
   </div>
   <div class="dsep"></div>
   <div>
     ${item("contact.html","✉","contact")}
     ${item("terms.html","§","terms")}
     ${item("privacy.html","§","privacy")}
   </div>
   <div class="grow"></div>
   <div class="dsep"></div>
   <div>
     ${S.isAdmin?item("admin.html","▦","admin"):""}
     ${btn("dSettings","⚙︎","settings")}
     ${u?btn("dLogout","⎋","logout"):item("login.html","▸","login")}
   </div>`;
  $("#dSettings").onclick=()=>{closeDrawer();openSettings()};
  if(u)$("#dLogout").onclick=async()=>{await auth.signOut();location.href="login.html"};
  d.classList.add("open");sc.classList.add("show");
}
const closeDrawer=()=>{$("#drawer")?.classList.remove("open");$("#scrim")?.classList.remove("show")};

function openNotifs(){
  let p=$("#notifPanel");
  if(!p){p=document.createElement("div");p.id="notifPanel";p.className="notifpanel card";document.body.appendChild(p)}
  const list=Object.entries(S.notifs).sort((a,b)=>b[1].ts-a[1].ts);
  p.innerHTML=`<h3>${t("notifT")}</h3>
    ${("Notification"in window)&&Notification.permission==="default"?`<div class="banner" style="margin-top:8px">${t("enableNotif")} <button class="btn ghost" id="npEnable">${t("enable")}</button></div>`:""}
    ${list.length?list.map(([id,n])=>`<div class="card" style="padding:10px;${n.read?"opacity:.65":""}"><b>${esc(n.title)}</b><div class="muted">${new Date(n.ts).toLocaleString()}</div><div style="font-size:.88rem">${esc(n.body)}</div></div>`).join(""):`<p class="muted">${t("notifEmpty")}</p>`}
    <div class="row" style="margin-top:8px"><button class="btn ghost" id="npRead">${t("markall")}</button><button class="btn" id="npClose">${t("close")}</button></div>`;
  p.classList.add("open");
  $("#npClose").onclick=()=>p.classList.remove("open");
  $("#npEnable")&&($("#npEnable").onclick=enablePush);
  $("#npRead").onclick=async()=>{const up={};Object.entries(S.notifs).forEach(([id,n])=>{if(!n.read)up[`notifications/${S.user.uid}/${id}/read`]=true});if(Object.keys(up).length)await db.ref().update(up);p.classList.remove("open")};
}

/* ---------------- dialogs ---------------- */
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

/* ---------------- policy acceptance ---------------- */
const POLICY_SECTIONS=[["policyH_terms","policyTerms"],["policyH_rules","policyRules"],["policyH_pics","policyPics"],["policyH_privacy","policyPrivacy"]];
function showPolicy(opts){
  const d=dialog(`<h2>${t("policyT")}</h2>
   ${opts.reconfirm?`<p class="muted" style="margin-top:6px">${t("policyAgain")}</p>`:""}
   <div style="max-height:44dvh;overflow:auto;border:1px solid var(--line);border-radius:8px;padding:12px;margin:10px 0;font-size:.88rem">
     ${POLICY_SECTIONS.map(([h,k])=>`<h3 style="margin:10px 0 6px">${t(h)}</h3><ul style="padding-left:18px">${t(k).map(x=>`<li style="margin-bottom:5px">${esc(x)}</li>`).join("")}</ul>`).join("")}
   </div>
   <p class="muted">${t("policyFull")} <a href="terms.html" target="_blank" rel="noopener">${t("terms")} ↗</a> · <a href="privacy.html" target="_blank" rel="noopener">${t("privacy")} ↗</a></p>
   <label style="display:flex;gap:8px;align-items:center;margin-top:10px"><input type="checkbox" id="polSeen" style="width:auto"><span>${t("policySeen")}</span></label>
   <div class="row" style="margin-top:12px"><button class="btn ghost" id="polNo">${t("policyDecline")}</button><button class="btn" id="polYes" disabled>${t("policyAccept")}</button></div>`);
  d.oncancel=e=>{e.preventDefault();closeDlg();opts.onDecline&&opts.onDecline()};
  $("#polSeen").onchange=e=>{$("#polYes").disabled=!e.target.checked};
  $("#polYes").onclick=async()=>{try{await db.ref(`users/${S.user.uid}/policyAccept`).set({v:POLICY_VERSION,ts:Date.now(),seen:true})}catch(_){}closeDlg();opts.onAccept&&opts.onAccept()};
  $("#polNo").onclick=()=>{closeDlg();opts.onDecline&&opts.onDecline()};
}
function confirmPolicy(){return new Promise(res=>showPolicy({reconfirm:true,onAccept:()=>res(true),onDecline:()=>res(false)}))}

/* ---------------- settings dialog ---------------- */
function openSettings(){
  const u=S.user,dv=S.device;
  const keys=JSON.parse(localStorage.getItem("kts_keys")||"[]");
  const d=dialog(`<h2>${t("settingsT")}</h2>
   <label>${t("lang")}</label><select id="setLang"><option value="en">English</option><option value="zh">繁體中文</option></select>
   <label>${t("theme")}</label><select id="setTheme"><option value="auto">${t("auto")}</option><option value="light">${t("light")}</option><option value="dark">${t("dark")}</option></select>
   <p class="muted">${t("themeHint")}</p>
   <label>${t("notifSet")}</label><button class="btn ghost" id="setNotif">${t("enable")}</button>
   <label>${t("device")}</label><p class="muted">${t("dev"+dv.type[0].toUpperCase()+dv.type.slice(1))} · ${dv.w}×${dv.h} · ${t(dv.orient)}</p>
   <label>${t("account")}</label>
   <p class="muted">${u?(u.isAnonymous?t("anon"):(esc(u.email||u.displayName||u.providerData[0]?.providerId||u.uid))):"—"}</p>
   ${u?.isAnonymous?`<p class="muted" style="margin-top:6px">${t("upgrade")}</p><div class="providers" id="upg"></div>`:""}
   <label>${t("keys")}</label>${keys.length?keys.map(k=>`<div class="key" style="font-size:.8rem;margin-bottom:6px">${esc(k.postId)} · ${esc(k.key)}</div>`).join(""):`<p class="muted">${t("nokeys")}</p>`}
   <div class="row" style="margin-top:14px">${u?`<button class="btn danger" id="setDel">${t("deleteAcc")}</button>`:""}<button class="btn" id="setClose">${t("close")}</button></div>`);
  $("#setLang").value=S.prefs.lang||"en";$("#setTheme").value=S.prefs.theme||"auto";
  $("#setLang").onchange=e=>{S.prefs.lang=e.target.value;savePrefs();applyI18n();closeDlg();route()};
  $("#setTheme").onchange=e=>{S.prefs.theme=e.target.value;savePrefs();applyTheme()};
  $("#setNotif").onclick=enablePush;
  $("#setClose").onclick=closeDlg;
  if(u?.isAnonymous){const g=$("#upg");PROVIDERS.slice(0,6).forEach(([id,label])=>{const b=document.createElement("button");b.textContent=label;b.onclick=()=>upgradeAnon(id);g.appendChild(b)})}
  if(u)$("#setDel").onclick=deleteAccount;
}

/* ---------------- auth: providers, device, errors, reauth ---------------- */
const PROVIDERS=[["google.com","Google"],["facebook.com","Facebook"],["apple.com","Apple"],["github.com","GitHub"],["microsoft.com","Microsoft"],["twitter.com","Twitter"],["yahoo.com","Yahoo"]];
const providerFor=id=>{const p=id==="google.com"?new firebase.auth.GoogleAuthProvider():new firebase.auth.OAuthProvider(id);if(id==="google.com")p.setCustomParameters({prompt:"select_account"});return p};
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
  const p=providerFor(id);
  try{
    if(isMobile()){await auth.signInWithRedirect(p);return} // docs: redirect preferred on mobile
    await auth.signInWithPopup(p);location.href="index.html";
  }catch(e){
    if(["auth/popup-blocked","auth/operation-not-supported-in-this-environment","auth/cancelled-popup-request"].includes(e.code)){await auth.signInWithRedirect(p)}
    else toast(errMsg(e));
  }
}
/* docs account-linking merge pattern, executed by worker because rules forbid client uid rewrites */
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
    await anon.linkWithPopup(p);toast("✓");closeDlg();afterAuth(auth.currentUser);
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
  }else if(pid==="phone"){
    throw{code:"auth/requires-recent-login"}; // SMS re-auth: sign in again instead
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

/* ---------------- auth state ---------------- */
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
  if("Notification"in window&&Notification.permission==="default"){const b=document.createElement("div");b.className="banner";b.innerHTML=`${t("enableNotif")} <button class="btn ghost" id="bnEnable">${t("enable")}</button>`;$("main").prepend(b);$("#bnEnable").onclick=async()=>{await enablePush();b.remove()}}
  if(user.email&&!user.emailVerified&&user.providerData[0]?.providerId==="password"){
    const b=document.createElement("div");b.className="banner";b.innerHTML=`${t("verifyBanner")} <button class="btn ghost" id="bnVerify">${t("resend")}</button>`;$("main").prepend(b);
    $("#bnVerify").onclick=async()=>{try{await user.sendEmailVerification();toast(t("verifySent"))}catch(e){toast(errMsg(e))}};
  }
  route();
}
function pickLanguageThen(next){
  const d=dialog(`<h2>Language / 語言</h2><div class="row" style="margin-top:12px"><button class="btn" id="lEn">English</button><button class="btn ghost" id="lZh">繁體中文</button></div>`);
  const pick=l=>{S.prefs.lang=l;savePrefs();localStorage.setItem("kts_lang_"+S.user.uid,"1");applyI18n();closeDlg();next&&next()};
  $("#lEn").onclick=()=>pick("en");$("#lZh").onclick=()=>pick("zh");
}
function tour(uid){
  const steps=["tour1","tour2","tour3","tour4","tour5","tour6"];let i=0;
  const show=()=>{const d=dialog(`<h2>${t("tourT")}</h2><p class="muted" style="margin:6px 0">${i+1} / ${steps.length}</p><p style="margin:10px 0">${t(steps[i])}</p><div class="row"><button class="btn ghost" id="tSkip">${t("skip")}</button><button class="btn" id="tNext">${i===steps.length-1?t("done"):t("next")}</button></div>`);
    $("#tSkip").onclick=()=>{localStorage.setItem("kts_tour_"+uid,"1");closeDlg()};
    $("#tNext").onclick=()=>{if(i===steps.length-1){localStorage.setItem("kts_tour_"+uid,"1");closeDlg()}else{i++;show()}}};
  show();
}
async function enablePush(){
  try{
    if(!("Notification"in window)||!S.user)return toast(t("err"));
    const perm=await Notification.requestPermission();if(perm!=="granted")return;
    const reg=await navigator.serviceWorker.register("firebase-messaging-sw.js");
    const token=await firebase.messaging().getToken({vapidKey:VAPID_KEY,serviceWorkerRegistration:reg});
    if(token){const id=(await sha256(token)).slice(0,20);await db.ref(`fcmTokens/${S.user.uid}/${id}`).set({token,ts:Date.now(),ua:navigator.userAgent.slice(0,120)});toast("✓")}
    firebase.messaging().onMessage(p=>{toast((p.notification?.title||"")+" "+(p.notification?.body||""))});
  }catch(e){toast(t("err"))}
}

/* ---------------- system status / settings ---------------- */
db.ref("system/status").on("value",s=>{S.status=s.val()||{};renderPause()});
db.ref("settings").on("value",s=>{S.settings=s.val()||{}});
function renderPause(){
  $("#pauseBanner")?.remove();
  if(S.status.paused){const b=document.createElement("div");b.id="pauseBanner";b.className="banner bad";b.innerHTML=`<b>⚠︎ ${t("paused")}</b> — ${t("pausedWhy")}: ${esc(S.status.reason||"")}`;$("main")?.prepend(b)}
}

/* ---------------- images ---------------- */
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

/* ---------------- submissions ---------------- */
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
  const up={[`submissions/${pid}`]:sub,[`userSubmissions/${u.uid}/${pid}`]:true};
  f.images.forEach((dataUrl,i)=>up[`uploads/${pid}/${i}`]=dataUrl);
  let key=null,hash=null;
  if(u.isAnonymous){
    const raw=crypto.getRandomValues(new Uint8Array(10));
    const A="ABCDEFGHJKMNPQRSTVWXYZ23456789";
    key=[...raw].map(b=>A[b%32]).join("").replace(/(.{4})/g,"$1-").replace(/-$/,"");
    hash=await sha256(key);
    up[`keyIndex/${hash}`]={uid:u.uid,postId:pid,createdAt:now};
  }
  await db.ref().update(up);
  if(key){
    const ks=JSON.parse(localStorage.getItem("kts_keys")||"[]");ks.push({postId:pid,key});localStorage.setItem("kts_keys",JSON.stringify(ks));
    const d=dialog(`<h2>${t("okTitle")} ✓</h2><p style="margin:8px 0">${t("okBody")} <b>${pid}A</b></p><h3 style="margin-top:12px">${t("keyTitle")}</h3><div class="key" style="margin:10px 0">${key}</div><p class="muted">${t("keyWarn")}</p><div class="row" style="margin-top:12px"><button class="btn ghost" id="kCopy">${t("copy")}</button><button class="btn" id="kClose">${t("close")}</button></div>`);
    $("#kCopy").onclick=()=>{navigator.clipboard.writeText(key);toast(t("copied"))};
    $("#kClose").onclick=closeDlg;
  }else{
    dialog(`<h2>${t("okTitle")} ✓</h2><p style="margin:8px 0">${t("okBody")} <b>${pid}A</b></p><p class="muted">${t("okWait")}</p><div class="row" style="margin-top:12px"><button class="btn" onclick="document.getElementById('dlg').close()">${t("close")}</button></div>`);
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
  await db.ref(`submissions/${pid}`).update({body:newBody.trim(),version:v,code:sub.day+"-"+String(sub.seq).padStart(2,"0")+letter(v),status,updatedAt:Date.now(),remark:null});
  toast(t("editSaved")+" "+sub.day+"-"+String(sub.seq).padStart(2,"0")+letter(v));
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

/* ---------------- pages ---------------- */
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

let feedCursor=null;
async function loadFeed(reset=true){
  const wrap=$("#feedList");if(!wrap)return;
  if(reset){wrap.innerHTML=`<p class="muted">${t("loading")}</p>`;feedCursor=null}
  let q=db.ref("posts").orderByChild("publishedAt").limitToLast(24);
  if(feedCursor)q=db.ref("posts").orderByChild("publishedAt").endBefore(feedCursor).limitToLast(24);
  const snap=await q.get();const rows=Object.entries(snap.val()||{}).sort((a,b)=>b[1].publishedAt-a[1].publishedAt);
  if(reset)wrap.innerHTML="";
  if(!rows.length&&reset){wrap.innerHTML=`<p class="muted">${t("feedEmpty")}</p>`;$("#feedMore").style.display="none";return}
  rows.forEach(([pid,p])=>{feedCursor=p.publishedAt;
    const c=document.createElement("div");c.className="card post";
    c.innerHTML=`<div><span class="chip">${esc(p.code)}</span><span class="chip">${t("cat_"+p.category)}</span><span class="chip">${t("id_"+p.identity)}</span>${p.urgent?`<span class="chip warn">⚑</span>`:""}</div>
     <h3 style="margin-top:8px">${esc(p.title==="N/A"?"#ktmcsecrets"+p.code.replace("-","").slice(0,8):p.title)}</h3>
     <div class="body clamp">${esc(p.body)}</div>
     ${p.images?.length?`<div class="imgs">${p.images.slice(0,9).map(u=>`<img loading="lazy" src="${esc(u)}" alt="">`).join("")}</div>`:""}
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
  function drawThumbs(){const w=$("#thumbs");w.innerHTML="";imgs.forEach((u,i)=>{const d=document.createElement("div");d.className="th";d.innerHTML=`<img src="${u}"><button type="button">✕</button>`;d.querySelector("button").onclick=()=>{imgs.splice(i,1);drawThumbs()};w.appendChild(d)})}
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
  if(!rows.length){wrap.innerHTML=`<p class="muted">${t("mineEmpty")}</p>`;return}
  wrap.innerHTML="";
  rows.forEach(([pid,p])=>{
    const c=document.createElement("div");c.className="card";
    const stCls=p.status==="published"?"ok":p.status==="rejected"||p.status==="failed"?"bad":"warn";
    c.innerHTML=`<div><span class="chip">${esc(p.code)}</span><span class="chip ${stCls}">${t("st_"+p.status)}</span><span class="chip">${t("cat_"+p.category)}</span></div>
     <h3 style="margin-top:8px">${esc(p.title)}</h3><div class="body clamp">${esc(p.body)}</div>
     <div class="muted" style="margin-top:6px">${t("submittedAt")}: ${new Date(p.createdAt).toLocaleString()}</div>
     ${p.remark?`<div class="banner" style="margin-top:8px"><b>${t("remark")}:</b> ${esc(p.remark)}</div>`:""}
     <div class="row" style="margin-top:10px"><button class="btn ghost" data-a="edit">${t("edit")}</button><button class="btn danger" data-a="del">${p.status==="published"?t("takedown"):t("del")}</button></div>`;
    c.querySelector('[data-a="edit"]').onclick=()=>{
      if(["queued","publishing","update_queued","update_manual"].includes(p.status))return toast(t("st_"+p.status));
      const d=dialog(`<h2>${t("edit")} · ${esc(p.code)}</h2><p class="muted" style="margin:8px 0">${t("locked")}</p><label>${t("titleF")}</label><input value="${esc(p.title)}" disabled><label>${t("bodyF")}</label><textarea id="eBody">${esc(p.body)}</textarea><div class="row" style="margin-top:12px"><button class="btn ghost" id="eCancel">${t("cancel")}</button><button class="btn" id="eSave">${t("save")}</button></div>`);
      $("#eCancel").onclick=closeDlg;
      $("#eSave").onclick=async()=>{try{await editPost(pid,p,$("#eBody").value);closeDlg();loadMine()}catch(_){toast(t("err"))}};
    };
    c.querySelector('[data-a="del"]').onclick=()=>deletePost(pid,p).catch(()=>toast(t("err")));
    wrap.appendChild(c);
  });
}

/* ---------------- login page ---------------- */
let recaptcha=null,confirmResult=null,phoneLock=0;
function phoneCooldown(sec){
  phoneLock=Date.now()+sec*1000;
  const b=$("#phoneSend");if(!b)return;
  const tick=()=>{const left=Math.ceil((phoneLock-Date.now())/1000);
    if(left<=0){b.disabled=false;b.textContent=t("sendCode");clearInterval(iv)}
    else{b.disabled=true;b.textContent=t("wait")+" "+left}};
  const iv=setInterval(tick,1000);tick();
}
function initLogin(){
  if($("#loginBox").dataset.ready)return;$("#loginBox").dataset.ready="1";
  /* redirect results (sign-in redirect + link redirect merge) */
  auth.getRedirectResult().then(async r=>{
    const mi=JSON.parse(localStorage.getItem("kts_merge")||"null");
    if(r&&r.user&&mi){localStorage.removeItem("kts_merge");await db.ref(`mergeRequests/${mi.fromUid}`).remove().catch(()=>{})}
  }).catch(async e=>{
    const mi=JSON.parse(localStorage.getItem("kts_merge")||"null");
    if(mi&&(e.code==="auth/credential-already-in-use"||e.code==="auth/account-exists-with-different-credential")&&e.credential){
      try{await completeMerge(e.credential,mi.fromUid,mi.token)}catch(e2){toast(errMsg(e2))}
    }else if(e.code)toast(errMsg(e));
  });
  /* email-link landing (docs: never trust email from URL; ask if not stored) */
  if(auth.isSignInWithEmailLink(window.location.href)){
    (async()=>{
      let email=localStorage.getItem("kts_link_email");
      if(!email)email=await promptDialog(t("email"),"email");
      if(!email)return;
      try{
        await auth.signInWithEmailLink(email,window.location.href);
        localStorage.removeItem("kts_link_email");
        history.replaceState(null,"",location.pathname);
      }catch(e){toast(errMsg(e))}
    })();
  }
  const grid=$("#provGrid");
  PROVIDERS.forEach(([id,label])=>{const b=document.createElement("button");b.type="button";b.textContent=label;b.onclick=()=>signInProvider(id);grid.appendChild(b)});
  if(S.settings.oidc?.providerId){const b=document.createElement("button");b.type="button";b.textContent=t("oidc");b.onclick=()=>signInProvider(S.settings.oidc.providerId);grid.appendChild(b)}
  $("#guestBtn").onclick=async()=>{try{await auth.signInAnonymously()}catch(e){toast(errMsg(e))}};
  $("#emailSignin").onclick=async()=>{try{await auth.signInWithEmailAndPassword($("#lEmail").value,$("#lPass").value)}catch(e){toast(errMsg(e))}};
  $("#emailSignup").onclick=async()=>{
    try{const r=await auth.createUserWithEmailAndPassword($("#lEmail").value,$("#lPass").value);await r.user.sendEmailVerification().catch(()=>{})}
    catch(e){toast(errMsg(e))}
  };
  $("#emailReset").onclick=async()=>{try{await auth.sendPasswordResetEmail($("#lEmail").value);toast(t("resetSent"))}catch(e){toast(errMsg(e))}};
  $("#emailLink").onclick=async()=>{
    const email=$("#lEmail").value.trim();
    if(!email)return toast(t("emailLinkNeed"));
    try{
      await auth.sendSignInLinkToEmail(email,{url:SITE_URL+"login.html",handleCodeInApp:true});
      localStorage.setItem("kts_link_email",email);toast(t("emailLinkSent"));
    }catch(e){toast(errMsg(e))}
  };
  $("#phoneSend").onclick=async()=>{
    if(Date.now()<phoneLock)return;
    try{
      recaptcha=recaptcha||new firebase.auth.RecaptchaVerifier("recaptcha",{size:"invisible"},auth);
      confirmResult=await auth.signInWithPhoneNumber($("#lPhone").value,recaptcha);
      $("#phoneCodeRow").style.display="";phoneCooldown(60);
    }catch(e){
      toast(errMsg(e));
      if(e.code==="auth/too-many-requests")phoneCooldown(60);
      try{const id=await recaptcha.render();grecaptcha.reset(id)}catch(_){}
    }
  };
  $("#phoneVerify").onclick=async()=>{try{await confirmResult.confirm($("#lCode").value)}catch(e){toast(errMsg(e))}};
  $("#keyBtn").onclick=unlockByKey;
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

/* ---------------- contact page ---------------- */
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

/* ---------------- boot ---------------- */
detectDevice();applyTheme();applyI18n();renderHeader();
auth.onAuthStateChanged(afterAuth);
if(document.body.dataset.page==="index")routeIndex();
if(document.body.dataset.page==="contact")initContact();
if(document.body.dataset.page==="login")initLogin();
