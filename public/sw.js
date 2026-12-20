// Service worker: salva l'app sul dispositivo per usarla anche senza internet.
// La versione vive in un solo punto (version.js): quando cambia, la cache
// cambia nome e tutti gli asset vengono riscaricati alla nuova installazione.
importScripts('./version.js');
const CACHE = 'calcolatore-v' + (typeof APP_VERSION !== 'undefined' ? APP_VERSION : '2');
// App shell: tutto ciò che serve al primo avvio e ai lazy-load (graph.js e
// static-analysis.js sono pre-cached, così le schede funzionano anche offline).
const SHELL = [
  'index.html', 'styles.css', 'version.js', 'app.js', 'pro.js',
  'lib/pure.js', 'lib/static-core.js',
  'graph.js', 'static-analysis.js', 'data.js',
  'manifest.webmanifest',
  'apple-touch-icon-v221.png', 'favicon.ico',
  'icons/icon-192.png', 'icons/icon-512.png',
  'icons/icon-maskable-512.png', 'icons/favicon-64.png',
];

// Alcuni hosting reindirizzano /index.html verso /. Una risposta "rediretta" salvata nella cache
// non può essere usata per aprire una pagina: il browser mostra «impossibile aprire la pagina».
// Per questo ogni risposta viene ricopiata senza il flag di redirect prima di salvarla.
function clean(res) {
  if (!res || !res.redirected) return Promise.resolve(res);
  return res.blob().then(b => new Response(b, { status: res.status, statusText: res.statusText, headers: res.headers }));
}

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await Promise.all(SHELL.map(async u => {
      try {
        const r = await clean(await fetch(new Request(u, { cache: 'reload' })));
        if (r && r.ok) await c.put(u, r);
      } catch (err) {}
    }));
    if (!(await c.match('index.html', { ignoreSearch: true }))) throw new Error('index.html non salvato');
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // I tassi di cambio arrivano sempre da internet: mai dalla cache.
  if (url.hostname === 'open.er-api.com') return;

  // App shell solo all'indirizzo iniziale; icone e manifest devono conservare il loro contenuto e MIME type.
  const appPath = new URL(self.registration.scope).pathname;
  const isAppStart = url.pathname === appPath || url.pathname === appPath + 'index.html';
  if (req.mode === 'navigate' && isAppStart) {
    const refresh = fetch(new Request('index.html', { cache: 'reload' })).then(clean).then(r => {
      if (r && r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put('index.html', copy)); }
      return r;
    });
    e.waitUntil(refresh.catch(() => {}));
    e.respondWith(caches.match('index.html', { ignoreSearch: true }).then(hit => hit || refresh).catch(() => refresh).then(r => r || new Response('Offline', { status: 503, headers: { 'Content-Type': 'text/plain' } })));
    return;
  }

  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(hit => {
      if (hit) return hit;
      return fetch(req).then(res => {
        if (res && (res.ok || res.type === 'opaque')) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
        return res;
      }).catch(() => new Response('Offline', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }));
    })
  );
});
