/* audio.js — Base 3: audio sin archivos de audio (voz del sistema).
   Voz.usar(IDIOMAS.xx) elige el idioma activo (lo hace el motor al abrir un
   módulo). hablar(texto) lee en ese idioma. Si el sistema no tiene voz de ese
   idioma, la clase 'voz' no se pone en <html> y los botones 🔊 (.say) quedan ocultos.
   Voz elegida: la que el usuario fije en Progreso (localStorage, una clave por
   idioma: idioma.claveVoz); si no fijó ninguna, la mejor disponible:
   acento preferido (de-DE / en-AU) > cercano > resto, y Premium > Enhanced > normal.
   '__sistema__' = no forzar voz y dejar la predeterminada del sistema. */
var Voz = (function () {
  'use strict';
  var soporta = typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  var SISTEMA = '__sistema__';
  var idi = (typeof IDIOMAS !== 'undefined' && IDIOMAS.de) || { lang: 'de-DE', voces: /^de([-_]|$)/i, preferida: /^de[-_]DE/i, claveVoz: 'aleman.voz', rate: 0.85 };
  var voz = null, candidatas = [];
  var ultimo = { t: '', at: 0 };
  var avisar = [];

  function leer() { try { return localStorage.getItem(idi.claveVoz); } catch (e) { return null; } }
  function guardar(v) { try { if (v) localStorage.setItem(idi.claveVoz, v); else localStorage.removeItem(idi.claveVoz); } catch (e) {} }

  function puntos(v) {
    var n = v.name || '', p = 0;
    if (/premium/i.test(n)) p += 40;
    else if (/enhanced|erweitert|verbessert|mejorad/i.test(n)) p += 30;
    if (idi.preferida && idi.preferida.test(v.lang)) p += 50;
    else if (idi.cercana && idi.cercana.test(v.lang)) p += 15;
    if (v.localService) p += 5;
    if (/eloquence|\b(grandma|grandpa|oma|opa|rocko|shelley|sandy|flo|reed|eddy|bad news|bells|boing|bubbles|cellos|jester|organ|superstar|trinoids|whisper|wobble|zarvox|albert|bahh|junior|ralph|fred|kathy)\b/i.test(n)) p -= 80;  // voces de broma / robóticas
    return p;
  }

  function elegir() {
    if (!soporta) return;
    var vs = speechSynthesis.getVoices() || [];
    candidatas = vs.filter(function (v) { return idi.voces.test(v.lang); })
      .sort(function (a, b) { return puntos(b) - puntos(a) || a.name.localeCompare(b.name); });
    var pref = leer();
    voz = (pref && pref !== SISTEMA && candidatas.filter(function (v) { return v.voiceURI === pref || v.name === pref; })[0]) || candidatas[0] || null;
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

  /* Tocar dos veces seguidas el mismo texto lo repite más despacio. */
  function hablar(texto, rate) {
    if (!soporta || !texto) return;
    var ahora = Date.now();
    var lento = ultimo.t === texto && ahora - ultimo.at < 4000;
    ultimo = { t: texto, at: ahora };
    var u = new SpeechSynthesisUtterance(texto);
    u.lang = idi.lang;
    u.rate = rate || (lento ? Math.min(0.6, idi.rate * 0.7) : idi.rate);
    if (voz && leer() !== SISTEMA) u.voice = voz;
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  }

  return {
    hablar: hablar,
    usar: function (nuevo) { if (nuevo && nuevo !== idi) { idi = nuevo; elegir(); } },
    get idioma() { return idi; },
    get disponible() { return !!voz; },
    SISTEMA: SISTEMA,
    /* Para el selector: [{id, nombre, preferida}] de las voces del idioma, mejores primero. */
    lista: function () {
      return candidatas.map(function (v) {
        return { id: v.voiceURI || v.name, nombre: v.name + (v.lang ? ' · ' + v.lang : ''), preferida: !!(idi.preferida && idi.preferida.test(v.lang)) };
      });
    },
    /* id de la voz en uso ('' si es la automática, SISTEMA si es la del sistema). */
    get elegida() { return leer() || ''; },
    get actual() { return voz ? voz.name : ''; },
    get actualLang() { return voz ? voz.lang : ''; },
    fijar: function (id) { guardar(id); elegir(); },
    alCambiar: function (f) { avisar.push(f); }
  };
})();

function hablar(texto) { Voz.hablar(texto); }
