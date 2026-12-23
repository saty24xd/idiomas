/* Grabaciones de voz (las genera tests/cortar-grabacion.js a partir del video de la grabación de pantalla).
   GRABADAS[idioma][texto exacto] = ruta del mp3. Lo usan audio.js (si un texto tiene grabación, suena
   ella en vez de la voz en vivo) y sw.js (las guarda para offline). No editar a mano. */
var GRABADAS = { de: {} };
