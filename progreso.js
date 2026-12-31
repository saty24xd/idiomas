/* progreso.js — Base 2: una sola puerta para registrar respuestas.
   Progreso.registrar(id, acerto[, etiqueta])  → única vía
   Progreso.fallados(modulo[, n])               → los que más falla
   Progreso.resumen(modulo)                     → vistos / dominados / flojos
   Progreso.vencidos(prefijos)                  → ids que toca repasar hoy (repetición espaciada)
   Progreso.sesion(ms, resumen) / sesiones() / exportarSesiones() → sesiones terminadas
   'modulo' puede ser la clave ('modul-02'), el prefijo de ids ('m2') o una lista de prefijos.
   Persiste en localStorage; si el navegador lo bloquea (file://, modo privado)
   sigue funcionando en memoria, solo que sin recordar entre sesiones.

   Repetición espaciada (desde 2026-12-22). Cada ítem guarda, además de a/f/r/u:
     i = intervalo en días · n = cuándo vuelve a tocar (timestamp).
   Acierto con el ítem vencido → el intervalo crece (1 → 3 → 7 → 16 → 35 … días, máx. 120).
   Acierto antes de tiempo → no crece (repasar 5 veces en una tarde no vale por 5 días).
   Fallo → intervalo 0: vuelve hoy mismo y mañana.
   Ítems de antes de esto (sin i/n): se calculan de su estado y de cuándo se vieron. */
var Progreso = (function () {
  'use strict';
  var KEY = 'aleman.progreso.v1';
  var DIA = 86400000;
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

  function estadoDe(it) {
    if (!it) return 'nuevo';
    if (it.r >= 3 || (it.f === 0 && it.a >= 2)) return 'dominado';
    if (it.f > 0 && it.r < 2) return 'flojo';
    return 'proceso';
  }

  /* Intervalo y vencimiento, también para ítems viejos sin i/n. */
  function plan(it) {
    if (it.n != null) return { i: it.i || 0, n: it.n };
    var s = estadoDe(it), u = it.u || 0;
    if (s === 'dominado') return { i: 3, n: u + 3 * DIA };
    if (s === 'flojo') return { i: 0, n: u };
    return { i: 1, n: u + DIA };
  }

  /* etiqueta opcional {de, es}: para poder mostrar el ítem en "tus fallos". */
  function registrar(id, acerto, etiqueta) {
    if (!id) return;
    var nuevo = !datos.items[id];
    var it = datos.items[id] || (datos.items[id] = { a: 0, f: 0, r: 0 });
    var ahora = Date.now(), p = nuevo ? { i: 0, n: 0 } : plan(it);
    if (acerto) {
      it.a++; it.r++;
      if (nuevo) { it.i = 2; it.n = ahora + 2 * DIA; }                 // a la primera: ya lo sabía
      else if (p.n <= ahora + 6 * 3600000) {                            // tocaba (o casi): crece
        var i = p.i < 1 ? 1 : p.i < 3 ? 3 : Math.min(120, Math.round(p.i * 2.3));
        it.i = i; it.n = ahora + i * DIA;
      } else { it.i = p.i; it.n = p.n; }                               // antes de tiempo: igual
    } else {
      it.f++; it.r = 0; it.i = 0; it.n = ahora + 10 * 60000;            // vuelve en 10 min y mañana
    }
    it.u = ahora;
    if (etiqueta) it.e = etiqueta;
    guardar();
  }

  function estado(id) { return estadoDe(datos.items[id]); }
  function item(id) { var it = datos.items[id]; return it ? { a: it.a, f: it.f, r: it.r, u: it.u, i: plan(it).i, n: plan(it).n, e: it.e || null } : null; }

  /* Ítems que ya no existen en la app (contenido quitado): se guardan, pero no cuentan ni salen en «tus fallos». */
  var retirados = {};
  function retirar(ids) { (ids || []).forEach(function (id) { retirados[id] = 1; }); }

  function prefijos(m) {
    if (!m) return [''];
    if (Array.isArray(m)) return m.map(function (x) { return prefijos(x)[0]; });
    if (typeof MODULOS !== 'undefined' && MODULOS[m] && MODULOS[m].prefijo) return [MODULOS[m].prefijo];
    return [m];
  }
  function entradas(m) {
    var ps = prefijos(m).map(function (p) { return p ? p + '.' : ''; });
    return Object.keys(datos.items)
      .filter(function (id) { return !retirados[id] && ps.some(function (p) { return !p || id.indexOf(p) === 0; }); })
      .map(function (id) { return [id, datos.items[id]]; });
  }

  function fallados(m, n) {
    return entradas(m)
      .filter(function (x) { return estadoDe(x[1]) === 'flojo'; })
      .sort(function (x, y) {
        var rx = x[1].f / (x[1].a + x[1].f), ry = y[1].f / (y[1].a + y[1].f);
        return (ry - rx) || (y[1].f - x[1].f);
      })
      .slice(0, n || 20)
      .map(function (x) { return { id: x[0], aciertos: x[1].a, fallos: x[1].f, racha: x[1].r, etiqueta: x[1].e || null }; });
  }

  function resumen(m) {
    var r = { vistos: 0, dominados: 0, flojos: 0, proceso: 0, vencidos: 0 }, ahora = Date.now();
    entradas(m).forEach(function (x) {
      r.vistos++;
      var s = estadoDe(x[1]);
      if (s === 'dominado') r.dominados++; else if (s === 'flojo') r.flojos++; else r.proceso++;
      if (plan(x[1]).n <= ahora) r.vencidos++;
    });
    return r;
  }

  /* Ítems que toca repasar: vencidos, los más atrasados y flojos primero.
     filtro(id) opcional: solo los que el que llama sabe mostrar. */
  function vencidos(m, filtro) {
    var ahora = Date.now();
    return entradas(m)
      .filter(function (x) { return plan(x[1]).n <= ahora && (!filtro || filtro(x[0])); })
      .map(function (x) {
        var p = plan(x[1]), atraso = (ahora - p.n) / DIA / Math.max(1, p.i);
        return { id: x[0], peso: atraso + (estadoDe(x[1]) === 'flojo' ? 5 : 0) + x[1].f * 0.3 };
      })
      .sort(function (a, b) { return b.peso - a.peso; })
      .map(function (x) { return x.id; });
  }

  function exportar() { return JSON.stringify(datos); }

  /* ---------- Sesiones terminadas (desde 2026-12-23) ----------
     {id, fecha 'YYYY-MM-DD', fin ISO -05:00, min, resumen}. Hora de Lima siempre (sin horario de
     verano: -05:00 fijo), aunque el teléfono esté en otra zona. Nunca se borran al exportar. */
  function sesiones() { return (Array.isArray(datos.sesiones) ? datos.sesiones : []).slice(); }
  function sesion(ms, resumen) {
    var fin = new Date(Date.now() - 5 * 3600000).toISOString().slice(0, 19);
    var s = { id: fin.slice(0, 10) + '-' + fin.slice(11).replace(/:/g, '') + '-' + Math.random().toString(36).slice(2, 6),
      fecha: fin.slice(0, 10), fin: fin + '-05:00', min: Math.max(1, Math.round(ms / 60000)), resumen: resumen };
    datos.sesiones = sesiones().concat(s);
    guardar();
    return s;
  }
  function exportarSesiones() { return JSON.stringify({ app: 'Soltura', tipo: 'sesiones', v: 1, idioma: 'de', sesiones: sesiones() }); }
  function mezclarSesiones(otras) {
    var mias = sesiones(), hay = {}, n = 0;
    mias.forEach(function (s) { hay[s.id] = 1; });
    (Array.isArray(otras) ? otras : []).forEach(function (s) { if (s && s.id && s.fecha && s.fin && !hay[s.id]) { hay[s.id] = 1; mias.push(s); n++; } });
    if (n) datos.sesiones = mias.sort(function (a, b) { return a.fin < b.fin ? -1 : a.fin > b.fin ? 1 : 0; });
    return n;
  }

  /* Mezcla: por cada id se queda con la versión usada más recientemente. Las sesiones se juntan por id. */
  function importar(texto) {
    var d = JSON.parse(texto);
    if (!d || !d.items) throw new Error('formato');
    var n = 0;
    Object.keys(d.items).forEach(function (id) {
      var x = d.items[id], y = datos.items[id];
      if (!y || (x.u || 0) > (y.u || 0)) { datos.items[id] = x; n++; }
    });
    var ns = mezclarSesiones(d.sesiones);
    guardar();
    return { items: n, sesiones: ns };
  }

  function borrar(m) {
    entradas(m).forEach(function (x) { delete datos.items[x[0]]; });
    guardar();
  }

  /* Ajustes y marcas pequeñas (racha de días, último chequeo…), en el mismo almacén. */
  function meta(k, v) {
    datos.meta = datos.meta || {};
    if (arguments.length > 1) { datos.meta[k] = v; guardar(); }
    return datos.meta[k];
  }

  return {
    registrar: registrar, fallados: fallados, resumen: resumen, estado: estado, item: item, vencidos: vencidos,
    exportar: exportar, importar: importar, borrar: borrar, meta: meta, retirar: retirar,
    sesion: sesion, sesiones: sesiones, exportarSesiones: exportarSesiones,
    get persistente() { return persistente; }
  };
})();
