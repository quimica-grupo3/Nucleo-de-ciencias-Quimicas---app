const CACHE = 'quimica-v1';
const ARCHIVOS = [
  './',
  './index.html',
  './manifest.json',
  './css/bootstrap.min.css',
  './css/estilos.css',
  './js/ui.js',
  './js/datos/factores.js',
  './js/logica/conversion.js'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(claves =>
      Promise.all(claves.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});