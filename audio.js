/* audio.js — Base 3: audio sin archivos de audio (voz del sistema).
   hablar(texto) lee en alemán. Si el sistema no tiene voz alemana, la clase
   'voz' no se pone en <html> y los botones 🔊 (.say) quedan ocultos. */
var Voz = (function () {
  'use strict';
  var soporta = typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  var voz = null;
  var ultimo = { t: '', at: 0 };

  function elegir() {
    if (!soporta) return;
    var vs = speechSynthesis.getVoices() || [];
    var de = vs.filter(function (v) { return /^de([-_]|$)/i.test(v.lang); });
    var deDE = de.filter(function (v) { return /^de[-_]DE/i.test(v.lang); });
    voz = deDE.filter(function (v) { return v.localService; })[0] || deDE[0] || de[0] || null;
    document.documentElement.classList.toggle('voz', !!voz);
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
    if (voz) u.voice = voz;
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  }

  return { hablar: hablar, get disponible() { return !!voz; } };
})();

function hablar(texto) { Voz.hablar(texto); }
