self.addEventListener('push', event => {
  let message;
  try { message = event.data.json(); } catch { return; }
  event.waitUntil(self.registration.showNotification(message.title, {
    body: message.body, tag: message.tag, icon: 'https://amada-uniform-stock-test.eagersardine16.chatgpt.site/branding/uniform-192.png'
  }));
});
self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil((async () => {
    const scope = self.registration.scope;
    const windows = await self.clients.matchAll({type:'window',includeUncontrolled:true});
    const open = windows.find(client => client.url.startsWith(scope));
    if (open) await open.focus();
    else await self.clients.openWindow(scope);
  })());
});
