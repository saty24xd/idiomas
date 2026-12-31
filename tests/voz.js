// Verificación con Chrome real. Ver «Verificación» en CLAUDE.md para ejecutarlo (puppeteer-core fuera del proyecto, vía NODE_PATH).
const puppeteer = require('puppeteer-core');
const url = 'file:///' + process.argv[2].split('\\').join('/') + '/index.html';
(async () => {
  const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new' });
  const p = await b.newPage(); const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.evaluateOnNewDocument(() => {
    window.__dichos = [];
    let voces = [];
    const ss = { getVoices: () => voces, cancel() {}, speak(u) { window.__dichos.push({ t: u.text, lang: u.lang, rate: u.rate, voz: u.voice && u.voice.name }); }, addEventListener(ev, fn) { this._fn = fn; } };
    Object.defineProperty(window, 'speechSynthesis', { value: ss });
    window.SpeechSynthesisUtterance = function (t) { this.text = t; };
    setTimeout(() => { voces = [{ lang: 'es-ES', name: 'Monica', localService: true }, { lang: 'de-DE', name: 'Anna', localService: true }, { lang: 'en-US', name: 'Samantha (Premium)', localService: true }, { lang: 'en-GB', name: 'Daniel', localService: true }, { lang: 'en-AU', name: 'Karen (Enhanced)', localService: true }, { lang: 'en-US', name: 'Grandpa', localService: true }, { lang: 'en-US', name: 'Evan (Enhanced)', localService: true }, { lang: 'en-AU', name: 'Bad News', localService: true }]; ss._fn && ss._fn(); }, 300); // carga diferida, como iOS
  });
  await p.goto(url + '#modul-02/voc');
  const antes = await p.evaluate(() => document.documentElement.classList.contains('voz'));
  await new Promise(r => setTimeout(r, 500));
  const despues = await p.evaluate(() => document.documentElement.classList.contains('voz'));
  console.log('clase voz antes/después de cargar voces:', antes, despues);
  await p.click('#voc .fc'); // voltear
  const vis = await p.$eval('#voc .fc .say', e => getComputedStyle(e).display);
  console.log('botón 🔊 visible:', vis);
  const info = await p.$eval('#voc [data-r=info]', e => e.textContent);
  await p.click('#voc .fc .say');
  const info2 = await p.$eval('#voc [data-r=info]', e => e.textContent);
  const fcA = await p.$('#voc .fc .a');
  console.log('tocar 🔊 no voltea la tarjeta:', !!fcA, info === info2);
  await p.click('#voc .fc .say');
  console.log('dichos:', JSON.stringify(await p.evaluate(() => window.__dichos)));
  await p.evaluate(() => document.querySelector('nav button[data-t=zahl]').click());
  await p.evaluate(() => [...document.querySelectorAll('#zahl .chip')].find(x => x.textContent.includes('Escuchar')).click());
  const d = await p.evaluate(() => window.__dichos.slice(-1)[0]);
  const chipVis = await p.evaluate(() => getComputedStyle([...document.querySelectorAll('#zahl .chip')].find(x => x.textContent.includes('Escuchar'))).display);
  console.log('chip Escuchar visible:', chipVis, '· dijo al entrar:', JSON.stringify(d));
  await p.click('#zahl [data-r=inp]'); await p.keyboard.type(d.t); await p.keyboard.press('Enter');
  console.log('escuchar → escribir cifra:', await p.$eval('#zahl [data-r=f]', e => e.textContent));
  // Inglés: por defecto americano (Evan Enhanced gana a Samantha Premium por ser la favorita); velocidad nativa
  await p.goto(url + '#en-01-phrasal/cards'); await p.reload(); await new Promise(r => setTimeout(r, 600));
  await p.click('#cards .fc .say');
  const en = await p.evaluate(() => window.__dichos.slice(-1)[0]);
  console.log('inglés → dijo:', JSON.stringify(en), en.voz === 'Evan (Enhanced)' && en.lang === 'en-US' && en.rate === 1 ? 'OK' : 'MAL');
  const ok = (c, m) => console.log((c ? 'OK  ' : 'MAL ') + m);
  ok(await p.$eval('#acento', e => e.children.length === 0), 'inglés: sin selector de acento');
  await p.evaluate(() => document.querySelector('nav button[data-t=progreso]').click());
  const optsUS = await p.$$eval('#progreso [data-r=voz] option', o => o.map(x => x.textContent).join(' | '));
  console.log('selector de voz EN:', optsUS);
  ok(/Evan/.test(optsUS) && /Samantha/.test(optsUS) && !/Grandpa|Bad News/.test(optsUS), 'inglés: Evan y Samantha, sin las de broma');
  // y el alemán sigue con su voz
  await p.goto(url + '#modul-01/voc'); await p.reload(); await new Promise(r => setTimeout(r, 600));
  await p.click('#voc .fc'); await p.click('#voc .fc .say');
  const de = await p.evaluate(() => window.__dichos.slice(-1)[0]);
  console.log('alemán → dijo:', JSON.stringify(de), de.voz === 'Anna' && de.lang === 'de-DE' ? 'OK' : 'MAL');
  console.log('sin selector de acento en alemán:', await p.$eval('#acento', e => e.children.length === 0 && getComputedStyle(e).display === 'none') ? 'OK' : 'MAL');
  // Voz de Ajustes (Siri) en alemán: en los diálogos hace su papel y la otra persona usa la de la lista
  await p.goto(url + '#de-00-hoy/progreso'); await p.reload(); await new Promise(r => setTimeout(r, 600));
  await p.select('#progreso [data-r=voz]', '__sistema__'); await new Promise(r => setTimeout(r, 100));
  const vis2 = await p.$eval('#progreso [data-r=gensis]', e => e.style.display !== 'none');
  const dlg = await p.evaluate(() => { window.__dichos = []; Voz.dialogo([{ texto: 'Hallo, ich bin Lena.', voz: 'f' }, { texto: 'Ich bin Tomás.', voz: 'm' }]); return window.__dichos; });
  ok(vis2 && dlg[0].voz === 'Anna' && dlg[1].voz === undefined && dlg.every(x => x.lang === 'de-DE'), 'Ajustes = hombre: Lena con Anna y Tomás con la de Ajustes: ' + JSON.stringify(dlg));
  await p.click('#progreso [data-r=gensis] [data-g=f]');
  const dlg2 = await p.evaluate(() => { window.__dichos = []; Voz.dialogo([{ texto: 'Hallo, ich bin Lena.', voz: 'f' }, { texto: 'Ich bin Tomás.', voz: 'm' }]); return window.__dichos; });
  ok(dlg2[0].voz === undefined && dlg2[1].voz === undefined, 'Ajustes = mujer: Lena con la de Ajustes; Tomás sin voz de hombre en la lista → misma voz más grave: ' + JSON.stringify(dlg2));
  await p.click('#progreso [data-r=gensis] [data-g=m]');
  await p.select('#progreso [data-r=voz]', '');

  // iPhone: las dos versiones de Evan se llaman igual; solo el voiceURI dice cuál es la buena
  const p3 = await b.newPage();
  p3.on('pageerror', e => errs.push(e.message));
  await p3.evaluateOnNewDocument(() => {
    window.__dichos = [];
    const voces = [
      { lang: 'en-AU', name: 'Lee', voiceURI: 'com.apple.voice.enhanced.en-AU.Lee', localService: true },
      { lang: 'en-US', name: 'Evan', voiceURI: 'com.apple.voice.compact.en-US.Evan', localService: true },
      { lang: 'en-US', name: 'Evan', voiceURI: 'com.apple.voice.enhanced.en-US.Evan', localService: true },
      { lang: 'en-US', name: 'Samantha', voiceURI: 'com.apple.voice.compact.en-US.Samantha', localService: true }];
    const ss = { getVoices: () => voces, cancel() {}, speak(u) { window.__dichos.push({ t: u.text, lang: u.lang, uri: u.voice && u.voice.voiceURI }); }, addEventListener() {} };
    Object.defineProperty(window, 'speechSynthesis', { value: ss });
    window.SpeechSynthesisUtterance = function (t) { this.text = t; };
  });
  await p3.goto(url + '#en-01-phrasal/cards'); await p3.reload(); await new Promise(r => setTimeout(r, 400));
  await p3.click('#cards .fc .say');
  const ios = await p3.evaluate(() => window.__dichos.slice(-1)[0]);
  console.log((ios.uri === 'com.apple.voice.enhanced.en-US.Evan' ? 'OK  ' : 'MAL ') + 'iPhone: elige Evan ENHANCED aunque se llamen igual: ' + JSON.stringify(ios));
  await p3.evaluate(() => document.querySelector('nav button[data-t=progreso]').click());
  const opts3 = await p3.$$eval('#progreso [data-r=voz] option', o => o.map(x => x.textContent).join(' | '));
  console.log((/Evan \(Enhanced\) · en-US/.test(opts3) && /Evan · en-US/.test(opts3) ? 'OK  ' : 'MAL ') + 'iPhone: el selector distingue las dos: ' + opts3);
  // iPhone con solo voces básicas: en automático usa la de Ajustes (Siri) en vez de la robótica
  const p4 = await b.newPage();
  p4.on('pageerror', e => errs.push(e.message));
  await p4.setUserAgent('Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1');
  await p4.evaluateOnNewDocument(() => {
    window.__dichos = [];
    const voces = [
      { lang: 'de-DE', name: 'Anna', voiceURI: 'com.apple.voice.compact.de-DE.Anna', localService: true },
      { lang: 'en-AU', name: 'Karen', voiceURI: 'com.apple.voice.compact.en-AU.Karen', localService: true },
      { lang: 'en-US', name: 'Samantha', voiceURI: 'com.apple.voice.compact.en-US.Samantha', localService: true }];
    const ss = { getVoices: () => voces, cancel() {}, speak(u) { window.__dichos.push({ t: u.text, lang: u.lang, voz: u.voice && u.voice.name, pitch: u.pitch }); }, addEventListener() {} };
    Object.defineProperty(window, 'speechSynthesis', { value: ss });
    window.SpeechSynthesisUtterance = function (t) { this.text = t; };
  });
  await p4.goto(url + '#en-01-phrasal/cards'); await p4.reload(); await new Promise(r => setTimeout(r, 400));
  await p4.click('#cards .fc .say');
  const r4 = await p4.evaluate(() => window.__dichos.slice(-1)[0]);
  ok(r4.voz === undefined && r4.lang === 'en-US', 'iPhone, inglés: lee con la de Ajustes: ' + JSON.stringify(r4));
  await p4.evaluate(() => document.querySelector('nav button[data-t=progreso]').click());
  const info4 = await p4.$eval('#progreso [data-r=vozinfo]', e => e.textContent);
  const gs4 = await p4.$eval('#progreso [data-r=gensis]', e => e.style.display !== 'none');
  console.log((/basic \(robotic\)/.test(info4) && gs4 ? 'OK  ' : 'MAL ') + 'Progress lo explica y pregunta hombre/mujer: ' + info4.slice(0, 80));
  const opts4 = await p4.$$eval('#progreso [data-r=voz] option', o => o.map(x => x.textContent).join(' | '));
  console.log((!/Karen/.test(opts4) ? 'OK  ' : 'MAL ') + 'iPhone: el selector no ofrece las básicas: ' + opts4);
  await p4.goto(url + '#en-00-accent/shadow'); await p4.reload(); await new Promise(r => setTimeout(r, 400));
  const sh = await p4.evaluate(() => { window.__dichos = []; document.querySelector('#shadow [data-r=play]').click(); return window.__dichos; });
  ok(sh.length === 6 && sh.every(x => x.voz === undefined && x.lang === 'en-US' && !/[*_|]/.test(x.t)), 'shadowing: 6 frases seguidas con la misma voz y sin marcas: ' + sh[1].t);
  await p4.goto(url + '#de-00-hoy/oir'); await p4.reload(); await new Promise(r => setTimeout(r, 400));
  const dlg4 = await p4.evaluate(() => { window.__dichos = []; Voz.dialogo([{ texto: 'Ich bin Lena.', voz: 'f' }, { texto: 'Ich bin Tomás.', voz: 'm' }]); return window.__dichos; });
  ok(dlg4[0].voz === 'Anna' && dlg4[1].voz === undefined && dlg4.every(x => x.lang === 'de-DE' && !x.pitch), 'iPhone: Lena = Anna (alemana); Tomás = Siri de hombre (Ajustes): ' + JSON.stringify(dlg4));
  // Pedido del usuario: Anna SOLO para Lena. Todo lo demás (palabras, frases, mis líneas) = su Siri de Ajustes.
  await p4.goto(url + '#modul-03/ver'); await p4.reload(); await new Promise(r => setTimeout(r, 400));
  const v4 = await p4.evaluate(() => {
    const dicho = f => { window.__dichos = []; f(); return window.__dichos.slice(); }, clic = s => () => document.querySelector(s).click();
    const out = { palabra: dicho(clic('#ver .tile')) };
    document.querySelector('#ver [data-v=gram]').click(); out.verbo = dicho(clic('#ver .caras [data-p="1"]'));
    document.querySelector('#ver [data-v=sit]').click(); out.escena = dicho(clic('#ver [data-r=oir]'));
    document.querySelector('nav [data-t=voc]').click(); document.querySelector('#voc .fc').click(); out.tarjeta = dicho(clic('#voc .fc .say'));
    return { out, lineas: MODULOS['modul-03'].escenas[0].lineas.map(l => l[0]) };
  });
  ok(['palabra', 'verbo', 'tarjeta'].every(k => v4.out[k].length === 1 && v4.out[k][0].voz === undefined && v4.out[k][0].lang === 'de-DE'), 'iPhone: palabras, verbos y tarjetas con la Siri de Ajustes, no con Anna');
  ok(v4.out.escena.length === v4.lineas.length && v4.out.escena.every((x, i) => x.voz === (v4.lineas[i] ? undefined : 'Anna')), 'iPhone, escena: ella = Anna; yo = Siri de Ajustes');
  // Grabaciones: una línea grabada suena como audio; las demás, en vivo. Y el modo grabar lee con la voz de Ajustes.
  const p5 = await b.newPage();
  p5.on('pageerror', e => errs.push(e.message));
  await p5.evaluateOnNewDocument(() => {
    window.__dichos = []; window.__audios = [];
    const voces = [{ lang: 'de-DE', name: 'Anna', localService: true }];
    const ss = { getVoices: () => voces, cancel() {}, speak(u) { window.__dichos.push({ t: u.text, lang: u.lang, voz: u.voice && u.voice.name }); setTimeout(() => u.onend && u.onend(), 20); }, addEventListener() {} };
    Object.defineProperty(window, 'speechSynthesis', { value: ss });
    window.SpeechSynthesisUtterance = function (t) { this.text = t; };
    window.Audio = function () { this.play = function () { window.__audios.push({ src: this.src, vel: this.playbackRate }); const self = this; setTimeout(() => self.onended && self.onended(), 20); return Promise.resolve(); }; this.pause = function () {}; };
  });
  await p5.goto(url + '#de-00-hoy/oir'); await p5.reload(); await new Promise(r => setTimeout(r, 400));
  const g5 = await p5.evaluate(() => new Promise(res => {
    GRABADAS.de['Hallo, ich bin Lena.'] = 'assets/audio/de/prueba.mp3';
    window.__dichos = []; window.__audios = [];
    Voz.dialogo([{ texto: 'Hallo, ich bin Lena.', voz: 'f' }, { texto: 'Ich bin Tomás.', voz: 'm' }], { alFin: () => res({ d: window.__dichos, a: window.__audios.filter(x => !/^data:/.test(x.src)) }) });
  }));
  ok(g5.a.length === 1 && /prueba\.mp3$/.test(g5.a[0].src) && g5.d.length === 1 && g5.d[0].t === 'Ich bin Tomás.', 'diálogo: Lena = grabación, Tomás = en vivo: ' + JSON.stringify(g5));
  const h5 = await p5.evaluate(() => { window.__audios = []; window.__dichos = []; Voz.hablar('Hallo, ich bin Lena.'); return { a: window.__audios, d: window.__dichos }; });
  ok(h5.a.length === 1 && h5.d.length === 0, '🔊 de una frase grabada: suena la grabación');
  const gr5 = await p5.evaluate(() => new Promise(res => { window.__dichos = []; Voz.grabar(['Eins.', 'Zwei.'], { pausa: 30, alFin: () => res(window.__dichos) }); }));
  ok(gr5.length === 2 && gr5.every(x => x.voz === undefined && x.lang === 'de-DE'), 'modo grabar: lee con la voz de Ajustes, en orden: ' + JSON.stringify(gr5));
  await p5.evaluate(() => document.querySelector('nav button[data-t=progreso]').click());
  ok(!(await p5.$('#progreso [data-r=grabcard]')), 'la tarjeta de grabar voces ya no sale');

  console.log('errores:', errs);
  await b.close();
})();
