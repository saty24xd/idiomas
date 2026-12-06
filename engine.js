/* engine.js — motor de la app. Genérico: aquí NO va contenido de ningún módulo.
   Cada módulo (data/modul-0N.js) se registra en MODULOS y declara sus pestañas
   como una lista de bloques: { drill:'nombre', ...config } o { html:'...' }.
   Los drills disponibles están en DRILLS (ver abajo y CLAUDE.md). */
var MODULOS = {};

var Motor = (function () {
  'use strict';

  /* ================= utilidades ================= */
  var norm = function (s) { return String(s).toLowerCase().trim().replace(/ß/g, 'ss').replace(/[’`´]/g, "'").replace(/\s+/g, ' '); };
  var normResp = function (s) { return norm(s).replace(/[.!?¡¿]+$/, '').trim(); };
  var stripP = function (s) { return s.replace(/^(ich|du|er\/sie\/es|er\/es\/sie|er\/sie|er|es|sie\/sie|sie|wir|ihr)\s+/, ''); };
  var pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  var sinHtml = function (s) { return String(s).replace(/<i>.*?<\/i>/g, '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); };
  function say(texto) {
    var t = sinHtml(texto).replace(/…/g, '').trim();
    return t ? '<button type="button" class="say" data-say="' + esc(t) + '" aria-label="Escuchar">🔊</button>' : '';
  }
  function colorize(de) {
    return de.replace(/\bder\b/g, '<span class="der">der</span>').replace(/\bdie\b/g, '<span class="die">die</span>').replace(/\bdas\b/g, '<span class="das">das</span>');
  }
  function colorPl(pl) { return pl.replace(/^die\b/, '<span class="pl">die</span>'); }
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
  var KEYS_HTML = '<div class="keys"><button type="button">ä</button><button type="button">ö</button><button type="button">ü</button><button type="button">ß</button></div>';
  function inputHtml(ph, extra) {
    return '<input class="t" data-r="inp" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" placeholder="' + esc(ph || '') + '"' + (extra || '') + '>';
  }

  /* Marcador con racha */
  function Marcador(el) {
    var n = 0, ok = 0, racha = 0;
    return function (good) {
      n++; if (good) { ok++; racha++; } else racha = 0;
      if (el) el.textContent = ok + ' de ' + n + ' correctas' + (racha >= 3 ? ' · racha ' + racha + ' 🔥' : '');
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
    Voz.hablar(b.getAttribute('data-say'));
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
     datos: mod.vocabulario { 'Categoría': [ {id, de, es, genero, plural, ejemplo, img, en} ] } */
  DRILLS.flashcards = function (el, cfg, mod) {
    var V = mod.vocabulario, cats = Object.keys(V);
    var hayPl = cats.some(function (k) { return V[k].some(function (c) { return c.plural; }); });
    var cat = cats[0], list = [], i = 0, flip = false, dir = 0, done = 0, ok = 0;
    el.innerHTML =
      '<div class="bar" data-r="bar"></div>' +
      '<div class="fc" data-r="card"></div>' +
      '<div class="row"><button class="b r" data-r="mal">Otra vez</button><button class="b g" data-r="bien">La sabía</button></div>' +
      '<div class="row"><button class="b" data-r="flip">Voltear</button><button class="b" data-r="dir">Cambiar sentido</button></div>' +
      '<p class="note" style="margin-top:10px" data-r="info"></p>' +
      '<div class="card"><h3 style="margin-top:0">Truco de géneros</h3>' +
      '<p class="note" style="margin:0">Los colores: <b class="der">der</b> (masc.) · <b class="die">die</b> (fem.) · <b class="das">das</b> (neutro)' +
      (hayPl ? ' · <b class="pl">die</b> (plural)' : '') +
      '. Aprende siempre el artículo <i>con</i> la palabra, nunca sola.</p></div>';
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
      if (cats.length > 1) chips.push(['__todas', 'Todas']);
      if (nf) chips.push(['__fallos', '★ Mis fallos (' + nf + ')']);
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
        card.innerHTML = '<div class="q">¡Ronda terminada!</div><div class="ex">' + ok + ' de ' + done + ' bien</div><div class="hint">toca para repetir la categoría</div>';
        card.onclick = start; q(el, 'info').textContent = ''; return;
      }
      var c = list[i];
      var deH = colorize(c.de) + say(c.de);
      var front = dir === 0 ? c.es : deH, back = dir === 0 ? deH : c.es;
      card.onclick = function (e) { if (e.target.closest('.say')) return; flip = !flip; show(); };
      card.innerHTML = (c.img ? '<img class="fcimg" src="' + esc(c.img) + '" alt="" onerror="this.remove()">' : '') +
        '<div class="q">' + front + '</div>' +
        (flip
          ? '<div class="a">' + back + '</div>' +
            (c.plural ? '<div class="pll">Plural: ' + colorPl(c.plural) + say(c.plural) + '</div>' : '') +
            (c.ejemplo ? '<div class="ex">' + c.ejemplo + say(c.ejemplo) + '</div>' : '') +
            (c.en ? '<div class="en">EN ≈ ' + c.en + '</div>' : '')
          : '<div class="hint">toca para ver la respuesta</div>');
      var nombre = cat === '__todas' ? 'Todas' : cat === '__fallos' ? 'Mis fallos' : cat;
      q(el, 'info').textContent = nombre + ' · tarjeta ' + (i + 1) + ' de ' + list.length + ' · sentido: ' + (dir === 0 ? 'español → alemán' : 'alemán → español');
    }
    function mark(good) {
      if (i >= list.length) return;
      var c = list[i];
      done++; if (good) ok++; else list.push(c);
      Progreso.registrar(c.id, !!good, { de: c.de, es: c.es });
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
    var sets = [['Todos', verbos]];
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
    var mazo = Mazo(combos(verbos), idDe);
    el.innerHTML = '<div class="bar" data-r="bar"></div><div class="prompt" data-r="p"></div><div class="promptsub" data-r="s"></div>' +
      inputHtml(cfg.placeholder || 'bist  /  du bist') + KEYS_HTML +
      '<div class="fb" data-r="f"></div><div class="row"><button class="b p" data-r="btn">Comprobar</button></div>' +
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
      f.textContent = ''; f.className = 'fb'; btn.textContent = 'Comprobar'; inp.focus();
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
      f.innerHTML = (good ? '✓ Correcto' : '✗ Es <b>' + PR[cur.i] + ' ' + a + '</b>') + say(PR[cur.i].split('/')[0] + ' ' + a) + (tip ? '<small>' + tip + '</small>' : '');
      btn.textContent = 'Siguiente →'; state = 1;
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
      '<div class="slot" data-r="slot"></div><div class="pool" data-r="pool"></div><div class="fb" data-r="f"></div>' +
      '<div class="row"><button class="b" data-r="clr">Borrar</button><button class="b p" data-r="btn">Comprobar</button></div>' +
      '<div class="score" data-r="sc" style="text-align:center;margin-top:9px"></div>';
    var cur = null, words = [], sel = [], state = 0, punct = '', marcar = Marcador(q(el, 'sc'));
    var slot = q(el, 'slot'), pool = q(el, 'pool'), f = q(el, 'f'), btn = q(el, 'btn');
    function nuevo() {
      state = 0; sel = []; cur = mazo.siguiente();
      var m = cur.de.match(/[.?!]$/); punct = m ? m[0] : '';
      words = (punct ? cur.de.slice(0, -1) : cur.de).split(' ');
      q(el, 'es').textContent = cur.es;
      var orden = words.map(function (w, i) { return i; }), mix = orden;
      for (var k = 0; k < 6 && words.length > 1; k++) { mix = shuffle(orden); if (mix.map(function (i) { return words[i]; }).join(' ') !== words.join(' ')) break; }
      pool.innerHTML = mix.map(function (i) { return '<button class="w" data-i="' + i + '">' + esc(words[i]) + '</button>'; }).join('');
      pool.querySelectorAll('.w').forEach(function (b) {
        b.onclick = function () { if (state || b.classList.contains('sel')) return; b.classList.add('sel'); sel.push(+b.dataset.i); render(); };
      });
      slot.className = 'slot'; slot.innerHTML = ''; f.textContent = ''; f.className = 'fb'; btn.textContent = 'Comprobar';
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
      f.innerHTML = (good ? '✓ ' + cur.de : '✗ Correcto: <b>' + cur.de + '</b>') + say(cur.de) +
        (good ? '' : '<small>Tú pusiste: ' + esc(built) + '</small>') + (cur.tip ? '<small>' + cur.tip + '</small>' : '');
      btn.textContent = 'Siguiente →';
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
    var mazo = Mazo(items, function (x) { return x.id; });
    el.innerHTML = '<div class="prompt" data-r="p"' + (cfg.estilo ? ' style="' + cfg.estilo + '"' : '') + '></div>' +
      '<div class="promptsub" data-r="s"></div><div class="opts" data-r="o"></div><div class="fb" data-r="f"></div>' +
      '<div class="row" data-r="nx" style="display:none"><button class="b p">Siguiente →</button></div>' +
      (cfg.puntuar ? '<div class="score" data-r="sc" style="text-align:center;margin-top:9px"></div>' : '');
    var cur = null, state = 0, timer = null, marcar = Marcador(q(el, 'sc'));
    var o = q(el, 'o'), f = q(el, 'f'), nx = q(el, 'nx');
    function nuevo() {
      clearTimeout(timer); state = 0; cur = mazo.siguiente();
      q(el, 'p').innerHTML = cur.pregunta + (cfg.decirPregunta ? say(cur.pregunta) : '');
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
      o.querySelectorAll('button').forEach(function (x) { x.disabled = true; if (x.dataset.v === cur.correcta) x.classList.add('ok'); });
      if (!good) b.classList.add('bad');
      f.className = 'fb ' + (good ? 'ok' : 'bad');
      var tip = cur.tip || cfg.tip;
      f.innerHTML = (good ? '✓ Correcto' : (cfg.malTexto || '✗ Era <b>' + cur.correcta + '</b>')) +
        (cfg.decirRespuesta ? say(cur.correcta) : '') + (tip ? '<small>' + tip + '</small>' : '');
      if (good) timer = avanzar(true, cfg.espera, nuevo); else nx.style.display = '';
    }
    nx.querySelector('button').onclick = nuevo;
    onKey(el, function (e) {
      if (state && e.key === 'Enter') { nuevo(); return true; }
      if (!state && /^[1-9]$/.test(e.key)) { var bs = o.querySelectorAll('button'); var bb = bs[+e.key - 1]; if (bb) { elegir(bb); return true; } }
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
      inputHtml('escribe el número…') + '<div data-r="kb">' + KEYS_HTML + '</div>' +
      '<div class="fb" data-r="f"></div><div class="row"><button class="b p" data-r="btn">Comprobar</button></div>' +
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
      f.textContent = ''; f.className = 'fb'; btn.textContent = 'Comprobar';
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
      f.innerHTML = (good ? '✓ ' + de : '✗ Es <b>' + de + '</b>') + say(spoken) + (!good && pista ? '<small>' + pista + '</small>' : '');
      btn.textContent = 'Siguiente →';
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
    var nouns = [];
    Object.keys(mod.vocabulario).forEach(function (k) {
      mod.vocabulario[k].forEach(function (c) { if (/^(der|die|das)$/.test(c.genero || '') && c.plural && !c.sinArticulos) nouns.push(c); });
    });
    var P = cfg.plantillas;
    var modos = cfg.modos;
    var modo = modos[0];
    el.innerHTML = '<div class="bar" data-r="bar"></div><div class="prompt" data-r="p" style="font-size:21px;line-height:1.5"></div>' +
      '<div class="promptsub" data-r="s"></div><div class="opts grid" data-r="o"></div><div class="fb" data-r="f"></div>' +
      '<div class="row" data-r="nx" style="display:none"><button class="b p">Siguiente →</button></div>' +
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
      inputHtml('die …') + KEYS_HTML + '<div class="fb" data-r="f"></div><div class="row"><button class="b p" data-r="btn">Comprobar</button></div>' +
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
      inp.value = ''; inp.className = 't'; inp.readOnly = false; f.textContent = ''; f.className = 'fb'; btn.textContent = 'Comprobar'; inp.focus();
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
      btn.textContent = 'Siguiente →';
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
      h += '<div class="card"><h2>' + (S.fichaTitulo || 'Tu ficha personal — memoriza esto') + '</h2>' +
        (S.fichaNota ? '<p class="note">' + S.fichaNota + '</p>' : '') +
        '<div class="mine">' + S.ficha.map(function (l) { return '<div class="ln">' + l + say(l) + '</div>'; }).join('') + '</div>' +
        (S.aviso ? '<div class="warn">' + S.aviso + '</div>' : '') + '</div>';
    }
    if (S.dialogos) {
      h += '<div class="card"><h2>' + (S.dialogoTitulo || 'Guion del diálogo en pareja') + '</h2>' +
        (S.dialogoNota ? '<p class="note">' + S.dialogoNota + '</p>' : '') +
        '<div class="bar" data-r="roles"><button class="chip on" data-rol="">Leer todo</button><button class="chip" data-rol="A">Ensayo: soy A</button><button class="chip" data-rol="B">Ensayo: soy B</button></div>' +
        '<p class="note" data-r="rolnota" style="display:none">Tus líneas están tapadas: dila en voz alta y luego tócala para comprobar.</p>' +
        S.dialogos.map(function (d) {
          return (d.titulo ? '<h3>' + d.titulo + '</h3>' : '') + '<div class="dial">' + d.lineas.map(function (x) {
            return '<div class="ln" data-rol="' + x.rol + '"><span class="' + (x.rol === 'A' ? 'a1' : 'b1') + '">' + x.rol + ':</span> <span class="txt">' + x.linea + '</span>' + say(x.linea) + '</div>';
          }).join('') + '</div>';
        }).join('') + '</div>';
    }
    if (S.rescate) {
      h += '<div class="card"><h3 style="margin-top:0">' + (S.rescateTitulo || 'Frases de rescate — apréndetelas de memoria') + '</h3>' +
        (S.rescateNota ? '<p class="note" style="margin-bottom:8px">' + S.rescateNota + '</p>' : '') +
        '<table>' + S.rescate.map(function (r) { return '<tr><td><b>' + r.de + '</b>' + say(r.de) + '</td><td class="pr">' + r.es + '</td></tr>'; }).join('') + '</table></div>';
    }
    if (S.promptIA) {
      h += '<div class="card"><h3 style="margin-top:0">Practicar en voz alta con una IA</h3>' +
        '<p class="note" style="margin-bottom:0">Copia esto y pégalo en Gemini / ChatGPT / Claude (modo voz si puedes) para hacer el diálogo en vivo tantas veces como quieras:</p>' +
        '<div class="gem"><b>Prompt</b><textarea readonly data-r="ta">' + esc(S.promptIA) + '</textarea>' +
        '<div class="row"><button class="b" data-r="cp">Copiar prompt</button></div></div></div>';
    }
    el.innerHTML = h;
    var ta = q(el, 'ta');
    if (ta) {
      ta.onclick = function () { ta.select(); };
      q(el, 'cp').onclick = function () {
        var done = function () { q(el, 'cp').textContent = '✓ Copiado'; setTimeout(function () { q(el, 'cp').textContent = 'Copiar prompt'; }, 1800); };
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
    (mod.frases || []).forEach(function () { n++; });
    Object.keys(mod).forEach(function (k) { if (Array.isArray(mod[k]) && mod[k].length && mod[k][0] && mod[k][0].correcta) n += mod[k].length; });
    return n;
  }
  DRILLS.progreso = function (el, cfg, mod) {
    function pintar() {
      var r = Progreso.resumen(mod.prefijo), fl = Progreso.fallados(mod.prefijo, 25);
      el.innerHTML =
        '<div class="card"><h2>Tu progreso en este módulo</h2>' +
        (Progreso.persistente ? '' : '<div class="warn">Este navegador no deja guardar datos: tu progreso se perderá al cerrar la página.</div>') +
        '<div class="stats"><div><b>' + r.vistos + '</b><span>vistos</span></div><div><b style="color:var(--ok)">' + r.dominados + '</b><span>dominados</span></div>' +
        '<div><b>' + r.proceso + '</b><span>en proceso</span></div><div><b style="color:var(--bad)">' + r.flojos + '</b><span>flojos</span></div></div>' +
        '<p class="note" style="margin:6px 0 0">Ítems con datos: ~' + contarItems(mod) + ' + los generativos (artículos, plurales). «Dominado» = 3 seguidas bien. «Flojo» = fallado y aún sin 2 aciertos seguidos.</p></div>' +
        '<div class="card"><h2>Lo que más fallas</h2>' +
        (fl.length ? '<p class="note">Los ejercicios ya te los sacan antes. Repásalos aquí en voz alta.</p>' + fl.map(function (x) {
          var e = x.etiqueta || { de: x.id, es: '' };
          return '<div class="fl"><div>' + colorize(esc(e.de)) + say(e.de) + '<small>' + esc(e.es || '') + '</small></div><div class="n">✗ ' + x.fallos + ' · ✓ ' + x.aciertos + '</div></div>';
        }).join('') : '<p class="note" style="margin:0">Nada flojo todavía. ¡Sigue!</p>') + '</div>' +
        '<div class="card"><h3 style="margin-top:0">🔊 Voz alemana</h3>' +
        '<p class="note">Vale para todos los módulos. Si instalas una voz nueva en el iPhone, cierra y vuelve a abrir la app para que aparezca aquí.</p>' +
        '<select class="t" data-r="voz"></select>' +
        '<div class="row"><button class="b" data-r="probar">🔊 Probar</button></div>' +
        '<p class="note" data-r="vozinfo" style="margin:8px 0 0"></p></div>' +
        '<div class="card"><h3 style="margin-top:0">Pasar el progreso entre iPhone y laptop</h3>' +
        '<p class="note">Cada dispositivo guarda lo suyo. Para pasarlo: <b>Exportar</b> en uno, copia el texto, y pégalo en <b>Importar</b> en el otro (se mezcla, no se pierde nada).</p>' +
        '<div class="row"><button class="b" data-r="ex">Exportar</button><button class="b" data-r="im">Importar</button></div>' +
        '<textarea class="t" data-r="ta" style="display:none"></textarea>' +
        '<div class="row" data-r="okrow" style="display:none"><button class="b p" data-r="ok">Importar este texto</button></div>' +
        '<div class="row"><button class="b r" data-r="del">Borrar progreso de este módulo</button></div></div>';
      pintarVoz();
      q(el, 'voz').onchange = function () { Voz.fijar(this.value); pintarVoz(); Voz.hablar('Hallo! Wie geht es dir?'); };
      q(el, 'probar').onclick = function () { Voz.hablar('Hallo! Ich heiße Sebastian. Wie geht es dir?'); };
      var ta = q(el, 'ta');
      q(el, 'ex').onclick = function () {
        ta.style.display = ''; q(el, 'okrow').style.display = 'none'; ta.value = Progreso.exportar(); ta.select();
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(ta.value).then(function () { q(el, 'ex').textContent = '✓ Copiado'; }, function () {});
      };
      q(el, 'im').onclick = function () { ta.style.display = ''; ta.value = ''; ta.placeholder = 'Pega aquí el texto exportado'; q(el, 'okrow').style.display = ''; ta.focus(); };
      q(el, 'ok').onclick = function () {
        try { var n = Progreso.importar(ta.value); alert('Importado: ' + n + ' ítems actualizados.'); pintar(); }
        catch (e) { alert('Ese texto no es un progreso exportado válido.'); }
      };
      q(el, 'del').onclick = function () { if (confirm('¿Borrar todo tu progreso de este módulo?')) { Progreso.borrar(mod.prefijo); pintar(); } };
    }
    function pintarVoz() {
      var sel = q(el, 'voz'), info = q(el, 'vozinfo'); if (!sel) return;
      var vs = Voz.lista(), ele = Voz.elegida;
      sel.innerHTML = '<option value="">Automática (la mejor que haya)</option>' +
        vs.map(function (v) { return '<option value="' + esc(v.id) + '">' + esc(v.nombre) + '</option>'; }).join('') +
        '<option value="' + Voz.SISTEMA + '">La predeterminada del sistema</option>';
      sel.value = ele;
      if (sel.value !== ele) sel.value = '';
      info.innerHTML = !vs.length ? 'Este dispositivo no tiene voces alemanas. En el iPhone: Ajustes → Accesibilidad → Contenido leído → Voces → Alemán.'
        : ele === Voz.SISTEMA ? 'Usando la voz que el sistema tenga por defecto para alemán.'
        : 'Ahora suena: <b>' + esc(Voz.actual) + '</b> · ' + vs.length + ' voz(es) alemana(s) disponibles.';
    }
    Voz.alCambiar(pintarVoz);
    pintar();
    return { alMostrar: pintar };
  };

  /* ================= shell: módulos, pestañas ================= */
  var actual = null;
  function guardarPref(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function leerPref(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

  function renderModulo(key, tabId) {
    var mod = MODULOS[key]; if (!mod) return;
    actual = key; guardarPref('aleman.modulo', key);
    document.title = mod.tituloPagina || mod.titulo;
    document.getElementById('h1').textContent = mod.titulo;
    document.getElementById('sub').textContent = mod.subtitulo || '';
    document.querySelectorAll('#mods button').forEach(function (b) { b.classList.toggle('on', b.dataset.m === key); });
    var tabs = mod.pestanas.concat([{ id: 'progreso', nombre: '📈 Progreso', bloques: [{ drill: 'progreso' }] }]);
    var nav = document.getElementById('nav'), main = document.getElementById('main');
    teclas = [];
    nav.innerHTML = tabs.map(function (t) { return '<button data-t="' + t.id + '">' + t.nombre + '</button>'; }).join('');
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
            cont.innerHTML = (bl.h2 ? '<h2>' + bl.h2 + '</h2>' : '<h3 style="margin-top:0">' + bl.h3 + '</h3>') + (bl.nota ? '<p class="note">' + bl.nota + '</p>' : '');
            host = document.createElement('div'); cont.appendChild(host);
          }
          sec.appendChild(cont);
          var fn = DRILLS[bl.drill];
          if (!fn) { host.innerHTML = '<div class="warn">Drill desconocido: ' + esc(bl.drill) + '</div>'; return; }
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

  function iniciar() {
    var keys = Object.keys(MODULOS).sort();
    var mods = document.getElementById('mods');
    mods.innerHTML = keys.length > 1 ? keys.map(function (k) { return '<button data-m="' + k + '">' + (MODULOS[k].nombreCorto || k) + '</button>'; }).join('') : '';
    mods.querySelectorAll('button').forEach(function (b) { b.onclick = function () { if (b.dataset.m !== actual) renderModulo(b.dataset.m); }; });
    var h = (location.hash || '').slice(1).split('/');
    var key = MODULOS[h[0]] ? h[0] : (MODULOS[leerPref('aleman.modulo')] ? leerPref('aleman.modulo') : keys[keys.length - 1]);
    renderModulo(key, MODULOS[h[0]] ? h[1] : null);
  }

  return {
    iniciar: iniciar, DRILLS: DRILLS,
    util: { norm: norm, normResp: normResp, stripP: stripP, num2de: num2de, numPartes: numPartes, normNum: normNum, colorize: colorize, clasePlural: clasePlural, say: say }
  };
})();
