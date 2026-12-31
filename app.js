// Webversie (iPhone/iPad): offline bewaren en installatiehint. Zit niet in de Android-app.
(() => {
  const basis = new URL('.', document.currentScript.src);
  if (!('serviceWorker' in navigator)) return;
  navigator.serviceWorker.register(new URL('sw.js', basis), { scope: basis.pathname }).catch(() => {});
  if (location.pathname !== basis.pathname && location.pathname !== basis.pathname + 'index.html') return;
  const alsApp = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
  const apple = /iPad|iPhone|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  let el;
  const strook = (tekst, sluit) => {
    if (!el) { el = document.createElement('div'); el.id = 'strook'; el.setAttribute('role', 'status'); document.body.append(el); }
    el.textContent = tekst;
    if (sluit) { const b = document.createElement('button'); b.textContent = 'Sluiten'; b.onclick = () => { el.remove(); el = null; }; el.append(b); }
  };
  if (apple && !alsApp) return strook('Als app gebruiken? Tik in Safari op Deel en kies Zet op beginscherm.', true);
  (async () => {
    await navigator.serviceWorker.ready;
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
    const { cache, bestanden } = await (await fetch(new URL('bestanden.json', basis))).json();
    const c = await caches.open(cache);
    const er = new Set((await c.keys()).map(r => r.url));
    const lijst = bestanden.map(b => new URL(b, basis).href).filter(u => !er.has(u));
    if (!lijst.length) return;
    const totaal = lijst.length; let klaar = 0, mis = 0;
    strook('Plaatjes bewaren: 0 van ' + totaal);
    await Promise.all(Array.from({ length: 6 }, async () => {
      for (let u; (u = lijst.shift());) {
        try { const r = await fetch(u, { cache: 'no-cache' }); if (!r.ok) throw 0; await c.put(u, r); klaar++; strook('Plaatjes bewaren: ' + klaar + ' van ' + totaal); } catch (e) { mis++; }
      }
    }));
    if (mis) strook(mis + ' plaatjes ontbreken nog. Open de app opnieuw met internet.', true);
    else { strook('Klaar: je kunt nu zonder internet spelen.', true); setTimeout(() => { if (el) { el.remove(); el = null; } }, 8000); }
  })().catch(() => {});
})();
