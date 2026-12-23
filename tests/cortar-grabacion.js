// Corta el video de la grabación de pantalla («🎙 Voces grabadas») en un mp3 por frase y escribe
// data/de/grabaciones.js. Herramienta de Claude en la PC (necesita ffmpeg); la app no la usa.
//   node tests/cortar-grabacion.js "<video.mp4|mov>" [--probar]
// --probar: solo dice cuántos cortes encuentra, sin escribir nada.
// Por defecto espera SOLO las frases que aún no tienen grabación (lo mismo que graba el botón de la app);
// --todas: espera todas (si en la app tocó «Volver a grabar todas»). Las grabaciones viejas se conservan.
// El orden de las frases es el de frasesGrabar() en engine.js: no cambiar uno sin el otro.
const fs = require('fs'), path = require('path'), vm = require('vm'), { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
const video = process.argv[2], soloProbar = process.argv.includes('--probar'), todas = process.argv.includes('--todas');
if (!video || !fs.existsSync(video)) { console.error('Falta el video: node tests/cortar-grabacion.js <video>'); process.exit(1); }

// 1) Las frases, en el mismo orden que la app
const ctx = { MODULOS: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'data/de/00-hoy.js'), 'utf8'), ctx);
const hub = ctx.MODULOS['de-00-hoy'], P = hub.personajes, frases = [], visto = {};
hub.historias.forEach(h => h.lineas.forEach((l, i) => {
  if ((P[l.p] || {}).voz !== 'f' || visto[l.de]) return;
  visto[l.de] = 1; frases.push({ id: h.id + '.l' + (i + 1), texto: l.de });
}));
const RUTA_MAPA = path.join(ROOT, 'data/de/grabaciones.js'), ctx2 = {};
if (fs.existsSync(RUTA_MAPA)) { vm.createContext(ctx2); vm.runInContext(fs.readFileSync(RUTA_MAPA, 'utf8').replace('var GRABADAS', 'GRABADAS'), ctx2); }
const mapa = (ctx2.GRABADAS && ctx2.GRABADAS.de) || {};
if (!todas) { const pend = frases.filter(f => !mapa[f.texto]); frases.length = 0; pend.forEach(f => frases.push(f)); }
console.log('frases esperadas:', frases.length, todas ? '(todas)' : '(las que faltaban)');
if (!frases.length) { console.log('No falta ninguna.'); process.exit(0); }

// 2) Audio del video → wav mono
const tmp = path.join(require('os').tmpdir(), 'soltura-grab.wav');
execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', video, '-vn', '-ac', '1', '-ar', '44100', tmp]);
const dur = parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', tmp]).toString());

// 3) Silencios → tramos con voz. Prueba umbrales hasta que salga el número exacto de frases.
function cortes(ruido, minSil) {
  const log = require('child_process').spawnSync('ffmpeg', ['-v', 'info', '-i', tmp, '-af', `silencedetect=noise=${ruido}dB:d=${minSil}`, '-f', 'null', '-'], { encoding: 'utf8' }).stderr || '';
  const sil = []; let ini = null;
  log.split('\n').forEach(l => {
    let m = l.match(/silence_start: ([\d.]+)/); if (m) ini = parseFloat(m[1]);
    m = l.match(/silence_end: ([\d.]+)/); if (m) { sil.push([ini == null ? 0 : ini, parseFloat(m[1])]); ini = null; }
  });
  if (ini != null) sil.push([ini, dur]);
  const voz = []; let t = 0;
  sil.forEach(([a, b]) => { if (a - t > 0.25) voz.push([t, a]); t = b; });
  if (dur - t > 0.25) voz.push([t, dur]);
  return voz;
}
let elegido = null;
for (const minSil of [0.9, 1.1, 0.75, 1.3, 0.6]) {
  for (const ruido of [-40, -45, -35, -50, -30]) {
    const v = cortes(ruido, minSil);
    if (v.length === frases.length) { elegido = { v, ruido, minSil }; break; }
  }
  if (elegido) break;
}
if (!elegido) {
  const v = cortes(-40, 0.9);
  console.error(`No cuadra: encontré ${v.length} tramos con voz y esperaba ${frases.length}.`);
  v.forEach((x, i) => console.error(`  ${i + 1}: ${x[0].toFixed(2)}–${x[1].toFixed(2)} s (${(x[1] - x[0]).toFixed(2)} s)`));
  process.exit(2);
}
console.log(`cuadra: ${elegido.v.length} cortes (ruido ${elegido.ruido} dB, silencio ≥ ${elegido.minSil} s)`);
elegido.v.forEach((x, i) => console.log(`  ${frases[i].id}  ${(x[1] - x[0]).toFixed(2)} s  ${frases[i].texto}`));
if (soloProbar) process.exit(0);

// 4) Un mp3 por frase (con un poco de margen, volumen igualado) + grabaciones.js
const dir = path.join(ROOT, 'assets/audio/de'); fs.mkdirSync(dir, { recursive: true });
elegido.v.forEach(([a, b], i) => {
  const f = frases[i], rel = `assets/audio/de/${f.id}.mp3`;
  const desde = Math.max(0, a - 0.12), hasta = Math.min(dur, b + 0.2);
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', tmp, '-ss', desde.toFixed(3), '-to', hasta.toFixed(3),
    '-af', 'loudnorm=I=-18:TP=-1.5:LRA=11', '-ac', '1', '-ar', '44100', '-c:a', 'libmp3lame', '-b:a', '64k', path.join(ROOT, rel)]);
  mapa[f.texto] = rel;
});
fs.writeFileSync(RUTA_MAPA,
  '/* Grabaciones de voz (las genera tests/cortar-grabacion.js a partir del video de la grabación de pantalla).\n' +
  '   GRABADAS[idioma][texto exacto] = ruta del mp3. Lo usan audio.js (si un texto tiene grabación, suena\n' +
  '   ella en vez de la voz en vivo) y sw.js (las guarda para offline). No editar a mano. */\n' +
  'var GRABADAS = { de: ' + JSON.stringify(mapa, null, 2) + ' };\n');
console.log('escrito: data/de/grabaciones.js + ' + Object.keys(mapa).length + ' mp3 en assets/audio/de/');
