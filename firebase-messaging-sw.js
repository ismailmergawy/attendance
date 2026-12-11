// background notifications for the home-screen page
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js', 'https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js', 'fb-config.js');
if (self.FB_CFG) { firebase.initializeApp(self.FB_CFG); firebase.messaging(); }
// a tap opens where the notice belongs: the operations system for the office, this app for the team (11/12)
self.addEventListener('notificationclick', e => { e.notification.close(); const d = e.notification.data || {}, L = d.link || ((d.FCM_MSG || {}).data || {}).link || ((d.FCM_MSG || {}).fcmOptions || {}).link || '';
  if (L && !/github\.io\/attendance/.test(L)) { e.waitUntil(clients.openWindow(L)); return; }
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(ws => { const w = ws.find(x => 'focus' in x); return w ? w.focus() : clients.openWindow(L || './'); })); });
