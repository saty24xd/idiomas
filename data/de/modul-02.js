/* Modul 2 — Momente A1.1, Lektionen 4–6.
   Fuente: fuentes/modul-02/ (capturas del libro). Plurales: forma estándar del diccionario.
   IDs permanentes: nunca los cambies ni los reutilices. */
MODULOS['modul-02'] = {
  idioma: 'de',
  prefijo: 'm2',
  nombreCorto: '2 · Casa y cosas',
  titulo: 'Casa, cosas y oficina',
  subtitulo: 'Muebles y precios, objetos y colores, la oficina · el Akkusativ y el plural.',
  lecciones: ['Lektion 4 — Möbel und Preise', 'Lektion 5 — Gegenstände, Farben, Material', 'Lektion 6 — Büro und Technik'],
  pronombres: ['ich', 'du', 'er/es/sie', 'wir', 'ihr', 'sie/Sie'],

  /* ---------- Vocabulario ---------- */
  vocabulario: {
    'Möbel': [
      { id: 'm2.voc.moebel.bett', emo: '🛏️', de: 'das Bett', es: 'la cama', genero: 'das', plural: 'die Betten', ejemplo: 'Das Bett ist sehr schön.', en: 'bed' },
      { id: 'm2.voc.moebel.bild', emo: '🖼️', de: 'das Bild', es: 'el cuadro / la imagen', genero: 'das', plural: 'die Bilder', ejemplo: 'Das Bild ist so schön!' },
      { id: 'm2.voc.moebel.stuhl', emo: '🪑', de: 'der Stuhl', es: 'la silla', genero: 'der', plural: 'die Stühle', ejemplo: 'Was kostet der Stuhl?', en: 'stool' },
      { id: 'm2.voc.moebel.lampe', ico: 'lampe', de: 'die Lampe', es: 'la lámpara', genero: 'die', plural: 'die Lampen', ejemplo: 'Die Lampe ist zu teuer.', en: 'lamp' },
      { id: 'm2.voc.moebel.sessel', ico: 'sessel', de: 'der Sessel', es: 'el sillón', genero: 'der', plural: 'die Sessel', ejemplo: 'Der Sessel ist wirklich schön.' },
      { id: 'm2.voc.moebel.sofa', emo: '🛋️', de: 'das Sofa', es: 'el sofá', genero: 'das', plural: 'die Sofas', ejemplo: 'Das Sofa ist zu groß.', en: 'sofa' },
      { id: 'm2.voc.moebel.tisch', ico: 'tisch', de: 'der Tisch', es: 'la mesa', genero: 'der', plural: 'die Tische', ejemplo: 'Der Tisch ist aus Holz.' },
      { id: 'm2.voc.moebel.schrank', ico: 'schrank', de: 'der Schrank', es: 'el armario / el ropero', genero: 'der', plural: 'die Schränke', ejemplo: 'Der Schrank ist zu groß.' },
      { id: 'm2.voc.moebel.teppich', ico: 'teppich', de: 'der Teppich', es: 'la alfombra', genero: 'der', plural: 'die Teppiche', ejemplo: 'Der Teppich ist blau.' },
      { id: 'm2.voc.moebel.regal', ico: 'regal', de: 'das Regal', es: 'el estante', genero: 'das', plural: 'die Regale', ejemplo: 'Das Regal ist aus Holz.' },
      { id: 'm2.voc.moebel.zimmer', ico: 'zimmer', de: 'das Zimmer', es: 'la habitación / el cuarto', genero: 'das', plural: 'die Zimmer', ejemplo: 'Ich finde, das Zimmer ist schön.' }
    ],
    'Precios y opinión': [
      { id: 'm2.voc.bewerten.schoen', emo: '😍', de: 'schön', es: 'bonito/a', genero: null, ejemplo: 'Der Stuhl ist so schön!' },
      { id: 'm2.voc.bewerten.teuer', emo: '💎', de: 'teuer', es: 'caro/a', genero: null, ejemplo: 'Die Lampe ist sehr teuer.' },
      { id: 'm2.voc.bewerten.gross', emo: '🐘', de: 'groß', es: 'grande', genero: null, ejemplo: 'Der Schrank ist zu groß.' },
      { id: 'm2.voc.bewerten.klein', emo: '🐁', de: 'klein', es: 'pequeño/a', genero: null, ejemplo: 'Das Zimmer ist zu klein.' },
      { id: 'm2.voc.bewerten.zu', emo: '🥵', de: 'zu …', es: 'demasiado …', genero: null, ejemplo: 'Das Sofa ist zu teuer.', en: 'too' },
      { id: 'm2.voc.bewerten.sehr', emo: '💯', de: 'sehr / wirklich / so', es: 'muy / realmente / tan', genero: null, ejemplo: 'Der Sessel ist wirklich schön.' },
      { id: 'm2.voc.bewerten.nicht-so', emo: '😕', de: 'nicht so …', es: 'no tan …', genero: null, ejemplo: 'Der Tisch ist nicht so schön.' },
      { id: 'm2.voc.bewerten.nur', emo: '☝️', de: 'nur', es: 'solo', genero: null, ejemplo: 'Er kostet nur 19 Euro 99.' },
      { id: 'm2.voc.bewerten.kosten', emo: '💶', de: 'kosten', es: 'costar', genero: null, ejemplo: 'Was kostet der Stuhl?', en: 'to cost' },
      { id: 'm2.voc.bewerten.wie-viel-kostet', emo: '🏷️', lit: '«¿<b>Cuánto</b> cuesta…?» o «¿<b>Qué</b> cuesta…?» (las dos valen)', de: 'Wie viel kostet …? / Was kostet …?', es: '¿Cuánto cuesta …?', genero: null, ejemplo: 'Wie viel kostet das Sofa?' },
      { id: 'm2.voc.bewerten.sonderangebot', emo: '🤑', de: 'das Sonderangebot', es: 'la oferta especial', genero: 'das', plural: 'die Sonderangebote', ejemplo: 'Das ist ein Sonderangebot.' },
      { id: 'm2.voc.bewerten.finde-auch', emo: '🙌', lit: '«Eso <b>encuentro</b> yo también.» (opinar = finden) · EN: I find that too', de: 'Das finde ich auch.', es: 'Yo también lo creo.', genero: null, ejemplo: 'Das Bild ist schön. — Das finde ich auch.' },
      { id: 'm2.voc.bewerten.finde-nicht', emo: '🙅', lit: '«Eso encuentro yo <b>no</b>.» (nicht al final)', de: 'Das finde ich nicht.', es: 'Yo no lo creo.', genero: null, ejemplo: 'Das Regal ist schön. — Das finde ich nicht.' },
      { id: 'm2.voc.bewerten.findest-du', emo: '🤨', lit: '«¿<b>Encuentras</b> tú?» · EN: You reckon?', de: 'Findest du? / Finden Sie?', es: '¿Tú crees? / ¿Usted cree?', genero: null, ejemplo: 'Der Schrank ist zu groß. — Findest du?' }
    ],
    'Objetos': [
      { id: 'm2.voc.objekte.bleistift', emo: '✏️', de: 'der Bleistift', es: 'el lápiz', genero: 'der', plural: 'die Bleistifte', ejemplo: 'Der Bleistift ist aus Holz.' },
      { id: 'm2.voc.objekte.brille', emo: '👓', de: 'die Brille', es: 'los lentes / las gafas (¡singular en alemán!)', genero: 'die', plural: 'die Brillen', ejemplo: 'Die Brille ist aus Metall.' },
      { id: 'm2.voc.objekte.buch', emo: '📕', de: 'das Buch', es: 'el libro', genero: 'das', plural: 'die Bücher', ejemplo: 'Das Buch ist aus Papier.', en: 'book' },
      { id: 'm2.voc.objekte.kamera', emo: '📷', de: 'die Kamera', es: 'la cámara', genero: 'die', plural: 'die Kameras', ejemplo: 'Ist das eine Kamera?', en: 'camera' },
      { id: 'm2.voc.objekte.flasche', emo: '🍾', de: 'die Flasche', es: 'la botella', genero: 'die', plural: 'die Flaschen', ejemplo: 'Die Flasche ist aus Glas.', en: 'flask' },
      { id: 'm2.voc.objekte.kette', emo: '📿', de: 'die Kette', es: 'el collar / la cadena', genero: 'die', plural: 'die Ketten', ejemplo: 'Die Kette ist rot.' },
      { id: 'm2.voc.objekte.kugelschreiber', emo: '🖊️', de: 'der Kugelschreiber', es: 'el lapicero / el bolígrafo', genero: 'der', plural: 'die Kugelschreiber', ejemplo: 'Der Kugelschreiber ist blau.' },
      { id: 'm2.voc.objekte.schluessel', emo: '🔑', de: 'der Schlüssel', es: 'la llave', genero: 'der', plural: 'die Schlüssel', ejemplo: 'Ist das ein Schlüssel?' },
      { id: 'm2.voc.objekte.tasche', emo: '👜', de: 'die Tasche', es: 'la cartera / el bolso', genero: 'die', plural: 'die Taschen', ejemplo: 'Ich packe einen Laptop in meine Tasche.' },
      { id: 'm2.voc.objekte.uhr', emo: '⌚', de: 'die Uhr', es: 'el reloj', genero: 'die', plural: 'die Uhren', ejemplo: 'Die Uhr ist aus Metall.', en: 'hour' },
      { id: 'm2.voc.objekte.handy', emo: '📱', de: 'das Handy', es: 'el celular', genero: 'das', plural: 'die Handys', ejemplo: 'Das Handy ist schwarz.' },
      // Ejercicio 5a "Wie heißt das auf Deutsch?" (el libro da el artículo; el nombre sale del audio)
      { id: 'm2.voc.objekte.feuerzeug', ico: 'feuerzeug', de: 'das Feuerzeug', es: 'el encendedor', genero: 'das', plural: 'die Feuerzeuge', ejemplo: 'Das Feuerzeug ist grün.' },
      { id: 'm2.voc.objekte.geldbeutel', emo: '👛', de: 'der Geldbeutel', es: 'la billetera', genero: 'der', plural: 'die Geldbeutel', ejemplo: 'Der Geldbeutel ist blau.' },
      { id: 'm2.voc.objekte.taschentuch', emo: '🤧', de: 'das Taschentuch', es: 'el pañuelo (de papel)', genero: 'das', plural: 'die Taschentücher', ejemplo: 'Hast du ein Taschentuch?' },
      { id: 'm2.voc.objekte.schirm', emo: '☂️', de: 'der Schirm', es: 'el paraguas', genero: 'der', plural: 'die Schirme', ejemplo: 'Wie schreibt man Schirm? S–C–H–I–R–M.' }
    ],
    'Colores y material': [
      { id: 'm2.voc.farben.weiss', emo: '⬜', de: 'weiß', es: 'blanco', genero: null, ejemplo: 'Die Tastatur ist weiß.', en: 'white' },
      { id: 'm2.voc.farben.gelb', emo: '🟨', de: 'gelb', es: 'amarillo', genero: null, ejemplo: 'Die Lampe ist gelb.', en: 'yellow' },
      { id: 'm2.voc.farben.orange', emo: '🟧', de: 'orange', es: 'naranja', genero: null, ejemplo: 'Die Flasche ist orange.' },
      { id: 'm2.voc.farben.rot', emo: '🟥', de: 'rot', es: 'rojo', genero: null, ejemplo: 'Die Tasche ist rot.', en: 'red' },
      { id: 'm2.voc.farben.gruen', emo: '🟩', de: 'grün', es: 'verde', genero: null, ejemplo: 'Die Flasche ist grün.', en: 'green' },
      { id: 'm2.voc.farben.blau', emo: '🟦', de: 'blau', es: 'azul', genero: null, ejemplo: 'Der Schrank ist blau.', en: 'blue' },
      { id: 'm2.voc.farben.braun', emo: '🟫', de: 'braun', es: 'marrón', genero: null, ejemplo: 'Der Tisch ist braun.', en: 'brown' },
      { id: 'm2.voc.farben.schwarz', emo: '⬛', de: 'schwarz', es: 'negro', genero: null, ejemplo: 'Das Handy ist schwarz.' },
      { id: 'm2.voc.material.holz', emo: '🪵', de: 'das Holz', es: 'la madera', genero: 'das', ejemplo: 'Der Tisch ist aus Holz.' },
      { id: 'm2.voc.material.papier', emo: '📄', de: 'das Papier', es: 'el papel', genero: 'das', ejemplo: 'Das Buch ist aus Papier.', en: 'paper' },
      { id: 'm2.voc.material.metall', emo: '🔩', de: 'das Metall', es: 'el metal', genero: 'das', ejemplo: 'Die Brille ist aus Metall.', en: 'metal' },
      { id: 'm2.voc.material.plastik', emo: '🥤', de: 'das Plastik', es: 'el plástico', genero: 'das', ejemplo: 'Die Flasche ist aus Plastik.', en: 'plastic' },
      { id: 'm2.voc.material.glas', emo: '🥛', de: 'das Glas', es: 'el vidrio', genero: 'das', ejemplo: 'Die Flasche ist aus Glas.', en: 'glass' },
      { id: 'm2.voc.material.aus', emo: '🧱', lit: '«<b>fuera de</b> …» · EN: made <b>out of</b> glass', de: 'aus … (Material)', es: 'de … (material)', genero: null, ejemplo: 'Es ist aus Plastik.' }
    ],
    'Oficina y tecnología': [
      { id: 'm2.voc.buero.laptop', emo: '💻', de: 'der Laptop', es: 'la laptop', genero: 'der', plural: 'die Laptops', ejemplo: 'Ich habe einen Laptop.', en: 'laptop' },
      { id: 'm2.voc.buero.e-mail', emo: '📧', de: 'die E-Mail', es: 'el correo electrónico', genero: 'die', plural: 'die E-Mails', ejemplo: 'Ich habe eine E-Mail.', en: 'e-mail' },
      { id: 'm2.voc.buero.nachricht', emo: '💬', de: 'die Nachricht', es: 'el mensaje', genero: 'die', plural: 'die Nachrichten', ejemplo: 'Ich habe keine Nachricht.' },
      { id: 'm2.voc.buero.passwort', emo: '🔐', de: 'das Passwort', es: 'la contraseña', genero: 'das', plural: 'die Passwörter', ejemplo: 'Wie ist das Passwort?', en: 'password' },
      { id: 'm2.voc.buero.termin', emo: '🗓️', de: 'der Termin', es: 'la cita (de trabajo, médico)', genero: 'der', plural: 'die Termine', ejemplo: 'Ich habe einen Termin.' },
      { id: 'm2.voc.buero.drucker', emo: '🖨️', de: 'der Drucker', es: 'la impresora', genero: 'der', plural: 'die Drucker', ejemplo: 'Wir haben keinen Drucker.' },
      { id: 'm2.voc.buero.maus', emo: '🖱️', de: 'die Maus', es: 'el mouse', genero: 'die', plural: 'die Mäuse', ejemplo: 'Die Maus ist rot.', en: 'mouse' },
      { id: 'm2.voc.buero.computer', emo: '🖥️', de: 'der Computer', es: 'la computadora', genero: 'der', plural: 'die Computer', ejemplo: 'Der Computer ist schwarz.', en: 'computer' },
      { id: 'm2.voc.buero.stift', emo: '🖍️', de: 'der Stift', es: 'el lapicero / el lápiz (en general)', genero: 'der', plural: 'die Stifte', ejemplo: 'Ich packe zwei Stifte in meine Tasche.' },
      { id: 'm2.voc.buero.kalender', emo: '📅', de: 'der Kalender', es: 'el calendario', genero: 'der', plural: 'die Kalender', ejemplo: 'Ich habe keinen Kalender.', en: 'calendar' },
      { id: 'm2.voc.buero.bildschirm', ico: 'bildschirm', de: 'der Bildschirm', es: 'la pantalla', genero: 'der', plural: 'die Bildschirme', ejemplo: 'Der Bildschirm ist zu klein.', en: 'Bild (imagen) + Schirm (pantalla) = screen' },
      { id: 'm2.voc.buero.tablet', ico: 'tablet', de: 'das Tablet', es: 'la tablet', genero: 'das', plural: 'die Tablets', ejemplo: 'Ich habe ein Tablet.', en: 'tablet' },
      { id: 'm2.voc.buero.visitenkarte', emo: '📇', de: 'die Visitenkarte', es: 'la tarjeta de presentación', genero: 'die', plural: 'die Visitenkarten', ejemplo: 'Hier ist meine Visitenkarte.', en: 'visiting card' },
      { id: 'm2.voc.buero.tastatur', emo: '⌨️', de: 'die Tastatur', es: 'el teclado', genero: 'die', plural: 'die Tastaturen', ejemplo: 'Die Tastatur ist schwarz.' }
    ],
    'Teléfono y frases': [
      { id: 'm2.voc.frase.wie-heisst-das', emo: '❓', lit: '«¿<b>Cómo se llama</b> eso en alemán?»', de: 'Wie heißt das auf Deutsch?', es: '¿Cómo se dice eso en alemán?', genero: null, ejemplo: 'Entschuldigung, wie heißt das auf Deutsch?' },
      { id: 'm2.voc.frase.ich-weiss-nicht', emo: '🤷', lit: '«Yo sé <b>no</b>.» (nicht va detrás del verbo)', de: 'Ich weiß nicht.', es: 'No sé.', genero: null, ejemplo: 'Wie heißt das auf Deutsch? — Ich weiß nicht.' },
      { id: 'm2.voc.frase.wie-schreibt-man', emo: '✍️', lit: '«¿Cómo escribe <b>uno</b> …?» (man = uno) · EN: How does one write …?', de: 'Wie schreibt man …?', es: '¿Cómo se escribe …?', genero: null, ejemplo: 'Wie schreibt man Schirm?' },
      { id: 'm2.voc.frase.was-ist-das', emo: '👉', de: 'Was ist das?', es: '¿Qué es eso?', genero: null, ejemplo: 'Was ist das? — Das ist ein Feuerzeug.' },
      { id: 'm2.voc.frase.ist-das-ein', emo: '🔍', de: 'Ist das ein/eine …?', es: '¿Es eso un/una …?', genero: null, ejemplo: 'Ist das eine Kamera? — Nein, das ist keine Kamera.' },
      { id: 'm2.voc.frase.email-adresse', emo: '📧', lit: '«¿<b>Cómo</b> es tu correo?» (datos: correo, contraseña… → <b>Wie</b> ist…?)', de: 'Wie ist deine E-Mail-Adresse?', es: '¿Cuál es tu correo electrónico?', genero: null, ejemplo: 'M-A-R-I-A Unterstrich 87 ät gmail Punkt com.' },
      { id: 'm2.voc.frase.unterstrich', emo: '🔣', de: 'Unterstrich · Punkt · ät', es: '_ guion bajo · . punto · @ arroba', genero: null, ejemplo: 'maria_87@gmail.com' },
      { id: 'm2.voc.frase.danke', emo: '🙏', de: 'Dankeschön. / Vielen Dank.', es: 'Muchas gracias.', genero: null, ejemplo: 'Vielen Dank! — Bitteschön.' },
      { id: 'm2.voc.frase.bitte', emo: '😊', lit: '«Por favor-bonito» · «Muy con gusto» · «<b>Ningún</b> problema» (EN: no problem)', de: 'Bitteschön. / Sehr gern. / Kein Problem.', es: 'De nada. / Con gusto. / No hay problema.', genero: null, ejemplo: 'Danke! — Kein Problem.' },
      { id: 'm2.voc.frase.einen-moment', emo: '✋', de: 'Einen Moment bitte.', es: 'Un momento, por favor.', genero: null, ejemplo: 'Einen Moment bitte. Herr Klein ist leider nicht da.' },
      { id: 'm2.voc.frase.was-kann-ich-tun', emo: '💁', lit: '«¿<b>Qué</b> puedo hacer por usted?»', de: 'Was kann ich für Sie tun?', es: '¿En qué puedo ayudarle?', genero: null, ejemplo: 'Guten Tag, Frau Weber. Was kann ich für Sie tun?' },
      { id: 'm2.voc.frase.ist-da', emo: '📞', lit: '«¿Está el señor … <b>ahí</b>?» (da al final) · EN: Is Mr … there?', de: 'Ist Herr / Frau … da?', es: '¿Está el señor / la señora …?', genero: null, ejemplo: 'Guten Tag! Ist Frau Weber da?' },
      { id: 'm2.voc.frase.leider-nicht-da', emo: '🚫', lit: '«… está lamentablemente <b>no ahí</b>.»', de: '… ist leider nicht da.', es: 'Lamentablemente … no está.', genero: null, ejemplo: 'Herr Klein ist leider nicht da.' },
      { id: 'm2.voc.frase.hier-ist', emo: '☎️', lit: '«Aquí <b>es</b> …» · EN: It\'s … / This is … (al teléfono)', de: 'Hier ist … / Mein Name ist …', es: 'Habla … / Mi nombre es … (al teléfono)', genero: null, ejemplo: 'Hallo, hier ist Sebastián.' },
      { id: 'm2.voc.frase.auf-wiederhoeren', emo: '📴', lit: '«¡Hasta volver a <b>oírnos</b>!» (Wieder-sehen = vernos)', de: 'Auf Wiederhören!', es: 'Adiós (¡solo por teléfono!)', genero: null, ejemplo: 'Vielen Dank. Auf Wiederhören!' }
    ]
  },

  /* ---------- Conjugación ---------- */
  verbos: {
    'sehen':     { id: 'm2.verb.sehen', formas: ['sehe', 'siehst', 'sieht', 'sehen', 'seht', 'sehen'], grupo: 'vokalwechsel', trampas: [1, 2],
                   tip: 'Cambio e→ie solo en du y er/es/sie: du s<b>ie</b>hst, er s<b>ie</b>ht. Pero ihr seht.' },
    'finden':    { id: 'm2.verb.finden', formas: ['finde', 'findest', 'findet', 'finden', 'findet', 'finden'], grupo: 'e-extra', trampas: [1, 2, 4],
                   tip: 'Raíz en -d → -e- extra en du, er/es/sie, ihr (como arbeiten): find<b>e</b>st, find<b>e</b>t.' },
    'packen':    { id: 'm2.verb.packen', formas: ['packe', 'packst', 'packt', 'packen', 'packt', 'packen'], grupo: 'regulares' },
    'schreiben': { id: 'm2.verb.schreiben', formas: ['schreibe', 'schreibst', 'schreibt', 'schreiben', 'schreibt', 'schreiben'], grupo: 'regulares' },
    'haben':     { id: 'm2.verb.haben', formas: ['habe', 'hast', 'hat', 'haben', 'habt', 'haben'], grupo: 'repaso',
                   tip: 'haben + Akkusativ: Ich habe einen Termin / eine Brille / ein Handy.' }
  },

  /* ---------- Constructor de frases ---------- */
  frases: [
    { id: 'm2.frase.wie-viel-kostet-der-stuhl', es: '¿Cuánto cuesta la silla?', de: 'Wie viel kostet der Stuhl?', foco: 'preise' },
    { id: 'm2.frase.was-kostet-das-sofa', lit: '«¿<b>Qué</b> cuesta el sofá?» (Was kostet = Wie viel kostet)', es: '¿Cuánto cuesta el sofá?', de: 'Was kostet das Sofa?', foco: 'preise' },
    { id: 'm2.frase.er-kostet-nur', lit: '«<b>Él</b> cuesta solo 19,99 €» (der Stuhl → <b>er</b>: las cosas son él/ella/ello)', es: '(La silla) cuesta solo 19,99 €.', de: 'Er kostet nur 19 Euro 99.', foco: 'preise', tip: 'der Stuhl → er. El pronombre sigue al artículo.' },
    { id: 'm2.frase.sonderangebot', lit: '«<b>Eso</b> es una oferta especial.»', es: 'Es una oferta especial.', de: 'Das ist ein Sonderangebot.', foco: 'preise' },
    { id: 'm2.frase.stuhl-wirklich-schoen', es: 'La silla es realmente bonita.', de: 'Der Stuhl ist wirklich schön.', foco: 'bewerten' },
    { id: 'm2.frase.schrank-zu-gross', es: 'El armario es demasiado grande.', de: 'Der Schrank ist zu groß.', foco: 'bewerten', tip: 'zu = demasiado (algo negativo). sehr = muy.' },
    { id: 'm2.frase.ich-finde-zimmer-schoen', lit: '«<b>Encuentro</b>, la habitación es bonita.» (opinar = finden, sin «que»)', es: 'Creo que la habitación es bonita.', de: 'Ich finde, das Zimmer ist schön.', foco: 'bewerten' },
    { id: 'm2.frase.das-finde-ich-auch', lit: '«Eso <b>encuentro</b> yo también.» · EN: I find that too', es: 'Yo también lo creo.', de: 'Das finde ich auch.', foco: 'bewerten', tip: 'El verbo va 2.º: Das (1) finde (2) ich auch.' },
    { id: 'm2.frase.das-finde-ich-nicht', lit: '«Eso encuentro yo <b>no</b>.»', es: 'Yo no lo creo.', de: 'Das finde ich nicht.', foco: 'bewerten' },
    { id: 'm2.frase.wie-heisst-das-auf-deutsch', lit: '«¿<b>Cómo se llama</b> eso en alemán?»', es: '¿Cómo se dice eso en alemán?', de: 'Wie heißt das auf Deutsch?', foco: 'woerter' },
    { id: 'm2.frase.wie-schreibt-man-schirm', lit: '«¿Cómo escribe <b>uno</b> «Schirm»?» (man = uno)', es: '¿Cómo se escribe «Schirm»?', de: 'Wie schreibt man Schirm?', foco: 'woerter' },
    { id: 'm2.frase.ist-das-ein-schluessel', es: '¿Es eso una llave?', de: 'Ist das ein Schlüssel?', foco: 'woerter' },
    { id: 'm2.frase.keine-kamera', lit: '«No, eso es <b>ninguna</b> cámara.» (no es un/una → <b>kein/keine</b>)', es: 'No, no es una cámara.', de: 'Nein, das ist keine Kamera.', foco: 'woerter', tip: 'Con sustantivo se niega con kein/keine, no con nicht.' },
    { id: 'm2.frase.flasche-aus-glas', lit: '«La botella es <b>fuera de</b> vidrio.» · EN: made out of glass', es: 'La botella es de vidrio.', de: 'Die Flasche ist aus Glas.', foco: 'material', tip: 'Material = aus (no von).' },
    { id: 'm2.frase.siehst-du-die-lampe', lit: '«¿<b>Ves tú</b> la lámpara?» (verbo 1.º + pronombre)', es: '¿Ves la lámpara?', de: 'Siehst du die Lampe?', foco: 'akkusativ' },
    { id: 'm2.frase.er-sieht-ein-bild', es: 'Él ve un cuadro.', de: 'Er sieht ein Bild.', foco: 'akkusativ' },
    { id: 'm2.frase.ich-habe-einen-termin', es: 'Tengo una cita.', de: 'Ich habe einen Termin.', foco: 'akkusativ', tip: 'der Termin → Akkusativ: einen Termin.' },
    { id: 'm2.frase.keinen-drucker', lit: '«Tengo <b>ninguna</b> impresora.» (no tengo un X → habe <b>kein</b> X) · EN: I\'ve got no printer', es: 'No tengo impresora.', de: 'Ich habe keinen Drucker.', foco: 'akkusativ', tip: 'der Drucker → Akkusativ negativo: keinen.' },
    { id: 'm2.frase.das-sind-termine', lit: '«<b>Eso son</b> citas.»', es: 'Son citas.', de: 'Das sind Termine.', foco: 'plural', tip: 'Plural indefinido: sin artículo.' },
    { id: 'm2.frase.ich-packe-laptop', es: 'Meto una laptop en mi cartera.', de: 'Ich packe einen Laptop in meine Tasche.', foco: 'akkusativ' },
    { id: 'm2.frase.email-adresse', lit: '«¿<b>Cómo</b> es tu correo?» (datos: correo, contraseña… → <b>Wie</b> ist…?)', es: '¿Cuál es tu correo electrónico?', de: 'Wie ist deine E-Mail-Adresse?', foco: 'telefon' },
    { id: 'm2.frase.einen-moment-bitte', es: 'Un momento, por favor.', de: 'Einen Moment bitte.', foco: 'telefon' },
    { id: 'm2.frase.ist-frau-weber-da', lit: '«¿Está la señora Weber <b>ahí</b>?» (da al final)', es: '¿Está la señora Weber?', de: 'Ist Frau Weber da?', foco: 'telefon' },
    { id: 'm2.frase.was-kann-ich-fuer-sie-tun', lit: '«¿<b>Qué</b> puedo hacer por usted?»', es: '¿En qué puedo ayudarle?', de: 'Was kann ich für Sie tun?', foco: 'telefon' },
    { id: 'm2.frase.leider-nicht-da', lit: '«El señor Klein está lamentablemente <b>no ahí</b>.»', es: 'El señor Klein lamentablemente no está.', de: 'Herr Klein ist leider nicht da.', foco: 'telefon' }
  ],

  /* ---------- Opción múltiple: situaciones ---------- */
  situaciones: [
    { id: 'm2.sit.telefon-annehmen', pregunta: 'Contestas el teléfono en tu trabajo (empresa HotSped).', correcta: 'HotSped, Weber, guten Tag.', distractores: ['Hallo, wer bist du?', 'Auf Wiederhören!'], tip: 'En la oficina: empresa + apellido + saludo.' },
    { id: 'm2.sit.ist-frau-da', pregunta: 'Llamas y preguntas por la señora Weber.', correcta: 'Ist Frau Weber da?', distractores: ['Wer ist Frau Weber?', 'Wie heißt Frau Weber?'], tip: '«Ist … da?» = ¿está …?' },
    { id: 'm2.sit.hilfe', pregunta: 'Contestas en la oficina y ofreces ayuda.', correcta: 'Was kann ich für Sie tun?', distractores: ['Was machst du beruflich?', 'Wie geht es dir?'] },
    { id: 'm2.sit.nicht-da', pregunta: 'La persona que buscan no está.', correcta: 'Einen Moment bitte. Herr Klein ist leider nicht da.', distractores: ['Einen Moment bitte. Herr Klein ist nicht so gut.', 'Herr Klein ist zu klein.'] },
    { id: 'm2.sit.wiederhoeren', pregunta: 'Terminas una llamada formal.', correcta: 'Auf Wiederhören!', distractores: ['Auf Wiedersehen!', 'Tschüs!'], tip: 'Por teléfono no os veis → Wieder<b>hören</b> (oír), no Wieder<b>sehen</b> (ver).' },
    { id: 'm2.sit.bitteschoen', pregunta: 'Te dicen «Vielen Dank!». Respondes:', correcta: 'Bitteschön.', distractores: ['Dankeschön.', 'Entschuldigung.'] },
    { id: 'm2.sit.nicht-verstanden', pregunta: 'No entendiste lo que te dijeron.', correcta: 'Wie bitte? Noch einmal, bitte.', distractores: ['Ich weiß nicht.', 'Das finde ich nicht.'] },
    { id: 'm2.sit.wie-heisst-das', pregunta: 'Señalas un objeto y no sabes cómo se dice en alemán.', correcta: 'Entschuldigung, wie heißt das auf Deutsch?', distractores: ['Entschuldigung, wie heißt du?', 'Entschuldigung, wer ist das?'] },
    { id: 'm2.sit.was-wer', pregunta: 'Quieres saber qué es una cosa.', correcta: 'Was ist das?', distractores: ['Wer ist das?', 'Wie ist das?'], tip: 'Was = qué (cosa). Wer = quién (persona).' },
    { id: 'm2.sit.preis', pregunta: 'Quieres saber cuánto cuesta la silla.', correcta: 'Wie viel kostet der Stuhl?', distractores: ['Wie kostet der Stuhl?', 'Wie viel ist der Stuhl alt?'], tip: 'Precio: «Wie viel kostet …?» o «Was kostet …?».' },
    { id: 'm2.sit.zustimmen', pregunta: 'Tu amigo dice «Das Sofa ist schön». Estás de acuerdo.', correcta: 'Das finde ich auch.', distractores: ['Das finde ich nicht.', 'Findest du?'] },
    { id: 'm2.sit.widersprechen', pregunta: 'Tu amigo dice «Das Regal ist schön». NO estás de acuerdo.', correcta: 'Das finde ich nicht.', distractores: ['Das finde ich auch.', 'Das ist ein Sonderangebot.'] },
    { id: 'm2.sit.findest-du', pregunta: 'Tu amigo dice «Der Schrank ist zu groß». Dudas: «¿Tú crees?»', correcta: 'Findest du?', distractores: ['Finden Sie?', 'Siehst du?'], tip: 'Amigo → du: Findest du? (con la profesora: Finden Sie?)' },
    { id: 'm2.sit.zu-gross', pregunta: 'El armario no entra en tu cuarto: es DEMASIADO grande.', correcta: 'Der Schrank ist zu groß.', distractores: ['Der Schrank ist sehr groß.', 'Der Schrank ist so klein.'], tip: '<b>zu</b> = demasiado (problema). <b>sehr</b> = muy (solo intensifica).' },
    { id: 'm2.sit.sonderangebot', pregunta: 'La lámpara cuesta solo 9,99 €. Es una oferta.', correcta: 'Das ist ein Sonderangebot.', distractores: ['Das ist eine Sonderangebot.', 'Das ist einen Sonderangebot.'], tip: 'das Sonderangebot → ein (neutro, nominativo).' },
    { id: 'm2.sit.aus-glas', pregunta: 'Preguntas si la botella es de vidrio.', correcta: 'Ist die Flasche aus Glas?', distractores: ['Ist die Flasche von Glas?', 'Ist die Flasche Glas aus?'], tip: 'Material: <b>aus</b> (no von).' },
    { id: 'm2.sit.keine-kamera', pregunta: 'Te preguntan «Ist das eine Kamera?». No, es un celular.', correcta: 'Nein, das ist keine Kamera. Das ist ein Handy.', distractores: ['Nein, das ist nicht Kamera. Das ist ein Handy.', 'Nein, das ist keine Kamera. Das ist eine Handy.'], tip: 'Sustantivo → <b>kein/keine</b>, no nicht. das Handy → ein.' },
    { id: 'm2.sit.email', pregunta: 'Dictas el correo maria_87@gmail.com', correcta: 'M-A-R-I-A Unterstrich 87 ät gmail Punkt com', distractores: ['M-A-R-I-A Punkt 87 ät gmail Unterstrich com', 'M-A-R-I-A Unterstrich 87 Punkt gmail ät com'], tip: '_ = Unterstrich · . = Punkt · @ = ät' },
    { id: 'm2.sit.pronomen-brille', pregunta: '«Wie findest du die Brille?» — «___ ist schön.»', correcta: 'Sie', distractores: ['Er', 'Es'], tip: 'die Brille → sie, aunque en español sean «los lentes».' },
    { id: 'm2.sit.pronomen-handy', pregunta: '«Was kostet das Handy?» — «___ kostet 199 Euro.»', correcta: 'Es', distractores: ['Er', 'Sie'], tip: 'das Handy → es.' }
  ],

  /* ---------- Speaking ---------- */
  speaking: {
    fichaTitulo: 'Tu ficha — tus cosas y tu cuarto',
    fichaNota: 'Frases tuyas para hablar de tus cosas con Akkusativ. Ajusta lo que no cuadre y apréndelas en voz alta.',
    ficha: [
      'Mein Zimmer ist <b>klein</b>, aber <b>schön</b>.',
      'Ich habe <b>ein Bett</b>, <b>einen Tisch</b>, <b>einen Stuhl</b> und <b>ein Regal</b>.',
      'Ich habe <b>keinen Sessel</b> und <b>kein Sofa</b>.',
      'Ich habe <b>einen Laptop</b>. <b>Er</b> ist schwarz und aus Metall.',
      'Mein Handy ist <b>schwarz</b>. <b>Es</b> ist nicht so teuer.',
      'Ich packe <b>einen Laptop</b>, <b>zwei Stifte</b> und <b>eine Brille</b> in meine Tasche.'
    ],
    aviso: '<b>Las dos que te delatan:</b> masculino en acusativo → <b>einen / keinen / den</b> (Ich habe <b>einen</b> Laptop). Y el pronombre va por el artículo: der Laptop → <b>er</b>, das Handy → <b>es</b>, die Brille → <b>sie</b>.',
    dialogoNota: 'Elige «Ensayo» para tapar tu rol: dices la línea en voz alta y luego la destapas para comprobar.',
    dialogos: [
      { titulo: 'Parte 1 — en la tienda de muebles (precios y opinión)', lineas: [
        { rol: 'A', linea: 'Guten Tag! Wie viel kostet der Stuhl?' },
        { rol: 'B', linea: 'Er kostet nur 19 Euro 99. Das ist ein Sonderangebot.' },
        { rol: 'A', linea: 'Der Stuhl ist wirklich schön! Und was kostet das Sofa?' },
        { rol: 'B', linea: 'Das Sofa kostet 450 Euro.' },
        { rol: 'A', linea: 'Oh, das Sofa ist zu teuer. Und der Schrank ist zu groß.' },
        { rol: 'B', linea: 'Findest du? Das finde ich nicht.' },
        { rol: 'A', linea: 'Ich finde, die Lampe ist schön.' },
        { rol: 'B', linea: 'Das finde ich auch.' } ] },
      { titulo: 'Parte 2 — ¿qué es eso? (objetos, material, color)', lineas: [
        { rol: 'A', linea: 'Entschuldigung, was ist das?' },
        { rol: 'B', linea: 'Das ist ein Feuerzeug.' },
        { rol: 'A', linea: 'Und wie heißt das auf Deutsch?' },
        { rol: 'B', linea: 'Ich weiß nicht. … Ah, das ist ein Schirm.' },
        { rol: 'A', linea: 'Wie schreibt man Schirm?' },
        { rol: 'B', linea: 'S – C – H – I – R – M.' },
        { rol: 'A', linea: 'Ist das eine Kamera?' },
        { rol: 'B', linea: 'Nein, das ist keine Kamera. Das ist ein Handy.' },
        { rol: 'A', linea: 'Ist die Flasche aus Plastik?' },
        { rol: 'B', linea: 'Nein, sie ist aus Glas. Sie ist grün.' } ] },
      { titulo: 'Parte 3 — al teléfono', lineas: [
        { rol: 'A', linea: 'HotSped, Weber, guten Tag.' },
        { rol: 'B', linea: 'Guten Tag, Frau Weber. Hier ist Sebastián. Ist Herr Klein da?' },
        { rol: 'A', linea: 'Einen Moment bitte. … Herr Klein ist leider nicht da. Was kann ich für Sie tun?' },
        { rol: 'B', linea: 'Wie ist die E-Mail-Adresse, bitte?' },
        { rol: 'A', linea: 'K-L-E-I-N ät hotsped Punkt de.' },
        { rol: 'B', linea: 'Wie bitte? Noch einmal, bitte.' },
        { rol: 'A', linea: 'K-L-E-I-N ät hotsped Punkt de.' },
        { rol: 'B', linea: 'Vielen Dank! Auf Wiederhören.' },
        { rol: 'A', linea: 'Sehr gern. Auf Wiederhören!' } ] },
      { titulo: 'Parte 4 — juego: «Ich packe … in meine Tasche»', lineas: [
        { rol: 'A', linea: 'Ich packe einen Laptop in meine Tasche.' },
        { rol: 'B', linea: 'Ich packe einen Laptop und zwei Stifte in meine Tasche.' },
        { rol: 'A', linea: 'Ich packe einen Laptop, zwei Stifte und eine Brille in meine Tasche.' },
        { rol: 'B', linea: 'Ich packe einen Laptop, zwei Stifte, eine Brille und ein Handy in meine Tasche.' } ] }
    ],
    rescateNota: 'Si te quedas en blanco, estas te salvan y además <b>suman puntos</b>.',
    rescate: [
      { de: 'Wie bitte? / Noch einmal, bitte.', lit: '«¿Cómo, por favor? / <b>Todavía una vez</b>, por favor.» · EN: once more', es: '¿Cómo? / Otra vez, por favor.' },
      { de: 'Entschuldigung, wie heißt das auf Deutsch?', lit: '«Perdón, ¿<b>cómo se llama</b> eso en alemán?»', es: 'Perdón, ¿cómo se dice eso en alemán?' },
      { de: 'Ich weiß nicht.', lit: '«Yo sé <b>no</b>.»', es: 'No sé.' },
      { de: 'Wie schreibt man das?', lit: '«¿Cómo escribe <b>uno</b> eso?» (man = uno)', es: '¿Cómo se escribe?' },
      { de: 'Einen Moment bitte.', es: 'Un momento, por favor.' },
      { de: 'Vielen Dank! — Bitteschön. / Kein Problem.', lit: '«¡Muchas gracias! — Por favor-bonito. / <b>Ningún</b> problema.»', es: '¡Muchas gracias! — De nada. / No hay problema.' },
      { de: 'Findest du? / Finden Sie?', lit: '«¿<b>Encuentras</b> tú?» · EN: You reckon?', es: '¿Tú crees? / ¿Usted cree?' }
    ],
    promptIA: 'Eres mi profesor de alemán. Estoy en nivel A1.1 (Momente A1.1, Lektionen 4-6). Mañana tengo un examen.\n\nTemas permitidos SOLO: muebles (Bett, Bild, Stuhl, Lampe, Sessel, Sofa, Tisch, Schrank, Teppich, Regal, Zimmer), precios y opinar (Wie viel kostet...? zu teuer, sehr schön, Das finde ich auch/nicht, Findest du?), objetos (Bleistift, Brille, Buch, Kamera, Flasche, Kette, Kugelschreiber, Schlüssel, Tasche, Uhr, Handy, Feuerzeug, Geldbeutel, Taschentuch, Schirm), colores y materiales (aus Holz/Papier/Metall/Plastik/Glas), oficina y tecnología (Laptop, E-Mail, Nachricht, Passwort, Termin, Drucker, Maus, Computer, Stift, Kalender, Bildschirm, Tablet, Visitenkarte, Tastatur), preguntar palabras (Wie heißt das auf Deutsch? Wie schreibt man...?), dictar un e-mail, llamadas de teléfono (Ist Herr ... da? Einen Moment bitte. Auf Wiederhören), números hasta 1.000.000 y precios.\n\nGramática: artículo definido, indefinido y negativo (der/ein/kein) en Nominativ y Akkusativ, plural de los sustantivos, pronombres er/es/sie, verbo sehen (du siehst, er sieht).\n\nNO uses nada fuera de ese nivel: nada de Perfekt, nada de Dativ, nada de modales.\n\nHaz esto: hazme una pregunta a la vez y espera mi respuesta. Muchas preguntas deben obligarme a usar el Akkusativ (Was hast du in deiner Tasche? Hast du einen Drucker?) y el plural. Corrige cada error mío inmediatamente, explícame el porqué en español en una línea (sobre todo el artículo: caso y género), y sigue. De vez en cuando haz un roleplay corto: tienda de muebles o llamada de teléfono. Empieza ya.'
  },

  /* ---------- Chuleta ---------- */
  /* Escenas de la chuleta visual (visual.js), con frases de la unidad. lineas: [1 = tú / 0 = la otra persona, alemán, español]. */
  escenas: [
    { emo: "🛋️", lugar: "En la mueblería", decor: "🛋️ 🪑 🛏️ 🖼️", otro: "👩‍💼", voz: 'f', lineas: [
      [1, "Guten Tag! Wie viel kostet der Stuhl?", "¡Buenos días! ¿Cuánto cuesta la silla?"],
      [0, "Er kostet nur 19 Euro 99. Das ist ein Sonderangebot.", "Cuesta solo 19,99 €. Es una oferta."],
      [1, "Der Stuhl ist wirklich schön! Und was kostet das Sofa?", "¡La silla es muy bonita! ¿Y cuánto cuesta el sofá?"],
      [0, "Das Sofa kostet 450 Euro.", "El sofá cuesta 450 euros."],
      [1, "Oh, das Sofa ist zu teuer.", "Uy, el sofá es demasiado caro."],
      [0, "Finden Sie? Das finde ich nicht.", "¿Usted cree? Yo no lo creo."]
    ] },
    { emo: "❓", lugar: "¿Qué es eso?", decor: "👓 📷 🔑 ☂️", otro: "👩", voz: 'f', lineas: [
      [1, "Entschuldigung, was ist das?", "Perdón, ¿qué es eso?"],
      [0, "Das ist ein Schirm.", "Eso es un paraguas."],
      [1, "Wie schreibt man Schirm?", "¿Cómo se escribe «Schirm»?"],
      [0, "S – C – H – I – R – M.", "S – C – H – I – R – M."],
      [1, "Ist das eine Kamera?", "¿Eso es una cámara?"],
      [0, "Nein, das ist keine Kamera. Das ist ein Handy.", "No, eso no es una cámara. Es un celular."],
      [1, "Vielen Dank!", "¡Muchas gracias!"],
      [0, "Kein Problem.", "No hay problema."]
    ] },
    { emo: "📞", lugar: "Al teléfono", decor: "☎️ 🏢 📇 📧", otro: "👩‍💼", voz: 'f', lineas: [
      [0, "Weber, guten Tag.", "Weber, buenos días."],
      [1, "Guten Tag, Frau Weber. Hier ist Sebastián. Ist Herr Klein da?", "Buenos días, señora Weber. Habla Sebastián. ¿Está el señor Klein?"],
      [0, "Einen Moment bitte. Herr Klein ist leider nicht da.", "Un momento, por favor. Lamentablemente no está."],
      [1, "Wie ist die E-Mail-Adresse, bitte?", "¿Cuál es el correo, por favor?"],
      [0, "Klein, ät, hotsped, Punkt, de.", "klein@hotsped.de"],
      [1, "Vielen Dank! Auf Wiederhören.", "¡Muchas gracias! Adiós."],
      [0, "Sehr gern. Auf Wiederhören!", "Con gusto. ¡Adiós!"]
    ] },
    { emo: "🎒", lugar: "Hago mi maleta", decor: "💻 🖊️ 👓 📱", otro: "👩", voz: 'f', lineas: [
      [0, "Ich packe einen Laptop in meine Tasche.", "Meto una laptop en mi bolso."],
      [1, "Ich packe einen Laptop und zwei Stifte in meine Tasche.", "Meto una laptop y dos lapiceros en mi bolso."],
      [0, "Ich packe einen Laptop, zwei Stifte und eine Brille in meine Tasche.", "Meto una laptop, dos lapiceros y unos lentes en mi bolso."],
      [1, "Ich packe einen Laptop, zwei Stifte, eine Brille und ein Handy in meine Tasche.", "Meto una laptop, dos lapiceros, unos lentes y un celular en mi bolso."]
    ] }
  ],

  chuleta: [
    { titulo: 'Artículos: Nominativ y Akkusativ', html:
      '<table><tr><th></th><th></th><th>definido</th><th>indefinido</th><th>negativo</th></tr>' +
      '<tr><td class="pr" rowspan="4"><b>Nom.</b><br>Das ist… / sujeto</td><td class="der">m</td><td>der</td><td>ein</td><td>kein</td></tr>' +
      '<tr><td class="das">n</td><td>das</td><td>ein</td><td>kein</td></tr>' +
      '<tr><td class="die">f</td><td>die</td><td>eine</td><td>keine</td></tr>' +
      '<tr><td class="pl">pl</td><td>die</td><td>—</td><td>keine</td></tr>' +
      '<tr><td class="pr" rowspan="4"><b>Akk.</b><br>Ich habe… / Ich sehe…</td><td class="der">m</td><td><b class="hl">den</b></td><td><b class="hl">einen</b></td><td><b class="hl">keinen</b></td></tr>' +
      '<tr><td class="das">n</td><td>das</td><td>ein</td><td>kein</td></tr>' +
      '<tr><td class="die">f</td><td>die</td><td>eine</td><td>keine</td></tr>' +
      '<tr><td class="pl">pl</td><td>die</td><td>—</td><td>keine</td></tr></table>' +
      '<p class="note" style="margin:6px 0 0">Solo cambia el <b>masculino</b> en acusativo: <b>-en</b>. Todo lo demás es igual que en nominativo.<br>Acusativo = el objeto directo (lo que tienes, ves, buscas, metes en la bolsa).</p>' },
    { titulo: 'Plural: los 5 tipos', html:
      '<table><tr><th>tipo</th><th>singular</th><th>plural</th></tr>' +
      '<tr><td class="pr">-(e)n</td><td><span class="die">die</span> Nachricht</td><td><span class="pl">die</span> Nachricht<b class="hl">en</b></td></tr>' +
      '<tr><td class="pr">-s</td><td><span class="der">der</span> Laptop</td><td><span class="pl">die</span> Laptop<b class="hl">s</b></td></tr>' +
      '<tr><td class="pr">-e / ¨e</td><td><span class="die">die</span> Maus</td><td><span class="pl">die</span> M<b class="hl">ä</b>us<b class="hl">e</b></td></tr>' +
      '<tr><td class="pr">-er / ¨er</td><td><span class="das">das</span> Passwort</td><td><span class="pl">die</span> Passw<b class="hl">ö</b>rt<b class="hl">er</b></td></tr>' +
      '<tr><td class="pr">- / ¨</td><td><span class="der">der</span> Drucker</td><td><span class="pl">die</span> Drucker</td></tr></table>' +
      '<p class="note" style="margin:6px 0 0">El artículo plural es <b>siempre die</b>. Pistas: femeninos → casi siempre <b>-(e)n</b>. Extranjeras/en vocal → <b>-s</b>. Masculinos en -er/-el → <b>no cambian</b>. Pero no hay regla segura: apréndelo con la palabra.</p>' },
    { titulo: 'Pronombres er / es / sie', html:
      '<table><tr><th>artículo</th><th>pronombre</th><th>ejemplo</th></tr>' +
      '<tr><td><span class="der">der</span> Stuhl</td><td><b>er</b></td><td>Was kostet der Stuhl? — <b>Er</b> kostet 20 Euro.</td></tr>' +
      '<tr><td><span class="das">das</span> Bett</td><td><b>es</b></td><td>Das Bett ist schön. <b>Es</b> ist aus Holz.</td></tr>' +
      '<tr><td><span class="die">die</span> Lampe</td><td><b>sie</b></td><td>Die Lampe ist schön. <b>Sie</b> ist gelb.</td></tr></table>' +
      '<p class="note" style="margin:6px 0 0">Va por el artículo, no por la cosa: <i>die Brille → sie</i> (aunque en español sean «los lentes»).</p>' },
    { titulo: 'sehen · finden · aus', html:
      '<table><tr><th></th><th>sehen</th><th>finden</th></tr>' +
      '<tr><td class="pr">ich</td><td>sehe</td><td>finde</td></tr>' +
      '<tr><td class="pr">du</td><td><b class="hl">siehst</b></td><td><b class="hl">findest</b></td></tr>' +
      '<tr><td class="pr">er/es/sie</td><td><b class="hl">sieht</b></td><td><b class="hl">findet</b></td></tr>' +
      '<tr><td class="pr">wir</td><td>sehen</td><td>finden</td></tr>' +
      '<tr><td class="pr">ihr</td><td>seht</td><td><b class="hl">findet</b></td></tr>' +
      '<tr><td class="pr">sie/Sie</td><td>sehen</td><td>finden</td></tr></table>' +
      '<p class="note" style="margin:6px 0 0"><b>Material con aus:</b> Die Flasche ist <b>aus</b> Plastik/Glas. Die Brille ist <b>aus</b> Metall. (Nunca <s>von</s>.)<br><b>Colores:</b> weiß · gelb · orange · rot · grün · blau · braun · schwarz.</p>' },
    { titulo: 'Números grandes y precios', html:
      '<ul><li><b>100</b> (ein)hundert · <b>200</b> zweihundert · <b>1000</b> (ein)tausend · <b>10 000</b> zehntausend · <b>1 000 000</b> eine Million</li>' +
      '<li>Todo junto y en orden: <b>452</b> = vier·hundert·zwei·und·fünfzig</li>' +
      '<li><b>210 000</b> = zwei·hundert·zehn·tausend · <b>430 000</b> = vier·hundert·dreißig·tausend</li>' +
      '<li>Precio: <b>19,99 €</b> = neunzehn Euro neunundneunzig · <b>1,50 €</b> = <b class="hl">ein</b> Euro fünfzig</li></ul>' },
    { titulo: 'Frases para cada momento', html:
      '<table>' +
      '<tr><td class="pr">precio</td><td>Wie viel / Was kostet der Stuhl? — Er kostet (nur) 19 Euro 99. Das ist ein Sonderangebot.</td></tr>' +
      '<tr><td class="pr">opinar</td><td>Der Stuhl ist (so/sehr/wirklich/nicht so) schön/teuer. — Das finde ich auch. / Das finde ich nicht. · Ich finde, das Zimmer ist schön. · Der Schrank ist zu groß. — Findest du? / Finden Sie?</td></tr>' +
      '<tr><td class="pr">describir</td><td>Es ist aus Plastik/Metall/Glas. Es ist weiß/gelb/orange.</td></tr>' +
      '<tr><td class="pr">palabras</td><td>Entschuldigung, wie heißt das auf Deutsch? — Ich weiß nicht. · Wie schreibt man Schirm? — S-C-H-I-R-M. · Was ist das? — Das ist ein/eine … · Ist das ein/eine …? — Ja, das ist ein/eine … / Nein, das ist kein/keine …</td></tr>' +
      '<tr><td class="pr">e-mail</td><td>Wie ist deine E-Mail-Adresse? — M-A-R-I-A Unterstrich 87 ät gmail Punkt com.</td></tr>' +
      '<tr><td class="pr">gracias</td><td>Dankeschön. / Danke. / Vielen Dank. — Bitteschön. / Bitte. / Sehr gern. / Kein Problem.</td></tr>' +
      '<tr><td class="pr">teléfono</td><td>Firma …, …, guten Tag. — Guten Tag / Hallo, … hier. / Hier ist … / Mein Name ist … · Ist Herr/Frau … da? · Was kann ich für Sie tun? · Einen Moment bitte. Herr/Frau … ist leider nicht da. · Vielen Dank. Auf Wiederhören.</td></tr>' +
      '</table>' }
  ],

  /* ---------- Pestañas ---------- */
  pestanas: [
    { id: 'ver', g: 'ver', nombre: 'Chuleta', bloques: [{ drill: 'visual', patrones: ['art', 'akk', 'kein'], akk: true }] },
    { id: 'juego', g: 'art', nombre: 'Juego', bloques: [{ drill: 'mundos', h2: '¿En qué mundo vive?' }] },
    { id: 'voc', g: 'pal', nombre: 'Tarjetas', bloques: [{ drill: 'flashcards' }] },
    { id: 'art', g: 'art', nombre: 'En frases', bloques: [
      { drill: 'articulos', h2: 'der · den · ein · einen · kein · keinen', nota: 'Elige el artículo. Mira el caso y el tipo que te pide. Con el teclado: 1–4 y Enter.',
        modos: [
          { nombre: 'Mezcla', casos: ['nom', 'akk'], conPron: true },
          { nombre: 'Nominativ', casos: ['nom'] },
          { nombre: 'Akkusativ', casos: ['akk'] },
          { nombre: '⚠ Trampas', casos: ['nom', 'akk'], solo: 'trampas' },
          { nombre: 'er / es / sie', casos: [], pron: true }
        ],
        plantillas: [
          { caso: 'nom', tipo: 'def', t: '___ {N} ist sehr schön.' },
          { caso: 'nom', tipo: 'def', t: '___ {N} kostet 20 Euro.' },
          { caso: 'nom', tipo: 'indef', t: 'Was ist das? — Das ist ___ {N}.' },
          { caso: 'nom', tipo: 'neg', t: 'Nein, das ist ___ {N}.' },
          { caso: 'akk', tipo: 'def', t: 'Ich sehe ___ {N}.' },
          { caso: 'akk', tipo: 'def', t: 'Wie findest du ___ {N}?' },
          { caso: 'akk', tipo: 'indef', t: 'Ich habe ___ {N}.' },
          { caso: 'akk', tipo: 'indef', t: 'Ich packe ___ {N} in meine Tasche.' },
          { caso: 'akk', tipo: 'neg', t: 'Ich habe ___ {N}.' },
          { caso: 'akk', tipo: 'neg', t: 'Ich sehe ___ {N}.' },
          { caso: 'nom', tipo: 'def', pl: true, t: '___ {N} sind sehr schön.' },
          { caso: 'nom', tipo: 'indef', pl: true, t: 'Das sind ___ {N}.' },
          { caso: 'nom', tipo: 'neg', pl: true, t: 'Nein, das sind ___ {N}.' },
          { caso: 'akk', tipo: 'def', pl: true, t: 'Ich sehe ___ {N}.' },
          { caso: 'akk', tipo: 'indef', pl: true, t: 'Ich habe ___ {N}.' },
          { caso: 'akk', tipo: 'neg', pl: true, t: 'Ich habe ___ {N}.' },
          { caso: 'nom', tipo: 'pron', t: 'Was kostet {Nart}? — ___ kostet 19 Euro 99.' },
          { caso: 'nom', tipo: 'pron', t: 'Wie ist {Nart}? — ___ ist sehr schön.' },
          { caso: 'nom', tipo: 'pron', t: 'Ist {Nart} groß? — Nein, ___ ist klein.' }
        ] },
      { html: '<div class="card"><h3 style="margin-top:0">Las 4 trampas</h3><ul>' +
        '<li><b>Masculino en acusativo</b> → <b class="hl">den / einen / keinen</b>: Ich habe <b class="hl">einen</b> Termin. Ich sehe <b class="hl">den</b> Tisch. Es el ÚNICO que cambia.</li>' +
        '<li><b>Plural indefinido sin artículo</b>: Das sind <b class="hl">Termine</b>. Ich habe <b class="hl">Stifte</b>. (No existe «eine Termine».) Negativo: <b>keine</b> Termine.</li>' +
        '<li><b>kein, no nicht, con sustantivos</b>: Das ist <b class="hl">keine</b> Kamera (nunca <s>nicht Kamera</s>).</li>' +
        '<li><b>El pronombre va por el artículo</b>: der Laptop → <b class="hl">er</b>, das Handy → <b class="hl">es</b>, die Brille → <b class="hl">sie</b>.</li>' +
        '</ul></div>' +
        '<div class="card"><h3 style="margin-top:0">Tabla rápida</h3><table>' +
        '<tr><th></th><th class="der">m</th><th class="das">n</th><th class="die">f</th><th class="pl">pl</th></tr>' +
        '<tr><td class="pr">Nom.</td><td>der · ein · kein</td><td>das · ein · kein</td><td>die · eine · keine</td><td>die · — · keine</td></tr>' +
        '<tr><td class="pr">Akk.</td><td><b class="hl">den · einen · keinen</b></td><td>das · ein · kein</td><td>die · eine · keine</td><td>die · — · keine</td></tr>' +
        '</table></div>' }
    ] },
    { id: 'plural', g: 'art', nombre: 'Plural', bloques: [
      { drill: 'plurales', h2: 'Singular → Plural', nota: 'Escribe el plural. El plural alemán no tiene regla fija: aquí va por repetición. Al fallar te digo de qué tipo es.' },
      { html: '<div class="card"><h3 style="margin-top:0">Los 5 tipos</h3><table>' +
        '<tr><th>tipo</th><th>ejemplo</th></tr>' +
        '<tr><td class="pr">-(e)n</td><td>die Nachricht → die Nachricht<b class="hl">en</b></td></tr>' +
        '<tr><td class="pr">-s</td><td>der Laptop → die Laptop<b class="hl">s</b></td></tr>' +
        '<tr><td class="pr">-e / ¨e</td><td>die Maus → die M<b class="hl">ä</b>us<b class="hl">e</b></td></tr>' +
        '<tr><td class="pr">-er / ¨er</td><td>das Passwort → die Passw<b class="hl">ö</b>rt<b class="hl">er</b></td></tr>' +
        '<tr><td class="pr">- / ¨</td><td>der Drucker → die Drucker</td></tr></table>' +
        '<p class="note" style="margin:6px 0 0">En plural el artículo es siempre <b class="pl">die</b>, y en indefinido no lleva artículo: <i>ein Termin → Termine</i>, <i>kein Termin → keine Termine</i>.</p></div>' }
    ] },
    { id: 'conj', g: 'gram', nombre: 'Conjugar', bloques: [
      { drill: 'conjugacion', h2: 'Drill de conjugación', nota: 'Escribe la forma correcta y pulsa Enter.',
        grupos: [['e → ie', 'vokalwechsel'], ['-e- extra', 'e-extra'], ['Regulares', 'regulares'], ['haben', 'repaso']] },
      { html: '<div class="card"><h3 style="margin-top:0">Las trampas</h3><ul>' +
        '<li><b>sehen</b> cambia e→ie <b>solo en du y er/es/sie</b>: <b class="hl">du siehst</b>, <b class="hl">er sieht</b> — pero <b>ihr seht</b>. (Igual que sprechen → sprichst de la unidad 1.)</li>' +
        '<li><b>finden</b> lleva <b>-e-</b> extra (raíz en -d, como arbeiten): <b class="hl">du findest</b>, <b class="hl">er findet</b>, <b class="hl">ihr findet</b>.</li>' +
        '</ul></div>' }
    ] },
    { id: 'frases', g: 'gram', nombre: 'Frases', bloques: [
      { drill: 'constructor_frases', h2: 'Construye la frase', nota: 'Toca las palabras en orden. Toca una palabra de arriba para quitarla.' },
      { html: '<div class="card"><h3 style="margin-top:0">Recuerda</h3><p class="note" style="margin:0">El verbo va <b>2.º</b> en afirmaciones y W-Fragen (<i>Das <b>finde</b> ich auch.</i> · <i>Wie viel <b>kostet</b> der Stuhl?</i>) y <b>1.º</b> en preguntas de sí/no (<i><b>Ist</b> das ein Schlüssel?</i>).</p></div>' }
    ] },
    { id: 'sit', g: 'hab', nombre: '¿Qué dices?', bloques: [
      { drill: 'opciones', fuente: 'situaciones', h2: '¿Qué dices?', nota: 'Lee la situación y elige la frase correcta.',
        estilo: 'font-size:17px;font-weight:500;line-height:1.45', puntuar: true, espera: 1500, decirRespuesta: true }
    ] },
    { id: 'zahl', g: 'pal', nombre: 'Números', bloques: [
      { drill: 'numeros', h2: 'Zahlen bis 1 000 000 · Preise', nota: 'Escribe el número en alemán, todo junto y en minúscula. «🔊 Escuchar»: oyes el número y escribes la cifra.',
        modos: [
          { nombre: '100–999', min: 100, max: 999 },
          { nombre: '1000–1 000 000', min: 1000, max: 1000000, redondo: true },
          { nombre: 'Precios €', tipo: 'precio' },
          { nombre: 'Repaso 0–100', min: 0, max: 100 }
        ],
        escuchar: { min: 10, max: 99999, redondo: true } },
      { html: '<div class="card"><h3 style="margin-top:0">Cómo se arma</h3><ul>' +
        '<li>Se lee como se escribe, de izquierda a derecha, <b>todo junto</b>: 452 = <b class="hl">vier·hundert·zwei·und·fünfzig</b>.</li>' +
        '<li>Los miles igual, + <b>tausend</b>: 210 000 = <b class="hl">zwei·hundert·zehn·tausend</b>.</li>' +
        '<li>100 y 1000: <b>hundert</b> o <b>einhundert</b>, <b>tausend</b> o <b>eintausend</b> (las dos valen).</li>' +
        '<li>Precios: <b>19,99 €</b> = neunzehn Euro neunundneunzig.</li></ul></div>' }
    ] },
    { id: 'speak', g: 'hab', nombre: 'Diálogos', bloques: [{ drill: 'speaking' }] },
    { id: 'gram', g: 'gram', nombre: 'Tablas', bloques: [{ drill: 'chuleta' }] }
  ]
};
