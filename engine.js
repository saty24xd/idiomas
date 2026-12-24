/* engine.js — motor de la app. Genérico: aquí NO va contenido de ningún módulo.
   Cada módulo (data/modul-0N.js) se registra en MODULOS y declara sus pestañas
   como una lista de bloques: { drill:'nombre', ...config } o { html:'...' }.
   Los drills disponibles están en DRILLS (ver abajo y CLAUDE.md). */
var MODULOS = {};

var Motor = (function () {
  'use strict';

  /* ================= idioma activo + textos de la interfaz =================
     IDI = entrada de IDIOMAS del módulo abierto. tx('clave') devuelve el texto
     en el idioma de interfaz de ese idioma (IDI.ui: 'es' para alemán, 'en' para inglés). */
  var IDI = IDIOMAS.de;
  var TX = {
    es: {
      escuchar: 'Escuchar', otraVez: 'Otra vez', laSabia: 'La sabía', voltear: 'Voltear', cambiarSentido: 'Cambiar sentido',
      rondaFin: '¡Ronda terminada!', bienDe: '{0} de {1} bien', tocaRepetir: 'toca para repetir la categoría', tocaVer: 'toca para ver la respuesta',
      todas: 'Todas', misFallos: '★ Mis fallos', infoTarjeta: '{0} · tarjeta {1} de {2} · sentido: {3}',
      sentido0: 'español → {L}', sentido1: '{L} → español', correctasDe: '{0} de {1} correctas', racha: ' · racha {0} 🔥',
      correcto: '✓ Correcto', era: '✗ Era <b>{0}</b>', es: '✗ Es <b>{0}</b>', siguiente: 'Siguiente →', comprobar: 'Comprobar', borrar: 'Borrar',
      lit: '🇩🇪 se piensa:', correctoDos: '✗ Correcto: <b>{0}</b>', tuPusiste: 'Tú pusiste: {0}', niIdea: 'Ni idea', revelar: 'Ver respuesta', loDije: 'Me salió', casi: 'No me salió',
      producirSub: 'Dilo en voz alta (o piénsalo) y luego mira la respuesta.', tambien: 'También vale: ',
      fichaTit: 'Tu ficha personal — memorízala', dialogoTit: 'Guion del diálogo en pareja', leerTodo: 'Leer todo', ensayoA: 'Ensayo: soy A', ensayoB: 'Ensayo: soy B',
      ensayoNota: 'Tus líneas están tapadas: dila en voz alta y luego tócala para comprobar.', rescateTit: 'Frases de rescate — apréndetelas de memoria',
      iaTit: 'Practicar en voz alta con una IA', iaNota: 'Copia esto y pégalo en Gemini / ChatGPT / Claude (modo voz si puedes) para hacer el diálogo en vivo tantas veces como quieras:',
      copiar: 'Copiar prompt', copiado: '✓ Copiado',
      progTit: 'Tu progreso en este módulo', noGuarda: 'Este navegador no deja guardar datos: tu progreso se perderá al cerrar la página.',
      vistos: 'vistos', dominados: 'dominados', enProceso: 'en proceso', flojos: 'flojos',
      progNota: 'Ítems con datos: ~{0} + los generativos. «Dominado» = 3 seguidas bien. «Flojo» = fallado y aún sin 2 aciertos seguidos.',
      masFallas: 'Lo que más fallas', masFallasNota: 'Los ejercicios ya te los sacan antes. Repásalos aquí en voz alta.', nadaFlojo: 'Nada flojo todavía. ¡Sigue!',
      vozTit: '🔊 Voz ({L})', vozNota: 'Vale para todo este idioma. Si instalas una voz nueva en el iPhone, cierra y vuelve a abrir la app para que aparezca aquí.',
      probar: '🔊 Probar', vozAuto: 'Automática (la mejor que haya)', vozSistema: 'La de Ajustes del iPhone (predeterminada del sistema)',
      sinVoces: 'Este dispositivo no tiene voces en {L}. En el iPhone: Ajustes → Accesibilidad → Contenido leído → Voces → {L}.',
      usandoSistema: 'Usando la voz que tengas marcada en Ajustes → Accesibilidad → Contenido leído → Voces.',
      usandoSistemaAuto: 'Automática: en el iPhone las voces de esta lista son las básicas (robóticas), así que suena la que tengas marcada en Ajustes → Accesibilidad → Contenido leído → Voces (p. ej. una de Siri).',
      vozSisGenero: 'La voz de Ajustes es de… (en los diálogos, la otra persona habla con la mejor voz de la lista)', hombre: '👨 hombre', mujer: '👩 mujer',
      vozOtraTit: 'En los diálogos, la otra persona habla con…', vozOtraTono: '🎚 tu voz con otro tono', vozOtraPrestada: 'la Siri en {0} (prueba)',
      vozOtraNota: 'Márcala en Ajustes → Accesibilidad → Contenido leído → Voces → Neerlandés (p. ej. una Siri de mujer). Ojo: lee el alemán con reglas del {0}: <i>Buch</i> suena «büch», <i>Schule</i> «s-chule», <i>zwei</i> con z suave. Solo se usa en los diálogos; los dictados y todo lo demás siguen con tu voz alemana.',
      probarDialogo: '🔊 Probar un diálogo',
      grabTit: '🎙 Voces grabadas: Lena con tu Siri de mujer',
      grabNota: 'Safari no deja usar en vivo dos Siri alemanas a la vez. Solución: grabas una vez a Lena con tu Siri de mujer y desde entonces suena así en las historias (y en el 🔊 y el dictado de sus frases); Tomás sigue con tu Siri de hombre en vivo.',
      grabEstado: 'Grabadas: <b>{0} de {1}</b> frases.',
      grabPasos: '<ol style="margin:6px 0 0;padding-left:20px"><li>Ajustes → Accesibilidad → Contenido leído → Voces → <b>Alemán</b> → marca <b>Siri Voice 3</b> (mujer).</li><li>Cierra y abre Soltura y vuelve aquí.</li><li>Activa la <b>grabación de pantalla</b> (micrófono apagado, sin modo silencio).</li><li>Toca «Grabar» y no toques nada (~{0} min). La pantalla se queda encendida sola.</li><li>Para la grabación, vuelve a marcar <b>Siri Voice 1</b> y pásale el video a Claude.</li></ol>',
      grabBoton: '🎙 Grabar ({0} frases)', grabFaltan: '🎙 Grabar las que faltan ({0})', grabTodas: '✓ Todas grabadas. Si llegan historias nuevas, aquí aparecen las que faltan.', grabOtraVez: 'Volver a grabar todas ({0})', grabAhora: 'Grabando {0} de {1}… no toques nada', grabListo: '✓ Listo. Para la grabación de pantalla y vuelve a marcar tu Siri de hombre.', grabParar: '⏹ Cancelar',
      vozPistaSistema: '💡 ¿Descargaste una voz mejor (Mejorada/Premium) y no sale en la lista? Safari del iPhone no deja a las apps web verlas. Márcala en Ajustes → Accesibilidad → Contenido leído → Voces y aquí elige «La de Ajustes del iPhone».', suena: 'Ahora suena: <b>{0}</b> · {1} voz(es) disponibles.',
      vozNoPreferida: '', pasarTit: 'Pasar el progreso entre iPhone y laptop',
      pasarNota: 'Cada dispositivo guarda lo suyo. Para pasarlo: <b>Exportar</b> en uno, copia el texto, y pégalo en <b>Importar</b> en el otro (se mezcla, no se pierde nada). Incluye todos los idiomas.',
      exportar: 'Exportar', importar: 'Importar', pegaAqui: 'Pega aquí el texto exportado', importarEste: 'Importar este texto', borrarMod: 'Borrar progreso de este módulo',
      lifeTit: 'Sesiones para Life OS', lifeBoton: 'Exportar para Life OS',
      lifeNota: 'Cuenta como sesión terminar el diario, una práctica extra, un chequeo o una práctica de patrón. Exportar copia la lista entera y no borra nada: pégala en Claude y escribe «sincroniza Soltura».',
      lifeCuantas: 'Guardadas: {0}', lifeUltima: 'última', lifeNada: 'Todavía no hay ninguna: termina una sesión de Hoy y aparecerá aquí.',
      lifeCopiado: '✓ Copiado. Pégalo en Claude.', lifeMano: 'No se pudo copiar solo: mantén pulsado el texto → Seleccionar todo → Copiar.',
      importado: 'Importado: {0} ítems y {1} sesiones.', importMal: 'Ese texto no es un progreso exportado válido.', borrarSeguro: '¿Borrar todo tu progreso de este módulo?',
      progreso: '📈 Progreso', drillDesc: 'Drill desconocido: ', idiomas: 'Idiomas',
      grabar: '🎙 Grabarme', grabando: '⏹ Parar', grabarOtra: '🎙 Grabar otra vez', sinMic: 'Sin acceso al micrófono: dilo en voz alta igual.',
      progTitHub: 'Tu progreso en alemán (todo)', pendientesHoy: '{0} para repasar hoy'
    },
    en: {
      escuchar: 'Listen', otraVez: 'Again', laSabia: 'Knew it', voltear: 'Flip', cambiarSentido: 'Switch direction',
      rondaFin: 'Round done!', bienDe: '{0} of {1} right', tocaRepetir: 'tap to go again', tocaVer: 'tap to see the answer',
      todas: 'All', misFallos: '★ My misses', infoTarjeta: '{0} · card {1} of {2} · {3}',
      sentido0: 'meaning → expression', sentido1: 'expression → meaning', correctasDe: '{0} of {1} right', racha: ' · streak {0} 🔥',
      correcto: '✓ Spot on', era: '✗ It was <b>{0}</b>', es: '✗ It’s <b>{0}</b>', siguiente: 'Next →', comprobar: 'Check', borrar: 'Clear',
      lit: 'literally:', correctoDos: '✗ Answer: <b>{0}</b>', tuPusiste: 'You wrote: {0}', niIdea: 'No idea', revelar: 'Reveal', loDije: 'Nailed it', casi: 'Not quite',
      producirSub: 'Say it out loud (or in your head), then reveal.', tambien: 'Also fine: ',
      fichaTit: 'Your lines', dialogoTit: 'Dialogues', leerTodo: 'Read all', ensayoA: 'Rehearse: I’m A', ensayoB: 'Rehearse: I’m B',
      ensayoNota: 'Your lines are blurred: say them out loud, then tap to check.', rescateTit: 'Fillers & lifesavers',
      iaTit: 'Practise out loud with an AI', iaNota: 'Paste this into Claude / ChatGPT / Gemini (voice mode if you can) and keep the conversation going as long as you like:',
      copiar: 'Copy prompt', copiado: '✓ Copied',
      progTit: 'Your progress in this deck', noGuarda: 'This browser won’t save data: your progress will be lost when you close the page.',
      vistos: 'seen', dominados: 'mastered', enProceso: 'learning', flojos: 'shaky',
      progNota: 'Items: ~{0}. “Mastered” = 3 right in a row. “Shaky” = missed and not yet 2 right in a row.',
      masFallas: 'What you miss most', masFallasNota: 'The drills already bring these back sooner. Run through them out loud.', nadaFlojo: 'Nothing shaky yet. Keep going!',
      vozTit: '🔊 Voice ({L})', vozNota: 'Applies to every English deck. If you install a new voice on the iPhone, close and reopen the app to see it here.',
      vozTitAc: '🔊 {0} voice', vozNotaAc: 'Used whenever the accent switch at the top is on {0}. Each accent keeps its own voice. If you install a new voice on the iPhone, close and reopen the app to see it here.',
      probar: '🔊 Test', vozAuto: 'Automatic (best available, American first)', vozAutoAc: 'Automatic (best {0} voice)', vozSistema: 'iPhone Settings voice (system default)',
      acento: 'Accent',
      sinVoces: 'No English voices on this device. On the iPhone: Settings → Accessibility → Spoken Content → Voices → English → English (United States) → Evan (Enhanced).',
      usandoSistema: 'Using the voice selected in Settings → Accessibility → Spoken Content → Voices.',
      usandoSistemaAuto: 'Automatic: on the iPhone the voices in this list are the basic (robotic) ones, so it uses the voice selected in Settings → Accessibility → Spoken Content → Voices (e.g. a Siri voice).',
      vozSisAcento: 'Your Settings voice accent:',
      vozSisOtroAcento: 'The {0} accent is read with your Settings voice ({1}): good voice, but not that accent. iPhone gives web apps only ONE good English voice. For a real {0} voice: select it in Settings → Accessibility → Spoken Content → Voices → English (e.g. Siri Voice 3, Australia) and tap {0} above.',
      vozSisGenero: 'Your Settings voice is… (in dialogues, the other person uses the best voice in the list)', hombre: '👨 male', mujer: '👩 female',
      vozPistaSistema: '💡 Downloaded a better voice (Enhanced/Premium, e.g. Evan) and it’s not in this list? iPhone Safari doesn’t let web apps see those. Select it in Settings → Accessibility → Spoken Content → Voices → English, then pick «iPhone Settings voice» here.', suena: 'Now speaking: <b>{0}</b> · {1} voice(s) available.',
      vozNoPreferida: '⚠ Not an American voice. Install one: Settings → Accessibility → Spoken Content → Voices → English → English (United States) → Evan (Enhanced).',
      pasarTit: 'Move progress between iPhone and laptop',
      pasarNota: 'Each device keeps its own. To move it: <b>Export</b> on one, copy the text, then paste it into <b>Import</b> on the other (it merges, nothing is lost). Covers every language.',
      exportar: 'Export', importar: 'Import', pegaAqui: 'Paste the exported text here', importarEste: 'Import this text', borrarMod: 'Reset progress for this deck',
      importado: 'Imported: {0} items and {1} sessions.', importMal: 'That text isn’t a valid progress export.', borrarSeguro: 'Reset all your progress in this deck?',
      progreso: '📈 Progress', drillDesc: 'Unknown drill: ', idiomas: 'Languages',
      grabar: '🎙 Record me', grabando: '⏹ Stop', grabarOtra: '🎙 Record again', sinMic: 'No microphone access: say it out loud anyway.'
    }
  };
  /* Otros archivos (practica.js) añaden sus textos aquí: Motor.textos('es', {...}). */
  TX.deui = {
    escuchar: 'Hören', otraVez: 'Nochmal', laSabia: 'Gewusst', voltear: 'Umdrehen', cambiarSentido: 'Richtung wechseln',
    rondaFin: 'Runde fertig!', bienDe: '{0} von {1} richtig', todas: 'Alle', misFallos: '★ Meine Fehler',
    correctasDe: '{0} von {1} richtig', racha: ' · Serie {0} 🔥',
    correcto: '✓ Richtig!', era: '✗ Richtig ist: <b>{0}</b>', es: '✗ Richtig ist: <b>{0}</b>', siguiente: 'Weiter →', comprobar: 'Prüfen', borrar: 'Löschen',
    correctoDos: '✗ Richtig ist: <b>{0}</b>', tuPusiste: 'Du: {0}', niIdea: 'Keine Ahnung', revelar: 'Zeigen', loDije: 'Geschafft', casi: 'Nicht geschafft',
    producirSub: 'Sag es laut (oder denk es) und schau dann die Antwort an.', tambien: 'Auch richtig: ',
    leerTodo: 'Alles lesen', ensayoA: 'Üben: ich bin A', ensayoB: 'Üben: ich bin B', copiar: 'Prompt kopieren', copiado: '✓ Kopiert',
    progTit: 'Dein Fortschritt in dieser Einheit', vistos: 'gesehen', dominados: 'sicher', enProceso: 'in Arbeit', flojos: 'unsicher',
    masFallas: 'Deine Fehler', probar: '🔊 Testen', exportar: 'Exportieren', importar: 'Importieren',
    progreso: '📈 Fortschritt', idiomas: 'Sprachen', grabar: '🎙 Aufnehmen', grabando: '⏹ Stopp', grabarOtra: '🎙 Nochmal aufnehmen',
    progTitHub: 'Dein Fortschritt (alles)', lifeTit: 'Lerneinheiten für Life OS', lifeBoton: 'Für Life OS exportieren'
  };

  function textos(lang, obj) { TX[lang] = TX[lang] || {}; for (var k in obj) TX[lang][k] = obj[k]; }

  /* Interfaz del alemán EN ALEMÁN (pedido del usuario, 2026-12-22): botones, pestañas, títulos cortos
     e instrucciones simples van en alemán A1 (vocabulario gratis). Las explicaciones (reglas, tips,
     lit, notas) siguen en español: TX.deui solo tiene lo traducible; lo demás cae a TX.es.
     Interruptor en 📈 Progreso; por defecto alemán. Clave: soltura.ui.de = 'es' para español. */
  var CLAVE_UI_DE = 'soltura.ui.de';
  function uiAleman() { try { return localStorage.getItem(CLAVE_UI_DE) !== 'es'; } catch (e) { return true; } }
  function deUI() { return IDI.clave === 'de' && IDI.ui === 'es' && uiAleman(); }
  /* Nombres de pestañas y títulos de bloque de los módulos (datos en español) → alemán. Lo que no
     esté aquí se queda como está (muchos ya están en alemán: Akkusativ, Perfekt, W-Fragen…). */
  var DE_NOMBRES = {
    'Vocabulario': 'Wortschatz', 'Conjugar': 'Konjugieren', 'Frases': 'Sätze', 'Situaciones': 'Situationen',
    'Artículos': 'Artikel', 'Números': 'Zahlen', 'Alfabeto': 'Alphabet', 'Preguntar': 'Fragen', 'Chuleta': 'Spickzettel',
    'Speaking': 'Sprechen', 'Hora y Wann?': 'Uhrzeit und Wann?', 'Separables': 'Trennbare Verben',
    '☀️ Hoy': '☀️ Heute', '🎧 Escuchar': '🎧 Hören', '🗣️ Hablar': '🗣️ Sprechen', '🧩 Gramática': '🧩 Grammatik', '🎧 Avisos': '🎧 Durchsagen',
    '¿Qué dices?': 'Was sagst du?', 'Drill de conjugación': 'Konjugation', 'Construye la frase': 'Bau den Satz',
    'Construye la pregunta': 'Bau die Frage', 'Construye la frase en Perfekt': 'Bau den Satz im Perfekt',
    '¿haben o sein?': 'haben oder sein?', '¿Qué palabra W?': 'Welches W-Wort?', '¿Formal o informal?': 'Formell oder informell?',
    'war o hatte': 'war oder hatte', 'Te preguntan en alemán': 'Man fragt dich auf Deutsch', 'Perfekt con sein': 'Perfekt mit sein',
    'Mini-historias': 'Mini-Geschichten', 'Fechas, horarios y destinos': 'Daten, Zeiten und Ziele', 'Escribe el participio': 'Schreib das Partizip',
    'El prefijo, al final': 'Das Präfix kommt ans Ende', 'Dictado': 'Diktat', 'Das Alphabet — cómo suena': 'Das Alphabet — wie es klingt',
    'Cuenta tu viaje': 'Erzähl von deiner Reise', 'Conjugar war / hatte': 'war / hatte konjugieren', 'Conjugar separables': 'Trennbare Verben konjugieren',
    'Avisos en la estación y el aeropuerto': 'Durchsagen am Bahnhof und am Flughafen'
  };
  /* Frases de mujer de las historias del hub, en orden y sin repetir: lo que graba «🎙 Voces grabadas».
     El MISMO orden lo usa tests/cortar-grabacion.js para nombrar los cortes: no cambiar uno sin el otro. */
  function frasesGrabar(mod, voz) {
    var out = [], visto = {}, P = mod.personajes || {};
    (mod.historias || []).forEach(function (h) {
      h.lineas.forEach(function (l, i) {
        if ((P[l.p] || {}).voz !== voz || visto[l.de]) return;
        visto[l.de] = 1; out.push({ id: h.id + '.l' + (i + 1), texto: l.de });
      });
    });
    return out;
  }
  function nombreUI(s) { return s && deUI() && DE_NOMBRES[s] ? DE_NOMBRES[s] : s; }

  function tx(k) {
    var s = deUI() && TX.deui && TX.deui[k] != null ? TX.deui[k] : (TX[IDI.ui] || TX.es)[k];
    if (s == null) s = TX.es[k] != null ? TX.es[k] : k;
    s = s.replace(/\{L\}/g, IDI.ui === 'en' ? IDI.nativo : IDI.nombre.toLowerCase());
    for (var i = 1; i < arguments.length; i++) s = s.replace('{' + (i - 1) + '}', arguments[i]);
    return s;
  }
  var esDe = function () { return IDI.clave === 'de'; };

  /* ================= utilidades ================= */
  var norm = function (s) { return String(s).toLowerCase().trim().replace(/ß/g, 'ss').replace(/[’`´]/g, "'").replace(/\s+/g, ' '); };
  var normResp = function (s) { return norm(s).replace(/[.!?¡¿]+$/, '').trim(); };
  var stripP = function (s) { return s.replace(/^(ich|du|er\/sie\/es|er\/es\/sie|er\/sie|er|es|sie\/sie|sie|wir|ihr)\s+/, ''); };
  var pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  var sinHtml = function (s) { return String(s).replace(/<i>.*?<\/i>/g, '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); };
  /* acento (opcional, idiomas con acentos): 'au' / 'us' = ese texto siempre con ese acento. */
  function say(texto, acento) {
    var t = sinHtml(texto).replace(/…/g, '').trim();
    return t ? '<button type="button" class="say" data-say="' + esc(t) + '"' + (acento ? ' data-acento="' + acento + '"' : '') + ' aria-label="' + tx('escuchar') + '">🔊</button>' : '';
  }
  function colorize(de) {
    if (!esDe()) return de;
    return de.replace(/\bder\b/g, '<span class="der">der</span>').replace(/\bdie\b/g, '<span class="die">die</span>').replace(/\bdas\b/g, '<span class="das">das</span>');
  }
  function colorPl(pl) { if (!esDe()) return pl; return pl.replace(/^die\b/, '<span class="pl">die</span>'); }
  var cap = function (s) { return s.charAt(0).toUpperCase() + s.slice(1); };
  function q(el, r) { return el.querySelector('[data-r="' + r + '"]'); }
  function tieneUmlautDe(el, inp) {
    el.querySelectorAll('.keys button').forEach(function (b) {
      b.addEventListener('mousedown', function (e) { e.preventDefault(); });
      b.onclick = function () {
        var s = inp.selectionStart == null ? inp.value.length : inp.selectionStart;
        var e2 = inp.selectionEnd == null ? s : inp.selectionEnd;
        inp.value = inp.value.slice(0, s) + b.textContent + inp.value.slice(e2);
        inp.focus(); try { inp.setSelectionRange(s + 1, s + 1); } catch (x) {}
      };
    });
  }
  function keysHtml() {
    return IDI.teclas && IDI.teclas.length ? '<div class="keys">' + IDI.teclas.map(function (k) { return '<button type="button">' + k + '</button>'; }).join('') + '</div>' : '';
  }
  function inputHtml(ph, extra) {
    return '<input class="t" data-r="inp" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" placeholder="' + esc(ph || '') + '"' + (extra || '') + '>';
  }

  /* Marcador con racha */
  function Marcador(el) {
    var n = 0, ok = 0, racha = 0;
    return function (good) {
      n++; if (good) { ok++; racha++; } else racha = 0;
      if (el) el.textContent = tx('correctasDe', ok, n) + (racha >= 3 ? tx('racha', racha) : '');
    };
  }

  /* Mazo: baraja sin repetir; lo fallado vuelve a salir a las pocas tarjetas;
     lo que tienes "flojo" en Progreso sale antes. */
  function Mazo(items, idDe) {
    var cola = [], ultimo = null;
    function rellenar() {
      var s = shuffle(items);
      if (idDe) {
        var flojos = s.filter(function (x) { return Progreso.estado(idDe(x)) === 'flojo'; });
        s = flojos.concat(s.filter(function (x) { return flojos.indexOf(x) < 0; }));
      }
      if (s.length > 1 && s[0] === ultimo) s.push(s.shift());
      cola = s;
    }
    return {
      siguiente: function () { if (!cola.length) rellenar(); ultimo = cola.shift(); return ultimo; },
      fallo: function (it) { cola.splice(Math.min(cola.length, 2 + Math.floor(Math.random() * 3)), 0, it); },
      cambiar: function (nuevos) { items = nuevos; cola = []; }
    };
  }

  /* Teclado: cada drill registra un manejador; se llama al del drill visible. */
  var teclas = [];
  document.addEventListener('keydown', function (e) {
    var t = e.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    for (var i = 0; i < teclas.length; i++) {
      var k = teclas[i];
      if (k.el.isConnected && k.el.offsetParent !== null && k.fn(e)) { e.preventDefault(); return; }
    }
  });
  function onKey(el, fn) { teclas.push({ el: el, fn: fn }); }

  /* 🔊 en cualquier [data-say]; en captura para no voltear tarjetas, etc. */
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-say]');
    if (!b) return;
    if (b.classList.contains('say')) { e.stopPropagation(); e.preventDefault(); }
    Voz.hablar(b.getAttribute('data-say'), 0, b.getAttribute('data-acento'));
  }, true);

  /* Pestaña con reacción "correcto → siguiente sola; fallo → espera a que leas" */
  function avanzar(good, ms, fn) {
    if (good) return setTimeout(fn, ms || 1300);
    return null;
  }

  /* ================= números (genérico) ================= */
  var U = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
  var T = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
  function p100(n, fin) {
    if (n < 20) return [n === 1 ? (fin ? 'eins' : 'ein') : U[n]];
    var t = Math.floor(n / 10), u = n % 10;
    if (!u) return [T[t]];
    return [u === 1 ? 'ein' : U[u], 'und', T[t]];
  }
  function p1000(n, fin, lead) {
    var h = Math.floor(n / 100), r = n % 100, p = [];
    if (h) { if (!(h === 1 && lead)) p.push(h === 1 ? 'ein' : U[h]); p.push('hundert'); }
    if (r) p = p.concat(p100(r, fin));
    return p;
  }
  function numPartes(n) {
    if (n === 0) return ['null'];
    if (n === 1000000) return ['eine ', 'Million'];
    var k = Math.floor(n / 1000), r = n % 1000, p = [];
    if (k) { if (k > 1) p = p.concat(p1000(k, false, true)); p.push('tausend'); }
    if (r) p = p.concat(p1000(r, true, !k));
    return p;
  }
  function num2de(n) { return numPartes(n).join(''); }
  function normNum(s) {
    return norm(s).replace(/[\s·.\-]/g, '').replace(/^ein(hundert|tausend)/, '$1').replace(/tausendein(hundert)/, 'tausend$1');
  }
  function fmtNum(n) { return n >= 10000 ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : String(n); }

  /* ================= DRILLS ================= */
  var DRILLS = {};

  /* ---------- Flashcards ----------
     datos: mod.vocabulario { 'Categoría': [ ítem ] }
     Alemán: {id, de, es, genero, plural, ejemplo, img, en}
     Inglés: {id, t, def, ejemplo, nota, uso, us, img}  (t = expresión, def = significado)
     uso: 'everyday'|'casual'|'crude'|'dated'|'regional'|'formal' → etiqueta de color. */
  var USO = { everyday: 'everyday', casual: 'casual', crude: 'crude ⚠', dated: 'dated / cliché', regional: 'regional', formal: 'formal', work: 'workplace', slangy: 'slangy' };
  function obj(c) { return c.de != null ? c.de : c.t; }
  function sig(c) { return c.es != null ? c.es : c.def; }
  /* lit: calco de la lógica del alemán (¿Cuál es tu correo? → «¿CÓMO es tu correo?»). Opcional en cualquier ítem. */
  function litH(c) { return c && c.lit ? '<div class="lit">' + tx('lit') + ' ' + c.lit + '</div>' : ''; }
  function tagUso(c) { return c.uso ? '<span class="tag tag-' + c.uso + '">' + (USO[c.uso] || c.uso) + '</span>' : ''; }
  DRILLS.flashcards = function (el, cfg, mod) {
    var V = mod[cfg.fuente || 'vocabulario'], cats = Object.keys(V);
    var hayPl = cats.some(function (k) { return V[k].some(function (c) { return c.plural; }); });
    var hayGen = cats.some(function (k) { return V[k].some(function (c) { return c.genero; }); });
    var cat = cats[0], list = [], i = 0, flip = false, dir = cfg.sentido != null ? cfg.sentido : (esDe() ? 0 : 1), done = 0, ok = 0;
    el.innerHTML =
      '<div class="bar" data-r="bar"></div>' +
      '<div class="fc" data-r="card"></div>' +
      '<div class="row"><button class="b r" data-r="mal">' + tx('otraVez') + '</button><button class="b g" data-r="bien">' + tx('laSabia') + '</button></div>' +
      '<div class="row"><button class="b" data-r="flip">' + tx('voltear') + '</button><button class="b" data-r="dir">' + tx('cambiarSentido') + '</button></div>' +
      '<p class="note" style="margin-top:10px" data-r="info"></p>' +
      (hayGen ? '<div class="card"><h3 style="margin-top:0">Truco de géneros</h3>' +
      '<p class="note" style="margin:0">Los colores: <b class="der">der</b> (masc.) · <b class="die">die</b> (fem.) · <b class="das">das</b> (neutro)' +
      (hayPl ? ' · <b class="pl">die</b> (plural)' : '') +
      '. Aprende siempre el artículo <i>con</i> la palabra, nunca sola.</p></div>' : '') +
      (cfg.nota ? '<p class="note">' + cfg.nota + '</p>' : '');
    var card = q(el, 'card');
    var todas = function () { return cats.reduce(function (a, k) { return a.concat(V[k]); }, []); };
    function fuente(k) {
      if (k === '__todas') return todas();
      if (k === '__fallos') return todas().filter(function (c) { return Progreso.estado(c.id) === 'flojo'; });
      return V[k];
    }
    function bar() {
      var nf = fuente('__fallos').length;
      var chips = cats.map(function (k) { return [k, k]; });
      if (cats.length > 1) chips.push(['__todas', tx('todas')]);
      if (nf) chips.push(['__fallos', tx('misFallos') + ' (' + nf + ')']);
      var b = q(el, 'bar');
      b.innerHTML = chips.map(function (x) { return '<button class="chip' + (x[0] === cat ? ' on' : '') + '" data-c="' + esc(x[0]) + '">' + x[1] + '</button>'; }).join('');
      b.querySelectorAll('button').forEach(function (x) { x.onclick = function () { cat = x.dataset.c; start(); }; });
    }
    function start() {
      var src = fuente(cat);
      if (!src.length) { cat = cats[0]; src = fuente(cat); }
      list = shuffle(src); i = 0; done = 0; ok = 0; flip = false; bar(); show();
    }
    function show() {
      if (i >= list.length) {
        card.innerHTML = '<div class="q">' + tx('rondaFin') + '</div><div class="ex">' + tx('bienDe', ok, done) + '</div><div class="hint">' + tx('tocaRepetir') + '</div>';
        card.onclick = start; q(el, 'info').textContent = ''; return;
      }
      var c = list[i];
      /* Con equivalente americano (us): la palabra suena australiana y la americana, americana. */
      var deH = colorize(obj(c)) + say(obj(c), c.us ? 'au' : '');
      var sigH = '<span class="def">' + sig(c) + '</span>' + (c.us && c.us === c.def ? say(c.us, 'us') : '') + litH(c);
      var front = dir === 0 ? sigH : deH, back = dir === 0 ? deH : sigH;
      card.onclick = function (e) { if (e.target.closest('.say')) return; flip = !flip; show(); };
      card.innerHTML = (c.img ? '<img class="fcimg" src="' + esc(c.img) + '" alt="" onerror="this.remove()">' : '') +
        (c.emo ? '<div class="emo" aria-hidden="true">' + c.emo + '</div>' : '') +
        '<div class="q' + (dir === 0 && !esDe() ? ' qdef' : '') + '">' + front + '</div>' +
        (flip
          ? '<div class="a' + (dir === 1 && !esDe() ? ' adef' : '') + '">' + back + '</div>' + tagUso(c) +
            (c.plural ? '<div class="pll">Plural: ' + colorPl(c.plural) + say(c.plural) + '</div>' : '') +
            (c.ejemplo ? '<div class="ex">' + c.ejemplo + say(c.ejemplo, c.us ? 'au' : '') + '</div>' : '') +
            (c.us && c.us !== c.def ? '<div class="en">🇺🇸 US: ' + c.us + say(c.us, 'us') + '</div>' : '') +
            (c.nota ? '<div class="nota">' + c.nota + '</div>' : '') +
            (c.en ? '<div class="en">EN ≈ ' + c.en + '</div>' : '')
          : '<div class="hint">' + tx('tocaVer') + '</div>');
      var nombre = cat === '__todas' ? tx('todas') : cat === '__fallos' ? tx('misFallos').replace('★ ', '') : cat;
      q(el, 'info').textContent = tx('infoTarjeta', nombre, i + 1, list.length, tx(dir === 0 ? 'sentido0' : 'sentido1'));
    }
    function mark(good) {
      if (i >= list.length) return;
      var c = list[i];
      done++; if (good) ok++; else list.push(c);
      Progreso.registrar(c.id, !!good, { de: sinHtml(obj(c)), es: sinHtml(sig(c)) });
      i++; flip = false; show();
    }
    q(el, 'mal').onclick = function () { mark(0); };
    q(el, 'bien').onclick = function () { mark(1); };
    q(el, 'flip').onclick = function () { if (i < list.length) { flip = !flip; show(); } };
    q(el, 'dir').onclick = function () { dir = 1 - dir; flip = false; show(); };
    onKey(el, function (e) {
      if (e.key === ' ' || e.key === 'Enter') { if (i >= list.length) start(); else { flip = !flip; show(); } return true; }
      if (e.key === 'ArrowLeft' || e.key === '1') { mark(0); return true; }
      if (e.key === 'ArrowRight' || e.key === '2') { mark(1); return true; }
    });
    start();
    return { alMostrar: bar };
  };

  /* ---------- Conjugación ----------
     datos: mod.verbos { infinitivo: {id, formas[6], tip, grupo, trampas:[índices]} }, mod.pronombres
     cfg.grupos: [['Etiqueta','grupo'], ...] */
  DRILLS.conjugacion = function (el, cfg, mod) {
    var VB = mod.verbos, PR = mod.pronombres || ['ich', 'du', 'er/sie', 'wir', 'ihr', 'sie/Sie'];
    var KEY = ['ich', 'du', 'er', 'wir', 'ihr', 'sie'];
    var verbos = Object.keys(VB);
    /* soloGrupos: sin «Todos»; empieza por el primer grupo (p. ej. M4 «Separables» sin war/hatte). */
    var sets = cfg.soloGrupos ? [] : [['Todos', verbos]];
    (cfg.grupos || []).forEach(function (g) { sets.push([g[0], verbos.filter(function (v) { return VB[v].grupo === g[1]; })]); });
    var hayTr = verbos.some(function (v) { return VB[v].trampas; });
    if (hayTr) sets.push(['⚠ Trampas', 'T']);
    function combos(s) {
      var out = [];
      if (s === 'T') verbos.forEach(function (v) { (VB[v].trampas || []).forEach(function (i) { out.push({ v: v, i: i }); }); });
      else s.forEach(function (v) { for (var i = 0; i < 6; i++) out.push({ v: v, i: i }); });
      return out;
    }
    var idDe = function (c) { return VB[c.v].id + '.' + KEY[c.i]; };
    var mazo = Mazo(combos(sets[0][1]), idDe);
    el.innerHTML = '<div class="bar" data-r="bar"></div><div class="prompt" data-r="p"></div><div class="promptsub" data-r="s"></div>' +
      inputHtml(cfg.placeholder || 'bist  /  du bist') + keysHtml() +
      '<div class="fb" data-r="f"></div><div class="row"><button class="b p" data-r="btn">' + tx('comprobar') + '</button></div>' +
      '<div class="score" data-r="sc" style="text-align:center;margin-top:9px"></div>';
    var inp = q(el, 'inp'), f = q(el, 'f'), btn = q(el, 'btn'), marcar = Marcador(q(el, 'sc'));
    var cur = null, state = 0;
    var b = q(el, 'bar');
    b.innerHTML = sets.map(function (s, i) { return '<button class="chip' + (i === 0 ? ' on' : '') + '" data-k="' + i + '">' + s[0] + '</button>'; }).join('');
    b.querySelectorAll('button').forEach(function (x) {
      x.onclick = function () {
        b.querySelectorAll('button').forEach(function (y) { y.classList.remove('on'); });
        x.classList.add('on'); mazo.cambiar(combos(sets[+x.dataset.k][1])); nuevo();
      };
    });
    function nuevo() {
      state = 0; cur = mazo.siguiente();
      q(el, 'p').innerHTML = PR[cur.i] + ' + <b class="hl">' + cur.v + '</b>';
      q(el, 's').textContent = 'Escribe el verbo (con o sin pronombre, da igual).';
      inp.value = ''; inp.className = 't'; inp.readOnly = false;
      f.textContent = ''; f.className = 'fb'; btn.textContent = tx('comprobar'); inp.focus();
    }
    function go() {
      if (state === 1) { nuevo(); return; }
      if (!inp.value.trim()) return;
      var a = VB[cur.v].formas[cur.i];
      var good = stripP(normResp(inp.value)) === norm(a);
      marcar(good); if (!good) mazo.fallo(cur);
      Progreso.registrar(idDe(cur), good, { de: PR[cur.i] + ' ' + a, es: cur.v });
      inp.className = 't ' + (good ? 'ok' : 'bad'); inp.readOnly = true;
      f.className = 'fb ' + (good ? 'ok' : 'bad');
      var tip = VB[cur.v].tip;
      f.innerHTML = (good ? tx('correcto') : tx('es', PR[cur.i] + ' ' + a)) + say(PR[cur.i].split('/')[0] + ' ' + a) + (tip ? '<small>' + tip + '</small>' : '');
      btn.textContent = tx('siguiente'); state = 1;
    }
    btn.onclick = go;
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); go(); } });
    onKey(el, function (e) { if (e.key === 'Enter') { go(); return true; } });
    tieneUmlautDe(el, inp);
    nuevo();
  };

  /* ---------- Constructor de frases ----------
     datos: mod.frases [ {id, es, de, alt:[...], foco, tip} ]; cfg.foco filtra */
  DRILLS.constructor_frases = function (el, cfg, mod) {
    var items = mod[cfg.fuente || 'frases'].filter(function (x) { return !cfg.foco || x.foco === cfg.foco; });
    var mazo = Mazo(items, function (x) { return x.id; });
    el.innerHTML = '<div class="promptsub" data-r="es" style="font-size:15px;color:var(--ink);font-weight:600"></div>' +
      '<div data-r="lit"></div><div class="slot" data-r="slot"></div><div class="pool" data-r="pool"></div><div class="fb" data-r="f"></div>' +
      '<div class="row"><button class="b" data-r="clr">' + tx('borrar') + '</button><button class="b p" data-r="btn">' + tx('comprobar') + '</button></div>' +
      '<div class="score" data-r="sc" style="text-align:center;margin-top:9px"></div>';
    var cur = null, words = [], sel = [], state = 0, punct = '', marcar = Marcador(q(el, 'sc'));
    var slot = q(el, 'slot'), pool = q(el, 'pool'), f = q(el, 'f'), btn = q(el, 'btn');
    function nuevo() {
      state = 0; sel = []; cur = mazo.siguiente();
      var m = cur.de.match(/[.?!]$/); punct = m ? m[0] : '';
      words = (punct ? cur.de.slice(0, -1) : cur.de).split(' ');
      q(el, 'es').textContent = cur.es;
      q(el, 'lit').innerHTML = litH(cur);
      var orden = words.map(function (w, i) { return i; }), mix = orden;
      for (var k = 0; k < 6 && words.length > 1; k++) { mix = shuffle(orden); if (mix.map(function (i) { return words[i]; }).join(' ') !== words.join(' ')) break; }
      pool.innerHTML = mix.map(function (i) { return '<button class="w" data-i="' + i + '">' + esc(words[i]) + '</button>'; }).join('');
      pool.querySelectorAll('.w').forEach(function (b) {
        b.onclick = function () { if (state || b.classList.contains('sel')) return; b.classList.add('sel'); sel.push(+b.dataset.i); render(); };
      });
      slot.className = 'slot'; slot.innerHTML = ''; f.textContent = ''; f.className = 'fb'; btn.textContent = tx('comprobar');
    }
    function render() {
      slot.innerHTML = sel.map(function (i, k) { return '<span class="w" data-k="' + k + '">' + esc(words[i]) + '</span>'; }).join('') +
        (sel.length && punct ? '<span class="w" style="border:none;background:none">' + punct + '</span>' : '');
      slot.querySelectorAll('[data-k]').forEach(function (s) {
        s.onclick = function () { if (state) return; var i = sel.splice(+s.dataset.k, 1)[0]; var pb = pool.querySelector('[data-i="' + i + '"]'); if (pb) pb.classList.remove('sel'); render(); };
      });
    }
    function clear() { if (state) return; sel = []; pool.querySelectorAll('.w').forEach(function (b) { b.classList.remove('sel'); }); slot.innerHTML = ''; }
    function go() {
      if (state === 1) { nuevo(); return; }
      if (!sel.length) return;
      var built = sel.map(function (i) { return words[i]; }).join(' ') + punct;
      var good = [cur.de].concat(cur.alt || []).some(function (x) { return norm(built) === norm(x); });
      marcar(good); if (!good) mazo.fallo(cur); state = 1;
      Progreso.registrar(cur.id, good, { de: cur.de, es: cur.es });
      slot.className = 'slot ' + (good ? 'ok' : 'bad');
      f.className = 'fb ' + (good ? 'ok' : 'bad');
      f.innerHTML = (good ? '✓ ' + cur.de : tx('correctoDos', cur.de)) + say(cur.de) +
        (good ? '' : '<small>' + tx('tuPusiste', esc(built)) + '</small>') + (cur.tip ? '<small>' + cur.tip + '</small>' : '');
      btn.textContent = tx('siguiente');
    }
    btn.onclick = go; q(el, 'clr').onclick = clear;
    onKey(el, function (e) {
      if (e.key === 'Enter') { go(); return true; }
      if (e.key === 'Backspace' && !state && sel.length) { var i = sel.pop(); var pb = pool.querySelector('[data-i="' + i + '"]'); if (pb) pb.classList.remove('sel'); render(); return true; }
    });
    nuevo();
  };

  /* ---------- Opción múltiple ----------
     datos: mod[cfg.fuente] [ {id, pregunta, sub, correcta, distractores, tip} ]
     cfg: fijas (opciones fijas en orden), prefijoSub, tip, malTexto, puntuar,
          espera (ms al acertar), decirPregunta, decirRespuesta, estilo */
  DRILLS.opciones = function (el, cfg, mod) {
    var items = mod[cfg.fuente || 'opciones'];
    /* cfg.soloAudio: la pregunta se oye y no se lee (se muestra al responder o con «ver texto»).
       Sin voz en el dispositivo, se muestra el texto normal. */
    var mazo = Mazo(items, function (x) { return x.id; });
    el.innerHTML = '<div class="prompt" data-r="p"' + (cfg.estilo ? ' style="' + cfg.estilo + '"' : '') + '></div>' +
      '<div class="promptsub" data-r="s"></div><div class="opts" data-r="o"></div><div class="fb" data-r="f"></div>' +
      '<div class="row" data-r="nx" style="display:none"><button class="b p">' + tx('siguiente') + '</button></div>' +
      (cfg.puntuar ? '<div class="score" data-r="sc" style="text-align:center;margin-top:9px"></div>' : '');
    var cur = null, state = 0, timer = null, marcar = Marcador(q(el, 'sc'));
    var o = q(el, 'o'), f = q(el, 'f'), nx = q(el, 'nx');
    function nuevo() {
      clearTimeout(timer); state = 0; cur = mazo.siguiente();
      var audio = cfg.soloAudio && Voz.disponible;
      var oir = sinHtml(cur.audio || cur.pregunta);
      q(el, 'p').innerHTML = audio
        ? '<button type="button" class="say bigsay" data-say="' + esc(oir) + '">🔊</button><div class="oculto-txt" data-r="txt">' + cur.pregunta + '</div>' +
          '<button type="button" class="vertxt" data-r="vt">' + (IDI.ui === 'en' ? 'show text' : 'ver texto') + '</button>'
        : cur.pregunta + (cfg.decirPregunta ? say(cur.audio || cur.pregunta) : '');
      if (audio) { q(el, 'vt').onclick = function () { q(el, 'txt').classList.remove('oculto-txt'); this.remove(); }; Voz.hablar(oir); }
      q(el, 's').textContent = cur.sub ? (cfg.prefijoSub || '') + cur.sub : '';
      var ops = cfg.fijas || shuffle([cur.correcta].concat(cur.distractores || []));
      o.innerHTML = ops.map(function (x) { return '<button class="opt" data-v="' + esc(x) + '">' + x + '</button>'; }).join('');
      o.querySelectorAll('button').forEach(function (b) { b.onclick = function () { elegir(b); }; });
      f.textContent = ''; f.className = 'fb'; nx.style.display = 'none';
    }
    function elegir(b) {
      if (state) return; state = 1;
      var good = b.dataset.v === cur.correcta;
      marcar(good); if (!good) mazo.fallo(cur);
      Progreso.registrar(cur.id, good, { de: sinHtml(cur.correcta), es: sinHtml(cur.pregunta) });
      var txt = q(el, 'txt'); if (txt) { txt.classList.remove('oculto-txt'); var vt = q(el, 'vt'); if (vt) vt.remove(); }
      o.querySelectorAll('button').forEach(function (x) { x.disabled = true; if (x.dataset.v === cur.correcta) x.classList.add('ok'); });
      if (!good) b.classList.add('bad');
      f.className = 'fb ' + (good ? 'ok' : 'bad');
      var tip = cur.tip || cfg.tip;
      f.innerHTML = (good ? tx('correcto') : (cfg.malTexto || tx('era', cur.correcta))) +
        (cfg.decirRespuesta ? say(cur.correcta) : '') + (tip ? '<small>' + tip + '</small>' : '') + litH(cur);
      if (good) timer = avanzar(true, cfg.espera, nuevo); else nx.style.display = '';
    }
    nx.querySelector('button').onclick = nuevo;
    onKey(el, function (e) {
      if (state && e.key === 'Enter') { nuevo(); return true; }
      if (!state && /^[1-9]$/.test(e.key)) { var bs = o.querySelectorAll('button'); var bb = bs[+e.key - 1]; if (bb) { elegir(bb); return true; } }
    });
    nuevo();
  };

  /* ---------- Hueco: escribir lo que falta ----------
     datos: mod[cfg.fuente || 'huecos'] [ {id, frase:'… ___ …', resp:'up' | ['up','…'], pista, tip} ]
     Vale cualquier respuesta de resp (sin mayúsculas, apóstrofos normalizados) o la frase entera.
     «Ni idea» cuenta como fallo y enseña la respuesta. */
  DRILLS.hueco = function (el, cfg, mod) {
    var items = mod[cfg.fuente || 'huecos'];
    var mazo = Mazo(items, function (x) { return x.id; });
    el.innerHTML = '<div class="prompt frase" data-r="p"></div><div class="promptsub" data-r="s"></div>' +
      inputHtml(cfg.placeholder || '…') + keysHtml() +
      '<div class="fb" data-r="f"></div><div class="row"><button class="b" data-r="nada">' + tx('niIdea') + '</button><button class="b p" data-r="btn">' + tx('comprobar') + '</button></div>' +
      '<div class="score" data-r="sc" style="text-align:center;margin-top:9px"></div>';
    var inp = q(el, 'inp'), f = q(el, 'f'), btn = q(el, 'btn'), nada = q(el, 'nada'), marcar = Marcador(q(el, 'sc')), cur = null, state = 0;
    var resps = function (c) { return [].concat(c.resp); };
    var lleno = function (c, r) { return c.frase.replace('___', '<b class="hl">' + r + '</b>'); };
    function nuevo() {
      state = 0; cur = mazo.siguiente();
      q(el, 'p').innerHTML = cur.frase.replace('___', '<span class="gap">&nbsp;?&nbsp;</span>');
      q(el, 's').innerHTML = cur.pista || cfg.sub || '';
      inp.value = ''; inp.className = 't'; inp.readOnly = false;
      f.textContent = ''; f.className = 'fb'; btn.textContent = tx('comprobar'); nada.style.visibility = ''; inp.focus();
    }
    function go(rendirse) {
      if (state === 1) { nuevo(); return; }
      if (!rendirse && !inp.value.trim()) return;
      var v = normResp(inp.value);
      var good = !rendirse && resps(cur).some(function (r) { return v === normResp(r) || v === normResp(sinHtml(cur.frase.replace('___', r))); });
      marcar(good); if (!good) mazo.fallo(cur); state = 1;
      var frase = lleno(cur, resps(cur)[0]);
      Progreso.registrar(cur.id, good, { de: sinHtml(frase), es: cur.pista ? sinHtml(cur.pista) : '' });
      inp.className = 't ' + (good ? 'ok' : 'bad'); inp.readOnly = true;
      f.className = 'fb ' + (good ? 'ok' : 'bad');
      var otras = resps(cur).slice(1);
      f.innerHTML = (good ? '✓ ' : '✗ ') + frase + say(frase) +
        (otras.length ? '<small>' + tx('tambien') + otras.join(' · ') + '</small>' : '') + (cur.tip ? '<small>' + cur.tip + '</small>' : '');
      btn.textContent = tx('siguiente'); nada.style.visibility = 'hidden';
    }
    btn.onclick = function () { go(false); };
    nada.onclick = function () { go(true); };
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); go(false); } });
    onKey(el, function (e) { if (e.key === 'Enter') { go(false); return true; } });
    tieneUmlautDe(el, inp);
    nuevo();
  };

  /* ---------- Producir: situación → lo dices tú → ver respuesta → autoevaluarte ----------
     datos: mod[cfg.fuente || 'producir'] [ {id, pregunta, sub, respuesta, alt:[…], tip} ]
     Para lo que no se puede corregir solo (registro, reformular, reaccionar). */
  DRILLS.producir = function (el, cfg, mod) {
    var items = mod[cfg.fuente || 'producir'];
    var mazo = Mazo(items, function (x) { return x.id; });
    el.innerHTML = '<div class="prompt frase" data-r="p"></div><div class="promptsub" data-r="s"></div>' +
      (cfg.grabar ? '<div data-r="gr"></div>' : '') +
      '<div class="resp" data-r="r" style="display:none"></div>' +
      '<div class="row" data-r="r1"><button class="b p" data-r="rev">' + tx('revelar') + '</button></div>' +
      '<div class="row" data-r="r2" style="display:none"><button class="b r" data-r="mal">' + tx('casi') + '</button><button class="b g" data-r="bien">' + tx('loDije') + '</button></div>' +
      '<div class="score" data-r="sc" style="text-align:center;margin-top:9px"></div>';
    var cur = null, state = 0, marcar = Marcador(q(el, 'sc')), r = q(el, 'r'), veces = 0;
    function nuevo() {
      state = 0; cur = mazo.siguiente();
      /* decirPregunta: la pregunta está en el idioma que estudias → 🔊, y suena sola desde la 2.ª. */
      q(el, 'p').innerHTML = cur.pregunta + (cfg.decirPregunta ? say(cur.pregunta) : '');
      if (cfg.decirPregunta && veces++) Voz.hablar(sinHtml(cur.pregunta));
      if (cfg.grabar) grabadora(q(el, 'gr'));
      q(el, 's').innerHTML = cur.sub || cfg.sub || tx('producirSub');
      r.style.display = 'none'; r.innerHTML = '';
      q(el, 'r1').style.display = ''; q(el, 'r2').style.display = 'none';
    }
    function revelar() {
      if (state) return; state = 1;
      r.innerHTML = '<div class="modelo">' + cur.respuesta + say(cur.respuesta) + '</div>' +
        (cur.alt && cur.alt.length ? '<div class="alt">' + tx('tambien') + cur.alt.map(function (a) { return '<span>' + a + say(a) + '</span>'; }).join(' · ') + '</div>' : '') +
        (cur.tip ? '<div class="nota">' + cur.tip + '</div>' : '');
      r.style.display = ''; q(el, 'r1').style.display = 'none'; q(el, 'r2').style.display = '';
    }
    function mark(good) {
      if (state !== 1) return; state = 2;
      marcar(good); if (!good) mazo.fallo(cur);
      Progreso.registrar(cur.id, good, { de: sinHtml(cur.respuesta), es: sinHtml(cur.pregunta) });
      nuevo();
    }
    q(el, 'rev').onclick = revelar;
    q(el, 'mal').onclick = function () { mark(false); };
    q(el, 'bien').onclick = function () { mark(true); };
    onKey(el, function (e) {
      if (state === 0 && (e.key === 'Enter' || e.key === ' ')) { revelar(); return true; }
      if (state === 1 && (e.key === '1' || e.key === 'ArrowLeft')) { mark(false); return true; }
      if (state === 1 && (e.key === '2' || e.key === 'ArrowRight' || e.key === 'Enter')) { mark(true); return true; }
    });
    nuevo();
  };

  /* ---------- Grabadora: grabarte y escucharte (solo https + navegador con micrófono) ----------
     Para hablar en voz alta de verdad: grabas tu respuesta, la oyes y la comparas con el modelo.
     Sin soporte (file://, navegador viejo) no se muestra nada. */
  var puedeGrabar = function () { return !!(window.isSecureContext && navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder); };
  function grabadora(host) {
    if (!host) return;
    if (!puedeGrabar()) { host.innerHTML = ''; return; }
    host.innerHTML = '<div class="grab"><button type="button" class="b" data-r="g">' + tx('grabar') + '</button><audio data-r="au" controls style="display:none"></audio></div>';
    var b = q(host, 'g'), au = q(host, 'au'), rec = null, trozos = [], stream = null;
    b.onclick = function () {
      if (rec && rec.state === 'recording') { rec.stop(); return; }
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function (s) {
        stream = s; trozos = [];
        rec = new MediaRecorder(s);
        rec.ondataavailable = function (e) { if (e.data && e.data.size) trozos.push(e.data); };
        rec.onstop = function () {
          stream.getTracks().forEach(function (t) { t.stop(); });
          au.src = URL.createObjectURL(new Blob(trozos, { type: rec.mimeType || 'audio/mp4' }));
          au.style.display = ''; b.textContent = tx('grabarOtra'); b.classList.remove('rec');
        };
        rec.start(); b.textContent = tx('grabando'); b.classList.add('rec');
      }, function () { host.innerHTML = '<p class="note">' + tx('sinMic') + '</p>'; });
    };
  }

  /* ---------- Pares: equivalencias de vocabulario (generativo) ----------
     Usa los ítems de mod.vocabulario que tengan campo 'us' (equivalente americano).
     Dos sentidos: US → AU y AU → US. ids: <id>.us2au / <id>.au2us */
  DRILLS.pares = function (el, cfg, mod) {
    var V = mod.vocabulario, todos = [];
    Object.keys(V).forEach(function (k) { V[k].forEach(function (c) { if (c.us) todos.push(c); }); });
    var modos = [{ nombre: '🇺🇸 → 🇦🇺', d: 0 }, { nombre: '🇦🇺 → 🇺🇸', d: 1 }], modo = modos[0];
    el.innerHTML = '<div class="bar" data-r="bar"></div><div class="prompt" data-r="p"></div><div class="promptsub" data-r="s"></div>' +
      '<div class="opts" data-r="o"></div><div class="fb" data-r="f"></div>' +
      '<div class="row" data-r="nx" style="display:none"><button class="b p">' + tx('siguiente') + '</button></div>' +
      '<div class="score" data-r="sc" style="text-align:center;margin-top:9px"></div>';
    var cur = null, state = 0, timer = null, o = q(el, 'o'), f = q(el, 'f'), nx = q(el, 'nx'), marcar = Marcador(q(el, 'sc'));
    var mazo = Mazo(todos, function (c) { return c.id + (modo.d ? '.au2us' : '.us2au'); });
    var b = q(el, 'bar');
    b.innerHTML = modos.map(function (m, i) { return '<button class="chip' + (i === 0 ? ' on' : '') + '" data-k="' + i + '">' + m.nombre + '</button>'; }).join('');
    b.querySelectorAll('button').forEach(function (x) {
      x.onclick = function () { b.querySelectorAll('button').forEach(function (y) { y.classList.remove('on'); }); x.classList.add('on'); modo = modos[+x.dataset.k]; mazo.cambiar(todos); nuevo(); };
    });
    var campo = function (c) { return modo.d ? c.us : c.t; };
    function nuevo() {
      clearTimeout(timer); state = 0; cur = mazo.siguiente();
      q(el, 'p').innerHTML = modo.d ? '🇦🇺 ' + cur.t + say(cur.t, 'au') : '🇺🇸 ' + cur.us + say(cur.us, 'us');
      q(el, 's').textContent = modo.d ? 'What would an American call it?' : 'What do Aussies call it?';
      var vistos = {}; vistos[campo(cur)] = 1;
      var otros = shuffle(todos).filter(function (c) { var v = campo(c); if (vistos[v]) return false; vistos[v] = 1; return true; }).slice(0, 3);
      o.innerHTML = shuffle([cur].concat(otros)).map(function (c) { return '<button class="opt" data-v="' + esc(campo(c)) + '">' + campo(c) + '</button>'; }).join('');
      o.querySelectorAll('button').forEach(function (x) { x.onclick = function () { elegir(x); }; });
      f.textContent = ''; f.className = 'fb'; nx.style.display = 'none';
    }
    function elegir(btn) {
      if (state) return; state = 1;
      var good = btn.dataset.v === campo(cur);
      marcar(good); if (!good) mazo.fallo(cur);
      Progreso.registrar(cur.id + (modo.d ? '.au2us' : '.us2au'), good, { de: sinHtml(cur.t), es: 'US: ' + sinHtml(cur.us) });
      o.querySelectorAll('button').forEach(function (x) { x.disabled = true; if (x.dataset.v === campo(cur)) x.classList.add('ok'); });
      if (!good) btn.classList.add('bad');
      f.className = 'fb ' + (good ? 'ok' : 'bad');
      f.innerHTML = (good ? '✓ ' : '✗ ') + '🇺🇸 ' + cur.us + say(cur.us, 'us') + ' = 🇦🇺 <b>' + cur.t + '</b>' + say(cur.t, 'au') +
        (cur.ejemplo ? '<small>' + cur.ejemplo + say(cur.ejemplo, 'au') + '</small>' : '') + (cur.nota ? '<small>' + cur.nota + '</small>' : '');
      if (good) timer = avanzar(true, 1700, nuevo); else nx.style.display = '';
    }
    nx.querySelector('button').onclick = nuevo;
    onKey(el, function (e) {
      if (state && e.key === 'Enter') { nuevo(); return true; }
      if (!state && /^[1-4]$/.test(e.key)) { var bb = o.querySelectorAll('button')[+e.key - 1]; if (bb) { elegir(bb); return true; } }
    });
    nuevo();
  };

  /* ---------- Números (generativo) ----------
     cfg.modos: [ {nombre, min, max, redondo} | {nombre, tipo:'precio'} ]
     cfg.escuchar: {min, max}  → modo "oír y escribir la cifra" (solo si hay voz) */
  DRILLS.numeros = function (el, cfg) {
    var modos = (cfg.modos || [{ nombre: '0–100', min: 0, max: 100 }]).slice();
    if (cfg.escuchar) modos.push({ nombre: '🔊 Escuchar', tipo: 'oir', min: cfg.escuchar.min, max: cfg.escuchar.max, redondo: cfg.escuchar.redondo, clase: 'say-only' });
    var modo = modos[0];
    el.innerHTML = (modos.length > 1 ? '<div class="bar" data-r="bar"></div>' : '') +
      '<div class="prompt" data-r="p" style="font-size:44px"></div><div class="promptsub" data-r="s"></div>' +
      inputHtml('escribe el número…') + '<div data-r="kb">' + keysHtml() + '</div>' +
      '<div class="fb" data-r="f"></div><div class="row"><button class="b p" data-r="btn">' + tx('comprobar') + '</button></div>' +
      '<div class="score" data-r="sc" style="text-align:center;margin-top:9px"></div>';
    var inp = q(el, 'inp'), f = q(el, 'f'), btn = q(el, 'btn'), marcar = Marcador(q(el, 'sc'));
    var cur = null, state = 0;
    if (modos.length > 1) {
      var b = q(el, 'bar');
      b.innerHTML = modos.map(function (m, i) { return '<button class="chip' + (i === 0 ? ' on' : '') + (m.clase ? ' ' + m.clase : '') + '" data-k="' + i + '">' + m.nombre + '</button>'; }).join('');
      b.querySelectorAll('button').forEach(function (x) {
        x.onclick = function () { b.querySelectorAll('button').forEach(function (y) { y.classList.remove('on'); }); x.classList.add('on'); modo = modos[+x.dataset.k]; nuevo(); };
      });
    }
    function gen(m) {
      var min = m.min, max = m.max, n;
      if (max / Math.max(min, 1) > 200) n = Math.exp(Math.log(Math.max(min, 1)) + Math.random() * (Math.log(max + 1) - Math.log(Math.max(min, 1))));
      else n = min + Math.random() * (max - min + 1);
      n = Math.floor(n);
      if (m.redondo && n > 1000 && Math.random() < 0.75) { var sig = pick([1, 2, 2, 3, 3]), p = Math.pow(10, Math.max(0, String(n).length - sig)); n = Math.round(n / p) * p; }
      if (max >= 1000000 && Math.random() < 0.04) n = 1000000;
      return Math.max(min, Math.min(max, n));
    }
    function precio() {
      var e = pick([1, 2, 3, 5, 9, 12, 15, 19, 20, 25, 29, 39, 45, 49, 59, 79, 99, 120, 149, 199, 250, 349, 450, 799, 999].concat([Math.floor(2 + Math.random() * 98)]));
      var c = pick([0, 0, 10, 20, 25, 49, 50, 50, 75, 79, 90, 95, 99, 99, 99, Math.floor(10 + Math.random() * 90)]);
      return { e: e, c: c };
    }
    function precioDe(p) {
      var e = num2de(p.e).replace(/eins$/, 'ein');
      return e + ' Euro' + (p.c ? ' ' + num2de(p.c) : '');
    }
    function nuevo() {
      state = 0;
      inp.value = ''; inp.className = 't'; inp.readOnly = false;
      f.textContent = ''; f.className = 'fb'; btn.textContent = tx('comprobar');
      var P = q(el, 'p'), S = q(el, 's');
      q(el, 'kb').style.display = modo.tipo === 'oir' ? 'none' : '';
      inp.setAttribute('inputmode', modo.tipo === 'oir' ? 'numeric' : 'text');
      if (modo.tipo === 'precio') {
        cur = precio();
        P.textContent = cur.e + ',' + (cur.c < 10 ? '0' : '') + cur.c + ' €';
        S.textContent = 'Escríbelo como se dice: «… Euro …».';
        inp.placeholder = 'neunzehn Euro neunundneunzig';
      } else if (modo.tipo === 'oir') {
        cur = gen(modo);
        P.innerHTML = '<button type="button" class="say bigsay" data-say="' + cur + '">🔊</button>';
        S.textContent = 'Escucha y escribe la cifra (toca 🔊 otra vez para oírlo más lento).';
        inp.placeholder = '123';
        Voz.hablar(String(cur));
      } else {
        cur = gen(modo);
        P.textContent = fmtNum(cur);
        S.textContent = '';
        inp.placeholder = 'escribe el número…';
      }
      inp.focus();
    }
    function go() {
      if (state === 1) { nuevo(); return; }
      if (!inp.value.trim()) return;
      var good, de, pista = '', id;
      if (modo.tipo === 'precio') {
        de = precioDe(cur);
        var v = normNum(inp.value), e1 = normNum(num2de(cur.e).replace(/eins$/, 'ein')), e2 = normNum(num2de(cur.e)), c = cur.c ? normNum(num2de(cur.c)) : '';
        good = [e1, e2].some(function (e) { return v === e + 'euro' + c || v === e + c || (c && v === e + 'komma' + c); });
        pista = 'Se dice: euros + «Euro» + céntimos. 19,99 € = neunzehn Euro neunundneunzig.';
        id = 'gen.precio';
      } else if (modo.tipo === 'oir') {
        de = num2de(cur);
        good = inp.value.replace(/[^\d]/g, '') === String(cur);
        id = 'gen.oir.' + cur;
        pista = fmtNum(cur) + ' = ' + numPartes(cur).join('·');
      } else {
        de = num2de(cur);
        var vv = normNum(inp.value), a = normNum(de);
        good = vv === a || (cur === 1000000 && (vv === 'million' || vv === 'einmillion'));
        id = 'gen.num.' + cur;
        if (cur > 100) pista = 'Por partes: ' + numPartes(cur).join('·') + '. Todo junto, sin espacios.';
        else if (cur > 20 && cur % 10 !== 0) pista = 'Recuerda: primero la unidad, luego «und», luego la decena.';
      }
      marcar(good); state = 1;
      Progreso.registrar(id, good, { de: de, es: modo.tipo === 'precio' ? 'precio' : String(cur) });
      inp.className = 't ' + (good ? 'ok' : 'bad'); inp.readOnly = true;
      f.className = 'fb ' + (good ? 'ok' : 'bad');
      var spoken = modo.tipo === 'precio' ? de : String(cur);
      f.innerHTML = (good ? '✓ ' + de : tx('es', de)) + say(spoken) + (!good && pista ? '<small>' + pista + '</small>' : '');
      btn.textContent = tx('siguiente');
    }
    btn.onclick = go;
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); go(); } });
    onKey(el, function (e) { if (e.key === 'Enter') { go(); return true; } });
    tieneUmlautDe(el, inp);
    nuevo();
  };

  /* ---------- Alfabeto (no necesita datos) ---------- */
  var ABC = [['A', 'a'], ['B', 'be'], ['C', 'tse'], ['D', 'de'], ['E', 'e'], ['F', 'ef'], ['G', 'gue'], ['H', 'ha'], ['I', 'i'], ['J', 'iot'], ['K', 'ka'], ['L', 'el'], ['M', 'em'], ['N', 'en'], ['O', 'o'], ['P', 'pe'], ['Q', 'ku'], ['R', 'er'], ['S', 'es'], ['T', 'te'], ['U', 'u'], ['V', 'fau'], ['W', 've'], ['X', 'iks'], ['Y', 'ípsilon'], ['Z', 'tset'], ['Ä', 'e larga'], ['Ö', 'ö'], ['Ü', 'ü'], ['ß', 'estsét']];
  var TRICKY = ['C', 'G', 'J', 'Q', 'V', 'W', 'Y', 'Z', 'ß'];
  DRILLS.alfabeto_tabla = function (el) {
    el.innerHTML = '<div class="abc">' + ABC.map(function (x) {
      return '<div data-say="' + x[0] + '"' + (TRICKY.indexOf(x[0]) >= 0 ? ' style="border-color:var(--acc);background:var(--accbg)"' : '') + '><b>' + x[0] + '</b><span>' + x[1] + '</span></div>';
    }).join('') + '</div><p class="note say-only" style="margin:8px 0 0">Toca una letra para oírla.</p>';
  };
  DRILLS.alfabeto_quiz = function (el) {
    el.innerHTML = '<div class="prompt" data-r="p" style="font-size:40px"></div><div class="promptsub">¿Cómo se pronuncia esta letra?</div><div class="opts" data-r="o"></div><div class="fb" data-r="f"></div>';
    var cur = null, o = q(el, 'o'), f = q(el, 'f'), state = 0, timer = null;
    var mazo = Mazo(ABC, function (x) { return 'gen.abc.' + x[0]; });
    function nuevo() {
      clearTimeout(timer); state = 0; cur = mazo.siguiente();
      q(el, 'p').innerHTML = cur[0] + say(cur[0]);
      var wrong = shuffle(ABC.filter(function (x) { return x[0] !== cur[0]; })).slice(0, 3);
      o.innerHTML = shuffle([cur].concat(wrong)).map(function (x) { return '<button class="opt" data-v="' + x[1] + '">' + x[1] + '</button>'; }).join('');
      o.querySelectorAll('button').forEach(function (b) { b.onclick = function () { elegir(b); }; });
      f.textContent = '';
    }
    function elegir(b) {
      if (state) return; state = 1;
      var good = b.dataset.v === cur[1];
      if (!good) mazo.fallo(cur);
      Progreso.registrar('gen.abc.' + cur[0], good, { de: cur[0], es: cur[1] });
      o.querySelectorAll('button').forEach(function (x) { x.disabled = true; if (x.dataset.v === cur[1]) x.classList.add('ok'); });
      if (!good) b.classList.add('bad');
      f.className = 'fb ' + (good ? 'ok' : 'bad');
      f.textContent = good ? '✓' : '✗ ' + cur[0] + ' = ' + cur[1];
      timer = setTimeout(nuevo, good ? 1400 : 2200);
    }
    onKey(el, function (e) { if (!state && /^[1-4]$/.test(e.key)) { elegir(o.querySelectorAll('button')[+e.key - 1]); return true; } });
    nuevo();
  };

  /* ---------- Artículos y casos (generativo desde el vocabulario) ----------
     Usa los sustantivos de mod.vocabulario con genero der/die/das y plural.
     cfg.plantillas: frases con ___ y {N}. cfg.modos: chips. */
  var ART = {
    nom: { def: { der: 'der', die: 'die', das: 'das', pl: 'die' }, indef: { der: 'ein', die: 'eine', das: 'ein', pl: '—' }, neg: { der: 'kein', die: 'keine', das: 'kein', pl: 'keine' } },
    akk: { def: { der: 'den', die: 'die', das: 'das', pl: 'die' }, indef: { der: 'einen', die: 'eine', das: 'ein', pl: '—' }, neg: { der: 'keinen', die: 'keine', das: 'kein', pl: 'keine' } }
  };
  var OPC = { def: ['der', 'die', 'das', 'den'], indef: ['ein', 'eine', 'einen', '—'], neg: ['kein', 'keine', 'keinen'] };
  var GEN_ES = { der: 'masculino', die: 'femenino', das: 'neutro', pl: 'plural' };
  var TIPO_ES = { def: 'definido (el/la)', indef: 'indefinido (un/una)', neg: 'negativo (ningún/no…)' };
  function sustantivo(c) { return c.de.replace(/^(der|die|das)\s+/, ''); }
  function sustPlural(c) { return c.plural.replace(/^die\s+/, ''); }
  function porque(caso, tipo, g) {
    if (g === 'pl' && tipo === 'indef') return 'En plural no existe «ein»: va sin artículo. (Das sind Termine. / Ich habe Stifte.)';
    if (g === 'pl') return 'Plural: siempre «die» / «keine», en nominativo y en acusativo.';
    if (caso === 'akk' && g === 'der') return 'Acusativo + masculino → der→<b>den</b>, ein→<b>einen</b>, kein→<b>keinen</b>. Es el ÚNICO que cambia.';
    if (caso === 'akk') return 'Femenino y neutro no cambian en acusativo: igual que en nominativo.';
    return 'Nominativo (sujeto, «Das ist…»): der/die/das · ein/eine/ein · kein/keine/kein.';
  }
  DRILLS.articulos = function (el, cfg, mod) {
    /* Entran los sustantivos con género. Sin plural → nunca plantillas .pl; incontable → nunca indef (ein Käse);
       plantilla.cats → solo sustantivos de esas categorías del vocabulario. */
    var nouns = [], catDe = {};
    Object.keys(mod.vocabulario).forEach(function (k) {
      mod.vocabulario[k].forEach(function (c) {
        if (/^(der|die|das)$/.test(c.genero || '') && (c.plural || cfg.sinPluralVale) && !c.sinArticulos) { nouns.push(c); catDe[c.id] = k; }
      });
    });
    var P = cfg.plantillas;
    var modos = cfg.modos;
    var modo = modos[0];
    el.innerHTML = '<div class="bar" data-r="bar"></div><div class="prompt" data-r="p" style="font-size:21px;line-height:1.5"></div>' +
      '<div class="promptsub" data-r="s"></div><div class="opts grid" data-r="o"></div><div class="fb" data-r="f"></div>' +
      '<div class="row" data-r="nx" style="display:none"><button class="b p">' + tx('siguiente') + '</button></div>' +
      '<div class="score" data-r="sc" style="text-align:center;margin-top:9px"></div>';
    var cur = null, state = 0, timer = null, o = q(el, 'o'), f = q(el, 'f'), nx = q(el, 'nx'), marcar = Marcador(q(el, 'sc'));
    var b = q(el, 'bar');
    b.innerHTML = modos.map(function (m, i) { return '<button class="chip' + (i === 0 ? ' on' : '') + '" data-k="' + i + '">' + m.nombre + '</button>'; }).join('');
    b.querySelectorAll('button').forEach(function (x) {
      x.onclick = function () { b.querySelectorAll('button').forEach(function (y) { y.classList.remove('on'); }); x.classList.add('on'); modo = modos[+x.dataset.k]; nuevo(); };
    });
    var mazo = Mazo(nouns, function (c) { return c.id + '.art'; });
    /* modo: {casos:['nom','akk'], conPron, pron (solo pronombres), solo:'trampas'} */
    function plantilla(c) {
      var cands = P.filter(function (p) {
        if (p.pl && !c.plural) return false;
        if (p.tipo === 'indef' && c.incontable) return false;
        if (p.cats && p.cats.indexOf(catDe[c.id]) < 0) return false;
        if (modo.pron) return p.tipo === 'pron';
        if (p.tipo === 'pron') return !!modo.conPron;
        if (modo.casos.indexOf(p.caso) < 0) return false;
        if (modo.solo === 'trampas') return (p.caso === 'akk' && c.genero === 'der' && !p.pl) || (p.pl && p.tipo !== 'def');
        return true;
      });
      if (!cands.length) return null;
      var pl = cands.filter(function (p) { return p.pl; }), sg = cands.filter(function (p) { return !p.pl; });
      var probPl = modo.solo === 'trampas' ? 0.5 : 0.25;
      if (pl.length && sg.length) return pick(Math.random() < probPl ? pl : sg);
      return pick(cands);
    }
    function nuevo() {
      clearTimeout(timer); state = 0;
      var c, p, guard = 0;
      do { c = mazo.siguiente(); p = plantilla(c); } while (!p && ++guard < 50);
      var g = p.pl ? 'pl' : c.genero;
      var N = p.pl ? sustPlural(c) : sustantivo(c);
      var resp, ops;
      if (p.tipo === 'pron') { resp = { der: 'er', die: 'sie', das: 'es', pl: 'sie' }[g]; ops = ['er', 'es', 'sie']; }
      else { resp = ART[p.caso][p.tipo][g]; ops = OPC[p.tipo]; }
      var inicio = /(^|— )___/.test(p.t);
      cur = { c: c, p: p, g: g, N: N, resp: resp, inicio: inicio, id: c.id + '.' + (p.tipo === 'pron' ? 'pron' : 'art.' + p.caso + '.' + p.tipo + (p.pl ? '.pl' : '')) };
      var frase = p.t.replace('{N}', N).replace('{Nart}', ART.nom.def[c.genero] + ' ' + sustantivo(c));
      q(el, 'p').innerHTML = frase.replace('___', '<span class="gap">&nbsp;?&nbsp;</span>');
      q(el, 's').innerHTML = (p.tipo === 'pron' ? 'Pronombre: ¿er, es o sie?' : '<b>' + (p.caso === 'akk' ? 'Akkusativ' : 'Nominativ') + '</b> · artículo ' + TIPO_ES[p.tipo]) +
        ' · <i>' + (p.pl ? c.es + ' (plural)' : c.es) + '</i>' + (p.es ? '<br>' + p.es : '');
      o.innerHTML = ops.map(function (x) { return '<button class="opt" data-v="' + x + '">' + (inicio ? cap(x) : x) + (x === '—' ? ' <small>(sin artículo)</small>' : '') + '</button>'; }).join('');
      o.querySelectorAll('button').forEach(function (x) { x.onclick = function () { elegir(x); }; });
      f.textContent = ''; f.className = 'fb'; nx.style.display = 'none';
    }
    function elegir(btn) {
      if (state) return; state = 1;
      var good = btn.dataset.v === cur.resp;
      marcar(good); if (!good) mazo.fallo(cur.c);
      var p = cur.p, c = cur.c;
      var art = cur.resp === '—' ? '' : cur.resp + ' ';
      var lleno = p.t.replace('{N}', cur.N).replace('{Nart}', ART.nom.def[c.genero] + ' ' + sustantivo(c)).replace('___ ', art ? '<b class="hl">' + (cur.inicio ? cap(art) : art) + '</b>' : '').replace('___', '<b class="hl">' + (cur.inicio ? cap(cur.resp) : cur.resp) + '</b>');
      var hablado = sinHtml(lleno);
      Progreso.registrar(cur.id, good, { de: hablado, es: (p.tipo === 'pron' ? 'pronombre' : (p.caso === 'akk' ? 'Akkusativ ' : 'Nominativ ') + p.tipo) + ' · ' + c.es });
      o.querySelectorAll('button').forEach(function (x) { x.disabled = true; if (x.dataset.v === cur.resp) x.classList.add('ok'); });
      if (!good) btn.classList.add('bad');
      var palabra = p.pl ? colorPl(c.plural) : colorize(c.de);
      var exp = p.tipo === 'pron'
        ? '«' + (p.pl ? c.plural : c.de) + '» → ' + { der: 'er', die: 'sie', das: 'es', pl: 'sie' }[cur.g] + '. El pronombre sigue al artículo, no a si es cosa o persona.'
        : porque(p.caso, p.tipo, cur.g);
      f.className = 'fb ' + (good ? 'ok' : 'bad');
      f.innerHTML = (good ? '✓ ' : '✗ ') + lleno + say(hablado) +
        '<small>' + palabra + ' · ' + GEN_ES[cur.g] + (p.tipo === 'pron' ? '' : ' · ' + (p.caso === 'akk' ? 'Akkusativ' : 'Nominativ')) + '</small><small>' + exp + '</small>';
      if (good) timer = avanzar(true, 1500, nuevo); else nx.style.display = '';
    }
    nx.querySelector('button').onclick = nuevo;
    onKey(el, function (e) {
      if (state && e.key === 'Enter') { nuevo(); return true; }
      if (!state && /^[1-4]$/.test(e.key)) { var bb = o.querySelectorAll('button')[+e.key - 1]; if (bb) { elegir(bb); return true; } }
    });
    nuevo();
  };

  /* ---------- Plurales (flashcard con escritura) ----------
     Usa los sustantivos de mod.vocabulario que tengan 'plural'. */
  function clasePlural(sg, pl) {
    var s = sg.replace(/^(der|die|das)\s+/, ''), p = pl.replace(/^die\s+/, '');
    var base = function (x) { return x.toLowerCase().replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u'); };
    var uml = /[äöü]/i.test(p) && base(p) !== p.toLowerCase() && !/[äöü]/i.test(s);
    var suf = base(p).indexOf(base(s)) === 0 ? p.slice(s.length) : '?';
    var u = uml ? '¨' : '';
    if (suf === '') return ['-' + (u ? ' / ¨' : ''), 'No cambia' + (u ? ' (solo Umlaut)' : '') + '. Típico de masculinos/neutros en -er, -el, -en: der Drucker → die Drucker.'];
    if (suf === 'n' || suf === 'en') return ['-(e)n', 'Casi todos los femeninos hacen el plural en -(e)n: die Lampe → die Lampen.'];
    if (suf === 's') return ['-s', 'Palabras extranjeras o que acaban en vocal: das Sofa → die Sofas, der Laptop → die Laptops.'];
    if (suf === 'e') return [u ? '¨e' : '-e', 'Muchos masculinos/neutros de una sílaba → -e' + (u ? ', a veces con Umlaut: der Stuhl → die Stühle.' : ': der Tisch → die Tische.')];
    if (suf === 'er') return [u ? '¨er' : '-er', '-er, con Umlaut si la vocal puede llevarlo: das Buch → die Bücher.'];
    return ['', ''];
  }
  DRILLS.plurales = function (el, cfg, mod) {
    var V = mod.vocabulario, cats = Object.keys(V).filter(function (k) { return V[k].some(function (c) { return c.plural; }); });
    var todos = function () { return cats.reduce(function (a, k) { return a.concat(V[k].filter(function (c) { return c.plural; })); }, []); };
    var mazo = Mazo(todos(), function (c) { return c.id + '.plural'; });
    el.innerHTML = '<div class="bar" data-r="bar"></div><div class="prompt" data-r="p"></div><div class="promptsub" data-r="s"></div>' +
      inputHtml('die …') + keysHtml() + '<div class="fb" data-r="f"></div><div class="row"><button class="b p" data-r="btn">' + tx('comprobar') + '</button></div>' +
      '<div class="score" data-r="sc" style="text-align:center;margin-top:9px"></div>';
    var inp = q(el, 'inp'), f = q(el, 'f'), btn = q(el, 'btn'), marcar = Marcador(q(el, 'sc')), cur = null, state = 0;
    var b = q(el, 'bar'), chips = [['__todas', 'Todas']].concat(cats.map(function (k) { return [k, k]; }));
    b.innerHTML = chips.map(function (x, i) { return '<button class="chip' + (i === 0 ? ' on' : '') + '" data-c="' + esc(x[0]) + '">' + x[1] + '</button>'; }).join('');
    b.querySelectorAll('button').forEach(function (x) {
      x.onclick = function () {
        b.querySelectorAll('button').forEach(function (y) { y.classList.remove('on'); }); x.classList.add('on');
        mazo.cambiar(x.dataset.c === '__todas' ? todos() : V[x.dataset.c].filter(function (c) { return c.plural; })); nuevo();
      };
    });
    function nuevo() {
      state = 0; cur = mazo.siguiente();
      q(el, 'p').innerHTML = colorize(cur.de) + say(cur.de);
      q(el, 's').innerHTML = cur.es + ' · escribe el plural (con o sin «die»)';
      inp.value = ''; inp.className = 't'; inp.readOnly = false; f.textContent = ''; f.className = 'fb'; btn.textContent = tx('comprobar'); inp.focus();
    }
    function go() {
      if (state === 1) { nuevo(); return; }
      if (!inp.value.trim()) return;
      var v = normResp(inp.value).replace(/^die\s+/, ''), a = norm(cur.plural).replace(/^die\s+/, '');
      var alt = (cur.pluralAlt || []).map(function (x) { return norm(x).replace(/^die\s+/, ''); });
      var good = v === a || alt.indexOf(v) >= 0;
      marcar(good); if (!good) mazo.fallo(cur); state = 1;
      Progreso.registrar(cur.id + '.plural', good, { de: cur.de + ' → ' + cur.plural, es: 'plural · ' + cur.es });
      var cl = clasePlural(cur.de, cur.plural);
      inp.className = 't ' + (good ? 'ok' : 'bad'); inp.readOnly = true;
      f.className = 'fb ' + (good ? 'ok' : 'bad');
      f.innerHTML = (good ? '✓ ' : '✗ Es ') + '<b>' + colorPl(cur.plural) + '</b>' + say(cur.de + ', ' + cur.plural) +
        (cl[0] ? '<small>Tipo ' + cl[0] + ' · ' + cl[1] + '</small>' : '');
      btn.textContent = tx('siguiente');
    }
    btn.onclick = go;
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); go(); } });
    onKey(el, function (e) { if (e.key === 'Enter') { go(); return true; } });
    tieneUmlautDe(el, inp);
    nuevo();
  };

  /* ---------- Speaking ----------
     datos: mod.speaking { fichaTitulo, fichaNota, ficha:[html], aviso, dialogoNota,
            dialogos:[{titulo, lineas:[{rol, linea}]}], rescate:[{de, es}], promptIA } */
  DRILLS.speaking = function (el, cfg, mod) {
    var S = mod.speaking, h = '';
    if (S.ficha) {
      h += '<div class="card"><h2>' + (S.fichaTitulo || tx('fichaTit')) + '</h2>' +
        (S.fichaNota ? '<p class="note">' + S.fichaNota + '</p>' : '') +
        '<div class="mine">' + S.ficha.map(function (l) { return '<div class="ln">' + l + say(l) + '</div>'; }).join('') + '</div>' +
        (S.aviso ? '<div class="warn">' + S.aviso + '</div>' : '') + '</div>';
    }
    if (S.dialogos) {
      h += '<div class="card"><h2>' + (S.dialogoTitulo || tx('dialogoTit')) + '</h2>' +
        (S.dialogoNota ? '<p class="note">' + S.dialogoNota + '</p>' : '') +
        '<div class="bar" data-r="roles"><button class="chip on" data-rol="">' + tx('leerTodo') + '</button><button class="chip" data-rol="A">' + tx('ensayoA') + '</button><button class="chip" data-rol="B">' + tx('ensayoB') + '</button></div>' +
        '<p class="note" data-r="rolnota" style="display:none">' + tx('ensayoNota') + '</p>' +
        S.dialogos.map(function (d) {
          return (d.titulo ? '<h3>' + d.titulo + '</h3>' : '') + '<div class="dial">' + d.lineas.map(function (x) {
            return '<div class="ln" data-rol="' + x.rol + '"><span class="' + (x.rol === 'A' ? 'a1' : 'b1') + '">' + x.rol + ':</span> <span class="txt">' + x.linea + '</span>' + say(x.linea) + '</div>';
          }).join('') + '</div>';
        }).join('') + '</div>';
    }
    if (S.rescate) {
      h += '<div class="card"><h3 style="margin-top:0">' + (S.rescateTitulo || tx('rescateTit')) + '</h3>' +
        (S.rescateNota ? '<p class="note" style="margin-bottom:8px">' + S.rescateNota + '</p>' : '') +
        '<table>' + S.rescate.map(function (r) { var t = r.de != null ? r.de : r.t, d = r.es != null ? r.es : r.def; return '<tr><td><b>' + t + '</b>' + say(t) + '</td><td class="pr">' + d + litH(r) + '</td></tr>'; }).join('') + '</table></div>';
    }
    if (S.promptIA) {
      h += '<div class="card"><h3 style="margin-top:0">' + tx('iaTit') + '</h3>' +
        '<p class="note" style="margin-bottom:0">' + tx('iaNota') + '</p>' +
        '<div class="gem"><b>Prompt</b><textarea readonly data-r="ta">' + esc(S.promptIA) + '</textarea>' +
        '<div class="row"><button class="b" data-r="cp">' + tx('copiar') + '</button></div></div></div>';
    }
    el.innerHTML = h;
    var ta = q(el, 'ta');
    if (ta) {
      ta.onclick = function () { ta.select(); };
      q(el, 'cp').onclick = function () {
        var done = function () { q(el, 'cp').textContent = tx('copiado'); setTimeout(function () { q(el, 'cp').textContent = tx('copiar'); }, 1800); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(S.promptIA).then(done, function () { ta.select(); document.execCommand('copy'); done(); });
        else { ta.select(); document.execCommand('copy'); done(); }
      };
    }
    var roles = q(el, 'roles');
    if (roles) {
      roles.querySelectorAll('button').forEach(function (x) {
        x.onclick = function () {
          roles.querySelectorAll('button').forEach(function (y) { y.classList.remove('on'); }); x.classList.add('on');
          var r = x.dataset.rol;
          q(el, 'rolnota').style.display = r ? '' : 'none';
          el.querySelectorAll('.dial .ln').forEach(function (ln) { ln.classList.toggle('oculto', !!r && ln.dataset.rol === r); });
        };
      });
      el.querySelectorAll('.dial .ln').forEach(function (ln) {
        ln.addEventListener('click', function (e) { if (!e.target.closest('.say')) ln.classList.remove('oculto'); });
      });
    }
  };

  /* ---------- Chuleta ---------- datos: mod.chuleta [ {titulo, html} ] */
  DRILLS.chuleta = function (el, cfg, mod) {
    el.innerHTML = mod.chuleta.map(function (c) { return '<div class="card"><h2>' + c.titulo + '</h2>' + c.html + '</div>'; }).join('');
  };

  /* ---------- Progreso (se añade solo a cada módulo) ---------- */
  function contarItems(mod) {
    var n = 0;
    Object.keys(mod.vocabulario || {}).forEach(function (k) { n += mod.vocabulario[k].length; });
    Object.keys(mod.verbos || {}).forEach(function () { n += 6; });
    Object.keys(mod).forEach(function (k) {
      if (k !== 'pestanas' && Array.isArray(mod[k]) && mod[k].length && mod[k][0] && mod[k][0].id) n += mod[k].length;
    });
    return n;
  }
  /* Prefijos de ids de todos los módulos de un idioma (para el centro «Hoy»). */
  function prefijosDe(clave) {
    var ps = [];
    modulosDe(clave).forEach(function (k) { var m = MODULOS[k]; ps.push(m.prefijo); (m.prefijosExtra || []).forEach(function (p) { ps.push(p); }); });
    return ps;
  }
  DRILLS.progreso = function (el, cfg, mod) {
    var pref = mod.hub ? prefijosDe(IDI.clave) : mod.prefijo;
    function pintar() {
      var r = Progreso.resumen(pref), fl = Progreso.fallados(pref, 25);
      el.innerHTML =
        '<div class="card"><h2>' + tx(mod.hub ? 'progTitHub' : 'progTit') + '</h2>' +
        (Progreso.persistente ? '' : '<div class="warn">' + tx('noGuarda') + '</div>') +
        '<div class="stats"><div><b>' + r.vistos + '</b><span>' + tx('vistos') + '</span></div><div><b style="color:var(--ok)">' + r.dominados + '</b><span>' + tx('dominados') + '</span></div>' +
        '<div><b>' + r.proceso + '</b><span>' + tx('enProceso') + '</span></div><div><b style="color:var(--bad)">' + r.flojos + '</b><span>' + tx('flojos') + '</span></div></div>' +
        '<p class="note" style="margin:6px 0 0">' + tx('progNota', mod.hub && Motor.Indice ? Motor.Indice.tamano(IDI.clave) : contarItems(mod)) + '</p></div>' +
        '<div class="card"><h2>' + tx('masFallas') + '</h2>' +
        (fl.length ? '<p class="note">' + tx('masFallasNota') + '</p>' + fl.map(function (x) {
          var e = x.etiqueta || { de: x.id, es: '' };
          return '<div class="fl"><div>' + colorize(esc(e.de)) + say(e.de) + '<small>' + esc(e.es || '') + '</small></div><div class="n">✗ ' + x.fallos + ' · ✓ ' + x.aciertos + '</div></div>';
        }).join('') : '<p class="note" style="margin:0">' + tx('nadaFlojo') + '</p>') + '</div>' +
        (IDI.clave === 'de' && IDI.ui === 'es' ? '<div class="card"><h3 style="margin-top:0">🗣️ Sprache der App · Idioma de la app</h3>' +
          '<p class="note">Botones, pestañas e instrucciones cortas en alemán (vocabulario gratis). Las explicaciones siguen en español.</p>' +
          '<div class="row"><button class="chip' + (uiAleman() ? ' on' : '') + '" data-ui="de">🇩🇪 Deutsch</button><button class="chip' + (uiAleman() ? '' : ' on') + '" data-ui="es">🇪🇸 Español</button></div></div>' : '') +
        '<div class="card"><h3 style="margin-top:0" data-r="voztit">' + tx('vozTit') + '</h3>' +
        '<p class="note" data-r="voznota">' + tx('vozNota') + '</p>' +
        '<select class="t" data-r="voz"></select>' +
        '<div class="row"><button class="b" data-r="probar">' + tx('probar') + '</button></div>' +
        '<div data-r="gensis" style="display:none;margin-top:10px"><p class="note" style="margin:0 0 6px">' + tx('vozSisGenero') + '</p>' +
        '<div class="row"><button class="chip" data-g="m">' + tx('hombre') + '</button><button class="chip" data-g="f">' + tx('mujer') + '</button></div>' +
        (Voz.acentos.length ? '<p class="note" style="margin:10px 0 6px">' + tx('vozSisAcento') + '</p><div class="row">' +
          Voz.acentos.map(function (a) { return '<button class="chip" data-as="' + a.clave + '">' + a.bandera + ' ' + a.nombre + '</button>'; }).join('') + '</div>' : '') +
        (IDI.prestada ? '<p class="note" style="margin:10px 0 6px">' + tx('vozOtraTit') + '</p><div class="row">' +
          '<button class="chip" data-pr="">' + tx('vozOtraTono') + '</button><button class="chip" data-pr="1">' + IDI.prestada.bandera + ' ' + tx('vozOtraPrestada', IDI.prestada.nombre) + '</button></div>' +
          '<p class="note" data-r="prnota" style="margin:6px 0 0"></p><div class="row"><button class="b" data-r="probardlg">' + tx('probarDialogo') + '</button></div>' : '') +
        '<p class="note" data-r="acnota" style="margin:8px 0 0"></p></div>' +
        '<p class="note" data-r="vozinfo" style="margin:8px 0 0"></p></div>' +
        (mod.hub && mod.historias ? '<div class="card" data-r="grabcard"></div>' : '') +
        (mod.hub && IDI.clave === 'de' ? tarjetaLife() : '') +
        '<div class="card"><h3 style="margin-top:0">' + tx('pasarTit') + '</h3>' +
        '<p class="note">' + tx('pasarNota') + '</p>' +
        '<div class="row"><button class="b" data-r="ex">' + tx('exportar') + '</button><button class="b" data-r="im">' + tx('importar') + '</button></div>' +
        '<textarea class="t" data-r="ta" style="display:none"></textarea>' +
        '<div class="row" data-r="okrow" style="display:none"><button class="b p" data-r="ok">' + tx('importarEste') + '</button></div>' +
        (mod.hub ? '' : '<div class="row"><button class="b r" data-r="del">' + tx('borrarMod') + '</button></div>') + '</div>';
      pintarVoz();
      if (q(el, 'grabcard')) tarjetaGrabar(q(el, 'grabcard'), mod);
      q(el, 'voz').onchange = function () { Voz.fijar(this.value); pintarVoz(); Voz.hablar(Voz.conf.prueba); };
      q(el, 'probar').onclick = function () { Voz.hablar(Voz.conf.prueba); };
      el.querySelectorAll('[data-ui]').forEach(function (b) { b.onclick = function () {
        try { if (b.dataset.ui === 'es') localStorage.setItem(CLAVE_UI_DE, 'es'); else localStorage.removeItem(CLAVE_UI_DE); } catch (e) {}
        document.getElementById('mods').innerHTML = ''; renderModulo(actual, 'progreso'); }; });
      q(el, 'gensis').querySelectorAll('[data-g]').forEach(function (b) { b.onclick = function () { Voz.ponerGeneroSistema(b.dataset.g); pintarVoz(); }; });
      q(el, 'gensis').querySelectorAll('[data-pr]').forEach(function (b) { b.onclick = function () { Voz.ponerPrestada(!!b.dataset.pr); pintarVoz(); }; });
      if (q(el, 'probardlg')) q(el, 'probardlg').onclick = function () {
        Voz.dialogo([{ texto: 'Hallo, ich bin Lena. Wie heißt du?', voz: 'f' }, { texto: 'Ich heiße Tomás. Ich komme aus Peru.', voz: 'm' }, { texto: 'Schön! Ich wohne in Hamburg.', voz: 'f' }]); };
      q(el, 'gensis').querySelectorAll('[data-as]').forEach(function (b) { b.onclick = function () { Voz.ponerAcentoSistema(b.dataset.as); pintarVoz(); Voz.hablar(Voz.conf.prueba); }; });
      if (q(el, 'lex')) q(el, 'lex').onclick = function () {
        var t = q(el, 'lta'), av = q(el, 'lav');
        t.style.display = ''; t.value = Progreso.exportarSesiones(); t.select();
        var mano = function () { av.textContent = tx('lifeMano'); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t.value).then(function () { av.textContent = tx('lifeCopiado'); }, mano); else mano();
      };
      var ta = q(el, 'ta');
      q(el, 'ex').onclick = function () {
        ta.style.display = ''; q(el, 'okrow').style.display = 'none'; ta.value = Progreso.exportar(); ta.select();
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(ta.value).then(function () { q(el, 'ex').textContent = tx('copiado'); }, function () {});
      };
      q(el, 'im').onclick = function () { ta.style.display = ''; ta.value = ''; ta.placeholder = tx('pegaAqui'); q(el, 'okrow').style.display = ''; ta.focus(); };
      q(el, 'ok').onclick = function () {
        try { var n = Progreso.importar(ta.value); alert(tx('importado', n.items, n.sesiones)); pintar(); }
        catch (e) { alert(tx('importMal')); }
      };
      if (q(el, 'del')) q(el, 'del').onclick = function () { if (confirm(tx('borrarSeguro'))) { Progreso.borrar(mod.prefijo); pintar(); } };
    }
    function tarjetaLife() {
      var ss = Progreso.sesiones(), u = ss[ss.length - 1];
      return '<div class="card" data-r="life"><h3 style="margin-top:0">' + tx('lifeTit') + '</h3><p class="note">' + tx('lifeNota') + '</p>' +
        '<p class="note"><b>' + tx('lifeCuantas', ss.length) + '</b>' + (u ? ' · ' + tx('lifeUltima') + ' ' + esc(u.fecha.split('-').reverse().join('/') + ' ' + u.fin.slice(11, 16) + ' · ' + u.min + ' min · ' + u.resumen) : '<br>' + tx('lifeNada')) + '</p>' +
        '<div class="row"><button class="b p" data-r="lex"' + (u ? '' : ' disabled') + '>' + tx('lifeBoton') + '</button></div>' +
        '<p class="note" data-r="lav" aria-live="polite" style="margin:8px 0 0"></p><textarea class="t" data-r="lta" readonly style="display:none"></textarea></div>';
    }
    function pintarVoz() {
      var sel = q(el, 'voz'), info = q(el, 'vozinfo'); if (!sel || !el.isConnected) return;
      var vs = Voz.lista(), ele = Voz.elegida, c = Voz.conf, ac = Voz.acentos.length ? c.bandera + ' ' + c.nombre : '';
      if (ac) { q(el, 'voztit').textContent = tx('vozTitAc', ac); q(el, 'voznota').textContent = tx('vozNotaAc', c.corto); }
      sel.innerHTML = '<option value="">' + (ac ? tx('vozAutoAc', c.nombre) : tx('vozAuto')) + '</option>' +
        vs.map(function (v) { return '<option value="' + esc(v.id) + '">' + (v.preferida && IDI.cercana && !ac ? '★ ' : '') + esc(v.nombre) + '</option>'; }).join('') +
        '<option value="' + Voz.SISTEMA + '">' + tx('vozSistema') + '</option>';
      sel.value = ele;
      if (sel.value !== ele) sel.value = '';
      var gs = q(el, 'gensis'); gs.style.display = ele === Voz.SISTEMA || Voz.usaSistema ? '' : 'none';
      gs.querySelectorAll('[data-g]').forEach(function (b) { b.classList.toggle('on', b.dataset.g === Voz.generoSistema); });
      gs.querySelectorAll('[data-as]').forEach(function (b) { b.classList.toggle('on', b.dataset.as === Voz.acentoSistema); });
      gs.querySelectorAll('[data-pr]').forEach(function (b) { b.classList.toggle('on', !!b.dataset.pr === Voz.prestada); });
      if (q(el, 'prnota')) q(el, 'prnota').innerHTML = Voz.prestada ? tx('vozOtraNota', IDI.prestada.nombre) : '';
      var acs = Voz.acentos.filter(function (a) { return a.clave === Voz.acentoSistema; })[0];
      q(el, 'acnota').innerHTML = acs && Voz.acento !== Voz.acentoSistema ? tx('vozSisOtroAcento', c.bandera + ' ' + c.nombre, acs.bandera + ' ' + acs.nombre) : '';
      var noPref = Voz.actual && c.preferida && !c.preferida.test(Voz.actualLang) && (c.aviso || tx('vozNoPreferida'));
      info.innerHTML = !Voz.disponible ? tx('sinVoces')
        : ele === Voz.SISTEMA ? tx('usandoSistema')
        : Voz.usaSistema ? tx('usandoSistemaAuto')
        : tx('suena', esc(Voz.actual), vs.length) + (noPref ? '<br>' + noPref : '') +
          (vs.some(function (v) { return v.q; }) ? '' : '<br>' + tx('vozPistaSistema'));
    }
    Voz.alCambiar(pintarVoz);
    pintar();
    return { alMostrar: pintar };
  };

  /* ================= 🎙 Voces grabadas (tarjeta en el Progreso del hub) ================= */
  function tarjetaGrabar(card, mod, todas) {
    var total = frasesGrabar(mod, 'f'), faltan = total.filter(function (x) { return !Voz.grabada(x.texto); });
    var hechas = total.length - faltan.length, lista = todas ? total : faltan;   // por defecto, solo las que faltan
    var min = Math.max(1, Math.round(lista.reduce(function (n, x) { return n + 3 + x.texto.length * 0.09; }, 0) / 60));
    var wake = null;
    function soltarWake() { if (wake && wake.release) { try { wake.release(); } catch (e) {} } wake = null; }
    card.innerHTML = '<h3 style="margin-top:0">' + tx('grabTit') + '</h3><p class="note">' + tx('grabNota') + '</p>' +
      '<p class="note">' + tx('grabEstado', hechas, lista.length) + '</p>' + tx('grabPasos', min) +
      (lista.length ? '<div class="row"><button class="b p" data-r="grab">' + tx(todas || !hechas ? 'grabBoton' : 'grabFaltan', lista.length) + '</button></div>'
        : '<p class="fb ok">' + tx('grabTodas') + '</p><div class="row"><button class="b" data-r="otra">' + tx('grabOtraVez', total.length) + '</button></div>') +
      '<div data-r="grabando" style="display:none;margin-top:12px"><p class="note" data-r="gcont" style="margin:0 0 6px"></p>' +
      '<div class="guion"><div class="gl ahora"><span class="gde" data-r="gtxt" style="font-size:20px"></span></div></div>' +
      '<div class="row"><button class="b" data-r="gstop">' + tx('grabParar') + '</button></div></div>';
    if (q(card, 'otra')) q(card, 'otra').onclick = function () { tarjetaGrabar(card, mod, true); };
    if (q(card, 'grab')) q(card, 'grab').onclick = function () {
      var box = q(card, 'grabando'); box.style.display = ''; this.style.display = 'none';
      try { if (navigator.wakeLock && navigator.wakeLock.request) navigator.wakeLock.request('screen').then(function (w) { wake = w; }, function () {}); } catch (e) {}
      Voz.grabar(lista.map(function (x) { return x.texto; }), {
        alLinea: function (i) { q(card, 'gcont').textContent = tx('grabAhora', i + 1, lista.length); q(card, 'gtxt').textContent = lista[i].texto; },
        alFin: function () { soltarWake(); q(card, 'gcont').textContent = tx('grabListo'); q(card, 'gtxt').textContent = '✓'; q(card, 'gstop').style.display = 'none'; }
      });
    };
    q(card, 'gstop').onclick = function () { Voz.parar(); soltarWake(); tarjetaGrabar(card, mod); };
  }

  /* ================= shell: inicio (selector de idioma), módulos, pestañas ================= */
  var actual = null;
  function guardarPref(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function leerPref(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  var idiomaDe = function (mod) { return IDIOMAS[mod.idioma || 'de'] || IDIOMAS.de; };
  /* Orden: por clave, salvo que el módulo declare orden (número; sin él = 0). Los mazos extra (orden: 1) van al final. */
  function modulosDe(clave) {
    return Object.keys(MODULOS).sort(function (a, b) { return ((MODULOS[a].orden || 0) - (MODULOS[b].orden || 0)) || (a < b ? -1 : a > b ? 1 : 0); })
      .filter(function (k) { return idiomaDe(MODULOS[k]).clave === clave; });
  }
  function ultimoModulo(clave) {
    var keys = modulosDe(clave), pref = leerPref(IDIOMAS[clave].claveModulo);
    return keys.indexOf(pref) >= 0 ? pref : IDIOMAS[clave].inicial === 'primero' ? keys[0] : keys[keys.length - 1];
  }

  function hubDe(clave) { return modulosDe(clave).filter(function (k) { return MODULOS[k].hub; })[0] || null; }

  function usarIdioma(idi) {
    IDI = idi;
    Voz.usar(idi);
    document.documentElement.lang = idi.ui;
    document.documentElement.setAttribute('data-idioma', idi.clave);
    var mods = document.getElementById('mods'), keys = modulosDe(idi.clave);
    mods.innerHTML = keys.length > 1 ? keys.map(function (k) { return '<button data-m="' + k + '">' + nombreUI(MODULOS[k].nombreCorto || k) + '</button>'; }).join('') : '';
    mods.querySelectorAll('button').forEach(function (b) { b.onclick = function () { if (b.dataset.m !== actual) renderModulo(b.dataset.m); }; });
    pintarAcento();
    var cam = document.getElementById('cambiar');
    if (cam) cam.innerHTML = '<span class="mini">' + idi.emblema + '</span>' + tx('idiomas');
  }

  /* Selector de acento (AU / US) en la cabecera, solo si el idioma tiene acentos.
     Cambia la voz de todos los 🔊 del idioma y dice la frase de prueba con la nueva. */
  function pintarAcento() {
    var el = document.getElementById('acento'); if (!el) return;
    var acs = Voz.acentos;
    el.innerHTML = acs.length > 1 ? '<span>🔊 ' + tx('acento') + '</span>' + acs.map(function (a) {
      return '<button type="button" data-a="' + a.clave + '"' + (a.clave === Voz.acento ? ' class="on"' : '') + '>' + a.bandera + ' ' + a.nombre + '</button>';
    }).join('') : '';
    el.querySelectorAll('button').forEach(function (b) {
      b.onclick = function () { Voz.ponerAcento(b.dataset.a); pintarAcento(); Voz.hablar(Voz.conf.prueba); };
    });
  }

  function renderModulo(key, tabId) {
    var mod = MODULOS[key]; if (!mod) return;
    var idi = idiomaDe(mod);
    if (idi !== IDI || !document.querySelector('#mods button[data-m="' + key + '"]')) usarIdioma(idi);
    document.body.classList.remove('en-inicio');
    actual = key; guardarPref(idi.claveModulo, key);
    document.title = mod.tituloPagina || mod.titulo;
    document.getElementById('h1').textContent = mod.titulo;
    document.getElementById('sub').textContent = mod.subtitulo || '';
    document.querySelectorAll('#mods button').forEach(function (b) { b.classList.toggle('on', b.dataset.m === key); });
    var tabs = mod.pestanas.concat([{ id: 'progreso', nombre: tx('progreso'), bloques: [{ drill: 'progreso' }] }]);
    var nav = document.getElementById('nav'), main = document.getElementById('main');
    teclas = [];
    nav.innerHTML = tabs.map(function (t) { return '<button data-t="' + t.id + '">' + nombreUI(t.nombre) + '</button>'; }).join('');
    main.innerHTML = tabs.map(function (t) { return '<section id="' + t.id + '"></section>'; }).join('');
    var iniciadas = {}, hooks = {};
    function mostrar(id) {
      if (!tabs.some(function (t) { return t.id === id; })) id = tabs[0].id;
      nav.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x.dataset.t === id); if (x.dataset.t === id) nav.scrollLeft = Math.max(0, x.offsetLeft - 40); });
      main.querySelectorAll('section').forEach(function (x) { x.classList.toggle('on', x.id === id); });
      var t = tabs.filter(function (x) { return x.id === id; })[0], sec = document.getElementById(id);
      if (!iniciadas[id]) {
        iniciadas[id] = true; hooks[id] = [];
        t.bloques.forEach(function (bl) {
          var cont = document.createElement('div');
          if (bl.html) { cont.innerHTML = bl.html; sec.appendChild(cont); return; }
          var host = cont;
          if (bl.h2 || bl.h3) {
            cont.className = 'card';
            cont.innerHTML = (bl.h2 ? '<h2>' + nombreUI(bl.h2) + '</h2>' : '<h3 style="margin-top:0">' + nombreUI(bl.h3) + '</h3>') + (bl.nota ? '<p class="note">' + bl.nota + '</p>' : '');
            host = document.createElement('div'); cont.appendChild(host);
          }
          sec.appendChild(cont);
          var fn = DRILLS[bl.drill];
          if (!fn) { host.innerHTML = '<div class="warn">' + tx('drillDesc') + esc(bl.drill) + '</div>'; return; }
          var r = fn(host, bl, mod);
          if (r && r.alMostrar) hooks[id].push(r.alMostrar);
        });
      } else hooks[id].forEach(function (h) { h(); });
      try { history.replaceState(null, '', '#' + key + '/' + id); } catch (e) {}
      window.scrollTo(0, 0);
    }
    nav.querySelectorAll('button').forEach(function (b) { b.onclick = function () { mostrar(b.dataset.t); }; });
    mostrar(tabId || tabs[0].id);
  }

  /* Pantalla de inicio: un botón grande por idioma, con su progreso. */
  function inicio() {
    actual = null; teclas = [];
    document.body.classList.add('en-inicio');
    document.documentElement.lang = 'es';
    document.documentElement.removeAttribute('data-idioma');
    document.title = 'Soltura';
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
    var el = document.getElementById('inicio');
    var idiomas = Object.keys(IDIOMAS).filter(function (k) { return modulosDe(k).length; });
    el.innerHTML = '<div class="hero"><img src="assets/icon-192.png" alt=""><h1>Soltura</h1><p>¿Qué toca hoy?</p></div>' +
      idiomas.map(function (k) {
        var idi = IDIOMAS[k], r = { vistos: 0, dominados: 0, flojos: 0 };
        r = Progreso.resumen(prefijosDe(k));
        var hub = hubDe(k), ult = MODULOS[hub || ultimoModulo(k)];
        var en = idi.ui === 'en';
        var pend = hub && Motor.Indice ? Motor.Indice.pendientes(k).length : 0;
        var stats = hub && Motor.practica && Motor.practica.diarioHecho() ? '<span class="ok">✅ Diario de hoy hecho</span>'
          : hub && r.vistos ? '<span class="pend">' + tx('pendientesHoy', pend) + '</span>' + (r.flojos ? ' · <span class="bad">' + r.flojos + (r.flojos === 1 ? ' flojo' : ' flojos') + '</span>' : '')
          : r.vistos
          ? r.dominados + (en ? ' mastered' : ' dominados') + (r.flojos ? ' · <span class="bad">' + r.flojos + (en ? ' shaky' : r.flojos === 1 ? ' flojo' : ' flojos') + '</span>' : '')
          : (en ? 'Not started yet' : 'Sin empezar');
        return '<button class="idioma" data-i="' + k + '">' + idi.emblema +
          '<span class="txt"><b>' + (en ? idi.nativo : idi.nombre) + '</b><span class="niv">' + idi.nivel + '</span>' +
          '<span class="st">' + stats + '</span>' +
          '<span class="cont">' + (en ? 'Continue: ' : 'Seguir: ') + esc(ult.nombreCorto || ult.titulo) + '</span></span><span class="flecha">›</span></button>';
      }).join('');
    el.querySelectorAll('.idioma').forEach(function (b) {
      b.onclick = function () { var k = b.dataset.i; usarIdioma(IDIOMAS[k]); renderModulo(hubDe(k) || ultimoModulo(k)); };
    });
    window.scrollTo(0, 0);
  }

  function iniciar() {
    // Sin #módulo en la URL (abrir la app, doble clic en index.html) → pantalla de inicio.
    var marca = document.getElementById('marca'), cam = document.getElementById('cambiar');
    if (marca) marca.onclick = inicio;
    if (cam) cam.onclick = inicio;
    var h = (location.hash || '').slice(1).split('/');
    if (MODULOS[h[0]]) { usarIdioma(idiomaDe(MODULOS[h[0]])); renderModulo(h[0], h[1]); }
    else inicio();
  }

  return {
    iniciar: iniciar, inicio: inicio, DRILLS: DRILLS, textos: textos, Indice: null,
    get idioma() { return IDI; },
    modulosDe: modulosDe, prefijosDe: prefijosDe,
    util: { norm: norm, normResp: normResp, stripP: stripP, num2de: num2de, numPartes: numPartes, normNum: normNum, colorize: colorize, colorPl: colorPl, clasePlural: clasePlural, say: say, tx: tx,
            q: q, esc: esc, shuffle: shuffle, pick: pick, sinHtml: sinHtml, cap: cap, litH: litH, keysHtml: keysHtml, inputHtml: inputHtml, tieneUmlautDe: tieneUmlautDe,
            Marcador: Marcador, Mazo: Mazo, onKey: onKey, grabadora: grabadora, puedeGrabar: puedeGrabar }
  };
})();
