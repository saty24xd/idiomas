// Centro «☀️ Hoy» del alemán + Modul 4. Lo llama e2e.js (misma página, mismo ok/txt/shot).
const sleep = ms => new Promise(r => setTimeout(r, ms));

module.exports = async ({ page, ok, txt, shot, url }) => {
  console.log('MODUL 4 + ☀️ HOY');

  // ---------- datos: ids únicos y con su prefijo, en todos los módulos de alemán ----------
  const datos = await page.evaluate(() => {
    const dups = [], malPref = [], visto = {};
    Object.keys(MODULOS).filter(k => MODULOS[k].idioma === 'de').forEach(k => {
      const m = MODULOS[k], pref = [m.prefijo].concat(m.prefijosExtra || []);
      (function walk(o) {
        if (Array.isArray(o)) return o.forEach(walk);
        if (!o || typeof o !== 'object') return;
        if (typeof o.id === 'string' && !(o.regla && o.items)) {   // los patrones (v2, perf…) no son ítems
          if (visto[o.id]) dups.push(o.id); visto[o.id] = 1;
          if (!pref.some(p => o.id.startsWith(p + '.'))) malPref.push(k + ':' + o.id);
        }
        Object.keys(o).forEach(x => { if (x !== 'pestanas') walk(o[x]); });
      })(m);
    });
    const pats = Motor.Indice.patrones('de').map(x => ({ id: x.p.id, n: x.ids.length, propios: x.p.items.length, desde: (x.p.desde || []).length }));
    const hub = MODULOS['de-00-hoy'];
    const desdeRoto = [];
    hub.muster.forEach(p => [].concat(p.desde || []).forEach(d => {
      const m = MODULOS[d.mod];
      if (!m) return desdeRoto.push(p.id + '→' + d.mod);
      if (d.lista && !(m[d.lista] || []).some(x => !d.foco || x.foco === d.foco)) desdeRoto.push(p.id + '→' + d.mod + '.' + d.lista + (d.foco ? '/' + d.foco : ''));
    }));
    const histMal = hub.historias.filter(h => !h.lineas.every(l => hub.personajes[l.p]) || !h.preguntas.length).map(h => h.id);
    const sinLit = hub.muster.filter(p => !p.ejemplos.every(e => e.lit)).map(p => p.id);
    return { dups, malPref, pats, desdeRoto, histMal, sinLit, tam: Motor.Indice.tamano('de'), mods: Motor.modulosDe('de') };
  });
  ok(datos.dups.length === 0, 'alemán: ids únicos ' + datos.dups.slice(0, 5).join(', '));
  ok(datos.malPref.length === 0, 'alemán: cada id lleva el prefijo de su módulo ' + datos.malPref.slice(0, 5).join(', '));
  ok(datos.mods.join(',') === 'de-00-hoy,modul-01,modul-02,modul-03,modul-04', 'módulos de alemán: ' + datos.mods.join(','));
  ok(datos.tam > 1000, 'índice global: ' + datos.tam + ' ítems');
  ok(datos.pats.length === 13 && datos.pats.every(p => p.n >= 8 && p.n > p.propios - 1), 'patrones: los 13 tienen ≥ 8 ítems y resuelven sus «desde»: ' + datos.pats.map(p => p.id + ':' + p.n).join(' '));
  ok(datos.desdeRoto.length === 0, 'patrones: todo «desde» apunta a una lista/foco que existe ' + datos.desdeRoto.join(', '));
  ok(datos.histMal.length === 0, 'historias: personajes válidos y con preguntas ' + datos.histMal.join(','));
  ok(datos.sinLit.length === 0, 'patrones: todo ejemplo lleva lit ' + datos.sinLit.join(','));

  // ---------- Modul 4: todas las pestañas con contenido ----------
  await page.goto(url + '#modul-04/voc'); await page.reload(); await sleep(150);
  ok((await txt('#h1')) === 'De viaje y en pasado', 'título M4: ' + await txt('#h1'));
  const t4 = await page.$$eval('nav button', b => b.map(x => x.dataset.t).filter(Boolean));
  ok(t4.length === 13, 'M4: 13 pestañas: ' + t4.join('|'));
  for (const t of t4) {
    await page.evaluate(t => document.querySelector(`nav button[data-t="${t}"]`).click(), t); await sleep(80);
    const n = await page.$eval('#' + t, e => e.innerText.trim().length).catch(() => 0);
    ok(n > 40, 'M4 pestaña ' + t + ' con contenido (' + n + ' car.)');
  }
  await page.evaluate(() => document.querySelector('nav button[data-t="voc"]').click()); await sleep(60);
  ok(!!(await page.$('#voc .emo')), 'M4: las flashcards muestran emoji');
  await page.evaluate(() => document.querySelector('nav button[data-t="trenn"]').click()); await sleep(60);
  ok(!/Todos/.test(await txt('#trenn') || ''), 'M4 Separables: sin «Todos» (no mezcla war/hatte)');
  await shot('m4-trenn');

  // ---------- inicio: tarjeta del alemán abre el centro Hoy ----------
  await page.goto(url); await sleep(120);
  ok(/para repasar hoy/.test(await txt('#inicio .idioma[data-i=de] .st')), 'inicio: «N para repasar hoy»');
  await page.click('#inicio .idioma[data-i=de]'); await sleep(150);
  ok(/repaso de hoy/.test(await txt('#h1')), 'el alemán abre ☀️ Hoy');
  const th = await page.$$eval('nav button', b => b.map(x => x.dataset.t));
  ok(th.join('|') === 'hoy|gram|oir|hablar|progreso', 'pestañas del centro: ' + th.join('|'));
  ok(/chequeo/i.test(await txt('#hoy')), 'Hoy ofrece el chequeo de gramática');
  await shot('hoy-portada');

  // ---------- una sesión de Hoy entera ----------
  const plan = await page.evaluate(() => Motor.practica.armarHoy('de').lista.length);
  ok(plan >= 12 && plan <= 30, 'plan de hoy: ' + plan + ' ítems');
  await page.click('#hoy [data-r=go]'); await sleep(100);
  let pasos = 0, atasco = '';
  for (; pasos < 80; pasos++) {
    if (await page.$('#hoy .hoy') || !(await page.$('#hoy [data-r=t]'))) break;
    const inp = await page.$('#hoy input.t:not([readonly])');
    if (inp) { await inp.type('Ich habe keine Zeit'); await page.keyboard.press('Enter'); await sleep(40); const nx = await page.$('#hoy [data-r=nx]'); if (nx) await nx.click(); await sleep(40); continue; }
    const opt = await page.$('#hoy .opt:not([disabled])');
    if (opt) { await opt.click(); await sleep(900); const nx = await page.$('#hoy [data-r=nx]'); if (nx) await nx.click(); await sleep(40); continue; }
    const w = await page.$$('#hoy .pool .w');
    if (w.length) { for (const b of w) await b.click(); await page.click('#hoy [data-r=ok]'); await sleep(40); const nx = await page.$('#hoy [data-r=nx]'); if (nx) await nx.click(); await sleep(40); continue; }
    const rev = await page.$('#hoy [data-r=rev]');
    if (rev) { await rev.click(); await sleep(40); await page.click('#hoy [data-r=bien]'); await sleep(40); continue; }
    const nx = await page.$('#hoy [data-r=nx]'); if (nx) { await nx.click(); await sleep(40); continue; }
    atasco = (await txt('#hoy')).slice(0, 150); break;
  }
  ok(!atasco && /Acertaste \d+ de \d+/.test(await txt('#hoy')), 'la sesión de Hoy llega al final (' + pasos + ' pasos) ' + atasco);
  await shot('hoy-fin');
  const reg = await page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('aleman.progreso.v1')).items).length);
  ok(reg >= 12, 'la sesión registró ' + reg + ' ítems');

  // ---------- el diario es uno al día ----------
  ok(/Diario hecho/.test(await txt('#hoy')) && !(await page.$('#hoy [data-r=go]')) && !!(await page.$('#hoy [data-r=ex]')), 'terminado: «Diario hecho», sin «Empezar», con práctica extra');
  ok(/1 día seguido/.test(await txt('#hoy .racha')), 'racha: ' + await txt('#hoy .racha'));
  await page.goto(url); await sleep(120);
  ok(/Diario de hoy hecho/.test(await txt('#inicio .idioma[data-i=de] .st')), 'inicio: diario hecho');
  await page.click('#inicio .idioma[data-i=de]'); await sleep(150);

  // ---------- sesiones para Life OS ----------
  const ses = await page.evaluate(() => Progreso.sesiones());
  const lima = new Date(Date.now() - 5 * 3600000).toISOString().slice(0, 10);
  ok(ses.length === 1 && ses[0].fecha === lima && /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d-05:00$/.test(ses[0].fin) && ses[0].min >= 1 && /^Hoy: \d+\/\d+ bien$/.test(ses[0].resumen), 'sesión guardada: ' + JSON.stringify(ses));
  await page.reload(); await sleep(150);
  ok((await page.evaluate(() => Progreso.sesiones().length)) === 1, 'la sesión sigue tras recargar');
  await page.click('nav button[data-t=progreso]'); await sleep(80);
  await page.click('#progreso [data-r=lex]'); await sleep(80);
  const ex = JSON.parse(await page.$eval('#progreso [data-r=lta]', e => e.value));
  ok(ex.sesiones.length === 1 && ex.sesiones[0].id === ses[0].id && !ex.items, 'exportar para Life OS: JSON con la sesión');
  ok((await txt('#progreso [data-r=lav]')).length > 5, 'exportar avisa del resultado: ' + await txt('#progreso [data-r=lav]'));
  ok((await page.evaluate(() => Progreso.sesiones().length)) === 1, 'exportar no borra sesiones');
  await shot('life-os');
  const imp = await page.evaluate(() => {
    const d = JSON.parse(Progreso.exportar());
    d.sesiones.push({ id: 'x', fecha: '2026-12-01', fin: '2026-12-01T10:00:00-05:00', min: 5, resumen: 'Hoy: 1/1 bien' });
    const t = JSON.stringify(d), a = Progreso.importar(t), b = Progreso.importar(t);
    let mal = false; try { Progreso.importar(Progreso.exportarSesiones()); } catch (e) { mal = true; }
    return { a: a.sesiones, b: b.sesiones, orden: Progreso.sesiones().map(s => s.id)[0], n: Progreso.sesiones().length, mal };
  });
  ok(imp.a === 1 && imp.b === 0 && imp.n === 2 && imp.orden === 'x' && imp.mal, 'importar junta sesiones sin duplicar: ' + JSON.stringify(imp));

  // ---------- gramática, escuchar, hablar ----------
  await page.click('nav button[data-t=gram]'); await sleep(80);
  ok((await page.$$('#gram .patcard')).length === 13, 'Gramática: 13 patrones');
  await page.click('#gram .patcard[data-p=perf]'); await sleep(80);
  ok(!!(await page.$('#gram .sk')), 'patrón Perfekt: con diagrama');
  await page.click('nav button[data-t=oir]'); await sleep(80);
  ok((await page.$$('#oir button[data-h]')).length >= 6, 'Escuchar: chips de las historias');
  await page.click('#oir [data-r=play]'); await sleep(150);
  ok(!/Parar/.test(await txt('#oir [data-r=play]') || ''), 'historia sin voz: no se queda en «Parar»');
  await page.click('nav button[data-t=hablar]'); await sleep(80);
  ok((await txt('#hablar')).length > 40, 'Hablar con contenido');

  // ---------- migración: progreso viejo (sin i/n) vuelve como pendiente ----------
  await page.evaluate(() => {
    const u = Date.now() - 20 * 86400000;
    localStorage.setItem('aleman.progreso.v1', JSON.stringify({ v: 1, items: {
      'm1.verb.arbeiten.du': { a: 1, f: 2, r: 0, u }, 'm2.verb.sehen.du': { a: 3, f: 0, r: 3, u }, 'm3.verb.koennen.ich': { a: 1, f: 0, r: 1, u } } }));
  });
  await page.goto(url); await page.reload(); await sleep(150);
  const st = await txt('#inicio .idioma[data-i=de] .st');
  ok(/^3 para repasar hoy · 1 flojo$/.test(st), 'progreso de antes: los 3 ítems viejos vuelven como pendientes: ' + st);
  const ven = await page.evaluate(() => Motor.Indice.pendientes('de'));
  ok(ven[0] === 'm1.verb.arbeiten.du', 'pendientes: primero lo flojo: ' + ven.join(','));

  // ---------- interfaz en alemán (por defecto) e interruptor ----------
  await page.evaluate(() => localStorage.removeItem('soltura.ui.de'));
  await page.goto(url + '#modul-01/conj'); await page.reload(); await sleep(150);
  const tabsDe = await page.$$eval('nav button', b => b.map(x => x.textContent).join('|'));
  ok(tabsDe === '🎨 Spickzettel|🃏 Wörter|🧊 der · die · das|🧩 Grammatik|💬 Situationen|📈 Fortschritt|Karten|Zahlen|Alphabet|Konjugieren|Fragen|Tabellen|du / Sie|Dialoge', 'interfaz DE: pestañas en alemán: ' + tabsDe);
  ok(/Sprachen/.test(await txt('#cambiar')) && /Konjugation/.test(await txt('#conj h2')), 'interfaz DE: botón Sprachen y título «Konjugation»');
  await page.click('#conj [data-r=inp]'); await page.keyboard.type('xx'); await page.keyboard.press('Enter'); await sleep(40);
  ok(/Richtig ist/.test(await txt('#conj [data-r=f]')), 'interfaz DE: corrección «Richtig ist…»: ' + (await txt('#conj [data-r=f]')).slice(0, 60));
  await page.click('nav button[data-t=progreso]'); await sleep(60);
  ok(/Sprache der App/.test(await txt('#progreso')), 'interruptor de idioma en Fortschritt');
  await shot('ui-de');
  await page.click('#progreso [data-ui=es]'); await sleep(100);
  ok((await page.$$eval('nav button', b => b.map(x => x.textContent))).join('|').startsWith('🎨 Chuleta|🃏 Palabras'), 'interruptor → español al instante');
  await page.click('#progreso [data-ui=de]'); await sleep(100);
  ok((await page.$$eval('nav button', b => b.map(x => x.textContent)))[0] === '🎨 Spickzettel', 'interruptor → alemán otra vez');
  await page.goto(url + '#de-00-hoy/hoy'); await page.reload(); await sleep(150);
  ok((await page.$$eval('nav button', b => b.map(x => x.textContent))).join('|') === '☀️ Heute|🧩 Grammatik|🎧 Hören|🗣️ Sprechen|📈 Fortschritt', 'Hoy en alemán: pestañas Heute/Grammatik/Hören/Sprechen');
  ok(/Starten/.test(await txt('#hoy [data-r=go]')), 'Hoy: botón «Starten»');
  await page.goto(url + '#en-01-phrasal/cards'); await page.reload(); await sleep(150);
  ok((await page.$$eval('nav button', b => b.map(x => x.textContent)))[0] === 'Cards', 'el inglés no cambia (sigue en inglés)');
  await page.evaluate(() => localStorage.setItem('soltura.ui.de', 'es'));
};
