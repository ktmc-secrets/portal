// ---- 已用你提供嘅 Firebase 資料填好 ----
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyBP0qMLeIsxL4bxreEfkWTPCLUj01yAIis",
  authDomain: "ktmc-secrets.firebaseapp.com",
  databaseURL: "https://ktmc-secrets-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "ktmc-secrets",
  storageBucket: "ktmc-secrets.firebasestorage.app", // 保留但唔會用到（Spark 無 Cloud Storage）
  messagingSenderId: "876722624806",
  appId: "1:876722624806:web:943e48214e53e1a3b249e7"
  // measurementId 故意唔放：唔載入 Analytics，配合私隱政策「無追蹤」聲明
};
const VAPID_KEY     = "【要你填】FCM Web Push 憑證公开金鑰";
const CONTACT_EMAIL = "【要你填】真實收件電郵";
const IG_HANDLE     = "【要你填】Instagram 帳號名稱（不含 @）";
const SITE_URL      = "【要你填】https://<你的GitHub帳號>.github.io/<repo名稱>/ （結尾必须有 /）";
const WORKER_UID    = "system-worker"; // 唔使改，要同 rules 一致
const POLICY_VERSION = "2026-12-20";   // 改政策時同步改 rules 內兩處 '2026-12-20'
const USE_EMULATOR = false;
// 電郵/密碼＋Email link 開關：false = 只剩 Google＋訪客（零外部申請）
const ENABLE_EMAIL_PASSWORD = true;
