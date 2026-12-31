/* visual.js — la chuleta visual de cada unidad de alemán (desde 2026-12-30). Va después de practica.js.
   Pedido del usuario: falla mucho en los artículos y quería una chuleta divertida, con color e imágenes.

   La idea: cada artículo es un MUNDO con su color. der = hielo (azul) · die = flores (rosa) ·
   das = selva (verde) · plural = sol (amarillo). Se memoriza la cosa DENTRO de su mundo.

   - Drill visual: 4 vistas (Palabras, Artículos, Gramática, Situaciones). Solo mirar y tocar: no puntúa.
     cfg: patrones: ids de «muster» del centro que se enseñan · akk: true → máquina der → den.
     datos: mod.vocabulario, mod.verbos, mod.escenas [{emo, lugar, decor, otro, voz, lineas: [[0|1, de, es]]}] (1 = tú).
   - Drill mundos: el juego. Sale una palabra con su dibujo y eliges mundo. Registra <id sustantivo>.gen. */
(function () {
  'use strict';
  var U = Motor.util, tx = U.tx, q = U.q, esc = U.esc, say = U.say, shuffle = U.shuffle, sinHtml = U.sinHtml, dibujo = U.dibujo, mundoDe = U.mundoDe;

  Motor.textos('es', {
    vPal: '🖼️ Palabras', vArt: '🧊 Artículos', vGram: '🧩 Gramática', vSit: '💬 Situaciones',
    verTodo: '👁 Todo', taparArt: '🙈 Tapar artículo', taparDe: '🙈 Tapar alemán', cerrar: 'Cerrar',
    palNota: 'Toca una palabra para oírla y ver su plural y un ejemplo.', palTapNota: 'Dilo en voz alta y toca para destapar.',
    mundosTit: 'Cada artículo es un mundo', mundosNota: 'Imagina la cosa <b>dentro</b> de su mundo y dilo con el artículo: la mesa congelada (<b class="der">der</b> Tisch), la lámpara llena de flores (<b class="die">die</b> Lampe), la cama en plena selva (<b class="das">das</b> Bett). Cuanto más absurda la imagen, mejor se queda.',
    pistasTit: 'Pistas, y cuánto aciertan', pistasNota: 'Contadas con las palabras que ya conoces, hasta esta unidad.', escapan: 'Se escapan:', aciertan: '{0} de {1}',
    sinPista: 'De memoria', sinPistaNota: 'Estas no siguen ninguna pista: aquí es donde ayuda el mundo.', compTit: 'Palabras pegadas: manda la última',
    maqVerbo: 'Máquina de verbos', maqVerboNota: 'Elige persona y verbo. En color, lo que cambia. ⚡ = irregular.',
    maqAkk: 'Máquina der → den', maqAkkNota: 'Elige una cosa y mira qué pasa cuando la <b>tienes</b> o la <b>ves</b>. Solo cambia el mundo de hielo.',
    cambia: '¡Cambia!', noCambia: 'No cambia', otras: '🎲 Otras cosas', reglas: 'Las reglas en dibujo',
    escOir: '▶ Oír la escena', escParar: '⏹ Parar', escTapar: '🙈 Tapar lo mío', escVer: '👁 Ver lo mío', escNota: 'Toca una frase para oírla y ver qué significa.',
    estaUnidad: 'Esta unidad', hastaAqui: 'Todo hasta aquí', reto: '⚡ 60 segundos',
    juegoNota: 'Mira el dibujo, di la palabra en voz alta y mándala a su mundo.', imagina: 'Imagínalo {0}.',
    enDer: 'congelado dentro de un bloque de hielo 🧊', enDie: 'cubierto de flores rosas 🌸', enDas: 'perdido en la selva verde 🌿',
    retoFin: '⏱ ¡Tiempo!', retoRes: '{0} bien, {1} mal.', record: 'Tu récord: {0}', recordNuevo: '🏆 ¡Récord nuevo!', retoYa: 'Empezar los 60 segundos'
  });
  Motor.textos('deui', {
    vPal: '🖼️ Wörter', vArt: '🧊 Artikel', vGram: '🧩 Grammatik', vSit: '💬 Situationen',
    verTodo: '👁 Alles', taparArt: '🙈 Ohne Artikel', taparDe: '🙈 Ohne Deutsch',
    cambia: 'Neu!', noCambia: 'Bleibt gleich', otras: '🎲 Andere Sachen', escOir: '▶ Szene hören', escParar: '⏹ Stopp',
    estaUnidad: 'Diese Einheit', hastaAqui: 'Alles bis hier', reto: '⚡ 60 Sekunden', retoFin: '⏱ Zeit!', record: 'Dein Rekord: {0}', recordNuevo: '🏆 Neuer Rekord!', retoYa: '60 Sekunden starten'
  });

  var MUNDOS = { der: { emo: '🧊', en: 'enDer' }, die: { emo: '🌸', en: 'enDie' }, das: { emo: '🌿', en: 'enDas' }, pl: { emo: '☀️' }, mix: { emo: '🧊🌸' } };
  var corto = function (c) { return c.de.replace(/^(der|die|das)\s+/, ''); };

  /* Pistas de género: {t: título, g: artículo, si(palabra, ítem)}. Los aciertos y las excepciones NO se
     escriben a mano: se cuentan con el vocabulario, así la pista nunca promete más de lo que cumple. */
  var PISTAS = [
    { t: 'Días, meses, estaciones y partes del día', g: 'der', si: function (w, c) { return /\.voc\.monat\./.test(c.id) || /(tag|woch|abend|morgen|mittag|nacht|wochenende)$/i.test(w); } },
    { t: 'Acaba en <b>-er</b>', g: 'der', si: function (w) { return /er$/.test(w); } },
    { t: 'Acaba en <b>-e</b>', g: 'die', si: function (w) { return /e$/.test(w); } },
    { t: 'Acaba en <b>-ung</b>', g: 'die', si: function (w) { return /ung$/.test(w); } },
    { t: 'Acaba en <b>-ur, -ion, -heit, -keit</b>', g: 'die', si: function (w) { return /(ur|ion|heit|keit)$/.test(w); } },
    { t: 'Acaba en <b>-um</b>', g: 'das', si: function (w) { return /um$/.test(w); } },
    { t: 'Acaba en <b>-chen</b> (diminutivo)', g: 'das', si: function (w) { return /chen$/.test(w); } },
    { t: 'Un verbo hecho sustantivo: <b>-essen</b>', g: 'das', si: function (w) { return /essen$/.test(w); } },
    { t: 'Materiales', g: 'das', si: function (w, c) { return /\.voc\.material\./.test(c.id); } }
  ];

  /* Sustantivos con un solo artículo: de este módulo, o de todos los de alemán hasta este. */
  function nombresDe(m) {
    var out = [];
    Object.keys(m.vocabulario || {}).forEach(function (k) { m.vocabulario[k].forEach(function (c) { var g = mundoDe(c); if (g && g !== 'mix' && g !== 'pl' && c.de.indexOf('/') < 0) out.push(c); }); });
    return out;
  }
  function hasta(mod) {
    var out = [], fin = false;
    Motor.modulosDe('de').forEach(function (k) { if (fin || MODULOS[k].hub) return; out = out.concat(nombresDe(MODULOS[k])); if (MODULOS[k] === mod) fin = true; });
    return out;
  }
  function chips(lista, on, attr) {
    return lista.map(function (x) { return '<button type="button" class="chip' + (x[0] === on ? ' on' : '') + '" data-' + attr + '="' + esc(x[0]) + '">' + x[1] + '</button>'; }).join('');
  }
  function alTocar(el, attr, fn) { el.querySelectorAll('[data-' + attr + ']').forEach(function (b) { b.onclick = function () { fn(b.getAttribute('data-' + attr), b); }; }); }
  function mini(c) { return '<button type="button" lang="de" class="mini-w g-' + mundoDe(c) + (corto(c).length > 9 ? ' larga' : '') + '" data-say="' + esc(c.de) + '"><span>' + dibujo(c) + '</span>' + esc(corto(c)) + '</button>'; }

  /* ================= 🎨 Chuleta visual ================= */
  Motor.DRILLS.visual = function (el, cfg, mod) {
    var vistas = [['pal', tx('vPal')], ['art', tx('vArt')], ['gram', tx('vGram')], ['sit', tx('vSit')]].filter(function (v) { return v[0] !== 'sit' || mod.escenas; });
    var vista = 'pal';
    el.innerHTML = '<div class="vistas" data-r="vs"></div><div data-r="v"></div>';
    function pintar() {
      Voz.parar();
      q(el, 'vs').innerHTML = vistas.map(function (v) { return '<button type="button" data-v="' + v[0] + '"' + (v[0] === vista ? ' class="on"' : '') + '>' + v[1] + '</button>'; }).join('');
      alTocar(q(el, 'vs'), 'v', function (v) { vista = v; pintar(); });
      var host = document.createElement('div'); q(el, 'v').innerHTML = ''; q(el, 'v').appendChild(host);
      ({ pal: palabras, art: articulos, gram: gramatica, sit: situaciones })[vista](host);
    }

    /* ---- Palabras: láminas por tema; el fondo es el mundo del artículo ---- */
    function palabras(host) {
      var V = mod.vocabulario, cats = Object.keys(V), cat = cats[0], modo = '';
      host.innerHTML = '<div class="bar" data-r="c"></div><div class="bar" data-r="m"></div><p class="note" data-r="n"></p><div class="lamina" data-r="g"></div>';
      function dib() {
        q(host, 'c').innerHTML = chips(cats.map(function (c) { return [c, esc(c)]; }), cat, 'c');
        q(host, 'm').innerHTML = chips([['', tx('verTodo')], ['art', tx('taparArt')], ['de', tx('taparDe')]], modo, 'm');
        q(host, 'n').textContent = tx(modo ? 'palTapNota' : 'palNota');
        alTocar(q(host, 'c'), 'c', function (c) { cat = c; dib(); });
        alTocar(q(host, 'm'), 'm', function (m) { modo = m; dib(); });
        var g = q(host, 'g');
        g.innerHTML = V[cat].map(function (c, i) {
          var m = mundoDe(c), larga = c.de.length > 17;
          return '<button type="button" class="tile' + (m ? ' g-' + m : '') + (larga ? ' larga' : '') + (modo === 'de' || (modo === 'art' && m) ? ' tapada t-' + modo : '') + '" data-i="' + i + '">' +
            (m ? '<span class="tw">' + MUNDOS[m].emo + '</span>' : '') + '<span class="tp">' + dibujo(c) + '</span>' +
            '<span class="tt" lang="de">' + c.de.split(' / ').map(function (p) { return m ? p.replace(/^(der|die|das) /, '<b class="ta">$1</b> ') : p; }).join('<br>') + '</span><span class="te">' + c.es + '</span></button>';
        }).join('');
        alTocar(g, 'i', function (i, b) {
          var c = V[cat][+i];
          Voz.hablar(sinHtml(c.de).replace(/ \/ /g, ', ').replace(/…/g, ''));
          if (b.classList.contains('tapada')) { b.classList.remove('tapada'); return; }
          var ya = g.querySelector('.ficha-w'), misma = ya && ya.dataset.de === i;
          if (ya) ya.parentNode.removeChild(ya);
          g.querySelectorAll('.tile.abierta').forEach(function (x) { x.classList.remove('abierta'); });
          if (misma) return;
          b.classList.add('abierta');
          var f = document.createElement('div'); f.className = 'ficha-w g-' + (mundoDe(c) || 'no'); f.dataset.de = i;
          f.innerHTML = '<div class="fw1"><span class="tp">' + dibujo(c) + '</span><div><b>' + U.colorize(c.de) + '</b>' + say(c.de) + '<div class="note" style="margin:0">' + c.es + (c.en ? ' · EN ' + c.en : '') + '</div></div></div>' +
            (c.plural ? '<div>Plural: ' + U.colorPl(c.plural) + say(c.plural) + '</div>' : '') + (c.ejemplo ? '<div>' + c.ejemplo + say(c.ejemplo) + '</div>' : '') + U.litH(c);
          /* Después de la última tarjeta de su fila: así no deja huecos ni salta. */
          var t = b, y = b.offsetTop; while (t.nextElementSibling && t.nextElementSibling.offsetTop === y) t = t.nextElementSibling;
          g.insertBefore(f, t.nextElementSibling);
        });
      }
      dib();
    }

    /* ---- Artículos: los tres mundos, las pistas comprobadas y lo que va de memoria ---- */
    function articulos(host) {
      var mios = nombresDe(mod), todos = hasta(mod), conPista = {};
      var pistas = PISTAS.map(function (p) {
        var si = todos.filter(function (c) { return p.si(corto(c), c); });
        var ok = si.filter(function (c) { return c.genero === p.g; }), no = si.filter(function (c) { return c.genero !== p.g; });
        return { p: p, ok: ok, no: no, n: si.length };
      }).filter(function (r) { return r.ok.length >= 2 && r.ok.length / r.n >= 0.6; });
      pistas.forEach(function (r) { r.ok.forEach(function (c) { conPista[c.id] = 1; }); });
      var comp = [];
      todos.forEach(function (c) {
        var w = corto(c), base = todos.filter(function (d) { var x = corto(d); return x.length > 3 && x !== w && w.length > x.length + 2 && w.slice(-x.length) === x.toLowerCase() && d.genero === c.genero; })[0];
        if (base) { comp.push([c, base]); conPista[c.id] = 1; }
      });
      var suelta = mios.filter(function (c) { return !conPista[c.id]; });
      host.innerHTML = '<div class="card"><h2>' + tx('mundosTit') + '</h2><p class="note">' + tx('mundosNota') + '</p>' +
        '<div class="mundos3">' + ['der', 'die', 'das'].map(function (g) {
          return '<div class="mundo g-' + g + '"><div class="mt">' + MUNDOS[g].emo + ' <b>' + g + '</b></div>' + mios.filter(function (c) { return c.genero === g; }).map(mini).join('') + '</div>';
        }).join('') + '</div></div>' +
        '<div class="card"><h2>' + tx('pistasTit') + '</h2><p class="note">' + tx('pistasNota') + '</p>' + pistas.map(function (r) {
          return '<details class="pista g-' + r.p.g + '"><summary><span>' + MUNDOS[r.p.g].emo + ' ' + r.p.t + ' → <b class="' + r.p.g + '">' + r.p.g + '</b></span><span class="pn">' + tx('aciertan', r.ok.length, r.n) + '</span></summary>' +
            '<div class="minis">' + r.ok.map(mini).join('') + '</div>' + (r.no.length ? '<div class="escapan">⚠ ' + tx('escapan') + '</div><div class="minis">' + r.no.map(mini).join('') + '</div>' : '') + '</details>';
        }).join('') +
        (comp.length ? '<details class="pista"><summary><span>🧲 ' + tx('compTit') + '</span></summary>' + comp.map(function (x) {
          return '<div class="comp">' + mini(x[1]) + ' → ' + mini(x[0]) + '</div>'; }).join('') + '</details>' : '') + '</div>' +
        (suelta.length ? '<div class="card"><h2>🧠 ' + tx('sinPista') + '</h2><p class="note">' + tx('sinPistaNota') + '</p><div class="minis">' + suelta.map(mini).join('') + '</div></div>' : '');
    }

    /* ---- Gramática: máquina de verbos, máquina der → den y las reglas dibujadas ---- */
    function gramatica(host) {
      host.innerHTML = '<div data-r="mv"></div><div data-r="ma"></div><div data-r="rg"></div>';
      if (mod.verbos) maquinaVerbos(q(host, 'mv'));
      if (cfg.akk) maquinaAkk(q(host, 'ma'));
      var hub = Object.keys(MODULOS).map(function (k) { return MODULOS[k]; }).filter(function (m) { return m.hub && m.muster; })[0];
      var ps = hub ? hub.muster.filter(function (p) { return (cfg.patrones || []).indexOf(p.id) >= 0; }) : [];
      q(host, 'rg').innerHTML = ps.length ? '<div class="card"><h2>' + tx('reglas') + '</h2>' + ps.map(function (p) {
        return '<details class="pista"><summary><span><span class="pico">' + esc(p.icono) + '</span> ' + p.titulo + '</span></summary><p class="regla">' + p.regla + '</p>' + Motor.practica.diagrama(p.diagrama || []) +
          p.ejemplos.map(function (e) { return '<div class="ej"><b>' + esc(e.de) + '</b>' + say(e.de) + '<div class="ejes">' + e.es + '</div>' + (e.lit ? U.litH(e) : '') + '</div>'; }).join('') +
          (p.trampa ? '<div class="warn">⚠ ' + p.trampa + '</div>' : '') + '</details>';
      }).join('') + '</div>' : '';
    }
    var CARAS = ['🙋', '🫵', '🧑', '👫', '👥', '🎩'];
    function maquinaVerbos(host) {
      var vs = Object.keys(mod.verbos), v = vs[0], p = 0, PR = mod.pronombres;
      host.innerHTML = '<div class="card"><h2>⚙️ ' + tx('maqVerbo') + '</h2><p class="note">' + tx('maqVerboNota') + '</p><div class="tira" data-r="v"></div><div class="caras" data-r="p"></div><div class="pantalla" data-r="x"></div></div>';
      function dib(hablar) {
        q(host, 'v').innerHTML = chips(vs.map(function (x) { return [x, esc(x)]; }), v, 'v');
        q(host, 'p').innerHTML = PR.map(function (x, i) { return '<button type="button" data-p="' + i + '"' + (i === p ? ' class="on"' : '') + '><span>' + CARAS[i] + '</span>' + x + '</button>'; }).join('');
        var vb = mod.verbos[v], f = vb.formas[p], partes = f.split(' '), base = partes[0], pre = partes.slice(1).join(' ');
        var inf = v.replace(/\|/g, ''); if (pre && inf.indexOf(pre) === 0) inf = inf.slice(pre.length);
        var raiz = inf.replace(/e?n$/, ''), reg = base.indexOf(raiz) === 0 && raiz.length > 1;
        var pron = PR[p].split('/')[0], dicho = pron + ' ' + f;
        q(host, 'x').innerHTML = '<span class="mp">' + pron + '</span> ' + (reg ? raiz + '<b>' + base.slice(raiz.length) + '</b>' : '⚡<b>' + base + '</b>') + (pre ? ' … <b class="pre">' + pre + '</b>' : '') + say(dicho) + (vb.tip ? '<small>' + vb.tip + '</small>' : '');
        alTocar(q(host, 'v'), 'v', function (x) { var tira = q(host, 'v').scrollLeft; v = x; dib(true); q(host, 'v').scrollLeft = tira; });
        alTocar(q(host, 'p'), 'p', function (x) { p = +x; dib(true); });
        if (hablar) Voz.hablar(dicho);
      }
      dib();
    }
    function maquinaAkk(host) {
      var ns = nombresDe(mod).filter(function (c) { return c.plural && !c.sinArticulos; }), mesa, sel, tipo = 'def';
      if (ns.length < 3) return;
      host.innerHTML = '<div class="card"><h2>🧊 ' + tx('maqAkk') + '</h2><p class="note">' + tx('maqAkkNota') + '</p><div class="minis" data-r="n"></div><div class="bar" data-r="t" style="margin:10px 0"></div><div data-r="x"></div><div class="row"><button type="button" class="b" data-r="o">' + tx('otras') + '</button></div></div>';
      /* Siempre algún masculino en la mesa: es el único que cambia. */
      function repartir() {
        var ms = shuffle(ns.filter(function (c) { return c.genero === 'der'; })), res = shuffle(ns.filter(function (c) { return c.genero !== 'der'; }));
        mesa = shuffle(ms.slice(0, 3).concat(res.slice(0, 3))); sel = ms[0] || mesa[0];
      }
      function dib(hablar) {
        q(host, 'n').innerHTML = mesa.map(function (c, i) { return '<button type="button" class="mini-w g-' + c.genero + (c === sel ? ' on' : '') + '" data-n="' + i + '"><span>' + dibujo(c) + '</span>' + esc(corto(c)) + '</button>'; }).join('');
        q(host, 't').innerHTML = chips([['def', 'der · die · das'], ['indef', 'ein · eine'], ['neg', 'kein · keine']], tipo, 't');
        var n = U.ART.nom[tipo][sel.genero], a = U.ART.akk[tipo][sel.genero], N = corto(sel), cambia = n !== a;
        var fr = function (ini, art, on) { var t = ini + ' ' + art + ' ' + N + '.'; return '<div class="frase-a g-' + sel.genero + '">' + ini + ' <b class="' + (on ? 'salta' : '') + '">' + art + '</b> ' + esc(N) + '.' + say(t) + '</div>'; };
        q(host, 'x').innerHTML = fr('👉 Das ist', n) + '<div class="flecha-a">' + (cambia ? '⬇️ ' + tx('cambia') : '⬇️ ' + tx('noCambia')) + '</div>' + fr('👀 Ich sehe', a, cambia);
        alTocar(q(host, 'n'), 'n', function (i) { sel = mesa[+i]; dib(true); });
        alTocar(q(host, 't'), 't', function (t) { tipo = t; dib(true); });
        if (hablar) Voz.hablar('Ich sehe ' + a + ' ' + N + '.');
      }
      q(host, 'o').onclick = function () { repartir(); dib(); };
      repartir(); dib();
    }

    /* ---- Situaciones: escenas con globos; se oyen a dos voces y puedes taparte tu parte ---- */
    function situaciones(host) {
      var i = 0, oyendo = false;
      function dib() {
        var s = mod.escenas[i], tapado = false; oyendo = false; Voz.parar();
        host.innerHTML = '<div class="tira" data-r="e">' + chips(mod.escenas.map(function (x, k) { return [String(k), x.emo + ' ' + esc(x.lugar)]; }), String(i), 'e') + '</div>' +
          '<div class="escena"><div class="decor" aria-hidden="true">' + s.decor + '</div><div class="globos">' + s.lineas.map(function (l, k) {
            return '<div class="fila-g' + (l[0] ? ' yo' : '') + '"><span class="av">' + (l[0] ? '🧑' : s.otro) + '</span><button type="button" class="globo" data-g="' + k + '"><span class="gt">' + esc(l[1]) + '</span><small>' + esc(l[2]) + '</small></button></div>';
          }).join('') + '</div></div><p class="note">' + tx('escNota') + '</p>' +
          '<div class="row"><button type="button" class="b p" data-r="oir">' + tx('escOir') + '</button><button type="button" class="b" data-r="tap">' + tx('escTapar') + '</button></div>';
        alTocar(q(host, 'e'), 'e', function (k) { i = +k; dib(); });
        alTocar(host, 'g', function (k, b) { var x = b.classList.contains('oculto-g'); b.classList.remove('oculto-g'); b.classList.toggle('vees', x || !b.classList.contains('vees')); Voz.hablar(s.lineas[+k][1]); });
        var oir = q(host, 'oir'), gs = host.querySelectorAll('.globo');
        var fin = function () { oyendo = false; oir.textContent = tx('escOir'); gs.forEach(function (g) { g.classList.remove('ahora'); }); };
        oir.style.display = Voz.disponible ? '' : 'none';
        oir.onclick = function () {
          if (oyendo) { Voz.parar(); fin(); return; }
          oyendo = true; oir.textContent = tx('escParar');
          Voz.dialogo(s.lineas.map(function (l) { return { texto: l[1], voz: l[0] ? 'm' : s.voz || 'f' }; }), { alLinea: function (k) { gs.forEach(function (g, j) { g.classList.toggle('ahora', j === k); }); }, alFin: fin });
        };
        q(host, 'tap').onclick = function () {
          tapado = !tapado; this.textContent = tx(tapado ? 'escVer' : 'escTapar');
          host.querySelectorAll('.yo .globo').forEach(function (g) { g.classList.toggle('oculto-g', tapado); g.classList.remove('vees'); });
        };
      }
      dib();
    }
    pintar();
  };

  /* ================= 🧊🌸🌿 El juego: manda la palabra a su mundo ================= */
  Motor.DRILLS.mundos = function (el, cfg, mod) {
    var mios = nombresDe(mod), todos = hasta(mod), idDe = function (c) { return c.id + '.gen'; };
    var modos = [['uni', tx('estaUnidad')]].concat(todos.length > mios.length ? [['todo', tx('hastaAqui')]] : []), modo = 'uni', fallosOn = false;
    el.innerHTML = '<p class="note">' + tx('juegoNota') + '</p><div class="bar" data-r="bar"></div><div data-r="z"></div>';
    var mazo, cur, state = 0, timer = null, reloj = null, marcar = null, reto = null;
    var fallos = function () { return todos.filter(function (c) { return Progreso.estado(idDe(c)) === 'flojo'; }); };
    function fuente() { if (modo === 'fallos') { var f = fallos(); if (f.length) return f; modo = 'uni'; } return modo === 'uni' ? mios : todos; }
    function barra() {
      var nf = fallos().length;
      q(el, 'bar').innerHTML = chips(modos.concat(nf ? [['fallos', tx('misFallos') + ' (' + nf + ')']] : []).concat([['reto', tx('reto')]]), modo, 'm');
      alTocar(q(el, 'bar'), 'm', function (m) { modo = m; empezar(); });
    }
    function empezar() {
      clearTimeout(timer); clearInterval(reloj); reto = null;
      mazo = U.Mazo(fuente(), idDe); barra();
      if (modo === 'reto') {
        var rec = Progreso.meta('retoMundos') || 0;
        q(el, 'z').innerHTML = '<p class="promptsub" style="margin-top:14px">' + (rec ? tx('record', rec) : '') + '</p><div class="row"><button type="button" class="b p big" data-r="ya">' + tx('retoYa') + '</button></div>';
        q(el, 'ya').onclick = function () {
          reto = { ok: 0, mal: 0, fin: Date.now() + 60000 }; tablero();
          reloj = setInterval(function () { if (!el.isConnected) return clearInterval(reloj); var s = Math.ceil((reto.fin - Date.now()) / 1000); if (s <= 0) return acabar(); q(el, 'tm').textContent = '⏱ ' + s; }, 250);
        };
        return;
      }
      tablero();
    }
    function acabar() {
      clearInterval(reloj); clearTimeout(timer); state = 2;
      var rec = Progreso.meta('retoMundos') || 0, nuevoR = reto.ok > rec; if (nuevoR) Progreso.meta('retoMundos', reto.ok);
      q(el, 'z').innerHTML = '<div class="fc"><div class="q">' + tx('retoFin') + '</div><div class="ex">' + tx('retoRes', reto.ok, reto.mal) + '</div><div class="hint">' + (nuevoR ? tx('recordNuevo') : tx('record', rec)) + '</div></div><div class="row"><button type="button" class="b p" data-r="ot">' + tx('retoYa') + '</button></div>';
      q(el, 'ot').onclick = function () { empezar(); q(el, 'ya').click(); };
      barra();
    }
    function tablero() {
      q(el, 'z').innerHTML = '<div class="reloj" data-r="tm"></div><div class="carta" data-r="c"></div><div class="puertas" data-r="o">' + ['der', 'die', 'das'].map(function (g) {
        return '<button type="button" class="puerta g-' + g + '" data-v="' + g + '"><span>' + MUNDOS[g].emo + '</span>' + g + '</button>'; }).join('') + '</div>' +
        '<div class="fb" data-r="f"></div><div class="row" data-r="nx" style="display:none"><button type="button" class="b p">' + tx('siguiente') + '</button></div><div class="score" data-r="sc" style="text-align:center;margin-top:9px"></div>';
      marcar = U.Marcador(q(el, 'sc'));
      alTocar(q(el, 'o'), 'v', elegir);
      q(el, 'nx').querySelector('button').onclick = nuevo;
      nuevo();
    }
    function nuevo() {
      clearTimeout(timer); state = 0; cur = mazo.siguiente();
      q(el, 'c').className = 'carta';
      q(el, 'c').innerHTML = '<div class="cp">' + dibujo(cur) + '</div><div class="cw"><span class="gap">&nbsp;?&nbsp;</span> ' + esc(corto(cur)) + '</div><div class="ce">' + cur.es + '</div>';
      q(el, 'f').textContent = ''; q(el, 'f').className = 'fb'; q(el, 'nx').style.display = 'none';
      q(el, 'o').querySelectorAll('button').forEach(function (b) { b.disabled = false; b.classList.remove('bad', 'ok'); });
    }
    function elegir(v) {
      if (state) return; state = 1;
      var good = v === cur.genero, w = corto(cur);
      marcar(good); if (!good) mazo.fallo(cur);
      Progreso.registrar(idDe(cur), good, { de: cur.de, es: 'artículo · ' + cur.es });
      q(el, 'o').querySelectorAll('button').forEach(function (b) { b.disabled = true; if (b.dataset.v === cur.genero) b.classList.add('ok'); else if (b.dataset.v === v) b.classList.add('bad'); });
      q(el, 'c').className = 'carta g-' + cur.genero + (good ? ' bien' : ' mal');
      q(el, 'c').querySelector('.cw').innerHTML = U.colorize(cur.de) + say(cur.de);
      if (reto) { reto[good ? 'ok' : 'mal']++; timer = setTimeout(nuevo, good ? 450 : 1300); return; }
      Voz.hablar(cur.de);
      var p = PISTAS.filter(function (x) { return x.g === cur.genero && x.si(w, cur); })[0];
      q(el, 'f').className = 'fb ' + (good ? 'ok' : 'bad');
      q(el, 'f').innerHTML = (good ? tx('correcto') : tx('era', cur.de)) + '<small>' + (p ? '💡 ' + p.t + ' → <b>' + p.g + '</b>. ' : '') + tx('imagina', tx(MUNDOS[cur.genero].en)) + '</small>';
      if (good) timer = setTimeout(nuevo, 1700); else q(el, 'nx').style.display = '';
    }
    U.onKey(el, function (e) {
      if (state === 1 && e.key === 'Enter' && !reto) { nuevo(); return true; }
      if (!state && cur && /^[1-3]$/.test(e.key) && q(el, 'o')) { elegir(['der', 'die', 'das'][+e.key - 1]); return true; }
    });
    empezar();
    return { alMostrar: function () { if (!reto) barra(); } };
  };
})();
