/* Service worker : garde une copie de l'interface pour qu'elle s'ouvre vite, même avec un réseau faible.
   Les données (Google Sheets) ne sont jamais mises en cache : elles viennent toujours du serveur. */
const CACHE = 'file-attente-v17';
const FICHIERS = [
  './', './index.html', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FICHIERS)));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((cles) => Promise.all(cles.filter((k) => k !== CACHE).map((k) => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  // Seulement les fichiers de l'application (jamais le script Google ni les données)
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  // Réseau d'abord (les mises à jour arrivent tout de suite), copie locale si pas de réseau
  e.respondWith(
    fetch(req)
      .then((res) => {
        const copie = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copie));
        return res;
      })
      .catch(() => caches.match(req).then((r) => r || caches.match('./index.html')))
  );
});
