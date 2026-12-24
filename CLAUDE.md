# Soltura — app de repaso de idiomas (alemán + inglés americano)

Contexto para Claude Code. Léelo entero antes de tocar nada.

## Qué es esto

**Soltura** (antes «Repaso Alemán»): una sola app con **selector de idioma** al
abrirla. Estática, sin build, sin dependencias, offline. Hoy:

- **Alemán** (interfaz en español) — Momente A1 (Hueber). Un módulo del libro = un archivo
  de datos: **Modul 1 (L1–3)**, **2 (L4–6)**, **3 (L7–9)**, **4 (L10–12)**. Encima, el centro
  **☀️ Hoy** (`data/de/00-hoy.js` + `practica.js`): sesión diaria mezclada con repetición
  espaciada, gramática por patrones, escucha y producción. Ver «Reenfoque: dominar» abajo.
- **English** (interfaz y explicaciones **todo en inglés**, decisión del usuario) —
  perfeccionamiento C2 en **inglés americano** (desde 2026-12-22; antes australiano):
  Phrasal verbs, Natural English, Speaking + dos mazos **extra** para entender a los
  australianos (Aussie, AU ↔ US). Ver «Inglés» abajo.
  Se escucha en **🇺🇸 American** por defecto, o 🇦🇺 Aussie (selector en la cabecera, ver «Acentos»).
- **A futuro (solo anotado, no construir hasta que lo pida):** portugués e indonesio.

Lo de abajo sobre exámenes, libro y fotos es del **alemán**.

El usuario es hispanohablante (inglés C2: se pueden usar cognados EN como
puente) y estudia alemán desde cero. Aprobó el A1.1 (dic. 2026) pero sentía que la app
servía para aprobar, no para dominar: el A1.2 empieza el **2027-01-11**. La app tiene
que ir al grano. Divertida, pero no superficial.

## Reenfoque: dominar, no aprobar (2026-12-22)

Lo más flojo según él: **gramática** y **escucha**; y no se atreve a hablar sin apuntes. Por eso:

- **☀️ Hoy** es la puerta del alemán (la tarjeta del inicio abre ahí). Cada día: el patrón
  de gramática más flojo (4) + lo que toca repasar (hasta 12) + algo nuevo si falta (≤ 8,
  rotando módulos) + 3 dictados + 1 «di en voz alta». Racha en `Progreso.meta('racha')`.
  **Es UN diario al día** (2026-12-23; él no entendía qué era «Hoy» ni si había cumplido): pendiente →
  a medias (sigue donde iba, `meta('diario').est`) → «✅ Diario hecho» hasta mañana. La portada dice en
  español qué toca y por qué; al terminar, qué falló y cuándo vuelve. Más rondas = «Práctica extra»
  (se guarda como sesión, no toca diario ni 🔥). 🔥 = días seguidos, máx. 1 por día.
- **🔍 Chequeo** (3 preguntas por patrón): el diagnóstico; su resultado ordena los patrones.
  Una vez hecho se muestra como «Tu diagnóstico» con lo más flojo; repetirlo es un enlace pequeño.
- **Gramática por patrones** (`muster` en 00-hoy.js): 13 patrones (V2, Satzklammer, Akk,
  trennbar, Perfekt…). Cada uno: regla, diagrama de posiciones (`.sk`), ejemplos con `lit`,
  trampa y sus ítems: propios (`mu.<pat>.*`) + los que ya existen en los módulos (`desde`).
  Escalera elige → orden → escribe → di.
- **Escuchar**: mini-historias a dos voces (`historias`, ids `hg.*`) con velocidad
  🐢/normal/🐇, preguntas, y **dictado** de cualquier frase de cualquier módulo.
- **Hablar**: situación en alemán → lo dices → 🎙 te grabas y te escuchas → modelo.
- **Toda la gramática nueva del A1.2** entra así: datos en `modul-0N.js` + su patrón en
  `00-hoy.js` (nuevo o ampliando uno con `desde`). Si no, no aparece en Hoy.

## Cómo se usa

- **Laptop:** doble clic en `index.html`. Nada más. Sin servidor, sin npm,
  sin compilación. **No negociable** — si hace falta `npm install` para
  estudiar, el proyecto ha fracasado.
- **iPhone (formato principal):** app instalada desde GitHub Pages como PWA
  (ver abajo). Funciona sin internet una vez abierta.

## Publicación e iPhone — LEE ESTO si el usuario pregunta por el móvil

| | |
|---|---|
| **URL de la app** | https://saty24xd.github.io/idiomas/ (antes `/aleman/`, ya no existe) |
| **Repo** | https://github.com/saty24xd/idiomas (público, rama `main`, Pages desde `/`; renombrado desde `aleman` el 2026-12-06) |
| **Cuenta** | GitHub `saty24xd`; `gh` CLI ya autenticado en esta PC |
| **Carpeta local** | `Desktop\IDIOMAS\SOLTURA` (si aún se llama `ALEMAN`: cerrar VS Code y ejecutar `Desktop\IDIOMAS\RENOMBRAR-A-SOLTURA.bat`) |

El repo es **público** (decisión del usuario, 2026-12-06): no pongas su
**apellido** ni datos sensibles en el contenido. `fuentes/` (capturas del
libro) está en `.gitignore` y nunca se sube.

### Instalarla en el iPhone (instrucciones para darle al usuario)

1. Abrir **Safari** (tiene que ser Safari; Chrome en iOS no instala PWAs igual)
   y entrar a https://saty24xd.github.io/idiomas/
2. Botón **Compartir** (cuadrado con flecha ↑) → **«Añadir a pantalla de inicio»** → Añadir.
3. Abrir el icono «Soltura» una vez **con internet**: ahí se guarda todo para offline.
   Desde entonces funciona en modo avión.

Si aún tiene el icono viejo «Alemán» (de `/aleman/`): sigue funcionando desde su
caché. Para no perder el progreso: en el viejo, 📈 Progreso → Exportar (copia) →
en Soltura, 📈 Progreso → Importar. Luego ya puede borrar el viejo.

### Publicar cambios (y que lleguen al iPhone)

1. Cambiar archivos. Si cambia cualquier archivo servido, **subir `VERSION` en `sw.js`**
   (`'v1'` → `'v2'`…). Si se añade un archivo (p. ej. un módulo), añadirlo a `ARCHIVOS` en `sw.js`.
2. Verificar (abajo) → `git add -A && git commit -m "…" && git push`.
3. GitHub Pages tarda ~1 min. Se puede comprobar con
   `gh api repos/saty24xd/idiomas/pages/builds/latest --jq .status` (→ `built`).
4. En el iPhone: abrir la app con internet, **cerrarla del todo** (deslizar hacia
   arriba en el multitarea) y volver a abrirla. El service worker sirve primero la
   versión en caché y baja la nueva en segundo plano: el cambio se ve a la 2.ª apertura.

### Problemas típicos en el iPhone

- **No veo los botones 🔊:** el iPhone no tiene voz de ese idioma. Ajustes → Accesibilidad →
  Contenido leído → Voces → Alemán (p. ej. Anna) / Inglés → **Inglés (Australia)** / **Inglés
  (EE. UU.) → Evan (Mejorada)** (la que usa para el acento US). Reabrir la app.
- **Suena una voz que no quiero (p. ej. Anna en vez de Viktor Enhanced):** la app NO usa la
  voz elegida en Ajustes; elige la mejor (acento preferido de-DE / en-US primero, luego
  Premium > Enhanced) o la fijada en 📈 Progreso → 🔊 Voz (una por idioma y acento, por dispositivo).
  En inglés, si la que suena no es del acento elegido, Progress lo avisa. Tras instalar una voz,
  cerrar y reabrir la app. El selector solo ofrece voces del acento activo y oculta las de
  broma/robóticas (Grandpa, Bad News, Eloquence…): el usuario se quejó de la lista larga.
- **Evan / Lee no salen en la lista de voces (confirmado en su iPhone, 2026-12-22):** Safari del iPhone
  solo expone a las webs una lista fija (Samantha, Karen…); las voces descargadas nuevas (Evan, Lee,
  Enhanced/Premium) **no salen** en `getVoices()`. Solo se llega a ellas con la opción «iPhone Settings
  voice» (= `__sistema__`: no fijar voz, solo `lang`), que usa la voz marcada en Ajustes → Spoken Content →
  Voices → English (una sola para todo el inglés). Como su inglés es americano: **Evan marcada en Ajustes,
  US = «iPhone Settings voice», AU = Karen**. Progress lo explica solo si no hay ninguna voz Enhanced/Premium
  en la lista (`vozPistaSistema`). Sus voces buenas (2026-12-22): Siri Voice 3 (US, hombre), Siri Voice 3
  (Australia, hombre), Siri Voice 1 (alemán, hombre), Siri Voice 3 (alemán, mujer). Una voz marcada por
  idioma: alemán e inglés a la vez sí; US y AU a la vez no. Una web **no puede** cambiar la voz de Ajustes.
  **Diálogos con la voz de Ajustes:** el usuario dice en Progress si es 👨/👩 (`soltura.vozsis.<idioma>[.<acento>]`);
  esa voz hace ese papel y la mejor de la lista del otro género (FEM/MASC) el otro; sin ella, la misma voz con
  **Voz prestada** (`IDIOMAS.de.prestada = nl-NL`, opcional en Progreso, `soltura.vozotra.de`): la otra
  persona del diálogo habla con la Siri de Ajustes de **neerlandés** (otro idioma = otra «ranura»). Es el
  que mejor lee el alemán (comparado con noruego/sueco/danés/húngaro/finés/turco), pero falla u→ü, sch,
  z, g, ä ö ü ß: solo en diálogos, nunca en dictados. Si no:
  `pitch` cambiado (las de la lista solo si son Enhanced/Premium: las básicas suenan robóticas, «Daisy Daisy»).
  **Automático en iPhone** (audio.js `sinVoz`): si la mejor voz de la lista es básica, habla sin fijar voz
  (= la de Ajustes, su Siri). Así no hace falta elegir nada; Progress lo explica (`usandoSistemaAuto`).
  En iPhone las básicas **nunca** suenan ni se ofrecen en el selector, aunque estuvieran elegidas.
  **iOS solo usa la voz de Ajustes si el `lang` coincide con su acento**; si no, pone la básica de ese acento
  (con Siri US marcada, un texto en-AU sonaba con Karen robótica). Por eso, hablando con la de Ajustes, el
  `lang` es el del acento que el usuario declara en Progress («Your Settings voice accent», por defecto US;
  `soltura.vozsis.acento.<idioma>`). El género (`soltura.vozsis.<idioma>`) es por idioma, no por acento.
  Por si alguna versión de iOS sí las expone: en Safari del iPhone
  las versiones básica y Enhanced pueden llamarse igual («Evan»): audio.js mira el `voiceURI`
  (`…compact…` / `…enhanced…` / `…premium…`) para puntuarlas y etiquetarlas (2026-12-22).
- **🔊 no suena:** quitar el **modo silencio** (interruptor lateral) y subir volumen.
- **No se actualiza / pantalla rara:** cerrar y reabrir 2 veces con internet. Si sigue:
  borrar el icono, Ajustes → Safari → Avanzado → Datos de sitios web → borrar
  `github.io`, y reinstalar (se pierde el progreso: exportarlo antes).
- **El progreso no está en la laptop (o al revés):** cada dispositivo guarda el suyo
  (`localStorage`). La app instalada en el iPhone también guarda aparte de la pestaña de
  Safari. Para pasarlo: pestaña 📈 Progreso → Exportar (copia) → en el otro → Importar.

## Estructura

```
index.html            → shell: barra (Soltura + «Idiomas»), #inicio, cabecera, selector de módulo, pestañas
app.css               → estilos (variables en :root)
idiomas.js            → IDIOMAS: registro de idiomas (voz, teclas, idioma de interfaz, emblema)
engine.js             → motor, drills genéricos, textos de interfaz es/en (TX). SIN contenido
practica.js           → Índice global de ítems + tarea(un ítem cualquiera) + correr(sesión) + drills
                        sesion (☀️ Hoy), chequeo, muster, historias, dictado, ia. Va DESPUÉS de engine.js
progreso.js           → Progreso.registrar / fallados / resumen / vencidos / meta (Base 2, con repetición espaciada)
audio.js              → Voz: hablar(texto, rate, acento), dialogo(lineas) a dos voces, velocidad (Base 3)
data/de/00-hoy.js     → alemán: el centro ☀️ Hoy (hub: muster, historias, hablar). Sin vocabulario propio
data/de/modul-0N.js   → alemán: un archivo por módulo del libro (MODULOS['modul-0N'])
data/en/0N-*.js       → inglés: un archivo por mazo (MODULOS['en-0N-…'])
data/de/grabaciones.js → mapa texto → mp3 de las voces grabadas (lo escribe tests/cortar-grabacion.js)
assets/audio/de/      → esos mp3 (ver «🎙 Voces grabadas» en Base 3)
assets/img/           → imágenes opcionales del vocabulario (Base 4)
assets/icon-*.png     → iconos de la app (logo «S» en bocadillo; fuente: assets/logo.svg)
manifest.webmanifest  → PWA
sw.js                 → caché offline (subir VERSION al publicar cambios)
fuentes/modul-0N/     → capturas del libro. NO se publican (.gitignore)
fuentes/modul-01/original-index.html → la app original del Modul 1, de referencia
```

`<script>` normales, no módulos ES, para que funcione con `file://`.

### Idiomas, inicio y navegación

- Abrir la app sin `#` (icono del iPhone, doble clic en `index.html`) → **pantalla de
  inicio**: una tarjeta por idioma con su progreso y «Seguir: <último módulo>».
  Con `#modul-02/voc` o `#en-02-aussie/listen` abre directo ese módulo/pestaña.
- Cada módulo declara `idioma: 'de' | 'en'`. El selector de módulos muestra solo los
  del idioma activo. Último módulo por idioma: `IDIOMAS.xx.claveModulo` en localStorage.
  La 1.ª vez: alemán abre el último módulo (o su hub ☀️ Hoy si existe: un módulo con `hub: true`,
  y la tarjeta muestra «N para repasar hoy»); inglés, el primer mazo (`inicial`).
- Orden del selector: por clave, salvo `orden` (número, por defecto 0; los mazos extra del inglés llevan 1).
- **Añadir un idioma** (pt, id…): entrada en `idiomas.js` (lang, regex de voces, acento
  preferido, teclas especiales, `ui` = idioma de la interfaz, emblema SVG) + sus archivos
  `data/<xx>/` + líneas en `index.html` y `sw.js`. Si su interfaz no es es/en, añadir
  la tabla de textos en `TX` (engine.js).
- Textos de la interfaz: nunca literales en los drills; usa `tx('clave')` (tablas `TX.es` / `TX.en`).

### Nombres visibles: nada de libro ni de jerga (pedido del usuario, 2026-12-22)

El libro (Momente, A1.1, Modul, Lektion) es **interno**: va en comentarios, ids (`m4.*`) y
claves (`modul-04`), nunca en lo que ve. Vendrán más libros y niveles. Cada módulo es una
**unidad** con numeración continua entre libros y nombre propio por tema:
`nombreCorto: '4 · De viaje'`, `titulo: 'De viaje y en pasado'`, `subtitulo` = qué aprendes, en
llano. El A1.2 sigue en 5, 6… En el hub, `modulos: 'unidades 1–4'` y en historias `modulo: '4'`.
Tarjeta del inicio: `IDIOMAS.de.nivel = 'De cero a hablarlo'` (sin nivel ni editorial).

### Añadir un módulo de alemán

1. Lee las capturas de `fuentes/modul-0N/` y crea `data/de/modul-0N.js` con el
   esquema de abajo (copia la estructura de `modul-02.js`, con `idioma: 'de'`).
2. Regístralo: una línea `<script src="data/de/modul-0N.js">` en `index.html` y
   la ruta en `ARCHIVOS` de `sw.js`. Sube `VERSION` en `sw.js`.
3. No toques el motor salvo que el módulo necesite un drill que no existe.
4. Prueba cada pestaña (abajo, «Verificación»).
5. Publica: `git add -A && git commit && git push` (GitHub Pages se actualiza
   solo en ~1 min; en el iPhone, cerrar y volver a abrir la app 2 veces).

### Verificación

Antes de dar algo por hecho, pruébalo drill por drill en un navegador real
(puppeteer-core contra el Chrome instalado, desde una carpeta temporal —
nunca como dependencia del proyecto), con viewport de iPhone (390×844).

Los scripts ya existen en `tests/` (no los necesita la app; solo para verificar):

```bash
T=<carpeta temporal>; mkdir -p "$T" && cd "$T" && npm init -y && npm i puppeteer-core@23
NODE_PATH="$T/node_modules" node tests/e2e.js "<ruta del proyecto>" "$T"   # M1–M3, M4 + ☀️ Hoy (e2e-hoy.js), inicio y los mazos EN (e2e-ingles.js), ~7 min
# Más rápido: las dos mitades a la vez (carpetas de capturas distintas): añadir `base` (M1–M3) o `resto` (Hoy, M4, inglés) como 3.er argumento
NODE_PATH="$T/node_modules" node tests/voz.js "<ruta del proyecto>"        # 🔊 con voces simuladas (de-DE, en-AU, en-US) y acentos AU/US
NODE_PATH="$T/node_modules" node tests/live.js                              # web publicada + modo offline
```

Al añadir un módulo, añade sus comprobaciones a `tests/e2e.js` (alemán) o
`tests/e2e-ingles.js` (inglés; ya valida ids/prefijos/opciones de todos los mazos EN).
Debe terminar en `TODO OK`. Ojo: Chrome en Windows trae voces inglesas (Catherine, en-AU),
así que en el test el modo 🎧 Listen oculta el texto.

## Decisiones de base — esto va PRIMERO

El proyecto va a crecer a 4–6 módulos y más adelante tendrá imágenes y audio.
Casi todo eso se puede añadir sobre la marcha sin dolor. Hay cuatro cosas que
no: si no están desde el principio, retrofitearlas obliga a tocar todos los
datos y todos los drills a la vez.

Impleméntalas en el refactor, antes de añadir contenido nuevo.

### Base 1 — cada ítem lleva un ID estable

Todo elemento con el que el usuario pueda acertar o fallar necesita un `id`
único y permanente. Nunca lo reutilices ni lo renumeres: es la clave con la
que se guarda el progreso.

```js
{ id: 'm1.voc.familie.schwester', de: 'die Schwester', es: 'la hermana', … }
{ id: 'm1.verb.arbeiten.du',      … }
{ id: 'm2.akk.tisch',             … }
```

Esta es la decisión cara. Sin IDs no hay progreso, no hay "repasar lo que
fallo" y no hay repetición espaciada, y ponerlos después obliga a reescribir
todos los archivos de datos.

### Base 2 — una sola puerta para registrar respuestas

Ningún drill guarda estado por su cuenta. Todos llaman a lo mismo:

```js
Progreso.registrar(id, acerto);   // única vía
Progreso.fallados(modulo);        // los que más falla
Progreso.resumen(modulo);         // vistos / dominados / flojos
```

Con eso, el día que quieras repetición espaciada o una pantalla de "repasa
tus 20 peores", se implementa en un sitio y funciona en toda la app.

**Repetición espaciada (desde 2026-12-22):** cada ítem guarda `i` (intervalo en días) y `n`
(cuándo vuelve). Acierto con el ítem vencido → 1 → 3 → ×2,3 días (máx. 120); acierto antes de
tiempo → no crece; fallo → vuelve en 10 min. Los ítems viejos sin `i/n` se calculan solos de
su estado. `Progreso.vencidos(prefijos)` = lo que toca hoy; `Progreso.meta(k, v)` = datos
sueltos (chequeo, racha). Misma clave de almacén de siempre: no se pierde progreso.

**Sesiones terminadas (desde 2026-12-23):** `Progreso.sesiones()` → `{id, fecha, fin, min, resumen}`,
en el mismo almacén (`datos.sesiones`). Las guarda `correr` (practica.js) solo si recibe `o.sesion`
(nombre corto) y se llega al final: hoy ☀️ Hoy, chequeo y práctica de patrón, solo alemán. Fecha y hora
siempre de Lima (-05:00); minutos = tiempo activo (cada pausa cuenta ≤ 3 min). 📈 Progreso del centro →
«Exportar para Life OS» copia `{app, tipo: 'sesiones', v, idioma, sesiones}` y **no borra nada**.
«Importar» junta sesiones por `id`. No cambiar esos campos: los lee Claude al sincronizar.
Sin claves ni tokens en la app (repo público).

Persiste en `localStorage` con **try/catch obligatorio** y respaldo en memoria:
abierto como `file://` algunos navegadores lo bloquean, y la app tiene que
seguir funcionando igual, solo que sin recordar entre sesiones.

### Base 3 — audio sin archivos de audio

El audio no necesita grabaciones ni esperar a "cuando esté en la PC". El
navegador ya lo trae:

```js
function hablar(texto){
  const u = new SpeechSynthesisUtterance(texto);
  u.lang = 'de-DE';
  u.rate = 0.85;                       // A1: despacio
  const v = speechSynthesis.getVoices().find(x => x.lang.startsWith('de'));
  if (v) u.voice = v;
  speechSynthesis.speak(u);
}
```

Mete esto en el motor ya, y un botón 🔊 junto a **toda** cadena en alemán:
flashcards, ejemplos, frases del constructor, guion de speaking. Funciona
offline y sin descargar nada.

Dos detalles: las voces cargan en diferido, así que engánchate a
`speechSynthesis.onvoiceschanged`; y si el sistema no tiene voz alemana,
esconde el botón en vez de leerlo con acento español.

Grabaciones reales solo si algún día hace falta. No bloquean nada.

**🎙 Voces grabadas (desde 2026-12-22):** la Siri alemana de mujer (Lena) no se puede usar
a la vez que la de hombre (una voz de Ajustes por idioma). La solución: él **graba su propia
Siri** una vez con la grabación de pantalla del iPhone y la PC la corta en mp3.

- En la app: ☀️ → 📈 Fortschritt → tarjeta «🎙 Voces grabadas» (`tarjetaGrabar` en engine.js).
  `Voz.grabar(textos)` lee una frase tras otra **sin fijar voz** (= la de Ajustes) con 1,8 s de
  silencio entre medias. Por defecto **solo las que faltan**; con todo grabado, «Volver a grabar todas».
- Qué frases: `frasesGrabar(mod,'f')` = líneas de `historias` cuyo personaje tiene `voz:'f'`, en
  orden, sin repetir texto, id `<historia>.l<N>`. **`tests/cortar-grabacion.js` calcula la misma
  lista en el mismo orden**: si cambias una, cambia la otra.
- En la PC: `node tests/cortar-grabacion.js "<video>" [--probar] [--todas]` (ffmpeg). Corta por
  silencios (prueba varios umbrales hasta que cuadra el número), normaliza volumen y escribe
  `assets/audio/de/<id>.mp3` + `data/de/grabaciones.js` (`GRABADAS.de[texto] = ruta`; no editar a mano).
  `--probar` solo cuenta. sw.js mete esas rutas en la caché solo (`importScripts`); subir VERSION igual.
- `Voz.hablar` y `Voz.dialogo` usan la grabación si existe para ese texto exacto (velocidad
  vía `playbackRate`); si no, TTS como siempre. Cambiar el texto de una línea = vuelve a faltar.
- Historia nueva con Lena → la tarjeta dirá «Grabar las N que faltan» → otro video corto → el script.

### Base 4 — hueco para imágenes, sin imágenes todavía

En el esquema de vocabulario, campo `img` **opcional**:

```js
{ id:'m2.voc.tisch', de:'der Tisch', es:'la mesa', img:'assets/img/tisch.jpg' }
```

Si falta, la tarjeta se renderiza igual sin hueco en blanco. Así se pueden ir
añadiendo imágenes de una en una, sin tocar nada más y sin que el módulo
dependa de tenerlas.

Cuando toque llenarlas: imágenes propias o de banco libre. Escaneos del libro
no, sobre todo si la app sale del ordenador del usuario.

## Orden de trabajo

1. **Bases** — HECHO (2026-12-06): motor/contenido separados, IDs, Progreso,
   audio, `img` opcional, PWA. Modul 1 verificado drill por drill.
2. **Contenido** — Modul 2 HECHO. Modul 3 HECHO (2026-12-08). Modul 4 HECHO (2026-12-22:
   Reisen/Verkehr, trennbare Verben, Perfekt con haben/sein, war/hatte, Monate/Jahreszeiten,
   Durchsagen; vocabulario con `emo`).
3. **Reenfoque** — HECHO (2026-12-22): ☀️ Hoy, repetición espaciada, chequeo, patrones,
   historias a dos voces, dictado, grabarse; inglés → americano.
4. **Siguiente:** A1.2 (desde 2027-01-11), un `modul-0N.js` por módulo **directo en el formato
   nuevo** (con `emo`, `lit`, frases con `foco`) + sus patrones e historias en `00-hoy.js`.
   Pendiente opcional: `emo` en el vocabulario de M1–M3; sincronizar progreso entre
   dispositivos (hoy: exportar/importar en la pestaña Progreso).

## Esquema de datos

```js
MODULOS['modul-02'] = {
  prefijo: 'm2',                       // prefijo de TODOS los ids del módulo
  nombreCorto: '2 · Casa y cosas',     // botón del selector: «N · tema» (ver «Nombres» abajo)
  titulo: 'Casa, cosas y oficina',
  subtitulo: 'Muebles y precios, objetos y colores, la oficina · el Akkusativ y el plural.',
  lecciones: ['Lektion 4 — …', '…'],
  pronombres: ['ich','du','er/es/sie','wir','ihr','sie/Sie'],  // etiquetas del drill de conjugación

  // Flashcards (+ fuente de los drills de artículos y plurales).
  // genero: 'der'|'die'|'das'|null. plural/ejemplo/img/en/emo opcionales.
  // emo: emoji grande en la tarjeta (imagen sin archivos; desde M4).
  // en: cognado inglés como puente (solo si es real: Buch → book).
  // Artículos usa los que tienen genero + plural. pluralAlt: plurales también válidos.
  // sinArticulos: true → fuera del drill de artículos (días, comidas del día…).
  // incontable: true → el drill de artículos nunca le pone ein/eine (der Käse, das Fleisch).
  // Si la pestaña de artículos lleva sinPluralVale: true, entran también los que no tienen plural (M3: Tee, Kaffee…).
  vocabulario: {
    'Möbel': [
      { id: 'm2.voc.moebel.tisch', de: 'der Tisch', es: 'la mesa', genero: 'der',
        plural: 'die Tische', ejemplo: 'Der Tisch ist aus Holz.', img: null, en: null }
    ]
  },

  // Conjugación. 6 formas; id de cada forma: id + '.' + ich|du|er|wir|ihr|sie
  // trampas: índices de las formas trampa (alimentan el filtro «⚠ Trampas»).
  // En la pestaña, soloGrupos: true → sin set «Todos» (M4: «Separables» no mezcla war/hatte).
  verbos: {
    'sehen': { id: 'm2.verb.sehen', formas: ['sehe','siehst','sieht','sehen','seht','sehen'],
               tip: 'Cambio e→ie solo en du y er/es/sie.', grupo: 'vokalwechsel', trampas: [1,2] }
  },

  // Constructor. Se trocea por espacios; el . ? ! final se pone solo.
  // alt: otras frases válidas con LAS MISMAS palabras. tip: se muestra al corregir.
  frases: [ { id: 'm2.frase.…', es: 'Tengo una cita.', de: 'Ich habe einen Termin.', foco: 'akkusativ', tip: '…' } ],

  // lit (opcional, en CUALQUIER ítem: vocabulario, frases, opciones, rescate): cómo lo arma el alemán,
  // calcado en español (+ puente EN si ayuda). Ej.: es '¿Cuál es tu correo?' → lit '«¿<b>Cómo</b> es tu correo?»'.
  // Se ve junto al español (flashcards, constructor, rescate) y en opciones tras responder. Ver regla 9.
  // Opción múltiple: cualquier lista con {id, pregunta, sub?, correcta, distractores, tip?}.
  // El nombre de la lista es libre (jaNeinDoch, duSie, situaciones…) y se elige en la pestaña con fuente:.
  situaciones: [ { id: 'm2.sit.…', pregunta: 'Terminas una llamada formal.', correcta: 'Auf Wiederhören!',
                   distractores: ['Auf Wiedersehen!'], tip: '…' } ],

  speaking: {
    fichaTitulo, fichaNota, ficha: ['html…'], aviso: 'html',
    dialogoNota, dialogos: [ { titulo: 'Parte 1 — …', lineas: [ { rol: 'A', linea: '…' } ] } ],
    rescateNota, rescate: [ { de: 'Wie bitte?', es: '¿Cómo dice?' } ],
    promptIA: 'texto para pegar en Gemini/ChatGPT/Claude'
  },

  chuleta: [ { titulo: 'Akkusativ', html: '<table>…</table>' } ],

  // Qué ve el usuario: pestañas → bloques. Un bloque es { drill, ...config }
  // o { html }. Con h2/h3 (+ nota) el drill va dentro de una tarjeta.
  // La pestaña «📈 Progreso» la añade el motor sola.
  pestanas: [
    { id: 'voc', nombre: 'Vocabulario', bloques: [ { drill: 'flashcards' } ] },
    { id: 'sit', nombre: 'Situaciones', bloques: [
      { drill: 'opciones', fuente: 'situaciones', h2: '¿Qué dices?', puntuar: true, decirRespuesta: true },
      { html: '<div class="card">…trampas…</div>' } ] }
  ]
};
```

### El hub ☀️ Hoy (`data/de/00-hoy.js`)

```js
MODULOS['de-00-hoy'] = {
  idioma: 'de', hub: true, prefijo: 'mu',
  prefijosExtra: ['hg'],               // otros prefijos que cuentan en su progreso (historias)
  muster: [ { id: 'perf', icono, titulo, modulos: 'M4', regla: 'html',
              diagrama: [ [p1, v, m, e], … ],          // posiciones: 1.ª, verbo, medio, final
              ejemplos: [ { de, es, lit } ], trampa: 'html',
              items: [ { id: 'mu.perf.1', tipo: 'elige'|'orden'|'escribe'|'di', … } ],
              desde: [ { mod: 'modul-04', lista: 'frases', foco: 'perfekt' } ] // o { mod, verbos: 'trampas'|'grupo:x' }
  } ],
  personajes: { L: { nombre: 'Lena', voz: 'f' }, T: { …, voz: 'm' } },
  historias: [ { id: 'hg.04', modulo: 'M4', titulo, lineas: [ { p: 'L', de, es } ],
                 preguntas: [ { id: 'hg.04.q1', pregunta, correcta, distractores } ] } ],
  hablar: [ { id: 'mu.hab.1', pregunta (en alemán), respuesta, alt, tip } ],
  pestanas: [ hoy (drill sesion), gram (muster), oir (historias + dictado), hablar (producir + ia) ]
};
```

El **Índice** (`Motor.Indice`, en practica.js) convierte todo lo de todos los módulos en
ítems que `tarea()` sabe mostrar: `sust`/`tarjeta` (vocabulario), `conj` (verbo.forma),
`escribe` y `dict` (`<id frase>.dict`) de las frases, `elige`/`hueco`/`di` de las listas,
y lo del hub (incluidas las líneas de historia como dictado: `hg.0N.lK.dict`).

IDs de drills generativos (no los declara el módulo): `<id sustantivo>.art.<nom|akk>.<def|indef|neg>[.pl]`,
`<id sustantivo>.pron`, `<id sustantivo>.plural`, `gen.num.N`, `gen.oir.N`, `gen.precio`, `gen.abc.X`.

Si un módulo necesita un campo que no está, añádelo al esquema y documéntalo
aquí mismo.

## Inglés (data/en/) — cómo es y cómo ampliarlo

Para Sebastian: C2, vivió 6 meses en Colorado y 1 año en **Newcastle (NSW)**. Desde
2026-12-22 el foco es **inglés americano, 100%** (decisión suya: con americano le entienden
en todas partes, aunque se mude a Australia; no quiere forzar el acento aussie). Lo
australiano queda en dos mazos **extra**, para entender. No hay libro: el contenido lo
escribe Claude. Reglas:

1. **Todo en inglés** (enunciados, definiciones, tips). Español solo en falsos amigos
   (p. ej. «(asistí a la reunión)»).
2. **Slang con etiqueta honesta** (`uso`): `everyday`, `casual`, `slangy`, `regional`,
   `work`, `crude` ⚠, `dated` (cliché: entenderlo, no usarlo: crikey, strewth, fair dinkum).
   Nada inventado ni de postal turística. Si dice «eso no se dice en Newcastle», se corrige o se quita.
3. **Americano por defecto** (ortografía US: color, organize; vocabulario US: apartment, cookout,
   mom). Lo británico/australiano, marcado como tal (`uso: 'regional'` y una nota con el
   equivalente US). En los mazos extra (Aussie, AU ↔ US): NSW/Newcastle por defecto.
4. Nada de `<i>` en frases que se leen en voz alta: `sinHtml` borra el contenido de `<i>`. Usa `<b>`.
5. Repo público: nada de apellido ni datos sensibles en los diálogos.

Esquema de un mazo (ids `au.<mazo>.*`, prefijo = `prefijo` del mazo; nunca renumerar; el
«au» es histórico, de cuando el foco era Australia: **no lo cambies**, es la clave del progreso):

```js
MODULOS['en-02-aussie'] = {
  idioma: 'en', prefijo: 'au.oz', nombreCorto: 'Aussie English', titulo, subtitulo,
  vocabulario: { 'Categoría': [ { id, t: 'arvo', def: 'afternoon', ejemplo, nota, uso, us } ] },
  //   t = expresión, def = significado; us = equivalente americano (activa el drill «pares»)
  huecos:  [ { id, frase: 'We wound ___ at the pub.', resp: 'up' | ['up','…'], pista, tip } ],   // drill hueco
  <lista>: [ { id, pregunta, sub, correcta, distractores, tip, audio } ],                       // drill opciones
  <lista>: [ { id, pregunta, respuesta, alt: [...], tip } ],                                    // drill producir
  speaking: { dialogos, rescate: [ { t, def } ], promptIA, … }, chuleta, pestanas
};
```

### Acentos (inglés: AU / US)

Pedido por el usuario (2026-12-06): escuchar también en americano; en su iPhone usa **Evan (Enhanced)**.

- `IDIOMAS.en.acentos.{us,au}`: `lang`, `preferida`, `cercana`, `favorita` (US: `/^evan\b/i`, +25 pts),
  `claveVoz` (AU conserva `soltura.voz.en`; US `soltura.voz.en.us`), `prueba`, `aviso`. Acento activo en
  `soltura.acento.en.v2` (por defecto el primero, **US**; la clave cambió de `soltura.acento.en` al pasar a
  americano, para que todos arranquen en US).
- Cabecera (`#acento`, solo si el idioma tiene acentos): «🔊 Accent [🇺🇸 American] [🇦🇺 Aussie]». Cambiarlo
  dice la frase de prueba y vale para todos los 🔊 del inglés (incluido 🎧 Listen). Progress muestra la voz del acento activo.
- `say(texto, 'au'|'us')` / `data-acento` fija el acento de un texto concreto: en ítems con `us`
  (mazo US → AU, flashcards y `pares`) la palabra AU suena australiana y la US, americana, sea cual sea el activo.

Mazos hoy: `en-01-phrasal` (au.pv), `en-04-natural` (au.nat), `en-05-speaking` (au.sp) — americano;
`en-02-aussie` (au.oz) y `en-03-us-au` (au.us) — extra, `orden: 1` (al final del selector). ~470 ítems.
Ideas siguientes si las pide: workplace/entrevistas, idioms americanos, pronunciación US
(flap t, reducciones: gonna, wanna, kinda), preparación PTE/IELTS para una visa.

## Drills que ya existen (reutilízalos)

| `drill:` | Qué hace | Config de la pestaña |
|---|---|---|
| `flashcards` | Voltear, sabida/fallada, cambiar sentido, color por género (solo de), plural, ejemplo, 🔊, chip «★ Mis fallos». EN: etiqueta `uso`, `nota`, `us`; empieza expresión → significado | `fuente`, `nota`, `sentido` |
| `conjugacion` | Escribir la forma; acepta pronombre; tip; filtros por grupo y «⚠ Trampas» | `grupos: [['Etiqueta','grupo']]` |
| `constructor_frases` | Tocar palabras en orden (tocar una del hueco la quita) | `fuente`, `foco` |
| `opciones` | Opción múltiple; acierto → sigue solo; fallo → explica y espera. `soloAudio`: la pregunta se oye y se oculta («show text»); sin voz, se lee | `fuente`, `fijas`, `prefijoSub`, `tip`, `malTexto`, `puntuar`, `espera`, `decirPregunta`, `decirRespuesta`, `estilo`, `soloAudio` |
| `hueco` | Escribir lo que falta (`___`); varias respuestas válidas; vale la frase entera; «No idea» = fallo | `fuente`, `placeholder`, `sub` |
| `producir` | Situación → lo dices → «Reveal» (respuesta + alternativas + tip) → te autoevalúas | `fuente`, `sub` |
| `pares` | Generativo desde vocabulario con `us`: US → AU y AU → US, 4 opciones | — |
| `articulos` | Hueco con der/den/ein/einen/kein/keinen/—, o er/es/sie. Generativo desde el vocabulario; al corregir: caso, género y regla | `modos`, `plantillas` (`___` = hueco, `{N}` sustantivo, `{Nart}` con artículo **en nominativo**: no lo uses tras un verbo con Akkusativ; `cats: ['Categoría']` = solo sustantivos de esas categorías), `sinPluralVale` |
| `plurales` | Singular → escribir plural; al fallar dice el tipo (-e, ¨er, -s…) | — |
| `numeros` | Generativo; rangos, precios en €, y «🔊 Escuchar» (oír → cifra) | `modos`, `escuchar` |
| `alfabeto_tabla` / `alfabeto_quiz` | Tabla (tocar = oír) y quiz | — |
| `speaking` | Ficha + diálogos con modo ensayo (tapa tu rol) + rescate + prompt IA | — |
| `chuleta` | Tarjetas de referencia | — |
| `progreso` | Automático: resumen, lo que más fallas, exportar/importar. En un hub: todo el idioma | — |
| `sesion` | ☀️ Hoy: portada (racha, nº de ítems, chequeo) y la sesión mezclada (`correr`) | — |
| `muster` | Patrones: tarjetas con medidor → detalle (diagrama, ejemplos, trampa) → «Practicar» (escalera) | — |
| `historias` | Mini-historia a dos voces, resalta la línea, velocidad, texto borroso, luego preguntas | — |
| `dictado` | Oír → escribir, con diff palabra a palabra. Chips por módulo, historias, ★ fallos. Empieza con botón | — |
| `ia` | Prompt para practicar con una IA | — |

`producir` admite además `decirPregunta` (🔊 y la dice sola desde la 2.ª) y `grabar` (🎙 grabarse y
escucharse; MediaRecorder, sin subir nada). `opciones` dice la respuesta en el hub automáticamente.

Todos registran en `Progreso` y usan el mismo «mazo»: baraja sin repetir, lo
fallado vuelve a salir a las 2–4 preguntas y lo «flojo» de otras sesiones sale primero.

## Drills que probablemente habrá que construir

- **Verbos separables**: armar la frase con el prefijo al final
  (*Ich **stehe** um 7 Uhr **auf**.*). Encaja en el constructor, pero hay que
  validar la posición del prefijo.
- **La hora**: entró en el Modul 3 y se resolvió sin drill nuevo: lista `uhrzeit` (oficial/informal) con `opciones`, y `am/um/in der` con `opciones` + `fijas`. Generativo solo si un módulo lo pide.

Construye uno solo cuando el módulo lo pida. No construyas a futuro.

## Reglas pedagógicas (vienen de uso real, respétalas; las 3, 4 y 6 son del alemán)

1. **Acepta respuestas correctas aunque no sean literales.** Un drill que pide
   `bist` tiene que aceptar `du bist`. Normaliza siempre: minúsculas, `ß`↔`ss`,
   espacios de sobra, y quita el pronombre si lo escribió. Marcar como fallo
   algo que estaba bien destruye la confianza justo cuando más falta hace.
   Ante la duda, acéptalo.
2. **Corrección inmediata y con el porqué.** Al fallar, muestra la respuesta
   correcta *y* una línea explicando la regla. Un ✗ pelado no enseña nada.
3. **Interfaz del alemán EN ALEMÁN, explicaciones en español** (cambio pedido por el usuario,
   2026-12-22; antes todo en español). Botones, pestañas, títulos cortos e instrucciones simples en
   alemán A1 (`TX.deui` en engine.js/practica.js; nombres de pestañas y `h2` de los datos vía
   `DE_NOMBRES`, sin tocar los archivos de datos). Reglas, tips, `lit`, notas y traducciones siguen
   en español: a su nivel, explicar en alemán no enseña. Interruptor 🇩🇪/🇪🇸 en 📈 Progreso
   (`soltura.ui.de = 'es'`; por defecto alemán). Un texto de interfaz nuevo: clave en `TX.es` y, si es
   corto y fácil, también en `TX.deui`. Nunca literales en los drills. Un `nombre`/`h2` nuevo en español:
   añádelo a `DE_NOMBRES`. El inglés no cambia (todo en inglés).
4. **Artículo siempre pegado al sustantivo**, nunca la palabra sola, y con el
   color del género. Aprender `Tisch` sin `der` es aprenderlo mal.
5. **Enter envía, Enter pasa a la siguiente.** Se estudia con el teclado.
6. **Botones ä ö ü ß** en todo input de texto. El usuario tiene teclado español.
7. **El móvil es el formato principal.** Zonas táctiles grandes, una columna.
8. **Marca las trampas.** Cada módulo tiene 3–4 errores que casi todos cometen
   (en el Modul 1: `arbeitest`, `heißt`, `sprichst`). Dales su propio bloque
   destacado y su propio filtro en el drill.
9. **Reprogramar: pensar como un alemán, no traducir** (pedido del usuario, 2026-12-09).
   El español natural engaña («¿Cuál es tu correo?» → él decía *Welche ist…*, es **Wie ist…?**).
   Todo ítem cuya estructura alemana difiera del español lleva `lit`: el calco literal
   («¿Cómo es tu correo?», «Soy 24 años viejo», «Tengo ningún tiempo», «Me hace daño»),
   y el inglés como puente cuando se parece más al alemán (*I can dance* = *Ich kann tanzen*,
   *quarter past*, *made out of*). Al añadir contenido nuevo, ponle `lit` desde el principio.
   M3 tiene además la pestaña **W-Fragen** (lista `wfragen`, repasa M1–M3).

## Diseño

Respeta las variables CSS que ya están en `:root`. Paleta cálida, papel, nada
de azul corporativo. Logo: «S» en bocadillo crema sobre terracota (elegido por el
usuario; el nombre «Soltura» lo eligió él tras descartar «Labia», que en inglés es vulgar). Sin frameworks, sin fuentes externas, sin CDNs — tiene
que funcionar sin internet.

Colores de género fijos: `--der` azul, `--die` rosa, `--das` verde.

## Qué te va a adjuntar el usuario

Fotos/capturas de las páginas del libro, en `fuentes/modul-0N/` (si llegan en otra carpeta, muévelas ahí).

Las dos páginas más valiosas son **el resumen de Grammatik | Kommunikation que
cierra cada Modul** (en el Modul 1 son las págs. 25–26). Ahí está condensada
toda la gramática y todas las frases del módulo. Con esas dos haces el 70%.

El resto que conviene: las páginas de vocabulario con dibujos, y el
*Lernwortschatz* del final si lo tiene.

Léelas con tu herramienta de imagen y extrae el contenido tú mismo al esquema
de datos. **No inventes vocabulario que no esté en las fotos** — tiene que
entrar exactamente lo que entra en su examen, ni más ni menos. Si una foto sale
borrosa o falta una página, dilo y pídela; no rellenes el hueco a ojo.

## Cómo trabajar con él

Tiene exámenes con poco margen, a veces horas. Entrega algo usable pronto y
mejóralo después; no te guardes el trabajo hasta tenerlo perfecto. Si algo no
te cuadra del material, pregunta en una línea y sigue con el resto.
