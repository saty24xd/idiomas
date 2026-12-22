// Pantalla de inicio (selector de idioma) + los 5 mazos de inglés. Lo llama e2e.js al final.
const sleep = ms => new Promise(r => setTimeout(r, ms));

module.exports = async function ({ page, ok, txt, shot, url }) {
  const click = async sel => { await page.click(sel); await sleep(60); };
  const tab = async id => { await click(`nav button[data-t="${id}"]`); };
  const mod = async key => { await page.$$eval('#mods button', (b, k) => b.find(x => x.dataset.m === k).click(), key); await sleep(80); };
  const data = key => page.evaluate(k => JSON.parse(JSON.stringify(MODULOS[k])), key);

  /* ===================== INICIO ===================== */
  console.log('INICIO');
  ok(await page.$eval('body', b => b.classList.contains('en-inicio')), 'sin # en la URL: abre en la pantalla de inicio');
  ok((await page.$$eval('#inicio .idioma', b => b.map(x => x.dataset.i))).join() === 'de,en', 'selector: alemán e inglés');
  ok(/Seguir: ☀️ Hoy/.test(await txt('#inicio .idioma[data-i=de] .cont')), 'alemán: «Seguir» apunta al centro ☀️ Hoy');
  ok(/para repasar hoy/.test(await txt('#inicio .idioma[data-i=de] .st')), 'alemán: muestra lo pendiente de hoy: ' + await txt('#inicio .idioma[data-i=de] .st'));
  ok(/Not started/.test(await txt('#inicio .idioma[data-i=en] .st')) && /Continue: Phrasal verbs/.test(await txt('#inicio .idioma[data-i=en] .cont')), 'inglés: sin empezar, empieza por Phrasal verbs');
  ok(await page.$eval('#nav', e => getComputedStyle(e).display === 'none'), 'inicio: sin pestañas a la vista');
  await shot('inicio');
  await click('#inicio .idioma[data-i=de]');
  ok(/repaso de hoy/.test(await txt('#h1')) && /Idiomas/.test(await txt('#cambiar')), 'entra al centro «Hoy» del alemán, con botón «Idiomas»');
  ok(await page.evaluate(() => document.documentElement.lang) === 'es', 'alemán: interfaz en español');
  await click('#cambiar');
  ok(await page.$eval('body', b => b.classList.contains('en-inicio')), 'botón Idiomas → vuelve al inicio');
  await click('#inicio .idioma[data-i=en]');

  /* ===================== INGLÉS ===================== */
  console.log('INGLÉS');
  ok(await page.evaluate(() => document.documentElement.lang) === 'en', 'interfaz en inglés (html lang=en)');
  const mods = await page.$$eval('#mods button', b => b.map(x => x.textContent));
  ok(mods.join('|') === 'Phrasal verbs|Natural English|Speaking|Extra · Aussie|Extra · AU ↔ US', 'mazos: ' + mods.join(' | '));
  ok((await txt('#h1')) === 'Phrasal verbs', 'abre en Phrasal verbs');

  // Datos: ids únicos, con el prefijo del mazo; opciones bien formadas; huecos con un solo ___
  const val = await page.evaluate(() => {
    const out = [], vistos = {};
    Object.keys(MODULOS).filter(k => MODULOS[k].idioma === 'en').forEach(k => {
      const m = MODULOS[k], ids = [];
      Object.values(m.vocabulario || {}).forEach(l => l.forEach(c => { ids.push(c.id); if (!c.t || !c.def) out.push('sin t/def ' + c.id); }));
      Object.keys(m).forEach(f => { if (f !== 'pestanas' && Array.isArray(m[f]) && m[f][0] && m[f][0].id) m[f].forEach(x => {
        ids.push(x.id);
        if (x.correcta != null && (x.distractores || []).includes(x.correcta)) out.push('correcta repetida ' + x.id);
        if (x.correcta != null && !(x.distractores || []).length) out.push('sin distractores ' + x.id);
        if (x.frase != null && x.frase.split('___').length !== 2) out.push('hueco mal ' + x.id);
        if (x.respuesta == null && x.correcta == null && x.resp == null) out.push('sin respuesta ' + x.id);
        if (/<i>/.test(x.pregunta + x.respuesta + x.frase)) out.push('<i> se come el audio ' + x.id);
      }); });
      (m.pestanas || []).forEach(t => t.bloques.forEach(b => { if (b.fuente && !m[b.fuente]) out.push('fuente inexistente ' + k + '.' + b.fuente); }));
      ids.forEach(id => { if (vistos[id]) out.push('id repetido ' + id); vistos[id] = 1; if (id.indexOf(m.prefijo + '.') !== 0) out.push('prefijo ' + id); });
    });
    return { errores: out, n: Object.keys(vistos).length };
  });
  ok(!val.errores.length, `datos EN válidos (${val.n} ítems)` + (val.errores.length ? ': ' + val.errores.join(', ') : ''));

  // --- Phrasal verbs ---
  const PV = await data('en-01-phrasal');
  const chips = await page.$$eval('#cards .chip', b => b.map(x => x.textContent));
  ok(chips[0] === 'Work & plans' && chips.includes('All'), 'chips: ' + chips.join(','));
  const front = await txt('#cards .fc .q');
  const todas = Object.values(PV.vocabulario).flat();
  ok(todas.some(c => front.startsWith(c.t)), 'tarjeta: delante va la expresión: ' + front);
  await page.click('#cards .fc', { offset: { x: 12, y: 12 } }); await sleep(60);   // esquina: no caer en el 🔊
  const back = await txt('#cards .fc .a');
  const c0 = todas.find(c => front.startsWith(c.t));
  ok(back === c0.def, 'voltear: el significado detrás');
  ok(!(await page.$('#cards .keys')) && !/Truco de géneros/.test(await txt('#cards')), 'sin teclas ä ö ü ni truco de géneros');
  ok(/card 1 of/.test(await txt('#cards [data-r=info]')) && (await txt('#cards [data-r=bien]')) === 'Knew it', 'botones e info en inglés');
  await shot('en-pv-card');
  await click('#cards [data-r=bien]');
  ok(/card 2 of/.test(await txt('#cards [data-r=info]')), 'Knew it avanza');

  await tab('gaps');
  for (let k = 0; k < 4; k++) {
    const p = (await txt('#gaps [data-r=p]')).replace(/ \? /, '___');
    const it = PV.huecos.find(h => h.frase === p);
    ok(!!it, 'hueco encontrado: ' + p);
    if (!it) break;
    await click('#gaps [data-r=inp]'); await page.keyboard.type([].concat(it.resp)[0].toUpperCase() + ' '); await page.keyboard.press('Enter');
    ok((await page.$eval('#gaps [data-r=inp]', e => e.className)).includes('ok'), `partícula «${[].concat(it.resp)[0]}» aceptada (en mayúsculas y con espacio)`);
    await page.keyboard.press('Enter'); await sleep(40);
  }
  {
    const p = (await txt('#gaps [data-r=p]')).replace(/ \? /, '___');
    const it = PV.huecos.find(h => h.frase === p);
    const entera = it.frase.replace('___', [].concat(it.resp)[0]);
    await click('#gaps [data-r=inp]'); await page.keyboard.type(entera); await page.keyboard.press('Enter');
    ok((await page.$eval('#gaps [data-r=inp]', e => e.className)).includes('ok'), 'también vale escribir la frase entera');
    await page.keyboard.press('Enter'); await sleep(40);
  }
  await click('#gaps [data-r=nada]');
  ok((await page.$eval('#gaps [data-r=inp]', e => e.className)).includes('bad') && /✗/.test(await txt('#gaps [data-r=f]')), '«No idea» = fallo y enseña la respuesta');
  await shot('en-pv-gap');
  const alt = PV.huecos.find(h => h.id === 'au.pv.gap.get-on');
  ok(Array.isArray(alt.resp) && alt.resp.includes('along'), 'get on / along: acepta la variante US');

  await tab('meaning');
  for (let k = 0; k < 3; k++) {
    const q = await txt('#meaning [data-r=p]');
    const it = PV.significados.find(x => q.startsWith(x.pregunta.replace(/<[^>]+>/g, '')));
    ok(!!it, 'significado encontrado');
    await page.$$eval('#meaning .opt', (b, v) => b.find(x => x.dataset.v === v).click(), it.correcta);
    ok(/Spot on/.test(await txt('#meaning [data-r=f]')), 'significado correcto: ' + it.correcta);
    await sleep(1400);
  }
  await tab('casual');
  const p1 = await txt('#casual [data-r=p]');
  ok(await page.$eval('#casual [data-r=r]', e => e.style.display === 'none'), 'producir: la respuesta empieza tapada');
  await click('#casual [data-r=rev]');
  const it1 = PV.casual.find(x => x.pregunta === p1);
  ok((await txt('#casual .modelo')).startsWith(it1.respuesta), 'Reveal muestra la respuesta modelo');
  await shot('en-pv-casual');
  await click('#casual [data-r=bien]');
  ok(/1 of 1 right/.test(await txt('#casual [data-r=sc]')), 'Nailed it puntúa y pasa a la siguiente');
  await tab('tips'); ok((await page.$$('#tips .card')).length === 3, 'cheat sheet: 3 tarjetas');

  // --- Aussie English ---
  await mod('en-02-aussie');
  const OZ = await data('en-02-aussie');
  ok((await txt('#h1')) === 'Aussie English', 'Aussie English');
  await click('#cards .fc');
  ok(!!(await page.$('#cards .fc .tag')), 'tarjeta con etiqueta de uso: ' + await txt('#cards .fc .tag'));
  await shot('en-oz-card');
  await tab('meaning');
  const q2 = await txt('#meaning [data-r=p]');
  const it2 = OZ.contexto.find(x => q2.startsWith(x.pregunta));
  await page.$$eval('#meaning .opt', (b, v) => b.find(x => x.dataset.v !== v).click(), it2.correcta);
  ok(/It was/.test(await txt('#meaning [data-r=f]')) && await page.$eval('#meaning [data-r=nx]', e => e.style.display !== 'none'), 'fallo: «It was …» y espera a Next');
  await tab('respond');
  ok((await page.$$('#respond .opt')).length >= 3, 'What’d you say? con opciones');
  await shot('en-oz-respond');
  await tab('listen');
  const hayVoz = await page.evaluate(() => Voz.disponible);
  if (hayVoz) {
    ok(await page.$eval('#listen [data-r=txt]', e => e.classList.contains('oculto-txt')) && !!(await page.$('#listen .bigsay')), 'Listen (hay voz inglesa): se oye y el texto está oculto');
    await click('#listen [data-r=vt]');
    const l = await txt('#listen [data-r=txt]');
    ok(OZ.escucha.some(x => x.pregunta === l), '«show text» destapa la frase');
  } else {
    const l = await txt('#listen [data-r=p]');
    ok(OZ.escucha.some(x => x.pregunta === l), 'Listen sin voz en el dispositivo: muestra el texto');
  }
  await shot('en-oz-listen');
  await tab('culture'); ok((await page.$$('#culture .card')).length === 7, 'cultura: 7 tarjetas');

  // --- AU ↔ US (extra) ---
  await mod('en-03-us-au');
  const US = await data('en-03-us-au');
  const all = Object.values(US.vocabulario).flat();
  await tab('match');
  for (let k = 0; k < 3; k++) {
    const p = (await txt('#match [data-r=p]')).replace('🇺🇸 ', '').replace('🔊', '');
    const it = all.find(c => c.us === p);
    ok(!!it, 'par: ' + p);
    await page.$$eval('#match .opt', (b, v) => b.find(x => x.dataset.v === v).click(), it.t);
    ok(/✓/.test(await txt('#match [data-r=f]')), `US ${it.us} → AU ${it.t}`);
    await sleep(1800);
  }
  await page.$$eval('#match .chip', b => b[1].click()); await sleep(60);
  const p3 = (await txt('#match [data-r=p]')).replace('🇦🇺 ', '').replace('🔊', '');
  const it3 = all.find(c => c.t === p3);
  await page.$$eval('#match .opt', (b, v) => b.find(x => x.dataset.v === v).click(), it3.us);
  ok(/✓/.test(await txt('#match [data-r=f]')), `sentido AU → US: ${it3.t} → ${it3.us}`);
  const nOpts = await page.$$eval('#match .opt', b => new Set(b.map(x => x.dataset.v)).size);
  ok(nOpts === 4, 'pares: 4 opciones distintas');
  await shot('en-us-match');
  await tab('spelling');
  const q4 = await txt('#spelling [data-r=p]');
  const it4 = US.ortografia.find(x => x.pregunta === q4);
  await page.$$eval('#spelling .opt', (b, v) => b.find(x => x.dataset.v === v).click(), it4.correcta);
  ok(/Spot on/.test(await txt('#spelling [data-r=f]')), 'ortografía: ' + it4.correcta);

  // --- Natural English ---
  await mod('en-04-natural');
  ok((await page.$$eval('nav button', b => b.map(x => x.textContent))).join('|') === 'Collocations|Spanish traps|Register|Cheat sheet|📈 Progress', 'pestañas Natural English');
  const NA = await data('en-04-natural');
  const q5 = await txt('#colloc [data-r=p]');
  const it5 = NA.colocaciones.find(x => x.pregunta === q5);
  await page.$$eval('#colloc .opt', (b, v) => b.find(x => x.dataset.v === v).click(), it5.correcta);
  ok(/Spot on/.test(await txt('#colloc [data-r=f]')), 'collocation: ' + it5.correcta);
  await tab('traps'); ok((await page.$$('#traps .opt')).length >= 2, 'Spanish traps');
  await shot('en-nat-traps');
  await tab('register'); await click('#register [data-r=rev]'); ok(!!(await txt('#register .modelo')), 'Register: reveal');

  // --- Speaking ---
  await mod('en-05-speaking');
  ok((await page.$$('#dialogues .dial .ln')).length === 50, 'speaking: 5 diálogos, 50 líneas');
  ok((await page.$$('#dialogues table tr')).length === 16, 'fillers: 16');
  await page.$$eval('#dialogues [data-r=roles] .chip', b => b[2].click());
  const nB = (await data('en-05-speaking')).speaking.dialogos.reduce((n, d) => n + d.lineas.filter(x => x.rol === 'B').length, 0);
  ok((await page.$$('#dialogues .ln.oculto')).length === nB, `ensayo «I’m B»: tapa las ${nB} líneas de B`);
  await shot('en-sp-dial');
  await tab('react'); await click('#react [data-r=rev]'); ok(!!(await txt('#react .modelo')), 'React: reveal');

  // --- Progreso en inglés ---
  await tab('progreso');
  const pr = await txt('#progreso');
  ok(/Your progress in this deck/.test(pr) && /mastered/.test(pr) && /American voice/.test(pr), 'Progress en inglés');
  if (hayVoz) ok(/Now speaking/.test(pr) && (/en-US/.test(pr) || /Not an American voice/.test(pr)), 'voz: dice cuál suena y avisa si no es americana');
  else ok(/No English voices/.test(pr), 'sin voces: explica cómo instalar la americana');
  await shot('en-progreso');

  // Hash directo a un mazo inglés y vuelta al inicio con progreso
  await page.goto(url + '#en-02-aussie/listen'); await page.reload(); await sleep(100);
  ok((await txt('#h1')) === 'Aussie English' && await page.$eval('#listen', e => e.classList.contains('on')), 'URL #en-02-aussie/listen abre esa pestaña');
  await page.goto(url); await sleep(100);
  ok(/mastered/.test(await txt('#inicio .idioma[data-i=en] .st')) && /Continue: Extra · Aussie/.test(await txt('#inicio .idioma[data-i=en] .cont')), 'inicio: inglés muestra progreso y el último mazo');
  await shot('inicio-2');
};
