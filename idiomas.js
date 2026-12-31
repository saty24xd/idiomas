/* idiomas.js — registro de idiomas de Soltura. Sin contenido de estudio.
   Cada módulo (data/<idioma>/*.js) declara idioma:'de'|'en'. Para añadir un
   idioma: una entrada aquí + sus archivos de datos (ver CLAUDE.md).
   ui: idioma de la interfaz de ese idioma ('es' o 'en', textos en engine.js).
   inicial: módulo que se abre la 1.ª vez ('ultimo' = el examen más reciente, 'primero'). */
var IDIOMAS = (function () {
  'use strict';
  function estrella(cx, cy, r, puntas) {
    var p = [], n = puntas || 7, ri = r * 0.45;
    for (var i = 0; i < n * 2; i++) {
      var a = Math.PI * i / n - Math.PI / 2, rr = i % 2 ? ri : r;
      p.push((cx + rr * Math.cos(a)).toFixed(1) + ',' + (cy + rr * Math.sin(a)).toFixed(1));
    }
    return '<polygon points="' + p.join(' ') + '"/>';
  }
  return {
    de: {
      clave: 'de', nombre: 'Alemán', nativo: 'Deutsch', nivel: 'De cero a hablarlo',
      lang: 'de-DE', voces: /^de([-_]|$)/i, preferida: /^de[-_]DE/i,
      teclas: ['ä', 'ö', 'ü', 'ß'], ui: 'es', rate: 0.85,
      prueba: 'Hallo! Ich heiße Sebastian. Wie geht es dir?',
      claveVoz: 'aleman.voz', claveModulo: 'aleman.modulo', inicial: 'ultimo',
      /* La otra persona de los diálogos (Lena): SIEMPRE una voz alemana, aunque sea la básica del iPhone.
         Suena menos natural que Siri, pero pronuncia bien, y no choca con la de Ajustes (hombre), que
         lee todo lo demás. Pedido del usuario, 2026-12-30: antes se probó una Siri neerlandesa y leía mal. */
      companera: { f: /^anna\b/i, m: /^(markus|martin|yannick|viktor)\b/i },
      emblema: '<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" rx="22" fill="#1c1a17"/>' +
        '<rect x="20" y="24" width="60" height="13" rx="6.5" fill="#2563eb"/><rect x="20" y="44" width="48" height="13" rx="6.5" fill="#db2777"/>' +
        '<rect x="20" y="64" width="36" height="13" rx="6.5" fill="#059669"/><circle cx="73" cy="70.5" r="7" fill="#c8612b"/></svg>'
    },
    en: {
      clave: 'en', nombre: 'English', nativo: 'English', nivel: 'Sound American: accent & flow',
      lang: 'en-US', voces: /^en([-_]|$)/i, preferida: /^en[-_]US/i, cercana: /^en[-_]CA/i,
      teclas: [], ui: 'en', rate: 1,
      prueba: "Hey! How's it going? Wanna grab a coffee this afternoon?",
      claveVoz: 'soltura.voz.en.us', claveModulo: 'soltura.modulo.en.v2', inicial: 'primero',
      /* Solo americano (desde 2026-12-30 se quitó lo australiano, pedido del usuario). El motor sigue
         admitiendo «acentos» por si un idioma futuro los necesita (portugués BR/PT). */
      favorita: /^evan\b/i,
      /* Franjas y una estrella: guiño a la bandera de EE. UU., con la paleta de la app. */
      emblema: '<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" rx="22" fill="#1c1a17"/>' +
        '<rect x="20" y="26" width="60" height="10" rx="5" fill="#faf8f5"/><rect x="44" y="45" width="36" height="10" rx="5" fill="#e07a3f"/>' +
        '<rect x="20" y="64" width="60" height="10" rx="5" fill="#faf8f5"/><g fill="#e07a3f">' + estrella(29, 50, 10, 5) + '</g></svg>'
    }
  };
})();
/* A futuro (solo anotado): pt (portugués) e id (indonesio). */
