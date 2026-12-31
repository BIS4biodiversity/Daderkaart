// Alles komt uit de bewaarde kopie; een nieuwe versie wordt op de achtergrond opgehaald en geldt bij de volgende start.
const APP = 'daderkaart:', SCHIL = APP + 'schil-a9e9122ea0', FOTOS = 'daderkaart:fotos-ed6944ca03';
const BESTANDEN = ["./", "aapman/index.html", "app.css", "app.js", "app.webmanifest", "bleekmoor/index.html", "draak/index.html", "fonts/Bangers-400-normal.ttf", "fonts/ComicNeue-700-italic.ttf", "fonts/Nunito-400-normal.ttf", "fonts/Nunito-700-normal.ttf", "fonts/Nunito-800-normal.ttf", "fonts/fonts.css", "goedkwaad/index.html", "graaf/index.html", "houtenklaas/index.html", "icoon-180.png", "icoon-192.png", "icoon-512.png", "index.html", "kerstgeest/index.html", "monster/index.html", "nooitland/index.html", "peperkoekenbos/index.html", "piraten/index.html", "ruimte/index.html", "smaragd/index.html", "speurder/index.html", "westen/index.html", "wonderland/index.html", "bestanden.json"];
self.addEventListener('install', e => e.waitUntil(caches.open(SCHIL).then(c => c.addAll(BESTANDEN.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith(APP) && n !== SCHIL && n !== FOTOS).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    for (const n of [SCHIL, FOTOS]) { const r = await (await caches.open(n)).match(e.request, { ignoreSearch: true }); if (r) return r; }
    return fetch(e.request);
  })());
});
