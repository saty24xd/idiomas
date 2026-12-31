// Verificación con Chrome real. Ver «Verificación» en CLAUDE.md para ejecutarlo (puppeteer-core fuera del proyecto, vía NODE_PATH).
const puppeteer = require('puppeteer-core');
const path = require('path');
const ROOT = process.argv[2];
const SHOTS = process.argv[3];
const PARTE = (process.argv[4] || '').replace(/[ab]$/, '');   // 'm1', 'm2', 'm3' = unidades · 'art2a', 'art2b', 'art3a', 'art3b' = artículos de la 2 y la 3, por mitades (lentos) · 'hoy' = Hoy + unidad 4 + chuleta visual · 'en' = inicio + inglés · vacío = todo. Las partes no dependen entre sí: correrlas a la vez.
const MITAD = (/[ab]$/.exec(process.argv[4] || '') || [''])[0];   // art2a / art2b: la mitad de los modos cada una
const toca = x => !PARTE || PARTE === x;
const url = 'file:///' + ROOT.replace(/\\/g, '/') + '/index.html';
let fails = 0;
const ok = (c, msg) => { if (!c) { fails++; console.log('  ✗ FAIL', msg); } else console.log('  ✓', msg); };

(async () => {
  const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--allow-file-access-from-files'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const errors = [];
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  await page.goto(url + '#modul-01/voc');
  await page.evaluate(() => { localStorage.clear(); localStorage.setItem('soltura.ui.de', 'es'); });   // M1–M3 se prueban con la interfaz en español (la alemana: e2e-hoy.js)
  await page.goto(url + '#modul-01/voc'); await page.reload();
  const tab = async id => { await page.evaluate(id => document.querySelector(`nav button[data-t="${id}"]`).click(), id); await new Promise(r => setTimeout(r, 60)); };
  const shot = async n => page.screenshot({ path: path.join(SHOTS, n + '.png'), fullPage: false });
  const txt = sel => page.$eval(sel, e => e.textContent).catch(() => null);

  let r;
  const nombres = () => page.$$eval('nav button[data-t]', b => b.map(x => (x.dataset.de ? x.dataset.de + ':' : '') + x.textContent).join('|'));
  async function conjAnswer(sec, data, PR, mutate) {
    const p = await txt(`#${sec} [data-r=p]`);
    const [pr, verb] = p.split(' + ');
    const i = PR.indexOf(pr.trim());
    const a = data.verbos[verb.trim()].formas[i];
    const ans = mutate ? mutate(pr.trim(), a) : a;
    await page.click(`#${sec} [data-r=inp]`); await page.keyboard.type(ans); await page.keyboard.press('Enter');
    const cls = await page.$eval(`#${sec} [data-r=inp]`, e => e.className);
    const fb = await txt(`#${sec} [data-r=f]`);
    return { p, ans, cls, fb };
  }
  async function buildRight(sec) {
    const es = await txt(`#${sec} [data-r=es]`);
    const fr = await page.evaluate((es) => { const m = MODULOS[location.hash.slice(1).split('/')[0]]; return m.frases.find(f => f.es === es); }, es);
    const words = fr.de.replace(/[.?!]$/, '').split(' ');
    for (const w of words) {
      await page.$$eval(`#${sec} [data-r=pool] .w:not(.sel)`, (bs, w) => { const b = bs.find(x => x.textContent === w); b.click(); }, w);
    }
    await page.$$eval(`#${sec} [data-r=btn]`, b => b[0].click());
    return { es, de: fr.de, cls: await page.$eval(`#${sec} [data-r=slot]`, e => e.className), fb: await txt(`#${sec} [data-r=f]`) };
  }
  const ORA = {
    nom: { def: { der: 'der', die: 'die', das: 'das', pl: 'die' }, indef: { der: 'ein', die: 'eine', das: 'ein', pl: '—' }, neg: { der: 'kein', die: 'keine', das: 'kein', pl: 'keine' } },
    akk: { def: { der: 'den', die: 'die', das: 'das', pl: 'die' }, indef: { der: 'einen', die: 'eine', das: 'ein', pl: '—' }, neg: { der: 'keinen', die: 'keine', das: 'kein', pl: 'keine' } }
  };

  base: {
  if (!toca('m1')) {   // lo que M1–M3 habrían dejado: algo practicado y ya vencido
    await page.evaluate(() => { const it = {}; ['bin', 'bist'].forEach((x, i) => { it['m1.prueba.' + i] = { a: 1, f: 0, r: 1, u: 1 }; }); it['m1.verb.arbeiten.du'] = { a: 1, f: 2, r: 0, u: 1 }; localStorage.setItem('aleman.progreso.v1', JSON.stringify({ v: 1, items: it })); });
    await page.reload(); break base;
  }
  /* ===================== MODUL 1 ===================== */
  console.log('MODUL 1');
  ok((await txt('#h1')) === 'Conocerse', 'título M1');
  const g1 = await page.$$eval('nav .n1 button', b => b.map(x => x.textContent).join('|'));
  ok(g1 === '🎨 Chuleta|🃏 Palabras|🧊 der · die · das|🧩 Gramática|💬 Situaciones|📈 Progreso', 'grupos M1: ' + g1);
  const t1 = await nombres();
  ok(t1 === '🎨 Chuleta|🧊 der · die · das|📈 Progreso|pal:Tarjetas|pal:Números|pal:Alfabeto|gram:Conjugar|gram:Preguntar|gram:Tablas|hab:du / Sie|hab:Diálogos', 'pestañas M1: ' + t1);
  ok(await page.$$eval('nav .n2 button', b => b.filter(x => x.offsetParent).map(x => x.dataset.t).join()) === 'voc,zahl,abc', 'solo se ven las pestañas del grupo abierto');
  const mods = await page.$$eval('#mods button', b => b.map(x => x.textContent));
  ok(mods.length === 5 && mods[0] === '☀️ Hoy', 'selector de módulos: ' + mods.join(', '));

  // Vocabulario
  const chips = await page.$$eval('#voc .bar .chip', b => b.map(x => x.textContent));
  ok(chips[0] === 'Familie' && chips.includes('Begrüßungen') && chips.includes('Todas'), 'chips vocab: ' + chips.join(','));
  const front = await txt('#voc .fc .q');
  await page.click('#voc .fc'); const back = await txt('#voc .fc .a');
  ok(front && back && /\b(der|die|das)\b/.test(back), `flashcard voltea: "${front}" → "${back}"`);
  ok(await page.$('#voc .fc .a span.der, #voc .fc .a span.die, #voc .fc .a span.das') !== null, 'color de género en la tarjeta');
  await shot('m1-voc-flip');
  const info1 = await txt('#voc [data-r=info]');
  await page.$$eval('#voc button.b.g', b => b[0].click());
  const info2 = await txt('#voc [data-r=info]');
  ok(/tarjeta 1 de/.test(info1) && /tarjeta 2 de/.test(info2), 'La sabía avanza: ' + info2);
  await page.$$eval('#voc button.b.r', b => b[0].click());
  const lenAfterFail = await txt('#voc [data-r=info]');
  ok(/tarjeta 3 de 22/.test(lenAfterFail), 'Otra vez re-encola la tarjeta (21 → 22): ' + lenAfterFail);
  await page.click('#voc [data-r=dir]');
  const f2 = await txt('#voc .fc .q');
  ok(/\b(der|die|das)\b|[A-ZÄÖÜ]/.test(f2), 'cambiar sentido muestra alemán delante: ' + f2);

  // Conjugación
  await tab('conj');
  const M1 = await page.evaluate(() => MODULOS['modul-01']);
  r = await conjAnswer('conj', M1, M1.pronombres);
  ok(r.cls.includes('ok'), `conj correcto "${r.p}" → ${r.ans}: ${r.fb}`);
  await page.keyboard.press('Enter');  // siguiente (input readOnly mantiene foco)
  r = await conjAnswer('conj', M1, M1.pronombres, (pr, a) => pr.split('/')[0] + ' ' + a.toUpperCase().replace('ß', 'SS') + '  ');
  ok(r.cls.includes('ok'), `conj acepta pronombre + mayúsculas + ss: "${r.ans}"`);
  await page.keyboard.press('Enter');
  r = await conjAnswer('conj', M1, M1.pronombres, () => 'xxx');
  ok(r.cls.includes('bad') && /✗ Es/.test(r.fb), 'conj fallo muestra respuesta: ' + r.fb);
  const chipsC = await page.$$eval('#conj .chip', b => b.map(x => x.textContent));
  ok(chipsC.join('|') === 'Todos|Regulares|Difíciles|sein / haben|⚠ Trampas', 'filtros conj: ' + chipsC.join('|'));
  await page.$$eval('#conj .chip', b => b[4].click());
  for (let k = 0; k < 5; k++) { const p = await txt('#conj [data-r=p]'); ok(/(du|er\/sie|ihr) \+ (arbeiten|heißen|sprechen)/.test(p), 'trampa: ' + p); await page.click('#conj [data-r=inp]'); await page.keyboard.type('x'); await page.keyboard.press('Enter'); await page.keyboard.press('Enter'); }
  await shot('m1-conj');

  // Constructor
  await tab('frag');
  r = await buildRight('frag');
  ok(r.cls.includes('ok'), `constructor correcto: ${r.es} → ${r.fb}`);
  await page.$$eval('#frag [data-r=btn]', b => b[0].click());
  // mal orden
  const pool = await page.$$eval('#frag [data-r=pool] .w', b => b.map(x => x.textContent));
  await page.$$eval('#frag [data-r=pool] .w', b => b.slice().reverse().forEach(x => x.click()));
  const built = await page.$$eval('#frag [data-r=slot] .w', b => b.map(x => x.textContent).join(' '));
  await page.$$eval('#frag [data-r=btn]', b => b[0].click());
  const cls2 = await page.$eval('#frag [data-r=slot]', e => e.className);
  ok(true, `constructor orden invertido "${built}" → ${cls2}`);
  // quitar palabra tocándola
  await page.$$eval('#frag [data-r=btn]', b => b[0].click());
  await page.$$eval('#frag [data-r=pool] .w', b => { b[0].click(); b[1].click(); });
  await page.$$eval('#frag [data-r=slot] [data-k="0"]', b => b[0].click());
  const left = await page.$$eval('#frag [data-r=slot] [data-k]', b => b.length);
  ok(left === 1, 'tocar palabra del hueco la quita');
  // doch
  const dq = await txt('#frag .card:last-child [data-r=p]');
  const dexp = M1.jaNeinDoch.find(x => dq.startsWith(x.pregunta));
  await page.$$eval('#frag .opt', (b, v) => b.find(x => x.dataset.v === v).click(), dexp.correcta);
  ok((await txt('#frag .card:last-child [data-r=f]')).startsWith('✓'), `doch: "${dq}" → ${dexp.correcta}`);

  // du/Sie
  await tab('dusie');
  const sq = await txt('#dusie [data-r=p]');
  const sexp = M1.duSie.find(x => x.pregunta === sq);
  await page.$$eval('#dusie .opt', (b, v) => b.find(x => x.dataset.v === v).click(), sexp.distractores[0]);
  const sfb = await txt('#dusie [data-r=f]');
  ok(/Fíjate/.test(sfb) && /Sie/.test(sfb), 'du/Sie fallo con explicación: ' + sfb);
  ok(await page.$eval('#dusie [data-r=nx]', e => e.style.display !== 'none'), 'al fallar espera botón Siguiente');

  // Números
  await tab('zahl');
  for (let k = 0; k < 6; k++) {
    const n = +(await txt('#zahl [data-r=p]'));
    const de = await page.evaluate(n => Motor.util.num2de(n), n);
    await page.click('#zahl [data-r=inp]'); await page.keyboard.type(de); await page.keyboard.press('Enter');
    ok((await page.$eval('#zahl [data-r=inp]', e => e.className)).includes('ok'), `número ${n} = ${de}`);
    await page.keyboard.press('Enter');
  }
  const nums = await page.evaluate(() => [0, 1, 7, 16, 17, 21, 30, 66, 99, 100].map(n => n + '=' + Motor.util.num2de(n)).join(' '));
  console.log('   ', nums);
  ok(nums.includes('16=sechzehn') && nums.includes('21=einundzwanzig') && nums.includes('100=hundert') && nums.includes('1=eins'), 'num2de 0–100 como el original');

  // Alfabeto
  await tab('abc');
  ok((await page.$$('#abc .abc div')).length === 30, 'alfabeto 30 letras');
  const L = await txt('#abc [data-r=p]');
  ok(/^[A-ZÄÖÜß]/.test(L), 'quiz letra: ' + L);
  await page.$$eval('#abc .opt', b => b[0].click());
  ok((await txt('#abc [data-r=f]')).length > 0, 'quiz feedback');

  // Speaking / Chuleta / Progreso
  await tab('speak');
  ok((await page.$$('#speak .mine .ln')).length === 10, 'ficha 10 líneas');
  ok((await page.$$('#speak .dial .ln')).length === 22, 'diálogo 22 líneas');
  await page.$$eval('#speak [data-r=roles] .chip', b => b[2].click());
  const hidden = await page.$$eval('#speak .dial .ln.oculto', b => b.length);
  ok(hidden === 11, 'ensayo B tapa 11 líneas: ' + hidden);
  await page.$$eval('#speak .dial .ln.oculto', b => b[0].click());
  ok((await page.$$eval('#speak .dial .ln.oculto', b => b.length)) === 10, 'tocar línea la destapa');
  await shot('m1-speak');
  await tab('gram');
  ok((await page.$$('#gram .card')).length === 3, 'chuleta 3 tarjetas');
  await tab('progreso');
  const st = await page.$$eval('#progreso .stats b', b => b.map(x => x.textContent));
  ok(+st[0] > 5, 'progreso registra ítems vistos: ' + st.join('/'));
  const stored = await page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('aleman.progreso.v1')).items));
  ok(stored.some(x => x.startsWith('m1.voc.')) && stored.some(x => x.startsWith('m1.verb.')) && stored.some(x => x.startsWith('m1.frase.')) && stored.some(x => x.startsWith('gen.num.')), 'localStorage con ids: ' + stored.slice(0, 6).join(', ') + '…');
  await shot('m1-progreso');

  }
  if (toca('m2') || toca('art2')) {
  /* ===================== MODUL 2 ===================== */
  console.log('MODUL 2');
  await page.$$eval('#mods button', b => b.find(x => x.dataset.m === 'modul-02').click());
  await new Promise(r => setTimeout(r, 80));
  ok((await txt('#h1')) === 'Casa, cosas y oficina', 'título M2');
  const tabs2 = await page.$$eval('nav button', b => b.map(x => x.textContent));
  console.log('    pestañas:', tabs2.join(' | '));
  const M2 = await page.evaluate(() => MODULOS['modul-02']);
  // flashcard con plural
  await tab('voc');
  await page.$$eval('#voc .chip', b => b[0].click());
  await page.click('#voc .fc');
  ok((await txt('#voc .fc .pll')) !== null, 'flashcard M2 muestra plural: ' + (await txt('#voc .fc .pll')));
  await shot('m2-voc-flip');

  if (toca('art2')) {
  // Artículos: 40 preguntas, oráculo independiente
  await tab('art');
  const nounsAll = Object.values(M2.vocabulario).flat().filter(c => c.plural && /^(der|die|das)$/.test(c.genero));
  const modes = await page.$$eval('#art .chip', b => b.map(x => x.textContent));
  console.log('    modos artículos:', modes.join(' | '));
  let samples = [];
  for (let mi = 0; mi < modes.length; mi++) {
    if (MITAD && mi % 2 !== (MITAD === 'a' ? 0 : 1)) continue;
    await page.$$eval('#art .chip', (b, i) => b[i].click(), mi);
    for (let k = 0; k < 12; k++) {
      const p = await txt('#art [data-r=p]'), s = await txt('#art [data-r=s]');
      // oráculo
      const caso = /Akkusativ/.test(s) ? 'akk' : 'nom';
      const tipo = /definido \(el/.test(s) ? 'def' : /indefinido/.test(s) ? 'indef' : /negativo/.test(s) ? 'neg' : 'pron';
      const pl = /\(plural\)/.test(s);
      let noun = null, trasHueco = null;
      const despues = (p.split(' ? ')[1] || '').trim();
      for (const c of nounsAll) {
        const w = pl ? c.plural.replace(/^die /, '') : c.de.replace(/^(der|die|das) /, '');
        if (despues === w || despues.startsWith(w + ' ') || despues.startsWith(w + '.') || despues.startsWith(w + '?')) trasHueco = c;  // el sustantivo va justo tras el hueco
        if (new RegExp('(^|[\\s?])' + w.replace(/[-]/g, '\\-') + '([\\s.?]|$)').test(p.replace('\u00a0?\u00a0', ' '))) { if (!noun || w.length > (pl ? noun.plural : noun.de).length - 4) noun = c; }
      }
      if (trasHueco && tipo !== 'pron') noun = trasHueco;
      const g = pl ? 'pl' : noun && noun.genero;
      const exp = tipo === 'pron' ? { der: 'er', die: 'sie', das: 'es' }[g] : ORA[caso][tipo][g];
      const opts = await page.$$eval('#art .opt', b => b.map(x => x.dataset.v));
      await page.$$eval('#art .opt', (b, v) => { const x = b.find(y => y.dataset.v === v) || b[0]; x.click(); }, exp);
      const fb = await txt('#art [data-r=f]');
      const good = fb.startsWith('✓');
      if (!good) { fails++; console.log('  ✗ FAIL artículo', JSON.stringify({ p, s, exp, noun: noun && noun.de, opts, fb })); }
      if (samples.length < 14 && k < 3) samples.push(`[${modes[mi]}] ${p}  →  ${fb.split('Nominativ')[0].split('Akkusativ')[0].slice(0, 80)}`);
      if (mi === 3) ok((caso === 'akk' && g === 'der' && !pl) || (pl && tipo !== 'def'), 'trampas sólo da trampas: ' + p + ' / ' + s);
      if (mi === 4) ok(tipo === 'pron', 'modo pronombres: ' + p);
      // siguiente
      await new Promise(r => setTimeout(r, 30));
      const nx = await page.$eval('#art [data-r=nx]', e => e.style.display !== 'none');
      if (nx) await page.$eval('#art [data-r=nx] button', b => b.click());
      else await page.waitForFunction(() => !document.querySelector('#art [data-r=f]').textContent, { timeout: 4000 }).catch(() => {});
    }
  }
  console.log('    muestras:\n      ' + samples.join('\n      '));
  // fallo a propósito para ver explicación
  await page.$$eval('#art .chip', b => b[2].click());
  const pW = await txt('#art [data-r=p]');
  await page.$$eval('#art .opt', b => { const bad = b.find(x => !['den', 'einen', 'keinen'].includes(x.dataset.v)) ; bad.click(); });
  console.log('    fallo:', pW, '→', await txt('#art [data-r=f]'));
  await shot('m2-art');

  }
  if (toca('m2')) {
  // Plural
  await tab('plural');
  for (let k = 0; k < 8; k++) {
    const p = (await txt('#plural [data-r=p]')).replace('🔊', '').trim();
    const c = Object.values(M2.vocabulario).flat().find(x => x.de === p);
    const ans = k % 2 ? c.plural : c.plural.replace(/^die /, '');
    await page.click('#plural [data-r=inp]'); await page.keyboard.type(ans); await page.keyboard.press('Enter');
    ok((await page.$eval('#plural [data-r=inp]', e => e.className)).includes('ok'), `plural ${p} → ${ans}`);
    await page.keyboard.press('Enter');
  }
  const p0 = (await txt('#plural [data-r=p]')).replace('🔊', '').trim();
  await page.click('#plural [data-r=inp]'); await page.keyboard.type('xxx'); await page.keyboard.press('Enter');
  console.log('    fallo plural:', p0, '→', await txt('#plural [data-r=f]'));
  const tipos = await page.evaluate(() => ['der Tisch|die Tische', 'der Stuhl|die Stühle', 'die Lampe|die Lampen', 'das Sofa|die Sofas', 'das Buch|die Bücher', 'der Drucker|die Drucker', 'die Maus|die Mäuse', 'das Passwort|die Passwörter', 'der Schlüssel|die Schlüssel', 'die Nachricht|die Nachrichten', 'das Taschentuch|die Taschentücher', 'der Schrank|die Schränke'].map(x => { const [a, b] = x.split('|'); return b + ' ' + Motor.util.clasePlural(a, b)[0]; }).join(' · '));
  console.log('    tipos:', tipos);
  await shot('m2-plural');

  // Conjugar sehen
  await tab('conj');
  for (let k = 0; k < 4; k++) {
    r = await conjAnswer('conj', M2, M2.pronombres, (pr, a) => (k % 2 ? pr.split('/')[0] + ' ' : '') + a);
    ok(r.cls.includes('ok'), `conj M2 ${r.p} → ${r.ans}`);
    await page.keyboard.press('Enter');
  }

  // Frases
  await tab('frases');
  for (let k = 0; k < 4; k++) { r = await buildRight('frases'); ok(r.cls.includes('ok'), 'frase: ' + r.de); await page.$$eval('#frases [data-r=btn]', b => b[0].click()); }

  // Situaciones
  await tab('sit');
  for (let k = 0; k < 3; k++) {
    const q = await txt('#sit [data-r=p]');
    const it = M2.situaciones.find(x => q.startsWith(x.pregunta.replace(/<[^>]+>/g, '')));
    await page.$$eval('#sit .opt', (b, v) => b.find(x => x.dataset.v === v).click(), it.correcta);
    ok((await txt('#sit [data-r=f]')).startsWith('✓'), 'situación: ' + it.correcta);
    await new Promise(r => setTimeout(r, 1700));
  }

  // Números M2
  await tab('zahl');
  for (const mi of [0, 1]) {
    await page.$$eval('#zahl .chip', (b, i) => b[i].click(), mi);
    for (let k = 0; k < 5; k++) {
      const n = +(await txt('#zahl [data-r=p]')).replace(/\D/g, '');
      const de = await page.evaluate(n => Motor.util.num2de(n), n);
      await page.click('#zahl [data-r=inp]'); await page.keyboard.type(de); await page.keyboard.press('Enter');
      ok((await page.$eval('#zahl [data-r=inp]', e => e.className)).includes('ok'), `número ${n} = ${de}`);
      await page.keyboard.press('Enter');
    }
  }
  const big = await page.evaluate(() => [100, 101, 200, 452, 999, 1000, 1001, 1100, 2000, 10000, 21000, 101000, 210000, 430000, 999999, 1000000].map(n => n + '=' + Motor.util.num2de(n)).join('\n      '));
  console.log('    números grandes:\n      ' + big);
  const variants = await page.evaluate(() => {
    const u = Motor.util; const t = (inp, n) => u.normNum(inp) === u.normNum(u.num2de(n));
    return [t('einhundert', 100), t('eintausend', 1000), t('eintausendeinhundert', 1100), t('tausendhundert', 1100), t('vier hundert zwei und fünfzig', 452), !t('hunderttausend', 101000), t('zweihundertzehntausend', 210000)];
  });
  ok(variants.every(Boolean), 'variantes aceptadas/rechazadas: ' + variants.join(','));
  // precios
  await page.$$eval('#zahl .chip', b => b[2].click());
  for (let k = 0; k < 5; k++) {
    const pr = await txt('#zahl [data-r=p]');
    const [e, c] = pr.replace(' €', '').split(',').map(Number);
    const de = await page.evaluate((e, c) => { const u = Motor.util; return u.num2de(e).replace(/eins$/, 'ein') + ' Euro' + (c ? ' ' + u.num2de(c) : ''); }, e, c);
    await page.click('#zahl [data-r=inp]'); await page.keyboard.type(de); await page.keyboard.press('Enter');
    ok((await page.$eval('#zahl [data-r=inp]', e => e.className)).includes('ok'), `precio ${pr} = ${de}`);
    await page.keyboard.press('Enter');
  }
  await shot('m2-zahl');

  await tab('speak'); ok((await page.$$('#speak .dial .ln')).length === 31, 'speaking M2: 31 líneas de diálogo'); await shot('m2-speak');
  await tab('gram'); ok((await page.$$('#gram .card')).length === 6, 'chuleta M2: 6 tarjetas'); await shot('m2-chuleta');
  await tab('progreso'); await shot('m2-progreso');
  ok((await page.$$('#progreso .fl')).length > 0, 'M2 progreso lista fallos: ' + (await page.$$('#progreso .fl')).length);

  }
  }
  if (toca('m3') || toca('art3')) {
  /* ===================== MODUL 3 ===================== */
  console.log('MODUL 3');
  await page.$$eval('#mods button', b => b.find(x => x.dataset.m === 'modul-03').click());
  await new Promise(r => setTimeout(r, 80));
  ok((await txt('#h1')) === 'Tiempo libre y comida', 'título M3');
  console.log('    pestañas M3:', await nombres());
  const M3 = await page.evaluate(() => MODULOS['modul-03']);
  await tab('voc');
  const chips3 = await page.$$eval('#voc .bar .chip', b => b.map(x => x.textContent));
  ok(chips3.includes('Hobbys') && chips3.includes('Comida y bebida') && chips3.includes('Todas'), 'chips vocab M3: ' + chips3.join(','));
  await page.click('#voc .fc'); await shot('m3-voc-flip'); await page.click('#voc button.b.g');

  if (toca('m3')) {
  // Conjugar: 8 correctas (con y sin pronombre) + trampas
  await tab('conj');
  for (let k = 0; k < 8; k++) {
    r = await conjAnswer('conj', M3, M3.pronombres, (pr, a) => (k % 2 ? pr.split('/')[0] + ' ' : '') + a);
    ok(r.cls.includes('ok'), `conj M3 ${r.p} → ${r.ans}`);
    await page.keyboard.press('Enter');
  }
  const chipsC3 = await page.$$eval('#conj .chip', b => b.map(x => x.textContent));
  ok(chipsC3.includes('⚠ Trampas'), 'filtros conj M3: ' + chipsC3.join('|'));
  await page.$$eval('#conj .chip', b => b.find(x => x.textContent === '⚠ Trampas').click());
  for (let k = 0; k < 6; k++) {
    r = await conjAnswer('conj', M3, M3.pronombres);
    ok(r.cls.includes('ok') && /^(ich|du|er\/es\/sie|ihr) \+ /.test(r.p), `trampa M3 ${r.p} → ${r.ans}`);
    await page.keyboard.press('Enter');
  }
  await shot('m3-conj');

  // Frases: las 32, en orden correcto
  await tab('frases');
  for (let k = 0; k < M3.frases.length; k++) { r = await buildRight('frases'); ok(r.cls.includes('ok'), 'frase M3: ' + r.de); await page.$$eval('#frases [data-r=btn]', b => b[0].click()); }
  // orden alternativo válido
  {
    let es = await txt('#frases [data-r=es]'), guard = 0;
    while (es !== 'El lunes Julia no tiene tiempo.' && guard++ < 80) { await buildRight('frases'); await page.$$eval('#frases [data-r=btn]', b => b[0].click()); es = await txt('#frases [data-r=es]'); }
    ok(es === 'El lunes Julia no tiene tiempo.', 'encontrada la frase con alternativa');
    for (const w of ['Julia', 'hat', 'Am', 'Montag', 'keine', 'Zeit']) await page.$$eval('#frases [data-r=pool] .w:not(.sel)', (bs, w) => bs.find(x => x.textContent === w).click(), w);
    await page.$$eval('#frases [data-r=btn]', b => b[0].click());
    ok((await page.$eval('#frases [data-r=slot]', e => e.className)).includes('ok'), 'alt aceptada: «Julia hat am Montag keine Zeit»');
  }
  await shot('m3-frases');

  // Hora y Wann?
  await tab('zeit');
  const cards = await page.$$('#zeit .card');
  for (let k = 0; k < 8; k++) {
    const q = await cards[0].$eval('[data-r=p]', e => e.textContent);
    const it = M3.wann.find(x => x.pregunta === q);
    const ops = await cards[0].$$eval('.opt', b => b.map(x => x.dataset.v));
    ok(ops.join('|') === 'am|um|in der', 'wann: opciones fijas');
    await cards[0].$$eval('.opt', (b, v) => b.find(x => x.dataset.v === v).click(), it.correcta);
    ok((await cards[0].$eval('[data-r=f]', e => e.textContent)).startsWith('✓'), `wann: ${q} → ${it.correcta}`);
    await new Promise(r => setTimeout(r, 1350));
  }
  for (let k = 0; k < 8; k++) {
    const q = await cards[1].$eval('[data-r=p]', e => e.textContent), s = await cards[1].$eval('[data-r=s]', e => e.textContent);
    const it = M3.uhrzeit.find(x => x.pregunta === q.trim() && x.sub === s);
    await cards[1].$$eval('.opt', (b, v) => b.find(x => x.dataset.v === v).click(), it.correcta);
    ok((await cards[1].$eval('[data-r=f]', e => e.textContent)).startsWith('✓'), `hora: ${q} (${s}) → ${it.correcta}`);
    await new Promise(r => setTimeout(r, 1650));
  }
  // fallo en la hora: explica
  { const q = await cards[1].$eval('[data-r=p]', e => e.textContent), s = await cards[1].$eval('[data-r=s]', e => e.textContent);
    const it = M3.uhrzeit.find(x => x.pregunta === q.trim() && x.sub === s);
    await cards[1].$$eval('.opt', (b, v) => b.find(x => x.dataset.v === v).click(), it.distractores[0]);
    const fb = await cards[1].$eval('[data-r=f]', e => e.textContent);
    ok(fb.includes(it.correcta), 'hora fallo muestra la correcta: ' + fb); }
  await shot('m3-zeit');

  }
  if (toca('art3')) {
  // Artículos M3 (sustantivos sin plural incluidos; incontables nunca con ein)
  await tab('art');
  const nouns3 = Object.values(M3.vocabulario).flat().filter(c => /^(der|die|das)$/.test(c.genero) && !c.sinArticulos);
  const modes3 = await page.$$eval('#art .chip', b => b.map(x => x.textContent));
  let samples3 = [];
  for (let mi = 0; mi < modes3.length; mi++) {
    if (MITAD && mi % 2 !== (MITAD === 'a' ? 0 : 1)) continue;
    await page.$$eval('#art .chip', (b, i) => b[i].click(), mi);
    for (let k = 0; k < 12; k++) {
      const p = await txt('#art [data-r=p]'), s = await txt('#art [data-r=s]');
      const caso = /Akkusativ/.test(s) ? 'akk' : 'nom';
      const tipo = /definido \(el/.test(s) ? 'def' : /indefinido/.test(s) ? 'indef' : /negativo/.test(s) ? 'neg' : 'pron';
      const pl = /\(plural\)/.test(s);
      const esTxt = s.split(' · ').pop().replace(' (plural)', '').trim();
      const noun = nouns3.find(c => c.es === esTxt);
      const g = pl ? 'pl' : noun && noun.genero;
      const exp = tipo === 'pron' ? { der: 'er', die: 'sie', das: 'es' }[g] : ORA[caso][tipo][g];
      if (noun && noun.incontable && tipo === 'indef') { fails++; console.log('  ✗ FAIL incontable con indef', p); }
      if (noun && pl && !noun.plural) { fails++; console.log('  ✗ FAIL plural sin plural', p); }
      await page.$$eval('#art .opt', (b, v) => { const x = b.find(y => y.dataset.v === v) || b[0]; x.click(); }, exp);
      const fb = await txt('#art [data-r=f]');
      if (!fb.startsWith('✓')) { fails++; console.log('  ✗ FAIL artículo M3', JSON.stringify({ p, s, exp, noun: noun && noun.de, fb })); }
      if (samples3.length < 12 && k < 3) samples3.push(`[${modes3[mi]}] ${p}  →  ${fb.split('Nominativ')[0].split('Akkusativ')[0].slice(0, 70)}`);
      if (modes3[mi] === '⚠ Trampas') ok((caso === 'akk' && g === 'der' && !pl) || (pl && tipo !== 'def'), 'trampas M3: ' + p);
      await new Promise(r => setTimeout(r, 30));
      const nx = await page.$eval('#art [data-r=nx]', e => e.style.display !== 'none');
      if (nx) await page.$eval('#art [data-r=nx] button', b => b.click());
      else await page.waitForFunction(() => !document.querySelector('#art [data-r=f]').textContent, { timeout: 4000 }).catch(() => {});
    }
  }
  console.log('    muestras M3:\n      ' + samples3.join('\n      '));
  await shot('m3-art');
  }
  if (toca('m3')) {

  // Situaciones
  await tab('sit');
  for (let k = 0; k < 6; k++) {
    const q = await txt('#sit [data-r=p]');
    const it = M3.situaciones.find(x => q.startsWith(x.pregunta.replace(/<[^>]+>/g, '')));
    await page.$$eval('#sit .opt', (b, v) => b.find(x => x.dataset.v === v).click(), it.correcta);
    ok((await txt('#sit [data-r=f]')).startsWith('✓'), 'situación M3: ' + it.correcta);
    await new Promise(r => setTimeout(r, 1700));
  }
  await shot('m3-sit');

  await tab('speak'); ok((await page.$$('#speak .dial .ln')).length === 28, 'speaking M3: 28 líneas de diálogo'); await shot('m3-speak');
  // W-Fragen: elegir la palabra W; al acertar sale «se piensa: …»
  await tab('wfrag');
  for (let k = 0; k < 6; k++) {
    const p = await page.$eval('#wfrag .prompt', e => e.innerHTML);
    const it = M3.wfragen.find(x => x.pregunta === p);
    ok(!!it, 'wfragen pregunta reconocida: ' + p.slice(0, 40));
    const bs = await page.$$('#wfrag .opt');
    let hit = null; for (const b of bs) if ((await b.evaluate(e => e.dataset.v)) === it.correcta) hit = b;
    await hit.click(); await new Promise(r => setTimeout(r, 60));
    ok((await page.$eval('#wfrag .fb', e => e.className)).includes('ok') && !!(await page.$('#wfrag .fb .lit')), 'wfragen ' + it.correcta + ' + se piensa');
    await page.keyboard.press('Enter'); await new Promise(r => setTimeout(r, 60));
  }
  await shot('m3-wfragen');
  // Constructor: la línea «se piensa» aparece bajo el español cuando el ítem la tiene
  await tab('frases');
  let vistos = 0;
  for (let k = 0; k < 25 && !vistos; k++) {
    const es = await page.$eval('#frases .promptsub', e => e.textContent);
    const it = M3.frases.find(x => x.es === es);
    const lit = await page.$('#frases .lit');
    ok(!!lit === !!(it && it.lit), 'lit en constructor coincide con el dato: ' + es);
    if (lit) { vistos++; await shot('m3-frases-lit'); }
    else { await page.click('#frases .pool .w'); await page.click('#frases [data-r=btn]'); await page.click('#frases [data-r=btn]'); }
  }
  ok(vistos > 0, 'constructor M3 muestra «se piensa»');
  await tab('gram'); ok((await page.$$('#gram .card')).length === 7, 'chuleta M3: 7 tarjetas'); await shot('m3-chuleta');
  await tab('progreso');
  const stored3 = await page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('aleman.progreso.v1')).items).filter(x => x.startsWith('m3.')));
  ok(['m3.verb.', 'm3.frase.', 'm3.wann.', 'm3.uhr.', 'm3.sit.', 'm3.voc.'].every(p => stored3.some(x => x.startsWith(p))), 'M3 progreso guarda ids m3.*: ' + stored3.length);
  await shot('m3-progreso');
  }

  }
  if (toca('hoy')) {
  await require('./e2e-hoy.js')({ page, ok, txt, shot, url });
  await require('./e2e-visual.js')({ page, ok, txt, shot, url });

  }
  if (toca('en')) {
  // recarga sin #: pantalla de inicio (selector de idioma) y luego inglés
  await page.evaluate(() => localStorage.removeItem('soltura.modulo.en.v2'));
  await page.goto(url); await new Promise(r => setTimeout(r, 100));
  await require('./e2e-ingles.js')({ page, ok, txt, shot, url });
  }

  // localStorage bloqueado → sigue funcionando
  const p2 = await browser.newPage();
  const errs2 = [];
  p2.on('pageerror', e => errs2.push(e.message));
  await p2.evaluateOnNewDocument(() => { Object.defineProperty(window, 'localStorage', { get() { throw new Error('SecurityError'); } }); });
  await p2.goto(url + '#modul-01/conj');
  await p2.click('#conj [data-r=inp]'); await p2.keyboard.type('x'); await p2.keyboard.press('Enter');
  ok(errs2.length === 0 && (await p2.$eval('#conj [data-r=f]', e => e.textContent)).length > 0, 'sin localStorage: funciona igual en memoria ' + errs2.join(';'));
  await p2.evaluate(() => document.querySelector('nav button[data-t=progreso]').click());
  ok(/no deja guardar/.test(await p2.$eval('#progreso', e => e.textContent)), 'avisa que no puede guardar');

  ok(errors.length === 0, 'sin errores JS: ' + errors.join(' | '));
  console.log(fails ? `\n${fails} FALLOS` : '\nTODO OK');
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
