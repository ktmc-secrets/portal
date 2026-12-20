// ---- Firebase 專案 ktmc-secrets ----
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

// FCM Web Push 公開金鑰（Console → Cloud Messaging → Web Push certificates 產生；只放 public key）
const VAPID_KEY = "BJETX6klE9V37btOgRICegxBD17R2aiycAdQ5VN8qBVPThI9qd6Sej1fcw3Pg-LbKVUDr-myaN03rPL-j0MtuXo";

// 公開聯絡電郵（聯絡頁＋私隱政策顯示；請定期監察收件）
const CONTACT_EMAIL = "ktmc.secrets.2026@gmail.com";

// Instagram 帳號用戶名（不含 @；必須係已轉專業帳號、並連結 FB Page／Meta App 嗰個）
const IG_HANDLE = "ktmc.secrets.2026";

// GitHub Pages 上線網址：結尾必须有 / ；以 Settings → Pages 顯示為準
const SITE_URL = "https://ktmc-secrets.github.io/";

const WORKER_UID = "system-worker"; // 唔使改，要同 rules 一致
const POLICY_VERSION = "2026-12-20"; // 改政策時同步改 rules 內兩處 '2026-12-20'
const USE_EMULATOR = false;
// 電郵/密碼＋Email link 開關：false = 只剩 Google＋訪客
const ENABLE_EMAIL_PASSWORD = true;
