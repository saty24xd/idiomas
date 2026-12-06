/* audio.js — Base 3: audio sin archivos de audio (voz del sistema).
   hablar(texto) lee en alemán. Si el sistema no tiene voz alemana, la clase
   'voz' no se pone en <html> y los botones 🔊 (.say) quedan ocultos.
   Voz elegida: la que el usuario fije en 📈 Progreso (se guarda en
   localStorage 'aleman.voz'); si no fijó ninguna, la mejor disponible
   (Premium > Enhanced/Erweitert > local > cualquiera de-DE). '__sistema__' =
   no forzar voz y dejar que el sistema use su predeterminada para alemán. */
var Voz = (function () {
  'use strict';
  var soporta = typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  var KEY = 'aleman.voz', SISTEMA = '__sistema__';
  var voz = null, alemanas = [];
  var ultimo = { t: '', at: 0 };
  var avisar = [];

  function leer() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function guardar(v) { try { if (v) localStorage.setItem(KEY, v); else localStorage.removeItem(KEY); } catch (e) {} }

  function puntos(v) {
    var n = v.name || '', p = 0;
    if (/premium/i.test(n)) p += 40;
    else if (/enhanced|erweitert|verbessert|mejorad/i.test(n)) p += 30;
    if (/^de[-_]DE/i.test(v.lang)) p += 10;
    if (v.localService) p += 5;
    if (/eloquence|grandma|grandpa|oma|opa|rocko|shelley|sandy|flo|reed|eddy/i.test(n)) p -= 50;  // voces de broma de iOS
    return p;
  }

  function elegir() {
    if (!soporta) return;
    var vs = speechSynthesis.getVoices() || [];
    alemanas = vs.filter(function (v) { return /^de([-_]|$)/i.test(v.lang); })
      .sort(function (a, b) { return puntos(b) - puntos(a) || a.name.localeCompare(b.name); });
    var pref = leer();
    voz = (pref && pref !== SISTEMA && alemanas.filter(function (v) { return v.voiceURI === pref || v.name === pref; })[0]) || alemanas[0] || null;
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
    u.lang = 'de-DE';
    u.rate = rate || (lento ? 0.6 : 0.85);   // A1: despacio
    if (voz && leer() !== SISTEMA) u.voice = voz;
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  }

  return {
    hablar: hablar,
    get disponible() { return !!voz; },
    SISTEMA: SISTEMA,
    /* Para el selector: [{id, nombre}] de las voces alemanas, mejores primero. */
    lista: function () { return alemanas.map(function (v) { return { id: v.voiceURI || v.name, nombre: v.name + (v.lang ? ' · ' + v.lang : '') }; }); },
    /* id de la voz en uso ('' si es la automática, SISTEMA si es la del sistema). */
    get elegida() { return leer() || ''; },
    get actual() { return voz ? voz.name : ''; },
    fijar: function (id) { guardar(id); elegir(); },
    alCambiar: function (f) { avisar.push(f); }
  };
})();

function hablar(texto) { Voz.hablar(texto); }
