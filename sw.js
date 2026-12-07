// Bump this version whenever the HTML, CSS, JavaScript or icons change.
const CACHE = 'family-menu-v12-pages';
const FILES = [
  './', 'index.html', 'manifest.webmanifest', 'privacy.html', 'about.html', 'contact.html', 'icon-preview.html',
  'assets/icons.js', 'assets/nutrition.js','assets/swaps.js', 'assets/icon-style.css', 'favicon.ico',
  'icons/app-icon.svg', 'icons/favicon.svg', 'icons/maskable.svg',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-192.png',
  'icons/maskable-512.png', 'icons/apple-touch-icon.png',
  'icons/favicon-16.png', 'icons/favicon-32.png',
  'icons/notification-badge.png', 'icons/notification-badge.svg'
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith('family-menu-') && key !== CACHE).map(key => caches.delete(key))
  )).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  // The icon system is fully local. Optional Google Fonts use their normal
  // browser caching; system fonts remain available without a connection.
  if (url.origin !== self.location.origin) return;
  if (event.request.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const response = await fetch(event.request);
        if (response.ok) {
          await cache.put(event.request, response.clone());
          const home = new URL('./', self.registration.scope).pathname;
          const index = new URL('index.html', self.registration.scope).pathname;
          // Never overwrite the meal planner with the privacy / preview page.
          if (url.pathname === home || url.pathname === index) {
            await cache.put(new URL('index.html', self.registration.scope), response.clone());
            await cache.put(new URL('./', self.registration.scope), response.clone());
          }
        }
        return response;
      } catch (_) {
        return (await cache.match(event.request, {ignoreSearch: true})) ||
          (await cache.match(new URL('index.html', self.registration.scope))) ||
          new Response('Open Family Menu once while online to make it available offline.', {
            status: 503, headers: {'Content-Type': 'text/plain; charset=utf-8'}
          });
      }
    })());
    return;
  }
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(event.request);
    if (cached) return cached;
    const response = await fetch(event.request);
    if (response.ok) await cache.put(event.request, response.clone());
    return response;
  })());
});
self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(self.clients.matchAll({type: 'window', includeUncontrolled: true}).then(windows => {
    const ownWindow = windows.find(client => client.url.startsWith(self.registration.scope));
    return ownWindow ? ownWindow.focus() : self.clients.openWindow('./');
  }));
});
