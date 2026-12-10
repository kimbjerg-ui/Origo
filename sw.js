// Origo · service worker. Gør appen installérbar og lader den åbne uden net.
// Netværket først: man får altid den nyeste version, når der er forbindelse,
// og den sidst hentede version, når der ikke er. 'no-cache' får browseren til at
// spørge serveren hver gang i stedet for at bruge sin egen 10-minutters cache. Kun filer fra Origo selv gemmes,
// aldrig login eller fremgang (Supabase) og aldrig andre sider.
const CACHE = 'origo-v47';
const SKAL = [
  './', 'index.html', 'app.html', 'app.js', 'eksamen.js', 'filer.js', 'i18n.js', 'lang/en.js', 'viewer3d.js', 'config.js',
  'data/skulder.js', 'data/albue.js', 'data/hofte.js', 'data/fod.js', 'data/ryg.js',
  'data/kredslob.js', 'data/fysiologi.js', 'data/patologi.js', 'data/fordoejelse.js', 'data/grundlag.js', 'data/tjek.js', 'data/ren.js', 'data/credits.js', 'data/servier.js', 'ikoner/hi/skeleton.svg', 'ikoner/hi/heart-organ.svg', 'ikoner/hi/lungs.svg', 'ikoner/hi/neurology.svg', 'ikoner/hi/nerve.svg', 'ikoner/hi/stomach.svg', 'ikoner/hi/kidneys.svg', 'ikoner/hi/ear.svg', 'synopsis.js', 'ai.js', 'tutor.js', 'grupper.js',
  'vendor/jszip.min.js', 'vendor/fonts/fonts.css?v=43', 'vendor/fonts/fraunces-latin-400-italic.woff2', 'vendor/fonts/fraunces-latin-500-italic.woff2', 'vendor/fonts/fraunces-latin-500-normal.woff2', 'vendor/fonts/fraunces-latin-600-normal.woff2', 'vendor/fonts/fraunces-latin-ext-400-italic.woff2', 'vendor/fonts/fraunces-latin-ext-500-italic.woff2', 'vendor/fonts/fraunces-latin-ext-500-normal.woff2', 'vendor/fonts/fraunces-latin-ext-600-normal.woff2', 'vendor/fonts/ibm-plex-sans-latin-400-normal.woff2', 'vendor/fonts/ibm-plex-sans-latin-500-normal.woff2', 'vendor/fonts/ibm-plex-sans-latin-600-normal.woff2', 'vendor/fonts/ibm-plex-sans-latin-ext-400-normal.woff2', 'vendor/fonts/ibm-plex-sans-latin-ext-500-normal.woff2', 'vendor/fonts/ibm-plex-sans-latin-ext-600-normal.woff2', 'manifest.webmanifest', 'ikoner/ikon.svg', 'ikoner/ikon-192.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SKAL)).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req, { cache: 'no-cache' }).then(res => {
      if (res.ok) { const kopi = res.clone(); caches.open(CACHE).then(c => c.put(req, kopi)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true })
      .then(hit => hit || (req.mode === 'navigate' ? caches.match('app.html') : Response.error())))
  );
});
