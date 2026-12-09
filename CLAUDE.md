# Soltura — app de repaso de idiomas (alemán + inglés australiano)

Contexto para Claude Code. Léelo entero antes de tocar nada.

## Qué es esto

**Soltura** (antes «Repaso Alemán»): una sola app con **selector de idioma** al
abrirla. Estática, sin build, sin dependencias, offline. Hoy:

- **Alemán** (interfaz en español) — exámenes de Momente A1.1 (Hueber). Un módulo
  del libro = un archivo de datos: **Modul 1 (L1–3)**, **Modul 2 (L4–6)** y **Modul 3 (L7–9)**.
- **English** (interfaz y explicaciones **todo en inglés**, decisión del usuario) —
  perfeccionamiento C2 enfocado en **inglés australiano**: 5 mazos (Phrasal verbs,
  Aussie English, US → AU, Natural English, Speaking). Ver «Inglés» abajo.
  Se puede **escuchar con acento 🇦🇺 Aussie o 🇺🇸 American** (selector en la cabecera, ver «Acentos»).
- **A futuro (solo anotado, no construir hasta que lo pida):** portugués e indonesio.

Lo de abajo sobre exámenes, libro y fotos es del **alemán**.

El usuario es hispanohablante (inglés C2: se pueden usar cognados EN como
puente), estudia alemán desde cero y usa esto la noche antes del examen. Cada
minuto cuenta: la app tiene que ir al grano. Divertida, pero no superficial.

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
  voz elegida en Ajustes; elige la mejor (acento preferido de-DE / en-AU primero, luego
  Premium > Enhanced) o la fijada en 📈 Progreso → 🔊 Voz (una por idioma y acento, por dispositivo).
  En inglés, si la que suena no es del acento elegido, Progress lo avisa. Tras instalar una voz,
  cerrar y reabrir la app. El selector solo ofrece voces del acento activo y oculta las de
  broma/robóticas (Grandpa, Bad News, Eloquence…): el usuario se quejó de la lista larga.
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
progreso.js           → Progreso.registrar / fallados / resumen (Base 2). Un solo almacén para todos los idiomas
audio.js              → Voz: hablar(texto, rate, acento) con la voz del sistema del idioma/acento activo (Base 3)
data/de/modul-0N.js   → alemán: un archivo por módulo del libro (MODULOS['modul-0N'])
data/en/0N-*.js       → inglés: un archivo por mazo (MODULOS['en-0N-…'])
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
  La 1.ª vez: alemán abre el último módulo (el examen); inglés, el primer mazo (`inicial`).
- **Añadir un idioma** (pt, id…): entrada en `idiomas.js` (lang, regex de voces, acento
  preferido, teclas especiales, `ui` = idioma de la interfaz, emblema SVG) + sus archivos
  `data/<xx>/` + líneas en `index.html` y `sw.js`. Si su interfaz no es es/en, añadir
  la tabla de textos en `TX` (engine.js).
- Textos de la interfaz: nunca literales en los drills; usa `tx('clave')` (tablas `TX.es` / `TX.en`).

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
NODE_PATH="$T/node_modules" node tests/e2e.js "<ruta del proyecto>" "$T"   # M1–M3, inicio y los 5 mazos EN (~6 min); llama a e2e-ingles.js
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
2. **Contenido** — Modul 2 HECHO. Modul 3 HECHO (2026-12-08: hobbies/können, Wochentage/Uhrzeit/am-um, Essen). Siguientes: un archivo de datos cada uno.
3. **Pulido** — imágenes, repetición espaciada de verdad (hoy: lo fallado
   vuelve a salir antes), sincronizar progreso entre dispositivos (hoy:
   exportar/importar en la pestaña Progreso).

## Esquema de datos

```js
MODULOS['modul-02'] = {
  prefijo: 'm2',                       // prefijo de TODOS los ids del módulo
  nombreCorto: 'Modul 2 · L4–6',       // botón del selector de módulo
  titulo: 'Repaso Alemán A1.1 — Lektionen 4–6',
  subtitulo: 'Momente A1.1 · Modul 2 · …',
  lecciones: ['Lektion 4 — …', '…'],
  pronombres: ['ich','du','er/es/sie','wir','ihr','sie/Sie'],  // etiquetas del drill de conjugación

  // Flashcards (+ fuente de los drills de artículos y plurales).
  // genero: 'der'|'die'|'das'|null. plural/ejemplo/img/en opcionales.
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

IDs de drills generativos (no los declara el módulo): `<id sustantivo>.art.<nom|akk>.<def|indef|neg>[.pl]`,
`<id sustantivo>.pron`, `<id sustantivo>.plural`, `gen.num.N`, `gen.oir.N`, `gen.precio`, `gen.abc.X`.

Si un módulo necesita un campo que no está, añádelo al esquema y documéntalo
aquí mismo.

## Inglés (data/en/) — cómo es y cómo ampliarlo

Para Sebastian: C2, vivió 6 meses en Colorado y 1 año en **Newcastle (NSW)**; quiere
sonar natural en Australia (posible emigración). No hay libro: el contenido lo escribe
Claude. Reglas:

1. **Todo en inglés** (enunciados, definiciones, tips). Español solo en falsos amigos
   (p. ej. «(asistí a la reunión)»).
2. **Slang con etiqueta honesta** (`uso`): `everyday`, `casual`, `slangy`, `regional`,
   `work`, `crude` ⚠, `dated` (cliché: entenderlo, no usarlo: crikey, strewth, fair dinkum).
   Nada inventado ni de postal turística. Si dice «eso no se dice en Newcastle», se corrige o se quita.
3. **Regional = NSW/Newcastle por defecto** (schooner, cossie, joggers, Knights/NRL), marcando
   las variantes de otros estados.
4. Nada de `<i>` en frases que se leen en voz alta: `sinHtml` borra el contenido de `<i>`. Usa `<b>`.
5. Repo público: nada de apellido ni datos sensibles en los diálogos.

Esquema de un mazo (ids `au.<mazo>.*`, prefijo = `prefijo` del mazo; nunca renumerar):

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

- `IDIOMAS.en.acentos.{au,us}`: `lang`, `preferida`, `cercana`, `favorita` (US: `/^evan/i`, +25 pts),
  `claveVoz` (AU conserva `soltura.voz.en`; US `soltura.voz.en.us`), `prueba`, `aviso`. Acento activo en
  `soltura.acento.en` (por defecto el primero, AU).
- Cabecera (`#acento`, solo si el idioma tiene acentos): «🔊 Accent [🇦🇺 Aussie] [🇺🇸 American]». Cambiarlo
  dice la frase de prueba y vale para todos los 🔊 del inglés (incluido 🎧 Listen). Progress muestra la voz del acento activo.
- `say(texto, 'au'|'us')` / `data-acento` fija el acento de un texto concreto: en ítems con `us`
  (mazo US → AU, flashcards y `pares`) la palabra AU suena australiana y la US, americana, sea cual sea el activo.

Mazos hoy: `en-01-phrasal` (au.pv), `en-02-aussie` (au.oz), `en-03-us-au` (au.us),
`en-04-natural` (au.nat), `en-05-speaking` (au.sp). ~450 ítems. Ideas siguientes si las
pide: workplace/entrevistas, inglés para trámites (lease, Medicare, super, TFN), idioms,
pronunciación AU, preparación PTE/IELTS para la visa.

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
| `progreso` | Automático: resumen, lo que más fallas, exportar/importar | — |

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
3. **Enunciados en español, contenido en alemán.** El usuario piensa en
   español; traducir el enunciado le gasta tiempo que necesita para el alemán.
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
