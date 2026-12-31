/* audio.js — Base 3: audio sin archivos de audio (voz del sistema).
   Voz.usar(IDIOMAS.xx) elige el idioma activo (lo hace el motor al abrir un
   módulo). hablar(texto) lee en ese idioma. Si el sistema no tiene voz de ese
   idioma, la clase 'voz' no se pone en <html> y los botones 🔊 (.say) quedan ocultos.
   Acentos: un idioma puede declarar acentos (hoy ninguno; pensado para portugués BR / PT). Cada acento tiene su
   lang, su voz preferida y su clave de voz en localStorage; el activo se guarda en
   idioma.claveAcento. hablar(texto, rate, 'us') fuerza un acento para ese texto.
   Voz elegida: la que el usuario fije en Progreso (una por idioma/acento); si no fijó
   ninguna, la mejor disponible: favorita > acento preferido > cercano > resto, y
   Premium > Enhanced > normal. Las voces de broma/robóticas no se ofrecen.
   '__sistema__' = no forzar voz y dejar la predeterminada del sistema. */
var Voz = (function () {
  'use strict';
  var soporta = typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  var SISTEMA = '__sistema__';
  var BASURA = /eloquence|\b(grandma|grandpa|oma|opa|rocko|shelley|sandy|flo|reed|eddy|bad news|bells|boing|bubbles|cellos|jester|organ|superstar|trinoids|whisper|wobble|zarvox|albert|bahh|junior|ralph|fred|kathy|good news|hysterical|deranged|pipe organ)\b/i;
  var idi = (typeof IDIOMAS !== 'undefined' && IDIOMAS.de) || { lang: 'de-DE', voces: /^de([-_]|$)/i, preferida: /^de[-_]DE/i, claveVoz: 'aleman.voz', rate: 0.85 };
  var voz = null, candidatas = [];
  /* iPhone/iPad: Safari solo enseña a las webs voces básicas (robóticas); las buenas (Siri, Enhanced
     nuevas) solo llegan como «la voz de Ajustes». Por eso, en automático, si la mejor de la lista es
     básica, se usa la de Ajustes. */
  var esIOS = typeof navigator !== 'undefined' && (/iPhone|iPad|iPod/.test(navigator.userAgent || '') || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));
  var ultimo = { t: '', at: 0 };
  var avisar = [];

  function leerLS(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function escribirLS(k, v) { try { if (v) localStorage.setItem(k, v); else localStorage.removeItem(k); } catch (e) {} }

  /* Acento activo (clave) y su configuración (idioma + lo del acento encima). */
  function claveAcento() {
    if (!idi.acentos) return '';
    var k = leerLS(idi.claveAcento);
    return idi.acentos[k] ? k : Object.keys(idi.acentos)[0];
  }
  function conf(k) {
    var a = idi.acentos && idi.acentos[k || claveAcento()];
    if (!a) return idi;
    var c = {}, x;
    for (x in idi) c[x] = idi[x];
    for (x in a) c[x] = a[x];
    return c;
  }

  /* Calidad de la voz: 2 premium, 1 enhanced, 0 básica. Mira el nombre Y el voiceURI: en Safari
     del iPhone las dos versiones pueden llamarse igual («Evan») y solo el URI las distingue
     (com.apple.voice.compact.en-US.Evan = robótica / com.apple.voice.enhanced.en-US.Evan = buena). */
  function calidad(v) {
    var s = (v.name || '') + ' ' + (v.voiceURI || '');
    return /premium/i.test(s) ? 2 : /enhanced|erweitert|verbessert|mejorad/i.test(s) ? 1 : 0;
  }
  function etiqueta(v) {
    var n = v.name || '', q = calidad(v);
    return n + (q && !/\(/.test(n) ? (q === 2 ? ' (Premium)' : ' (Enhanced)') : '');
  }

  function puntos(v, c) {
    var n = v.name || '', p = 0, q = calidad(v);
    if (q === 2) p += 40;
    else if (q === 1) p += 30;
    if (c.preferida && c.preferida.test(v.lang)) p += 50;
    else if (c.cercana && c.cercana.test(v.lang)) p += 15;
    if (c.favorita && c.favorita.test(n)) p += 25;
    if (v.localService) p += 5;
    return p;
  }

  /* Voces del idioma para una configuración, mejores primero, sin las de broma. */
  function ordenar(c) {
    var vs = soporta ? (speechSynthesis.getVoices() || []) : [];
    var del = vs.filter(function (v) { return c.voces.test(v.lang); });
    var limpias = del.filter(function (v) { return !BASURA.test(v.name || ''); });
    return (limpias.length ? limpias : del).sort(function (a, b) { return puntos(b, c) - puntos(a, c) || a.name.localeCompare(b.name); });
  }
  function mejor(c, lista) {
    var pref = leerLS(c.claveVoz);
    return (pref && pref !== SISTEMA && lista.filter(function (v) { return v.voiceURI === pref || v.name === pref; })[0]) || lista[0] || null;
  }

  /* ¿Hablar sin fijar voz (la de Ajustes)? Si el usuario la eligió, o en automático en iOS con solo voces básicas. */
  function sinVoz(c, v) {
    var pref = leerLS(c.claveVoz);
    if (pref === SISTEMA) return true;
    if (esIOS && v && calidad(v) === 0) return true;      // en iPhone, las básicas nunca (aunque estén elegidas)
    return false;
  }
  /* La voz de Ajustes es UNA por idioma (una sola, con un solo acento). iOS solo la usa si el lang del
     texto coincide con su acento; si no, pone la básica de ese acento (Karen robótica). Por eso, al
     hablar con la de Ajustes, el lang es el del acento de la voz de Ajustes (lo dice el usuario en
     Progress; por defecto el primero, US). */
  function claveAcSis() { return 'soltura.vozsis.acento.' + (idi.clave || 'de'); }
  function acentoSis() { var k = leerLS(claveAcSis()); return idi.acentos && idi.acentos[k] ? k : idi.acentos ? Object.keys(idi.acentos)[0] : ''; }
  function langSis(c) { return idi.acentos ? idi.acentos[acentoSis()].lang : c.lang; }

  function elegir() {
    if (!soporta) return;
    candidatas = ordenar(conf());
    voz = mejor(conf(), candidatas);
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

  /* Grabaciones (data/<idioma>/grabaciones.js → GRABADAS[idioma][texto] = ruta del mp3): frases que el
     usuario grabó una vez con su Siri (p. ej. la Siri alemana de mujer para Lena, que Safari no deja usar
     en vivo). Si un texto tiene grabación, suena la grabación en vez de la voz en vivo. */
  var SILENCIO = 'data:audio/wav;base64,UklGRkQDAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YSADAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==';
  var reproductor = null, turnoDialogo = 0;
  function grabada(texto) {
    var g = typeof GRABADAS !== 'undefined' && GRABADAS[idi.clave || 'de'];
    return g && g[texto] || null;
  }
  function reproductorListo() { if (!reproductor && typeof Audio !== 'undefined') reproductor = new Audio(); return reproductor; }
  /* iOS solo deja reproducir audio fuera de un toque si el mismo elemento ya sonó en un toque:
     se «desbloquea» con un silencio, dentro del toque que empieza el diálogo. */
  function desbloquear() { var r = reproductorListo(); if (!r) return; try { r.src = SILENCIO; var p = r.play(); if (p && p.catch) p.catch(function () {}); } catch (e) {} }
  function tocar(src, vel, alFin, siFalla) {
    var r = reproductorListo(); if (!r) { siFalla(); return; }
    var hecho = false, fin = function () { if (!hecho) { hecho = true; alFin(); } };
    r.onended = fin; r.onerror = function () { if (!hecho) { hecho = true; siFalla(); } };
    try {
      r.src = src; r.playbackRate = vel || 1;
      var p = r.play(); if (p && p.catch) p.catch(function () { if (!hecho) { hecho = true; siFalla(); } });
    } catch (e) { if (!hecho) { hecho = true; siFalla(); } }
  }
  function pararTodo() {
    turnoDialogo++;
    if (soporta) speechSynthesis.cancel();
    if (reproductor) { try { reproductor.onended = null; reproductor.onerror = null; reproductor.pause(); } catch (e) {} }
  }

  /* Tocar dos veces seguidas el mismo texto lo repite más despacio.
     acento (opcional): clave del acento para leer ese texto con ese acento, sea cual sea el activo. */
  function hablar(texto, rate, acento) {
    if (!soporta || !texto) return;
    var ahora = Date.now();
    var lento = ultimo.t === texto && ahora - ultimo.at < 4000;
    ultimo = { t: texto, at: ahora };
    var otro = acento && idi.acentos && idi.acentos[acento] && acento !== claveAcento();
    var c = otro ? conf(acento) : conf();
    var v = otro ? mejor(c, ordenar(c)) : voz;
    var u = new SpeechSynthesisUtterance(texto);
    u.lang = v && sinVoz(c, v) ? langSis(c) : c.lang;
    u.rate = rate || (lento ? Math.min(0.6, c.rate * 0.7) : c.rate * multVel());
    if (v && !sinVoz(c, v)) u.voice = v;
    pararTodo();
    var src = !otro && grabada(texto);
    if (src) { tocar(src, rate ? rate / c.rate : lento ? 0.7 : multVel(), function () {}, function () { speechSynthesis.speak(u); }); return; }
    speechSynthesis.speak(u);
  }

  /* Modo grabación: lee los textos uno a uno con la voz de Ajustes (sin fijar voz), con pausas largas
     entre frases para poder cortarlas después. o.alLinea(i), o.alFin(), o.pausa (ms). */
  function grabar(textos, o) {
    o = o || {};
    pararTodo();
    var turno = turnoDialogo, c = conf();
    (function paso(i) {
      if (turno !== turnoDialogo) return;
      if (i >= textos.length) { if (o.alFin) o.alFin(); return; }
      if (o.alLinea) o.alLinea(i);
      var u = new SpeechSynthesisUtterance(textos[i]);
      u.lang = c.lang; u.rate = c.rate;
      var hecho = false, sig = function () { if (hecho) return; hecho = true; setTimeout(function () { paso(i + 1); }, o.pausa || 1800); };
      u.onend = sig; u.onerror = sig;
      setTimeout(sig, 3000 + textos[i].length * 130);    // por si onend no llega
      speechSynthesis.speak(u);
    })(0);
  }

  /* Velocidad general del idioma (🐢 lento / normal / 🐇 rápido), por dispositivo.
     Multiplica el rate del idioma: alemán 0.85 → 0.64 / 0.85 / 1.02. */
  var VEL = { lento: 0.75, normal: 1, rapido: 1.2 };
  function claveVel() { return 'soltura.vel.' + (idi.clave || 'de'); }
  function nivelVel() { var v = leerLS(claveVel()); return VEL[v] ? v : 'normal'; }
  function multVel() { return VEL[nivelVel()]; }

  /* Diálogo con dos voces: lineas [{texto, voz:'f'|'m'}]. Busca una voz femenina y otra masculina
     del idioma (por nombre: Anna, Helena… / Markus, Yannick, Viktor…); si solo hay una, la segunda
     suena más grave. o.alLinea(i) al empezar cada línea, o.alFin() al terminar. */
  var FEM = /\b(anna|helena|petra|marlene|vicki|katja|hedda|ilse|amelie|amélie|elke|eva|katharina|sara|nora|karen|catherine|samantha|ava|allison|susan|zoe|nicky|serena|kate)\b/i;
  var MASC = /\b(markus|yannick|viktor|martin|hans|stefan|klaus|conrad|killian|jonas|florian|bernd|thomas|daniel|evan|aaron|lee|tom|alex|fred|arthur|gordon|nathan|oliver|rishi)\b/i;
  /* Con «la voz de Ajustes» (SISTEMA) la app no sabe si es de hombre o de mujer: lo dice el usuario
     (una vez por idioma/acento). En los diálogos esa voz hace su papel y el otro lo hace la mejor
     voz de la lista del otro género (en iPhone, Siri solo llega por Ajustes). */
  /* .v2 (2026-12-30): empieza de cero en «hombre», que es la Siri que usa el usuario; un «mujer» viejo haría que Anna no sonara. */
  function claveGen() { return 'soltura.vozsis.v2.' + (idi.clave || 'de'); }
  function generoSis() { return leerLS(claveGen()) === 'f' ? 'f' : 'm'; }
  /* La voz de la otra persona cuando suena la de Ajustes: la mejor de la lista de ese género. Si el idioma
     declara companera (alemán: Anna), vale aunque sea básica; si no, solo Enhanced/Premium. */
  function vozCompanera(g) {
    var re = g === 'f' ? FEM : MASC, fija = idi.companera && idi.companera[g];
    var de = candidatas.filter(function (v) { return re.test(v.name || ''); });
    return de.filter(function (v) { return calidad(v) > 0; })[0] ||
      (fija && (de.filter(function (v) { return fija.test(v.name || ''); })[0] || de[0])) || null;
  }
  function dialogo(lineas, o) {
    if (!soporta || !lineas.length) return;
    o = o || {};
    var c = conf(), principal = voz, sis = sinVoz(c, voz), rateBase = (o.rate || c.rate) * (o.rate ? 1 : multVel());
    var pick = function (re) { return candidatas.filter(function (v) { return re.test(v.name || ''); })[0] || null; };
    var hacer;
    if (sis) {
      var g = generoSis(), otraVoz = vozCompanera(g === 'm' ? 'f' : 'm');
      hacer = function (l) {
        var u = new SpeechSynthesisUtterance(l.texto);
        u.lang = l.voz !== g && otraVoz ? c.lang : langSis(c); u.rate = rateBase;
        if (l.voz !== g) { if (otraVoz) u.voice = otraVoz; else u.pitch = l.voz === 'm' ? 0.8 : 1.2; }
        return u;
      };
    } else {
      var vf = principal && FEM.test(principal.name) ? principal : pick(FEM);
      var vm = principal && MASC.test(principal.name) ? principal : pick(MASC);
      var otra = candidatas.filter(function (v) { return v !== principal; })[0] || null;
      if (!vf && !vm) { vf = principal; vm = otra || principal; }
      else if (!vf) vf = vm === principal ? (otra || vm) : principal;
      else if (!vm) vm = vf === principal ? (otra || vf) : principal;
      hacer = function (l) {
        var u = new SpeechSynthesisUtterance(l.texto);
        var v = l.voz === 'm' ? vm : vf;
        u.lang = c.lang; u.rate = rateBase;
        if (v) u.voice = v;
        if (vf === vm && l.voz === 'm') u.pitch = 0.75;
        return u;
      };
    }
    pararTodo();
    if (!lineas.some(function (l) { return grabada(l.texto); })) {
      // Sin grabaciones: todo a la cola de una vez (lo más fiable en iOS).
      lineas.forEach(function (l, i) {
        var u = hacer(l);
        u.onstart = function () { if (o.alLinea) o.alLinea(i); };
        if (i === lineas.length - 1) u.onend = function () { if (o.alFin) o.alFin(); };
        speechSynthesis.speak(u);
      });
      return;
    }
    // Con grabaciones: línea a línea, la grabada como audio y el resto en vivo.
    desbloquear();
    var turno = turnoDialogo, velGrab = o.rate ? o.rate / c.rate : multVel();
    (function paso(i) {
      if (turno !== turnoDialogo) return;
      if (i >= lineas.length) { if (o.alFin) o.alFin(); return; }
      var l = lineas[i], src = grabada(l.texto), hecho = false;
      var sig = function () { if (hecho || turno !== turnoDialogo) return; hecho = true; setTimeout(function () { paso(i + 1); }, 250); };
      var enVivo = function () { var u = hacer(l); u.onend = sig; u.onerror = sig; speechSynthesis.speak(u); };
      if (o.alLinea) o.alLinea(i);
      if (src) tocar(src, velGrab, sig, enVivo); else enVivo();
    })(0);
  }

  /* Varios textos seguidos con LA MISMA voz (shadowing). o.alLinea(i), o.alFin(). */
  function serie(textos, o) {
    if (!soporta || !textos.length) return;
    o = o || {};
    pararTodo();
    var turno = turnoDialogo, c = conf(), sis = voz && sinVoz(c, voz);
    textos.forEach(function (t, i) {
      var u = new SpeechSynthesisUtterance(t);
      u.lang = sis ? langSis(c) : c.lang; u.rate = c.rate * multVel();
      if (voz && !sis) u.voice = voz;
      u.onstart = function () { if (turno === turnoDialogo && o.alLinea) o.alLinea(i); };
      if (i === textos.length - 1) u.onend = function () { if (turno === turnoDialogo && o.alFin) o.alFin(); };
      speechSynthesis.speak(u);
    });
  }

  return {
    hablar: hablar, dialogo: dialogo, grabar: grabar, grabada: grabada,
    parar: pararTodo,
    get velocidad() { return nivelVel(); },
    ponerVelocidad: function (k) { if (VEL[k]) escribirLS(claveVel(), k === 'normal' ? '' : k); },
    usar: function (nuevo) { if (nuevo && nuevo !== idi) { idi = nuevo; elegir(); } },
    get idioma() { return idi; },
    get disponible() { return !!voz; },
    SISTEMA: SISTEMA,
    /* Acentos del idioma activo: [{clave, corto, nombre, bandera}] o [] si no tiene. */
    get acentos() {
      return idi.acentos ? Object.keys(idi.acentos).map(function (k) { var a = idi.acentos[k]; return { clave: k, corto: a.corto, nombre: a.nombre, bandera: a.bandera }; }) : [];
    },
    get acento() { return claveAcento(); },
    get generoSistema() { return generoSis(); },
    ponerGeneroSistema: function (g) { escribirLS(claveGen(), g === 'f' ? 'f' : ''); },
    /* Nombre de la voz que hace de la otra persona con la de Ajustes ('' = la misma con otro tono). */
    get otraPersona() { var v = vozCompanera(generoSis() === 'm' ? 'f' : 'm'); return v ? etiqueta(v) : ''; },
    serie: serie,
    /* Config efectiva del acento activo (lang, prueba, preferida, aviso…). */
    get conf() { return conf(); },
    ponerAcento: function (k) { if (idi.acentos && idi.acentos[k]) { escribirLS(idi.claveAcento, k); elegir(); } },
    /* Para el selector: [{id, nombre, preferida}]. Con acentos, solo las de ese acento (si hay). */
    lista: function () {
      var c = conf(), vs = candidatas;
      if (idi.acentos) { var suyas = vs.filter(function (v) { return c.preferida.test(v.lang); }); if (suyas.length) vs = suyas; }
      if (esIOS) vs = vs.filter(function (v) { return calidad(v) > 0; });
      return vs.map(function (v) {
        return { id: v.voiceURI || v.name, nombre: etiqueta(v) + (v.lang ? ' · ' + v.lang : ''), q: calidad(v), preferida: !!(c.preferida && c.preferida.test(v.lang)) };
      });
    },
    /* id de la voz en uso ('' si es la automática, SISTEMA si es la del sistema). */
    get elegida() { return leerLS(conf().claveVoz) || ''; },
    get actual() { return voz ? etiqueta(voz) : ''; },
    /* true si ahora mismo suena la voz de Ajustes (elegida o automática en iPhone). */
    get usaSistema() { return !!voz && sinVoz(conf(), voz); },
    get acentoSistema() { return acentoSis(); },
    ponerAcentoSistema: function (k) { if (idi.acentos && idi.acentos[k]) escribirLS(claveAcSis(), k); },
    get actualLang() { return voz ? voz.lang : ''; },
    fijar: function (id) { escribirLS(conf().claveVoz, id); elegir(); },
    alCambiar: function (f) { avisar.push(f); }
  };
})();

function hablar(texto) { Voz.hablar(texto); }
