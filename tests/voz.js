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
    setTimeout(() => { voces = [{ lang: 'es-ES', name: 'Monica', localService: true }, { lang: 'de-DE', name: 'Anna', localService: true }, { lang: 'en-US', name: 'Samantha (Premium)', localService: true }, { lang: 'en-GB', name: 'Daniel', localService: true }, { lang: 'en-AU', name: 'Karen (Enhanced)', localService: true }, { lang: 'en-US', name: 'Grandpa', localService: true }]; ss._fn && ss._fn(); }, 300); // carga diferida, como iOS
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
  // Inglés: voz australiana aunque haya una americana Premium; idioma en-AU; velocidad nativa
  await p.goto(url + '#en-02-aussie/cards'); await p.reload(); await new Promise(r => setTimeout(r, 600));
  await p.click('#cards .fc .say');
  const en = await p.evaluate(() => window.__dichos.slice(-1)[0]);
  console.log('inglés → dijo:', JSON.stringify(en), en.voz === 'Karen (Enhanced)' && en.lang === 'en-AU' && en.rate === 1 ? 'OK' : 'MAL');
  await p.evaluate(() => document.querySelector('nav button[data-t=listen]').click());
  const oir = await p.evaluate(() => window.__dichos.slice(-1)[0]);
  console.log('Listen habla sola al entrar:', JSON.stringify(oir));
  await p.evaluate(() => document.querySelector('nav button[data-t=progreso]').click());
  console.log('selector de voz EN:', await p.$$eval('#progreso [data-r=voz] option', o => o.map(x => x.textContent).join(' | ')));
  // y el alemán sigue con su voz
  await p.goto(url + '#modul-01/voc'); await p.reload(); await new Promise(r => setTimeout(r, 600));
  await p.click('#voc .fc'); await p.click('#voc .fc .say');
  const de = await p.evaluate(() => window.__dichos.slice(-1)[0]);
  console.log('alemán → dijo:', JSON.stringify(de), de.voz === 'Anna' && de.lang === 'de-DE' ? 'OK' : 'MAL');
  console.log('errores:', errs);
  await b.close();
})();
