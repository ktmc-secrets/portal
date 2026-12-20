importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js");
importScripts("firebase-config.js");
firebase.initializeApp(FIREBASE_CONFIG);
firebase.messaging().onBackgroundMessage(p=>{
  const n=p.notification||{};
  self.registration.showNotification(n.title||"KTMC Secrets",{body:n.body||"",icon:"assets/icon.svg",badge:"assets/icon.svg",data:{link:(p.fcmOptions&&p.fcmOptions.link)||SITE_URL}});
});
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(clients.openWindow(e.notification.data.link))});
