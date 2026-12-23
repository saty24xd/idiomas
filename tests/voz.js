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
  ok(await p.$eval('#acento button.on', b => b.dataset.a) === 'us' && await p.$$eval('#acento button', b => b.map(x => x.dataset.a).join()) === 'us,au', 'selector de acento: US primero y activo por defecto');
  await p.evaluate(() => document.querySelector('nav button[data-t=progreso]').click());
  const optsUS = await p.$$eval('#progreso [data-r=voz] option', o => o.map(x => x.textContent).join(' | '));
  console.log('selector de voz EN:', optsUS);
  ok(/Evan/.test(optsUS) && /Samantha/.test(optsUS) && !/Karen|Grandpa|Bad News/.test(optsUS), 'US: solo voces americanas, sin las de broma');
  ok(/American/.test(await p.$eval('#progreso [data-r=voztit]', e => e.textContent)), 'título de la voz dice American');
  // Listen (mazo extra Aussie) con US activo: suena americana
  await p.goto(url + '#en-02-aussie/cards'); await p.reload(); await new Promise(r => setTimeout(r, 600));
  await p.evaluate(() => document.querySelector('nav button[data-t=listen]').click());
  await p.evaluate(() => document.querySelector('#listen .bigsay').click());
  let d2 = await p.evaluate(() => window.__dichos.slice(-1)[0]);
  ok(d2.lang === 'en-US' && d2.voz === 'Evan (Enhanced)', 'Listen con US: ' + JSON.stringify(d2));
  // Cambiar a AU
  await p.click('#acento button[data-a=au]');
  d2 = await p.evaluate(() => window.__dichos.slice(-1)[0]);
  ok(d2.lang === 'en-AU' && d2.voz === 'Karen (Enhanced)', 'cambiar a AU dice la prueba con Karen: ' + JSON.stringify(d2));
  await p.evaluate(() => document.querySelector('nav button[data-t=progreso]').click());
  const optsAU = await p.$$eval('#progreso [data-r=voz] option', o => o.map(x => x.textContent).join(' | '));
  ok(!/Grandpa|Bad News|Samantha|Evan/.test(optsAU) && /Karen/.test(optsAU), 'AU: solo voces australianas → ' + optsAU);
  // AU ↔ US: cada palabra con su acento aunque el activo sea AU
  await p.goto(url + '#en-03-us-au/match'); await p.reload(); await new Promise(r => setTimeout(r, 600));
  ok(await p.$eval('#acento button.on', b => b.dataset.a) === 'au', 'el acento elegido se recuerda');
  await p.evaluate(() => document.querySelector('#match .chip[data-k="0"]').click());
  await p.evaluate(() => document.querySelector('#match [data-r=p] .say').click());
  d2 = await p.evaluate(() => window.__dichos.slice(-1)[0]);
  ok(d2.lang === 'en-US' && d2.voz === 'Evan (Enhanced)', 'palabra 🇺🇸 suena americana con AU activo: ' + JSON.stringify(d2));
  await p.evaluate(() => document.querySelector('#match .chip[data-k="1"]').click());
  await p.evaluate(() => document.querySelector('#match [data-r=p] .say').click());
  d2 = await p.evaluate(() => window.__dichos.slice(-1)[0]);
  ok(d2.lang === 'en-AU' && d2.voz === 'Karen (Enhanced)', 'palabra 🇦🇺 suena australiana: ' + JSON.stringify(d2));
  await p.click('#acento button[data-a=us]');
  d2 = await p.evaluate(() => window.__dichos.slice(-1)[0]);
  ok(d2.lang === 'en-US' && d2.voz === 'Evan (Enhanced)', 'volver a US: ' + JSON.stringify(d2));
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
  ok(vis2 && dlg[1].voz === undefined && dlg[0].voz === undefined, 'Ajustes = hombre: Tomás con la de Ajustes; Lena NO con Anna básica (robótica), sino la de Ajustes más aguda: ' + JSON.stringify(dlg));
  await p.click('#progreso [data-r=gensis] [data-g=f]');
  const dlg2 = await p.evaluate(() => { window.__dichos = []; Voz.dialogo([{ texto: 'Hallo, ich bin Lena.', voz: 'f' }, { texto: 'Ich bin Tomás.', voz: 'm' }]); return window.__dichos; });
  ok(dlg2[0].voz === undefined && dlg2[1].voz === undefined, 'Ajustes = mujer: Lena con la de Ajustes; Tomás sin voz de hombre en la lista → misma voz más grave: ' + JSON.stringify(dlg2));
  // Voz prestada (neerlandés) para la otra persona del diálogo
  await p.click('#progreso [data-r=gensis] [data-pr="1"]'); await new Promise(r => setTimeout(r, 60));
  const nl = await p.evaluate(() => { window.__dichos = []; Voz.dialogo([{ texto: 'Hallo, ich bin Lena.', voz: 'f' }, { texto: 'Ich bin Tomás.', voz: 'm' }]); return window.__dichos; });
  ok(nl[0].lang === 'de-DE' && nl[1].lang === 'nl-NL' && nl[1].voz === undefined, 'voz prestada: la otra persona (Tomás, porque Ajustes = mujer) con lang nl-NL: ' + JSON.stringify(nl));
  ok(/Neerlandés/.test(await p.$eval('#progreso [data-r=prnota]', e => e.textContent)), 'explica cómo marcar la Siri neerlandesa');
  await p.click('#progreso [data-r=gensis] [data-pr=""]'); await new Promise(r => setTimeout(r, 60));
  const nl2 = await p.evaluate(() => { window.__dichos = []; Voz.dialogo([{ texto: 'a', voz: 'f' }, { texto: 'b', voz: 'm' }]); return window.__dichos; });
  ok(nl2.every(x => x.lang === 'de-DE'), 'sin voz prestada: todo de-DE');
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
  await p4.goto(url + '#en-02-aussie/cards'); await p4.reload(); await new Promise(r => setTimeout(r, 400));
  await p4.click('#acento button[data-a=au]'); await new Promise(r => setTimeout(r, 100));
  const r4 = await p4.evaluate(() => window.__dichos.slice(-1)[0]);
  console.log((r4.voz === undefined && r4.lang === 'en-US' ? 'OK  ' : 'MAL ') + 'iPhone, acento AU: lee con la de Ajustes (lang en-US = su Siri US), no Karen: ' + JSON.stringify(r4));
  await p4.evaluate(() => document.querySelector('nav button[data-t=progreso]').click());
  const info4 = await p4.$eval('#progreso [data-r=vozinfo]', e => e.textContent);
  const gs4 = await p4.$eval('#progreso [data-r=gensis]', e => e.style.display !== 'none');
  console.log((/basic \(robotic\)/.test(info4) && gs4 ? 'OK  ' : 'MAL ') + 'Progress lo explica y pregunta hombre/mujer: ' + info4.slice(0, 80));
  const opts4 = await p4.$$eval('#progreso [data-r=voz] option', o => o.map(x => x.textContent).join(' | '));
  console.log((!/Karen/.test(opts4) ? 'OK  ' : 'MAL ') + 'iPhone: el selector no ofrece las básicas: ' + opts4);
  const nota4 = await p4.$eval('#progreso [data-r=acnota]', e => e.textContent);
  console.log((/only ONE good English voice/.test(nota4) ? 'OK  ' : 'MAL ') + 'explica que el AU suena con la voz de Ajustes US');
  await p4.click('#progreso [data-r=gensis] [data-as=au]'); await new Promise(r => setTimeout(r, 60));
  const r5 = await p4.evaluate(() => window.__dichos.slice(-1)[0]);
  console.log((r5.voz === undefined && r5.lang === 'en-AU' ? 'OK  ' : 'MAL ') + 'si la de Ajustes es AU: lang en-AU: ' + JSON.stringify(r5));
  await p4.goto(url + '#de-00-hoy/oir'); await p4.reload(); await new Promise(r => setTimeout(r, 400));
  const dlg4 = await p4.evaluate(() => { window.__dichos = []; Voz.dialogo([{ texto: 'Ich bin Lena.', voz: 'f' }, { texto: 'Ich bin Tomás.', voz: 'm' }]); return window.__dichos; });
  console.log((dlg4.every(x => x.voz === undefined) && (dlg4[0].pitch === 1.2 || dlg4[1].pitch === 0.8) ? 'OK  ' : 'MAL ') + 'diálogo en iPhone: nada de Anna básica; el otro papel = la de Ajustes con otro tono: ' + JSON.stringify(dlg4));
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
  ok(/Grabar \(29 frases\)/.test(await p5.$eval('#progreso [data-r=grabcard]', e => e.textContent)), 'tarjeta «🎙 Voces grabadas» con 29 frases');

  console.log('errores:', errs);
  await b.close();
})();
