// Service Worker: hält die App auf dem Gerät vor, damit sie auch ohne Internet läuft.
// Der Fortschritt liegt nicht hier, sondern im localStorage (js/store.js).
// Bei jeder neuen Version CACHE hochzählen (gleiche Nummer wie APP_VERSION) und neue Dateien
// in FILES eintragen. Dann holt das Gerät die neue Version still im Hintergrund.
const CACHE = 'holzwurm-v0.5.0';
const FILES = [
  './', './index.html', './manifest.webmanifest', './css/app.css',
  './js/app.js', './js/art.js', './js/data.js', './js/speak.js', './js/store.js', './js/timer.js', './js/wake.js',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png',
];

// Immer frisch vom Server holen (cache: 'reload'): GitHub Pages erlaubt 10 Minuten Zwischenspeicher,
// sonst könnten alte Dateien im neuen Speicher landen.
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

// Nur eigene alte Stände löschen: Andere Apps unter derselben Internetadresse teilen sich diesen Speicher.
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('holzwurm-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Aus dem Speicher, sonst aus dem Netz. Die Dateien werden bewusst nicht einzeln aufgefrischt:
// So passen sie immer zusammen, und ein Update kommt nur als Ganzes.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    if (hit) return hit;
    try {
      return await fetch(e.request);
    } catch (err) {
      if (e.request.mode === 'navigate') return c.match('./index.html');
      throw err;
    }
  }));
});
