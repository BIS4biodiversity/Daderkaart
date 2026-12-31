// Alles komt uit de bewaarde kopie; een nieuwe versie wordt op de achtergrond opgehaald en geldt bij de volgende start.
const APP = 'klungelgilde:', SCHIL = APP + 'schil-1219dbf3c8', FOTOS = 'klungelgilde:fotos-7b7a6d490d';
const BESTANDEN = ["./", "app.css", "app.js", "app.webmanifest", "fonts/AlegreyaSans-Bold.woff2", "fonts/AlegreyaSans-BoldItalic.woff2", "fonts/AlegreyaSans-ExtraBold.woff2", "fonts/AlegreyaSans-Regular.woff2", "fonts/NewRocker-Regular.woff2", "icoon-180.png", "icoon-192.png", "icoon-512.png", "index.html", "bestanden.json"];
self.addEventListener('install', e => e.waitUntil(caches.open(SCHIL).then(c => c.addAll(BESTANDEN.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith(APP) && n !== SCHIL && n !== FOTOS).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    for (const n of [SCHIL, FOTOS]) { const r = await (await caches.open(n)).match(e.request, { ignoreSearch: true }); if (r) return r; }
    return fetch(e.request);
  })());
});
