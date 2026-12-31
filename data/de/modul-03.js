/* Modul 3 — Momente A1.1, Lektionen 7–9.
   Fuente: fuentes/modul-03/ (capturas del libro: hobbies, können, Wochentage, Tageszeiten, Uhrzeit,
   lugares, comida, y el resumen Grammatik | Kommunikation). Plurales: forma estándar del diccionario.
   IDs permanentes: nunca los cambies ni los reutilices. */
MODULOS['modul-03'] = {
  idioma: 'de',
  prefijo: 'm3',
  nombreCorto: '3 · Tiempo libre',
  titulo: 'Tiempo libre y comida',
  subtitulo: 'Hobbies y lo que sabes hacer, quedar y la hora, comer y beber · können, am/um, el verbo en posición 2.',
  lecciones: ['Lektion 7 — Hobbys und Fähigkeiten', 'Lektion 8 — Freizeit, Wochentage, Uhrzeit', 'Lektion 9 — Essen und Trinken'],
  pronombres: ['ich', 'du', 'er/es/sie', 'wir', 'ihr', 'sie/Sie'],

  /* ---------- Vocabulario ---------- */
  vocabulario: {
    'Hobbys': [
      { id: 'm3.voc.hobby.fussball', emo: '⚽', lit: '«fútbol <b>jugar</b>» (el infinitivo va al final)', de: 'Fußball spielen', es: 'jugar fútbol', genero: null, ejemplo: 'Ich spiele oft Fußball.', en: 'football' },
      { id: 'm3.voc.hobby.tennis', emo: '🎾', lit: '«tenis <b>jugar</b>» (el infinitivo va al final)', de: 'Tennis spielen', es: 'jugar tenis', genero: null, ejemplo: 'Spielst du gern Tennis?', en: 'tennis' },
      { id: 'm3.voc.hobby.gitarre', emo: '🎸', lit: '«guitarra <b>jugar</b>»: instrumentos también con spielen · EN: <b>play</b> the guitar', de: 'Gitarre spielen', es: 'tocar la guitarra', genero: null, ejemplo: 'Ich kann ein bisschen Gitarre spielen.', en: 'guitar' },
      { id: 'm3.voc.hobby.schach', emo: '♟️', lit: '«ajedrez <b>jugar</b>»', de: 'Schach spielen', es: 'jugar ajedrez', genero: null, ejemplo: 'Wir spielen manchmal Schach.' },
      { id: 'm3.voc.hobby.rad', emo: '🚴', lit: '«rueda <b>ir-en-vehículo</b>» (fahren = ir montado en algo) · EN: <b>ride</b> a bike', de: 'Rad fahren', es: 'montar en bicicleta', genero: null, ejemplo: 'Ich fahre immer Rad.' },
      { id: 'm3.voc.hobby.ski', emo: '⛷️', lit: '«esquí <b>ir-en-vehículo</b>» (fahren)', de: 'Ski fahren', es: 'esquiar', genero: null, ejemplo: 'Du kannst ja toll Ski fahren!', en: 'ski' },
      { id: 'm3.voc.hobby.reiten', emo: '🏇', de: 'reiten', es: 'montar a caballo', genero: null, ejemplo: 'Wer kann reiten?', en: 'ride' },
      { id: 'm3.voc.hobby.tanzen', emo: '💃', de: 'tanzen', es: 'bailar', genero: null, ejemplo: 'Sie können wirklich super tanzen!', en: 'dance' },
      { id: 'm3.voc.hobby.kochen', emo: '🧑‍🍳', de: 'kochen', es: 'cocinar', genero: null, ejemplo: 'Ich kann sehr gut kochen.', en: 'cook' },
      { id: 'm3.voc.hobby.singen', emo: '🎤', de: 'singen', es: 'cantar', genero: null, ejemplo: 'Ich singe gern.', en: 'sing' },
      { id: 'm3.voc.hobby.schwimmen', emo: '🏊', de: 'schwimmen', es: 'nadar', genero: null, ejemplo: 'Kannst du schwimmen?', en: 'swim' },
      { id: 'm3.voc.hobby.fotografieren', emo: '📸', de: 'fotografieren', es: 'tomar fotos', genero: null, ejemplo: 'Mein Hobby ist fotografieren.', en: 'photograph' },
      { id: 'm3.voc.hobby.malen', emo: '🎨', de: 'malen', es: 'pintar', genero: null, ejemplo: 'Wer kann toll malen?' },
      { id: 'm3.voc.hobby.backen', emo: '🧁', de: 'backen', es: 'hornear (pasteles, pan)', genero: null, ejemplo: 'Das kann nur José: backen.', en: 'bake' },
      { id: 'm3.voc.hobby.hobby', emo: '🧩', de: 'das Hobby', es: 'el hobby / el pasatiempo', genero: 'das', plural: 'die Hobbys', ejemplo: 'Was sind deine Hobbys?', en: 'hobby', sinArticulos: true },
      { id: 'm3.voc.hobby.freizeit', emo: '🏖️', de: 'die Freizeit', es: 'el tiempo libre', genero: 'die', ejemplo: 'Was machst du in deiner Freizeit?', sinArticulos: true },
      { id: 'm3.voc.hobby.spass', emo: '🤩', lit: '«Eso <b>hace</b> diversión.» · EN: That\'s fun', de: 'Das macht Spaß.', es: 'Es divertido. / Me divierte.', genero: null, ejemplo: 'Ich liebe Tanzen. Das macht Spaß.' },
      { id: 'm3.voc.hobby.lieblings', emo: '⭐', lit: '«favorito-comida» todo junto: Lieblingsessen', de: 'Lieblings-…', es: '… favorito/a (se pega delante)', genero: null, ejemplo: 'Mein Lieblingshobby ist Tanzen.' },
      { id: 'm3.voc.hobby.gern', emo: '💛', lit: 'me gusta + verbo → verbo + gern: «Cocino <b>con gusto</b>» = Ich koche gern', de: 'gern', es: 'con gusto (me gusta hacer…)', genero: null, ejemplo: 'Was machst du gern? — Ich koche gern.' }
    ],
    '¿Qué tan bien? ¿Cuántas veces?': [
      { id: 'm3.voc.wie.gar-nicht', emo: '🙅', de: 'gar nicht', es: 'nada (en absoluto)', genero: null, ejemplo: 'Ich kann gar nicht kochen.' },
      { id: 'm3.voc.wie.nicht-so-gut', emo: '👎', de: 'nicht so gut', es: 'no tan bien', genero: null, ejemplo: 'Ich kann nicht so gut singen.' },
      { id: 'm3.voc.wie.bisschen', emo: '🤏', de: 'ein bisschen', es: 'un poco', genero: null, ejemplo: 'Ich kann ein bisschen Gitarre spielen.' },
      { id: 'm3.voc.wie.gut', emo: '👍', de: 'gut / sehr gut', es: 'bien / muy bien', genero: null, ejemplo: 'Meine Enkelin kann auch gut tanzen.', en: 'good' },
      { id: 'm3.voc.wie.toll', emo: '🤩', de: 'toll / super', es: 'genial / súper', genero: null, ejemplo: 'Du kannst ja toll Ski fahren!' },
      { id: 'm3.voc.wie.wirklich', emo: '💯', de: 'wirklich', es: 'realmente', genero: null, ejemplo: 'Sie können wirklich super tanzen!' },
      { id: 'm3.voc.oft.wie-oft', emo: '🔢', lit: '«¿<b>Cómo de</b> seguido…?»', de: 'Wie oft …?', es: '¿Cuántas veces / con qué frecuencia …?', genero: null, ejemplo: 'Wie oft spielst du Tennis?', en: 'how often' },
      { id: 'm3.voc.oft.immer', emo: '🔁', de: 'immer', es: 'siempre', genero: null, ejemplo: 'Ich fahre immer Rad.' },
      { id: 'm3.voc.oft.oft', emo: '📈', de: 'oft', es: 'a menudo', genero: null, ejemplo: 'Ich spiele oft Fußball.', en: 'often' },
      { id: 'm3.voc.oft.manchmal', emo: '🎲', de: 'manchmal', es: 'a veces', genero: null, ejemplo: 'Ich male manchmal.' },
      { id: 'm3.voc.oft.nie', emo: '🚫', de: 'nie', es: 'nunca', genero: null, ejemplo: 'Ich tanze nie.', en: 'never' },
      { id: 'm3.voc.oft.ueberall', emo: '🌍', de: 'überall', es: 'en todas partes', genero: null, ejemplo: 'Ich kann überall tanzen!', en: 'all over' },
      { id: 'm3.voc.oft.zurzeit', emo: '📍', de: 'zurzeit', es: 'actualmente / en este momento', genero: null, ejemplo: 'Meine Enkelin hört das zurzeit.' }
    ],
    'Opinar y agradecer': [
      { id: 'm3.voc.bewerten.toll', emo: '🤩', de: 'toll / super', es: 'genial / súper', genero: null, ejemplo: 'Ich finde das toll.' },
      { id: 'm3.voc.bewerten.normal', emo: '😐', de: 'normal', es: 'normal', genero: null, ejemplo: 'Ich finde das normal.', en: 'normal' },
      { id: 'm3.voc.bewerten.komisch', emo: '🤨', de: 'komisch', es: 'raro / extraño', genero: null, ejemplo: 'Du findest das komisch.', en: 'comical (≠ ojo: aquí «raro»)' },
      { id: 'm3.voc.bewerten.bloed', emo: '😒', de: 'blöd', es: 'tonto / estúpido / fastidioso', genero: null, ejemplo: 'Erika findet das blöd.' },
      { id: 'm3.voc.bewerten.interessant', emo: '🧐', de: 'interessant', es: 'interesante', genero: null, ejemplo: 'Ich finde das interessant.', en: 'interesting' },
      { id: 'm3.voc.bewerten.lustig', emo: '😂', de: 'lustig', es: 'divertido / gracioso', genero: null, ejemplo: 'Ich finde das lustig.' },
      { id: 'm3.voc.bewerten.wie-findest-du', emo: '💭', lit: '«¿<b>Cómo</b> encuentras eso?» (opinar → <b>Wie</b> findest du…?)', de: 'Wie findest du das?', es: '¿Qué te parece?', genero: null, ejemplo: 'Ich finde das interessant. Und wie findest du das?' },
      { id: 'm3.voc.bewerten.ich-glaube', emo: '🤔', lit: '«Creo, …» (sin «que») · EN: I think …', de: 'Ich glaube, …', es: 'Creo que …', genero: null, ejemplo: 'Ich glaube, Erika findet das komisch.' },
      { id: 'm3.voc.bewerten.danke', emo: '🙏', de: 'Vielen Dank! / Oh, danke! / Danke sehr! / Herzlichen Dank!', es: '¡Muchas gracias! (al recibir un cumplido)', genero: null, ejemplo: 'Du kannst toll Ski fahren! — Oh, danke!' }
    ],
    'Días y partes del día': [
      { id: 'm3.voc.tag.montag', emo: '1️⃣', de: 'der Montag', es: 'el lunes', genero: 'der', ejemplo: 'Am Montag hat Julia keine Zeit.', en: 'Monday', sinArticulos: true },
      { id: 'm3.voc.tag.dienstag', emo: '2️⃣', de: 'der Dienstag', es: 'el martes', genero: 'der', ejemplo: 'Vielleicht am Montag oder am Dienstag?', en: 'Tuesday', sinArticulos: true },
      { id: 'm3.voc.tag.mittwoch', emo: '3️⃣', de: 'der Mittwoch', es: 'el miércoles', genero: 'der', ejemplo: 'Am Mittwoch spiele ich Tennis.', sinArticulos: true },
      { id: 'm3.voc.tag.donnerstag', emo: '4️⃣', de: 'der Donnerstag', es: 'el jueves', genero: 'der', ejemplo: 'Hast du am Donnerstag Zeit?', en: 'Thursday', sinArticulos: true },
      { id: 'm3.voc.tag.freitag', emo: '5️⃣', de: 'der Freitag', es: 'el viernes', genero: 'der', ejemplo: 'Am Freitag gehen wir ins Kino.', en: 'Friday', sinArticulos: true },
      { id: 'm3.voc.tag.samstag', emo: '6️⃣', de: 'der Samstag', es: 'el sábado', genero: 'der', ejemplo: 'Am Samstag spiele ich Fußball.', sinArticulos: true },
      { id: 'm3.voc.tag.sonntag', emo: '7️⃣', de: 'der Sonntag', es: 'el domingo', genero: 'der', ejemplo: 'Am Sonntag habe ich Zeit.', en: 'Sunday', sinArticulos: true },
      { id: 'm3.voc.tag.wochenende', emo: '🎉', de: 'das Wochenende', es: 'el fin de semana', genero: 'das', ejemplo: 'Was machst du am Wochenende?', en: 'weekend', sinArticulos: true },
      { id: 'm3.voc.tag.morgen', emo: '🌅', de: 'der Morgen', es: 'la mañana (temprano)', genero: 'der', ejemplo: 'am Morgen', en: 'morning', sinArticulos: true },
      { id: 'm3.voc.tag.vormittag', emo: '☕', de: 'der Vormittag', es: 'la mañana (antes del mediodía)', genero: 'der', ejemplo: 'am Vormittag', sinArticulos: true },
      { id: 'm3.voc.tag.mittag', emo: '🌞', de: 'der Mittag', es: 'el mediodía', genero: 'der', ejemplo: 'am Mittag', en: 'midday', sinArticulos: true },
      { id: 'm3.voc.tag.nachmittag', emo: '🌤️', de: 'der Nachmittag', es: 'la tarde', genero: 'der', ejemplo: 'Was machst du heute Nachmittag?', sinArticulos: true },
      { id: 'm3.voc.tag.abend', emo: '🌆', de: 'der Abend', es: 'la noche (al anochecer)', genero: 'der', ejemplo: 'Hast du am Abend Zeit?', en: 'evening', sinArticulos: true },
      { id: 'm3.voc.tag.nacht', emo: '🌙', de: 'die Nacht', es: 'la noche (para dormir)', genero: 'die', ejemplo: 'Ich schwimme nie in der Nacht.', en: 'night', sinArticulos: true },
      { id: 'm3.voc.tag.heute', emo: '📍', de: 'heute', es: 'hoy', genero: null, ejemplo: 'Was machst du heute Abend?' },
      { id: 'm3.voc.tag.zeit', emo: '⏳', de: 'die Zeit', es: 'el tiempo', genero: 'die', ejemplo: 'Leider habe ich doch keine Zeit.', en: 'time', sinArticulos: true },
      { id: 'm3.voc.tag.wann', emo: '🗓️', de: 'Wann?', es: '¿Cuándo?', genero: null, ejemplo: 'Wann denn?', en: 'when' }
    ],
    'La hora': [
      { id: 'm3.voc.uhr.wie-spaet', emo: '🕰️', lit: '«¿<b>Cómo</b> de tarde es?» / «¿<b>Cuántas</b> horas es?»', de: 'Wie spät ist es? / Wie viel Uhr ist es?', es: '¿Qué hora es?', genero: null, ejemplo: 'Wie spät ist es? — Es ist halb vier.' },
      { id: 'm3.voc.uhr.uhr', emo: '🕗', de: '… Uhr', es: 'las … (en punto)', genero: null, ejemplo: 'Es ist drei Uhr.' },
      { id: 'm3.voc.uhr.viertel-nach', emo: '↪️', lit: '«cuarto <b>después de</b> las …» · EN: quarter <b>past</b>', de: 'Viertel nach …', es: '… y cuarto', genero: null, ejemplo: 'Es ist Viertel nach eins.' },
      { id: 'm3.voc.uhr.halb', emo: '🕞', lit: '«media <b>hacia</b> las …»: halb vier = 3:30. ⚠ En inglés «half four» es 4:30: ¡al revés!', de: 'halb …', es: '… y media (¡de la hora SIGUIENTE!)', genero: null, ejemplo: 'Es ist halb vier.' },
      { id: 'm3.voc.uhr.viertel-vor', emo: '↩️', lit: '«cuarto <b>antes de</b> las …» · EN: quarter <b>to</b>', de: 'Viertel vor …', es: 'cuarto para las …', genero: null, ejemplo: 'Es ist Viertel vor vier.' },
      { id: 'm3.voc.uhr.vor-halb', emo: '⏱️', lit: '«cinco <b>antes de</b> media …»: fünf vor halb vier = 3:25', de: 'fünf vor halb …', es: 'cinco para la media', genero: null, ejemplo: 'Es ist fünf vor halb vier.' },
      { id: 'm3.voc.uhr.um', emo: '⏰', lit: 'EN: <b>at</b> four o\'clock', de: 'um … Uhr', es: 'a las …', genero: null, ejemplo: 'Hast du um vier Zeit?' }
    ],
    'Lugares': [
      { id: 'm3.voc.ort.kino', emo: '🎬', de: 'das Kino', es: 'el cine', genero: 'das', plural: 'die Kinos', ejemplo: 'Gehen wir ins Kino?' },
      { id: 'm3.voc.ort.museum', emo: '🏛️', de: 'das Museum', es: 'el museo', genero: 'das', plural: 'die Museen', ejemplo: 'Das Museum ist interessant.', en: 'museum' },
      { id: 'm3.voc.ort.theater', emo: '🎭', de: 'das Theater', es: 'el teatro', genero: 'das', plural: 'die Theater', ejemplo: 'Vielleicht können wir mal ins Theater gehen.', en: 'theatre' },
      { id: 'm3.voc.ort.cafe', emo: '🥐', de: 'das Café', es: 'el café (el local)', genero: 'das', plural: 'die Cafés', ejemplo: 'Das Café ist toll.', en: 'café' },
      { id: 'm3.voc.ort.ausstellung', emo: '🖼️', de: 'die Ausstellung', es: 'la exposición', genero: 'die', plural: 'die Ausstellungen', ejemplo: 'Die Ausstellung ist interessant.' },
      { id: 'm3.voc.ort.klub', emo: '🎧', de: 'der Klub', es: 'el club / la discoteca', genero: 'der', plural: 'die Klubs', ejemplo: 'Der Klub ist super.', en: 'club' },
      { id: 'm3.voc.ort.disco', emo: '🕺', de: 'die Disco', es: 'la discoteca', genero: 'die', plural: 'die Discos', ejemplo: 'Die Disco ist toll.', en: 'disco' },
      { id: 'm3.voc.ort.schwimmbad', emo: '🏊', de: 'das Schwimmbad', es: 'la piscina', genero: 'das', plural: 'die Schwimmbäder', ejemplo: 'Julia geht nicht mit Felix ins Schwimmbad.' },
      { id: 'm3.voc.ort.konzert', emo: '🎶', de: 'das Konzert', es: 'el concierto', genero: 'das', plural: 'die Konzerte', ejemplo: 'Das Konzert ist super!', en: 'concert' },
      { id: 'm3.voc.ort.restaurant', emo: '🍽️', de: 'das Restaurant', es: 'el restaurante', genero: 'das', plural: 'die Restaurants', ejemplo: 'Das Restaurant ist sehr gut.', en: 'restaurant' },
      { id: 'm3.voc.ort.bar', emo: '🍸', de: 'die Bar', es: 'el bar', genero: 'die', plural: 'die Bars', ejemplo: 'Die Bar ist nicht so gut.', en: 'bar (¡femenino!)' },
      { id: 'm3.voc.ort.fitnessstudio', emo: '🏋️', de: 'das Fitnessstudio', es: 'el gimnasio', genero: 'das', plural: 'die Fitnessstudios', ejemplo: 'Ich gehe oft ins Fitnessstudio.', en: 'fitness studio' }
    ],
    'Comida y bebida': [
      { id: 'm3.voc.essen.schokolade', emo: '🍫', de: 'die Schokolade', es: 'el chocolate', genero: 'die', ejemplo: 'Ich mag Schokolade.', en: 'chocolate' },
      { id: 'm3.voc.essen.kuchen', emo: '🍰', de: 'der Kuchen', es: 'el pastel / la torta', genero: 'der', ejemplo: 'Eine Tasse Kaffee und einen Kuchen, bitte.', en: 'cake' },
      { id: 'm3.voc.essen.suppe', emo: '🍲', de: 'die Suppe', es: 'la sopa', genero: 'die', ejemplo: 'Die Suppe ist lecker!', en: 'soup' },
      { id: 'm3.voc.essen.apfel', emo: '🍎', de: 'der Apfel', es: 'la manzana', genero: 'der', plural: 'die Äpfel', ejemplo: 'Ich esse gern Äpfel.', en: 'apple' },
      { id: 'm3.voc.essen.tee', emo: '🍵', de: 'der Tee', es: 'el té', genero: 'der', ejemplo: 'Na gut, dann nehme ich einen Tee.', en: 'tea' },
      { id: 'm3.voc.essen.orange', emo: '🍊', de: 'die Orange', es: 'la naranja', genero: 'die', plural: 'die Orangen', ejemplo: 'Die Orange ist lecker.', en: 'orange' },
      { id: 'm3.voc.essen.fisch', emo: '🐟', de: 'der Fisch', es: 'el pescado', genero: 'der', ejemplo: 'Ich esse gern Fisch.', en: 'fish' },
      { id: 'm3.voc.essen.tomate', emo: '🍅', de: 'die Tomate', es: 'el tomate', genero: 'die', plural: 'die Tomaten', ejemplo: 'Ich mag keine Tomaten.', en: 'tomato' },
      { id: 'm3.voc.essen.brot', emo: '🍞', de: 'das Brot', es: 'el pan', genero: 'das', ejemplo: 'Ich esse Brot zum Frühstück.', en: 'bread' },
      { id: 'm3.voc.essen.salat', emo: '🥗', de: 'der Salat', es: 'la ensalada / la lechuga', genero: 'der', ejemplo: 'Ich mag keinen Salat.', en: 'salad' },
      { id: 'm3.voc.essen.kaese', emo: '🧀', de: 'der Käse', es: 'el queso', genero: 'der', incontable: true, ejemplo: 'Ich mag keinen Käse.', en: 'cheese' },
      { id: 'm3.voc.essen.kaffee', emo: '☕', de: 'der Kaffee', es: 'el café (la bebida)', genero: 'der', ejemplo: 'Eine Tasse Kaffee, bitte.', en: 'coffee' },
      { id: 'm3.voc.essen.fleisch', emo: '🥩', de: 'das Fleisch', es: 'la carne', genero: 'das', incontable: true, ejemplo: 'Ich esse kein Fleisch.', en: 'flesh' },
      { id: 'm3.voc.essen.broetchen', ico: 'broetchen', de: 'das Brötchen', es: 'el panecillo', genero: 'das', plural: 'die Brötchen', ejemplo: 'Zum Frühstück esse ich ein Brötchen mit Marmelade.' },
      { id: 'm3.voc.essen.marmelade', ico: 'marmelade', de: 'die Marmelade', es: 'la mermelada', genero: 'die', incontable: true, ejemplo: 'Ich esse Brötchen mit Marmelade.', en: 'marmalade' },
      { id: 'm3.voc.essen.saft', emo: '🧃', de: 'der Saft', es: 'el jugo', genero: 'der', ejemplo: 'Mein Lieblingsgetränk ist Saft.' },
      { id: 'm3.voc.essen.hamburger', emo: '🍔', de: 'der Hamburger', es: 'la hamburguesa', genero: 'der', plural: 'die Hamburger', ejemplo: 'Ich mag Hamburger.', en: 'hamburger' }
    ],
    'Comidas y restaurante': [
      { id: 'm3.voc.rest.fruehstueck', emo: '🍳', de: 'das Frühstück', es: 'el desayuno', genero: 'das', ejemplo: 'Was isst du gern zum Frühstück?', sinArticulos: true },
      { id: 'm3.voc.rest.mittagessen', emo: '🍛', de: 'das Mittagessen', es: 'el almuerzo', genero: 'das', ejemplo: 'Was isst du zum Mittagessen?', sinArticulos: true },
      { id: 'm3.voc.rest.abendessen', emo: '🌙🍽️', de: 'das Abendessen', es: 'la cena', genero: 'das', ejemplo: 'Was trinkst du gern zum Abendessen?', sinArticulos: true },
      { id: 'm3.voc.rest.lieblingsessen', emo: '⭐🍝', de: 'das Lieblingsessen', es: 'la comida favorita', genero: 'das', ejemplo: 'Was ist dein Lieblingsessen?', sinArticulos: true },
      { id: 'm3.voc.rest.lieblingsgetraenk', emo: '⭐🥤', de: 'das Lieblingsgetränk', es: 'la bebida favorita', genero: 'das', ejemplo: 'Mein Lieblingsgetränk ist Tee.', sinArticulos: true },
      { id: 'm3.voc.rest.tasse', ico: 'tasse', de: 'die Tasse', es: 'la taza', genero: 'die', plural: 'die Tassen', ejemplo: 'Eine Tasse Kaffee, bitte.', sinArticulos: true },
      { id: 'm3.voc.rest.nuss', emo: '🌰', de: 'die Nuss', es: 'la nuez', genero: 'die', plural: 'die Nüsse', ejemplo: 'Ich möchte einen Nusskuchen, bitte.', en: 'nut' },
      { id: 'm3.voc.rest.nusskuchen', emo: '🌰🍰', de: 'der Nusskuchen', es: 'el pastel de nueces', genero: 'der', plural: 'die Nusskuchen', ejemplo: 'Der Nusskuchen ist lecker!' },
      { id: 'm3.voc.rest.schokoladenkuchen', emo: '🍫🍰', de: 'der Schokoladenkuchen', es: 'el pastel de chocolate (¡con -n-!)', genero: 'der', plural: 'die Schokoladenkuchen', ejemplo: 'Der Schokoladenkuchen ist lecker!' },
      { id: 'm3.voc.rest.lecker', emo: '😋', de: 'lecker', es: 'rico / delicioso', genero: null, ejemplo: 'Hm, lecker!' },
      { id: 'm3.voc.rest.sie-wuenschen', emo: '🤵', lit: '«¿Usted desea?»', de: 'Sie wünschen?', es: '¿Qué desea? (el mesero)', genero: null, ejemplo: 'Guten Tag! Sie wünschen?' },
      { id: 'm3.voc.rest.guten-appetit', emo: '🍴', lit: '«¡Buen apetito!»', de: 'Guten Appetit! — Danke.', es: '¡Buen provecho! — Gracias.', genero: null, ejemplo: 'Guten Appetit! — Danke.' },
      { id: 'm3.voc.rest.mehr', emo: '🫙', lit: '«<b>ningún</b> … <b>más</b>» · EN: <b>no</b> … <b>left</b> / no more …', de: 'kein/keine/keinen … mehr', es: 'ya no hay …', genero: null, ejemplo: 'Tut mir leid, wir haben keinen Kuchen mehr.' }
    ]
  },

  /* ---------- Conjugación ---------- */
  verbos: {
    'können':  { id: 'm3.verb.koennen', formas: ['kann', 'kannst', 'kann', 'können', 'könnt', 'können'], grupo: 'modal', trampas: [0, 1, 2],
                 tip: 'Modal: ich y er/es/sie <b>sin terminación</b> e iguales: ich <b>kann</b>, er <b>kann</b>. Sin ö en singular.' },
    'mögen':   { id: 'm3.verb.moegen', formas: ['mag', 'magst', 'mag', 'mögen', 'mögt', 'mögen'], grupo: 'modal', trampas: [0, 1, 2],
                 tip: 'Singular con <b>a</b>: ich <b>mag</b>, du <b>magst</b>, er <b>mag</b> (ich = er, sin -t).' },
    'möchte':  { id: 'm3.verb.moechte', formas: ['möchte', 'möchtest', 'möchte', 'möchten', 'möchtet', 'möchten'], grupo: 'modal', trampas: [2, 4],
                 tip: '«möchte» = me gustaría. er/es/sie <b>möchte</b> (¡sin -t!, igual que ich). ihr möcht<b>et</b>.' },
    'wissen':  { id: 'm3.verb.wissen', formas: ['weiß', 'weißt', 'weiß', 'wissen', 'wisst', 'wissen'], grupo: 'modal', trampas: [0, 1, 2],
                 tip: 'Singular con <b>ei</b>: ich <b>weiß</b>, du <b>weißt</b>, er <b>weiß</b> (ich = er). Plural con i: wir wissen, ihr wisst.' },
    'lesen':   { id: 'm3.verb.lesen', formas: ['lese', 'liest', 'liest', 'lesen', 'lest', 'lesen'], grupo: 'vokalwechsel', trampas: [1, 2],
                 tip: 'e→ie en du y er: <b>liest</b> (du liest = er liest: la s ya está, no «liesst»).' },
    'essen':   { id: 'm3.verb.essen', formas: ['esse', 'isst', 'isst', 'essen', 'esst', 'essen'], grupo: 'vokalwechsel', trampas: [1, 2],
                 tip: 'e→i en du y er: <b>isst</b> (du isst = er isst). ihr esst.' },
    'nehmen':  { id: 'm3.verb.nehmen', formas: ['nehme', 'nimmst', 'nimmt', 'nehmen', 'nehmt', 'nehmen'], grupo: 'vokalwechsel', trampas: [1, 2],
                 tip: 'e→i y doble m: du <b>nimmst</b>, er <b>nimmt</b> (se pierde la h). ihr nehmt.' },
    'treffen': { id: 'm3.verb.treffen', formas: ['treffe', 'triffst', 'trifft', 'treffen', 'trefft', 'treffen'], grupo: 'vokalwechsel', trampas: [1, 2],
                 tip: 'e→i en du y er: du <b>triffst</b>, er <b>trifft</b>. ihr trefft.' },
    'fahren':  { id: 'm3.verb.fahren', formas: ['fahre', 'fährst', 'fährt', 'fahren', 'fahrt', 'fahren'], grupo: 'vokalwechsel', trampas: [1, 2],
                 tip: 'a→ä en du y er: du <b>fährst</b>, er <b>fährt</b>. Pero ihr <b>fahrt</b> (sin ä).' },
    'finden':  { id: 'm3.verb.finden', formas: ['finde', 'findest', 'findet', 'finden', 'findet', 'finden'], grupo: 'e-extra', trampas: [1, 2, 4],
                 tip: 'Raíz en -d → -e- extra: du find<b>e</b>st, er find<b>e</b>t, ihr find<b>e</b>t.' },
    'spielen': { id: 'm3.verb.spielen', formas: ['spiele', 'spielst', 'spielt', 'spielen', 'spielt', 'spielen'], grupo: 'regulares' },
    'tanzen':  { id: 'm3.verb.tanzen', formas: ['tanze', 'tanzt', 'tanzt', 'tanzen', 'tanzt', 'tanzen'], grupo: 'regulares', trampas: [1],
                 tip: 'Raíz en -z: du <b>tanzt</b> (no «tanzst»: la s ya suena en la z).' },
    'kochen':  { id: 'm3.verb.kochen', formas: ['koche', 'kochst', 'kocht', 'kochen', 'kocht', 'kochen'], grupo: 'regulares' }
  },

  /* ---------- Constructor de frases ---------- */
  frases: [
    { id: 'm3.frase.kann-gut-tanzen', lit: '«<b>Puedo</b> bien <b>bailar</b>.» (saber hacer = können; infinitivo al final) · EN: I <b>can</b> dance well', es: 'Sé bailar bien.', de: 'Ich kann gut tanzen.', foco: 'modal', tip: 'Satzklammer: <b>kann</b> en posición 2, el infinitivo <b>tanzen</b> al FINAL.' },
    { id: 'm3.frase.sie-koennen-super-tanzen', lit: '«¡Usted <b>puede</b> realmente súper <b>bailar</b>!» · EN: You can really dance!', es: '¡Usted baila realmente súper bien!', de: 'Sie können wirklich super tanzen!', foco: 'modal' },
    { id: 'm3.frase.enkelin-kann-tanzen', lit: '«Mi nieta <b>puede</b> también bien <b>bailar</b>.»', es: 'Mi nieta también sabe bailar bien.', de: 'Meine Enkelin kann auch gut tanzen.', foco: 'modal' },
    { id: 'm3.frase.kannst-du-schwimmen', lit: '«¿<b>Puedes tú</b> nadar?» · EN: <b>Can</b> you swim?', es: '¿Sabes nadar?', de: 'Kannst du schwimmen?', foco: 'modal', tip: 'Pregunta sí/no: el modal va 1.º, el infinitivo al final.' },
    { id: 'm3.frase.wer-kann-malen', lit: '«¿Quién <b>puede</b> genial <b>pintar</b>?» · EN: Who can paint?', es: '¿Quién sabe pintar genial?', de: 'Wer kann toll malen?', foco: 'modal' },
    { id: 'm3.frase.gar-nicht-kochen', lit: '«<b>Puedo</b> para nada <b>cocinar</b>.» · EN: I can\'t cook at all', es: 'No sé cocinar nada.', de: 'Ich kann gar nicht kochen.', foco: 'modal' },
    { id: 'm3.frase.toll-ski-fahren', lit: '«¡Tú <b>puedes</b> genial esquí <b>ir</b>!» (können + infinitivo al final)', es: '¡Sabes esquiar genial!', de: 'Du kannst ja toll Ski fahren!', foco: 'modal', tip: '«ja» aquí = sorpresa/admiración, no «sí».' },
    { id: 'm3.frase.bisschen-gitarre', lit: '«<b>Puedo</b> un poco guitarra <b>tocar</b>.» · EN: I can play a bit of guitar', es: 'Sé tocar un poco la guitarra.', de: 'Ich kann ein bisschen Gitarre spielen.', foco: 'modal' },
    { id: 'm3.frase.am-montag-julia', lit: '«El lunes <b>tiene Julia</b> ningún tiempo.» (verbo 2.º · no tener tiempo = <b>keine</b> Zeit)', es: 'El lunes Julia no tiene tiempo.', de: 'Am Montag hat Julia keine Zeit.', alt: ['Julia hat am Montag keine Zeit.'], foco: 'position2', tip: 'Si empiezas por <b>Am Montag</b>, el verbo sigue en posición 2 y el sujeto va DESPUÉS: Am Montag <b>hat</b> Julia…' },
    { id: 'm3.frase.am-wochenende-fussball', lit: '«El fin de semana <b>juego yo</b> fútbol.» (verbo 2.º, el sujeto detrás)', es: 'El fin de semana juego fútbol.', de: 'Am Wochenende spiele ich Fußball.', alt: ['Ich spiele am Wochenende Fußball.'], foco: 'position2', tip: 'Am Wochenende (1) <b>spiele</b> (2) ich…' },
    { id: 'm3.frase.heute-abend-keine-zeit', lit: '«Hoy noche <b>tengo yo</b> lamentablemente <b>ningún</b> tiempo.»', es: 'Hoy en la noche lamentablemente no tengo tiempo.', de: 'Heute Abend habe ich leider keine Zeit.', alt: ['Ich habe heute Abend leider keine Zeit.', 'Leider habe ich heute Abend keine Zeit.'], foco: 'position2' },
    { id: 'm3.frase.oft-tennis', es: 'Juego tenis a menudo.', de: 'Ich spiele oft Tennis.', foco: 'hobbys' },
    { id: 'm3.frase.was-machst-du-gern', lit: '«¿<b>Qué</b> haces con gusto?» (me gusta + verbo → verbo + <b>gern</b>)', es: '¿Qué te gusta hacer?', de: 'Was machst du gern?', foco: 'hobbys' },
    { id: 'm3.frase.was-sind-hobbys', lit: '«¿<b>Qué</b> son tus hobbies?» (¿cuál/cuáles es…? → <b>Was</b> ist/sind…?)', es: '¿Cuáles son tus hobbies?', de: 'Was sind deine Hobbys?', foco: 'hobbys', tip: 'Hobbys es plural → <b>sind</b>.' },
    { id: 'm3.frase.freizeit', es: '¿Qué haces en tu tiempo libre?', de: 'Was machst du in deiner Freizeit?', foco: 'hobbys' },
    { id: 'm3.frase.macht-spass', lit: '«Eso <b>hace</b> diversión.» · EN: That\'s fun', es: 'Eso me divierte.', de: 'Das macht Spaß.', foco: 'hobbys' },
    { id: 'm3.frase.finde-interessant', lit: '«<b>Encuentro</b> eso interesante.» · EN: I find that interesting', es: 'Me parece interesante.', de: 'Ich finde das interessant.', foco: 'hobbys' },
    { id: 'm3.frase.heute-nachmittag', es: '¿Qué haces hoy en la tarde?', de: 'Was machst du heute Nachmittag?', foco: 'verabreden' },
    { id: 'm3.frase.um-vier-zeit', lit: '«¿<b>Tienes tú</b> a las cuatro <b>tiempo</b>?» (Zeit al final)', es: '¿Tienes tiempo a las cuatro?', de: 'Hast du um vier Zeit?', foco: 'verabreden' },
    { id: 'm3.frase.ins-kino', lit: '«¿<b>Vamos nosotros</b> al cine?»', es: '¿Vamos al cine?', de: 'Gehen wir ins Kino?', foco: 'verabreden' },
    { id: 'm3.frase.weiss-noch-nicht', lit: '«Eso <b>sé yo</b> todavía no.» (lo conocido delante, verbo 2.º)', es: 'Eso todavía no lo sé.', de: 'Das weiß ich noch nicht.', foco: 'verabreden', tip: 'Das (1) <b>weiß</b> (2) ich… · ich weiß, sin -e.' },
    { id: 'm3.frase.theater-gehen', lit: '«Quizás <b>podemos</b> el sábado al teatro <b>ir</b>.» (infinitivo al final)', es: 'Quizás podemos ir al teatro el sábado.', de: 'Vielleicht können wir am Samstag ins Theater gehen.', alt: ['Am Samstag können wir vielleicht ins Theater gehen.'], foco: 'verabreden', tip: 'Modal en posición 2, <b>gehen</b> al final.' },
    { id: 'm3.frase.wie-spaet', lit: '«¿<b>Cómo</b> de tarde es?»', es: '¿Qué hora es?', de: 'Wie spät ist es?', foco: 'uhrzeit' },
    { id: 'm3.frase.halb-vier', lit: '«Es <b>media cuatro</b>.» (media hacia las cuatro = 3:30)', es: 'Son las tres y media.', de: 'Es ist halb vier.', foco: 'uhrzeit', tip: '⚠ <b>halb vier</b> = media hora ANTES de las cuatro = 3:30.' },
    { id: 'm3.frase.keinen-kaese', lit: '«Me gusta <b>ningún</b> queso.» (Ich mag <b>keinen</b> …) · EN: I like no cheese', es: 'No me gusta el queso.', de: 'Ich mag keinen Käse.', foco: 'essen', tip: 'der Käse → Akkusativ negativo: <b>keinen</b>.' },
    { id: 'm3.frase.gern-fisch', lit: '«Como <b>con gusto</b> pescado.» (me gusta + verbo → verbo + gern)', es: 'Me gusta comer pescado.', de: 'Ich esse gern Fisch.', foco: 'essen' },
    { id: 'm3.frase.zum-fruehstueck', lit: '«¿<b>Qué</b> comes con gusto en el desayuno?»', es: '¿Qué te gusta comer en el desayuno?', de: 'Was isst du gern zum Frühstück?', foco: 'essen', tip: 'du <b>isst</b> (e→i).' },
    { id: 'm3.frase.lieblingsgetraenk', es: 'Mi bebida favorita es el té.', de: 'Mein Lieblingsgetränk ist Tee.', foco: 'essen' },
    { id: 'm3.frase.kaffee-kuchen', es: 'Una taza de café y un pastel, por favor.', de: 'Eine Tasse Kaffee und einen Kuchen, bitte.', foco: 'restaurant', tip: 'der Kuchen → pedir = Akkusativ: <b>einen</b> Kuchen.' },
    { id: 'm3.frase.keinen-kuchen-mehr', lit: '«<b>Me hace daño</b>, tenemos <b>ningún</b> pastel <b>más</b>.» · EN: no cake left', es: 'Lo siento, ya no tenemos pastel.', de: 'Tut mir leid, wir haben keinen Kuchen mehr.', foco: 'restaurant' },
    { id: 'm3.frase.dann-nehme-ich-tee', lit: '«Bueno, entonces <b>tomo yo</b> un té.» (verbo 2.º) · EN: I\'ll take a tea', es: 'Bueno, entonces tomo un té.', de: 'Na gut, dann nehme ich einen Tee.', foco: 'restaurant', tip: 'dann (1) <b>nehme</b> (2) ich…' },
    { id: 'm3.frase.moechte-salat', es: 'Quisiera una ensalada, por favor.', de: 'Ich möchte einen Salat, bitte.', foco: 'restaurant' }
  ],

  /* ---------- Opción múltiple: situaciones ---------- */
  situaciones: [
    { id: 'm3.sit.ich-auch', pregunta: 'Tu amigo: «Ich mag Schokolade.» A ti también te gusta.', correcta: 'Ich auch!', distractores: ['Ich schon!', 'Ich auch nicht!'], tip: 'Frase positiva + tú igual → <b>Ich auch!</b>' },
    { id: 'm3.sit.ich-nicht', pregunta: 'Tu amigo: «Ich mag Schokolade.» A ti NO te gusta.', correcta: 'Ich nicht!', distractores: ['Ich auch nicht!', 'Ich schon!'], tip: 'Frase positiva + tú no → <b>Ich nicht!</b>' },
    { id: 'm3.sit.ich-auch-nicht', pregunta: 'Tu amigo: «Ich mag keinen Käse.» A ti tampoco.', correcta: 'Ich auch nicht!', distractores: ['Ich nicht!', 'Ich auch!'], tip: 'Frase negativa + tú igual (tampoco) → <b>Ich auch nicht!</b>' },
    { id: 'm3.sit.ich-schon', pregunta: 'Tu amigo: «Ich mag keinen Käse.» A ti SÍ te gusta.', correcta: 'Ich schon!', distractores: ['Ich auch!', 'Ich nicht!'], tip: 'Frase negativa + tú sí → <b>Ich schon!</b> (no «Ich auch»).' },
    { id: 'm3.sit.kompliment', pregunta: 'Tu amiga baila genial. Se lo dices.', correcta: 'Du kannst wirklich toll tanzen!', distractores: ['Du kannst tanzen wirklich toll!', 'Du tanzen kannst wirklich toll!'], tip: 'Satzklammer: kannst (2) … <b>tanzen</b> al final.' },
    { id: 'm3.sit.danke-kompliment', pregunta: 'Te dicen: «Du kannst ja toll Ski fahren!» Respondes:', correcta: 'Oh, danke!', distractores: ['Bitteschön!', 'Guten Appetit!'] },
    { id: 'm3.sit.wie-oft', lit: '«¿<b>Cómo de</b> seguido…?» (¿cuántas veces? → <b>Wie oft</b>)', pregunta: 'Quieres saber cuántas veces juega tenis.', correcta: 'Wie oft spielst du Tennis?', distractores: ['Wie viel spielst du Tennis?', 'Wann spielst du Tennis?'], tip: 'Frecuencia = <b>Wie oft?</b> — immer / oft / manchmal / nie.' },
    { id: 'm3.sit.hobbys', pregunta: 'Preguntas por sus hobbies.', correcta: 'Was sind deine Hobbys?', distractores: ['Was ist deine Hobbys?', 'Wie sind deine Hobbys?'], tip: 'Hobbys = plural → <b>sind</b>.' },
    { id: 'm3.sit.faehigkeit-nein', pregunta: 'No sabes cocinar NADA.', correcta: 'Ich kann gar nicht kochen.', distractores: ['Ich kann ein bisschen kochen.', 'Ich kann nicht so gut kochen.'], tip: 'gar nicht = nada · nicht so gut = no tan bien · ein bisschen = un poco.' },
    { id: 'm3.sit.kannst-du', pregunta: 'Preguntas a un amigo si sabe nadar.', correcta: 'Kannst du schwimmen?', distractores: ['Kann du schwimmen?', 'Kannst du schwimmst?'], tip: 'du <b>kannst</b> + infinitivo al final (schwimmen, no schwimmst).' },
    { id: 'm3.sit.meinung', lit: '«¿<b>Cómo</b> encuentras eso?»', pregunta: 'Quieres saber qué le parece algo a tu amigo.', correcta: 'Wie findest du das?', distractores: ['Was findest du das?', 'Wie findest das du?'] },
    { id: 'm3.sit.uhrzeit', lit: '«¿<b>Cómo</b> de tarde es?»', pregunta: 'Preguntas la hora en la calle.', correcta: 'Wie spät ist es?', distractores: ['Wie viel Zeit ist es?', 'Wann ist es?'], tip: 'También: <b>Wie viel Uhr ist es?</b>' },
    { id: 'm3.sit.einladen', pregunta: 'Propones ir al cine.', correcta: 'Gehen wir ins Kino?', distractores: ['Gehen ins Kino wir?', 'Wir ins Kino gehen?'] },
    { id: 'm3.sit.zeit-fragen', pregunta: 'Preguntas si tiene tiempo a las cuatro.', correcta: 'Hast du um vier Zeit?', distractores: ['Hast du am vier Zeit?', 'Hast du in vier Zeit?'], tip: 'Hora → <b>um</b>.' },
    { id: 'm3.sit.zusagen', pregunta: 'Te invitan y aceptas con gusto.', correcta: 'Ja, gern. Gute Idee!', distractores: ['Tut mir leid, ich kann leider nicht.', 'Das weiß ich noch nicht.'] },
    { id: 'm3.sit.absagen', pregunta: 'Te invitan el lunes y no puedes.', correcta: 'Tut mir leid, am Montag habe ich leider keine Zeit.', distractores: ['Tut mir leid, am Montag ich habe leider keine Zeit.', 'Tut mir leid, um Montag habe ich leider keine Zeit.'], tip: 'Am Montag (1) <b>habe</b> (2) ich… · días → <b>am</b>.' },
    { id: 'm3.sit.weiss-nicht', pregunta: 'Te preguntan qué haces el lunes y todavía no lo sabes.', correcta: 'Das weiß ich noch nicht.', distractores: ['Das wisse ich noch nicht.', 'Das weißt ich noch nicht.'], tip: 'ich <b>weiß</b> (sin -e, como ich kann / ich mag).' },
    { id: 'm3.sit.wann-denn', pregunta: 'Te dicen «Vielleicht können wir mal ins Theater gehen». Preguntas cuándo.', correcta: 'Wann denn?', distractores: ['Wie oft denn?', 'Wer denn?'] },
    { id: 'm3.sit.lust', pregunta: 'Preguntas si tiene ganas de ir al cine esta noche.', correcta: 'Kannst du heute Abend? Lust auf Kino?', distractores: ['Kannst du heute Abend? Spaß auf Kino?', 'Kannst du heute Nacht? Lust in Kino?'] },
    { id: 'm3.sit.bestellen', pregunta: 'Mesero: «Guten Tag! Sie wünschen?» Pides café y pastel.', correcta: 'Eine Tasse Kaffee und einen Kuchen, bitte.', distractores: ['Eine Tasse Kaffee und ein Kuchen, bitte.', 'Eine Tasse Kaffee und eine Kuchen, bitte.'], tip: 'der Kuchen → Akkusativ: <b>einen</b> Kuchen.' },
    { id: 'm3.sit.kein-mehr', pregunta: 'Eres el mesero: ya no queda pastel.', correcta: 'Tut mir leid, aber wir haben keinen Kuchen mehr.', distractores: ['Tut mir leid, aber wir haben kein Kuchen mehr.', 'Tut mir leid, aber wir haben nicht Kuchen mehr.'], tip: 'der Kuchen → Akkusativ negativo: <b>keinen</b>. Sustantivo → kein, no nicht.' },
    { id: 'm3.sit.dann-nehme', pregunta: 'No hay pastel. Pides un té en su lugar.', correcta: 'Na gut, dann nehme ich einen Tee.', distractores: ['Na gut, dann ich nehme einen Tee.', 'Na gut, dann nehme ich ein Tee.'], tip: 'dann (1) <b>nehme</b> (2) ich · der Tee → <b>einen</b>.' },
    { id: 'm3.sit.appetit', pregunta: 'Llega la comida a la mesa. Dices:', correcta: 'Guten Appetit!', distractores: ['Gute Nacht!', 'Vielen Dank!'], tip: 'Y te responden: <b>Danke.</b>' },
    { id: 'm3.sit.lecker', pregunta: 'Pruebas la sopa: ¡está riquísima!', correcta: 'Hm, lecker!', distractores: ['Hm, komisch!', 'Hm, blöd!'] },
    { id: 'm3.sit.lieblingsessen', lit: '«¿<b>Qué</b> es tu comida favorita?» (¿cuál es tu…? → <b>Was</b> ist…?)', pregunta: 'Preguntas cuál es su comida favorita.', correcta: 'Was ist dein Lieblingsessen?', distractores: ['Was ist deine Lieblingsessen?', 'Wie ist dein Lieblingsessen?'], tip: 'das Lieblingsessen → <b>dein</b> (neutro).' },
    { id: 'm3.sit.nusskuchen', pregunta: 'die Nuss + der Kuchen = ?', correcta: 'der Nusskuchen', distractores: ['die Nusskuchen', 'das Nusskuchen'], tip: 'La ÚLTIMA palabra manda el género: der Kuchen → <b>der</b> Nusskuchen.' },
    { id: 'm3.sit.schokoladenkuchen', pregunta: 'die Schokolade + der Kuchen = ?', correcta: 'der Schokoladenkuchen', distractores: ['der Schokoladekuchen', 'die Schokoladenkuchen'], tip: '⚠ Aquí se mete una <b>-n-</b>: Schokolade<b>n</b>kuchen. Género de la última: der.' },
    { id: 'm3.sit.essen-er', pregunta: '«Was ___ Erika gern?» (essen)', correcta: 'isst', distractores: ['esst', 'iss'], tip: 'er/sie <b>isst</b> (e→i). ihr esst.' },
    { id: 'm3.sit.nehmen-du', pregunta: '«Was ___ du?» (nehmen)', correcta: 'nimmst', distractores: ['nehmst', 'nimmt'], tip: 'du <b>nimmst</b>, er <b>nimmt</b>.' },
    { id: 'm3.sit.moechte-er', pregunta: '«Er ___ einen Kaffee.» (möchte)', correcta: 'möchte', distractores: ['möchtet', 'möchtest'], tip: 'er/es/sie <b>möchte</b>, igual que ich. Sin -t.' },
    { id: 'm3.sit.mag-er', pregunta: '«Julia ___ keinen Fisch.» (mögen)', correcta: 'mag', distractores: ['magt', 'mögt'], tip: 'ich <b>mag</b> = er <b>mag</b> (sin -t).' }
  ],

  /* ---------- Opción múltiple: la hora ---------- */
  uhrzeit: [
    { id: 'm3.uhr.1500.inf', pregunta: '15:00', sub: 'informal (en la calle)', correcta: 'drei Uhr', distractores: ['fünfzehn drei', 'halb drei'] },
    { id: 'm3.uhr.1500.off', pregunta: '15:00', sub: 'oficial (radio, horarios)', correcta: 'fünfzehn Uhr', distractores: ['fünf Uhr', 'Uhr fünfzehn'] },
    { id: 'm3.uhr.1515.off', pregunta: '15:15', sub: 'oficial', correcta: 'fünfzehn Uhr fünfzehn', distractores: ['fünfzehn fünfzehn Uhr', 'Uhr fünfzehn fünfzehn'], tip: 'Oficial: hora + <b>Uhr</b> + minutos.' },
    { id: 'm3.uhr.1515.inf', pregunta: '15:15', sub: 'informal', correcta: 'Viertel nach drei', distractores: ['Viertel vor drei', 'Viertel nach vier'], tip: '<b>nach</b> = y (pasadas) · <b>vor</b> = para (faltan).' },
    { id: 'm3.uhr.1525.off', pregunta: '15:25', sub: 'oficial', correcta: 'fünfzehn Uhr fünfundzwanzig', distractores: ['fünfzehn Uhr zweiundfünfzig', 'fünfundzwanzig Uhr fünfzehn'] },
    { id: 'm3.uhr.1525.inf', pregunta: '15:25', sub: 'informal', correcta: 'fünf vor halb vier', distractores: ['fünf vor halb drei', 'fünf nach halb drei'], tip: '15:30 = halb <b>vier</b>; 5 minutos antes → fünf <b>vor</b> halb vier.' },
    { id: 'm3.uhr.1530.inf', pregunta: '15:30', sub: 'informal', correcta: 'halb vier', distractores: ['halb drei', 'drei halb'], tip: '⚠ <b>halb vier</b> = «media hacia las cuatro» = 3:30. ¡No 4:30!' },
    { id: 'm3.uhr.1535.off', pregunta: '15:35', sub: 'oficial', correcta: 'fünfzehn Uhr fünfunddreißig', distractores: ['fünfzehn Uhr dreiundfünfzig', 'fünfzehn Uhr fünfunddreißig Uhr'] },
    { id: 'm3.uhr.1535.inf', pregunta: '15:35', sub: 'informal', correcta: 'fünf nach halb vier', distractores: ['fünf nach halb drei', 'fünf vor halb vier'], tip: '15:30 = halb vier → 5 después = fünf <b>nach</b> halb vier.' },
    { id: 'm3.uhr.1545.off', pregunta: '15:45', sub: 'oficial', correcta: 'fünfzehn Uhr fünfundvierzig', distractores: ['fünfzehn Uhr vierundfünfzig', 'fünfzehn Uhr Viertel'] },
    { id: 'm3.uhr.1545.inf', pregunta: '15:45', sub: 'informal', correcta: 'Viertel vor vier', distractores: ['Viertel nach vier', 'Viertel vor drei'], tip: 'Faltan 15 para las 4 → Viertel <b>vor vier</b>.' },
    { id: 'm3.uhr.1550.off', pregunta: '15:50', sub: 'oficial', correcta: 'fünfzehn Uhr fünfzig', distractores: ['fünfzehn Uhr fünfzehn', 'fünfzig Uhr fünfzehn'] },
    { id: 'm3.uhr.1550.inf', pregunta: '15:50', sub: 'informal', correcta: 'zehn vor vier', distractores: ['zehn nach vier', 'zehn vor drei'] },
    { id: 'm3.uhr.1555.off', pregunta: '15:55', sub: 'oficial', correcta: 'fünfzehn Uhr fünfundfünfzig', distractores: ['fünfzehn Uhr fünfzig', 'fünf vor fünfzehn Uhr'] },
    { id: 'm3.uhr.1555.inf', pregunta: '15:55', sub: 'informal', correcta: 'fünf vor vier', distractores: ['fünf nach vier', 'fünf vor drei'] },
    { id: 'm3.uhr.0115.inf', pregunta: '13:15', sub: 'informal', correcta: 'Viertel nach eins', distractores: ['Viertel nach ein', 'Viertel vor eins'], tip: 'Sola al final se dice <b>eins</b>: Viertel nach eins, es ist eins.' },
    { id: 'm3.uhr.0100.inf', pregunta: '13:00', sub: 'informal', correcta: 'ein Uhr', distractores: ['eins Uhr', 'einen Uhr'], tip: '⚠ Con «Uhr»: <b>ein</b> Uhr (sin -s). Sola: es ist <b>eins</b>.' },
    { id: 'm3.uhr.0830.inf', pregunta: '8:30', sub: 'informal', correcta: 'halb neun', distractores: ['halb acht', 'acht halb'], tip: 'halb + la hora SIGUIENTE: 8:30 = halb <b>neun</b>.' },
    { id: 'm3.uhr.1010.inf', pregunta: '10:10', sub: 'informal', correcta: 'zehn nach zehn', distractores: ['zehn vor zehn', 'zehn nach elf'] },
    { id: 'm3.uhr.2000.off', pregunta: '20:00', sub: 'oficial', correcta: 'zwanzig Uhr', distractores: ['acht Uhr zwanzig', 'zwei Uhr'] },
    { id: 'm3.uhr.1930.inf', pregunta: '19:30', sub: 'informal', correcta: 'halb acht', distractores: ['halb sieben', 'halb neunzehn'], tip: 'Informal usa el reloj de 12 horas: 19:30 → halb <b>acht</b>.' }
  ],

  /* ---------- Opción múltiple: am / um / in der ---------- */
  wann: [
    { id: 'm3.wann.montag', pregunta: '___ Montag', correcta: 'am', tip: 'Días → <b>am</b>.' },
    { id: 'm3.wann.samstag', pregunta: '___ Samstag', correcta: 'am', tip: 'Días → <b>am</b>.' },
    { id: 'm3.wann.wochenende', pregunta: '___ Wochenende', correcta: 'am', tip: 'am Samstag und am Sonntag = <b>am</b> Wochenende.' },
    { id: 'm3.wann.abend', pregunta: '___ Abend', correcta: 'am', tip: 'Partes del día → <b>am</b> (salvo la noche).' },
    { id: 'm3.wann.nachmittag', pregunta: '___ Nachmittag', correcta: 'am', tip: 'Partes del día → <b>am</b>.' },
    { id: 'm3.wann.vormittag', pregunta: '___ Vormittag', correcta: 'am', tip: 'Partes del día → <b>am</b>.' },
    { id: 'm3.wann.morgen', pregunta: '___ Morgen', correcta: 'am', tip: 'Partes del día → <b>am</b>.' },
    { id: 'm3.wann.mittag', pregunta: '___ Mittag', correcta: 'am', tip: 'Partes del día → <b>am</b>.' },
    { id: 'm3.wann.nacht', pregunta: '___ Nacht', correcta: 'in der', tip: '⚠ La excepción: <b>in der</b> Nacht (die Nacht).' },
    { id: 'm3.wann.vier-uhr', pregunta: '___ vier Uhr', correcta: 'um', tip: 'Hora → <b>um</b>.' },
    { id: 'm3.wann.halb-vier', pregunta: '___ halb vier', correcta: 'um', tip: 'Hora → <b>um</b>.' },
    { id: 'm3.wann.viertel', pregunta: '___ Viertel nach eins', correcta: 'um', tip: 'Hora → <b>um</b>.' },
    { id: 'm3.wann.satz-montag', pregunta: 'Hast du ___ Montag Zeit?', correcta: 'am', tip: 'Días → <b>am</b>.' },
    { id: 'm3.wann.satz-vier', pregunta: 'Hast du ___ vier Zeit?', correcta: 'um', tip: 'Hora → <b>um</b>.' },
    { id: 'm3.wann.satz-nacht', pregunta: 'Ich schwimme nie ___ Nacht.', correcta: 'in der', tip: '⚠ <b>in der</b> Nacht.' },
    { id: 'm3.wann.satz-abend', pregunta: 'Kannst du heute Abend? — Ja, ___ Abend habe ich Zeit.', correcta: 'am', tip: 'Ojo: <b>heute</b> Abend (sin am), pero <b>am</b> Abend.' }
  ],

  /* ---------- Speaking ---------- */
  speaking: {
    fichaTitulo: 'Tu ficha — tus hobbies, tu semana y tu comida',
    fichaNota: 'Frases tuyas. Ajusta lo que no cuadre y apréndelas en voz alta.',
    ficha: [
      'Meine Hobbys sind <b>Fußball</b> und <b>Kochen</b>. Das macht Spaß.',
      'Ich kann <b>sehr gut</b> kochen, aber ich kann <b>gar nicht</b> singen.',
      'Ich spiele <b>oft</b> Fußball, <b>manchmal</b> Tennis und <b>nie</b> Schach.',
      '<b>Am Wochenende</b> fahre ich Rad. <b>Am Abend</b> lese ich.',
      'Ich mag Kaffee und Schokolade. Ich mag <b>keinen</b> Käse.',
      'Zum Frühstück esse ich Brot mit Marmelade. Mein Lieblingsgetränk ist Kaffee.'
    ],
    aviso: '<b>Las dos que te delatan:</b> con modal el infinitivo va AL FINAL (Ich <b>kann</b> gut <b>kochen</b>). Y si empiezas por el tiempo, el verbo sigue 2.º: <b>Am Montag habe ich</b> keine Zeit (no «am Montag ich habe»).',
    dialogoNota: 'Elige «Ensayo» para tapar tu rol: dices la línea en voz alta y luego la destapas para comprobar.',
    dialogos: [
      { titulo: 'Parte 1 — hobbies y lo que sabes hacer', lineas: [
        { rol: 'A', linea: 'Was sind deine Hobbys?' },
        { rol: 'B', linea: 'Meine Hobbys sind Tanzen und Kochen. Und du? Was machst du gern?' },
        { rol: 'A', linea: 'Ich spiele gern Fußball. Kannst du gut kochen?' },
        { rol: 'B', linea: 'Ja, ich kann sehr gut kochen. Aber ich kann gar nicht singen.' },
        { rol: 'A', linea: 'Wie oft tanzt du?' },
        { rol: 'B', linea: 'Ich tanze oft, am Wochenende immer. Das macht Spaß.' },
        { rol: 'A', linea: 'Du kannst wirklich toll tanzen!' },
        { rol: 'B', linea: 'Oh, danke!' } ] },
      { titulo: 'Parte 2 — quedar (sich verabreden)', lineas: [
        { rol: 'A', linea: 'Hallo! Was machst du heute Nachmittag?' },
        { rol: 'B', linea: 'Das weiß ich noch nicht.' },
        { rol: 'A', linea: 'Gehen wir ins Kino? Hast du um vier Zeit?' },
        { rol: 'B', linea: 'Tut mir leid, ich kann leider nicht. Heute habe ich keine Zeit.' },
        { rol: 'A', linea: 'Schade. Vielleicht können wir am Samstag ins Theater gehen.' },
        { rol: 'B', linea: 'Ja, gern. Gute Idee! Wann denn?' },
        { rol: 'A', linea: 'Am Samstag um halb acht.' },
        { rol: 'B', linea: 'Okay, klar. Da kann ich.' } ] },
      { titulo: 'Parte 3 — en el café (bestellen)', lineas: [
        { rol: 'A', linea: 'Guten Tag! Sie wünschen?' },
        { rol: 'B', linea: 'Eine Tasse Kaffee und einen Kuchen, bitte.' },
        { rol: 'A', linea: 'Eine Tasse Kaffee und einen Kuchen … Tut mir leid, aber wir haben keinen Kuchen mehr. Möchten Sie einen Nusskuchen?' },
        { rol: 'B', linea: 'Nein, danke. Na gut, dann nehme ich einen Tee.' },
        { rol: 'A', linea: 'Gern. … Guten Appetit!' },
        { rol: 'B', linea: 'Danke. Hm, lecker!' } ] },
      { titulo: 'Parte 4 — gustos (Ich auch / Ich schon)', lineas: [
        { rol: 'A', linea: 'Ich mag Schokolade.' },
        { rol: 'B', linea: 'Ich auch! Aber ich mag keinen Käse.' },
        { rol: 'A', linea: 'Ich schon! Ich liebe Käse. Ich mag keinen Salat.' },
        { rol: 'B', linea: 'Ich auch nicht! Was isst du gern zum Frühstück?' },
        { rol: 'A', linea: 'Ich esse gern Brötchen mit Marmelade. Was ist dein Lieblingsessen?' },
        { rol: 'B', linea: 'Mein Lieblingsessen ist Fisch. Ich esse kein Fleisch.' } ] }
    ],
    rescateNota: 'Si te quedas en blanco, estas te salvan y además <b>suman puntos</b>.',
    rescate: [
      { de: 'Wie bitte? / Noch einmal, bitte.', lit: '«¿Cómo, por favor? / <b>Todavía una vez</b>, por favor.» · EN: once more', es: '¿Cómo? / Otra vez, por favor.' },
      { de: 'Das weiß ich noch nicht.', lit: '«<b>Eso sé yo</b> todavía no.» (verbo 2.º)', es: 'Todavía no lo sé.' },
      { de: 'Und du? / Und Sie?', es: '¿Y tú? / ¿Y usted?' },
      { de: 'Wie findest du das?', lit: '«¿<b>Cómo</b> encuentras eso?» · EN: How do you find it?', es: '¿Qué te parece?' },
      { de: 'Ich auch! / Ich nicht! / Ich auch nicht! / Ich schon!', lit: '«Yo también / yo no / yo también no / yo <b>sí</b>»', es: 'Yo también / Yo no / Yo tampoco / Yo sí' },
      { de: 'Wann denn?', lit: '«¿Cuándo, <b>pues</b>?»', es: '¿Cuándo, entonces?' },
      { de: 'Tut mir leid, ich kann leider nicht.', lit: '«<b>Me hace daño</b>, puedo lamentablemente no.»', es: 'Lo siento, no puedo.' }
    ],
    promptIA: 'Eres mi profesor de alemán. Estoy en nivel A1.1 (Momente A1.1, Lektionen 7-9). Mañana tengo un examen.\n\nTemas permitidos SOLO: hobbies (Fußball/Tennis/Gitarre/Schach spielen, Rad/Ski fahren, reiten, tanzen, kochen, singen, schwimmen, fotografieren, malen, backen), qué tan bien sé hacer algo (gar nicht, nicht so gut, ein bisschen, gut, sehr gut, toll, super), frecuencia (Wie oft? immer, oft, manchmal, nie), opinar (Ich finde das toll/normal/komisch/blöd/interessant/lustig), cumplidos y agradecer, días de la semana, partes del día, la hora oficial e informal (Viertel nach, halb, Viertel vor), quedar con alguien (Hast du um vier Zeit? Gehen wir ins Kino? Tut mir leid, ich habe keine Zeit), lugares (Kino, Museum, Theater, Café, Ausstellung, Klub, Disco, Schwimmbad, Konzert, Restaurant, Bar, Fitnessstudio), comida y bebida (Schokolade, Kuchen, Suppe, Apfel, Tee, Orange, Fisch, Tomate, Brot, Salat, Käse, Kaffee, Fleisch, Brötchen, Marmelade, Saft), gustos (Ich mag / Ich mag keinen... — Ich auch / Ich nicht / Ich auch nicht / Ich schon), Frühstück/Mittagessen/Abendessen, Lieblingsessen, pedir en un café (Sie wünschen? Eine Tasse Kaffee und einen Kuchen, bitte. Wir haben keinen Kuchen mehr).\n\nGramática: modal können (Satzklammer: el infinitivo al final), mögen, möchte, wissen, verbos con cambio vocálico (lesen, treffen, fahren, essen, nehmen), am/um/in der, el verbo en posición 2 (Am Montag habe ich keine Zeit), palabras compuestas (Nusskuchen, Schokoladenkuchen), Akkusativ con kein/ein.\n\nNO uses nada fuera de ese nivel: nada de Perfekt, nada de Dativ, nada de verbos separables.\n\nHaz esto: hazme una pregunta a la vez y espera mi respuesta. Obligame a usar können con el infinitivo al final, a empezar frases por el tiempo (Am Wochenende..., Heute Abend...) y a decir la hora. Corrige cada error mío inmediatamente, explícame el porqué en español en una línea, y sigue. De vez en cuando haz un roleplay corto: quedar para ir al cine, o pedir en un café. Empieza ya.'
  },

  /* ---------- W-Fragen: la palabra W que usa el alemán, no la que traduce el español ----------
     Repasa M1–M3. pregunta = español natural + el molde alemán con el hueco. lit = cómo lo piensa el alemán. */
  wfragen: [
    { id: 'm3.wf.email', pregunta: '¿Cuál es tu correo electrónico?<br><b>___ ist deine E-Mail-Adresse?</b>', correcta: 'Wie', distractores: ['Welche', 'Was', 'Wo'],
      lit: '«¿<b>Cómo</b> es tu correo?»', tip: 'Datos (correo, contraseña, nombre) → <b>Wie ist …?</b> Nunca <s>Welche ist</s>: Welche va pegado a un sustantivo.' },
    { id: 'm3.wf.passwort', pregunta: '¿Cuál es la contraseña?<br><b>___ ist das Passwort?</b>', correcta: 'Wie', distractores: ['Welches', 'Was', 'Wer'],
      lit: '«¿<b>Cómo</b> es la contraseña?»', tip: 'Igual que el correo: <b>Wie ist …?</b>' },
    { id: 'm3.wf.name', pregunta: '¿Cuál es tu nombre?<br><b>___ heißt du?</b>', correcta: 'Wie', distractores: ['Was', 'Welche', 'Wer'],
      lit: '«¿<b>Cómo</b> te llamas?»', tip: 'Nombre → <b>Wie heißt du?</b> (heißen = llamarse).' },
    { id: 'm3.wf.alt', pregunta: '¿Cuántos años tienes?<br><b>___ alt bist du?</b>', correcta: 'Wie', distractores: ['Wie viel', 'Was', 'Wann'],
      lit: '«¿<b>Cómo</b> de viejo <b>eres</b>?»', tip: 'Edad = <b>Wie alt + sein</b>. Ni «cuántos» ni «tener»: Ich <b>bin</b> 24.' },
    { id: 'm3.wf.uhr', pregunta: '¿Qué hora es?<br><b>___ spät ist es?</b>', correcta: 'Wie', distractores: ['Was', 'Wann', 'Welche'],
      lit: '«¿<b>Cómo</b> de tarde es?»', tip: 'La hora → <b>Wie spät ist es?</b> o <b>Wie viel Uhr ist es?</b> Nunca <s>Was Uhr</s>.' },
    { id: 'm3.wf.finden', pregunta: '¿Qué te parece eso?<br><b>___ findest du das?</b>', correcta: 'Wie', distractores: ['Was', 'Welche', 'Wo'],
      lit: '«¿<b>Cómo</b> encuentras eso?»', tip: 'Opinión → <b>Wie findest du …?</b> — Ich finde das toll.' },
    { id: 'm3.wf.geht', pregunta: '¿Qué tal?<br><b>___ geht’s?</b>', correcta: 'Wie', distractores: ['Was', 'Wo', 'Wer'],
      lit: '«¿<b>Cómo</b> va?»', tip: '«¿Qué tal?» = <b>Wie geht’s?</b> / Wie geht es dir?' },
    { id: 'm3.wf.deutsch', pregunta: '¿Cómo se dice «mesa» en alemán?<br><b>___ heißt «mesa» auf Deutsch?</b>', correcta: 'Wie', distractores: ['Was', 'Welche', 'Wo'],
      lit: '«¿<b>Cómo</b> se llama «mesa» en alemán?»', tip: 'Aquí el alemán usa <b>heißen</b> (llamarse), no «decir».' },
    { id: 'm3.wf.kostet', pregunta: '¿Cuánto cuesta el sofá?<br><b>___ kostet das Sofa?</b>', correcta: 'Wie viel', distractores: ['Wie oft', 'Welche', 'Wann'],
      lit: '«¿<b>Cuánto</b> cuesta el sofá?»', tip: 'También vale <b>Was kostet …?</b> («¿qué cuesta?»).' },
    { id: 'm3.wf.oft', pregunta: '¿Cuántas veces juegas tenis?<br><b>___ spielst du Tennis?</b>', correcta: 'Wie oft', distractores: ['Wie viel', 'Wann', 'Was'],
      lit: '«¿<b>Cómo de</b> seguido juegas tenis?»', tip: 'Frecuencia = <b>Wie oft?</b> — immer, oft, manchmal, nie. «Wie viel» es para cantidad/precio.' },
    { id: 'm3.wf.hobbys', pregunta: '¿Cuáles son tus hobbies?<br><b>___ sind deine Hobbys?</b>', correcta: 'Was', distractores: ['Welche', 'Wie', 'Wer'],
      lit: '«¿<b>Qué</b> son tus hobbies?»', tip: '«¿Cuál(es) es/son tu(s) …?» con gustos → <b>Was ist / sind …?</b> (Welche solo con sustantivo detrás: Welche Hobbys hast du?)' },
    { id: 'm3.wf.lieblingsessen', pregunta: '¿Cuál es tu comida favorita?<br><b>___ ist dein Lieblingsessen?</b>', correcta: 'Was', distractores: ['Welche', 'Wie', 'Wo'],
      lit: '«¿<b>Qué</b> es tu comida favorita?»', tip: 'Favorito → <b>Was ist dein Lieblings…?</b>' },
    { id: 'm3.wf.sprachen', pregunta: '¿Qué idiomas hablas?<br><b>___ Sprachen sprichst du?</b>', correcta: 'Welche', distractores: ['Was', 'Wie', 'Wie viel'],
      lit: '«¿<b>Cuáles</b> idiomas hablas?»', tip: '«qué + sustantivo» (qué idiomas, qué día…) → <b>Welche</b> + sustantivo. Elegir entre opciones.' },
    { id: 'm3.wf.beruflich', pregunta: '¿A qué te dedicas?<br><b>___ machst du beruflich?</b>', correcta: 'Was', distractores: ['Wie', 'Welche', 'Wo'],
      lit: '«¿<b>Qué</b> haces profesionalmente?»', tip: 'Profesión → <b>Was machst du beruflich?</b> — Ich bin Student.' },
    { id: 'm3.wf.woher', pregunta: '¿De dónde eres?<br><b>___ kommst du?</b>', correcta: 'Woher', distractores: ['Wo', 'Wie', 'Was'],
      lit: '«¿De dónde <b>vienes</b>?»', tip: 'Origen → <b>Woher kommst du?</b> (con kommen, no sein) — Ich komme aus Peru.' },
    { id: 'm3.wf.wo', pregunta: '¿Dónde vives?<br><b>___ wohnst du?</b>', correcta: 'Wo', distractores: ['Woher', 'Wie', 'Was'],
      lit: '«¿<b>Dónde</b> vives?»', tip: 'Lugar fijo → <b>Wo</b>. Origen → <b>Woher</b>.' },
    { id: 'm3.wf.wann', pregunta: '¿Cuándo tienes tiempo?<br><b>___ hast du Zeit?</b>', correcta: 'Wann', distractores: ['Wie', 'Wo', 'Wie oft'],
      lit: '«¿<b>Cuándo</b> tienes tiempo?»', tip: '<b>Wann?</b> — Am Montag. / Um vier.' },
    { id: 'm3.wf.wer', pregunta: '¿Quién sabe nadar?<br><b>___ kann schwimmen?</b>', correcta: 'Wer', distractores: ['Wie', 'Was', 'Wo'],
      lit: '«¿<b>Quién</b> puede nadar?»', tip: '<b>Wer</b> = quién (persona). <b>Was</b> = qué (cosa). ⚠ Wer ≠ where.' },
    { id: 'm3.wf.was-ist-das', pregunta: '¿Qué es eso?<br><b>___ ist das?</b>', correcta: 'Was', distractores: ['Wer', 'Wie', 'Welche'],
      lit: '«¿<b>Qué</b> es eso?»', tip: 'Cosa → <b>Was ist das?</b> Persona → <b>Wer ist das?</b>' }
  ],

  /* ---------- Chuleta ---------- */
  /* Escenas de la chuleta visual (visual.js), con frases de la unidad. lineas: [1 = tú / 0 = la otra persona, alemán, español]. */
  escenas: [
    { emo: "☕", lugar: "En el café", decor: "🪟 ☕ 🍰 🪴", otro: "👩‍🍳", voz: 'f', lineas: [
      [0, "Guten Tag! Sie wünschen?", "¡Buenos días! ¿Qué desea?"],
      [1, "Eine Tasse Kaffee und einen Kuchen, bitte.", "Una taza de café y un pastel, por favor."],
      [0, "Tut mir leid, aber wir haben keinen Kuchen mehr. Möchten Sie einen Nusskuchen?", "Lo siento, ya no hay pastel. ¿Quiere uno de nueces?"],
      [1, "Nein, danke. Na gut, dann nehme ich einen Tee.", "No, gracias. Bueno, entonces tomo un té."],
      [0, "Gern. Guten Appetit!", "Con gusto. ¡Buen provecho!"],
      [1, "Danke. Hm, lecker!", "Gracias. ¡Mmm, rico!"]
    ] },
    { emo: "🎬", lugar: "Quedar para salir", decor: "🎬 🍿 🎭 🕢", otro: "👩", voz: 'f', lineas: [
      [0, "Hallo! Was machst du heute Nachmittag?", "¡Hola! ¿Qué haces hoy en la tarde?"],
      [1, "Das weiß ich noch nicht.", "Todavía no sé."],
      [0, "Gehen wir ins Kino? Hast du um vier Zeit?", "¿Vamos al cine? ¿Tienes tiempo a las cuatro?"],
      [1, "Tut mir leid, ich kann leider nicht.", "Lo siento, no puedo."],
      [0, "Schade. Vielleicht können wir am Samstag ins Theater gehen.", "Qué pena. Quizás podamos ir al teatro el sábado."],
      [1, "Ja, gern. Gute Idee! Wann denn?", "Sí, con gusto. ¡Buena idea! ¿Cuándo?"],
      [0, "Am Samstag um halb acht.", "El sábado a las siete y media."],
      [1, "Okay, klar. Da kann ich.", "Vale, claro. Ahí sí puedo."]
    ] },
    { emo: "⚽", lugar: "Hobbies", decor: "⚽ 🎸 💃 🏊", otro: "👩", voz: 'f', lineas: [
      [0, "Was sind deine Hobbys?", "¿Cuáles son tus hobbies?"],
      [1, "Ich spiele gern Fußball. Und du? Was machst du gern?", "Me gusta jugar fútbol. ¿Y a ti qué te gusta hacer?"],
      [0, "Ich tanze oft, am Wochenende immer. Das macht Spaß.", "Bailo a menudo, el fin de semana siempre. Es divertido."],
      [1, "Kannst du gut kochen?", "¿Sabes cocinar bien?"],
      [0, "Ja, ich kann sehr gut kochen. Aber ich kann gar nicht singen.", "Sí, cocino muy bien. Pero no sé cantar nada."]
    ] },
    { emo: "😋", lugar: "Me gusta, no me gusta", decor: "🍫 🧀 🥗 🐟", otro: "👩", voz: 'f', lineas: [
      [0, "Ich mag Schokolade.", "Me gusta el chocolate."],
      [1, "Ich auch! Aber ich mag keinen Käse.", "¡A mí también! Pero no me gusta el queso."],
      [0, "Ich schon! Ich mag keinen Salat.", "¡A mí sí! No me gusta la ensalada."],
      [1, "Ich auch nicht! Was ist dein Lieblingsessen?", "¡A mí tampoco! ¿Cuál es tu comida favorita?"],
      [0, "Mein Lieblingsessen ist Fisch. Ich esse kein Fleisch.", "Mi comida favorita es el pescado. No como carne."]
    ] }
  ],

  chuleta: [
    { titulo: 'W-Fragen: no traduzcas la palabra', html:
      '<table><tr><th>Español</th><th>Alemán</th><th>se piensa</th></tr>' +
        '<tr><td>¿<b>Cuál</b> es tu correo / contraseña?</td><td><b class="hl">Wie</b> ist …?</td><td>¿cómo es…?</td></tr>' +
        '<tr><td>¿<b>Cuántos</b> años tienes?</td><td><b class="hl">Wie</b> alt bist du?</td><td>¿cómo de viejo eres?</td></tr>' +
        '<tr><td>¿<b>Qué</b> hora es?</td><td><b class="hl">Wie</b> spät ist es?</td><td>¿cómo de tarde es?</td></tr>' +
        '<tr><td>¿<b>Qué</b> te parece?</td><td><b class="hl">Wie</b> findest du das?</td><td>¿cómo lo encuentras?</td></tr>' +
        '<tr><td>¿<b>Qué</b> tal?</td><td><b class="hl">Wie</b> geht’s?</td><td>¿cómo va?</td></tr>' +
        '<tr><td>¿<b>Cuál</b> es tu comida favorita? / ¿<b>Cuáles</b> son tus hobbies?</td><td><b class="hl">Was</b> ist / sind …?</td><td>¿qué es/son…?</td></tr>' +
        '<tr><td>¿<b>Qué</b> idiomas hablas?</td><td><b class="hl">Welche</b> Sprachen …?</td><td>qué + sustantivo</td></tr>' +
        '<tr><td>¿De dónde <b>eres</b>?</td><td><b class="hl">Woher kommst</b> du?</td><td>¿de dónde vienes?</td></tr>' +
        '<tr><td>¿<b>Cuántas veces</b>…?</td><td><b class="hl">Wie oft</b> …?</td><td>¿cómo de seguido?</td></tr></table>' +
        '<p class="note" style="margin:8px 0 0"><b>Welche</b> va siempre pegado a un sustantivo (Welche Sprachen, welcher Tag). «¿Cuál es…?» sin sustantivo detrás → casi siempre <b>Wie ist…?</b> (datos) o <b>Was ist…?</b> (gustos).</p>' },
    { titulo: 'Verbos del módulo', html:
      '<table><tr><th></th><th>können</th><th>mögen</th><th>möchte</th><th>wissen</th></tr>' +
      '<tr><td class="pr">ich</td><td><b class="hl">kann</b></td><td><b class="hl">mag</b></td><td>möchte</td><td><b class="hl">weiß</b></td></tr>' +
      '<tr><td class="pr">du</td><td><b class="hl">kannst</b></td><td><b class="hl">magst</b></td><td>möchtest</td><td><b class="hl">weißt</b></td></tr>' +
      '<tr><td class="pr">er/es/sie</td><td><b class="hl">kann</b></td><td><b class="hl">mag</b></td><td><b class="hl">möchte</b></td><td><b class="hl">weiß</b></td></tr>' +
      '<tr><td class="pr">wir</td><td>können</td><td>mögen</td><td>möchten</td><td>wissen</td></tr>' +
      '<tr><td class="pr">ihr</td><td>könnt</td><td>mögt</td><td>möchtet</td><td>wisst</td></tr>' +
      '<tr><td class="pr">sie/Sie</td><td>können</td><td>mögen</td><td>möchten</td><td>wissen</td></tr></table>' +
      '<p class="note" style="margin:6px 0 0">Los cuatro: <b>ich = er/es/sie</b>, sin -e ni -t.</p>' +
      '<table style="margin-top:8px"><tr><th></th><th>lesen</th><th>treffen</th><th>fahren</th><th>essen</th><th>nehmen</th><th>finden</th></tr>' +
      '<tr><td class="pr">ich</td><td>lese</td><td>treffe</td><td>fahre</td><td>esse</td><td>nehme</td><td>finde</td></tr>' +
      '<tr><td class="pr">du</td><td><b class="hl">liest</b></td><td><b class="hl">triffst</b></td><td><b class="hl">fährst</b></td><td><b class="hl">isst</b></td><td><b class="hl">nimmst</b></td><td><b class="hl">findest</b></td></tr>' +
      '<tr><td class="pr">er/es/sie</td><td><b class="hl">liest</b></td><td><b class="hl">trifft</b></td><td><b class="hl">fährt</b></td><td><b class="hl">isst</b></td><td><b class="hl">nimmt</b></td><td><b class="hl">findet</b></td></tr>' +
      '<tr><td class="pr">wir</td><td>lesen</td><td>treffen</td><td>fahren</td><td>essen</td><td>nehmen</td><td>finden</td></tr>' +
      '<tr><td class="pr">ihr</td><td>lest</td><td>trefft</td><td>fahrt</td><td>esst</td><td>nehmt</td><td><b class="hl">findet</b></td></tr>' +
      '<tr><td class="pr">sie/Sie</td><td>lesen</td><td>treffen</td><td>fahren</td><td>essen</td><td>nehmen</td><td>finden</td></tr></table>' +
      '<p class="note" style="margin:6px 0 0">El cambio de vocal es <b>solo en du y er/es/sie</b>. ihr vuelve a la normal: ihr <b>fahrt</b>, ihr <b>esst</b>.</p>' },
    { titulo: 'Satzklammer: modal + infinitivo al final', html:
      '<table><tr><th></th><th></th><th>pos. 2</th><th></th><th>final</th></tr>' +
      '<tr><td class="pr">Afirmación</td><td>Sie</td><td><b class="hl">können</b></td><td>wirklich super</td><td><b class="hl">tanzen</b>!</td></tr>' +
      '<tr><td class="pr"></td><td>Meine Enkelin</td><td><b class="hl">kann</b></td><td>auch gut</td><td><b class="hl">tanzen</b>.</td></tr>' +
      '<tr><td class="pr">W-Frage</td><td>Wer</td><td><b class="hl">kann</b></td><td>toll</td><td><b class="hl">malen</b>?</td></tr>' +
      '<tr><td class="pr">Sí/No</td><td></td><td><b class="hl">Kannst</b></td><td>du</td><td><b class="hl">schwimmen</b>?</td></tr></table>' +
      '<p class="note" style="margin:6px 0 0">Ich kann <b>gar nicht / nicht so gut / ein bisschen / gut / sehr gut / toll / super</b> kochen.</p>' },
    { titulo: 'El verbo siempre en posición 2', html:
      '<table><tr><th>1</th><th>2</th><th></th></tr>' +
      '<tr><td>Julia</td><td><b class="hl">hat</b></td><td>am Montag keine Zeit.</td></tr>' +
      '<tr><td>Am Montag</td><td><b class="hl">hat</b></td><td>Julia keine Zeit.</td></tr>' +
      '<tr><td>Heute Abend</td><td><b class="hl">habe</b></td><td>ich leider keine Zeit.</td></tr>' +
      '<tr><td>Dann</td><td><b class="hl">nehme</b></td><td>ich einen Tee.</td></tr></table>' +
      '<p class="note" style="margin:6px 0 0">Si la frase empieza por otra cosa (tiempo, dann…), el sujeto se pasa <b>detrás del verbo</b>. Nunca <s>Am Montag ich habe</s>.</p>' },
    { titulo: 'Wann? am · um · in der · la hora', html:
      '<table><tr><td class="pr"><b>am</b></td><td>Montag / Dienstag … · Wochenende · Morgen · Vormittag · Mittag · Nachmittag · Abend</td></tr>' +
      '<tr><td class="pr">⚠ <b>in der</b></td><td>Nacht</td></tr>' +
      '<tr><td class="pr"><b>um</b></td><td>ein Uhr / eins / zwei … · ein Uhr fünfzehn / Viertel nach eins / drei …</td></tr></table>' +
      '<table style="margin-top:8px"><tr><th></th><th>oficial</th><th>informal</th></tr>' +
      '<tr><td class="pr">15:00</td><td>fünfzehn Uhr</td><td>drei (Uhr)</td></tr>' +
      '<tr><td class="pr">15:15</td><td>fünfzehn Uhr fünfzehn</td><td>Viertel nach drei</td></tr>' +
      '<tr><td class="pr">15:25</td><td>fünfzehn Uhr fünfundzwanzig</td><td>fünf vor halb vier</td></tr>' +
      '<tr><td class="pr">15:30</td><td>fünfzehn Uhr dreißig</td><td><b class="hl">halb vier</b></td></tr>' +
      '<tr><td class="pr">15:35</td><td>fünfzehn Uhr fünfunddreißig</td><td>fünf nach halb vier</td></tr>' +
      '<tr><td class="pr">15:45</td><td>fünfzehn Uhr fünfundvierzig</td><td>Viertel vor vier</td></tr>' +
      '<tr><td class="pr">15:50</td><td>fünfzehn Uhr fünfzig</td><td>zehn vor vier</td></tr></table>' +
      '<p class="note" style="margin:6px 0 0">⚠ <b>halb</b> mira a la hora SIGUIENTE: halb vier = 3:30. Pregunta: <b>Wie spät ist es? / Wie viel Uhr ist es?</b> — Es ist halb vier.</p>' },
    { titulo: 'Gustos y Nomen + Nomen', html:
      '<table><tr><th></th><th>😀 yo igual</th><th>🙁 yo al revés</th></tr>' +
      '<tr><td class="pr">Ich mag …</td><td>Ich auch!</td><td>Ich nicht!</td></tr>' +
      '<tr><td class="pr">Ich mag keinen / kein / keine …</td><td>Ich auch nicht!</td><td><b class="hl">Ich schon!</b></td></tr></table>' +
      '<p class="note" style="margin:6px 0 0">Akkusativ: Ich mag <b>keinen</b> Käse/Salat (der) · <b>kein</b> Fleisch (das) · <b>keine</b> Suppe (die).</p>' +
      '<table style="margin-top:8px"><tr><td><span class="die">die</span> Nuss + <span class="der">der</span> Kuchen</td><td>= <span class="der">der</span> Nusskuchen</td></tr>' +
      '<tr><td>⚠ <span class="die">die</span> Schokolade + <span class="der">der</span> Kuchen</td><td>= <span class="der">der</span> Schokolade<b class="hl">n</b>kuchen</td></tr></table>' +
      '<p class="note" style="margin:6px 0 0">El género lo pone la <b>última</b> palabra.</p>' },
    { titulo: 'Frases para cada momento', html:
      '<table>' +
      '<tr><td class="pr">opinar</td><td>Ich finde das toll/super/normal/komisch/blöd/interessant/lustig. — Wie findest du das?</td></tr>' +
      '<tr><td class="pr">cumplidos</td><td>Sie können / Du kannst ja/aber/wirklich toll/super Ski fahren! — Vielen Dank! / Oh danke! / Danke sehr! / Herzlichen Dank!</td></tr>' +
      '<tr><td class="pr">saber hacer</td><td>Ich kann (gar) nicht / nicht so gut / ein bisschen / (sehr) gut / toll / super kochen.</td></tr>' +
      '<tr><td class="pr">frecuencia</td><td>Wie oft …? — Ich … immer/oft/manchmal/nie …</td></tr>' +
      '<tr><td class="pr">hobbies</td><td>Was sind deine Hobbys? — Meine Hobbys sind … und … · Was machst du gern? — Ich … gern. Mein Lieblings-… ist … · Was machst du in deiner Freizeit? — Ich liebe … Das macht Spaß.</td></tr>' +
      '<tr><td class="pr">la hora</td><td>Wie spät ist es? / Wie viel Uhr ist es? — Es ist halb vier.</td></tr>' +
      '<tr><td class="pr">quedar</td><td>Hast du um vier / am Abend Zeit? — Ja, (gern). / Gute Idee! / Okay. / Ja, klar. / Ja, da kann ich. / Vielleicht. · Was machst du heute Nachmittag / am Montag? — Das weiß ich noch nicht. · Vielleicht können wir mal wieder / heute Abend ins Theater gehen. — Wann denn? · Gehen wir ins Kino? / Kannst du heute Abend? Lust auf …? — Tut mir leid, ich kann leider nicht. / (Nein,) heute Abend habe ich (leider) keine Zeit.</td></tr>' +
      '<tr><td class="pr">gustos</td><td>Ich mag/liebe … — Ich auch! / Ich nicht! · Ich mag keinen/kein/keine … — Ich auch nicht! / Ich schon! · Was isst/trinkst du gern (zum Frühstück/Mittagessen/Abendessen)? — Ich esse/trinke gern … Hm, lecker! · Was ist dein Lieblingsessen/Lieblingsgetränk?</td></tr>' +
      '<tr><td class="pr">café</td><td>Guten Tag! Sie wünschen? — Eine Tasse Kaffee und einen Kuchen, bitte. Ich möchte / nehme … bitte. — Tut mir leid, aber wir haben keinen Kuchen mehr. Möchten Sie …? — (Na gut, / Schade,) dann nehme ich … · Guten Appetit! — Danke.</td></tr>' +
      '</table>' }
  ],

  /* ---------- Pestañas ---------- */
  pestanas: [
    { id: 'ver', g: 'ver', nombre: 'Chuleta', bloques: [{ drill: 'visual', patrones: ['modal', 'v2', 'zeit', 'wfrage'], akk: true }] },
    { id: 'juego', g: 'art', nombre: 'Juego', bloques: [{ drill: 'mundos', h2: '¿En qué mundo vive?' }] },
    { id: 'voc', g: 'pal', nombre: 'Tarjetas', bloques: [{ drill: 'flashcards' }] },
    { id: 'conj', g: 'gram', nombre: 'Conjugar', bloques: [
      { drill: 'conjugacion', h2: 'Drill de conjugación', nota: 'Escribe la forma correcta y pulsa Enter.',
        grupos: [['können · mögen · möchte · wissen', 'modal'], ['e→i(e) · a→ä', 'vokalwechsel'], ['-e- extra', 'e-extra'], ['Regulares', 'regulares']] },
      { html: '<div class="card"><h3 style="margin-top:0">Las trampas</h3><ul>' +
        '<li><b>können, mögen, möchte, wissen</b>: ich = er, <b>sin -t</b>: ich/er <b class="hl">kann</b>, <b class="hl">mag</b>, <b class="hl">möchte</b>, <b class="hl">weiß</b>.</li>' +
        '<li><b>Cambio de vocal solo en du y er</b>: <b class="hl">isst</b>, <b class="hl">liest</b>, <b class="hl">nimmst / nimmt</b>, <b class="hl">triffst / trifft</b>, <b class="hl">fährst / fährt</b>. Pero ihr esst, ihr fahrt.</li>' +
        '<li><b>du isst / du liest / du tanzt</b>: la raíz ya acaba en s/ß/z, no se añade otra s.</li>' +
        '</ul></div>' }
    ] },
    { id: 'frases', g: 'gram', nombre: 'Frases', bloques: [
      { drill: 'constructor_frases', h2: 'Construye la frase', nota: 'Toca las palabras en orden. Toca una palabra de arriba para quitarla.' },
      { html: '<div class="card"><h3 style="margin-top:0">Las 2 reglas de orden</h3><ul>' +
        '<li><b>Modal → infinitivo al final:</b> Ich <b class="hl">kann</b> gut <b class="hl">tanzen</b>. <b class="hl">Kannst</b> du <b class="hl">schwimmen</b>?</li>' +
        '<li><b>Verbo en posición 2</b>, aunque empieces por otra cosa: <b>Am Montag</b> <b class="hl">hat</b> Julia keine Zeit. <b>Dann</b> <b class="hl">nehme</b> ich einen Tee.</li>' +
        '</ul></div>' }
    ] },
    { id: 'zeit', g: 'gram', nombre: 'Hora y Wann?', bloques: [
      { drill: 'opciones', fuente: 'wann', h2: 'am · um · in der', nota: 'Elige la preposición. Con el teclado: 1–3.',
        fijas: ['am', 'um', 'in der'], estilo: 'font-size:21px;font-weight:600', puntuar: true, espera: 1200 },
      { drill: 'opciones', fuente: 'uhrzeit', h2: 'Wie spät ist es?', nota: 'Elige cómo se dice la hora. «oficial» = 24 h con Uhr; «informal» = como se habla.',
        estilo: 'font-size:34px;font-weight:700;letter-spacing:1px', puntuar: true, espera: 1500, decirRespuesta: true },
      { html: '<div class="card"><h3 style="margin-top:0">La trampa de la hora</h3><ul>' +
        '<li><b class="hl">halb vier</b> = 3:30 (media hora <b>hacia</b> las cuatro). Siempre la hora SIGUIENTE.</li>' +
        '<li><b>nach</b> = y (pasadas): Viertel nach drei = 3:15 · <b>vor</b> = para (faltan): Viertel vor vier = 3:45.</li>' +
        '<li><b>ein Uhr</b> (con Uhr, sin -s) pero <b>Es ist eins</b> / Viertel nach <b>eins</b>.</li>' +
        '<li>Días y partes del día → <b>am</b> · ⚠ <b>in der</b> Nacht · hora → <b>um</b>.</li>' +
        '</ul></div>' }
    ] },
    { id: 'art', g: 'art', nombre: 'En frases', bloques: [
      { drill: 'articulos', h2: 'Ich mag keinen Käse · Ich möchte einen Kuchen', nota: 'Elige el artículo. Mira el caso y el tipo que te pide. Con el teclado: 1–4 y Enter.',
        sinPluralVale: true,
        modos: [
          { nombre: 'Mezcla', casos: ['nom', 'akk'], conPron: true },
          { nombre: 'Akkusativ', casos: ['akk'] },
          { nombre: '⚠ Trampas', casos: ['nom', 'akk'], solo: 'trampas' },
          { nombre: 'er / es / sie', casos: [], pron: true }
        ],
        plantillas: [
          { caso: 'akk', tipo: 'neg', t: 'Ich mag ___ {N}.', cats: ['Comida y bebida'] },
          { caso: 'akk', tipo: 'neg', t: 'Tut mir leid, wir haben ___ {N} mehr.', cats: ['Comida y bebida', 'Comidas y restaurante'] },
          { caso: 'akk', tipo: 'indef', t: 'Ich möchte ___ {N}, bitte.', cats: ['Comida y bebida', 'Comidas y restaurante'] },
          { caso: 'akk', tipo: 'indef', t: 'Na gut, dann nehme ich ___ {N}.', cats: ['Comida y bebida', 'Comidas y restaurante'] },
          { caso: 'akk', tipo: 'def', t: 'Wie findest du ___ {N}?' },
          { caso: 'nom', tipo: 'def', t: '___ {N} ist lecker!', cats: ['Comida y bebida', 'Comidas y restaurante'] },
          { caso: 'nom', tipo: 'def', t: '___ {N} ist toll.', cats: ['Lugares'] },
          { caso: 'nom', tipo: 'indef', t: 'Hier ist ___ {N}.', cats: ['Lugares'] },
          { caso: 'nom', tipo: 'neg', t: 'Nein, das ist ___ {N}.', cats: ['Lugares'] },
          { caso: 'akk', tipo: 'neg', pl: true, t: 'Ich mag ___ {N}.', cats: ['Comida y bebida'] },
          { caso: 'akk', tipo: 'indef', pl: true, t: 'Ich esse gern ___ {N}.', cats: ['Comida y bebida'] },
          { caso: 'nom', tipo: 'def', pl: true, t: '___ {N} sind lecker.', cats: ['Comida y bebida'] },
          { caso: 'nom', tipo: 'pron', t: 'Wie ist {Nart}? — ___ ist lecker!', cats: ['Comida y bebida', 'Comidas y restaurante'] },
          { caso: 'nom', tipo: 'pron', t: 'Ist {Nart} gut? — Ja, ___ ist super.' }
        ] },
      { html: '<div class="card"><h3 style="margin-top:0">Recuerda</h3><ul>' +
        '<li>mögen, möchte, nehmen, essen llevan <b>Akkusativ</b>: masculino → <b class="hl">den / einen / keinen</b>: Ich mag <b class="hl">keinen</b> Käse. Eine Tasse Kaffee und <b class="hl">einen</b> Kuchen.</li>' +
        '<li>Femenino y neutro no cambian: Ich mag <b>keine</b> Suppe / <b>kein</b> Fleisch.</li>' +
        '<li>Plural indefinido sin artículo: Ich esse gern <b>Äpfel</b>. Negativo: <b>keine</b> Tomaten.</li>' +
        '</ul></div>' }
    ] },
    { id: 'sit', g: 'hab', nombre: '¿Qué dices?', bloques: [
      { drill: 'opciones', fuente: 'situaciones', h2: '¿Qué dices?', nota: 'Lee la situación y elige la frase correcta.',
        estilo: 'font-size:17px;font-weight:500;line-height:1.45', puntuar: true, espera: 1500, decirRespuesta: true },
      { html: '<div class="card"><h3 style="margin-top:0">Las 4 trampas</h3><ul>' +
        '<li><b>Modal + infinitivo al final</b>: Ich <b class="hl">kann</b> gut <b class="hl">kochen</b> (no <s>kann kochen gut</s>).</li>' +
        '<li><b>Verbo 2.º</b>: <b>Am Montag</b> <b class="hl">habe ich</b> keine Zeit (no <s>am Montag ich habe</s>).</li>' +
        '<li><b>Ich schon!</b> contra algo negativo (Ich mag keinen Käse. — <b class="hl">Ich schon!</b>), <b>Ich auch nicht!</b> si estás de acuerdo.</li>' +
        '<li><b>halb vier = 3:30</b>, y <b>in der</b> Nacht (no am).</li>' +
        '</ul></div>' }
    ] },
    { id: 'wfrag', g: 'gram', nombre: 'W-Fragen', bloques: [
      { drill: 'opciones', fuente: 'wfragen', h2: '¿Qué palabra W?', nota: 'Lee el español y completa el molde alemán. Ojo: «cuál» y «qué» casi nunca son Welche.',
        estilo: 'font-size:17px;font-weight:500;line-height:1.5', puntuar: true, espera: 1800 },
      { html: '<div class="card"><h3 style="margin-top:0">Piensa en alemán, no traduzcas</h3>' + '<table><tr><th>Español</th><th>Alemán</th><th>se piensa</th></tr>' +
        '<tr><td>¿<b>Cuál</b> es tu correo / contraseña?</td><td><b class="hl">Wie</b> ist …?</td><td>¿cómo es…?</td></tr>' +
        '<tr><td>¿<b>Cuántos</b> años tienes?</td><td><b class="hl">Wie</b> alt bist du?</td><td>¿cómo de viejo eres?</td></tr>' +
        '<tr><td>¿<b>Qué</b> hora es?</td><td><b class="hl">Wie</b> spät ist es?</td><td>¿cómo de tarde es?</td></tr>' +
        '<tr><td>¿<b>Qué</b> te parece?</td><td><b class="hl">Wie</b> findest du das?</td><td>¿cómo lo encuentras?</td></tr>' +
        '<tr><td>¿<b>Qué</b> tal?</td><td><b class="hl">Wie</b> geht’s?</td><td>¿cómo va?</td></tr>' +
        '<tr><td>¿<b>Cuál</b> es tu comida favorita? / ¿<b>Cuáles</b> son tus hobbies?</td><td><b class="hl">Was</b> ist / sind …?</td><td>¿qué es/son…?</td></tr>' +
        '<tr><td>¿<b>Qué</b> idiomas hablas?</td><td><b class="hl">Welche</b> Sprachen …?</td><td>qué + sustantivo</td></tr>' +
        '<tr><td>¿De dónde <b>eres</b>?</td><td><b class="hl">Woher kommst</b> du?</td><td>¿de dónde vienes?</td></tr>' +
        '<tr><td>¿<b>Cuántas veces</b>…?</td><td><b class="hl">Wie oft</b> …?</td><td>¿cómo de seguido?</td></tr></table>' +
        '<p class="note" style="margin:8px 0 0"><b>Welche</b> va siempre pegado a un sustantivo (Welche Sprachen, welcher Tag). «¿Cuál es…?» sin sustantivo detrás → casi siempre <b>Wie ist…?</b> (datos) o <b>Was ist…?</b> (gustos).</p>' + '</div>' }
    ] },
    { id: 'speak', g: 'hab', nombre: 'Diálogos', bloques: [{ drill: 'speaking' }] },
    { id: 'gram', g: 'gram', nombre: 'Tablas', bloques: [{ drill: 'chuleta' }] }
  ]
};
