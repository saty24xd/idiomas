/* sw.js — hace que la app funcione sin internet una vez instalada en el iPhone.
   Estrategia: responde al instante desde la caché y, en segundo plano, baja la
   versión nueva para la próxima vez que abras la app.
   Al publicar cambios, sube VERSION. Al añadir un módulo, añádelo a ARCHIVOS. */
var VERSION = 'v2';
var CACHE = 'aleman-' + VERSION;
var ARCHIVOS = [
  './', 'index.html', 'app.css', 'audio.js', 'progreso.js', 'engine.js',
  'data/modul-01.js', 'data/modul-02.js',
  'manifest.webmanifest', 'assets/icon-180.png', 'assets/icon-192.png', 'assets/icon-512.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(ARCHIVOS); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.open(CACHE).then(function (c) {
    return c.match(e.request, { ignoreSearch: true }).then(function (hit) {
      var red = fetch(e.request).then(function (r) {
        if (r && r.ok && new URL(e.request.url).origin === location.origin) c.put(e.request, r.clone());
        return r;
      }).catch(function () { return hit; });
      return hit || red;
    });
  }));
});
