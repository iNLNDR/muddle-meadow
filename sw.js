/* Lets the game open without internet after the first visit.
   It always tries the newest files first, and uses the saved copy only when offline. */
const CACHE = 'muddle-meadow-10';
const FILES = ['./', 'sprites.js', 'art.js', 'rig.js', 'pics.js', 'heroes.js', 'questions.js', 'questions2.js', 'music.js', 'sfx.js', 'map.js', 'goods.js', 'combos.js', 'views.js', 'game.js', 'shop_ui.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('muddle-meadow-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok || r.type === 'opaque') { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {}); } return r; })
    .catch(async () => (await caches.match(e.request, { ignoreSearch: true })) || (e.request.mode === 'navigate' && await caches.match('./')) || Response.error()));
});
