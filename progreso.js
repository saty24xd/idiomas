/* progreso.js — Base 2: una sola puerta para registrar respuestas.
   Progreso.registrar(id, acerto[, etiqueta])  → única vía
   Progreso.fallados(modulo[, n])               → los que más falla
   Progreso.resumen(modulo)                     → vistos / dominados / flojos
   'modulo' puede ser la clave ('modul-02') o el prefijo de ids ('m2').
   Persiste en localStorage; si el navegador lo bloquea (file://, modo privado)
   sigue funcionando en memoria, solo que sin recordar entre sesiones. */
var Progreso = (function () {
  'use strict';
  var KEY = 'aleman.progreso.v1';
  var datos = { v: 1, items: {} };
  var persistente = false;

  try {
    var raw = localStorage.getItem(KEY);
    if (raw) { var d = JSON.parse(raw); if (d && d.items) datos = d; }
    localStorage.setItem(KEY + '.t', '1'); localStorage.removeItem(KEY + '.t');
    persistente = true;
  } catch (e) { persistente = false; }

  function guardar() {
    if (!persistente) return;
    try { localStorage.setItem(KEY, JSON.stringify(datos)); } catch (e) { persistente = false; }
  }

  /* etiqueta opcional {de, es}: para poder mostrar el ítem en "tus fallos". */
  function registrar(id, acerto, etiqueta) {
    if (!id) return;
    var it = datos.items[id] || (datos.items[id] = { a: 0, f: 0, r: 0 });
    if (acerto) { it.a++; it.r++; } else { it.f++; it.r = 0; }
    it.u = Date.now();
    if (etiqueta) it.e = etiqueta;
    guardar();
  }

  function estado(id) {
    var it = datos.items[id];
    if (!it) return 'nuevo';
    if (it.r >= 3 || (it.f === 0 && it.a >= 2)) return 'dominado';
    if (it.f > 0 && it.r < 2) return 'flojo';
    return 'proceso';
  }

  function prefijo(m) {
    if (!m) return '';
    if (typeof MODULOS !== 'undefined' && MODULOS[m] && MODULOS[m].prefijo) return MODULOS[m].prefijo;
    return m;
  }
  function entradas(m) {
    var p = prefijo(m) ? prefijo(m) + '.' : '';
    return Object.keys(datos.items)
      .filter(function (id) { return !p || id.indexOf(p) === 0; })
      .map(function (id) { return [id, datos.items[id]]; });
  }

  function fallados(m, n) {
    return entradas(m)
      .filter(function (x) { return estado(x[0]) === 'flojo'; })
      .sort(function (x, y) {
        var rx = x[1].f / (x[1].a + x[1].f), ry = y[1].f / (y[1].a + y[1].f);
        return (ry - rx) || (y[1].f - x[1].f);
      })
      .slice(0, n || 20)
      .map(function (x) { return { id: x[0], aciertos: x[1].a, fallos: x[1].f, racha: x[1].r, etiqueta: x[1].e || null }; });
  }

  function resumen(m) {
    var r = { vistos: 0, dominados: 0, flojos: 0, proceso: 0 };
    entradas(m).forEach(function (x) {
      r.vistos++;
      var s = estado(x[0]);
      if (s === 'dominado') r.dominados++; else if (s === 'flojo') r.flojos++; else r.proceso++;
    });
    return r;
  }

  function exportar() { return JSON.stringify(datos); }

  /* Mezcla: por cada id se queda con la versión usada más recientemente. */
  function importar(texto) {
    var d = JSON.parse(texto);
    if (!d || !d.items) throw new Error('formato');
    var n = 0;
    Object.keys(d.items).forEach(function (id) {
      var x = d.items[id], y = datos.items[id];
      if (!y || (x.u || 0) > (y.u || 0)) { datos.items[id] = x; n++; }
    });
    guardar();
    return n;
  }

  function borrar(m) {
    entradas(m).forEach(function (x) { delete datos.items[x[0]]; });
    guardar();
  }

  return {
    registrar: registrar, fallados: fallados, resumen: resumen, estado: estado,
    exportar: exportar, importar: importar, borrar: borrar,
    get persistente() { return persistente; }
  };
})();
