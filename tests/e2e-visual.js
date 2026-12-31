// Chuleta visual (🎨) y juego de los mundos (🧊) en las 4 unidades. Lo llama e2e.js.
const sleep = ms => new Promise(r => setTimeout(r, ms));
module.exports = async ({ page, ok, txt, shot, url }) => {
  console.log('CHULETA VISUAL');
  // El dibujo es la gracia: ninguna palabra sin él, y los ico existen
  const d = await page.evaluate(() => {
    const out = [];
    Motor.modulosDe('de').forEach(k => { const m = MODULOS[k]; if (m.hub) return;
      Object.values(m.vocabulario).flat().forEach(c => { if (!Motor.util.dibujo(c)) out.push(c.id); if (c.ico && !ICONOS[c.ico]) out.push('ico ' + c.ico); });
      if ((m.escenas || []).length < 4) out.push('escenas ' + k);
      (m.escenas || []).forEach(s => s.lineas.forEach(l => { if (l.length !== 3 || !l[1] || !l[2]) out.push('línea ' + k + ' ' + s.lugar); })); });
    return out;
  });
  ok(!d.length, 'todo el vocabulario tiene dibujo y las escenas están completas ' + d.slice(0, 6).join(', '));
  for (const m of ['modul-01', 'modul-02', 'modul-03', 'modul-04']) {
    await page.goto(url + '#' + m); await page.reload(); await sleep(150);
    ok(await page.$eval('#ver', e => e.classList.contains('on')), m + ' abre en la chuleta');
    const n = await page.evaluate(() => { const m = MODULOS[location.hash.slice(1).split('/')[0]]; return Object.values(m.vocabulario)[0].length; });
    ok((await page.$$('#ver .tile')).length === n, m + ': ' + n + ' fichas del primer tema');
    for (const v of ['art', 'gram', 'sit']) {
      await page.evaluate(v => document.querySelector('#ver [data-v=' + v + ']').click(), v); await sleep(60);
      const r = await page.evaluate(() => { document.querySelectorAll('#ver details').forEach(x => { x.open = true; }); return { w: document.documentElement.scrollWidth, n: document.querySelector('#ver').innerText.length, mal: /undefined|NaN|\[object/.test(document.querySelector('#ver').innerText) }; });
      ok(r.w <= 390 && r.n > 200 && !r.mal, m + ' · ' + v + ': con contenido y sin salirse del ancho ' + JSON.stringify(r));
      await shot('ver-' + m + '-' + v);
    }
    await page.evaluate(() => document.querySelector('nav [data-t=gram]').click()); await sleep(60);
    ok((await page.evaluate(() => document.documentElement.scrollWidth)) <= 390, m + ' · tablas: sin salirse del ancho');
  }
  // Pistas: la cuenta sale de los datos (aciertos + excepciones = total)
  await page.goto(url + '#modul-03/ver'); await page.reload(); await sleep(150);
  await page.evaluate(() => document.querySelector('#ver [data-v=art]').click());
  const pis = await page.$$eval('#ver .pista', ps => ps.filter(p => p.querySelector('.pn')).map(p => ({ t: p.querySelector('.pn').textContent, n: p.querySelectorAll('.mini-w').length, g: [...p.querySelectorAll('.minis')][0].querySelectorAll('.mini-w').length })));
  ok(pis.length >= 4 && pis.every(p => p.t === p.g + ' de ' + p.n), 'pistas: cuentas exactas ' + JSON.stringify(pis.map(p => p.t)));
  // Tapar el artículo y destapar
  await page.evaluate(() => { document.querySelector('#ver [data-v=pal]').click(); });
  await page.evaluate(() => document.querySelector('#ver [data-m=art]').click());
  const tap = (await page.$$('#ver .tile.tapada')).length;
  await page.evaluate(() => document.querySelector('#ver .tile.tapada').click());
  ok(tap > 0 && (await page.$$('#ver .tile.tapada')).length === tap - 1, 'tapar artículo: tocar destapa una');
  await page.evaluate(() => { document.querySelector('#ver [data-m=""]').click(); document.querySelectorAll('#ver .tile')[1].click(); });
  ok((await page.$$('#ver .ficha-w')).length === 1, 'tocar una palabra abre su ficha');
  // Máquina der → den, con oráculo propio
  await page.evaluate(() => document.querySelector('#ver [data-v=gram]').click());
  const akk = await page.evaluate(() => {
    const A = { def: { der: 'den', die: 'die', das: 'das' }, indef: { der: 'einen', die: 'eine', das: 'ein' }, neg: { der: 'keinen', die: 'keine', das: 'kein' } }, mal = []; let n = 0;
    for (const t of Object.keys(A)) for (let i = 0; i < 6; i++) {
      document.querySelector('#ver [data-t=' + t + ']').click(); document.querySelector('#ver [data-n="' + i + '"]').click();
      const g = document.querySelector('#ver .mini-w.on').className.match(/g-(\w+)/)[1], a = document.querySelectorAll('#ver .frase-a')[1].querySelector('b').textContent;
      n++; if (a !== A[t][g]) mal.push(t + ' ' + g + ' ' + a);
    }
    return { n, mal };
  });
  ok(akk.n === 18 && !akk.mal.length, 'máquina der → den: 18 combinaciones ' + akk.mal.join());
  const verb = await page.evaluate(() => { const m = MODULOS['modul-03'], mal = []; Object.keys(m.verbos).forEach(v => { document.querySelector('#ver [data-v="' + v + '"].chip').click(); for (let i = 0; i < 6; i++) { document.querySelector('#ver .caras [data-p="' + i + '"]').click(); const t = document.querySelector('#ver .pantalla .say').dataset.say; if (t !== m.pronombres[i].split('/')[0] + ' ' + m.verbos[v].formas[i]) mal.push(t); const x = [...document.querySelector('#ver .pantalla').childNodes].filter(n => n.nodeType === 3 || n.tagName === 'B').map(n => n.textContent).join('').replace(/[⚡\s]/g, ''); if (x !== m.verbos[v].formas[i].replace(/\s/g, '')) mal.push('pantalla ' + x); } }); return mal; });
  ok(!verb.length, 'máquina de verbos: todas las formas de la unidad 3 ' + verb.join());
  // Escenas: tapar lo mío
  await page.evaluate(() => document.querySelector('#ver [data-v=sit]').click());
  await page.evaluate(() => document.querySelector('#ver [data-r=tap]').click());
  ok((await page.$$('#ver .oculto-g')).length === (await page.$$('#ver .fila-g.yo')).length, 'escena: tapa solo mis frases');

  // ---------- el juego ----------
  await page.evaluate(() => document.querySelector('nav [data-t=juego]').click()); await sleep(80);
  const jugar = bien => page.evaluate(bien => {
    const w = document.querySelector('#juego .cw').textContent.replace(/\u00a0\?\u00a0/, '').trim(), e = document.querySelector('#juego .ce').textContent;
    const c = Object.keys(MODULOS).filter(k => /^modul/.test(k)).map(k => Object.values(MODULOS[k].vocabulario).flat()).flat().find(x => x.de.replace(/^(der|die|das) /, '') === w && x.es === e);
    const v = bien ? c.genero : ['der', 'die', 'das'].find(x => x !== c.genero);
    document.querySelector('#juego [data-v=' + v + ']').click();
    const it = Progreso.item(c.id + '.gen');
    return { w, g: c.genero, a: it.a, f: it.f, fb: document.querySelector('#juego [data-r=f]').textContent, cls: document.querySelector('#juego .carta').className };
  }, bien);
  let j = await jugar(true);
  ok(j.a === 1 && j.cls.includes('g-' + j.g) && j.cls.includes('bien'), 'juego: acierto pinta el mundo y registra: ' + j.w);
  await sleep(1900); j = await jugar(false);
  ok(j.f >= 1 && /Imagínalo/.test(j.fb) && await page.$eval('#juego [data-r=nx]', e => e.style.display !== 'none'), 'juego: fallo → pista e imagen, y espera: ' + j.fb.slice(0, 110));
  await shot('juego-fallo');
  await page.evaluate(() => document.querySelector('#juego [data-m=reto]').click());
  await page.evaluate(() => document.querySelector('#juego [data-r=ya]').click());
  await jugar(true); await sleep(600);
  ok(/⏱ \d+/.test(await txt('#juego [data-r=tm]')) && /\?/.test(await txt('#juego .cw')), 'reto de 60 s: corre el reloj y pasa rápido a la siguiente');
  await page.evaluate(() => { const r = Date.now; Date.now = () => r() + 61000; }); await sleep(400);
  ok(/1 bien/.test(await txt('#juego')) && (await page.evaluate(() => Progreso.meta('retoMundos'))) === 1, 'reto: termina solo y guarda el récord');
  ok((await page.evaluate(() => Motor.Indice.pendientes('de').filter(x => /\.gen$/.test(x)).length)) === 0, 'el juego no mete ítems raros en el repaso de Hoy');
};
