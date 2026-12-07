/* audio.js — Base 3: audio sin archivos de audio (voz del sistema).
   Voz.usar(IDIOMAS.xx) elige el idioma activo (lo hace el motor al abrir un
   módulo). hablar(texto) lee en ese idioma. Si el sistema no tiene voz de ese
   idioma, la clase 'voz' no se pone en <html> y los botones 🔊 (.say) quedan ocultos.
   Acentos: un idioma puede declarar acentos (inglés: au / us). Cada acento tiene su
   lang, su voz preferida y su clave de voz en localStorage; el activo se guarda en
   idioma.claveAcento. hablar(texto, rate, 'us') fuerza un acento para ese texto.
   Voz elegida: la que el usuario fije en Progreso (una por idioma/acento); si no fijó
   ninguna, la mejor disponible: favorita > acento preferido > cercano > resto, y
   Premium > Enhanced > normal. Las voces de broma/robóticas no se ofrecen.
   '__sistema__' = no forzar voz y dejar la predeterminada del sistema. */
var Voz = (function () {
  'use strict';
  var soporta = typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  var SISTEMA = '__sistema__';
  var BASURA = /eloquence|\b(grandma|grandpa|oma|opa|rocko|shelley|sandy|flo|reed|eddy|bad news|bells|boing|bubbles|cellos|jester|organ|superstar|trinoids|whisper|wobble|zarvox|albert|bahh|junior|ralph|fred|kathy|good news|hysterical|deranged|pipe organ)\b/i;
  var idi = (typeof IDIOMAS !== 'undefined' && IDIOMAS.de) || { lang: 'de-DE', voces: /^de([-_]|$)/i, preferida: /^de[-_]DE/i, claveVoz: 'aleman.voz', rate: 0.85 };
  var voz = null, candidatas = [];
  var ultimo = { t: '', at: 0 };
  var avisar = [];

  function leerLS(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function escribirLS(k, v) { try { if (v) localStorage.setItem(k, v); else localStorage.removeItem(k); } catch (e) {} }

  /* Acento activo (clave) y su configuración (idioma + lo del acento encima). */
  function claveAcento() {
    if (!idi.acentos) return '';
    var k = leerLS(idi.claveAcento);
    return idi.acentos[k] ? k : Object.keys(idi.acentos)[0];
  }
  function conf(k) {
    var a = idi.acentos && idi.acentos[k || claveAcento()];
    if (!a) return idi;
    var c = {}, x;
    for (x in idi) c[x] = idi[x];
    for (x in a) c[x] = a[x];
    return c;
  }

  function puntos(v, c) {
    var n = v.name || '', p = 0;
    if (/premium/i.test(n)) p += 40;
    else if (/enhanced|erweitert|verbessert|mejorad/i.test(n)) p += 30;
    if (c.preferida && c.preferida.test(v.lang)) p += 50;
    else if (c.cercana && c.cercana.test(v.lang)) p += 15;
    if (c.favorita && c.favorita.test(n)) p += 25;
    if (v.localService) p += 5;
    return p;
  }

  /* Voces del idioma para una configuración, mejores primero, sin las de broma. */
  function ordenar(c) {
    var vs = soporta ? (speechSynthesis.getVoices() || []) : [];
    var del = vs.filter(function (v) { return c.voces.test(v.lang); });
    var limpias = del.filter(function (v) { return !BASURA.test(v.name || ''); });
    return (limpias.length ? limpias : del).sort(function (a, b) { return puntos(b, c) - puntos(a, c) || a.name.localeCompare(b.name); });
  }
  function mejor(c, lista) {
    var pref = leerLS(c.claveVoz);
    return (pref && pref !== SISTEMA && lista.filter(function (v) { return v.voiceURI === pref || v.name === pref; })[0]) || lista[0] || null;
  }

  function elegir() {
    if (!soporta) return;
    candidatas = ordenar(conf());
    voz = mejor(conf(), candidatas);
    document.documentElement.classList.toggle('voz', !!voz);
    avisar.forEach(function (f) { try { f(); } catch (e) {} });
  }

  if (soporta) {
    elegir();
    // Las voces cargan en diferido (Chrome, iOS).
    if (speechSynthesis.addEventListener) speechSynthesis.addEventListener('voiceschanged', elegir);
    else speechSynthesis.onvoiceschanged = elegir;
    var n = 0, t = setInterval(function () { elegir(); if (voz || ++n > 40) clearInterval(t); }, 250);
  }

  /* Tocar dos veces seguidas el mismo texto lo repite más despacio.
     acento (opcional): 'au' / 'us' para leer ese texto con ese acento, sea cual sea el activo. */
  function hablar(texto, rate, acento) {
    if (!soporta || !texto) return;
    var ahora = Date.now();
    var lento = ultimo.t === texto && ahora - ultimo.at < 4000;
    ultimo = { t: texto, at: ahora };
    var otro = acento && idi.acentos && idi.acentos[acento] && acento !== claveAcento();
    var c = otro ? conf(acento) : conf();
    var v = otro ? mejor(c, ordenar(c)) : voz;
    var u = new SpeechSynthesisUtterance(texto);
    u.lang = c.lang;
    u.rate = rate || (lento ? Math.min(0.6, c.rate * 0.7) : c.rate);
    if (v && leerLS(c.claveVoz) !== SISTEMA) u.voice = v;
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  }

  return {
    hablar: hablar,
    usar: function (nuevo) { if (nuevo && nuevo !== idi) { idi = nuevo; elegir(); } },
    get idioma() { return idi; },
    get disponible() { return !!voz; },
    SISTEMA: SISTEMA,
    /* Acentos del idioma activo: [{clave, corto, nombre, bandera}] o [] si no tiene. */
    get acentos() {
      return idi.acentos ? Object.keys(idi.acentos).map(function (k) { var a = idi.acentos[k]; return { clave: k, corto: a.corto, nombre: a.nombre, bandera: a.bandera }; }) : [];
    },
    get acento() { return claveAcento(); },
    /* Config efectiva del acento activo (lang, prueba, preferida, aviso…). */
    get conf() { return conf(); },
    ponerAcento: function (k) { if (idi.acentos && idi.acentos[k]) { escribirLS(idi.claveAcento, k); elegir(); } },
    /* Para el selector: [{id, nombre, preferida}]. Con acentos, solo las de ese acento (si hay). */
    lista: function () {
      var c = conf(), vs = candidatas;
      if (idi.acentos) { var suyas = vs.filter(function (v) { return c.preferida.test(v.lang); }); if (suyas.length) vs = suyas; }
      return vs.map(function (v) {
        return { id: v.voiceURI || v.name, nombre: v.name + (v.lang ? ' · ' + v.lang : ''), preferida: !!(c.preferida && c.preferida.test(v.lang)) };
      });
    },
    /* id de la voz en uso ('' si es la automática, SISTEMA si es la del sistema). */
    get elegida() { return leerLS(conf().claveVoz) || ''; },
    get actual() { return voz ? voz.name : ''; },
    get actualLang() { return voz ? voz.lang : ''; },
    fijar: function (id) { escribirLS(conf().claveVoz, id); elegir(); },
    alCambiar: function (f) { avisar.push(f); }
  };
})();

function hablar(texto) { Voz.hablar(texto); }
