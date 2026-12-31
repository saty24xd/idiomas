// Pantalla de inicio (selector de idioma) + los 4 mazos de inglés. Lo llama e2e.js al final.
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
  ok(/Not started/.test(await txt('#inicio .idioma[data-i=en] .st')) && /Continue: 🎬 Accent/.test(await txt('#inicio .idioma[data-i=en] .cont')), 'inglés: sin empezar, empieza por Accent');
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
  ok(mods.join('|') === '🎬 Accent|Phrasal verbs|Natural English|Speaking', 'mazos: ' + mods.join(' | '));
  ok((await txt('#h1')) === 'Accent & flow', 'abre en Accent & flow');
  ok(!/austral|aussie|\bAU\b/i.test(await page.evaluate(() => JSON.stringify(Object.keys(MODULOS).filter(k => MODULOS[k].idioma === 'en').map(k => { const m = Object.assign({}, MODULOS[k]); delete m.retirados; return m; })).replace(/"au\./g, ''))), 'nada australiano en los mazos de inglés');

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
        if (x.respuesta == null && x.correcta == null && x.resp == null && !x.lineas && !x.pares && !x.items && !x.pasos) out.push('sin respuesta ' + x.id);
        if (/<i>/.test(x.pregunta + x.respuesta + x.frase)) out.push('<i> se come el audio ' + x.id);
      }); });
      (m.pestanas || []).forEach(t => t.bloques.forEach(b => { if (b.fuente && !m[b.fuente]) out.push('fuente inexistente ' + k + '.' + b.fuente); }));
      ids.forEach(id => { if (vistos[id]) out.push('id repetido ' + id); vistos[id] = 1; if (id.indexOf(m.prefijo + '.') !== 0) out.push('prefijo ' + id); });
    });
    return { errores: out, n: Object.keys(vistos).length };
  });
  ok(!val.errores.length, `datos EN válidos (${val.n} ítems)` + (val.errores.length ? ': ' + val.errores.join(', ') : ''));

  // --- Accent & flow ---
  const AC = await data('en-00-accent');
  const mal = await page.evaluate(() => {
    const m = MODULOS['en-00-accent'], out = [];
    const ver = l => { if ((l[0].match(/\*/g) || []).length % 2) out.push('* suelto: ' + l[0]); if (!l[1]) out.push('sin «suena»: ' + l[0]); };
    m.shadowing.forEach(p => p.lineas.forEach(ver)); m.flow.concat(m.ritmo).forEach(g => g.items.forEach(ver));
    m.sonidos.forEach(s => { s.frases.forEach(ver); if (s.pares.length < 4 || s.pares.some(p => p.length !== 2 || p[0] === p[1])) out.push('pares ' + s.id); });
    return out;
  });
  ok(!mal.length, 'guiones bien marcados ' + mal.join(' · '));
  ok((await page.$$('#shadow .guion > div')).length === AC.shadowing[0].lineas.length && !!(await page.$('#shadow .guion .st')) && !/[*_|]{1}\S*[*_]/.test(await txt('#shadow .guion')), 'shadowing: guion con acentos marcados, sin asteriscos');
  await shot('en-acc-1');
  await click('#shadow [data-n="2"]');
  ok(/1 \/ 6/.test(await txt('#shadow .score')) && /sounds like/.test(await txt('#shadow .ls')), 'línea a línea, con «sounds like»');
  await click('#shadow [data-r=bien]');
  ok(/2 \/ 6/.test(await txt('#shadow .score')) && (await page.evaluate(() => Progreso.item('en.acc.sh.mug.l1').a)) === 1, 'Nailed it: guarda y avanza');
  await shot('en-acc-2');
  await click('#shadow [data-n="3"]'); ok(!!(await page.$('#shadow .guion.tapado')), 'paso 3: texto tapado');
  await click('#shadow [data-r=ver]'); ok(!(await page.$('#shadow .guion.tapado')), 'Show text lo destapa');
  await page.$$eval('#shadow [data-c="mio"]', b => b[0].click()); await sleep(60);
  await click('#shadow [data-r=ta]'); await page.keyboard.type('First line\n<b>Second</b> line'); await click('#shadow [data-r=ok]');
  ok((await page.$$('#shadow .guion > div')).length === 2 && (await txt('#shadow .guion')).includes('<b>Second</b>'), 'tus líneas: se guardan y el HTML no se interpreta');
  await tab('sounds');
  if (await page.evaluate(() => Voz.disponible)) {
    await click('#sounds .opt'); ok((await page.$$('#sounds .opt.ok')).length === 1 && /the other one/.test(await txt('#sounds [data-r=f]')), 'sonidos: corrige y deja oír la otra');
  }
  await shot('en-acc-sounds');
  await click('#sounds [data-m=di]'); ok(/sounds like/.test(await txt('#sounds .ls')), 'sonidos: Say it con frases');
  await tab('flow'); ok((await page.$$('#flow .tira .chip')).length === 5 && !!(await page.$('#flow .lk')), 'flow: 5 reglas, enlaces marcados');
  await tab('rhythm'); await page.$$eval('#rhythm .tira .chip', b => b[1].click()); ok(!/sounds like/.test(await txt('#rhythm .ls')) && /somebody else/.test(await txt('#rhythm .ls')), 'rhythm: el significado, sin «sounds like»');
  await tab('talk'); ok((await txt('#talk [data-r=t]')) === '2:00', 'talk: 2:00');
  await click('#talk [data-r=go]'); await sleep(1300); ok(/^1:5\d$/.test(await txt('#talk [data-r=t]')), 'talk: el reloj corre: ' + await txt('#talk [data-r=t]'));
  await click('#talk [data-r=ya]'); await click('#talk [data-r=sg]'); ok((await txt('#talk [data-r=t]')) === '1:30', 'talk: ronda 2 en 1:30');
  await click('#talk [data-r=go]'); await click('#talk [data-r=ya]'); await click('#talk [data-r=sg]'); await click('#talk [data-r=go]'); await click('#talk [data-r=ya]'); await click('#talk [data-r=si]');
  ok((await page.evaluate(() => Progreso.resumen('en.acc.t').vistos)) === 1 && (await txt('#talk [data-r=t]')) === '2:00', 'talk: 3 rondas → guarda y propone otro tema');
  await tab('plan'); ok((await page.$$('#plan .card')).length === 5, 'game plan: 5 tarjetas');
  await mod('en-01-phrasal');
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
  await tab('tips'); ok((await page.$$('#tips .card')).length === 2, 'cheat sheet: 2 tarjetas');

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
  ok(/Your progress in this deck/.test(pr) && /mastered/.test(pr) && /Voice \(English\)/.test(pr) && !/accent:/.test(pr), 'Progress en inglés');
  const hayVoz = await page.evaluate(() => Voz.disponible);
  if (hayVoz) ok(/Now speaking/.test(pr) && (/en-US/.test(pr) || /Not an American voice/.test(pr)), 'voz: dice cuál suena y avisa si no es americana');
  else ok(/No English voices/.test(pr), 'sin voces: explica cómo instalar la americana');
  await shot('en-progreso');

  // Hash directo a un mazo inglés y vuelta al inicio con progreso
  await page.goto(url + '#en-00-accent/flow'); await page.reload(); await sleep(100);
  ok((await txt('#h1')) === 'Accent & flow' && await page.$eval('#flow', e => e.classList.contains('on')), 'URL #en-00-accent/flow abre esa pestaña');
  await page.goto(url); await sleep(100);
  ok(/mastered/.test(await txt('#inicio .idioma[data-i=en] .st')) && /Continue: 🎬 Accent/.test(await txt('#inicio .idioma[data-i=en] .cont')), 'inicio: inglés muestra progreso y el último mazo');
  await shot('inicio-2');
};
