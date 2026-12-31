/* pronunciacion.js — pronunciación y fluidez (inglés, desde 2026-12-30). Va después de practica.js.
   Meta del usuario: sonar americano y hablar fluido, no palabras sueltas.

   Texto marcado (lo escribe el mazo): *acento* (sílaba o palabra fuerte) · a_b (se pega: a‿b) · | (pausa).
   La voz lee el texto sin marcas. Cada frase es [marcado, 'cómo suena'].

   Drills:
   - shadowing  → mod.shadowing [{id, emo, corto, quien, titulo, lineas: [[marcado, suena]]}] + textos propios del usuario
                  (Progreso.meta('shadowMio')). Registra <id>.l<n>.
   - decir      → mod[cfg.fuente] [{id, nombre, regla, items: [[marcado, suena]]}]. Registra <id>.<n>.
   - sonidos    → mod.sonidos [{id, nombre, como, pares: [[a, b]], frases: [[marcado, suena]]}]. Registra <id>.<n> (oír) y <id>.f<n> (decir).
   - fluidez    → mod.temas [{id, t, pasos: [..]}]: el mismo relato en 2:00 → 1:30 → 1:00. Registra <id>.
   Los ids salen de la posición: en las listas de frases y pares, AÑADIR SOLO AL FINAL. */
(function () {
  'use strict';
  var U = Motor.util, tx = U.tx, q = U.q, esc = U.esc, shuffle = U.shuffle;

  Motor.textos('en', {
    velocidad: 'Speed', lento: '🐢 Slow', normal: 'Normal', rapido: '🐇 Fast',
    shOir: '1 · Listen', shLinea: '2 · Line by line', shTodo: '3 · All of it',
    shOirNota: 'Don’t speak yet. Listen twice: once for the meaning, once for the <b>tune</b> (what goes up, what gets swallowed).',
    shLineaNota: 'Play it, then talk <b>over</b> it, half a beat behind. Copy the melody, not just the words. Then record yourself.',
    shTodoNota: 'Text hidden. Hit play and shadow the whole thing in one go. Didn’t stumble? Now without the voice.',
    leyenda: '<b class="st">bold</b> = punch it · ‿ = glue it · <span class="pz">|</span> = breathe', comoSuena: 'sounds like',
    oirTodo: '▶ Play it all', parar: '⏹ Stop', verTexto: '👁 Show text', taparTexto: '🙈 Hide text', atras: '←', oirla: '🔊 Listen',
    mio: '✍️ Yours', mioTit: 'Your own lines', mioNota: 'Got a scene you love? Type what they say, one short line per row. It stays on this device.', mioGuardar: 'Shadow it', mioEditar: 'Edit lines',
    oye: '👂 Hear it', dilo: '🎙 Say it', cual: 'Which one did you hear?', otra: 'the other one:',
    flEmpieza: 'Start the clock', flSig: 'Next round: {0}', flRonda: 'Round {0} of 3', flFin: '⏱ Time! Same story, less time: cut the pauses, not the story.', flHecho: 'Done! Was round 3 smoother than round 1?', flOtro: '🎲 Another topic', flPara: '⏹ I’m done early', flNo: 'Not really', flSi: 'Smoother', flUsa: 'Glue it together with:'
  });

  function pinta(m) { return esc(m).replace(/\*([^*]+)\*/g, '<b class="st">$1</b>').replace(/_/g, '<span class="lk">‿</span>').replace(/\s*\|\s*/g, ' <span class="pz">|</span> '); }
  function limpio(m) { return m.replace(/\*/g, '').replace(/_/g, ' ').replace(/\s*\|\s*/g, ' ').replace(/\s+/g, ' ').trim(); }
  function chips(lista, on) { return lista.map(function (x) { return '<button type="button" class="chip' + (x[0] === on ? ' on' : '') + '" data-c="' + esc(x[0]) + '">' + x[1] + '</button>'; }).join(''); }
  function alChip(host, fn) { host.querySelectorAll('[data-c]').forEach(function (b) { b.onclick = function () { fn(b.getAttribute('data-c')); }; }); }

  /* Frase a frase: oír → decir → grabarte y compararte → ¿salió? items: [{id, m, s}] (sin id = no puntúa). */
  function fraseAFrase(host, items) {
    var i = 0;
    function dib(hablar) {
      var it = items[i], t = limpio(it.m);
      host.innerHTML = '<div class="linea-p"><div class="lp">' + pinta(it.m) + '</div>' + (it.s ? '<div class="ls">' + (it.s.charAt(0) === '→' ? '' : '<span>' + tx('comoSuena') + '</span> ') + esc(it.s) + '</div>' : '') + '</div>' +
        '<div class="row"><button type="button" class="b" data-r="ant"' + (i ? '' : ' disabled') + ' style="flex:0 0 52px">' + tx('atras') + '</button><button type="button" class="b p" data-r="oir">' + tx('oirla') + '</button></div>' +
        '<div data-r="gr"></div><div class="row"><button type="button" class="b r" data-r="mal">' + tx('casi') + '</button><button type="button" class="b g" data-r="bien">' + tx('loDije') + '</button></div>' +
        '<div class="score" style="text-align:center;margin-top:9px">' + (i + 1) + ' / ' + items.length + '</div>';
      U.grabadora(q(host, 'gr'), t);
      q(host, 'oir').onclick = function () { Voz.hablar(t); };
      q(host, 'ant').onclick = function () { if (i) { i--; dib(true); } };
      var ir = function (ok) { if (it.id) Progreso.registrar(it.id, ok, { de: t, es: it.s || '' }); i = (i + 1) % items.length; dib(true); };
      q(host, 'bien').onclick = function () { ir(true); };
      q(host, 'mal').onclick = function () { ir(false); };
      if (hablar) Voz.hablar(t);
    }
    dib();
    return function (e) {
      if (e.key === ' ') { q(host, 'oir').click(); return true; }
      if (e.key === '1' || e.key === 'ArrowLeft') { q(host, 'mal').click(); return true; }
      if (e.key === '2' || e.key === 'ArrowRight' || e.key === 'Enter') { q(host, 'bien').click(); return true; }
    };
  }
  function conIds(lineas, pre) { return lineas.map(function (l, i) { return { id: pre ? pre + (i + 1) : '', m: l[0], s: l[1] }; }); }

  /* ================= 🎬 Shadowing ================= */
  Motor.DRILLS.shadowing = function (el, cfg, mod) {
    var piezas = mod.shadowing, sel = piezas[0].id, paso = 1, tecla = null;
    el.innerHTML = '<div class="tira" data-r="p"></div><div data-r="z"></div>';
    var z = q(el, 'z');
    function mias() { return (Progreso.meta('shadowMio') || '').split('\n').map(function (s) { return s.trim(); }).filter(Boolean); }
    function pieza() {
      if (sel !== 'mio') return piezas.filter(function (p) { return p.id === sel; })[0];
      return { id: '', emo: '✍️', titulo: tx('mioTit'), quien: '', lineas: mias().map(function (t) { return [t.replace(/[*_|]/g, ' '), '']; }) };
    }
    function dib() {
      Voz.parar(); tecla = null;
      q(el, 'p').innerHTML = chips(piezas.map(function (p) { return [p.id, p.emo + ' ' + esc(p.corto)]; }).concat([['mio', tx('mio')]]), sel);
      alChip(q(el, 'p'), function (c) { sel = c; paso = 1; dib(); });
      var P = pieza();
      if (sel === 'mio' && !P.lineas.length) return editar();
      z.innerHTML = '<div class="perso"><span>' + P.emo + '</span><div><b>' + P.titulo + '</b>' + (P.quien ? '<small>' + P.quien + '</small>' : '') + '</div></div>' +
        '<div class="vistas tres" data-r="pasos">' + ['shOir', 'shLinea', 'shTodo'].map(function (k, i) { return '<button type="button" data-n="' + (i + 1) + '"' + (paso === i + 1 ? ' class="on"' : '') + '>' + tx(k) + '</button>'; }).join('') + '</div>' +
        '<p class="note">' + tx(['shOirNota', 'shLineaNota', 'shTodoNota'][paso - 1]) + '</p><div data-r="x"></div><div class="velbar" data-r="vel"></div>' + (paso < 3 ? '<p class="note" style="text-align:center">' + tx('leyenda') + '</p>' : '') +
        (sel === 'mio' ? '<div class="row"><button type="button" class="b" data-r="ed">' + tx('mioEditar') + '</button></div>' : '');
      z.querySelectorAll('[data-n]').forEach(function (b) { b.onclick = function () { paso = +b.dataset.n; dib(); }; });
      if (q(z, 'ed')) q(z, 'ed').onclick = editar;
      Motor.practica.chipsVel(q(z, 'vel'));
      var x = q(z, 'x');
      if (paso === 2) { tecla = fraseAFrase(x, conIds(P.lineas, P.id && P.id + '.l')); return; }
      x.innerHTML = '<div class="guion' + (paso === 3 ? ' tapado' : '') + '">' + P.lineas.map(function (l, i) { return '<div data-l="' + i + '">' + pinta(l[0]) + '</div>'; }).join('') + '</div>' +
        '<div class="row"><button type="button" class="b p" data-r="play">' + tx('oirTodo') + '</button>' + (paso === 3 ? '<button type="button" class="b" data-r="ver">' + tx('verTexto') + '</button>' : '') + '</div><div data-r="gr"></div>';
      var ls = x.querySelectorAll('[data-l]'), play = q(x, 'play'), sonando = false;
      var fin = function () { sonando = false; play.textContent = tx('oirTodo'); ls.forEach(function (d) { d.classList.remove('ahora'); }); };
      play.onclick = function () {
        if (sonando) { Voz.parar(); fin(); return; }
        sonando = true; play.textContent = tx('parar');
        Voz.serie(P.lineas.map(function (l) { return limpio(l[0]); }), { alLinea: function (k) { ls.forEach(function (d, j) { d.classList.toggle('ahora', j === k); }); }, alFin: fin });
      };
      ls.forEach(function (d, k) { d.onclick = function () { fin(); Voz.hablar(limpio(P.lineas[k][0])); }; });
      if (paso === 3) {
        U.grabadora(q(x, 'gr'));
        q(x, 'ver').onclick = function () { var t = x.querySelector('.guion').classList.toggle('tapado'); this.textContent = tx(t ? 'verTexto' : 'taparTexto'); };
      }
    }
    function editar() {
      Voz.parar(); tecla = null;
      z.innerHTML = '<div class="card"><h2>' + tx('mioTit') + '</h2><p class="note">' + tx('mioNota') + '</p><textarea class="t" data-r="ta" rows="7" style="font-size:16px"></textarea><div class="row"><button type="button" class="b p" data-r="ok">' + tx('mioGuardar') + '</button></div></div>';
      q(z, 'ta').value = Progreso.meta('shadowMio') || '';
      q(z, 'ok').onclick = function () { Progreso.meta('shadowMio', q(z, 'ta').value.trim()); paso = 1; dib(); };
    }
    U.onKey(el, function (e) { return tecla && tecla(e); });
    dib();
  };

  /* ================= Decir: regla + frases ================= */
  Motor.DRILLS.decir = function (el, cfg, mod) {
    var gs = mod[cfg.fuente], sel = gs[0].id, tecla = null;
    el.innerHTML = '<div class="tira" data-r="p"></div><div class="regla-p" data-r="g"></div><div data-r="x"></div><div class="velbar" data-r="vel"></div><p class="note" style="text-align:center">' + tx('leyenda') + '</p>';
    Motor.practica.chipsVel(q(el, 'vel'));
    function dib() {
      var g = gs.filter(function (x) { return x.id === sel; })[0];
      q(el, 'p').innerHTML = chips(gs.map(function (x) { return [x.id, x.nombre]; }), sel);
      alChip(q(el, 'p'), function (c) { Voz.parar(); sel = c; dib(); });
      q(el, 'g').innerHTML = g.regla;
      tecla = fraseAFrase(q(el, 'x'), conIds(g.items, g.id + '.'));
    }
    U.onKey(el, function (e) { return tecla && tecla(e); });
    dib();
  };

  /* ================= 👂 Sonidos: distinguirlos y decirlos ================= */
  Motor.DRILLS.sonidos = function (el, cfg, mod) {
    var gs = mod.sonidos, sel = gs[0].id, modo = 'oir', tecla = null, timer = null;
    el.innerHTML = '<div class="tira" data-r="p"></div><div class="regla-p" data-r="g"></div><div class="vistas dos" data-r="m"></div><div data-r="x"></div>';
    function dib() {
      clearTimeout(timer); Voz.parar();
      var g = gs.filter(function (x) { return x.id === sel; })[0], x = q(el, 'x');
      q(el, 'p').innerHTML = chips(gs.map(function (s) { return [s.id, s.nombre]; }), sel);
      alChip(q(el, 'p'), function (c) { sel = c; dib(); });
      q(el, 'g').innerHTML = g.como;
      q(el, 'm').innerHTML = [['oir', tx('oye')], ['di', tx('dilo')]].map(function (m) { return '<button type="button" data-m="' + m[0] + '"' + (m[0] === modo ? ' class="on"' : '') + '>' + m[1] + '</button>'; }).join('');
      q(el, 'm').querySelectorAll('button').forEach(function (b) { b.onclick = function () { modo = b.dataset.m; dib(); }; });
      if (modo === 'di') { tecla = fraseAFrase(x, conIds(g.frases, g.id + '.f').concat(g.pares.map(function (p) { return { id: '', m: /\.$/.test(p[0]) ? p[0] + ' | ' + p[1] : '*' + p[0] + '*, | *' + p[1] + '*', s: '' }; }))); return; }
      /* Oír: suena una de las dos y eliges. Sin voz en el dispositivo no tiene sentido: pasa a decir. */
      if (!Voz.disponible) { x.innerHTML = '<div class="warn">' + tx('sinVoces') + '</div>'; tecla = null; return; }
      var items = g.pares.map(function (p, i) { return { id: g.id + '.' + (i + 1), p: p }; }), mazo = U.Mazo(items, function (i) { return i.id; });
      x.innerHTML = '<div class="prompt"><button type="button" class="say bigsay" data-r="s">🔊</button></div><div class="promptsub">' + tx('cual') + '</div><div class="opts dos" data-r="o"></div><div class="fb" data-r="f"></div>' +
        '<div class="row" data-r="nx" style="display:none"><button type="button" class="b p">' + tx('siguiente') + '</button></div><div class="score" data-r="sc" style="text-align:center;margin-top:9px"></div>';
      var marcar = U.Marcador(q(x, 'sc')), cur, bueno, listo, primera = true;
      function nuevo() {
        clearTimeout(timer); if (!el.isConnected) return;
        listo = false; cur = mazo.siguiente(); bueno = Math.random() < 0.5 ? 0 : 1;
        q(x, 'o').innerHTML = cur.p.map(function (w, k) { return '<button type="button" class="opt" data-k="' + k + '">' + esc(w) + '</button>'; }).join('');
        q(x, 'o').querySelectorAll('button').forEach(function (b) { b.onclick = function () { elegir(+b.dataset.k); }; });
        q(x, 'f').textContent = ''; q(x, 'f').className = 'fb'; q(x, 'nx').style.display = 'none';
        if (!primera) Voz.hablar(cur.p[bueno]); primera = false;
      }
      function elegir(k) {
        if (listo) return; listo = true;
        var ok = k === bueno; marcar(ok); if (!ok) mazo.fallo(cur);
        Progreso.registrar(cur.id, ok, { de: cur.p.join(' / '), es: g.nombre });
        q(x, 'o').querySelectorAll('button').forEach(function (b, j) { b.disabled = true; if (j === bueno) b.classList.add('ok'); else if (j === k) b.classList.add('bad'); });
        q(x, 'f').className = 'fb ' + (ok ? 'ok' : 'bad');
        q(x, 'f').innerHTML = (ok ? tx('correcto') : tx('era', esc(cur.p[bueno]))) + U.say(cur.p[bueno]) + '<small>' + tx('otra') + ' ' + esc(cur.p[1 - bueno]) + U.say(cur.p[1 - bueno]) + '</small>';
        if (ok) timer = setTimeout(nuevo, 1500); else q(x, 'nx').style.display = '';
      }
      q(x, 's').onclick = function () { Voz.hablar(cur.p[bueno]); };
      q(x, 'nx').querySelector('button').onclick = nuevo;
      tecla = function (e) {
        if (listo && e.key === 'Enter') { nuevo(); return true; }
        if (e.key === ' ') { q(x, 's').click(); return true; }
        if (!listo && (e.key === '1' || e.key === '2')) { elegir(+e.key - 1); return true; }
      };
      nuevo();
    }
    U.onKey(el, function (e) { return tecla && tecla(e); });
    dib();
  };

  /* ================= ⏱ Fluidez: el mismo relato, cada vez en menos tiempo ================= */
  Motor.DRILLS.fluidez = function (el, cfg, mod) {
    var T = [120, 90, 60], mazo = U.Mazo(mod.temas, function (t) { return t.id; }), cur, r, reloj = null;
    var mmss = function (s) { return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); };
    function tema() { clearInterval(reloj); cur = mazo.siguiente(); r = 0; ronda(); }
    function ronda() {
      el.innerHTML = '<div class="tema"><b>' + cur.t + '</b><ol>' + cur.pasos.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ol></div>' +
        '<div class="crono"><small>' + tx('flRonda', r + 1) + '</small><b data-r="t">' + mmss(T[r]) + '</b><div class="barra"><i data-r="b"></i></div></div>' +
        '<div data-r="gr"></div><div class="fb" data-r="f"></div><div class="row" data-r="bt"><button type="button" class="b" data-r="ot">' + tx('flOtro') + '</button><button type="button" class="b p" data-r="go">' + tx('flEmpieza') + '</button></div>' +
        '<p class="note" style="margin-top:12px">' + tx('flUsa') + ' ' + shuffle(mod.pegamento).slice(0, 4).map(function (p) { return '<b>' + p + '</b>'; }).join(' · ') + '</p>';
      U.grabadora(q(el, 'gr'));
      q(el, 'ot').onclick = tema;
      q(el, 'go').onclick = function () {
        var fin = Date.now() + T[r] * 1000; Voz.parar();
        q(el, 'bt').innerHTML = '<button type="button" class="b" data-r="ya">' + tx('flPara') + '</button>';
        q(el, 'ya').onclick = acabar;
        reloj = setInterval(function () {
          if (!el.isConnected || !q(el, 't')) return clearInterval(reloj);
          var s = Math.max(0, Math.ceil((fin - Date.now()) / 1000));
          q(el, 't').textContent = mmss(s); q(el, 'b').style.width = (100 - s / T[r] * 100) + '%';
          if (!s) acabar();
        }, 250);
      };
    }
    function acabar() {
      clearInterval(reloj);
      if (r < 2) {
        q(el, 'f').innerHTML = '<small>' + tx('flFin') + '</small>';
        q(el, 'bt').innerHTML = '<button type="button" class="b p" data-r="sg">' + tx('flSig', mmss(T[r + 1])) + '</button>';
        q(el, 'sg').onclick = function () { r++; ronda(); };
        return;
      }
      q(el, 'f').innerHTML = tx('flHecho');
      q(el, 'bt').innerHTML = '<button type="button" class="b r" data-r="no">' + tx('flNo') + '</button><button type="button" class="b g" data-r="si">' + tx('flSi') + '</button>';
      var ir = function (ok) { return function () { Progreso.registrar(cur.id, ok, { de: cur.t, es: '⏱' }); tema(); }; };
      q(el, 'no').onclick = ir(false); q(el, 'si').onclick = ir(true);
    }
    tema();
  };
})();
