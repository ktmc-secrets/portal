// ---- Fill in from Firebase console → Project settings → Your apps (Web) ----
const FIREBASE_CONFIG = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  databaseURL: "https://YOUR_PROJECT-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "YOUR_PROJECT",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
const VAPID_KEY      = "YOUR_FCM_WEB_PUSH_VAPID_KEY"; // Console → Cloud Messaging → Web Push certificates
const CONTACT_EMAIL  = "ktmcsecrets.contact@gmail.com"; // REPLACE with your real inbox (used on Contact + legal pages)
const IG_HANDLE      = "ktmcsecrets";                   // your Instagram username
const SITE_URL       = "https://YOUR_USER.github.io/ktmc-secrets/";
const WORKER_UID     = "system-worker";                 // must match database.rules.json
