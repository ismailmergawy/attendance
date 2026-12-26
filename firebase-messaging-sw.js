// background notifications for the home-screen page
// 26/12: registered before Firebase, which would take the tap and drop links to the office system (another site)
// a tap opens where the notice belongs: the operations system for the office, this app for the team (11/12)
self.addEventListener('notificationclick', e => { e.stopImmediatePropagation(); e.notification.close(); const d = e.notification.data || {}, L = d.link || ((d.FCM_MSG || {}).data || {}).link || ((d.FCM_MSG || {}).fcmOptions || {}).link || '';
  if (L && !/github\.io\/attendance/.test(L)) { e.waitUntil(clients.openWindow(L)); return; }
  // 26/12: the app is open → bring it up and send it the link (it opens the car / page); closed → open it on the link
  const go = (() => { try { return new URL(L).searchParams.get('go') || ''; } catch (x) { return ''; } })();
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(ws => { const w = ws.find(x => 'focus' in x); if (w) { if (go) w.postMessage({ go: go }); return w.focus(); } return clients.openWindow(L || './'); })); });
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js', 'https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js', 'fb-config.js');
if (self.FB_CFG) { firebase.initializeApp(self.FB_CFG); firebase.messaging(); }
