/* sw.js — hace que la app funcione sin internet una vez instalada en el iPhone.
   Estrategia: responde al instante desde la caché y, en segundo plano, baja la
   versión nueva para la próxima vez que abras la app.
   Al publicar cambios, sube VERSION. Al añadir un módulo o archivo, añádelo a ARCHIVOS. */
var VERSION = 'v19';
var CACHE = 'soltura-' + VERSION;
var ARCHIVOS = [
  './', 'index.html', 'app.css', 'idiomas.js', 'audio.js', 'progreso.js', 'iconos.js', 'engine.js', 'practica.js', 'visual.js', 'pronunciacion.js',
  'data/de/grabaciones.js', 'data/de/00-hoy.js', 'data/de/modul-01.js', 'data/de/modul-02.js', 'data/de/modul-03.js', 'data/de/modul-04.js',
  'data/en/00-accent.js', 'data/en/01-phrasal.js', 'data/en/04-natural.js', 'data/en/05-speaking.js',
  'manifest.webmanifest', 'assets/icon-180.png', 'assets/icon-192.png', 'assets/icon-512.png', 'assets/icon-maskable-512.png'
];

/* Los mp3 de las grabaciones (lista en data/de/grabaciones.js) también se guardan para offline. */
try {
  importScripts('data/de/grabaciones.js');
  Object.keys(GRABADAS).forEach(function (l) { Object.keys(GRABADAS[l]).forEach(function (t) { if (ARCHIVOS.indexOf(GRABADAS[l][t]) < 0) ARCHIVOS.push(GRABADAS[l][t]); }); });
} catch (e) {}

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
