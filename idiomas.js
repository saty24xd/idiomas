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
      /* Voz «prestada» (opcional, la activa el usuario en Progreso): en los diálogos, la otra persona
         habla con la voz de Ajustes de OTRO idioma (iPhone: una sola voz buena por idioma). El neerlandés
         es el que mejor lee el alemán, aunque falla u→ü, sch, z, g, ä ö ü ß (pedido del usuario, 2026-12-22). */
      prestada: { lang: 'nl-NL', nombre: 'neerlandés', bandera: '🇳🇱' },
      emblema: '<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" rx="22" fill="#1c1a17"/>' +
        '<rect x="20" y="24" width="60" height="13" rx="6.5" fill="#2563eb"/><rect x="20" y="44" width="48" height="13" rx="6.5" fill="#db2777"/>' +
        '<rect x="20" y="64" width="36" height="13" rx="6.5" fill="#059669"/><circle cx="73" cy="70.5" r="7" fill="#c8612b"/></svg>'
    },
    en: {
      clave: 'en', nombre: 'English', nativo: 'English', nivel: 'C2 · American English',
      lang: 'en-US', voces: /^en([-_]|$)/i, preferida: /^en[-_]US/i, cercana: /^en[-_]CA/i,
      teclas: [], ui: 'en', rate: 1,
      prueba: "Hey! How's it going? Wanna grab a coffee this afternoon?",
      claveVoz: 'soltura.voz.en', claveModulo: 'soltura.modulo.en', inicial: 'primero',
      /* Acentos para escuchar (selector US/AU en la cabecera; ver audio.js). Cada uno con su
         voz guardada aparte. favorita: voz que gana a igualdad (Evan Enhanced, la que usa él).
         Desde 2026-12-22 el inglés es americano: US va primero (= por defecto). La clave del
         acento cambió (.v2) para que todos arranquen en US; AU queda para entender a los aussies. */
      claveAcento: 'soltura.acento.en.v2',
      acentos: {
        us: { corto: 'US', nombre: 'American', bandera: '🇺🇸', lang: 'en-US', preferida: /^en[-_]US/i, cercana: /^en[-_]CA/i, favorita: /^evan\b/i,
              claveVoz: 'soltura.voz.en.us', prueba: "Hey! How's it going? Wanna grab a coffee this afternoon?",
              aviso: '⚠ Not an American voice. Install one: Settings → Accessibility → Spoken Content → Voices → English → English (United States) → Evan (Enhanced).' },
        au: { corto: 'AU', nombre: 'Aussie', bandera: '🇦🇺', lang: 'en-AU', preferida: /^en[-_]AU/i, cercana: /^en[-_](NZ|GB|IE)/i,
              claveVoz: 'soltura.voz.en', prueba: "G'day! How ya going? Keen for a coffee this arvo?",
              aviso: '⚠ Not an Australian voice. Install one: Settings → Accessibility → Spoken Content → Voices → English → English (Australia).' }
      },
      /* Franjas y una estrella: guiño a la bandera de EE. UU., con la paleta de la app. */
      emblema: '<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" rx="22" fill="#1c1a17"/>' +
        '<rect x="20" y="26" width="60" height="10" rx="5" fill="#faf8f5"/><rect x="44" y="45" width="36" height="10" rx="5" fill="#e07a3f"/>' +
        '<rect x="20" y="64" width="60" height="10" rx="5" fill="#faf8f5"/><g fill="#e07a3f">' + estrella(29, 50, 10, 5) + '</g></svg>'
    }
  };
})();
/* A futuro (solo anotado): pt (portugués) e id (indonesio). */
