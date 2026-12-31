// Alles komt uit de bewaarde kopie; een nieuwe versie wordt op de achtergrond opgehaald en geldt bij de volgende start.
const APP = 'daderkaart-2:', SCHIL = APP + 'schil-28414a4af9', FOTOS = 'daderkaart-2:fotos-3da6e05425';
const BESTANDEN = ["./", "app.css", "app.js", "app.webmanifest", "fonts/Bangers-400-normal.woff2", "fonts/Nunito-400-normal.woff2", "fonts/Nunito-600-italic.woff2", "fonts/Nunito-700-normal.woff2", "fonts/Nunito-800-normal.woff2", "icoon-180.png", "icoon-192.png", "icoon-512.png", "index.html", "bestanden.json"];
self.addEventListener('install', e => e.waitUntil(caches.open(SCHIL).then(c => c.addAll(BESTANDEN.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith(APP) && n !== SCHIL && n !== FOTOS).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    for (const n of [SCHIL, FOTOS]) { const r = await (await caches.open(n)).match(e.request, { ignoreSearch: true }); if (r) return r; }
    return fetch(e.request);
  })());
});
