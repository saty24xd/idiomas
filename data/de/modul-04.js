/* Modul 4 — Momente A1.1, Lektionen 10–12.
   Fuente: fuentes/modul-04/ (capturas: Am Flughafen, transporte, chat de Fabian y Sara, Ich habe gestern…,
   actividades, carta de Mark, letzt-, Sonntag! Ein super Tag!, Marathon, Hafengeburtstag, meses y estaciones,
   Perfekt mit sein, war/hatte, Deine Reise, y el resumen Grammatik | Kommunikation).
   Participios y plurales: forma estándar del diccionario. emo: emoji de la tarjeta (sin pasar por el español).
   IDs permanentes: nunca los cambies ni los reutilices. */
MODULOS['modul-04'] = {
  idioma: 'de',
  prefijo: 'm4',
  nombreCorto: '4 · De viaje',
  titulo: 'De viaje y en pasado',
  subtitulo: 'Moverte por la ciudad y el aeropuerto, contar lo que hiciste, fiestas y meses · verbos separables, Perfekt, war/hatte.',
  lecciones: ['Lektion 10 — Am Flughafen / unterwegs', 'Lektion 11 — Ich habe gestern …', 'Lektion 12 — Reisen und Feste'],
  pronombres: ['ich', 'du', 'er/es/sie', 'wir', 'ihr', 'sie/Sie'],

  /* ---------- Vocabulario ---------- */
  vocabulario: {
    'Transporte': [
      { id: 'm4.voc.verkehr.bahnhof', emo: '🚉', de: 'der Bahnhof', es: 'la estación de tren', genero: 'der', plural: 'die Bahnhöfe', ejemplo: 'Ich hole dich am Bahnhof ab.' },
      { id: 'm4.voc.verkehr.u-bahn', emo: '🚇', de: 'die U-Bahn', es: 'el metro', genero: 'die', plural: 'die U-Bahnen', ejemplo: 'Ich nehme die U-Bahn.' },
      { id: 'm4.voc.verkehr.taxi', emo: '🚕', de: 'das Taxi', es: 'el taxi', genero: 'das', plural: 'die Taxis', ejemplo: 'Das Taxi ist teuer.', en: 'taxi' },
      { id: 'm4.voc.verkehr.bus', emo: '🚌', de: 'der Bus', es: 'el bus', genero: 'der', plural: 'die Busse', ejemplo: 'Der Bus kommt um acht Uhr.', en: 'bus' },
      { id: 'm4.voc.verkehr.zug', emo: '🚆', de: 'der Zug', es: 'el tren', genero: 'der', plural: 'die Züge', ejemplo: 'Der Zug hat Verspätung.' },
      { id: 'm4.voc.verkehr.strassenbahn', emo: '🚊', lit: '«el tren-de-calle» (Straße + Bahn)', de: 'die Straßenbahn', es: 'el tranvía', genero: 'die', plural: 'die Straßenbahnen', ejemplo: 'Die Straßenbahn fährt ins Zentrum.' },
      { id: 'm4.voc.verkehr.s-bahn', emo: '🚈', de: 'die S-Bahn', es: 'el tren urbano / de cercanías', genero: 'die', plural: 'die S-Bahnen', ejemplo: 'Ich fahre mit der S-Bahn.' },
      { id: 'm4.voc.verkehr.flughafen', emo: '🛫', lit: '«el puerto-de-vuelo» (Flug + Hafen) · EN: <b>airport</b>', de: 'der Flughafen', es: 'el aeropuerto', genero: 'der', plural: 'die Flughäfen', ejemplo: 'Ich bin jetzt am Flughafen.' },
      { id: 'm4.voc.verkehr.flugzeug', emo: '✈️', lit: '«el aparato-de-volar» (Flug + Zeug)', de: 'das Flugzeug', es: 'el avión', genero: 'das', plural: 'die Flugzeuge', ejemplo: 'Das Flugzeug nach Wien steht am Ausgang B12.' },
      { id: 'm4.voc.verkehr.koffer', emo: '🧳', de: 'der Koffer', es: 'la maleta', genero: 'der', plural: 'die Koffer', ejemplo: 'Mein Koffer ist sehr groß.' },
      { id: 'm4.voc.verkehr.gepaeck', emo: '🛄', lit: 'siempre singular, como «equipaje» · EN: luggage', de: 'das Gepäck', es: 'el equipaje', genero: 'das', incontable: true, ejemplo: 'Wo ist mein Gepäck?' },
      { id: 'm4.voc.verkehr.rucksack', emo: '🎒', de: 'der Rucksack', es: 'la mochila', genero: 'der', plural: 'die Rucksäcke', ejemplo: 'Ich habe nur einen Rucksack.', en: 'rucksack' }
    ],
    'De viaje': [
      { id: 'm4.voc.reise.flug', emo: '🛬', de: 'der Flug', es: 'el vuelo', genero: 'der', plural: 'die Flüge', ejemplo: 'Ich nehme den Flug um acht Uhr.', en: 'flight' },
      { id: 'm4.voc.reise.maschine', emo: '✈️', lit: '«la máquina» = el avión (en avisos y al hablar de vuelos)', de: 'die Maschine', es: 'el avión (coloquial)', genero: 'die', plural: 'die Maschinen', ejemplo: 'Die Maschine landet um 8:25 Uhr.', en: 'machine' },
      { id: 'm4.voc.reise.starten', emo: '🛫', de: 'starten', es: 'despegar / salir (un vuelo)', genero: null, ejemplo: 'Mein Flug startet um sieben Uhr.', en: 'start' },
      { id: 'm4.voc.reise.landen', emo: '🛬', de: 'landen', es: 'aterrizar', genero: null, ejemplo: 'Die Maschine landet um 8:25 Uhr.', en: 'land' },
      { id: 'm4.voc.reise.bahnsteig', emo: '🚉', lit: '«el sube-al-tren»: el andén', de: 'der Bahnsteig', es: 'el andén', genero: 'der', plural: 'die Bahnsteige', ejemplo: 'Der Zug fährt von Bahnsteig 7.' },
      { id: 'm4.voc.reise.gleis', emo: '🛤️', de: 'das Gleis', es: 'la vía (el andén, en los avisos)', genero: 'das', plural: 'die Gleise', ejemplo: 'Die U2 fährt an Gleis 2 ein.' },
      { id: 'm4.voc.reise.ausgang', emo: '🚪', lit: '«la salida» (aus = fuera + gehen) · EN: way out / gate', de: 'der Ausgang', es: 'la puerta de embarque / la salida', genero: 'der', plural: 'die Ausgänge', ejemplo: 'Das Flugzeug steht am Ausgang B12.' },
      { id: 'm4.voc.reise.halt', emo: '🛑', lit: '«el alto» · EN: next <b>stop</b>', de: 'der Halt', es: 'la parada', genero: 'der', plural: 'die Halte', ejemplo: 'Der nächste Halt ist Hauptbahnhof.', en: 'halt' },
      { id: 'm4.voc.reise.richtung', emo: '➡️', de: 'die Richtung', es: 'la dirección', genero: 'die', plural: 'die Richtungen', ejemplo: 'Die U2 Richtung Zentrum fährt an Gleis 2 ein.' },
      { id: 'm4.voc.reise.verspaetung', emo: '⏰', lit: '«la tardanza» (spät = tarde)', de: 'die Verspätung', es: 'el retraso', genero: 'die', plural: 'die Verspätungen', ejemplo: 'Hoffentlich haben wir keine Verspätung!' },
      { id: 'm4.voc.reise.akku', emo: '🔋', de: 'der Akku', es: 'la batería', genero: 'der', plural: 'die Akkus', ejemplo: 'Mein Handy hat nur noch wenig Akku.' },
      { id: 'm4.voc.reise.reise', emo: '🧭', de: 'die Reise', es: 'el viaje', genero: 'die', plural: 'die Reisen', ejemplo: 'Die Reise war schön.' },
      { id: 'm4.voc.reise.unterwegs', emo: '🚶', lit: '«por-el-camino» · EN: <b>on the road</b> / out and about', de: 'unterwegs', es: 'de viaje / en camino / fuera', genero: null, ejemplo: 'Ich war mit Freunden unterwegs.' },
      { id: 'm4.voc.reise.achtung', emo: '⚠️', de: 'Achtung! / Bitte Vorsicht!', es: '¡Atención! / ¡Cuidado, por favor!', genero: null, ejemplo: 'Achtung! Der Zug fährt ein.' },
      { id: 'm4.voc.reise.hoffentlich', emo: '🤞', lit: '«esperanzadamente» = ojalá… pero el verbo NO cambia: Hoffentlich <b>haben</b> wir… · EN: <b>hopefully</b>', de: 'hoffentlich', es: 'ojalá', genero: null, ejemplo: 'Hoffentlich haben wir keine Verspätung!', en: 'hopefully' },
      { id: 'm4.voc.reise.freuen', emo: '🤗', lit: '«me alegro <b>sobre</b> ti» · EN: I\'m looking forward <b>to</b> seeing you', de: 'Ich freue mich auf …', es: 'Tengo ganas de … / Me hace ilusión …', genero: null, ejemplo: 'Ich freue mich so auf dich!' },
      { id: 'm4.voc.reise.verstehe', emo: '👍', de: 'Verstehe! / Alles klar!', es: '¡Entiendo! / ¡Todo claro!', genero: null, ejemplo: 'Mein Handy hat nur noch wenig Akku. — Verstehe.' },
      { id: 'm4.voc.reise.was-fuer', emo: '😄', lit: '«¡Qué <b>para una</b> pregunta!» = ¡ni lo preguntes, claro que sí!', de: 'Was für eine Frage?!', es: '¡Qué pregunta! (= ¡claro que sí!)', genero: null, ejemplo: 'Kannst du mich abholen? — Was für eine Frage?! Natürlich!' },
      { id: 'm4.voc.reise.sicher', emo: '🤔', de: 'Bist du sicher?', es: '¿Estás seguro?', genero: null, ejemplo: 'Der Zug kommt um acht. — Bist du sicher?', en: 'sure' },
      { id: 'm4.voc.reise.bis-gleich', emo: '👋', lit: '«¡Hasta <b>igual</b>!» = hasta ahorita', de: 'Bis gleich!', es: '¡Hasta ahorita! / ¡Nos vemos ya!', genero: null, ejemplo: 'Ich bin in fünf Minuten da. Bis gleich!' }
    ],
    'Verbos separables': [
      { id: 'm4.voc.trenn.abholen', emo: '🚗', lit: '«recoger-<b>ab</b>»: Ich <b>hole</b> dich <b>ab</b>. · EN: pick <b>up</b> (¡como un phrasal verb!)', de: 'ab|holen', es: 'recoger (a alguien)', genero: null, ejemplo: 'Natürlich hole ich dich ab.' },
      { id: 'm4.voc.trenn.ankommen', emo: '🛬', lit: '«venir-<b>an</b>»: Ich <b>komme</b> um 8 Uhr <b>an</b>. · EN: get <b>in</b>', de: 'an|kommen', es: 'llegar', genero: null, ejemplo: 'Ich komme um 8:25 Uhr an.' },
      { id: 'm4.voc.trenn.abfliegen', emo: '🛫', lit: '«volar-<b>ab</b>»: Wann <b>fliegst</b> du <b>ab</b>? · EN: fly <b>out</b> / take <b>off</b>', de: 'ab|fliegen', es: 'salir (en avión)', genero: null, ejemplo: 'Wann fliegst du denn ab?' },
      { id: 'm4.voc.trenn.anrufen', emo: '📞', lit: '«llamar-<b>an</b>»: Ich <b>rufe</b> dich <b>an</b>. · EN: call <b>up</b>', de: 'an|rufen', es: 'llamar (por teléfono)', genero: null, ejemplo: 'Rufst du mich nochmal an?' },
      { id: 'm4.voc.trenn.einkaufen', emo: '🛒', lit: '«comprar-<b>ein</b>»: Ich <b>kaufe</b> am Samstag <b>ein</b>. · EN: shop / do the shopping', de: 'ein|kaufen', es: 'hacer las compras', genero: null, ejemplo: 'Ich kaufe am Samstag ein.' },
      { id: 'm4.voc.trenn.umsteigen', emo: '🔁', lit: '«subir-<b>um</b>» (um = cambio): Wir <b>steigen</b> in Hamburg <b>um</b>. · EN: change trains', de: 'um|steigen', es: 'hacer transbordo', genero: null, ejemplo: 'Wir steigen in Hamburg um.' },
      { id: 'm4.voc.trenn.einsteigen', emo: '🚌', lit: '«subir-<b>ein</b>» (ein = adentro) · EN: get <b>in</b> / get <b>on</b>', de: 'ein|steigen', es: 'subir (al bus, tren…)', genero: null, ejemplo: 'Bitte einsteigen!' },
      { id: 'm4.voc.trenn.fernsehen', emo: '📺', lit: '«ver-<b>lejos</b>» = tele-visión (fern = lejos, tele = lejos) · Ich <b>sehe</b> <b>fern</b>.', de: 'fern|sehen', es: 'ver televisión', genero: null, ejemplo: 'Am Abend sehe ich fern.' },
      { id: 'm4.voc.trenn.aufraeumen', emo: '🧹', lit: '«ordenar-<b>auf</b>» · EN: tidy <b>up</b>', de: 'auf|räumen', es: 'ordenar (la casa, el escritorio)', genero: null, ejemplo: 'Ich habe meinen Schreibtisch aufgeräumt.' },
      { id: 'm4.voc.trenn.einladen', emo: '💌', lit: '«cargar-<b>ein</b>» = invitar · EN: invite', de: 'ein|laden', es: 'invitar', genero: null, ejemplo: 'Ich lade meine Freunde ein.' },
      { id: 'm4.voc.trenn.abwaschen', emo: '🍽️', lit: '«lavar-<b>ab</b>» · EN: wash <b>up</b>', de: 'ab|waschen', es: 'lavar los platos', genero: null, ejemplo: 'Ich habe Nudeln gekocht und abgewaschen.' }
    ],
    'Actividades': [
      { id: 'm4.voc.akt.zeitung', emo: '📰', de: 'Zeitung lesen', es: 'leer el periódico', genero: null, ejemplo: 'Ich habe gestern Zeitung gelesen.' },
      { id: 'm4.voc.akt.kaffee', emo: '☕', de: 'Kaffee trinken', es: 'tomar café', genero: null, ejemplo: 'Ich habe zu viel Kaffee getrunken.' },
      { id: 'm4.voc.akt.pause', emo: '😮‍💨', lit: '«hacer una pausa» · EN: take a break', de: 'eine Pause machen', es: 'hacer una pausa', genero: null, ejemplo: 'Ich habe keine Pause gemacht.' },
      { id: 'm4.voc.akt.spaziergang', emo: '🚶', lit: '«hacer un paseo» (pasear = einen Spaziergang <b>machen</b>)', de: 'einen Spaziergang machen', es: 'dar un paseo', genero: null, ejemplo: 'Ich habe einen Spaziergang im Wald gemacht.' },
      { id: 'm4.voc.akt.nachrichten', emo: '💬', de: 'Nachrichten schreiben', es: 'escribir mensajes', genero: null, ejemplo: 'Ich habe Nachrichten geschrieben.' },
      { id: 'm4.voc.akt.schlafen', emo: '😴', de: 'schlafen / lange schlafen', es: 'dormir / dormir hasta tarde', genero: null, ejemplo: 'Am Morgen habe ich lange geschlafen.' },
      { id: 'm4.voc.akt.hausaufgaben', emo: '📝', lit: '«hacer tareas-de-casa»', de: 'Hausaufgaben machen', es: 'hacer la tarea', genero: null, ejemplo: 'Ich habe Hausaufgaben gemacht.' },
      { id: 'm4.voc.akt.serie', emo: '🎬', lit: 'schauen = mirar · EN: watch a series', de: 'eine Serie / einen Film schauen', es: 'ver una serie / una película', genero: null, ejemplo: 'Ich habe einen Film geschaut.' },
      { id: 'm4.voc.akt.surfen', emo: '💻', lit: '«<b>en el</b> internet surfear»', de: 'im Internet surfen', es: 'navegar por internet', genero: null, ejemplo: 'Er surft im Internet.', en: 'surf' },
      { id: 'm4.voc.akt.chatten', emo: '📱', de: 'chatten', es: 'chatear', genero: null, ejemplo: 'Ich habe mit Sara gechattet.', en: 'chat' },
      { id: 'm4.voc.akt.telefonieren', emo: '☎️', de: 'telefonieren', es: 'hablar por teléfono', genero: null, ejemplo: 'Ich habe lange telefoniert.' },
      { id: 'm4.voc.akt.musik', emo: '🎧', de: 'Musik / Radio hören', es: 'escuchar música / la radio', genero: null, ejemplo: 'Ich habe Musik gehört.', en: 'hear' },
      { id: 'm4.voc.akt.ausflug', emo: '🏞️', de: 'einen Ausflug machen', es: 'hacer una excursión', genero: null, ejemplo: 'Am Sonntag haben wir einen Ausflug gemacht.' },
      { id: 'm4.voc.akt.fruehstuecken', emo: '🥐', de: 'spät frühstücken', es: 'desayunar tarde', genero: null, ejemplo: 'Ich habe spät gefrühstückt.' },
      { id: 'm4.voc.akt.waesche', emo: '🧺', de: 'Wäsche waschen', es: 'lavar la ropa', genero: null, ejemplo: 'Ich habe Wäsche gewaschen.', en: 'wash' },
      { id: 'm4.voc.akt.geschenk', emo: '🎁', de: 'ein Geschenk kaufen', es: 'comprar un regalo', genero: null, ejemplo: 'Ich habe ein Geschenk gekauft.' },
      { id: 'm4.voc.akt.chor', emo: '🎤', de: 'im Chor singen', es: 'cantar en el coro', genero: null, ejemplo: 'Am Sonntag habe ich im Chor gesungen.', en: 'choir' },
      { id: 'm4.voc.akt.nudeln', emo: '🍝', de: 'Nudeln kochen', es: 'cocinar fideos / pasta', genero: null, ejemplo: 'Ich habe Nudeln gekocht.', en: 'noodles' },
      { id: 'm4.voc.akt.einkaufsbummel', emo: '🛍️', lit: '«hacer un paseo-de-compras»', de: 'einen Einkaufsbummel machen', es: 'ir de tiendas', genero: null, ejemplo: 'Dann haben wir einen Einkaufsbummel gemacht.' }
    ],
    'Tiempo y fiestas': [
      { id: 'm4.voc.zeit.gestern', emo: '⬅️', de: 'gestern', es: 'ayer', genero: null, ejemplo: 'Was hast du gestern gemacht?', en: 'yesterday' },
      { id: 'm4.voc.zeit.morgen', emo: '➡️', lit: '⚠ morgen = mañana (el día) · der Morgen = la mañana (parte del día)', de: 'morgen', es: 'mañana (el día siguiente)', genero: null, ejemplo: 'Wann kommst du morgen zurück?' },
      { id: 'm4.voc.zeit.letzt', emo: '⏮️', lit: 'sin «el» ni preposición: letzt<b>en</b> Mittwoch (der) · letzt<b>es</b> Wochenende (das) · letzt<b>e</b> Woche (die) · EN: last week', de: 'letzten Mittwoch / letztes Wochenende / letzte Woche', es: 'el miércoles pasado / el fin de semana pasado / la semana pasada', genero: null, ejemplo: 'Was hast du letztes Wochenende gemacht?', en: 'last' },
      { id: 'm4.voc.zeit.jahr', emo: '📅', de: 'das Jahr', es: 'el año', genero: 'das', plural: 'die Jahre', ejemplo: 'Das Fest gibt es jedes Jahr im Mai.', en: 'year' },
      { id: 'm4.voc.zeit.geburtstag', emo: '🎂', lit: 'el cumpleaños se <b>tiene</b>: Ich <b>habe</b> im Mai Geburtstag', de: 'der Geburtstag', es: 'el cumpleaños', genero: 'der', plural: 'die Geburtstage', ejemplo: 'Wann hast du Geburtstag?', en: 'birthday' },
      { id: 'm4.voc.zeit.fest', emo: '🎉', de: 'das Fest', es: 'la fiesta / el festival', genero: 'das', plural: 'die Feste', ejemplo: 'Das Fest dauert von Freitag bis Sonntag.', en: 'feast' },
      { id: 'm4.voc.zeit.weihnachten', emo: '🎄', de: 'Weihnachten', es: 'Navidad', genero: null, ejemplo: 'Ich habe Weihnachten in Düsseldorf gefeiert.' },
      { id: 'm4.voc.zeit.silvester', emo: '🎆', de: 'Silvester', es: 'Año Nuevo (la noche del 31)', genero: null, ejemplo: 'Ich feiere Silvester am Brandenburger Tor.' },
      { id: 'm4.voc.zeit.feiern', emo: '🥳', de: 'feiern', es: 'celebrar', genero: null, ejemplo: 'Wir haben Weihnachten gefeiert.' },
      { id: 'm4.voc.zeit.dauern', emo: '⏳', de: 'dauern', es: 'durar', genero: null, ejemplo: 'Es dauert von Freitag bis Sonntag.' },
      { id: 'm4.voc.zeit.es-gibt', emo: '✨', lit: '«ello <b>da</b>» = hay / existe (+ Akkusativ) · Das Fest <b>gibt es</b> seit 1977.', de: 'es gibt', es: 'hay / existe', genero: null, ejemplo: 'Den Hamburg-Marathon gibt es seit 1986.' },
      { id: 'm4.voc.zeit.besucher', emo: '👥', de: 'der Besucher', es: 'el visitante', genero: 'der', plural: 'die Besucher', ejemplo: 'Das Fest hat etwa eine Million Besucher.' },
      { id: 'm4.voc.zeit.schiff', emo: '🚢', de: 'das Schiff', es: 'el barco', genero: 'das', plural: 'die Schiffe', ejemplo: 'Im Hafen gibt es sehr viele Schiffe.', en: 'ship' },
      { id: 'm4.voc.zeit.hafen', emo: '⚓', de: 'der Hafen', es: 'el puerto', genero: 'der', plural: 'die Häfen', ejemplo: 'Im Hafen gibt es etwa 300 Schiffe.', en: 'harbour' },
      { id: 'm4.voc.zeit.wetter', emo: '🌦️', de: 'das Wetter', es: 'el clima / el tiempo (atmosférico)', genero: 'das', incontable: true, ejemplo: 'Ich hatte Glück mit dem Wetter.', en: 'weather' },
      { id: 'm4.voc.zeit.glueck', emo: '🍀', lit: '«tener suerte» = Glück <b>haben</b> (Glück también = felicidad)', de: 'das Glück', es: 'la suerte', genero: 'das', incontable: true, ejemplo: 'Ich hatte Glück mit dem Wetter.', en: 'luck' },
      { id: 'm4.voc.zeit.marathon', emo: '🏃', de: 'der Marathon', es: 'la maratón', genero: 'der', plural: 'die Marathons', ejemplo: 'Bist du schon einmal einen Marathon gelaufen?', en: 'marathon' }
    ],
    'Meses y estaciones': [
      { id: 'm4.voc.monat.fruehling', emo: '🌷', de: 'der Frühling', es: 'la primavera', genero: 'der', ejemplo: 'Im Frühling ist es schön.', sinArticulos: true },
      { id: 'm4.voc.monat.sommer', emo: '☀️', de: 'der Sommer', es: 'el verano', genero: 'der', ejemplo: 'Im Sommer fahre ich nach Österreich.', en: 'summer', sinArticulos: true },
      { id: 'm4.voc.monat.herbst', emo: '🍂', lit: 'EN: <b>harvest</b> (la cosecha = otoño)', de: 'der Herbst', es: 'el otoño', genero: 'der', ejemplo: 'Im Herbst habe ich Geburtstag.', sinArticulos: true },
      { id: 'm4.voc.monat.winter', emo: '❄️', de: 'der Winter', es: 'el invierno', genero: 'der', ejemplo: 'Ich habe im Winter Geburtstag.', en: 'winter', sinArticulos: true },
      { id: 'm4.voc.monat.januar', emo: '❄️', de: 'der Januar', es: 'enero', genero: 'der', ejemplo: 'Ich habe im Januar Geburtstag.', en: 'January', sinArticulos: true },
      { id: 'm4.voc.monat.februar', emo: '❄️', de: 'der Februar', es: 'febrero', genero: 'der', ejemplo: 'im Februar', en: 'February', sinArticulos: true },
      { id: 'm4.voc.monat.maerz', emo: '🌱', de: 'der März', es: 'marzo', genero: 'der', ejemplo: 'im März', en: 'March', sinArticulos: true },
      { id: 'm4.voc.monat.april', emo: '🌷', de: 'der April', es: 'abril', genero: 'der', ejemplo: 'im April', en: 'April', sinArticulos: true },
      { id: 'm4.voc.monat.mai', emo: '🌸', de: 'der Mai', es: 'mayo', genero: 'der', ejemplo: 'Das Fest ist jedes Jahr im Mai.', en: 'May', sinArticulos: true },
      { id: 'm4.voc.monat.juni', emo: '🌞', de: 'der Juni', es: 'junio', genero: 'der', ejemplo: 'im Juni', en: 'June', sinArticulos: true },
      { id: 'm4.voc.monat.juli', emo: '🏖️', de: 'der Juli', es: 'julio', genero: 'der', ejemplo: 'im Juli', en: 'July', sinArticulos: true },
      { id: 'm4.voc.monat.august', emo: '🌻', de: 'der August', es: 'agosto', genero: 'der', ejemplo: 'Ich habe im August Geburtstag.', en: 'August', sinArticulos: true },
      { id: 'm4.voc.monat.september', emo: '🍁', de: 'der September', es: 'septiembre', genero: 'der', ejemplo: 'im September', en: 'September', sinArticulos: true },
      { id: 'm4.voc.monat.oktober', emo: '🍂', de: 'der Oktober', es: 'octubre', genero: 'der', ejemplo: 'im Oktober', en: 'October', sinArticulos: true },
      { id: 'm4.voc.monat.november', emo: '🌧️', de: 'der November', es: 'noviembre', genero: 'der', ejemplo: 'im November', en: 'November', sinArticulos: true },
      { id: 'm4.voc.monat.dezember', emo: '🎄', de: 'der Dezember', es: 'diciembre', genero: 'der', ejemplo: 'im Dezember', en: 'December', sinArticulos: true }
    ]
  },

  /* ---------- Conjugación ---------- */
  verbos: {
    'ab|holen':    { id: 'm4.verb.abholen', formas: ['hole ab', 'holst ab', 'holt ab', 'holen ab', 'holt ab', 'holen ab'], grupo: 'trennbar',
                     tip: 'Separable: el verbo se conjuga y <b>ab</b> se va al final: ich hole … <b>ab</b>.' },
    'an|kommen':   { id: 'm4.verb.ankommen', formas: ['komme an', 'kommst an', 'kommt an', 'kommen an', 'kommt an', 'kommen an'], grupo: 'trennbar',
                     tip: 'ich komme … <b>an</b>. El prefijo al final.' },
    'ein|kaufen':  { id: 'm4.verb.einkaufen', formas: ['kaufe ein', 'kaufst ein', 'kauft ein', 'kaufen ein', 'kauft ein', 'kaufen ein'], grupo: 'trennbar',
                     tip: 'ich kaufe … <b>ein</b>.' },
    'um|steigen':  { id: 'm4.verb.umsteigen', formas: ['steige um', 'steigst um', 'steigt um', 'steigen um', 'steigt um', 'steigen um'], grupo: 'trennbar',
                     tip: 'ich steige … <b>um</b>.' },
    'an|rufen':    { id: 'm4.verb.anrufen', formas: ['rufe an', 'rufst an', 'ruft an', 'rufen an', 'ruft an', 'rufen an'], grupo: 'trennbar',
                     tip: 'ich rufe dich <b>an</b>.' },
    'fern|sehen':  { id: 'm4.verb.fernsehen', formas: ['sehe fern', 'siehst fern', 'sieht fern', 'sehen fern', 'seht fern', 'sehen fern'], grupo: 'trennbar', trampas: [1, 2],
                     tip: 'Separable <b>y</b> con cambio e→ie: du <b>siehst</b> fern, er <b>sieht</b> fern.' },
    'laufen':      { id: 'm4.verb.laufen', formas: ['laufe', 'läufst', 'läuft', 'laufen', 'lauft', 'laufen'], grupo: 'vokalwechsel', trampas: [1, 2],
                     tip: 'au→äu en du y er: du <b>läufst</b>, er <b>läuft</b>. ihr lauft.' },
    'schlafen':    { id: 'm4.verb.schlafen', formas: ['schlafe', 'schläfst', 'schläft', 'schlafen', 'schlaft', 'schlafen'], grupo: 'vokalwechsel', trampas: [1, 2],
                     tip: 'a→ä en du y er: du <b>schläfst</b>, er <b>schläft</b>. ihr schlaft.' },
    'sein → war':  { id: 'm4.verb.war', formas: ['war', 'warst', 'war', 'waren', 'wart', 'waren'], grupo: 'praet', trampas: [0, 2],
                     tip: 'Pasado de sein: ich <b>war</b> = er <b>war</b> (sin -t). Se usa más que «ich bin … gewesen».' },
    'haben → hatte': { id: 'm4.verb.hatte', formas: ['hatte', 'hattest', 'hatte', 'hatten', 'hattet', 'hatten'], grupo: 'praet', trampas: [0, 2],
                     tip: 'Pasado de haben: ich <b>hatte</b> = er <b>hatte</b>. Se usa más que «ich habe … gehabt».' }
  },

  /* ---------- Constructor de frases ---------- */
  frases: [
    { id: 'm4.frase.komme-an', lit: '«<b>Vengo</b> a las 8:25 <b>an</b>.» (el prefijo se va al final) · EN: I get <b>in</b> at 8:25', es: 'Llego a las 8:25.', de: 'Ich komme um 8:25 Uhr an.', foco: 'trennbar', tip: 'Verbo separable: <b>komme</b> en posición 2, <b>an</b> al FINAL.' },
    { id: 'm4.frase.kannst-du-abholen', lit: '«¿<b>Puedes</b> tú a mí <b>recoger</b>?» (con modal, el separable va entero y junto al final)', es: '¿Puedes recogerme?', de: 'Kannst du mich abholen?', foco: 'trennbar', tip: 'Con modal (kannst), el separable va al final <b>sin separarse</b>: abholen.' },
    { id: 'm4.frase.hole-dich-ab', lit: '«Naturalmente <b>recojo</b> yo a ti <b>ab</b>.» (verbo 2.º, prefijo al final)', es: 'Claro que te recojo.', de: 'Natürlich hole ich dich ab.', alt: ['Ich hole dich natürlich ab.'], foco: 'trennbar', tip: 'Natürlich (1) <b>hole</b> (2) ich dich <b>ab</b>.' },
    { id: 'm4.frase.wann-fliegst-du-ab', lit: '«¿Cuándo <b>vuelas</b> tú <b>ab</b>?» · EN: When do you fly <b>out</b>?', es: '¿Cuándo sale tu vuelo?', de: 'Wann fliegst du ab?', foco: 'trennbar' },
    { id: 'm4.frase.rufe-lieber-nicht-an', lit: '«<b>Llamo</b> mejor no <b>an</b>.» (lieber = mejor; nicht antes del prefijo)', es: 'Mejor no llamo.', de: 'Ich rufe lieber nicht an.', foco: 'trennbar' },
    { id: 'm4.frase.rufst-du-nochmal-an', lit: '«¿<b>Llamas</b> tú a mí otra vez <b>an</b>?» (sí/no: verbo 1.º, prefijo al final)', es: '¿Me llamas otra vez?', de: 'Rufst du mich nochmal an?', foco: 'trennbar' },
    { id: 'm4.frase.kaufe-samstag-ein', lit: '«<b>Compro</b> el sábado <b>ein</b>.»', es: 'Hago las compras el sábado.', de: 'Ich kaufe am Samstag ein.', alt: ['Am Samstag kaufe ich ein.'], foco: 'trennbar' },
    { id: 'm4.frase.steigen-um', lit: '«<b>Subimos</b> en Hamburgo <b>um</b>.» · EN: we change in Hamburg', es: 'Hacemos transbordo en Hamburgo.', de: 'Wir steigen in Hamburg um.', alt: ['In Hamburg steigen wir um.'], foco: 'trennbar' },
    { id: 'm4.frase.wann-kommst-du-an', lit: '«¿Cuándo <b>vienes</b> tú <b>en</b> Hamburgo <b>an</b>?» (llegar <b>a</b> una ciudad = ankommen <b>in</b>)', es: '¿Cuándo llegas a Hamburgo?', de: 'Wann kommst du in Hamburg an?', foco: 'trennbar' },
    { id: 'm4.frase.sehe-fern', lit: '«En la noche <b>veo</b> yo <b>lejos</b>.» (fern|sehen = ver tele)', es: 'En la noche veo televisión.', de: 'Am Abend sehe ich fern.', alt: ['Ich sehe am Abend fern.'], foco: 'trennbar' },
    { id: 'm4.frase.wenig-akku', lit: '«Mi celular <b>tiene</b> solo todavía poco batería.» · EN: my phone\'s <b>only got a little</b> battery left', es: 'A mi celular le queda poca batería.', de: 'Mein Handy hat nur noch wenig Akku.', foco: 'reise' },
    { id: 'm4.frase.keine-verspaetung', lit: '«Ojalá <b>tenemos</b> <b>ningún</b> retraso.» (hoffentlich + verbo 2.º, sin subjuntivo)', es: '¡Ojalá no tengamos retraso!', de: 'Hoffentlich haben wir keine Verspätung!', foco: 'reise' },
    { id: 'm4.frase.freue-mich-auf-dich', lit: '«Me alegro tanto <b>sobre ti</b>.» · EN: I\'m so looking forward <b>to</b> seeing you', es: '¡Qué ganas tengo de verte!', de: 'Ich freue mich so auf dich!', foco: 'reise' },
    { id: 'm4.frase.zeitung-gelesen', lit: '«<b>He</b> ayer periódico <b>leído</b>.» (haben 2.º, participio al FINAL) · EN: I <b>have read</b>', es: 'Ayer leí el periódico.', de: 'Ich habe gestern Zeitung gelesen.', alt: ['Gestern habe ich Zeitung gelesen.'], foco: 'perfekt', tip: 'Satzklammer: <b>habe</b> (2) … <b>gelesen</b> (final).' },
    { id: 'm4.frase.was-hast-du-gemacht', lit: '«¿Qué <b>has</b> tú ayer <b>hecho</b>?» · EN: What <b>have</b> you <b>done</b>?', es: '¿Qué hiciste ayer?', de: 'Was hast du gestern gemacht?', foco: 'perfekt', tip: 'El pasado hablado es Perfekt: «hiciste» = <b>hast … gemacht</b>.' },
    { id: 'm4.frase.was-haben-sie-gemacht', lit: '«¿Qué <b>han</b> usted ayer <b>hecho</b>?»', es: '¿Qué hizo usted ayer?', de: 'Was haben Sie gestern gemacht?', foco: 'perfekt' },
    { id: 'm4.frase.habt-ihr-aufgeraeumt', lit: '«¿<b>Han</b> ustedes ayer <b>ordenado</b>?» (sí/no: haben 1.º, participio al final)', es: '¿Ordenaron ayer? (ustedes)', de: 'Habt ihr gestern aufgeräumt?', foco: 'perfekt', tip: 'aufräumen → auf<b>ge</b>räumt: el ge- va entre prefijo y verbo.' },
    { id: 'm4.frase.spaziergang-gemacht', lit: '«<b>He</b> un paseo en el bosque <b>hecho</b>.» (pasear = Spaziergang <b>machen</b>)', es: 'Di un paseo por el bosque.', de: 'Ich habe einen Spaziergang im Wald gemacht.', foco: 'perfekt' },
    { id: 'm4.frase.lange-geschlafen', lit: '«En la mañana <b>he</b> yo largo <b>dormido</b>.» (dormir hasta tarde = lange schlafen)', es: 'En la mañana dormí hasta tarde.', de: 'Am Morgen habe ich lange geschlafen.', alt: ['Ich habe am Morgen lange geschlafen.'], foco: 'perfekt', tip: 'Am Morgen (1) <b>habe</b> (2) ich … <b>geschlafen</b>.' },
    { id: 'm4.frase.eis-gegessen', lit: '«Después <b>hemos</b> nosotros un helado <b>comido</b>.»', es: 'Después comimos un helado.', de: 'Danach haben wir ein Eis gegessen.', alt: ['Wir haben danach ein Eis gegessen.'], foco: 'perfekt' },
    { id: 'm4.frase.zu-viel-kaffee', lit: '«<b>He</b> muy poco <b>comido</b> y muy mucho café <b>bebido</b>.» (zu = demasiado)', es: 'Comí muy poco y tomé demasiado café.', de: 'Ich habe zu wenig gegessen und zu viel Kaffee getrunken.', foco: 'perfekt' },
    { id: 'm4.frase.eingekauft', lit: '«<b>He</b> el fin de semana <b>compras-hecho</b>.» (ein<b>ge</b>kauft)', es: 'El fin de semana hice las compras.', de: 'Ich habe am Wochenende eingekauft.', alt: ['Am Wochenende habe ich eingekauft.'], foco: 'perfekt', tip: 'einkaufen → ein<b>ge</b>kauft.' },
    { id: 'm4.frase.angerufen', lit: '«<b>He</b> a mi amiga <b>llamado</b>.» (an<b>ge</b>rufen)', es: 'Llamé a mi amiga.', de: 'Ich habe meine Freundin angerufen.', foco: 'perfekt' },
    { id: 'm4.frase.telefoniert', lit: '«<b>He</b> largo <b>telefoneado</b>.» (-ieren → sin ge-: telefoniert)', es: 'Hablé mucho rato por teléfono.', de: 'Ich habe lange telefoniert.', foco: 'perfekt', tip: 'Verbos en -ieren: participio <b>sin ge-</b>: telefoniert, fotografiert.' },
    { id: 'm4.frase.nach-wien-gefahren', lit: '«<b>Soy</b> a Viena <b>ido</b>.» (moverse de A a B → <b>sein</b>) · EN: I <b>went</b> to Vienna', es: 'Fui a Viena.', de: 'Ich bin nach Wien gefahren.', foco: 'perfekt-sein', tip: 'fahren = moverse → <b>bin</b> … gefahren.' },
    { id: 'm4.frase.marathon-gelaufen', lit: '«¿<b>Eres</b> tú ya una vez un maratón <b>corrido</b>?» · EN: Have you ever run a marathon?', es: '¿Alguna vez has corrido una maratón?', de: 'Bist du schon einmal einen Marathon gelaufen?', foco: 'perfekt-sein', tip: 'laufen → <b>bist</b> … gelaufen.' },
    { id: 'm4.frase.lange-geblieben', lit: '«<b>Somos</b> largo allí <b>quedado</b>.» ⚠ bleiben va con <b>sein</b> aunque no te muevas', es: 'Nos quedamos mucho tiempo allí.', de: 'Wir sind lange dort geblieben.', foco: 'perfekt-sein', tip: '⚠ <b>bleiben</b> → sein: wir <b>sind</b> geblieben.' },
    { id: 'm4.frase.wann-angekommen', lit: '«¿Cuándo <b>eres</b> tú <b>llegado</b>?» (ankommen → sein)', es: '¿Cuándo llegaste?', de: 'Wann bist du angekommen?', foco: 'perfekt-sein' },
    { id: 'm4.frase.oesterreich-geflogen', lit: '«<b>Soy</b> a Austria <b>volado</b>.»', es: 'Volé a Austria.', de: 'Ich bin nach Österreich geflogen.', foco: 'perfekt-sein' },
    { id: 'm4.frase.was-ist-passiert', lit: '«¿Qué <b>es</b> pasado?» (passieren → sein)', es: '¿Qué pasó?', de: 'Was ist passiert?', foco: 'perfekt-sein' },
    { id: 'm4.frase.reise-war-schoen', lit: '«El viaje <b>era</b> bonito.» (war = fue / era / estuvo)', es: 'El viaje fue bonito.', de: 'Die Reise war schön.', foco: 'praeteritum' },
    { id: 'm4.frase.glueck-wetter', lit: '«<b>Tenía</b> suerte con el tiempo.» (tener suerte = Glück <b>haben</b>)', es: 'Tuve suerte con el clima.', de: 'Ich hatte Glück mit dem Wetter.', foco: 'praeteritum' },
    { id: 'm4.frase.viel-spass', lit: '«<b>Teníamos</b> mucha diversión.» · EN: We <b>had</b> a lot of fun', es: 'Nos divertimos mucho.', de: 'Wir hatten viel Spaß.', foco: 'praeteritum' },
    { id: 'm4.frase.mit-freunden-unterwegs', lit: '«<b>Estaba</b> con amigos <b>en-camino</b>.»', es: 'Estuve de viaje con amigos.', de: 'Ich war mit Freunden unterwegs.', foco: 'praeteritum' },
    { id: 'm4.frase.wo-warst-du', lit: '«¿Dónde <b>estabas</b> último fin de semana?» (letzt<b>es</b> Wochenende, sin «el»)', es: '¿Dónde estuviste el fin de semana pasado?', de: 'Wo warst du letztes Wochenende?', foco: 'praeteritum' },
    { id: 'm4.frase.geburtstag-januar', lit: '«<b>Tengo</b> en enero cumpleaños.» (el cumpleaños se <b>tiene</b>)', es: 'Mi cumpleaños es en enero.', de: 'Ich habe im Januar Geburtstag.', alt: ['Im Januar habe ich Geburtstag.'], foco: 'zeit', tip: 'Meses y estaciones → <b>im</b>.' },
    { id: 'm4.frase.wann-geburtstag', lit: '«¿Cuándo <b>tienes</b> tú cumpleaños?»', es: '¿Cuándo es tu cumpleaños?', de: 'Wann hast du Geburtstag?', foco: 'zeit' },
    { id: 'm4.frase.praxis-geoeffnet', lit: '«El consultorio <b>está</b> de lunes hasta viernes <b>abierto</b>.»', es: 'El consultorio abre de lunes a viernes.', de: 'Die Praxis ist von Montag bis Freitag geöffnet.', foco: 'zeit' },
    { id: 'm4.frase.fest-seit', lit: '«La fiesta <b>da ello</b> desde 1977.» (es gibt = hay; aquí la fiesta va delante en Akkusativ)', es: 'La fiesta existe desde 1977.', de: 'Das Fest gibt es seit 1977.', foco: 'zeit' },
    { id: 'm4.frase.sommer-schweiz', lit: '«En el verano <b>voy</b> yo <b>en la</b> Suiza.» (die Schweiz → in <b>die</b> Schweiz)', es: 'En verano voy a Suiza.', de: 'Im Sommer fahre ich in die Schweiz.', alt: ['Ich fahre im Sommer in die Schweiz.'], foco: 'zeit', tip: 'Países con artículo (die Schweiz, die Türkei) → <b>in die</b>. Sin artículo → <b>nach</b>.' },
    { id: 'm4.frase.nach-oesterreich', lit: '«Vuelo <b>hacia</b> Austria.» (ciudades y países sin artículo → nach)', es: 'Vuelo a Austria.', de: 'Ich fliege nach Österreich.', foco: 'zeit' }
  ],

  /* ---------- Perfekt: escribe el participio (drill hueco) ---------- */
  huecos: [
    { id: 'm4.part.lesen', frase: 'Ich habe gestern Zeitung ___.', resp: 'gelesen', pista: 'lesen', tip: 'ge- + les + <b>-en</b> (irregular).' },
    { id: 'm4.part.arbeiten', frase: 'Ich habe bis 17 Uhr ___.', resp: 'gearbeitet', pista: 'arbeiten', tip: 'Raíz en -t → ge-arbeit-<b>et</b>.' },
    { id: 'm4.part.aufraeumen', frase: 'Ich habe meinen Schreibtisch ___.', resp: 'aufgeräumt', pista: 'auf|räumen', tip: 'Separable: auf + <b>ge</b> + räumt.' },
    { id: 'm4.part.trinken', frase: 'Ich habe zu viel Kaffee ___.', resp: 'getrunken', pista: 'trinken', tip: 'Irregular: ge-tr<b>u</b>nk-en (i→u).' },
    { id: 'm4.part.machen', frase: 'Ich habe einen Spaziergang ___.', resp: 'gemacht', pista: 'machen', tip: 'Regular: ge + mach + t.' },
    { id: 'm4.part.schreiben', frase: 'Ich habe Nachrichten ___.', resp: 'geschrieben', pista: 'schreiben', tip: 'Irregular: ge-schr<b>ie</b>b-en (ei→ie).' },
    { id: 'm4.part.schlafen', frase: 'Am Morgen habe ich lange ___.', resp: 'geschlafen', pista: 'schlafen', tip: 'ge-schlaf-<b>en</b>.' },
    { id: 'm4.part.einkaufen', frase: 'Ich habe am Samstag ___.', resp: 'eingekauft', pista: 'ein|kaufen', tip: 'ein + <b>ge</b> + kauft.' },
    { id: 'm4.part.schauen', frase: 'Wir haben einen Film ___.', resp: 'geschaut', pista: 'schauen', tip: 'Regular: ge-schau-t.' },
    { id: 'm4.part.essen', frase: 'Ich habe zu wenig ___.', resp: 'gegessen', pista: 'essen', tip: '⚠ ge-<b>g</b>-essen: lleva una g extra.' },
    { id: 'm4.part.spielen', frase: 'Ich habe mit Ulf Basketball ___.', resp: 'gespielt', pista: 'spielen' },
    { id: 'm4.part.kaufen', frase: 'Ich habe eine Sonnenbrille ___.', resp: 'gekauft', pista: 'kaufen' },
    { id: 'm4.part.kochen', frase: 'Ich habe Nudeln ___.', resp: 'gekocht', pista: 'kochen' },
    { id: 'm4.part.abwaschen', frase: 'Ich habe aufgeräumt und ___.', resp: 'abgewaschen', pista: 'ab|waschen', tip: 'ab + <b>ge</b> + waschen.' },
    { id: 'm4.part.hoeren', frase: 'Ich habe einen Vogel ___.', resp: 'gehört', pista: 'hören' },
    { id: 'm4.part.singen', frase: 'Am Sonntag habe ich im Chor ___.', resp: 'gesungen', pista: 'singen', tip: 'Irregular: ge-s<b>u</b>ng-en (i→u).' },
    { id: 'm4.part.telefonieren', frase: 'Ich habe lange ___.', resp: 'telefoniert', pista: 'telefonieren', tip: '-ieren → <b>sin ge-</b>: telefoniert.' },
    { id: 'm4.part.fotografieren', frase: 'Ich habe im Hafen ___.', resp: 'fotografiert', pista: 'fotografieren', tip: '-ieren → <b>sin ge-</b>.' },
    { id: 'm4.part.fernsehen', frase: 'Am Abend habe ich ___.', resp: 'ferngesehen', pista: 'fern|sehen', tip: 'fern + <b>ge</b> + sehen.' },
    { id: 'm4.part.anrufen', frase: 'Ich habe meine Mutter ___.', resp: 'angerufen', pista: 'an|rufen', tip: 'an + <b>ge</b> + rufen.' },
    { id: 'm4.part.abholen', frase: 'Sara hat Fabian am Flughafen ___.', resp: 'abgeholt', pista: 'ab|holen', tip: 'ab + <b>ge</b> + holt.' },
    { id: 'm4.part.fruehstuecken', frase: 'Am Sonntag habe ich spät ___.', resp: 'gefrühstückt', pista: 'frühstücken' },
    { id: 'm4.part.treffen', frase: 'Ich habe Freunde ___.', resp: 'getroffen', pista: 'treffen', tip: 'Irregular: ge-tr<b>o</b>ff-en (e→o).' },
    { id: 'm4.part.einladen', frase: 'Ich habe meine Freunde ___.', resp: 'eingeladen', pista: 'ein|laden' },
    { id: 'm4.part.waschen', frase: 'Ich habe Wäsche ___.', resp: 'gewaschen', pista: 'waschen' },
    { id: 'm4.part.feiern', frase: 'Ich habe Weihnachten in Düsseldorf ___.', resp: 'gefeiert', pista: 'feiern' },
    { id: 'm4.part.laufen', frase: 'Bist du schon einmal einen Marathon ___?', resp: 'gelaufen', pista: 'laufen (con sein)' },
    { id: 'm4.part.fliegen', frase: 'Ich bin nach Wien ___.', resp: 'geflogen', pista: 'fliegen (con sein)', tip: 'ge-fl<b>o</b>g-en (ie→o).' },
    { id: 'm4.part.fahren', frase: 'Wir sind nach Bregenz ___.', resp: 'gefahren', pista: 'fahren (con sein)' },
    { id: 'm4.part.gehen', frase: 'Ich bin ins Kino ___.', resp: 'gegangen', pista: 'gehen (con sein)', tip: '⚠ ge-<b>gang</b>-en: cambia mucho.' },
    { id: 'm4.part.kommen', frase: 'Wann bist du nach Hause ___?', resp: 'gekommen', pista: 'kommen (con sein)' },
    { id: 'm4.part.ankommen', frase: 'Fabian ist um 8:25 Uhr ___.', resp: 'angekommen', pista: 'an|kommen (con sein)', tip: 'an + <b>ge</b> + kommen.' },
    { id: 'm4.part.bleiben', frase: 'Wir sind lange dort ___.', resp: 'geblieben', pista: 'bleiben (con sein)', tip: 'ge-bl<b>ie</b>b-en (ei→ie).' },
    { id: 'm4.part.passieren', frase: 'Was ist ___?', resp: 'passiert', pista: 'passieren (con sein)', tip: '-ieren → sin ge-.' }
  ],

  /* ---------- Perfekt: ¿haben o sein? ---------- */
  hilfsverb: [
    { id: 'm4.hv.lesen', pregunta: 'Ich ___ gestern Zeitung gelesen.', correcta: 'habe', distractores: ['bin'], tip: 'Casi todo va con <b>haben</b>.' },
    { id: 'm4.hv.fahren', pregunta: 'Ich ___ nach Wien gefahren.', correcta: 'bin', distractores: ['habe'], tip: 'Moverse de A a B → <b>sein</b>.' },
    { id: 'm4.hv.bleiben', pregunta: 'Wir ___ lange dort geblieben.', correcta: 'sind', distractores: ['haben'], tip: '⚠ <b>bleiben</b> → sein, aunque no te muevas.' },
    { id: 'm4.hv.essen', pregunta: 'Wir ___ ein Eis gegessen.', correcta: 'haben', distractores: ['sind'] },
    { id: 'm4.hv.laufen', pregunta: '___ du schon einmal einen Marathon gelaufen?', correcta: 'Bist', distractores: ['Hast'], tip: 'laufen = moverse → <b>sein</b>.' },
    { id: 'm4.hv.ankommen', pregunta: 'Wann ___ du angekommen?', correcta: 'bist', distractores: ['hast'], tip: 'ankommen → <b>sein</b>.' },
    { id: 'm4.hv.aufraeumen', pregunta: '___ ihr gestern aufgeräumt?', correcta: 'Habt', distractores: ['Seid'] },
    { id: 'm4.hv.fliegen', pregunta: 'Sara ___ nach Amsterdam geflogen.', correcta: 'ist', distractores: ['hat'] },
    { id: 'm4.hv.schlafen', pregunta: 'Ich ___ lange geschlafen.', correcta: 'habe', distractores: ['bin'], tip: 'Dormir no es moverse → <b>haben</b>.' },
    { id: 'm4.hv.passieren', pregunta: 'Was ___ passiert?', correcta: 'ist', distractores: ['hat'], tip: 'passieren → <b>sein</b>.' },
    { id: 'm4.hv.gehen', pregunta: 'Am Samstag ___ wir ins Kino gegangen.', correcta: 'sind', distractores: ['haben'] },
    { id: 'm4.hv.spazieren', pregunta: 'Ich ___ einen Spaziergang gemacht.', correcta: 'habe', distractores: ['bin'], tip: '⚠ Te mueves, pero el verbo es <b>machen</b> → haben.' },
    { id: 'm4.hv.kommen', pregunta: 'Er ___ spät nach Hause gekommen.', correcta: 'ist', distractores: ['hat'] },
    { id: 'm4.hv.telefonieren', pregunta: 'Sie ___ lange telefoniert.', correcta: 'hat', distractores: ['ist'] },
    { id: 'm4.hv.feiern', pregunta: 'Wir ___ Silvester gefeiert.', correcta: 'haben', distractores: ['sind'] }
  ],

  /* ---------- war / hatte ---------- */
  praet: [
    { id: 'm4.pr.reise', pregunta: 'Die Reise ___ schön.', correcta: 'war', distractores: ['hatte', 'ist gewesen'], tip: 'sein → <b>war</b>.' },
    { id: 'm4.pr.glueck', pregunta: 'Ich ___ Glück mit dem Wetter.', correcta: 'hatte', distractores: ['war', 'habe'], tip: 'Glück haben → <b>hatte</b>.' },
    { id: 'm4.pr.du-allein', pregunta: '___ du allein unterwegs?', correcta: 'Warst', distractores: ['Hattest', 'War'], tip: 'du <b>warst</b>.' },
    { id: 'm4.pr.du-spass', pregunta: '___ du viel Spaß?', correcta: 'Hattest', distractores: ['Warst', 'Hatte'], tip: 'du <b>hattest</b>.' },
    { id: 'm4.pr.wir-spass', pregunta: 'Wir ___ viel Spaß.', correcta: 'hatten', distractores: ['waren', 'hattet'] },
    { id: 'm4.pr.ihr', pregunta: 'Wo ___ ihr im Sommer?', correcta: 'wart', distractores: ['waren', 'wartet'], tip: 'ihr <b>wart</b>.' },
    { id: 'm4.pr.er-war', pregunta: 'Er ___ im Winter in Österreich.', correcta: 'war', distractores: ['warst', 'wart'], tip: 'er <b>war</b> = ich <b>war</b>.' },
    { id: 'm4.pr.sie-hatten', pregunta: 'Sie ___ kein Glück mit dem Wetter.', correcta: 'hatten', distractores: ['hattet', 'waren'] },
    { id: 'm4.pr.das-war', pregunta: 'Das ___ im Sommer.', correcta: 'war', distractores: ['hatte', 'warst'] },
    { id: 'm4.pr.ich-hatte', pregunta: 'Ich ___ keine Zeit.', correcta: 'hatte', distractores: ['hattest', 'war'], tip: 'ich <b>hatte</b> (sin -st).' }
  ],

  /* ---------- Wann? Wohin? preposiciones ---------- */
  praep: [
    { id: 'm4.pp.winter', pregunta: '___ Winter', correcta: 'im', distractores: ['am', 'um'], tip: 'Estaciones → <b>im</b>.' },
    { id: 'm4.pp.januar', pregunta: '___ Januar', correcta: 'im', distractores: ['am', 'in der'], tip: 'Meses → <b>im</b>.' },
    { id: 'm4.pp.mai', pregunta: 'Das Fest ist jedes Jahr ___ Mai.', correcta: 'im', distractores: ['am', 'um'] },
    { id: 'm4.pp.sommer', pregunta: '___ Sommer fahre ich nach Österreich.', correcta: 'Im', distractores: ['Am', 'Um'] },
    { id: 'm4.pp.montag', pregunta: '___ Montag habe ich keine Zeit.', correcta: 'Am', distractores: ['Im', 'Um'], tip: 'Días → <b>am</b> (unidad 3).' },
    { id: 'm4.pp.uhr', pregunta: 'Der Flug startet ___ sieben Uhr.', correcta: 'um', distractores: ['am', 'im'], tip: 'Hora → <b>um</b>.' },
    { id: 'm4.pp.seit', pregunta: 'Das Fest gibt es ___ 1977.', correcta: 'seit', distractores: ['ab', 'von'], tip: '<b>seit</b> = desde (algo que empezó y sigue).' },
    { id: 'm4.pp.marathon', pregunta: 'Den Hamburg-Marathon gibt es ___ 1986.', correcta: 'seit', distractores: ['im', 'ab'] },
    { id: 'm4.pp.vonbis', pregunta: 'Das Fest dauert ___ Freitag ___ Sonntag.', correcta: 'von … bis', distractores: ['seit … bis', 'ab … um'], tip: 'Un tramo: <b>von</b> … <b>bis</b>.' },
    { id: 'm4.pp.vonbis-uhr', pregunta: 'Ich habe ___ halb zwei ___ halb drei Basketball gespielt.', correcta: 'von … bis', distractores: ['ab … um', 'seit … bis'] },
    { id: 'm4.pp.ab', pregunta: 'Die Praxis ist ___ 17:30 Uhr geschlossen. (desde las 17:30 en adelante)', correcta: 'ab', distractores: ['seit', 'von'], tip: '<b>ab</b> = a partir de (hacia adelante).' },
    { id: 'm4.pp.ab-sechs', pregunta: '___ sechs Uhr haben wir Fußball geschaut.', correcta: 'Ab', distractores: ['Seit', 'Im'] },
    { id: 'm4.pp.nach-oesterreich', pregunta: 'Ich fliege ___ Österreich.', correcta: 'nach', distractores: ['in die', 'in'], tip: 'Países y ciudades sin artículo → <b>nach</b>.' },
    { id: 'm4.pp.nach-bregenz', pregunta: 'Wir fahren ___ Bregenz.', correcta: 'nach', distractores: ['in die', 'zu'] },
    { id: 'm4.pp.schweiz', pregunta: 'Ich fahre ___ Schweiz.', correcta: 'in die', distractores: ['nach', 'nach der'], tip: '⚠ <b>die</b> Schweiz → <b>in die</b> Schweiz.' },
    { id: 'm4.pp.tuerkei', pregunta: 'Im Sommer fliegen wir ___ Türkei.', correcta: 'in die', distractores: ['nach', 'in'], tip: '⚠ <b>die</b> Türkei → <b>in die</b> Türkei.' }
  ],

  /* ---------- Escuchar avisos (Durchsagen): se oyen, no se leen ---------- */
  durchsagen: [
    { id: 'm4.ds.gleis', pregunta: 'Der Intercity 642 nach Hamburg fährt von Bahnsteig 7.', sub: '¿De qué andén sale el tren?', correcta: 'andén 7', distractores: ['andén 6', 'andén 4', 'andén 2'] },
    { id: 'm4.ds.u2', pregunta: 'Die U2 Richtung Zentrum fährt an Gleis 2 ein.', sub: '¿Qué metro llega y a qué vía?', correcta: 'la U2, a la vía 2', distractores: ['la U4, a la vía 2', 'la U2, a la vía 12'] },
    { id: 'm4.ds.ausgang', pregunta: 'Das Flugzeug nach Wien steht am Ausgang B12.', sub: '¿Dónde está el avión a Viena?', correcta: 'en la puerta B12', distractores: ['en la puerta B2', 'en la puerta D12'] },
    { id: 'm4.ds.halt', pregunta: 'Der nächste Halt ist Hauptbahnhof.', sub: '¿Qué dice el aviso?', correcta: 'la próxima parada es la estación central', distractores: ['el tren termina aquí', 'hay que cambiar de tren'] },
    { id: 'm4.ds.landet', pregunta: 'Die Maschine aus Amsterdam landet um acht Uhr fünfundzwanzig.', sub: '¿A qué hora aterriza?', correcta: '8:25', distractores: ['8:35', '9:25', '8:52'] },
    { id: 'm4.ds.verspaetung', pregunta: 'Achtung! Der Zug nach München hat zwanzig Minuten Verspätung.', sub: '¿Qué pasa con el tren a Múnich?', correcta: 'llega 20 minutos tarde', distractores: ['sale en 20 minutos', 'llega 12 minutos tarde'] },
    { id: 'm4.ds.umsteigen', pregunta: 'Fahrgäste nach Bremen steigen bitte in Hannover um.', sub: '¿Qué tienen que hacer los que van a Bremen?', correcta: 'hacer transbordo en Hannover', distractores: ['bajarse en Bremen', 'subir en Hannover'] },
    { id: 'm4.ds.vorsicht', pregunta: 'Bitte Vorsicht an Gleis 3. Ein Zug fährt ein.', sub: '¿Qué dice el aviso?', correcta: 'cuidado: entra un tren en la vía 3', distractores: ['el tren de la vía 3 está cancelado', 'suban al tren de la vía 3'] },
    { id: 'm4.ds.bus', pregunta: 'Die Busfahrt beginnt am Bahnhof und endet am Flughafen.', sub: '¿Dónde termina el viaje en bus?', correcta: 'en el aeropuerto', distractores: ['en la estación de tren', 'en el centro'] },
    { id: 'm4.ds.flug', pregunta: 'Mein Flug startet um sieben Uhr und ich komme um halb zehn an.', sub: '¿A qué hora llega?', correcta: '9:30', distractores: ['10:30', '7:30', '9:00'] }
  ],

  /* ---------- Situaciones (Kommunikation) ---------- */
  situaciones: [
    { id: 'm4.sit.wann-ab', pregunta: 'Quieres saber cuándo sale el vuelo de tu amiga.', correcta: 'Wann fliegst du denn ab?', distractores: ['Wann abfliegst du denn?', 'Wann fliegst ab du denn?'], tip: 'Separable: <b>fliegst</b> … <b>ab</b>.' },
    { id: 'm4.sit.abholen', pregunta: 'Le pides a tu amiga que te recoja en el aeropuerto.', correcta: 'Kannst du mich abholen?', distractores: ['Kannst du mich holen ab?', 'Kannst du abholen mich?'], tip: 'Con modal, el separable va <b>entero</b> al final.' },
    { id: 'm4.sit.natuerlich', pregunta: 'Te piden que los recojas. ¡Claro que sí!', correcta: 'Was für eine Frage?! Natürlich hole ich dich ab!', distractores: ['Was für eine Frage?! Natürlich ich hole dich ab!', 'Was für eine Frage?! Natürlich abhole ich dich!'], tip: 'Natürlich (1) <b>hole</b> (2) ich dich <b>ab</b>.' },
    { id: 'm4.sit.ankunft', pregunta: 'Dices a qué hora llegas.', correcta: 'Ich komme um 8:25 Uhr an.', distractores: ['Ich ankomme um 8:25 Uhr.', 'Ich komme an um 8:25 Uhr.'], tip: '<b>an</b> va al FINAL de la frase.' },
    { id: 'm4.sit.akku', pregunta: 'Explicas por qué prefieres no llamar.', correcta: 'Ich rufe lieber nicht an. Mein Handy hat nur noch wenig Akku.', distractores: ['Ich anrufe lieber nicht. Mein Handy hat nur noch wenig Akku.', 'Ich rufe nicht lieber an. Mein Handy ist nur noch wenig Akku.'] },
    { id: 'm4.sit.verstehe', pregunta: 'Te explican algo y lo entiendes.', correcta: 'Verstehe! Alles klar.', distractores: ['Bist du sicher?', 'Was für eine Frage?!'] },
    { id: 'm4.sit.sicher', pregunta: 'Dudas de lo que te dicen.', correcta: 'Bist du sicher?', distractores: ['Alles klar!', 'Bis gleich!'] },
    { id: 'm4.sit.hoffentlich', pregunta: 'Tu tren va justo de tiempo. Dices: ojalá no haya retraso.', correcta: 'Hoffentlich haben wir keine Verspätung!', distractores: ['Hoffentlich wir haben keine Verspätung!', 'Hoffentlich haben wir nicht Verspätung!'], tip: 'Hoffentlich (1) <b>haben</b> (2) wir… · sustantivo → <b>keine</b>.' },
    { id: 'm4.sit.freuen', pregunta: 'Le dices que tienes muchas ganas de verlo.', correcta: 'Ich freue mich so auf dich!', distractores: ['Ich freue mich so für dich!', 'Ich freue so auf dich!'], tip: 'sich freuen <b>auf</b> (algo que viene) · con <b>mich</b>.' },
    { id: 'm4.sit.gestern', lit: '«¿Qué <b>has</b> tú ayer <b>hecho</b>?»', pregunta: 'Preguntas a un amigo qué hizo ayer.', correcta: 'Was hast du gestern gemacht?', distractores: ['Was hast du gemacht gestern?', 'Was machtest du gestern?'], tip: 'Perfekt: <b>hast</b> (2) … <b>gemacht</b> (final).' },
    { id: 'm4.sit.zeitung', pregunta: 'Dices que ayer leíste el periódico.', correcta: 'Ich habe gestern Zeitung gelesen.', distractores: ['Ich habe gelesen gestern Zeitung.', 'Ich bin gestern Zeitung gelesen.'] },
    { id: 'm4.sit.ja-habe-ich', pregunta: '«Hast du gestern Abend aufgeräumt?» — Sí.', correcta: 'Ja, habe ich.', distractores: ['Ja, bin ich.', 'Ja, ich habe.'], tip: 'Respuesta corta: <b>Ja, habe ich.</b> / Nein, habe ich nicht.' },
    { id: 'm4.sit.nein-habe-ich-nicht', pregunta: '«Hast du gestern lange geschlafen?» — No.', correcta: 'Nein, habe ich nicht.', distractores: ['Nein, ich habe nicht.', 'Nein, bin ich nicht.'] },
    { id: 'm4.sit.marathon', pregunta: '«Bist du schon einmal einen Marathon gelaufen?» — Sí.', correcta: 'Ja, bin ich.', distractores: ['Ja, habe ich.', 'Ja, ich bin.'], tip: 'Pregunta con <b>bist</b> → respuesta con <b>bin</b>.' },
    { id: 'm4.sit.praxis', pregunta: 'Preguntas cuándo abre el consultorio.', correcta: 'Wann ist die Praxis geöffnet?', distractores: ['Wann hat die Praxis geöffnet?', 'Wie ist die Praxis geöffnet?'] },
    { id: 'm4.sit.oeffnung', pregunta: '«Wann ist die Praxis geöffnet?» — De lunes a viernes.', correcta: 'Von Montag bis Freitag.', distractores: ['Seit Montag bis Freitag.', 'Am Montag um Freitag.'] },
    { id: 'm4.sit.unterricht', pregunta: 'Preguntas cuándo empieza la clase.', correcta: 'Wann beginnt der Unterricht?', distractores: ['Wann beginnt die Unterricht?', 'Wann der Unterricht beginnt?'] },
    { id: 'm4.sit.geburtstag', lit: '«¿Cuándo <b>tienes</b> cumpleaños?»', pregunta: 'Preguntas cuándo es su cumpleaños.', correcta: 'Wann hast du Geburtstag?', distractores: ['Wann ist dein Geburtstag am?', 'Wann bist du Geburtstag?'], tip: 'El cumpleaños se <b>tiene</b>: Ich <b>habe</b> im Mai Geburtstag.' },
    { id: 'm4.sit.geb-antwort', pregunta: 'Tu cumpleaños es en invierno, en enero.', correcta: 'Ich habe im Winter Geburtstag, im Januar.', distractores: ['Ich habe am Winter Geburtstag, am Januar.', 'Ich bin im Winter Geburtstag, im Januar.'] },
    { id: 'm4.sit.reise', pregunta: 'Cuentas que el viaje fue bonito y tuviste suerte con el clima.', correcta: 'Die Reise war schön. Ich hatte Glück mit dem Wetter.', distractores: ['Die Reise hatte schön. Ich war Glück mit dem Wetter.', 'Die Reise ist schön gewesen. Ich war Glück mit dem Wetter.'] },
    { id: 'm4.sit.weihnachten', pregunta: 'Cuentas dónde celebraste Navidad.', correcta: 'Ich habe Weihnachten in Düsseldorf gefeiert.', distractores: ['Ich bin Weihnachten in Düsseldorf gefeiert.', 'Ich habe Weihnachten gefeiert in Düsseldorf.'] },
    { id: 'm4.sit.fest-seit', pregunta: 'Explicas desde cuándo existe la fiesta.', correcta: 'Das Fest gibt es seit 1977.', distractores: ['Das Fest gibt es ab 1977.', 'Das Fest ist es seit 1977.'] },
    { id: 'm4.sit.jahr', pregunta: '1986 se dice…', correcta: 'neunzehnhundertsechsundachtzig', distractores: ['tausendneunhundertsechsundachtzig', 'neunzehnhundertachtundsechzig'], tip: 'Años antes de 2000: <b>neunzehnhundert</b> + el resto. 2019 = zweitausendneunzehn.' },
    { id: 'm4.sit.jahr2019', pregunta: '2019 se dice…', correcta: 'zweitausendneunzehn', distractores: ['zwanzigneunzehn', 'zweitausendneunzig'], tip: 'Desde 2000: <b>zweitausend</b> + el resto (no «twenty-nineteen»).' }
  ],

  /* ---------- Speaking ---------- */
  speaking: {
    fichaTitulo: 'Tu ficha — tu fin de semana, tu viaje y tu cumpleaños',
    fichaNota: 'Frases tuyas en pasado. Cambia lo que no cuadre y dilas en voz alta hasta que salgan solas.',
    ficha: [
      'Am Samstag habe ich <b>lange geschlafen</b> und <b>spät gefrühstückt</b>.',
      'Danach habe ich <b>eingekauft</b> und am Abend habe ich <b>ferngesehen</b>.',
      'Am Sonntag <b>bin</b> ich ins Kino <b>gegangen</b>.',
      'Letztes Jahr <b>bin</b> ich nach Österreich <b>geflogen</b>. Die Reise <b>war</b> schön.',
      'Ich <b>hatte</b> Glück mit dem Wetter und ich <b>hatte</b> viel Spaß.',
      'Ich habe <b>im</b> Winter Geburtstag, <b>im</b> Januar.'
    ],
    aviso: '<b>Las dos que te delatan:</b> el participio va AL FINAL (Ich <b>habe</b> gestern Zeitung <b>gelesen</b>) y si te mueves de A a B es con <b>sein</b> (Ich <b>bin</b> nach Wien <b>gefahren</b>; ⚠ también <b>bleiben</b>).',
    dialogoNota: 'Elige «Ensayo» para tapar tu rol: dices la línea en voz alta y luego la destapas para comprobar.',
    dialogos: [
      { titulo: 'Parte 1 — ¿me recoges? (chat de Fabian y Sara)', lineas: [
        { rol: 'A', linea: 'Guten Morgen! Ich bin jetzt in Amsterdam.' },
        { rol: 'B', linea: 'Guten Morgen! Alles okay bei dir?' },
        { rol: 'A', linea: 'Ja, alles klar. Ich rufe lieber nicht an. Mein Handy hat nur noch wenig Akku.' },
        { rol: 'B', linea: 'Verstehe. Und wann bist du hier?' },
        { rol: 'A', linea: 'Ich komme um 8:25 Uhr an. Kannst du mich abholen?' },
        { rol: 'B', linea: 'Was für eine Frage?! Natürlich hole ich dich ab!' },
        { rol: 'A', linea: 'Super! Ich freue mich so auf dich!' },
        { rol: 'B', linea: 'Und ich freue mich so auf dich! Bis gleich!' } ] },
      { titulo: 'Parte 2 — ¿qué hiciste? (Perfekt)', lineas: [
        { rol: 'A', linea: 'Was hast du letztes Wochenende gemacht?' },
        { rol: 'B', linea: 'Am Samstag habe ich lange geschlafen. Danach habe ich eingekauft.' },
        { rol: 'A', linea: 'Und am Sonntag?' },
        { rol: 'B', linea: 'Am Sonntag habe ich von halb zwei bis halb drei Basketball gespielt. Dann haben wir ein Eis gegessen.' },
        { rol: 'A', linea: 'Hast du auch Fußball geschaut?' },
        { rol: 'B', linea: 'Ja, habe ich. Und du? Was hast du gemacht?' },
        { rol: 'A', linea: 'Ich habe Hausaufgaben gemacht und meine Mutter angerufen.' } ] },
      { titulo: 'Parte 3 — el viaje (sein, war, hatte)', lineas: [
        { rol: 'A', linea: 'Wo warst du im Sommer?' },
        { rol: 'B', linea: 'Ich bin nach Österreich gefahren, nach Bregenz.' },
        { rol: 'A', linea: 'Warst du allein unterwegs?' },
        { rol: 'B', linea: 'Nein, ich war mit Freunden unterwegs.' },
        { rol: 'A', linea: 'Hattet ihr Glück mit dem Wetter?' },
        { rol: 'B', linea: 'Ja, wir hatten viel Glück und viel Spaß. Wir sind lange dort geblieben.' },
        { rol: 'A', linea: 'Toll! Die Reise war also schön.' } ] },
      { titulo: 'Parte 4 — cumpleaños y fiestas', lineas: [
        { rol: 'A', linea: 'Wann hast du Geburtstag?' },
        { rol: 'B', linea: 'Ich habe im Winter Geburtstag, im Januar. Und du?' },
        { rol: 'A', linea: 'Ich habe auch im Winter Geburtstag. Aber im Februar.' },
        { rol: 'B', linea: 'Wo hast du Weihnachten gefeiert?' },
        { rol: 'A', linea: 'Ich habe Weihnachten in Düsseldorf gefeiert. Silvester feiere ich am Brandenburger Tor.' } ] }
    ],
    rescateNota: 'Si te quedas en blanco, estas te salvan.',
    rescate: [
      { de: 'Verstehe! / Alles klar!', es: '¡Entiendo! / ¡Todo claro!' },
      { de: 'Bist du sicher?', es: '¿Estás seguro?' },
      { de: 'Ja, habe ich. / Nein, habe ich nicht.', lit: '«Sí, <b>he yo</b>.» (respuesta corta al Perfekt)', es: 'Sí. / No. (a «Hast du …?»)' },
      { de: 'Ja, bin ich. / Nein, bin ich nicht.', es: 'Sí. / No. (a «Bist du … gefahren?»)' },
      { de: 'Was für eine Frage?!', lit: '«¡Qué <b>para una</b> pregunta!»', es: '¡Ni lo preguntes! (= claro)' },
      { de: 'Hoffentlich …!', lit: '«Ojalá» + verbo normal en posición 2', es: '¡Ojalá …!' },
      { de: 'Bis gleich!', es: '¡Hasta ahorita!' }
    ],
    promptIA: 'Eres mi profesor de alemán. Estoy en nivel A1.1 (Momente A1.1, Lektionen 10-12) y quiero HABLAR con soltura, no solo aprobar.\n\nTemas: viajar (Bahnhof, U-Bahn, Taxi, Bus, Zug, Straßenbahn, S-Bahn, Flughafen, Flugzeug, Koffer, Gepäck, Rucksack), recoger a alguien y llegar (Kannst du mich abholen? Ich komme um 8:25 Uhr an.), avisos en la estación, lo que hice ayer / el fin de semana pasado (Zeitung lesen, arbeiten, aufräumen, einkaufen, fernsehen, lange schlafen, einen Spaziergang machen, Freunde treffen…), un viaje (Ich bin nach Österreich gefahren. Die Reise war schön. Ich hatte Glück mit dem Wetter.), cumpleaños y fiestas (Wann hast du Geburtstag? Ich habe im Januar Geburtstag. Weihnachten, Silvester), meses y estaciones.\n\nGramática: verbos separables (Ich hole dich ab), Perfekt con haben y con sein (el participio al final; sein para moverse de A a B y para bleiben), war/hatte, von…bis, ab, im, seit, nach / in die.\n\nNO uses nada por encima de este nivel: nada de Dativ (salvo frases hechas como «mit dem Wetter»), nada de subordinadas.\n\nHaz esto: hazme una pregunta a la vez y espera mi respuesta. Sobre todo pregúntame qué hice (gestern, letztes Wochenende, letzten Sommer) para obligarme a usar el Perfekt. Corrige cada error mío al instante, explícame el porqué en español en una línea y sigue. Cada 5 preguntas, un roleplay corto: recoger a alguien en el aeropuerto o contar un viaje. Empieza ya.'
  },

  /* ---------- Chuleta ---------- */
  /* Escenas de la chuleta visual (visual.js), con frases de la unidad. lineas: [1 = tú / 0 = la otra persona, alemán, español]. */
  escenas: [
    { emo: "✈️", lugar: "¿Me recoges?", decor: "🛫 🧳 🚉 📱", otro: "👩", voz: 'f', lineas: [
      [1, "Guten Morgen! Ich bin jetzt in Amsterdam.", "¡Buenos días! Ahora estoy en Ámsterdam."],
      [0, "Guten Morgen! Wann bist du hier?", "¡Buenos días! ¿Cuándo llegas aquí?"],
      [1, "Ich komme um 8:25 Uhr an. Kannst du mich abholen?", "Llego a las 8:25. ¿Me puedes recoger?"],
      [0, "Was für eine Frage?! Natürlich hole ich dich ab!", "¡Qué pregunta! ¡Claro que te recojo!"],
      [1, "Super! Ich freue mich so auf dich!", "¡Súper! ¡Tengo muchas ganas de verte!"],
      [0, "Verstehe. Bis gleich!", "Entiendo. ¡Hasta ahorita!"]
    ] },
    { emo: "📅", lugar: "Mi fin de semana", decor: "😴 🛒 🏀 🍦", otro: "👩", voz: 'f', lineas: [
      [0, "Was hast du letztes Wochenende gemacht?", "¿Qué hiciste el fin de semana pasado?"],
      [1, "Am Samstag habe ich lange geschlafen. Danach habe ich eingekauft.", "El sábado dormí hasta tarde. Después hice las compras."],
      [0, "Und am Sonntag?", "¿Y el domingo?"],
      [1, "Am Sonntag habe ich Basketball gespielt. Dann haben wir ein Eis gegessen.", "El domingo jugué básquet. Luego comimos un helado."],
      [0, "Ich habe Hausaufgaben gemacht und meine Mutter angerufen.", "Yo hice la tarea y llamé a mi madre."]
    ] },
    { emo: "🏔️", lugar: "El viaje", decor: "🏔️ 🚆 ☀️ 🧭", otro: "👩", voz: 'f', lineas: [
      [0, "Wo warst du im Sommer?", "¿Dónde estuviste en verano?"],
      [1, "Ich bin nach Österreich gefahren, nach Bregenz.", "Fui a Austria, a Bregenz."],
      [0, "Warst du allein unterwegs?", "¿Viajaste solo?"],
      [1, "Nein, ich war mit Freunden unterwegs.", "No, viajé con amigos."],
      [0, "Hattet ihr Glück mit dem Wetter?", "¿Tuvieron suerte con el clima?"],
      [1, "Ja, wir hatten viel Glück und viel Spaß.", "Sí, tuvimos mucha suerte y nos divertimos mucho."]
    ] },
    { emo: "🎂", lugar: "Cumpleaños y fiestas", decor: "🎂 🎈 🎄 🎆", otro: "👩", voz: 'f', lineas: [
      [0, "Wann hast du Geburtstag?", "¿Cuándo es tu cumpleaños?"],
      [1, "Ich habe im Winter Geburtstag, im Januar. Und du?", "Es en invierno, en enero. ¿Y tú?"],
      [0, "Ich habe auch im Winter Geburtstag. Aber im Februar.", "El mío también es en invierno. Pero en febrero."],
      [1, "Wo hast du Weihnachten gefeiert?", "¿Dónde celebraste Navidad?"],
      [0, "Ich habe Weihnachten in Düsseldorf gefeiert.", "Celebré Navidad en Düsseldorf."]
    ] }
  ],

  chuleta: [
    { titulo: 'Verbos separables: el prefijo al final', html:
      '<div class="sk"><div class="skr"><span class="p1">Ich</span><span class="v">hole</span><span class="m">dich am Bahnhof</span><span class="e">ab</span></div>' +
      '<div class="skr"><span class="p1">Wann</span><span class="v">fliegst</span><span class="m">du denn</span><span class="e">ab?</span></div>' +
      '<div class="skr"><span class="p1">—</span><span class="v">Rufst</span><span class="m">du mich nochmal</span><span class="e">an?</span></div>' +
      '<div class="skr"><span class="p1">Kannst</span><span class="v">du</span><span class="m">mich</span><span class="e">abholen?</span></div></div>' +
      '<p class="note" style="margin:6px 0 0">Con modal (kannst, möchte…), el separable va <b>entero y junto</b> al final: abholen. Igual que en inglés: <i>pick up</i>, <i>call up</i>, <i>tidy up</i>.</p>' +
      '<table style="margin-top:8px"><tr><th></th><th>ab|holen</th><th>an|kommen</th><th>ein|kaufen</th><th>um|steigen</th></tr>' +
      '<tr><td class="pr">ich</td><td>hole ab</td><td>komme an</td><td>kaufe ein</td><td>steige um</td></tr>' +
      '<tr><td class="pr">du</td><td>holst ab</td><td>kommst an</td><td>kaufst ein</td><td>steigst um</td></tr>' +
      '<tr><td class="pr">er/es/sie</td><td>holt ab</td><td>kommt an</td><td>kauft ein</td><td>steigt um</td></tr>' +
      '<tr><td class="pr">wir</td><td>holen ab</td><td>kommen an</td><td>kaufen ein</td><td>steigen um</td></tr></table>' +
      '<p class="note" style="margin:6px 0 0">Igual: ab|fliegen, an|rufen, ein|steigen, fern|sehen, auf|räumen, ein|laden, ab|waschen.</p>' },
    { titulo: 'Perfekt: haben + participio al final', html:
      '<div class="sk"><div class="skr"><span class="p1">Was</span><span class="v">haben</span><span class="m">Sie gestern</span><span class="e">gemacht?</span></div>' +
      '<div class="skr"><span class="p1">—</span><span class="v">Habt</span><span class="m">ihr gestern</span><span class="e">aufgeräumt?</span></div>' +
      '<div class="skr"><span class="p1">Ich</span><span class="v">habe</span><span class="m">Zeitung</span><span class="e">gelesen.</span></div></div>' +
      '<table style="margin-top:8px"><tr><th>tipo</th><th>infinitivo</th><th>participio</th></tr>' +
      '<tr><td class="pr">regular</td><td>machen</td><td><b class="hl">ge</b>mach<b class="hl">t</b></td></tr>' +
      '<tr><td class="pr">irregular</td><td>trinken</td><td><b class="hl">ge</b>trunk<b class="hl">en</b></td></tr>' +
      '<tr><td class="pr">separable</td><td>ein|kaufen · fern|sehen</td><td>ein<b class="hl">ge</b>kauft · fern<b class="hl">ge</b>sehen</td></tr>' +
      '<tr><td class="pr">-ieren</td><td>fotografieren</td><td>fotografier<b class="hl">t</b> (sin ge-)</td></tr></table>' +
      '<p class="note" style="margin:6px 0 0">El pasado <b>hablado</b> es el Perfekt: «ayer leí» = <b>ich habe … gelesen</b>. Como en inglés <i>I have read</i>, pero se usa para todo.</p>' },
    { titulo: 'Perfekt con sein: moverse de A a B', html:
      '<table><tr><th>infinitivo</th><th>Perfekt</th></tr>' +
      '<tr><td>laufen</td><td>ich <b class="hl">bin</b> gelaufen</td></tr>' +
      '<tr><td>fliegen</td><td>ich <b class="hl">bin</b> geflogen</td></tr>' +
      '<tr><td>fahren</td><td>ich <b class="hl">bin</b> gefahren</td></tr>' +
      '<tr><td>gehen</td><td>ich <b class="hl">bin</b> gegangen</td></tr>' +
      '<tr><td>kommen · an|kommen</td><td>ich <b class="hl">bin</b> gekommen · angekommen</td></tr>' +
      '<tr><td>⚠ bleiben</td><td>ich <b class="hl">bin</b> geblieben</td></tr>' +
      '<tr><td>passieren · sein</td><td>es <b class="hl">ist</b> passiert · ich <b class="hl">bin</b> gewesen</td></tr></table>' +
      '<p class="note" style="margin:6px 0 0">Truco: si puedes decir «fui <b>de</b> … <b>a</b> …», es sein. ⚠ Excepción: <b>bleiben</b> (quedarse) también. Y «einen Spaziergang machen» es con haben: el verbo es machen.</p>' },
    { titulo: 'war / hatte (pasado de sein y haben)', html:
      '<table><tr><th></th><th>sein</th><th>haben</th></tr>' +
      '<tr><td class="pr">ich</td><td><b class="hl">war</b></td><td><b class="hl">hatte</b></td></tr>' +
      '<tr><td class="pr">du</td><td>warst</td><td>hattest</td></tr>' +
      '<tr><td class="pr">er/es/sie</td><td><b class="hl">war</b></td><td><b class="hl">hatte</b></td></tr>' +
      '<tr><td class="pr">wir</td><td>waren</td><td>hatten</td></tr>' +
      '<tr><td class="pr">ihr</td><td>wart</td><td>hattet</td></tr>' +
      '<tr><td class="pr">sie/Sie</td><td>waren</td><td>hatten</td></tr></table>' +
      '<p class="note" style="margin:6px 0 0">Con sein y haben no se usa el Perfekt: «ich bin … gewesen» → <b>ich war</b>; «ich habe … gehabt» → <b>ich hatte</b>. ich = er, sin -t.</p>' },
    { titulo: 'Wann? Wohin? — von … bis · ab · im · seit · nach · in die', html:
      '<table><tr><td class="pr"><b>von … bis</b></td><td>von 13:30 bis 14:30 Uhr · von Montag bis Freitag (un tramo)</td></tr>' +
      '<tr><td class="pr"><b>ab</b></td><td>ab 17:30 Uhr (a partir de, hacia adelante)</td></tr>' +
      '<tr><td class="pr"><b>im</b></td><td>im Winter / im Januar (estaciones y meses)</td></tr>' +
      '<tr><td class="pr"><b>seit</b></td><td>seit 1977 (empezó y sigue)</td></tr>' +
      '<tr><td class="pr"><b>am / um</b></td><td>am Montag · um acht Uhr (unidad 3)</td></tr>' +
      '<tr><td class="pr"><b>nach</b></td><td>nach Bregenz / nach Österreich (sin artículo)</td></tr>' +
      '<tr><td class="pr">⚠ <b>in die</b></td><td>in die Schweiz / in die Türkei (país con «die»)</td></tr></table>' +
      '<p class="note" style="margin:6px 0 0">Años: 1986 = <b>neunzehnhundert</b>sechsundachtzig · 2019 = <b>zweitausend</b>neunzehn. «letzt-»: letzt<b>en</b> Mittwoch · letzt<b>es</b> Wochenende · letzt<b>e</b> Woche (sin preposición).</p>' },
    { titulo: 'Frases para cada momento', html:
      '<table>' +
      '<tr><td class="pr">informarse</td><td>Wann fliegst du (denn) ab? — Mein Flug startet um … Uhr. Die Maschine landet um … Uhr. Ich nehme den Flug um … Uhr. · Wann kommst du (dort) an? — (So) um … Uhr. / So kurz nach/vor … · Kannst du mich abholen? — Natürlich.</td></tr>' +
      '<tr><td class="pr">avisos</td><td>Der Intercity 642 nach … fährt von Bahnsteig … · Die U2 Richtung … fährt an Gleis 2 ein. · Die Busfahrt beginnt/endet an … · Das Flugzeug nach … steht am Ausgang … · Der nächste Halt ist … · Achtung! Bitte Vorsicht!</td></tr>' +
      '<tr><td class="pr">entender</td><td>Verstehe! · Ja, alles klar! · Was für eine Frage? · Bist du sicher?</td></tr>' +
      '<tr><td class="pr">emociones</td><td>Hoffentlich haben wir keine Verspätung! · Ich freue mich so auf dich!</td></tr>' +
      '<tr><td class="pr">el pasado</td><td>Was hast du gestern / letzten Mittwoch / letzte Woche / letztes Wochenende gemacht? — Ich habe Zeitung gelesen. Von halb zwei bis halb drei habe ich … Gestern Morgen habe ich … Danach / Dann habe ich … · Hast du gestern Abend aufgeräumt? / Bist du schon einmal einen Marathon gelaufen? — Ja, habe/bin ich. / Nein, habe/bin ich nicht.</td></tr>' +
      '<tr><td class="pr">horarios</td><td>Wann ist die Praxis geöffnet/geschlossen? — Von Montag bis Freitag. · Wann beginnt der Unterricht? — Am Mittwoch um acht Uhr.</td></tr>' +
      '<tr><td class="pr">viajes</td><td>Im August / Im Sommer / Letztes Jahr … war ich in … · Im Herbst … habe ich Freunde in … besucht. · Ich hatte (kein) Glück mit dem Wetter. · Ich hatte viel Spaß. · Ich war allein / mit Freunden / mit der Familie unterwegs. · Die Reise war (nicht so) schön.</td></tr>' +
      '<tr><td class="pr">fiestas</td><td>Wann haben Sie / hast du Geburtstag? — Ich habe im Winter / August Geburtstag. · Ich habe Weihnachten in Düsseldorf gefeiert. · Wir hatten viel Spaß und sind lange dort geblieben. · Das Fest heißt … / gibt es seit … / ist im Mai. Es dauert … und hat … Besucher.</td></tr>' +
      '</table>' }
  ],

  /* ---------- Pestañas ---------- */
  pestanas: [
    { id: 'ver', g: 'ver', nombre: 'Chuleta', bloques: [{ drill: 'visual', patrones: ['trenn', 'perf', 'perfs', 'praet', 'zeit'], akk: true }] },
    { id: 'juego', g: 'art', nombre: 'Juego', bloques: [{ drill: 'mundos', h2: '¿En qué mundo vive?' }] },
    { id: 'voc', g: 'pal', nombre: 'Tarjetas', bloques: [{ drill: 'flashcards' }] },
    { id: 'trenn', g: 'gram', nombre: 'Separables', bloques: [
      { drill: 'constructor_frases', foco: 'trennbar', h2: 'El prefijo, al final', nota: 'Toca las palabras en orden. El prefijo (ab, an, ein, um…) se va al final; con modal, el verbo va entero.' },
      { drill: 'conjugacion', h2: 'Conjugar separables', nota: 'Escribe las dos partes: «hole ab».', placeholder: 'hole ab  /  ich hole ab', soloGrupos: true,
        grupos: [['Separables', 'trennbar'], ['laufen · schlafen', 'vokalwechsel']] }
    ] },
    { id: 'perfekt', g: 'gram', nombre: 'Perfekt', bloques: [
      { drill: 'hueco', h2: 'Escribe el participio', nota: 'El infinitivo está debajo. ge-…-t, ge-…-en, separables con -ge- en medio, -ieren sin ge-.', placeholder: 'ge…' },
      { drill: 'opciones', fuente: 'hilfsverb', h2: '¿haben o sein?', nota: '¿Te mueves de A a B (o es bleiben)? → sein. Todo lo demás → haben.',
        estilo: 'font-size:20px;font-weight:600', puntuar: true, espera: 1300, decirRespuesta: false },
      { drill: 'constructor_frases', foco: 'perfekt', h2: 'Construye la frase en Perfekt', nota: 'haben en posición 2, participio al FINAL.' },
      { drill: 'constructor_frases', foco: 'perfekt-sein', h2: 'Perfekt con sein', nota: 'sein en posición 2, participio al final.' }
    ] },
    { id: 'praet', g: 'gram', nombre: 'war / hatte', bloques: [
      { drill: 'opciones', fuente: 'praet', h2: 'war o hatte', nota: 'sein → war · haben → hatte.', estilo: 'font-size:20px;font-weight:600', puntuar: true, espera: 1300 },
      { drill: 'conjugacion', h2: 'Conjugar war / hatte', soloGrupos: true, grupos: [['war · hatte', 'praet']] },
      { drill: 'constructor_frases', foco: 'praeteritum', h2: 'Cuenta tu viaje', nota: 'Toca las palabras en orden.' }
    ] },
    { id: 'wann', g: 'gram', nombre: 'Wann? Wohin?', bloques: [
      { drill: 'opciones', fuente: 'praep', h2: 'von … bis · ab · im · seit · nach · in die', nota: 'Elige la preposición.', estilo: 'font-size:19px;font-weight:600', puntuar: true, espera: 1300 },
      { drill: 'constructor_frases', foco: 'zeit', h2: 'Fechas, horarios y destinos', nota: 'Toca las palabras en orden.' }
    ] },
    { id: 'hoeren', g: 'hab', nombre: '🎧 Avisos', bloques: [
      { drill: 'opciones', fuente: 'durchsagen', soloAudio: true, h2: 'Avisos en la estación y el aeropuerto', nota: 'Escucha el aviso (no se lee) y responde. Toca 🔊 otra vez para repetirlo más despacio.',
        estilo: 'font-size:17px;font-weight:500', puntuar: true, espera: 1800 }
    ] },
    { id: 'art', g: 'art', nombre: 'En frases', bloques: [
      { drill: 'articulos', h2: 'Ich nehme den Zug · Wo ist mein Koffer?', nota: 'Elige el artículo. Mira el caso y el tipo que te pide.', sinPluralVale: true,
        modos: [
          { nombre: 'Mezcla', casos: ['nom', 'akk'], conPron: true },
          { nombre: 'Akkusativ', casos: ['akk'] },
          { nombre: '⚠ Trampas', casos: ['nom', 'akk'], solo: 'trampas' },
          { nombre: 'er / es / sie', casos: [], pron: true }
        ],
        plantillas: [
          { caso: 'akk', tipo: 'def', t: 'Ich nehme ___ {N}.', cats: ['Transporte'] },
          { caso: 'akk', tipo: 'indef', t: 'Ich habe ___ {N}.', cats: ['Transporte'] },
          { caso: 'akk', tipo: 'neg', t: 'Ich habe ___ {N}.', cats: ['Transporte'] },
          { caso: 'nom', tipo: 'def', t: 'Wo ist ___ {N}?', cats: ['Transporte', 'De viaje'] },
          { caso: 'nom', tipo: 'def', t: '___ {N} kommt um acht Uhr.', cats: ['Transporte'] },
          { caso: 'nom', tipo: 'indef', t: 'Das ist ___ {N}.', cats: ['Transporte', 'Tiempo y fiestas'] },
          { caso: 'akk', tipo: 'def', t: 'Ich sehe ___ {N}.', cats: ['Transporte', 'Tiempo y fiestas'] },
          { caso: 'akk', tipo: 'indef', t: 'Hast du ___ {N}?', cats: ['Transporte'] },
          { caso: 'nom', tipo: 'def', pl: true, t: '___ {N} sind groß.', cats: ['Transporte'] },
          { caso: 'nom', tipo: 'pron', t: 'Wo ist {Nart}? — ___ ist hier.' }
        ] }
    ] },
    { id: 'sit', g: 'hab', nombre: '¿Qué dices?', bloques: [
      { drill: 'opciones', fuente: 'situaciones', h2: '¿Qué dices?', nota: 'Lee la situación y elige la frase correcta.',
        estilo: 'font-size:17px;font-weight:500;line-height:1.45', puntuar: true, espera: 1500, decirRespuesta: true },
      { html: '<div class="card"><h3 style="margin-top:0">Las 4 trampas</h3><ul>' +
        '<li><b>Prefijo al final</b>: Ich <b class="hl">komme</b> um 8 Uhr <b class="hl">an</b> (no <s>Ich ankomme</s>). Con modal, junto: Kannst du mich <b class="hl">abholen</b>?</li>' +
        '<li><b>Participio al final</b>: Ich <b class="hl">habe</b> gestern Zeitung <b class="hl">gelesen</b> (no <s>habe gelesen gestern</s>).</li>' +
        '<li><b>sein</b> si te mueves de A a B, y ⚠ <b>bleiben</b>: Ich <b class="hl">bin</b> nach Wien gefahren. Wir <b class="hl">sind</b> geblieben.</li>' +
        '<li><b>nach</b> Österreich, pero <b class="hl">in die</b> Schweiz · <b>im</b> Januar · cumpleaños se <b>tiene</b>: Ich <b class="hl">habe</b> im Mai Geburtstag.</li>' +
        '</ul></div>' }
    ] },
    { id: 'speak', g: 'hab', nombre: 'Diálogos', bloques: [{ drill: 'speaking' }] },
    { id: 'gram', g: 'gram', nombre: 'Tablas', bloques: [{ drill: 'chuleta' }] }
  ]
};
