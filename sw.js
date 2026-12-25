// Şəbəkə əvvəl, 3 saniyəyə cavab yoxdursa yaddaşdan. Beləcə həm yeni versiya dərhal gəlir, həm internetsiz işləyir.
const C = 'yol30-v5';
const FILES = ['./', 'index.html', 'style.css', 'app.js', 'art.js', 'signs.js', 'content.js', 'tr.js', 'gizli.js', 'forum.js', 'engine.js', 'i18n.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'icon-mask.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('yol30-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const net = fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); } return r; });
  const slow = new Promise(res => setTimeout(async () => res(await caches.match(e.request, { ignoreSearch: true })), 3000));
  e.respondWith(Promise.race([net, slow.then(r => r || net)]).catch(async () => (await caches.match(e.request, { ignoreSearch: true })) || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error())));
});
