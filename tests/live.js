// Verificación con Chrome real. Ver «Verificación» en CLAUDE.md para ejecutarlo (puppeteer-core fuera del proyecto, vía NODE_PATH).
const puppeteer = require('puppeteer-core');
const URL = 'https://saty24xd.github.io/aleman/';
(async () => {
  const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new' });
  const p = await b.newPage(); const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
  await p.goto(URL, { waitUntil: 'networkidle0' });
  console.log('título:', await p.$eval('#h1', e => e.textContent));
  console.log('pestañas:', await p.$$eval('nav button', b => b.length));
  await p.waitForFunction(() => navigator.serviceWorker && navigator.serviceWorker.controller, { timeout: 15000 }).catch(() => {});
  await p.reload({ waitUntil: 'networkidle0' });
  console.log('service worker controla la página:', await p.evaluate(() => !!(navigator.serviceWorker && navigator.serviceWorker.controller)));
  console.log('archivos en caché:', await p.evaluate(async () => { const k = await caches.keys(); const c = await caches.open(k[0]); return (await c.keys()).length + ' (' + k.join(',') + ')'; }));
  await p.setOfflineMode(true);
  await p.reload({ waitUntil: 'domcontentloaded' });
  console.log('SIN INTERNET → título:', await p.$eval('#h1', e => e.textContent), '· módulos:', await p.$$eval('#mods button', b => b.map(x => x.textContent).join(', ')));
  await p.evaluate(() => [...document.querySelectorAll('#mods button')][0].click());
  console.log('SIN INTERNET → Modul 1:', await p.$eval('#h1', e => e.textContent));
  console.log('manifest:', await p.evaluate(async () => { try { return (await (await fetch('manifest.webmanifest')).json()).name; } catch (e) { return 'err ' + e; } }));
  console.log('errores:', errs.length ? errs : 'ninguno');
  await b.close();
})();
