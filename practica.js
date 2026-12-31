/* practica.js — dominar, no solo aprobar (desde 2026-12-22). Va después de engine.js.
   Sin contenido: lo saca de los módulos (MODULOS) y del centro del idioma (módulo con hub:true).

   - Indice:      junta TODOS los ítems de un idioma (vocabulario, verbos, frases, listas de opciones,
                  huecos, patrones, hablar, historias) y sabe mostrar cualquiera por su id.
   - tarea():     muestra UN ítem según su tipo y avisa al terminar. Registra en Progreso (única vía).
                  Tipos: escribe (frase entera) · orden (tocar palabras) · elige · hueco · conj ·
                  sust (sustantivo con artículo) · tarjeta (autoevaluada) · di (en voz alta) · dict (dictado).
   - correr():    una serie de tareas con barra, secciones y lo fallado de vuelta al final.
   - Drills nuevos: sesion (☀️ Hoy), muster (gramática por patrones + chequeo), historias, dictado, ia.

   Corrección (regla 1): frases sin mayúsculas, sin puntuación, ß=ss, ä=ae; si aun así marca mal algo
   que estaba bien, «Estaba bien» lo cuenta como acierto (el registro se hace al pasar a la siguiente). */
(function () {
  'use strict';
  var U = Motor.util, tx = U.tx, q = U.q, esc = U.esc, say = U.say, sinHtml = U.sinHtml, shuffle = U.shuffle, litH = U.litH;
  var DIA = 86400000;

  Motor.textos('es', {
    hoyTit: '☀️ Tu diario de hoy',
    empezar: 'Empezar', seguirOtra: 'Otra ronda', volver: '← Volver', rachaDias: 'días seguidos', racha1: 'día seguido',
    diarioPend: '<b>Pendiente.</b> {0} ejercicios, unos {1} minutos. Hoy te toca:', diarioMedias: '<b>A medias:</b> llevas {0} de {1}. Sigues donde lo dejaste.', seguirDiario: 'Seguir',
    diarioHechoTit: '✅ Diario hecho', diarioVuelve: 'Por hoy ya cumpliste: el siguiente te toca mañana.', diarioRes: 'Acertaste {0} de {1} a la primera.',
    traeRep: '<b>{0} de repaso</b>: cosas que ya viste y toca refrescar.', traeFlojos: '{0} las tienes flojas.',
    traePat: '<b>{0} de gramática</b>: {1}', porChequeo: '(en tu diagnóstico: {0} de {1})', porDominio: '(vas en {0}% dominado)', porNuevo: '(aún sin practicar)',
    traeNue: '<b>{0} nuevos</b>, que nunca has practicado.', traeOir: '<b>{0} de escuchar</b>: oyes una frase y la escribes.', traeHab: '<b>{0} de hablar</b>: respondes en voz alta y te calificas tú.',
    rachaNota: '🔥 = días seguidos con el diario hecho. Sube como mucho 1 por día.',
    fallosTit: 'Fallaste {0}', fallosNota: 'Vuelven en tus próximos diarios, desde mañana, hasta que las aciertes. Lo que acertaste tarda cada vez más en volver.',
    extra: 'Práctica extra', extraNota: '¿Quieres más? Es opcional: no cambia tu diario ni el 🔥.', extraFin: 'Práctica extra terminada',
    dxTit: '🔍 Tu diagnóstico', dxNota: 'Ya está hecho y queda guardado. El diario le da prioridad a lo que salió flojo.', dxFlojo: 'Lo más flojo:', dxVer: 'Ver resultado', dxRepetir: 'Repetir el chequeo (basta cada 3 o 4 semanas)',
    chequeoTit: '🔍 Chequeo de gramática', chequeoNota: 'Examen corto: 3 preguntas por tema (~8 min). Se hace una vez: al terminarlo, el resultado queda guardado como tu diagnóstico y el diario le da prioridad a lo flojo. Si lo dejas a medias, se empieza de nuevo.',
    chequeoPrimero: 'Empieza por aquí: un chequeo de 8 minutos para ver qué gramática tienes floja de verdad.',
    hacerChequeo: 'Hacer el chequeo', secRepaso: 'Repaso', secNuevo: 'Nuevo', secPatron: 'Patrón: {0}', secOir: '🎧 Escuchar', secHablar: '🗣️ Hablar',
    finTit: 'Práctica terminada', finBien: '{0} de {1} bien a la primera.',
    escribeDe: 'Escríbelo en alemán', escribeSub: 'La frase entera. Mayúsculas y puntos dan igual.', pista: '💡 Pista', pista2: '🧩 Ordenar palabras',
    estabaBien: 'Estaba bien ✓', tuRespuesta: 'Tú: {0}', faltaArt: '¡Con artículo! der / die / das.', ordenaSub: 'Toca las palabras en orden.',
    eligeSub: 'Elige la correcta.', escribeSust: 'Escríbelo en alemán, con su artículo.', piensa: 'Dilo en voz alta (o piénsalo) y mira.',
    oye: 'Escucha y escribe lo que oyes.', oyeOtra: '🔊 Otra vez', lento: '🐢', normal: 'normal', rapido: '🐇', verTexto: 'Ver texto', ocultarTexto: 'Ocultar texto',
    diSub: 'Respóndelo en voz alta, con frases completas.', escuchaPregunta: 'Escucha la pregunta', conjSub: 'Escribe el verbo conjugado.',
    dominio: '{0}% dominado', sinPracticar: 'sin practicar', flojosN: '{0} flojos', practicar: 'Practicar ({0})', ejemplos: 'Ejemplos', trampa: '⚠ La trampa',
    resChequeo: 'Resultado del chequeo', resNota: 'De más flojo a más fuerte. Toca uno para verlo y practicarlo.', verPatron: 'Ver y practicar',
    escuchar: '▶ Escuchar', parar: '⏹ Parar', preguntas: 'Preguntas', historiaHecha: '✓', dictTodas: 'Todo', dictFallos: '★ Mis fallos', dictHist: 'Historias',
    sinVozDict: 'El dictado necesita una voz alemana en este dispositivo (Ajustes → Accesibilidad → Contenido leído → Voces → Alemán).',
    vacio: 'Nada por aquí todavía.', velocidad: 'Velocidad'
  });

  Motor.textos('deui', {
    hoyTit: '☀️ Heute · tu diario', empezar: 'Starten', seguirOtra: 'Noch eine Runde', volver: '← Zurück', rachaDias: 'Tage in Folge', racha1: 'Tag',
    seguirDiario: 'Weitermachen', diarioHechoTit: '✅ Fertig! Diario hecho', extra: 'Extra üben', extraFin: 'Extra-Übung fertig', dxTit: '🔍 Deine Diagnose', dxVer: 'Ergebnis ansehen',
    chequeoTit: '🔍 Grammatik-Check', hacerChequeo: 'Check machen',
    secRepaso: 'Wiederholen', secNuevo: 'Neu', secPatron: 'Muster: {0}', secOir: '🎧 Hören', secHablar: '🗣️ Sprechen',
    finTit: 'Übung fertig', finBien: '{0} von {1} beim ersten Mal richtig.',
    escribeDe: 'Schreib es auf Deutsch', escribeSub: 'Der ganze Satz. Groß/klein und Punkte sind egal.', pista: '💡 Tipp', pista2: '🧩 Wörter ordnen',
    estabaBien: 'War richtig ✓', tuRespuesta: 'Du: {0}', faltaArt: 'Mit Artikel! der / die / das.', ordenaSub: 'Tippe die Wörter in der richtigen Reihenfolge.',
    eligeSub: 'Wähle die richtige Antwort.', escribeSust: 'Schreib es auf Deutsch, mit Artikel.', piensa: 'Sag es laut (oder denk es) und schau.',
    oye: 'Hör zu und schreib, was du hörst.', oyeOtra: '🔊 Nochmal', verTexto: 'Text zeigen', ocultarTexto: 'Text verstecken',
    diSub: 'Antworte laut, in ganzen Sätzen.', escuchaPregunta: 'Hör die Frage', conjSub: 'Schreib das Verb in der richtigen Form.',
    dominio: '{0}% sicher', sinPracticar: 'noch nicht geübt', flojosN: '{0} unsicher', practicar: 'Üben ({0})', ejemplos: 'Beispiele', trampa: '⚠ Achtung, Falle',
    resChequeo: 'Ergebnis', verPatron: 'Ansehen und üben',
    escuchar: '▶ Hören', parar: '⏹ Stopp', preguntas: 'Fragen', dictTodas: 'Alles', dictFallos: '★ Meine Fehler', dictHist: 'Geschichten',
    vacio: 'Hier ist noch nichts.', velocidad: 'Tempo'
  });

  /* ================= normalización y diferencias ================= */
  function normFrase(s) {
    return String(s).toLowerCase().replace(/ß/g, 'ss').replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue')
      .replace(/[’`´]/g, "'").replace(/[.,!?¿¡«»"“”„:;…—–]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function palabras(s) { return sinHtml(s).split(/\s+/).filter(Boolean); }
  /* Frase correcta con las palabras que no pusiste (o pusiste distinto) marcadas. */
  function diffHtml(usuario, correcta) {
    var a = palabras(usuario).map(normFrase), bw = palabras(correcta), b = bw.map(normFrase);
    var n = a.length, m = b.length, L = [], i, j;
    for (i = 0; i <= n; i++) { L.push([]); for (j = 0; j <= m; j++) L[i][j] = 0; }
    for (i = n - 1; i >= 0; i--) for (j = m - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    var bien = {}; i = 0; j = 0;
    while (i < n && j < m) { if (a[i] === b[j]) { bien[j] = 1; i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++; }
    return bw.map(function (w, k) { return bien[k] ? esc(w) : '<span class="dif">' + esc(w) + '</span>'; }).join(' ');
  }
  function coincide(v, opciones) { var x = normFrase(v); return opciones.some(function (o) { return x === normFrase(sinHtml(o)); }); }

  /* ================= Índice ================= */
  var KEY = ['ich', 'du', 'er', 'wir', 'ihr', 'sie'];
  var NO_LISTA = { frases: 1, pestanas: 1, lecciones: 1, pronombres: 1, chuleta: 1, muster: 1, historias: 1, hablar: 1 };
  var Indice = (function () {
    var cache = {};
    function construir(clave) {
      var idx = {}, orden = [], patrones = [], historias = [], hub = null;
      function add(e) { if (!e.id || idx[e.id]) return; idx[e.id] = e; orden.push(e.id); }
      Motor.modulosDe(clave).forEach(function (k) {
        var m = MODULOS[k];
        if (m.hub) { hub = m; return; }
        var cfgOpc = {};
        (m.pestanas || []).forEach(function (t) { t.bloques.forEach(function (b) { if (b.drill === 'opciones' && b.fuente && !cfgOpc[b.fuente]) cfgOpc[b.fuente] = b; }); });
        Object.keys(m.vocabulario || {}).forEach(function (cat) {
          m.vocabulario[cat].forEach(function (c) {
            var sust = c.de != null && /^(der|die|das) [^…]+$/.test(c.de) && c.genero;
            add({ id: c.id, tipo: sust ? 'sust' : 'tarjeta', mod: k, it: c, cat: cat });
          });
        });
        var PR = m.pronombres || ['ich', 'du', 'er/sie', 'wir', 'ihr', 'sie/Sie'];
        Object.keys(m.verbos || {}).forEach(function (v) {
          var vb = m.verbos[v];
          vb.formas.forEach(function (f, i) {
            add({ id: vb.id + '.' + KEY[i], tipo: 'conj', mod: k, verbo: v, pron: PR[i], forma: f, tip: vb.tip, grupo: vb.grupo, trampa: (vb.trampas || []).indexOf(i) >= 0 });
          });
        });
        (m.frases || []).forEach(function (f) {
          add({ id: f.id, tipo: 'escribe', mod: k, it: f });
          add({ id: f.id + '.dict', tipo: 'dict', mod: k, de: f.de, es: f.es });
        });
        Object.keys(m).forEach(function (lista) {
          if (NO_LISTA[lista] || !Array.isArray(m[lista]) || !m[lista].length || !m[lista][0] || !m[lista][0].id) return;
          m[lista].forEach(function (x) {
            if (x.correcta != null) add({ id: x.id, tipo: 'elige', mod: k, lista: lista, it: x, cfg: cfgOpc[lista] || {} });
            else if (x.frase && x.resp != null) add({ id: x.id, tipo: 'hueco', mod: k, lista: lista, it: x });
            else if (x.respuesta != null) add({ id: x.id, tipo: 'di', mod: k, lista: lista, it: x });
          });
        });
      });
      if (hub) {
        (hub.muster || []).forEach(function (p) {
          var ids = [];
          p.items.forEach(function (x) { add({ id: x.id, tipo: x.tipo, mod: 'hub', patron: p.id, it: x }); ids.push(x.id); });
          (p.desde || []).forEach(function (d) {
            var m = MODULOS[d.mod]; if (!m) return;
            if (d.verbos) {
              Object.keys(m.verbos || {}).forEach(function (v) {
                var vb = m.verbos[v];
                KEY.forEach(function (kk, i) {
                  if (d.verbos === 'trampas' ? (vb.trampas || []).indexOf(i) >= 0 : 'grupo:' + vb.grupo === d.verbos) ids.push(vb.id + '.' + kk);
                });
              });
            } else (m[d.lista] || []).forEach(function (x) { if (!d.foco || x.foco === d.foco) ids.push(x.id); });
          });
          patrones.push({ p: p, ids: ids.filter(function (id) { return idx[id]; }) });
        });
        (hub.hablar || []).forEach(function (x) { add({ id: x.id, tipo: 'di', mod: 'hub', it: x, oir: true }); });
        (hub.historias || []).forEach(function (h) {
          historias.push(h);
          h.lineas.forEach(function (l, i) { add({ id: h.id + '.l' + (i + 1) + '.dict', tipo: 'dict', mod: 'hub', de: l.de, es: l.es, historia: h.id }); });
        });
      }
      return { idx: idx, orden: orden, patrones: patrones, historias: historias, hub: hub };
    }
    function de(clave) {
      var n = Object.keys(MODULOS).length;
      if (!cache[clave] || cache[clave].n !== n) { cache[clave] = construir(clave); cache[clave].n = n; }
      return cache[clave];
    }
    return {
      de: de,
      get: function (clave, id) { return de(clave).idx[id] || null; },
      tamano: function (clave) { return de(clave).orden.length; },
      /* Lo que toca repasar hoy y el índice sabe mostrar (sin las preguntas de historias, que necesitan oír la historia). */
      pendientes: function (clave) { var I = de(clave); return Progreso.vencidos(Motor.prefijosDe(clave), function (id) { return !!I.idx[id]; }); },
      patrones: function (clave) { return de(clave).patrones; }
    };
  })();
  Motor.Indice = Indice;

  /* Etiqueta para «lo que más fallas». */
  function etiqueta(e) {
    var it = e.it || {};
    if (e.tipo === 'conj') return { de: e.pron.split('/')[0] + ' ' + e.forma, es: e.verbo };
    if (e.tipo === 'dict') return { de: e.de, es: '🎧 dictado' };
    if (e.tipo === 'hueco') return { de: sinHtml(it.frase.replace('___', [].concat(it.resp)[0])), es: it.pista || '' };
    if (e.tipo === 'elige') return { de: sinHtml(it.correcta), es: sinHtml(it.pregunta) };
    if (e.tipo === 'di') return { de: sinHtml(it.respuesta), es: sinHtml(it.pregunta) };
    return { de: sinHtml(it.de != null ? it.de : it.t || ''), es: sinHtml(it.es != null ? it.es : it.def || '') };
  }

  /* ================= velocidad (chips) ================= */
  function chipsVel(host, alCambiar) {
    var ks = [['lento', tx('lento')], ['normal', tx('normal')], ['rapido', tx('rapido')]];
    host.innerHTML = '<span class="velt">' + tx('velocidad') + '</span>' + ks.map(function (k) { return '<button type="button" class="chip' + (Voz.velocidad === k[0] ? ' on' : '') + '" data-v="' + k[0] + '">' + k[1] + '</button>'; }).join('');
    host.querySelectorAll('button').forEach(function (b) {
      b.onclick = function () { Voz.ponerVelocidad(b.dataset.v); chipsVel(host, alCambiar); if (alCambiar) alCambiar(); };
    });
  }

  /* ================= tarea: un ítem, cualquier tipo ================= */
  /* fin(acerto) se llama una sola vez, al pasar a la siguiente. o.sinRegistrar: no guarda (historias ya lo hacen). */
  function tarea(el, e, fin, o) {
    o = o || {};
    var it = e.it || {}, hecho = false, avanzarFn = null;
    function registrar(good) { if (!o.sinRegistrar) Progreso.registrar(e.id, good, etiqueta(e)); }
    function terminar(good) { if (hecho) return; hecho = true; registrar(good); fin(good); }
    /* Botones al corregir: «Siguiente» y, si falló algo escrito, «Estaba bien». */
    function pie(good, conOverride) {
      var p = q(el, 'pie');
      p.innerHTML = (conOverride && !good ? '<button class="b g" data-r="ok2">' + tx('estabaBien') + '</button>' : '') + '<button class="b p" data-r="nx">' + tx('siguiente') + '</button>';
      q(el, 'nx').onclick = function () { terminar(good); };
      if (q(el, 'ok2')) q(el, 'ok2').onclick = function () { terminar(true); };
      avanzarFn = function () { terminar(good); };
      setTimeout(function () { var b = q(el, 'nx'); if (b && b.focus) try { b.focus({ preventScroll: true }); } catch (x) {} }, 30);
    }
    U.onKey(el, function (ev) { if (ev.key === 'Enter' && avanzarFn && el.isConnected) { avanzarFn(); return true; } });

    var T = e.tipo;
    if (T === 'escribe' || T === 'sust' || T === 'conj' || T === 'hueco' || T === 'dict') return escrita();
    if (T === 'orden') return orden(it.de, it.alt, it.es, it);
    if (T === 'elige') return elige();
    return autoeval();

    /* ---- respuestas escritas ---- */
    function escrita() {
      var cabeza = '', sub = '', ph = '', esperado = [], extra = '';
      if (T === 'escribe') {
        cabeza = '<div class="prompt frase">' + it.es + '</div>'; sub = tx('escribeSub'); ph = '…';
        esperado = [it.de].concat(it.alt || []);
      } else if (T === 'sust') {
        cabeza = (U.dibujo(it) ? '<div class="emo big">' + U.dibujo(it) + '</div>' : '') + '<div class="prompt">' + it.es + '</div>';
        sub = tx('escribeSust'); ph = 'der / die / das …';
        esperado = it.de.split(' / ');
      } else if (T === 'conj') {
        cabeza = '<div class="prompt">' + e.pron + ' + <b class="hl">' + e.verbo + '</b></div>'; sub = tx('conjSub'); ph = '…';
      } else if (T === 'hueco') {
        cabeza = '<div class="prompt frase">' + it.frase.replace('___', '<span class="gap">&nbsp;?&nbsp;</span>') + '</div>'; sub = it.pista || ''; ph = '…';
        esperado = [].concat(it.resp);
      } else if (T === 'dict') {
        cabeza = '<div class="prompt"><button type="button" class="say bigsay dsay" data-r="oir">🔊</button></div><div class="vel" data-r="vel"></div>';
        sub = tx('oye'); ph = '…'; esperado = [e.de];
      }
      el.innerHTML = cabeza + '<div class="promptsub">' + sub + '</div>' + U.inputHtml(ph) + U.keysHtml() +
        '<div class="fb" data-r="f"></div><div class="row" data-r="pie">' +
        (T === 'escribe' ? '<button class="b" data-r="pista">' + tx('pista') + '</button>' : '') +
        (T === 'escribe' || T === 'hueco' || T === 'dict' ? '<button class="b" data-r="nada">' + tx('niIdea') + '</button>' : '') +
        '<button class="b p" data-r="ok">' + tx('comprobar') + '</button></div>';
      var inp = q(el, 'inp'), f = q(el, 'f'), estado = 0, pistas = 0;
      U.tieneUmlautDe(el, inp);
      if (T === 'dict') {
        var oir = function () { Voz.hablar(e.de); };
        q(el, 'oir').onclick = function (ev) { ev.stopPropagation(); oir(); };
        q(el, 'oir').removeAttribute('data-say');
        chipsVel(q(el, 'vel'), oir);
        if (Voz.disponible) setTimeout(oir, 250); else f.innerHTML = '<span class="note">' + tx('sinVozDict') + '</span>';
      }
      if (q(el, 'pista')) q(el, 'pista').onclick = function () {
        pistas++;
        if (pistas === 1 && it.lit) { q(el, 'pista').textContent = tx('pista2'); f.className = 'fb'; f.innerHTML = litH(it); return; }
        orden(it.de, it.alt, it.es, it);                                   // 2.º toque: pasa a ordenar palabras
      };
      function corregir(rendirse) {
        if (estado) return;
        var v = inp.value;
        if (!rendirse && !v.trim()) return;
        estado = 1; inp.readOnly = true;
        var good;
        if (T === 'conj') good = !rendirse && U.stripP(U.normResp(v)) === U.norm(e.forma);
        else if (T === 'hueco') good = !rendirse && esperado.some(function (r) { return normFrase(v) === normFrase(r) || normFrase(v) === normFrase(it.frase.replace('___', r)); });
        else good = !rendirse && coincide(v, esperado);
        inp.className = 't ' + (good ? 'ok' : 'bad');
        f.className = 'fb ' + (good ? 'ok' : 'bad');
        var h = '';
        if (T === 'conj') {
          var dicho = e.pron.split('/')[0] + ' ' + e.forma;
          h = (good ? '✓ ' : '✗ ') + '<b>' + dicho + '</b>' + say(dicho) + (e.tip ? '<small>' + e.tip + '</small>' : '');
        } else if (T === 'sust') {
          var art = !good && esperado.some(function (x) { return normFrase(v) === normFrase(x.replace(/^(der|die|das) /, '')); });
          h = (good ? '✓ ' : '✗ ') + '<b>' + U.colorize(it.de) + '</b>' + say(it.de) + (art ? '<small>' + tx('faltaArt') + '</small>' : '') +
            (it.plural ? '<small>Plural: ' + U.colorPl(it.plural) + '</small>' : '') + (it.ejemplo ? '<small>' + it.ejemplo + say(it.ejemplo) + '</small>' : '') + litH(it);
        } else if (T === 'hueco') {
          var lleno = it.frase.replace('___', '<b class="hl">' + esperado[0] + '</b>');
          h = (good ? '✓ ' : '✗ ') + lleno + say(lleno) + (it.tip ? '<small>' + it.tip + '</small>' : '');
        } else {
          var corr = esperado[0];
          h = (good ? '✓ ' + esc(sinHtml(corr)) : '✗ ' + diffHtml(v, corr)) + say(corr) +
            (!good && v.trim() ? '<small>' + tx('tuRespuesta', esc(v)) + '</small>' : '') +
            (good && esperado.length > 1 ? '' : (esperado.length > 1 && !good ? '<small>' + tx('tambien') + esperado.slice(1).map(esc).join(' · ') + '</small>' : '')) +
            (T === 'dict' ? '<small>' + esc(e.es || '') + '</small>' : '') + (it.tip ? '<small>' + it.tip + '</small>' : '') + (T === 'escribe' ? litH(it) : '');
        }
        f.innerHTML = h;
        if (T === 'dict' && !good) Voz.hablar(e.de);
        pie(good, T !== 'conj' && v.trim());
      }
      q(el, 'ok').onclick = function () { corregir(false); };
      if (q(el, 'nada')) q(el, 'nada').onclick = function () { corregir(true); };
      inp.addEventListener('keydown', function (ev) {
        if (ev.key !== 'Enter') return;
        ev.preventDefault();
        if (!estado) corregir(false); else if (avanzarFn) avanzarFn();
      });
      if (T !== 'dict') setTimeout(function () { try { inp.focus({ preventScroll: true }); } catch (x) {} }, 30);
    }

    /* ---- ordenar palabras (también la 2.ª pista de «escribe») ---- */
    function orden(de, alt, es, item) {
      var m = de.match(/[.?!]$/), punct = m ? m[0] : '';
      var words = (punct ? de.slice(0, -1) : de).split(' ');
      var sel = [], estado = 0;
      el.innerHTML = '<div class="prompt frase">' + es + '</div>' + litH(item) + '<div class="promptsub">' + tx('ordenaSub') + '</div>' +
        '<div class="slot" data-r="slot"></div><div class="pool" data-r="pool"></div><div class="fb" data-r="f"></div>' +
        '<div class="row" data-r="pie"><button class="b" data-r="clr">' + tx('borrar') + '</button><button class="b p" data-r="ok">' + tx('comprobar') + '</button></div>';
      var slot = q(el, 'slot'), pool = q(el, 'pool'), f = q(el, 'f');
      var idx = words.map(function (w, i) { return i; }), mix = idx;
      for (var k = 0; k < 6 && words.length > 1; k++) { mix = shuffle(idx); if (mix.map(function (i) { return words[i]; }).join(' ') !== words.join(' ')) break; }
      pool.innerHTML = mix.map(function (i) { return '<button class="w" data-i="' + i + '">' + esc(words[i]) + '</button>'; }).join('');
      function pintar() {
        slot.innerHTML = sel.map(function (i, k) { return '<span class="w" data-k="' + k + '">' + esc(words[i]) + '</span>'; }).join('');
        slot.querySelectorAll('[data-k]').forEach(function (s) {
          s.onclick = function () { if (estado) return; var i = sel.splice(+s.dataset.k, 1)[0]; pool.querySelector('[data-i="' + i + '"]').classList.remove('sel'); pintar(); };
        });
      }
      pool.querySelectorAll('.w').forEach(function (b) { b.onclick = function () { if (estado || b.classList.contains('sel')) return; b.classList.add('sel'); sel.push(+b.dataset.i); pintar(); }; });
      q(el, 'clr').onclick = function () { if (estado) return; sel = []; pool.querySelectorAll('.w').forEach(function (b) { b.classList.remove('sel'); }); pintar(); };
      function corregir() {
        if (estado || !sel.length) return; estado = 1;
        var hecha = sel.map(function (i) { return words[i]; }).join(' ') + punct;
        var good = coincide(hecha, [de].concat(alt || []));
        slot.className = 'slot ' + (good ? 'ok' : 'bad');
        f.className = 'fb ' + (good ? 'ok' : 'bad');
        f.innerHTML = (good ? '✓ ' : tx('correctoDos', esc(de)) + ' ') + say(de) + (item && item.tip ? '<small>' + item.tip + '</small>' : '');
        pie(good, false);
      }
      q(el, 'ok').onclick = corregir;
      avanzarFn = null;
      U.onKey(el, function (ev) { if (ev.key === 'Enter' && !estado && el.isConnected) { corregir(); return true; } });
    }

    /* ---- opción múltiple ---- */
    function elige() {
      var cfg = e.cfg || {}, audio = cfg.soloAudio && Voz.disponible;
      var ops = cfg.fijas || shuffle([it.correcta].concat(it.distractores || []));
      var oir = sinHtml(it.audio || it.pregunta);
      el.innerHTML = '<div class="prompt frase" data-r="p">' +
        (audio ? '<button type="button" class="say bigsay" data-say="' + esc(oir) + '">🔊</button><div class="oculto-txt" data-r="txt">' + it.pregunta + '</div>' : it.pregunta) + '</div>' +
        '<div class="promptsub">' + (it.sub ? (cfg.prefijoSub || '') + it.sub : tx('eligeSub')) + '</div>' +
        '<div class="opts" data-r="o">' + ops.map(function (x) { return '<button class="opt" data-v="' + esc(x) + '">' + x + '</button>'; }).join('') + '</div>' +
        '<div class="fb" data-r="f"></div><div class="row" data-r="pie"></div>';
      if (audio) setTimeout(function () { Voz.hablar(oir); }, 250);
      var o = q(el, 'o'), f = q(el, 'f'), estado = 0;
      o.querySelectorAll('button').forEach(function (b) {
        b.onclick = function () {
          if (estado) return; estado = 1;
          var good = b.dataset.v === it.correcta;
          o.querySelectorAll('button').forEach(function (x) { x.disabled = true; if (x.dataset.v === it.correcta) x.classList.add('ok'); });
          if (!good) b.classList.add('bad');
          var t = q(el, 'txt'); if (t) t.classList.remove('oculto-txt');
          f.className = 'fb ' + (good ? 'ok' : 'bad');
          f.innerHTML = (good ? tx('correcto') : tx('era', it.correcta)) + (cfg.decirRespuesta || e.mod === 'hub' ? say(it.correcta) : '') +
            (it.tip ? '<small>' + it.tip + '</small>' : '') + litH(it);
          if (good && !it.tip && !it.lit) setTimeout(function () { terminar(true); }, 900);
          else pie(good, false);
        };
      });
      U.onKey(el, function (ev) {
        if (estado || !el.isConnected || !/^[1-9]$/.test(ev.key)) return;
        var bb = o.querySelectorAll('button')[+ev.key - 1]; if (bb) { bb.click(); return true; }
      });
    }

    /* ---- autoevaluadas: tarjeta (vocabulario que no es sustantivo) y di (hablar) ---- */
    function autoeval() {
      var esDi = T === 'di', estado = 0;
      var preg = esDi ? it.pregunta : it.es != null ? it.es : it.def;
      var oirPreg = esDi && (e.oir || e.cfg && e.cfg.decirPregunta);
      el.innerHTML = (U.dibujo(it) ? '<div class="emo big">' + U.dibujo(it) + '</div>' : '') +
        '<div class="prompt frase">' + preg + (oirPreg ? say(preg) : '') + '</div>' +
        '<div class="promptsub">' + (it.sub || (esDi ? tx('diSub') : tx('piensa'))) + '</div>' +
        (esDi ? '<div data-r="gr"></div>' : '') +
        '<div class="resp" data-r="r" style="display:none"></div>' +
        '<div class="row" data-r="pie"><button class="b p" data-r="rev">' + tx('revelar') + '</button></div>';
      if (esDi) U.grabadora(q(el, 'gr'));
      if (oirPreg && Voz.disponible) setTimeout(function () { Voz.hablar(sinHtml(preg)); }, 250);
      function revelar() {
        if (estado) return; estado = 1;
        var r = q(el, 'r'), resp = esDi ? it.respuesta : it.de != null ? it.de : it.t;
        r.innerHTML = '<div class="modelo">' + (esDi ? resp : U.colorize(resp)) + say(resp) + '</div>' +
          (it.alt && it.alt.length ? '<div class="alt">' + tx('tambien') + it.alt.map(function (a) { return '<span>' + a + say(a) + '</span>'; }).join(' · ') + '</div>' : '') +
          (!esDi && it.ejemplo ? '<div class="alt">' + it.ejemplo + say(it.ejemplo) + '</div>' : '') +
          (it.tip ? '<div class="nota">' + it.tip + '</div>' : '') + litH(it);
        r.style.display = '';
        q(el, 'pie').innerHTML = '<button class="b r" data-r="mal">' + tx('casi') + '</button><button class="b g" data-r="bien">' + tx('loDije') + '</button>';
        q(el, 'mal').onclick = function () { terminar(false); };
        q(el, 'bien').onclick = function () { terminar(true); };
        avanzarFn = null;
      }
      q(el, 'rev').onclick = revelar;
      U.onKey(el, function (ev) {
        if (!el.isConnected) return;
        if (!estado && (ev.key === 'Enter' || ev.key === ' ')) { revelar(); return true; }
        if (estado && (ev.key === '1' || ev.key === 'ArrowLeft')) { terminar(false); return true; }
        if (estado && (ev.key === '2' || ev.key === 'ArrowRight')) { terminar(true); return true; }
      });
    }
  }
  function IDI() { return Motor.idioma.clave; }

  /* ================= correr: una serie de tareas ================= */
  /* lista: [{id, sec}] (sec = título de sección, opcional). o.alFin(res) con {ok, n, fallados, porPatron}.
     o.sesion = nombre corto: al llegar al final se guarda como sesión terminada (Progreso.sesion).
     o.alPaso(estado) antes de cada ejercicio, o.desde = ese estado: para dejarlo a medias y seguir luego.
     Minutos = tiempo activo: entre un paso y el siguiente cuentan como mucho 3 min. */
  var PAUSA_MAX = 3 * 60000;
  function correr(el, lista, o) {
    o = o || {};
    var clave = IDI(), marca = Date.now(), d = o.desde ? JSON.parse(JSON.stringify(o.desde)) : {};
    var cola = d.cola || lista.slice(), total = d.total || lista.length, hechos = d.hechos || 0, ok = d.ok || 0, vueltas = d.vueltas || {}, fallados = d.fallados || [], porId = d.porId || {}, activo = d.activo || 0;
    el.innerHTML = '<div class="run"><div class="runbar"><span data-r="bar"></span></div><div class="runsec" data-r="sec"></div><div data-r="t"></div></div>';
    var host = q(el, 't');
    function sig() {
      var ya = Date.now(); activo += Math.max(0, Math.min(ya - marca, PAUSA_MAX)); marca = ya;
      Voz.parar();
      if (!cola.length) return final();
      /* copia: lo guardado no debe cambiar cuando la cola sigue avanzando */
      if (o.alPaso) o.alPaso(JSON.parse(JSON.stringify({ cola: cola, total: total, hechos: hechos, ok: ok, vueltas: vueltas, fallados: fallados, porId: porId, activo: activo })));
      var x = cola.shift(), e = Indice.get(clave, x.id) || x.e;
      if (!e) return sig();
      q(el, 'bar').style.width = Math.round(100 * hechos / total) + '%';
      q(el, 'sec').textContent = x.sec || '';
      var cont = document.createElement('div'); host.innerHTML = ''; host.appendChild(cont);
      tarea(cont, e, function (good) {
        if (!vueltas[x.id]) { hechos++; if (good) ok++; porId[x.id] = good; if (!good) fallados.push(x.id); }
        if (!good && !vueltas[x.id]) { vueltas[x.id] = 1; cola.splice(Math.min(cola.length, 3), 0, x); }   // vuelve una vez, a las 3
        sig();
      }, { sinRegistrar: vueltas[x.id] });
      window.scrollTo(0, 0);
    }
    function final() {
      q(el, 'bar').style.width = '100%'; q(el, 'sec').textContent = '';
      var res = { ok: ok, n: total, fallados: fallados, porId: porId };
      if (o.sesion && total && clave === 'de') Progreso.sesion(activo, o.sesion + ': ' + ok + '/' + total + ' bien');   // solo alemán
      if (o.alFin) o.alFin(res, host); else host.innerHTML = '<div class="card"><h2>' + tx('finTit') + '</h2><p>' + tx('finBien', ok, total) + '</p></div>';
    }
    sig();
  }

  /* ================= patrones: puntuación ================= */
  function puntuar(pat) {
    var n = pat.ids.length, dom = 0, flo = 0, vis = 0;
    pat.ids.forEach(function (id) { var s = Progreso.estado(id); if (s !== 'nuevo') vis++; if (s === 'dominado') dom++; else if (s === 'flojo') flo++; });
    var ch = (Progreso.meta('chequeo') || {}).res || {}, c = ch[pat.p.id];
    /* fuerza 0–1: mezcla de dominio y del último chequeo; sin datos = 0 (va primero). */
    var fuerza = (vis ? dom / n : 0) * 0.6 + (c ? c[0] / c[1] : vis ? dom / Math.max(1, vis) : 0) * 0.4 - flo * 0.04;
    return { n: n, dom: dom, flo: flo, vis: vis, pct: n ? Math.round(100 * dom / n) : 0, fuerza: fuerza, chequeo: c };
  }
  var ORDEN_TIPO = { elige: 0, conj: 1, hueco: 1, orden: 2, escribe: 3, di: 4, dict: 5 };
  /* Escalera de práctica: primero lo que aún no domina, de reconocer a producir. */
  function escalera(pat, max) {
    var clave = IDI(), ids = pat.ids.slice();
    var peso = function (id) { var s = Progreso.estado(id); return s === 'flojo' ? 0 : s === 'nuevo' ? 1 : s === 'proceso' ? 2 : 3; };
    ids = shuffle(ids).sort(function (a, b) { return peso(a) - peso(b); }).slice(0, max || 10);
    return ids.sort(function (a, b) { return (ORDEN_TIPO[Indice.get(clave, a).tipo] || 0) - (ORDEN_TIPO[Indice.get(clave, b).tipo] || 0); });
  }

  /* ================= ☀️ Hoy ================= */
  function hoyStr(d) { d = d || new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function apuntarRacha() {
    var r = Progreso.meta('racha') || { u: '', n: 0 }, hoy = hoyStr(), ayer = hoyStr(new Date(Date.now() - DIA));
    if (r.u === hoy) return r.n;
    r.n = r.u === ayer ? r.n + 1 : 1; r.u = hoy; Progreso.meta('racha', r); return r.n;
  }
  function rachaActual() { var r = Progreso.meta('racha'); if (!r) return 0; return r.u === hoyStr() || r.u === hoyStr(new Date(Date.now() - DIA)) ? r.n : 0; }

  function armarHoy(clave) {
    var I = Indice.de(clave), usados = {}, lista = [], cuenta = { rep: 0, pat: 0, nue: 0, oir: 0, hab: 0 }, flojos = 0;
    function poner(id, sec, k) {
      if (!id || usados[id] || !I.idx[id]) return false;
      usados[id] = 1; lista.push({ id: id, sec: sec }); cuenta[k]++;
      if (k === 'rep' && Progreso.estado(id) === 'flojo') flojos++;
      return true;
    }
    /* 1) patrón de hoy: el más flojo (4 ítems, de reconocer a producir) */
    var pats = I.patrones.map(function (x) { return { x: x, s: puntuar(x) }; }).sort(function (a, b) { return a.s.fuerza - b.s.fuerza; });
    var pat = pats[0] && pats[0].x, secP = pat ? tx('secPatron', pat.p.titulo) : '';
    var bloqueP = pat ? escalera(pat, 4) : [];
    /* 2) repaso: lo vencido (máx. 12), sin dictados ni hablar (van en su sección) */
    var venc = Indice.pendientes(clave), rep = [];
    venc.forEach(function (id) { var t = I.idx[id].tipo; if (rep.length < 12 && t !== 'dict' && !/^mu\.hab\./.test(id)) rep.push(id); });
    /* 3) nuevos si hay poco que repasar: frases para escribir, trampas de verbos, sustantivos (M1 → M4) */
    var nuevos = [];
    if (rep.length < 12) {
      var cand = I.orden.filter(function (id) {
        var e = I.idx[id];
        return Progreso.estado(id) === 'nuevo' && (e.tipo === 'escribe' || e.tipo === 'sust' || (e.tipo === 'conj' && e.trampa) || (e.tipo === 'elige' && e.mod !== 'hub' && !(e.cfg && e.cfg.soloAudio)));
      });
      var porMod = {}; cand.forEach(function (id) { var m = I.idx[id].mod; (porMod[m] = porMod[m] || []).push(id); });
      var mods = Object.keys(porMod).sort(), i = 0, falta = Math.min(8, 14 - rep.length);
      while (nuevos.length < falta && mods.some(function (m) { return porMod[m].length; })) {
        var m = mods[i++ % mods.length], pool = porMod[m]; if (!pool.length) continue;
        nuevos.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
      }
    }
    /* 4) escuchar: 3 dictados (vencidos primero, luego nuevos de frases e historias) */
    var dict = venc.filter(function (id) { return I.idx[id].tipo === 'dict'; }).slice(0, 3);
    if (dict.length < 3) dict = dict.concat(shuffle(I.orden.filter(function (id) { return I.idx[id].tipo === 'dict' && Progreso.estado(id) === 'nuevo'; })).slice(0, 3 - dict.length));
    /* 5) hablar: 1 pregunta (vencida o nueva) */
    var hab = venc.filter(function (id) { return /^mu\.hab\./.test(id); }).slice(0, 1);
    if (!hab.length) hab = shuffle(I.orden.filter(function (id) { return /^mu\.hab\./.test(id) && Progreso.estado(id) === 'nuevo'; })).slice(0, 1);
    if (!hab.length) hab = shuffle(I.orden.filter(function (id) { return /^mu\.hab\./.test(id); })).slice(0, 1);

    var mitad = Math.ceil(rep.length / 2);
    rep.slice(0, mitad).forEach(function (id) { poner(id, tx('secRepaso'), 'rep'); });
    bloqueP.forEach(function (id) { poner(id, secP, 'pat'); });
    rep.slice(mitad).forEach(function (id) { poner(id, tx('secRepaso'), 'rep'); });
    nuevos.forEach(function (id) { poner(id, tx('secNuevo'), 'nue'); });
    dict.forEach(function (id) { poner(id, tx('secOir'), 'oir'); });
    hab.forEach(function (id) { poner(id, tx('secHablar'), 'hab'); });
    return { lista: lista, pat: pat, cuenta: cuenta, flojos: flojos };
  }

  /* ---------- El diario: UNO al día (2026-12-23) ----------
     Progreso.meta('diario') = {d: día, est: por dónde va} mientras está a medias;
     {d, hecho: hora, ok, n, fallados: [ids]} cuando lo termina. Otro día → se ignora y toca uno nuevo.
     Lo que haga después es «práctica extra»: se guarda como sesión, pero no toca el diario ni la racha. */
  function diarioDeHoy() { var d = Progreso.meta('diario'); return d && d.d === hoyStr() ? d : null; }
  function diarioHecho() { var d = diarioDeHoy(), r = Progreso.meta('racha'); return !!(d && d.hecho) || !!(r && r.u === hoyStr()); }
  function listaFallos(clave, ids) {
    var es = (ids || []).map(function (id) { return Indice.get(clave, id); }).filter(Boolean);
    if (!es.length) return '';
    return '<h3>' + tx('fallosTit', es.length) + '</h3><p class="note">' + tx('fallosNota') + '</p>' + es.map(function (e) {
      var t = etiqueta(e); return '<div class="fl"><div>' + esc(t.de) + say(t.de) + '<small>' + esc(t.es || '') + '</small></div></div>';
    }).join('');
  }

  Motor.DRILLS.sesion = function (el) {
    var clave = IDI();
    function portada() {
      var hecho = diarioHecho(), d = diarioDeHoy(), rr = rachaActual(), plan = null, h;
      var fuego = rr ? ' <span class="racha">🔥 ' + rr + ' ' + tx(rr === 1 ? 'racha1' : 'rachaDias') + '</span>' : '';
      if (hecho) {
        h = '<h2>' + tx('diarioHechoTit') + fuego + '</h2><p>' + (d && d.n ? tx('diarioRes', d.ok, d.n) + ' ' : '') + tx('diarioVuelve') + '</p>' +
          listaFallos(clave, d && d.fallados) +
          '<p class="note extra">' + tx('extraNota') + '</p><div class="row"><button class="b" data-r="ex">' + tx('extra') + '</button></div>';
      } else if (d && d.est) {
        h = '<h2>' + tx('hoyTit') + fuego + '</h2><p>' + tx('diarioMedias', d.est.hechos, d.est.total) + '</p>' +
          '<div class="row"><button class="b p big" data-r="go">' + tx('seguirDiario') + '</button></div>';
      } else {
        plan = armarHoy(clave);
        var k = plan.cuenta, li = [];
        if (k.rep) li.push(tx('traeRep', k.rep) + (plan.flojos ? ' ' + tx('traeFlojos', plan.flojos) : ''));
        if (k.pat) { var s = puntuar(plan.pat); li.push(tx('traePat', k.pat, plan.pat.p.titulo) + ' ' + (s.chequeo ? tx('porChequeo', s.chequeo[0], s.chequeo[1]) : s.vis ? tx('porDominio', s.pct) : tx('porNuevo'))); }
        if (k.nue) li.push(tx('traeNue', k.nue));
        if (k.oir) li.push(tx('traeOir', k.oir));
        if (k.hab) li.push(tx('traeHab', k.hab));
        h = '<h2>' + tx('hoyTit') + fuego + '</h2><p>' + tx('diarioPend', plan.lista.length, Math.max(5, Math.round(plan.lista.length * 0.6))) + '</p>' +
          '<ul class="trae">' + li.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' +
          '<div class="row"><button class="b p big" data-r="go">' + tx('empezar') + '</button></div>';
      }
      el.innerHTML = '<div class="card hoy" data-r="port">' + h + '<p class="note fuego">' + tx('rachaNota') + '</p></div>' + tarjetaChequeo();
      if (q(el, 'go')) q(el, 'go').onclick = function () { diario(plan ? plan.lista : [], d && d.est); };
      if (q(el, 'ex')) q(el, 'ex').onclick = extra;
      if (q(el, 'ch')) q(el, 'ch').onclick = function () { chequeo(el, clave, portada); };
      if (q(el, 'dx')) q(el, 'dx').onclick = function () { resultados(el, clave, Progreso.meta('chequeo').res, portada); window.scrollTo(0, 0); };
    }
    /* Sin hacer: se ofrece. Hecho: es su diagnóstico, y repetirlo queda pequeño. */
    function tarjetaChequeo() {
      var ch = Progreso.meta('chequeo');
      if (!ch) return '<div class="card"><h3 style="margin-top:0">' + tx('chequeoTit') + '</h3><p class="note">' + tx('chequeoNota') + '</p>' +
        '<div class="warn">' + tx('chequeoPrimero') + '</div><div class="row"><button class="b p" data-r="ch">' + tx('hacerChequeo') + '</button></div></div>';
      var f = new Date(ch.t), dd = function (n) { return (n < 10 ? '0' : '') + n; };
      var flojos = Indice.patrones(clave).filter(function (x) { var c = ch.res[x.p.id]; return c && c[0] < c[1]; })
        .sort(function (a, b) { a = ch.res[a.p.id]; b = ch.res[b.p.id]; return a[0] / a[1] - b[0] / b[1]; }).slice(0, 3);
      return '<div class="card"><h3 style="margin-top:0">' + tx('dxTit') + ' · ' + dd(f.getDate()) + '/' + dd(f.getMonth() + 1) + '/' + f.getFullYear() + '</h3>' +
        '<p class="note">' + tx('dxNota') + '</p>' +
        (flojos.length ? '<p class="note"><b>' + tx('dxFlojo') + '</b></p><ul class="trae">' + flojos.map(function (x) { var c = ch.res[x.p.id]; return '<li>' + x.p.titulo + ' · ' + c[0] + '/' + c[1] + '</li>'; }).join('') + '</ul>' : '') +
        '<div class="row"><button class="b" data-r="dx">' + tx('dxVer') + '</button></div><button type="button" class="enlace" data-r="ch">' + tx('dxRepetir') + '</button></div>';
    }
    function diario(lista, est) {
      correr(el, lista, {
        sesion: 'Hoy', desde: est,
        alPaso: function (e) { Progreso.meta('diario', { d: hoyStr(), est: e }); },
        alFin: function (res) {
          apuntarRacha();
          Progreso.meta('diario', { d: hoyStr(), hecho: Date.now(), ok: res.ok, n: res.n, fallados: res.fallados });
          portada(); window.scrollTo(0, 0);
        }
      });
    }
    function extra() {
      correr(el, armarHoy(clave).lista, {
        sesion: 'Práctica extra',
        alFin: function (res, host) {
          host.innerHTML = '<div class="card hoy"><h2>' + tx('extraFin') + '</h2><p>' + tx('diarioRes', res.ok, res.n) + '</p>' + listaFallos(clave, res.fallados) +
            '<div class="row"><button class="b p" data-r="v">' + tx('volver') + '</button></div></div>';
          q(host, 'v').onclick = function () { portada(); window.scrollTo(0, 0); };
        }
      });
    }
    portada();
    return { alMostrar: function () { if (q(el, 'port')) portada(); } };
  };

  /* ================= 🔍 Chequeo de gramática ================= */
  function chequeo(el, clave, volver, alVer) {
    var I = Indice.de(clave), lista = [], dePat = {};
    I.patrones.forEach(function (x) {
      /* 3 por patrón: 2 de producción (escribe/conj/hueco/orden) y 1 de elegir, si hay */
      var prod = shuffle(x.ids.filter(function (id) { var t = I.idx[id].tipo; return t === 'escribe' || t === 'conj' || t === 'hueco' || t === 'orden'; })).slice(0, 2);
      var eli = shuffle(x.ids.filter(function (id) { return I.idx[id].tipo === 'elige'; })).slice(0, 3 - prod.length);
      prod.concat(eli).forEach(function (id) { if (!dePat[id]) { dePat[id] = x.p.id; lista.push({ id: id, sec: tx('secPatron', x.p.titulo) }); } });
    });
    correr(el, lista, {
      sesion: 'Chequeo de gramática',
      alFin: function (res, host) {
        var r = {};
        Object.keys(res.porId).forEach(function (id) { var p = dePat[id]; r[p] = r[p] || [0, 0]; r[p][1]++; if (res.porId[id]) r[p][0]++; });
        Progreso.meta('chequeo', { t: Date.now(), res: r });
        resultados(host, clave, r, volver, alVer);
      }
    });
  }
  function resultados(host, clave, r, volver, alVer) {
    var pats = Indice.patrones(clave).filter(function (x) { return r[x.p.id]; })
      .sort(function (a, b) { return r[a.p.id][0] / r[a.p.id][1] - r[b.p.id][0] / r[b.p.id][1]; });
    host.innerHTML = '<div class="card"><h2>' + tx('resChequeo') + '</h2><p class="note">' + tx('resNota') + '</p>' +
      pats.map(function (x) {
        var c = r[x.p.id], pct = Math.round(100 * c[0] / c[1]);
        return '<button class="patres" data-p="' + x.p.id + '"><span class="pn">' + x.p.titulo + '</span><span class="pb"><i style="width:' + Math.max(4, pct) + '%" class="' + (pct < 50 ? 'lo' : pct < 100 ? 'mid' : 'hi') + '"></i></span><span class="pc">' + c[0] + '/' + c[1] + '</span></button>';
      }).join('') + '<div class="row"><button class="b" data-r="v">' + tx('volver') + '</button></div></div>';
    host.querySelectorAll('.patres').forEach(function (b) { b.onclick = function () { if (alVer) alVer(b.dataset.p); else verPatronEn(host, clave, b.dataset.p, volver); }; });
    q(host, 'v').onclick = volver;
  }

  /* ================= 🧩 Gramática por patrones ================= */
  function diagrama(filas) {
    return '<div class="sk">' + filas.map(function (f) {
      return '<div class="skr">' + ['p1', 'v', 'm', 'e'].map(function (c, i) { return f[i] ? '<span class="' + c + '">' + esc(f[i]) + '</span>' : (c === 'p1' ? '<span class="p1 vac">·</span>' : ''); }).join('') + '</div>';
    }).join('') + '<div class="skl"><span class="p1">1</span><span class="v">verbo (2.º)</span><span class="m">…</span><span class="e">final</span></div></div>';
  }
  function verPatronEn(el, clave, pid, volver) {
    var x = Indice.patrones(clave).filter(function (y) { return y.p.id === pid; })[0]; if (!x) return volver();
    var p = x.p, s = puntuar(x);
    el.innerHTML = '<div class="card patron"><button class="atras" data-r="v">' + tx('volver') + '</button>' +
      '<h2>' + p.titulo + ' <small class="mods">' + (p.modulos || '') + '</small></h2>' +
      '<p class="regla">' + p.regla + '</p>' + diagrama(p.diagrama || []) +
      '<h3>' + tx('ejemplos') + '</h3>' + p.ejemplos.map(function (e) {
        return '<div class="ej"><b>' + esc(e.de) + '</b>' + say(e.de) + '<div class="ejes">' + e.es + '</div>' + (e.lit ? '<div class="lit">' + tx('lit') + ' ' + e.lit + '</div>' : '') + '</div>';
      }).join('') +
      (p.trampa ? '<div class="warn"><b>' + tx('trampa') + ':</b> ' + p.trampa + '</div>' : '') +
      '<div class="medidor"><span><i style="width:' + s.pct + '%"></i></span>' + (s.vis ? tx('dominio', s.pct) : tx('sinPracticar')) + (s.flo ? ' · ' + tx('flojosN', s.flo) : '') + '</div>' +
      '<div class="row"><button class="b p big" data-r="go">' + tx('practicar', Math.min(10, s.n)) + '</button></div></div>';
    q(el, 'v').onclick = volver;
    q(el, 'go').onclick = function () {
      var sec = tx('secPatron', p.titulo);
      correr(el, escalera(x, 10).map(function (id) { return { id: id, sec: sec }; }), {
        sesion: 'Patrón «' + p.titulo.replace(/<[^>]*>/g, '') + '»',
        alFin: function (res, host) {
          host.innerHTML = '<div class="card"><h2>' + tx('finTit') + '</h2><p>' + tx('finBien', res.ok, res.n) + '</p>' +
            '<div class="row"><button class="b" data-r="v">' + tx('volver') + '</button><button class="b p" data-r="m">' + tx('seguirOtra') + '</button></div></div>';
          q(host, 'v').onclick = function () { verPatronEn(el, clave, pid, volver); };
          q(host, 'm').onclick = function () { verPatronEn(el, clave, pid, volver); q(el, 'go').click(); };
        }
      });
    };
    window.scrollTo(0, 0);
  }
  Motor.DRILLS.muster = function (el) {
    var clave = IDI();
    function lista() {
      var pats = Indice.patrones(clave), ch = Progreso.meta('chequeo');
      el.innerHTML = '<div class="card"><h3 style="margin-top:0">' + tx('chequeoTit') + '</h3><p class="note">' + tx('chequeoNota') + '</p>' +
        '<div class="row"><button class="b' + (ch ? '' : ' p') + '" data-r="ch">' + tx('hacerChequeo') + '</button>' + (ch ? '<button class="b" data-r="res">' + tx('resChequeo') + '</button>' : '') + '</div></div>' +
        pats.map(function (x) {
          var s = puntuar(x);
          return '<button class="patcard" data-p="' + x.p.id + '"><span class="ico">' + esc(x.p.icono || '•') + '</span><span class="pt"><b>' + x.p.titulo + '</b>' +
            '<span class="pm">' + (x.p.modulos || '') + ' · ' + (s.vis ? tx('dominio', s.pct) : tx('sinPracticar')) + (s.flo ? ' · <span class="bad">' + tx('flojosN', s.flo) + '</span>' : '') + '</span>' +
            '<span class="medidor"><span><i style="width:' + s.pct + '%"></i></span></span></span><span class="flecha">›</span></button>';
        }).join('');
      el.querySelectorAll('.patcard').forEach(function (b) { b.onclick = function () { verPatronEn(el, clave, b.dataset.p, lista); }; });
      q(el, 'ch').onclick = function () { chequeo(el, clave, lista); };
      if (q(el, 'res')) q(el, 'res').onclick = function () { resultados(el, clave, ch.res, lista); };
      window.scrollTo(0, 0);
    }
    lista();
    return { alMostrar: function () { if (el.querySelector('.patcard')) lista(); } };
  };

  /* ================= 🎧 Historias ================= */
  Motor.DRILLS.historias = function (el, cfg, mod) {
    var clave = IDI(), hs = Indice.de(clave).historias, P = mod.personajes || {}, cur = hs[0];
    function hecha(h) { return h.preguntas.every(function (x) { return Progreso.estado(x.id) !== 'nuevo'; }); }
    function pintar() {
      el.innerHTML = '<div class="bar" data-r="bar"></div><div data-r="h"></div>';
      var b = q(el, 'bar');
      b.innerHTML = hs.map(function (h) { return '<button class="chip' + (h === cur ? ' on' : '') + '" data-h="' + h.id + '">' + (hecha(h) ? tx('historiaHecha') + ' ' : '') + h.modulo + ' · ' + esc(h.titulo) + '</button>'; }).join('');
      b.querySelectorAll('button').forEach(function (x) { x.onclick = function () { Voz.parar(); cur = hs.filter(function (h) { return h.id === x.dataset.h; })[0]; pintar(); }; });
      historia(q(el, 'h'), cur);
    }
    function historia(host, h) {
      var oyendo = false;
      host.innerHTML = '<h3 style="margin-top:4px">' + esc(h.titulo) + '</h3><p class="note">' + h.nota + '</p>' +
        '<div class="row"><button class="b p" data-r="play">' + tx('escuchar') + '</button><button class="b" data-r="txt">' + tx('verTexto') + '</button></div>' +
        '<div class="vel" data-r="vel"></div>' +
        '<div class="guion oculto-guion" data-r="g">' + h.lineas.map(function (l, i) {
          var p = P[l.p] || { nombre: l.p };
          return '<div class="gl" data-i="' + i + '"><span class="quien q' + (p.voz || 'f') + '">' + esc(p.nombre) + '</span> <span class="gde">' + esc(l.de) + '</span>' + say(l.de) + '<div class="ges">' + esc(l.es) + '</div></div>';
        }).join('') + '</div>' +
        '<div data-r="preg"></div>';
      chipsVel(q(host, 'vel'));
      var g = q(host, 'g'), play = q(host, 'play');
      g.querySelectorAll('.gl').forEach(function (d) { d.onclick = function (ev) { if (!ev.target.closest('.say')) d.classList.toggle('vees'); }; });
      play.onclick = function () {
        if (!Voz.disponible) { g.classList.remove('oculto-guion'); preguntas(); return; }
        if (oyendo) { Voz.parar(); oyendo = false; play.textContent = tx('escuchar'); return; }
        oyendo = true; play.textContent = tx('parar');
        Voz.dialogo(h.lineas.map(function (l) { return { texto: l.de, voz: (P[l.p] || {}).voz || 'f' }; }), {
          alLinea: function (i) { g.querySelectorAll('.gl').forEach(function (d) { d.classList.toggle('ahora', +d.dataset.i === i); }); },
          alFin: function () { oyendo = false; play.textContent = tx('escuchar'); g.querySelectorAll('.gl').forEach(function (d) { d.classList.remove('ahora'); }); preguntas(); }
        });
      };
      q(host, 'txt').onclick = function () { var o = g.classList.toggle('oculto-guion'); this.textContent = tx(o ? 'verTexto' : 'ocultarTexto'); };
      var hechas = false;
      function preguntas() {
        if (hechas) return; hechas = true;
        var ph = q(host, 'preg');
        ph.innerHTML = '<h3>' + tx('preguntas') + '</h3><div data-r="pq"></div>';
        correr(q(ph, 'pq'), h.preguntas.map(function (x) { return { id: x.id, e: { id: x.id, tipo: 'elige', it: x, cfg: {} } }; }), {
          alFin: function (res, cont) { cont.innerHTML = '<p class="fb ' + (res.ok === res.n ? 'ok' : '') + '">' + tx('finBien', res.ok, res.n) + '</p>'; g.classList.remove('oculto-guion'); q(host, 'txt').textContent = tx('ocultarTexto'); }
        });
      }
      if (hecha(h)) preguntas();
    }
    pintar();
    return { alMostrar: function () { Voz.parar(); } };
  };

  /* ================= ✍️ Dictado ================= */
  Motor.DRILLS.dictado = function (el) {
    var clave = IDI(), I = Indice.de(clave);
    var todos = I.orden.filter(function (id) { return I.idx[id].tipo === 'dict'; });
    var mods = {}; todos.forEach(function (id) { var e = I.idx[id]; var k = e.historia ? '__hist' : e.mod; (mods[k] = mods[k] || []).push(id); });
    var chips = [['__todas', tx('dictTodas')]].concat(Object.keys(mods).filter(function (k) { return k !== '__hist'; }).sort().map(function (k) { return [k, MODULOS[k].nombreCorto]; }));
    if (mods.__hist) chips.push(['__hist', tx('dictHist')]);
    chips.push(['__fallos', tx('dictFallos')]);
    var sel = '__todas', mazo = null;
    el.innerHTML = '<div class="bar" data-r="bar"></div><div data-r="t"></div><div class="score" data-r="sc" style="text-align:center;margin-top:9px"></div>';
    var marcar = U.Marcador(q(el, 'sc'));
    function fuente() {
      if (sel === '__todas') return todos;
      if (sel === '__fallos') { var f = todos.filter(function (id) { return Progreso.estado(id) === 'flojo'; }); return f.length ? f : todos; }
      return mods[sel];
    }
    function barra() {
      var b = q(el, 'bar');
      b.innerHTML = chips.map(function (c) { return '<button class="chip' + (c[0] === sel ? ' on' : '') + '" data-c="' + c[0] + '">' + c[1] + '</button>'; }).join('');
      b.querySelectorAll('button').forEach(function (x) { x.onclick = function () { sel = x.dataset.c; barra(); mazo = U.Mazo(fuente(), function (id) { return id; }); sig(); }; });
    }
    function sig() {
      var id = mazo.siguiente(), cont = document.createElement('div');
      q(el, 't').innerHTML = ''; q(el, 't').appendChild(cont);
      tarea(cont, I.idx[id], function (good) { marcar(good); if (!good) mazo.fallo(id); sig(); });
    }
    if (!Voz.disponible) { el.innerHTML = '<div class="warn">' + tx('sinVozDict') + '</div>'; return; }
    barra(); mazo = U.Mazo(fuente(), function (id) { return id; });
    /* No habla hasta que el usuario lo pide (si no, sonaría al abrir la pestaña). */
    q(el, 't').innerHTML = '<div class="row"><button class="b p big" data-r="go">' + tx('empezar') + '</button></div>';
    q(el, 'go').onclick = sig;
  };

  /* ================= IA: el prompt del centro ================= */
  Motor.DRILLS.ia = function (el, cfg, mod) {
    if (!mod.promptIA) return;
    Motor.DRILLS.speaking(el, cfg, { speaking: { promptIA: mod.promptIA } });
  };

  Motor.practica = { tarea: tarea, correr: correr, normFrase: normFrase, diffHtml: diffHtml, armarHoy: armarHoy, puntuar: puntuar, diagrama: diagrama, diarioHecho: diarioHecho, chipsVel: chipsVel };
})();
