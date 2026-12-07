// Verificación con Chrome real. Ver «Verificación» en CLAUDE.md para ejecutarlo (puppeteer-core fuera del proyecto, vía NODE_PATH).
// Web publicada + modo offline (service worker).
const puppeteer = require('puppeteer-core');
const URL = process.argv[2] || 'https://saty24xd.github.io/idiomas/';
(async () => {
  const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new' });
  const p = await b.newPage(); const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
  await p.goto(URL, { waitUntil: 'networkidle0' });
  console.log('inicio:', await p.$eval('#inicio h1', e => e.textContent), '· idiomas:', await p.$$eval('#inicio .idioma b', b => b.map(x => x.textContent).join(', ')));
  await p.waitForFunction(() => navigator.serviceWorker && navigator.serviceWorker.controller, { timeout: 15000 }).catch(() => {});
  await p.reload({ waitUntil: 'networkidle0' });
  console.log('service worker controla la página:', await p.evaluate(() => !!(navigator.serviceWorker && navigator.serviceWorker.controller)));
  console.log('archivos en caché:', await p.evaluate(async () => { const k = await caches.keys(); const c = await caches.open(k[0]); return (await c.keys()).length + ' (' + k.join(',') + ')'; }));
  await p.setOfflineMode(true);
  await p.reload({ waitUntil: 'domcontentloaded' });
  console.log('SIN INTERNET → inicio:', await p.$$eval('#inicio .idioma b', b => b.map(x => x.textContent).join(', ')));
  await p.click('#inicio .idioma[data-i=de]'); await new Promise(r => setTimeout(r, 100));
  console.log('SIN INTERNET → alemán:', await p.$eval('#h1', e => e.textContent), '· módulos:', await p.$$eval('#mods button', b => b.map(x => x.textContent).join(', ')));
  await p.click('#cambiar'); await p.click('#inicio .idioma[data-i=en]'); await new Promise(r => setTimeout(r, 100));
  console.log('SIN INTERNET → inglés:', await p.$eval('#h1', e => e.textContent), '· mazos:', await p.$$eval('#mods button', b => b.map(x => x.textContent).join(', ')));
  console.log('manifest:', await p.evaluate(async () => { try { return (await (await fetch('manifest.webmanifest')).json()).name; } catch (e) { return 'err ' + e; } }));
  console.log('errores:', errs.length ? errs : 'ninguno');
  await b.close();
})();
