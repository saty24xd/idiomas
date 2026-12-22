/* 00-hoy.js — el centro del alemán (desde 2026-12-22): no es un módulo del libro.
   Reúne M1–M4 (y los que vengan) para DOMINAR, no para el examen de mañana:
   - muster:    la gramática por patrones (cada uno: regla, diagrama, ejemplos y una escalera
                elige → ordena → escribe → di). desde: ítems que ya existen en los módulos.
   - historias: mini-historias con dos voces (Lena y Tomás) para el listening, con preguntas.
   - hablar:    preguntas en alemán que respondes en voz alta (con modelo y grabación).
   IDs: mu.* (patrones), hg.* (historias), mu.hab.* (hablar). Nunca renumerar.
   El motor junta además todos los módulos de alemán en la sesión «Hoy» (ver engine.js). */
MODULOS['de-00-hoy'] = {
  idioma: 'de',
  hub: true,
  prefijo: 'mu',
  prefijosExtra: ['hg'],             // preguntas y dictados de las historias (hg.*): cuentan en Hoy y en el progreso
  nombreCorto: '☀️ Hoy',
  titulo: 'Alemán — tu repaso de hoy',
  subtitulo: 'Todo lo que llevas, mezclado: repaso espaciado, gramática, escuchar y hablar.',

  /* ---------------- Gramática por patrones ----------------
     diagrama: filas [posición 1, verbo (2.º), medio, final]. '' = vacío.
     items.tipo: elige {pregunta, sub?, correcta, distractores} · orden {es, de, alt?} ·
                 escribe {es, de, alt?} · di {pregunta, sub?, respuesta, alt?}. Todos con tip/lit opcionales.
     desde: [{mod, lista, foco?}] o [{mod, verbos:'trampas'|'grupo:<g>'}] → ítems de los módulos que también cuentan. */
  muster: [
    { id: 'v2', icono: '2', titulo: 'El verbo va en posición 2', modulos: 'unidades 1–4',
      regla: 'En una frase normal o una pregunta con W, el verbo conjugado es <b>siempre el 2.º elemento</b>. Si empiezas por otra cosa (tiempo, lugar, dann…), el sujeto se pasa <b>detrás</b> del verbo.',
      diagrama: [['Ich', 'habe', 'am Montag keine Zeit.', ''], ['Am Montag', 'habe', 'ich keine Zeit.', ''], ['Wann', 'hast', 'du Zeit?', ''], ['Dann', 'nehme', 'ich einen Tee.', '']],
      ejemplos: [
        { de: 'Am Wochenende spiele ich Fußball.', es: 'El fin de semana juego fútbol.', lit: '«El fin de semana <b>juego yo</b> fútbol.»' },
        { de: 'Heute Abend habe ich keine Zeit.', es: 'Hoy en la noche no tengo tiempo.', lit: '«Hoy noche <b>tengo yo</b> ningún tiempo.»' },
        { de: 'Woher kommst du?', es: '¿De dónde eres?', lit: '«¿De dónde <b>vienes tú</b>?»' }
      ],
      trampa: 'Nunca <s>Am Montag ich habe</s>. En español e inglés el sujeto va antes; en alemán, el verbo manda la posición 2.',
      items: [
        { id: 'mu.v2.e1', tipo: 'escribe', es: 'El sábado juego tenis.', de: 'Am Samstag spiele ich Tennis.', alt: ['Ich spiele am Samstag Tennis.'], lit: '«El sábado <b>juego yo</b> tenis.»' },
        { id: 'mu.v2.e2', tipo: 'escribe', es: 'Hoy trabajo en Lima.', de: 'Heute arbeite ich in Lima.', alt: ['Ich arbeite heute in Lima.'], lit: '«Hoy <b>trabajo yo</b> en Lima.»' },
        { id: 'mu.v2.e3', tipo: 'escribe', es: 'Entonces tomo un café.', de: 'Dann nehme ich einen Kaffee.', alt: ['Dann trinke ich einen Kaffee.'], lit: '«Entonces <b>tomo yo</b> un café.»', tip: 'der Kaffee → Akkusativ: <b>einen</b>.' },
        { id: 'mu.v2.e4', tipo: 'escribe', es: 'En la noche leo.', de: 'Am Abend lese ich.', alt: ['Ich lese am Abend.'], lit: '«En la noche <b>leo yo</b>.»' },
        { id: 'mu.v2.o1', tipo: 'orden', es: 'Mañana no tengo tiempo.', de: 'Morgen habe ich keine Zeit.', alt: ['Ich habe morgen keine Zeit.'] },
        { id: 'mu.v2.o2', tipo: 'orden', es: 'En verano vuelo a Austria.', de: 'Im Sommer fliege ich nach Österreich.', alt: ['Ich fliege im Sommer nach Österreich.'] },
        { id: 'mu.v2.c1', tipo: 'elige', pregunta: 'El domingo duermo hasta tarde.', correcta: 'Am Sonntag schlafe ich lange.', distractores: ['Am Sonntag ich schlafe lange.', 'Am Sonntag lange ich schlafe.'], tip: 'Am Sonntag (1) <b>schlafe</b> (2) ich…' },
        { id: 'mu.v2.c2', tipo: 'elige', pregunta: 'Lamentablemente no puedo.', correcta: 'Leider kann ich nicht.', distractores: ['Leider ich kann nicht.', 'Leider nicht ich kann.'], tip: 'Leider (1) <b>kann</b> (2) ich…' },
        { id: 'mu.v2.d1', tipo: 'di', pregunta: 'Was machst du am Wochenende?', sub: 'Empieza por «Am Wochenende…»', respuesta: 'Am Wochenende spiele ich Fußball und am Abend lese ich.', tip: 'Empieza por el tiempo y pon el verbo 2.º: Am Wochenende <b>spiele</b> ich…' }
      ],
      desde: [{ mod: 'modul-03', lista: 'frases', foco: 'position2' }] },

    { id: 'v1', icono: '?', titulo: 'Pregunta sí/no: el verbo primero', modulos: 'unidades 1–4',
      regla: 'Si la respuesta es «ja / nein», la pregunta <b>empieza por el verbo</b> y el sujeto va justo detrás. Nada de «¿Tú tienes…?»: es «¿<b>Tienes tú</b>…?». A una pregunta negativa se responde «sí» con <b>Doch</b>.',
      diagrama: [['', 'Hast', 'du Geschwister?', ''], ['', 'Sprichst', 'du Englisch?', ''], ['', 'Kannst', 'du', 'schwimmen?'], ['', 'Hast', 'du gestern', 'aufgeräumt?']],
      ejemplos: [
        { de: 'Hast du Geschwister?', es: '¿Tienes hermanos?', lit: '«¿<b>Tienes tú</b> hermanos?» · EN: Have you got siblings?' },
        { de: 'Bist du verheiratet?', es: '¿Estás casado?', lit: '«¿<b>Eres tú</b> casado?»' },
        { de: 'Hast du keine Zeit? — Doch!', es: '¿No tienes tiempo? — ¡Sí tengo!', lit: '«Doch» = sí, contradiciendo un no' }
      ],
      trampa: 'El pronombre <b>nunca</b> se omite: no <s>Hast Geschwister?</s> sino Hast <b>du</b> Geschwister?',
      items: [
        { id: 'mu.v1.e1', tipo: 'escribe', es: '¿Hablas alemán?', de: 'Sprichst du Deutsch?', lit: '«¿<b>Hablas tú</b> alemán?»', tip: 'sprechen → du <b>sprichst</b>.' },
        { id: 'mu.v1.e2', tipo: 'escribe', es: '¿Tienes tiempo el lunes?', de: 'Hast du am Montag Zeit?', lit: '«¿<b>Tienes tú</b> el lunes tiempo?» (Zeit al final)' },
        { id: 'mu.v1.e3', tipo: 'escribe', es: '¿Vives sola?', de: 'Lebst du allein?', alt: ['Wohnst du allein?'], lit: '«¿<b>Vives tú</b> sola?»' },
        { id: 'mu.v1.e4', tipo: 'escribe', es: '¿Viene usted de España?', de: 'Kommen Sie aus Spanien?', lit: '«¿<b>Viene usted</b> de España?»' },
        { id: 'mu.v1.o1', tipo: 'orden', es: '¿Sabes nadar?', de: 'Kannst du schwimmen?' },
        { id: 'mu.v1.o2', tipo: 'orden', es: '¿Fuiste a Viena?', de: 'Bist du nach Wien gefahren?' },
        { id: 'mu.v1.c1', tipo: 'elige', pregunta: '«Hast du keine Kinder?» — Sí tienes hijos.', correcta: 'Doch!', distractores: ['Ja!', 'Nein!'], tip: 'Pregunta <b>negativa</b> + respuesta positiva → <b>Doch</b>.' },
        { id: 'mu.v1.c2', tipo: 'elige', pregunta: '¿Tienes hermanos?', correcta: 'Hast du Geschwister?', distractores: ['Du hast Geschwister?', 'Hast Geschwister du?'] },
        { id: 'mu.v1.d1', tipo: 'di', pregunta: 'Pregúntale a un amigo tres cosas de sí/no: si habla inglés, si tiene hermanos y si sabe cocinar.', respuesta: 'Sprichst du Englisch? Hast du Geschwister? Kannst du kochen?', tip: 'Verbo 1.º + <b>du</b>. Con können, el infinitivo al final.' }
      ],
      desde: [{ mod: 'modul-01', lista: 'jaNeinDoch' }] },

    { id: 'konj', icono: '-st', titulo: 'El verbo cambia con la persona', modulos: 'unidades 1–4',
      regla: 'ich -<b>e</b> · du -<b>st</b> · er/es/sie -<b>t</b> · wir -<b>en</b> · ihr -<b>t</b> · sie/Sie -<b>en</b>. Las trampas: raíz en -t/-d (du arbeit<b>e</b>st), raíz en -s/-ß/-z (du heiß<b>t</b>), cambio de vocal solo en du y er (sprichst, fährt), y los modales con ich = er (ich kann, er kann).',
      diagrama: [['ich', 'arbeite', '', ''], ['du', 'arbeitest', '', ''], ['er', 'spricht', '', ''], ['ich / er', 'kann', '', '']],
      ejemplos: [
        { de: 'Du arbeitest in Lima.', es: 'Trabajas en Lima.', lit: '-t- en la raíz → una <b>e</b> extra: arbeit<b>e</b>st' },
        { de: 'Er spricht Spanisch.', es: 'Él habla español.', lit: 'e→i solo en du y er: spr<b>i</b>cht' },
        { de: 'Sie kann gut tanzen.', es: 'Ella sabe bailar bien.', lit: 'modal: er/sie = ich, sin -t: kann' }
      ],
      trampa: 'Las tres que más fallan: <b>arbeitest</b>, <b>heißt</b> (no heißst), y <b>er kann / er mag / er möchte</b> sin -t.',
      items: [
        { id: 'mu.konj.c1', tipo: 'elige', pregunta: 'Wo ___ du? (arbeiten)', correcta: 'arbeitest', distractores: ['arbeitst', 'arbeits'], tip: 'Raíz en -t → <b>-est</b>.' },
        { id: 'mu.konj.c2', tipo: 'elige', pregunta: 'Wie ___ du? (heißen)', correcta: 'heißt', distractores: ['heißst', 'heißest'], tip: 'Raíz en -ß → du solo añade <b>-t</b>.' },
        { id: 'mu.konj.c3', tipo: 'elige', pregunta: 'Er ___ sehr gut kochen. (können)', correcta: 'kann', distractores: ['kannt', 'könnt'], tip: 'Modal: er = ich → <b>kann</b>.' },
        { id: 'mu.konj.c4', tipo: 'elige', pregunta: 'Was ___ Lena zum Frühstück? (essen)', correcta: 'isst', distractores: ['esst', 'iss'], tip: 'e→i en er: <b>isst</b>.' },
        { id: 'mu.konj.e1', tipo: 'escribe', es: 'Él habla un poco de alemán.', de: 'Er spricht ein bisschen Deutsch.', lit: 'e→i: spr<b>i</b>cht' },
        { id: 'mu.konj.e2', tipo: 'escribe', es: '¿Tú qué lees?', de: 'Was liest du?', lit: '«¿Qué <b>lees tú</b>?» · e→ie: l<b>ie</b>st' },
        { id: 'mu.konj.e3', tipo: 'escribe', es: 'Ella se llama Lena y trabaja en Hamburgo.', de: 'Sie heißt Lena und arbeitet in Hamburg.', lit: '«Ella <b>llama</b> Lena…» (heißen sin «se»)' },
        { id: 'mu.konj.d1', tipo: 'di', pregunta: 'Presenta a una amiga: cómo se llama, de dónde viene, dónde vive y qué idiomas habla.', respuesta: 'Das ist Lena. Sie kommt aus Deutschland und wohnt in Hamburg. Sie spricht Deutsch und Englisch.', tip: 'Todo en 3.ª persona: kommt, wohnt, spr<b>i</b>cht.' }
      ],
      desde: [{ mod: 'modul-01', verbos: 'trampas' }, { mod: 'modul-02', verbos: 'trampas' }, { mod: 'modul-03', verbos: 'trampas' }, { mod: 'modul-04', verbos: 'trampas' }] },

    { id: 'art', icono: 'der', titulo: 'El artículo es parte de la palabra', modulos: 'unidades 1–3',
      regla: 'Cada sustantivo trae su género: <b class="der">der</b> · <b class="die">die</b> · <b class="das">das</b>. Indefinido: <b>ein / eine / ein</b>. Negativo: <b>kein / keine / kein</b>. Plural: siempre <b>die</b>, sin «ein». Y el pronombre sigue al artículo: der Tisch → <b>er</b>.',
      diagrama: [['Das', 'ist', 'ein Tisch.', ''], ['Der Tisch', 'ist', 'groß.', ''], ['Er', 'kostet', '50 Euro.', ''], ['Das', 'sind', 'Stühle.', '']],
      ejemplos: [
        { de: 'Das ist eine Lampe. Die Lampe ist schön.', es: 'Es una lámpara. La lámpara es bonita.', lit: 'die Lampe → <b>eine</b> → <b>sie</b>' },
        { de: 'Wie findest du den Tisch? — Er ist super.', es: '¿Qué te parece la mesa? — Es súper.', lit: 'la mesa es «él» (der Tisch → <b>er</b>)' },
        { de: 'Das ist kein Stuhl, das ist ein Sessel.', es: 'No es una silla, es un sillón.', lit: '«Eso es <b>ninguna</b> silla»' }
      ],
      trampa: 'El género no se adivina por el español: <b>die</b> Bar, <b>das</b> Mädchen, <b>der</b> Tisch («la mesa»). Apréndelo siempre pegado: <b>der Tisch</b>, nunca «Tisch».',
      items: [
        { id: 'mu.art.e1', tipo: 'escribe', es: 'Eso es una mesa. La mesa es grande.', de: 'Das ist ein Tisch. Der Tisch ist groß.', lit: 'der Tisch → <b>ein</b> Tisch' },
        { id: 'mu.art.e2', tipo: 'escribe', es: 'Eso no es una silla.', de: 'Das ist kein Stuhl.', lit: '«Eso es <b>ninguna</b> silla.»', tip: 'Sustantivo con ein → negativo con <b>kein</b>.' },
        { id: 'mu.art.e3', tipo: 'escribe', es: 'Esos son libros.', de: 'Das sind Bücher.', lit: 'plural: sin artículo indefinido', tip: 'das Buch → die Bücher. «unos libros» = Bücher, sin ein.' },
        { id: 'mu.art.c1', tipo: 'elige', pregunta: 'Wie ist die Lampe? — ___ ist schön.', correcta: 'Sie', distractores: ['Er', 'Es'], tip: 'die Lampe → <b>sie</b>. El pronombre sigue al artículo, no a si es cosa.' },
        { id: 'mu.art.c2', tipo: 'elige', pregunta: 'Wie ist das Sofa? — ___ ist bequem.', correcta: 'Es', distractores: ['Er', 'Sie'], tip: 'das Sofa → <b>es</b>.' },
        { id: 'mu.art.c3', tipo: 'elige', pregunta: '¿El bar?', correcta: 'die Bar', distractores: ['der Bar', 'das Bar'], tip: '⚠ <b>die</b> Bar (femenino).' },
        { id: 'mu.art.c4', tipo: 'elige', pregunta: 'Das ist ___ Handy.', sub: 'un celular', correcta: 'ein', distractores: ['eine', 'einen'], tip: 'das Handy → <b>ein</b>.' },
        { id: 'mu.art.d1', tipo: 'di', pregunta: 'Describe tu cuarto: tres muebles con su artículo y cómo son.', respuesta: 'Das ist mein Zimmer. Der Tisch ist groß, die Lampe ist schön und das Bett ist klein.', tip: 'Cada sustantivo con su artículo y su color: <b class="der">der</b> / <b class="die">die</b> / <b class="das">das</b>.' }
      ],
      desde: [{ mod: 'modul-02', lista: 'frases', foco: 'woerter' }] },

    { id: 'akk', icono: 'den', titulo: 'Akkusativ: solo el masculino cambia', modulos: 'unidades 2–4',
      regla: 'Lo que «tienes, quieres, comes, compras, tomas» (el objeto) va en Akkusativ. Solo cambia el <b class="der">masculino</b>: der → <b>den</b>, ein → <b>einen</b>, kein → <b>keinen</b>. Femenino, neutro y plural se quedan igual.',
      diagrama: [['Ich', 'habe', 'einen Termin.', ''], ['Ich', 'mag', 'keinen Käse.', ''], ['Ich', 'nehme', 'den Zug.', ''], ['Ich', 'möchte', 'eine Suppe.', '']],
      ejemplos: [
        { de: 'Ich möchte einen Kaffee, bitte.', es: 'Quisiera un café, por favor.', lit: 'der Kaffee → <b>einen</b> Kaffee (es lo que pides)' },
        { de: 'Ich habe keinen Bruder.', es: 'No tengo hermano.', lit: '«Tengo <b>ningún</b> hermano.»' },
        { de: 'Wir nehmen den Bus.', es: 'Tomamos el bus.', lit: 'der Bus → <b>den</b> Bus' }
      ],
      trampa: 'Después de <b>haben, möchte, mögen, nehmen, essen, trinken, kaufen</b>: masculino → den / einen / keinen. Después de <b>sein</b> («Das ist…») NO cambia: Das ist <b>ein</b> Tisch.',
      items: [
        { id: 'mu.akk.e1', tipo: 'escribe', es: 'Tengo una cita.', de: 'Ich habe einen Termin.', lit: 'der Termin → <b>einen</b>' },
        { id: 'mu.akk.e2', tipo: 'escribe', es: 'Quisiera un té, por favor.', de: 'Ich möchte einen Tee, bitte.', lit: 'der Tee → <b>einen</b>' },
        { id: 'mu.akk.e3', tipo: 'escribe', es: 'No me gusta la ensalada.', de: 'Ich mag keinen Salat.', lit: '«Me gusta <b>ninguna</b> ensalada.» (der Salat → keinen)' },
        { id: 'mu.akk.e4', tipo: 'escribe', es: 'Tomo el tren.', de: 'Ich nehme den Zug.', lit: 'der Zug → <b>den</b>' },
        { id: 'mu.akk.c1', tipo: 'elige', pregunta: 'Ich habe ___ Bruder. (no tengo hermano)', correcta: 'keinen', distractores: ['kein', 'keine'], tip: 'der Bruder + haben → <b>keinen</b>.' },
        { id: 'mu.akk.c2', tipo: 'elige', pregunta: 'Das ist ___ Laptop.', correcta: 'ein', distractores: ['einen', 'eine'], tip: '⚠ Con <b>sein</b> (Das ist…) no hay Akkusativ: <b>ein</b>.' },
        { id: 'mu.akk.c3', tipo: 'elige', pregunta: 'Ich möchte ___ Suppe.', correcta: 'eine', distractores: ['einen', 'ein'], tip: 'die Suppe: el femenino no cambia → <b>eine</b>.' },
        { id: 'mu.akk.c4', tipo: 'elige', pregunta: 'Ich kaufe ___ Rucksack.', correcta: 'einen', distractores: ['ein', 'eine'], tip: 'der Rucksack + kaufen → <b>einen</b>.' },
        { id: 'mu.akk.d1', tipo: 'di', pregunta: 'Estás en un café. Pide algo de tomar y algo de comer.', respuesta: 'Ich möchte einen Kaffee und einen Kuchen, bitte.', alt: ['Ich nehme einen Tee und eine Suppe, bitte.'], tip: 'Masculino → <b>einen</b>. der Kaffee, der Kuchen, der Tee, der Salat.' }
      ],
      desde: [{ mod: 'modul-02', lista: 'frases', foco: 'akkusativ' }] },

    { id: 'kein', icono: '✗', titulo: 'nicht o kein', modulos: 'unidades 1–4',
      regla: 'Para negar un <b>sustantivo</b> que llevaría «ein» o ningún artículo → <b>kein</b> (keine, keinen). Para todo lo demás (verbos, adjetivos, «der/die/das» + sustantivo, nombres) → <b>nicht</b>.',
      diagrama: [['Ich', 'habe', 'keine Zeit.', ''], ['Ich', 'arbeite', 'nicht.', ''], ['Das', 'ist', 'nicht teuer.', ''], ['Ich', 'kann', 'nicht', 'kommen.']],
      ejemplos: [
        { de: 'Ich habe keine Zeit.', es: 'No tengo tiempo.', lit: '«Tengo <b>ningún</b> tiempo.» · EN: I have <b>no</b> time' },
        { de: 'Ich spreche kein Französisch.', es: 'No hablo francés.', lit: '«Hablo <b>ningún</b> francés.»' },
        { de: 'Das Sofa ist nicht so schön.', es: 'El sofá no es tan bonito.', lit: 'adjetivo → <b>nicht</b>' }
      ],
      trampa: 'En español todo es «no». En alemán, delante de un sustantivo sin «der» casi siempre es <b>kein</b>: <s>Ich habe nicht Zeit</s> → Ich habe <b>keine</b> Zeit. Igual que en inglés <i>no time</i>.',
      items: [
        { id: 'mu.kein.e1', tipo: 'escribe', es: 'No tengo hijos.', de: 'Ich habe keine Kinder.', lit: '«Tengo <b>ningunos</b> hijos.»' },
        { id: 'mu.kein.e2', tipo: 'escribe', es: 'No trabajo el lunes.', de: 'Ich arbeite am Montag nicht.', alt: ['Am Montag arbeite ich nicht.'], lit: 'verbo → <b>nicht</b>, al final' },
        { id: 'mu.kein.e3', tipo: 'escribe', es: 'No como carne.', de: 'Ich esse kein Fleisch.', lit: '«Como <b>ninguna</b> carne.»' },
        { id: 'mu.kein.c1', tipo: 'elige', pregunta: 'Ich habe ___ Zeit.', correcta: 'keine', distractores: ['nicht', 'kein'], tip: 'die Zeit, sustantivo → <b>keine</b>.' },
        { id: 'mu.kein.c2', tipo: 'elige', pregunta: 'Der Tisch ist ___ teuer.', correcta: 'nicht', distractores: ['kein', 'keinen'], tip: 'Adjetivo → <b>nicht</b>.' },
        { id: 'mu.kein.c3', tipo: 'elige', pregunta: 'Tut mir leid, wir haben ___ Kuchen mehr.', correcta: 'keinen', distractores: ['nicht', 'kein'], tip: 'der Kuchen + haben → <b>keinen</b>.' },
        { id: 'mu.kein.c4', tipo: 'elige', pregunta: 'Ich habe gestern ___ aufgeräumt.', correcta: 'nicht', distractores: ['kein', 'keine'], tip: 'Niegas la acción → <b>nicht</b>.' },
        { id: 'mu.kein.d1', tipo: 'di', pregunta: 'Te invitan al cine hoy. No puedes: no tienes tiempo y además no te gusta el cine.', respuesta: 'Tut mir leid, ich kann heute nicht. Ich habe keine Zeit. Und ich mag kein Kino.', tip: 'Verbo → nicht · sustantivo → kein(e).' }
      ],
      desde: [] },

    { id: 'modal', icono: '⇥', titulo: 'Modal + infinitivo al final', modulos: 'unidades 3–4',
      regla: 'Con <b>können, möchte, mögen</b>: el modal va en posición 2 (conjugado) y el otro verbo va <b>al final, sin conjugar</b>. Es una «pinza» (Satzklammer). Con separables, el verbo va al final <b>junto</b>: abholen.',
      diagrama: [['Ich', 'kann', 'gut', 'tanzen.'], ['Wer', 'kann', 'toll', 'malen?'], ['', 'Kannst', 'du mich', 'abholen?'], ['Wir', 'möchten', 'ins Kino', 'gehen.']],
      ejemplos: [
        { de: 'Ich kann sehr gut kochen.', es: 'Sé cocinar muy bien.', lit: '«<b>Puedo</b> muy bien <b>cocinar</b>.» · EN: I <b>can</b> cook' },
        { de: 'Vielleicht können wir am Samstag ins Theater gehen.', es: 'Quizás podemos ir al teatro el sábado.', lit: 'modal 2.º, <b>gehen</b> al final' },
        { de: 'Kannst du mich abholen?', es: '¿Puedes recogerme?', lit: 'separable + modal → <b>abholen</b> junto al final' }
      ],
      trampa: 'El infinitivo NO va pegado al modal: <s>Ich kann tanzen gut</s> → Ich kann gut <b>tanzen</b>. Y no se conjuga: <s>Kannst du schwimmst?</s>',
      items: [
        { id: 'mu.modal.e1', tipo: 'escribe', es: 'No sé cantar nada.', de: 'Ich kann gar nicht singen.', lit: '«<b>Puedo</b> para nada <b>cantar</b>.»' },
        { id: 'mu.modal.e2', tipo: 'escribe', es: '¿Sabes nadar?', de: 'Kannst du schwimmen?', lit: '«¿<b>Puedes</b> tú <b>nadar</b>?»' },
        { id: 'mu.modal.e3', tipo: 'escribe', es: 'Mi hermana sabe bailar muy bien.', de: 'Meine Schwester kann sehr gut tanzen.', lit: '«Mi hermana <b>puede</b> muy bien <b>bailar</b>.»' },
        { id: 'mu.modal.e4', tipo: 'escribe', es: '¿Puedes recogerme mañana?', de: 'Kannst du mich morgen abholen?', lit: '«¿<b>Puedes</b> tú a mí mañana <b>recoger</b>?»' },
        { id: 'mu.modal.o1', tipo: 'orden', es: 'Sé tocar un poco la guitarra.', de: 'Ich kann ein bisschen Gitarre spielen.' },
        { id: 'mu.modal.c1', tipo: 'elige', pregunta: 'Sé cocinar bien.', correcta: 'Ich kann gut kochen.', distractores: ['Ich kann kochen gut.', 'Ich kann gut koche.'] },
        { id: 'mu.modal.c2', tipo: 'elige', pregunta: '¿Puedes llamarme?', correcta: 'Kannst du mich anrufen?', distractores: ['Kannst du mich rufen an?', 'Kannst du anrufen mich?'], tip: 'Con modal, el separable va <b>entero</b> al final.' },
        { id: 'mu.modal.d1', tipo: 'di', pregunta: 'Was kannst du gut? Was kannst du nicht so gut?', sub: 'Dos cosas que sabes hacer bien y una que no.', respuesta: 'Ich kann sehr gut kochen und ein bisschen Gitarre spielen. Aber ich kann gar nicht singen.', tip: 'kann en posición 2 · el infinitivo al final.' }
      ],
      desde: [{ mod: 'modul-03', lista: 'frases', foco: 'modal' }] },

    { id: 'trenn', icono: '↷', titulo: 'Verbos separables: el prefijo al final', modulos: 'unidad 4',
      regla: 'ab|holen, an|kommen, ein|kaufen, an|rufen…: el verbo se conjuga en posición 2 y el <b>prefijo salta al final</b>. Como un phrasal verb inglés con la partícula lejos: <i>pick (you) up</i>.',
      diagrama: [['Ich', 'hole', 'dich am Bahnhof', 'ab.'], ['Wann', 'kommst', 'du in Hamburg', 'an?'], ['', 'Rufst', 'du mich nochmal', 'an?'], ['Am Samstag', 'kaufe', 'ich', 'ein.']],
      ejemplos: [
        { de: 'Ich komme um 8:25 Uhr an.', es: 'Llego a las 8:25.', lit: '«<b>Vengo</b> a las 8:25 <b>an</b>.» · EN: I get <b>in</b> at 8:25' },
        { de: 'Am Abend sehe ich fern.', es: 'En la noche veo tele.', lit: '«<b>Veo</b> yo <b>lejos</b>» = tele-visión' },
        { de: 'Natürlich hole ich dich ab.', es: 'Claro que te recojo.', lit: 'EN: of course I\'ll <b>pick</b> you <b>up</b>' }
      ],
      trampa: 'No <s>Ich ankomme</s> ni <s>Ich abhole dich</s>: el prefijo nunca se queda pegado si el verbo está conjugado. Solo va junto en infinitivo (con modal) y en el Perfekt: ab<b>ge</b>holt.',
      items: [
        { id: 'mu.trenn.e1', tipo: 'escribe', es: 'Te recojo en el aeropuerto.', de: 'Ich hole dich am Flughafen ab.', lit: '«<b>Recojo</b> a ti en el aeropuerto <b>ab</b>.»' },
        { id: 'mu.trenn.e2', tipo: 'escribe', es: '¿Cuándo llegas?', de: 'Wann kommst du an?', lit: '«¿Cuándo <b>vienes</b> tú <b>an</b>?»' },
        { id: 'mu.trenn.e3', tipo: 'escribe', es: 'Te llamo en la noche.', de: 'Ich rufe dich am Abend an.', alt: ['Am Abend rufe ich dich an.'], lit: '«<b>Llamo</b> a ti en la noche <b>an</b>.»' },
        { id: 'mu.trenn.e4', tipo: 'escribe', es: 'Hacemos transbordo en Hamburgo.', de: 'Wir steigen in Hamburg um.', alt: ['In Hamburg steigen wir um.'] },
        { id: 'mu.trenn.c1', tipo: 'elige', pregunta: 'Llego a las nueve.', correcta: 'Ich komme um neun an.', distractores: ['Ich ankomme um neun.', 'Ich komme an um neun.'] },
        { id: 'mu.trenn.c2', tipo: 'elige', pregunta: 'Él ve televisión.', correcta: 'Er sieht fern.', distractores: ['Er fernsieht.', 'Er seht fern.'], tip: 'fern|sehen: separable y con e→ie: er <b>sieht</b> fern.' },
        { id: 'mu.trenn.d1', tipo: 'di', pregunta: 'Tu amiga llega mañana. Pregúntale a qué hora llega y dile que la recoges.', respuesta: 'Wann kommst du morgen an? Ich hole dich ab!', alt: ['Um wie viel Uhr kommst du an? Ich hole dich am Bahnhof ab.'], tip: 'kommst … <b>an</b> · hole … <b>ab</b>.' }
      ],
      desde: [{ mod: 'modul-04', lista: 'frases', foco: 'trennbar' }, { mod: 'modul-04', verbos: 'grupo:trennbar' }] },

    { id: 'perf', icono: '⟲', titulo: 'Perfekt: el pasado hablado', modulos: 'unidad 4',
      regla: 'Para contar lo que pasó: <b>haben</b> conjugado en posición 2 + <b>participio al final</b>. Participio: ge…t (gemacht), ge…en (gelesen), separables con ge en medio (eingekauft), -ieren sin ge (telefoniert). «ayer leí / he leído / leía» = ich habe … gelesen.',
      diagrama: [['Ich', 'habe', 'gestern Zeitung', 'gelesen.'], ['Was', 'hast', 'du gestern', 'gemacht?'], ['', 'Habt', 'ihr gestern', 'aufgeräumt?'], ['Am Morgen', 'habe', 'ich lange', 'geschlafen.']],
      ejemplos: [
        { de: 'Was hast du gestern gemacht?', es: '¿Qué hiciste ayer?', lit: '«¿Qué <b>has</b> tú ayer <b>hecho</b>?» · EN: What <b>have</b> you <b>done</b>?' },
        { de: 'Ich habe am Wochenende eingekauft.', es: 'El fin de semana hice las compras.', lit: 'ein<b>ge</b>kauft: el ge en medio' },
        { de: 'Danach haben wir ein Eis gegessen.', es: 'Después comimos un helado.', lit: 'Danach (1) <b>haben</b> (2) … <b>gegessen</b>' }
      ],
      trampa: 'El participio va <b>al final</b>, no pegado a haben: <s>Ich habe gelesen gestern</s> → Ich habe gestern Zeitung <b>gelesen</b>. Y el pasado que se habla NO es «ich machte»: es <b>ich habe gemacht</b>.',
      items: [
        { id: 'mu.perf.e1', tipo: 'escribe', es: 'Ayer trabajé.', de: 'Ich habe gestern gearbeitet.', alt: ['Gestern habe ich gearbeitet.'], lit: '«<b>He</b> ayer <b>trabajado</b>.»' },
        { id: 'mu.perf.e2', tipo: 'escribe', es: '¿Qué hiciste el fin de semana pasado?', de: 'Was hast du letztes Wochenende gemacht?', lit: '«¿Qué <b>has</b> tú último fin de semana <b>hecho</b>?»' },
        { id: 'mu.perf.e3', tipo: 'escribe', es: 'Vi una película.', de: 'Ich habe einen Film geschaut.', alt: ['Ich habe einen Film gesehen.'], lit: '«<b>He</b> una película <b>mirado</b>.»' },
        { id: 'mu.perf.e4', tipo: 'escribe', es: 'En la noche vi televisión.', de: 'Am Abend habe ich ferngesehen.', alt: ['Ich habe am Abend ferngesehen.'], lit: 'fern<b>ge</b>sehen' },
        { id: 'mu.perf.e5', tipo: 'escribe', es: 'Ayer hablé mucho rato por teléfono.', de: 'Ich habe gestern lange telefoniert.', alt: ['Gestern habe ich lange telefoniert.'], lit: '-ieren: sin ge → telefoniert' },
        { id: 'mu.perf.c1', tipo: 'elige', pregunta: 'Ayer leí el periódico.', correcta: 'Ich habe gestern Zeitung gelesen.', distractores: ['Ich habe gelesen gestern Zeitung.', 'Ich las gestern Zeitung.'] },
        { id: 'mu.perf.c2', tipo: 'elige', pregunta: 'einkaufen → Ich habe …', correcta: 'eingekauft', distractores: ['geeinkauft', 'einkaufte'], tip: 'Separable: ein + <b>ge</b> + kauft.' },
        { id: 'mu.perf.c3', tipo: 'elige', pregunta: 'telefonieren → Ich habe …', correcta: 'telefoniert', distractores: ['getelefoniert', 'telefonieren'], tip: '-ieren: <b>sin ge-</b>.' },
        { id: 'mu.perf.d1', tipo: 'di', pregunta: 'Was hast du gestern gemacht?', sub: 'Tres cosas: en la mañana, en la tarde y en la noche.', respuesta: 'Am Morgen habe ich gearbeitet. Am Nachmittag habe ich eingekauft. Am Abend habe ich eine Serie geschaut.', tip: 'Empieza por el momento → <b>habe</b> 2.º → participio al final.' },
        { id: 'mu.perf.d2', tipo: 'di', pregunta: 'Was hast du letztes Wochenende gemacht?', respuesta: 'Am Samstag habe ich lange geschlafen und Freunde getroffen. Am Sonntag habe ich Hausaufgaben gemacht.', tip: 'letztes Wochenende, sin «am».' }
      ],
      desde: [{ mod: 'modul-04', lista: 'frases', foco: 'perfekt' }, { mod: 'modul-04', lista: 'huecos' }] },

    { id: 'perfs', icono: '→', titulo: 'Perfekt con sein: moverse', modulos: 'unidad 4',
      regla: 'Si el verbo es <b>moverse de A a B</b> (gehen, fahren, fliegen, laufen, kommen, ankommen) → <b>sein</b> + participio. ⚠ También <b>bleiben</b> (quedarse), <b>passieren</b> y <b>sein</b> mismo. Todo lo demás → haben.',
      diagrama: [['Ich', 'bin', 'nach Wien', 'gefahren.'], ['Wann', 'bist', 'du', 'angekommen?'], ['Wir', 'sind', 'lange dort', 'geblieben.'], ['Was', 'ist', '', 'passiert?']],
      ejemplos: [
        { de: 'Ich bin nach Österreich geflogen.', es: 'Volé a Austria.', lit: '«<b>Soy</b> a Austria <b>volado</b>.»' },
        { de: 'Wir sind lange dort geblieben.', es: 'Nos quedamos mucho tiempo allí.', lit: '⚠ bleiben → <b>sein</b>' },
        { de: 'Bist du schon einmal einen Marathon gelaufen?', es: '¿Alguna vez has corrido una maratón?', lit: 'laufen → <b>bist</b>' }
      ],
      trampa: '«einen Spaziergang machen» se mueve, pero el verbo es <b>machen</b> → haben. Mira el <b>verbo</b>, no la situación.',
      items: [
        { id: 'mu.perfs.e1', tipo: 'escribe', es: 'Fui al cine.', de: 'Ich bin ins Kino gegangen.', lit: '«<b>Soy</b> al cine <b>ido</b>.»' },
        { id: 'mu.perfs.e2', tipo: 'escribe', es: '¿Cuándo llegaste?', de: 'Wann bist du angekommen?', lit: '«¿Cuándo <b>eres</b> tú <b>llegado</b>?»' },
        { id: 'mu.perfs.e3', tipo: 'escribe', es: 'Nos quedamos en casa.', de: 'Wir sind zu Hause geblieben.', lit: '⚠ bleiben → <b>sind</b> geblieben' },
        { id: 'mu.perfs.c1', tipo: 'elige', pregunta: 'Ich ___ nach Hamburg gefahren.', correcta: 'bin', distractores: ['habe'] },
        { id: 'mu.perfs.c2', tipo: 'elige', pregunta: 'Ich ___ einen Spaziergang gemacht.', correcta: 'habe', distractores: ['bin'], tip: 'El verbo es <b>machen</b> → haben.' },
        { id: 'mu.perfs.c3', tipo: 'elige', pregunta: 'Was ___ passiert?', correcta: 'ist', distractores: ['hat'] },
        { id: 'mu.perfs.d1', tipo: 'di', pregunta: 'Wohin bist du letztes Jahr gefahren oder geflogen?', respuesta: 'Letztes Jahr bin ich nach Österreich geflogen. Ich bin zwei Wochen dort geblieben.', tip: 'bin … geflogen · bin … geblieben.' }
      ],
      desde: [{ mod: 'modul-04', lista: 'frases', foco: 'perfekt-sein' }, { mod: 'modul-04', lista: 'hilfsverb' }] },

    { id: 'praet', icono: 'war', titulo: 'war / hatte', modulos: 'unidad 4',
      regla: 'Con <b>sein</b> y <b>haben</b> el pasado no se hace con Perfekt sino con una sola palabra: <b>war</b> (fui / estuve / era) y <b>hatte</b> (tuve / tenía). ich = er, sin -t.',
      diagrama: [['Die Reise', 'war', 'schön.', ''], ['Ich', 'hatte', 'Glück mit dem Wetter.', ''], ['Wo', 'warst', 'du im Sommer?', ''], ['Wir', 'hatten', 'viel Spaß.', '']],
      ejemplos: [
        { de: 'Die Reise war schön.', es: 'El viaje fue bonito.', lit: 'war = fue / era / estuvo: <b>un</b> verbo para los tres' },
        { de: 'Ich hatte keine Zeit.', es: 'No tuve tiempo.', lit: '«<b>Tenía</b> ningún tiempo.»' },
        { de: 'Warst du allein unterwegs?', es: '¿Viajaste solo?', lit: '«¿<b>Estabas</b> tú solo en camino?»' }
      ],
      trampa: '«ser/estar» en pasado: siempre <b>war</b>. «tener» en pasado: siempre <b>hatte</b>. Nada de <s>ich habe gehabt</s> o <s>ich bin gewesen</s> al hablar.',
      items: [
        { id: 'mu.praet.e1', tipo: 'escribe', es: 'Ayer estuve en casa.', de: 'Gestern war ich zu Hause.', alt: ['Ich war gestern zu Hause.'], lit: '«Ayer <b>estaba</b> yo en casa.»' },
        { id: 'mu.praet.e2', tipo: 'escribe', es: 'No tuve suerte con el clima.', de: 'Ich hatte kein Glück mit dem Wetter.', lit: '«<b>Tenía</b> <b>ninguna</b> suerte con el tiempo.»' },
        { id: 'mu.praet.e3', tipo: 'escribe', es: '¿Dónde estuviste ayer?', de: 'Wo warst du gestern?', lit: '«¿Dónde <b>estabas</b> tú ayer?»' },
        { id: 'mu.praet.c1', tipo: 'elige', pregunta: 'El viaje fue bonito.', correcta: 'Die Reise war schön.', distractores: ['Die Reise hatte schön.', 'Die Reise ist schön gewesen war.'] },
        { id: 'mu.praet.c2', tipo: 'elige', pregunta: 'Wir ___ viel Spaß.', correcta: 'hatten', distractores: ['waren', 'hattet'] },
        { id: 'mu.praet.d1', tipo: 'di', pregunta: 'Wie war dein Wochenende?', respuesta: 'Mein Wochenende war super. Ich hatte viel Zeit und ich war mit Freunden unterwegs.', tip: 'war para ser/estar · hatte para tener.' }
      ],
      desde: [{ mod: 'modul-04', lista: 'praet' }, { mod: 'modul-04', lista: 'frases', foco: 'praeteritum' }, { mod: 'modul-04', verbos: 'grupo:praet' }] },

    { id: 'zeit', icono: '🕒', titulo: 'Wann? am · um · im · von…bis · seit', modulos: 'unidades 3–4',
      regla: '<b>am</b> + día / parte del día (⚠ <b>in der</b> Nacht) · <b>um</b> + hora · <b>im</b> + mes / estación · <b>von … bis</b> = de … a · <b>ab</b> = a partir de · <b>seit</b> = desde (y sigue). Destino: <b>nach</b> + ciudad/país, ⚠ <b>in die</b> Schweiz/Türkei.',
      diagrama: [['Am Montag', 'habe', 'ich um vier Zeit.', ''], ['Im Januar', 'habe', 'ich Geburtstag.', ''], ['Das Fest', 'gibt', 'es seit 1977.', ''], ['Ich', 'fliege', 'nach Österreich.', '']],
      ejemplos: [
        { de: 'Hast du am Montag um vier Zeit?', es: '¿Tienes tiempo el lunes a las cuatro?', lit: 'día → <b>am</b> · hora → <b>um</b>' },
        { de: 'Ich habe im Winter Geburtstag.', es: 'Mi cumpleaños es en invierno.', lit: '«<b>Tengo</b> en el invierno cumpleaños.»' },
        { de: 'Die Praxis ist von Montag bis Freitag geöffnet.', es: 'El consultorio abre de lunes a viernes.', lit: 'de … a → <b>von … bis</b>' }
      ],
      trampa: '«el lunes» no lleva «der»: es <b>am</b> Montag. Y «en enero» es <b>im</b> Januar (no «in Januar»).',
      items: [
        { id: 'mu.zeit.e1', tipo: 'escribe', es: 'El viernes a las ocho voy al cine.', de: 'Am Freitag um acht gehe ich ins Kino.', alt: ['Ich gehe am Freitag um acht ins Kino.', 'Am Freitag um acht Uhr gehe ich ins Kino.'], lit: '«<b>En el</b> viernes <b>a</b> las ocho <b>voy yo</b> al cine.»' },
        { id: 'mu.zeit.e2', tipo: 'escribe', es: 'Mi cumpleaños es en agosto.', de: 'Ich habe im August Geburtstag.', alt: ['Im August habe ich Geburtstag.'], lit: '«<b>Tengo</b> en agosto cumpleaños.»' },
        { id: 'mu.zeit.e3', tipo: 'escribe', es: 'Trabajo de lunes a viernes.', de: 'Ich arbeite von Montag bis Freitag.', alt: ['Von Montag bis Freitag arbeite ich.'] },
        { id: 'mu.zeit.c1', tipo: 'elige', pregunta: '___ Nacht schlafe ich.', correcta: 'In der', distractores: ['Am', 'Um'], tip: '⚠ <b>in der</b> Nacht.' },
        { id: 'mu.zeit.c2', tipo: 'elige', pregunta: 'Ich lerne ___ 2024 Deutsch. (y sigo)', correcta: 'seit', distractores: ['ab', 'im'], tip: '<b>seit</b> = desde, y sigue.' },
        { id: 'mu.zeit.c3', tipo: 'elige', pregunta: 'Wir fahren ___ Schweiz.', correcta: 'in die', distractores: ['nach', 'nach die'] },
        { id: 'mu.zeit.d1', tipo: 'di', pregunta: 'Wann hast du Zeit? Wann hast du Geburtstag?', respuesta: 'Ich habe am Samstag um drei Zeit. Ich habe im Januar Geburtstag.', tip: 'am Samstag · um drei · im Januar.' }
      ],
      desde: [{ mod: 'modul-03', lista: 'wann' }, { mod: 'modul-04', lista: 'praep' }, { mod: 'modul-04', lista: 'frases', foco: 'zeit' }] },

    { id: 'wfrage', icono: 'W', titulo: 'La palabra W: no la traduzcas', modulos: 'unidades 1–3',
      regla: '«¿Cuál es tu correo?» = <b>Wie</b> ist…? · «¿Cuántos años tienes?» = <b>Wie alt</b> bist du? · «¿Cuál es tu comida favorita?» = <b>Was</b> ist…? · <b>Welche</b> solo con sustantivo detrás (Welche Sprachen…?).',
      diagrama: [['Wie', 'ist', 'deine E-Mail-Adresse?', ''], ['Wie alt', 'bist', 'du?', ''], ['Was', 'ist', 'dein Lieblingsessen?', ''], ['Welche Sprachen', 'sprichst', 'du?', '']],
      ejemplos: [
        { de: 'Wie ist deine Telefonnummer?', es: '¿Cuál es tu número de teléfono?', lit: '«¿<b>Cómo</b> es tu número?»' },
        { de: 'Wie findest du das?', es: '¿Qué te parece?', lit: '«¿<b>Cómo</b> encuentras eso?»' },
        { de: 'Was sind deine Hobbys?', es: '¿Cuáles son tus hobbies?', lit: '«¿<b>Qué</b> son tus hobbies?»' }
      ],
      trampa: 'Tu error real: <s>Welche ist deine E-Mail?</s> → <b>Wie</b> ist deine E-Mail-Adresse?',
      items: [
        { id: 'mu.wf.e1', tipo: 'escribe', es: '¿Cuál es tu número de teléfono?', de: 'Wie ist deine Telefonnummer?', lit: '«¿<b>Cómo</b> es tu número de teléfono?»' },
        { id: 'mu.wf.e2', tipo: 'escribe', es: '¿Cuántos años tiene tu hermano?', de: 'Wie alt ist dein Bruder?', lit: '«¿<b>Cómo de viejo</b> es tu hermano?»' },
        { id: 'mu.wf.e3', tipo: 'escribe', es: '¿Qué te parece el sofá?', de: 'Wie findest du das Sofa?', lit: '«¿<b>Cómo</b> encuentras el sofá?»' },
        { id: 'mu.wf.d1', tipo: 'di', pregunta: 'Pregunta a alguien nuevo: su nombre, su edad, su correo y sus hobbies.', respuesta: 'Wie heißt du? Wie alt bist du? Wie ist deine E-Mail-Adresse? Was sind deine Hobbys?', tip: 'Tres con <b>Wie</b>, una con <b>Was</b>.' }
      ],
      desde: [{ mod: 'modul-03', lista: 'wfragen' }] }
  ],

  /* ---------------- Mini-historias para escuchar ----------------
     p: clave de personajes (voz f/m). Los ids de las líneas sirven para el dictado (<id>.dict). */
  personajes: { L: { nombre: 'Lena', voz: 'f' }, T: { nombre: 'Tomás', voz: 'm' }, V: { nombre: 'Verkäuferin', voz: 'f' }, D: { nombre: 'Durchsage', voz: 'm' } },
  historias: [
    { id: 'hg.01', titulo: 'Im Deutschkurs', modulo: '1', nota: 'Lena y Tomás se conocen el primer día del curso.',
      lineas: [
        { p: 'L', de: 'Hallo! Ich bin Lena. Wie heißt du?', es: '¡Hola! Soy Lena. ¿Cómo te llamas?' },
        { p: 'T', de: 'Hallo, Lena! Ich heiße Tomás.', es: '¡Hola, Lena! Me llamo Tomás.' },
        { p: 'L', de: 'Woher kommst du, Tomás?', es: '¿De dónde eres, Tomás?' },
        { p: 'T', de: 'Ich komme aus Peru, aus Lima. Und du?', es: 'Soy de Perú, de Lima. ¿Y tú?' },
        { p: 'L', de: 'Ich komme aus Deutschland. Ich wohne in Hamburg.', es: 'Soy de Alemania. Vivo en Hamburgo.' },
        { p: 'T', de: 'Was machst du beruflich?', es: '¿A qué te dedicas?' },
        { p: 'L', de: 'Ich bin Lehrerin. Und du?', es: 'Soy profesora. ¿Y tú?' },
        { p: 'T', de: 'Ich bin Ingenieur. Ich spreche Spanisch, Englisch und ein bisschen Deutsch.', es: 'Soy ingeniero. Hablo español, inglés y un poco de alemán.' },
        { p: 'L', de: 'Super! Hast du Geschwister?', es: '¡Súper! ¿Tienes hermanos?' },
        { p: 'T', de: 'Ja, ich habe zwei Schwestern. Und du?', es: 'Sí, tengo dos hermanas. ¿Y tú?' },
        { p: 'L', de: 'Nein, ich habe keine Geschwister.', es: 'No, no tengo hermanos.' }
      ],
      preguntas: [
        { id: 'hg.01.q1', pregunta: '¿De dónde es Tomás?', correcta: 'de Lima, Perú', distractores: ['de Hamburgo', 'de España'] },
        { id: 'hg.01.q2', pregunta: '¿Qué es Lena de profesión?', correcta: 'profesora', distractores: ['ingeniera', 'estudiante'] },
        { id: 'hg.01.q3', pregunta: '¿Qué hermanos tiene Tomás?', correcta: 'dos hermanas', distractores: ['dos hermanos', 'ninguno'] },
        { id: 'hg.01.q4', pregunta: '¿Y Lena?', correcta: 'no tiene hermanos', distractores: ['tiene una hermana', 'tiene dos hermanos'] }
      ] },
    { id: 'hg.02', titulo: 'Im Möbelgeschäft', modulo: '2', nota: 'Tomás busca muebles para su cuarto en Hamburgo.',
      lineas: [
        { p: 'T', de: 'Entschuldigung, was kostet der Tisch?', es: 'Disculpe, ¿cuánto cuesta la mesa?' },
        { p: 'V', de: 'Der Tisch kostet neunundachtzig Euro.', es: 'La mesa cuesta 89 euros.' },
        { p: 'T', de: 'Oh, das ist teuer! Ist der Tisch aus Holz?', es: '¡Uy, es caro! ¿La mesa es de madera?' },
        { p: 'V', de: 'Ja, er ist aus Holz. Er ist sehr schön.', es: 'Sí, es de madera. Es muy bonita.' },
        { p: 'T', de: 'Und der Stuhl? Was kostet der Stuhl?', es: '¿Y la silla? ¿Cuánto cuesta la silla?' },
        { p: 'V', de: 'Der Stuhl ist ein Sonderangebot. Nur neunzehn Euro neunundneunzig.', es: 'La silla está en oferta. Solo 19,99 €.' },
        { p: 'T', de: 'Super, den Stuhl nehme ich. Haben Sie auch eine Lampe?', es: 'Súper, me llevo la silla. ¿Tiene también una lámpara?' },
        { p: 'V', de: 'Ja, hier. Die Lampe ist rot und kostet zwölf Euro.', es: 'Sí, aquí. La lámpara es roja y cuesta 12 euros.' },
        { p: 'T', de: 'Hm, rot. Ich finde die Lampe nicht so schön.', es: 'Mmm, roja. La lámpara no me parece tan bonita.' }
      ],
      preguntas: [
        { id: 'hg.02.q1', pregunta: '¿Cuánto cuesta la mesa?', correcta: '89 €', distractores: ['98 €', '19,99 €'] },
        { id: 'hg.02.q2', pregunta: '¿De qué es la mesa?', correcta: 'de madera', distractores: ['de metal', 'de plástico'] },
        { id: 'hg.02.q3', pregunta: '¿Qué se lleva Tomás?', correcta: 'la silla', distractores: ['la mesa', 'la lámpara'] },
        { id: 'hg.02.q4', pregunta: '¿Por qué no compra la lámpara?', correcta: 'no le parece bonita', distractores: ['es muy cara', 'no hay lámparas'] }
      ] },
    { id: 'hg.03', titulo: 'Kino am Samstag?', modulo: '3', nota: 'Lena quiere quedar con Tomás.',
      lineas: [
        { p: 'L', de: 'Hallo Tomás! Was machst du am Samstag?', es: '¡Hola, Tomás! ¿Qué haces el sábado?' },
        { p: 'T', de: 'Das weiß ich noch nicht. Warum?', es: 'Todavía no lo sé. ¿Por qué?' },
        { p: 'L', de: 'Gehen wir ins Kino? Der Film ist um halb acht.', es: '¿Vamos al cine? La película es a las siete y media.' },
        { p: 'T', de: 'Um halb acht? Tut mir leid, da spiele ich Fußball.', es: '¿A las siete y media? Lo siento, a esa hora juego fútbol.' },
        { p: 'L', de: 'Schade. Und am Sonntag?', es: 'Qué pena. ¿Y el domingo?' },
        { p: 'T', de: 'Am Sonntag habe ich Zeit. Gehen wir am Nachmittag ins Café?', es: 'El domingo tengo tiempo. ¿Vamos al café en la tarde?' },
        { p: 'L', de: 'Ja, gern. Gute Idee! Um drei?', es: 'Sí, con gusto. ¡Buena idea! ¿A las tres?' },
        { p: 'T', de: 'Okay, um drei. Ich möchte einen Schokoladenkuchen essen.', es: 'Vale, a las tres. Quiero comer un pastel de chocolate.' },
        { p: 'L', de: 'Ich auch! Aber ich mag keinen Kaffee. Ich trinke Tee.', es: '¡Yo también! Pero no me gusta el café. Tomo té.' }
      ],
      preguntas: [
        { id: 'hg.03.q1', pregunta: '¿A qué hora es la película?', correcta: '7:30', distractores: ['8:30', '3:00'] },
        { id: 'hg.03.q2', pregunta: '¿Por qué Tomás no puede el sábado?', correcta: 'juega fútbol', distractores: ['trabaja', 'no le gusta el cine'] },
        { id: 'hg.03.q3', pregunta: '¿Cuándo quedan al final?', correcta: 'el domingo a las tres', distractores: ['el sábado a las tres', 'el domingo a las siete y media'] },
        { id: 'hg.03.q4', pregunta: '¿Qué toma Lena?', correcta: 'té', distractores: ['café', 'jugo'] }
      ] },
    { id: 'hg.04', titulo: 'Am Flughafen', modulo: '4', nota: 'Tomás vuelve de viaje y Lena lo recoge. Atento al aviso del final.',
      lineas: [
        { p: 'T', de: 'Hallo Lena! Ich bin jetzt in Amsterdam.', es: '¡Hola, Lena! Ya estoy en Ámsterdam.' },
        { p: 'L', de: 'Hallo Tomás! Wann kommst du in Hamburg an?', es: '¡Hola, Tomás! ¿Cuándo llegas a Hamburgo?' },
        { p: 'T', de: 'Die Maschine landet um zehn nach neun. Kannst du mich abholen?', es: 'El avión aterriza a las nueve y diez. ¿Puedes recogerme?' },
        { p: 'L', de: 'Was für eine Frage! Natürlich hole ich dich ab. Hast du viel Gepäck?', es: '¡Qué pregunta! Claro que te recojo. ¿Traes mucho equipaje?' },
        { p: 'T', de: 'Nein, nur einen Rucksack und einen Koffer.', es: 'No, solo una mochila y una maleta.' },
        { p: 'L', de: 'Okay. Ich nehme die S-Bahn.', es: 'Vale. Tomo el tren urbano.' },
        { p: 'T', de: 'Super. Hoffentlich haben wir keine Verspätung!', es: 'Súper. ¡Ojalá no tengamos retraso!' },
        { p: 'L', de: 'Ich freue mich so auf dich! Bis gleich!', es: '¡Qué ganas de verte! ¡Hasta ahorita!' },
        { p: 'D', de: 'Achtung! Die Maschine nach Hamburg landet um neun Uhr fünfzig.', es: '¡Atención! El avión a Hamburgo aterriza a las 9:50.' },
        { p: 'T', de: 'Oh nein! Wir haben vierzig Minuten Verspätung.', es: '¡Oh, no! Tenemos cuarenta minutos de retraso.' }
      ],
      preguntas: [
        { id: 'hg.04.q1', pregunta: '¿Qué equipaje trae Tomás?', correcta: 'una mochila y una maleta', distractores: ['solo una mochila', 'dos maletas'] },
        { id: 'hg.04.q2', pregunta: '¿Cómo va Lena al aeropuerto?', correcta: 'en S-Bahn (tren urbano)', distractores: ['en taxi', 'en bus'] },
        { id: 'hg.04.q3', pregunta: 'Al final, ¿a qué hora aterriza el avión?', correcta: '9:50', distractores: ['9:10', '9:15'] },
        { id: 'hg.04.q4', pregunta: '¿Cuánto retraso tienen?', correcta: '40 minutos', distractores: ['14 minutos', '50 minutos'] }
      ] },
    { id: 'hg.05', titulo: 'Was hast du gestern gemacht?', modulo: '4', nota: 'Lena y Tomás se cuentan su día de ayer. Todo en Perfekt.',
      lineas: [
        { p: 'L', de: 'Tomás, was hast du gestern gemacht?', es: 'Tomás, ¿qué hiciste ayer?' },
        { p: 'T', de: 'Am Morgen habe ich lange geschlafen. Dann habe ich spät gefrühstückt.', es: 'En la mañana dormí hasta tarde. Luego desayuné tarde.' },
        { p: 'L', de: 'Und am Nachmittag?', es: '¿Y en la tarde?' },
        { p: 'T', de: 'Am Nachmittag habe ich eingekauft und meine Mutter in Lima angerufen.', es: 'En la tarde hice las compras y llamé a mi madre en Lima.' },
        { p: 'L', de: 'Hast du auch Deutsch gelernt?', es: '¿También estudiaste alemán?' },
        { p: 'T', de: 'Ja, habe ich. Von sechs bis sieben habe ich Hausaufgaben gemacht.', es: 'Sí. De seis a siete hice la tarea.' },
        { p: 'L', de: 'Super! Ich habe gestern bis fünf Uhr gearbeitet. Danach habe ich einen Spaziergang gemacht.', es: '¡Súper! Ayer trabajé hasta las cinco. Después di un paseo.' },
        { p: 'T', de: 'Und am Abend?', es: '¿Y en la noche?' },
        { p: 'L', de: 'Am Abend habe ich eine Serie geschaut und Nachrichten geschrieben.', es: 'En la noche vi una serie y escribí mensajes.' }
      ],
      preguntas: [
        { id: 'hg.05.q1', pregunta: '¿Qué hizo Tomás en la mañana?', correcta: 'durmió hasta tarde y desayunó tarde', distractores: ['trabajó', 'hizo las compras'] },
        { id: 'hg.05.q2', pregunta: '¿A quién llamó Tomás?', correcta: 'a su madre', distractores: ['a su hermana', 'a Lena'] },
        { id: 'hg.05.q3', pregunta: '¿Cuándo hizo la tarea?', correcta: 'de 6 a 7', distractores: ['de 5 a 6', 'en la mañana'] },
        { id: 'hg.05.q4', pregunta: '¿Qué hizo Lena después del trabajo?', correcta: 'dio un paseo', distractores: ['hizo las compras', 'durmió'] }
      ] },
    { id: 'hg.06', titulo: 'Die Reise', modulo: '4', nota: 'Tomás cuenta su viaje de verano. Perfekt con sein, war y hatte.',
      lineas: [
        { p: 'L', de: 'Wo warst du im Sommer, Tomás?', es: '¿Dónde estuviste en verano, Tomás?' },
        { p: 'T', de: 'Ich war in Österreich. Ich bin mit Freunden nach Bregenz gefahren.', es: 'Estuve en Austria. Fui con amigos a Bregenz.' },
        { p: 'L', de: 'Toll! Wie war die Reise?', es: '¡Genial! ¿Qué tal el viaje?' },
        { p: 'T', de: 'Die Reise war sehr schön. Wir hatten viel Spaß.', es: 'El viaje fue muy bonito. Nos divertimos mucho.' },
        { p: 'L', de: 'Hattet ihr Glück mit dem Wetter?', es: '¿Tuvieron suerte con el clima?' },
        { p: 'T', de: 'Ja, wir hatten Glück. Dann sind wir in die Schweiz gefahren.', es: 'Sí, tuvimos suerte. Luego fuimos a Suiza.' },
        { p: 'L', de: 'Seid ihr lange dort geblieben?', es: '¿Se quedaron mucho tiempo allí?' },
        { p: 'T', de: 'Nein, nur zwei Tage. Und du? Wo warst du?', es: 'No, solo dos días. ¿Y tú? ¿Dónde estuviste?' },
        { p: 'L', de: 'Ich war in Hamburg. Im Mai war der Hafengeburtstag. Das Fest gibt es seit 1977!', es: 'Estuve en Hamburgo. En mayo fue el cumpleaños del puerto. ¡La fiesta existe desde 1977!' }
      ],
      preguntas: [
        { id: 'hg.06.q1', pregunta: '¿Con quién viajó Tomás?', correcta: 'con amigos', distractores: ['solo', 'con su familia'] },
        { id: 'hg.06.q2', pregunta: '¿Adónde fueron después de Austria?', correcta: 'a Suiza', distractores: ['a Turquía', 'a Hamburgo'] },
        { id: 'hg.06.q3', pregunta: '¿Cuánto tiempo se quedaron allí?', correcta: 'dos días', distractores: ['dos semanas', 'diez días'] },
        { id: 'hg.06.q4', pregunta: '¿Desde cuándo existe la fiesta de Hamburgo?', correcta: 'desde 1977', distractores: ['desde 1986', 'desde 1997'] }
      ] }
  ],

  /* ---------------- Hablar: te preguntan en alemán, respondes en voz alta ---------------- */
  hablar: [
    { id: 'mu.hab.vorstellen', pregunta: 'Stell dich bitte vor!', sub: 'Preséntate: nombre, origen, dónde vives, edad.', respuesta: 'Ich heiße Sebastián. Ich komme aus Peru und wohne in Lima. Ich bin 24 Jahre alt.', tip: 'Edad con <b>sein</b>: Ich <b>bin</b> 24 Jahre alt.' },
    { id: 'mu.hab.beruf', pregunta: 'Was machst du beruflich? Welche Sprachen sprichst du?', respuesta: 'Ich bin Ingenieur von Beruf. Ich spreche Spanisch, Englisch und ein bisschen Deutsch.', tip: 'Profesión sin artículo: Ich bin <b>Ingenieur</b>.' },
    { id: 'mu.hab.familie', pregunta: 'Hast du Geschwister? Erzähl von deiner Familie.', respuesta: 'Ja, ich habe eine Schwester. Meine Eltern wohnen in Lima. Mein Vater ist Rentner.', alt: ['Nein, ich habe keine Geschwister.'], tip: 'No tener → <b>keine</b> Geschwister.' },
    { id: 'mu.hab.hobbys', pregunta: 'Was sind deine Hobbys? Was kannst du gut?', respuesta: 'Meine Hobbys sind Fußball und Kochen. Ich kann sehr gut kochen, aber ich kann gar nicht singen.', tip: 'kann … <b>kochen</b> (infinitivo al final).' },
    { id: 'mu.hab.wie-oft', pregunta: 'Wie oft machst du Sport?', respuesta: 'Ich spiele oft Fußball. Am Wochenende fahre ich manchmal Rad.', tip: 'immer / oft / manchmal / nie · Am Wochenende <b>fahre</b> ich…' },
    { id: 'mu.hab.verabreden', pregunta: 'Hast du am Samstag Zeit? Gehen wir ins Kino?', respuesta: 'Tut mir leid, am Samstag habe ich keine Zeit. Aber am Sonntag kann ich. Um wie viel Uhr?', alt: ['Ja, gern! Gute Idee. Um wie viel Uhr?'], tip: 'Am Samstag (1) <b>habe</b> (2) ich…' },
    { id: 'mu.hab.essen', pregunta: 'Was isst du gern zum Frühstück? Was ist dein Lieblingsessen?', respuesta: 'Zum Frühstück esse ich Brot mit Marmelade und trinke Kaffee. Mein Lieblingsessen ist Fisch.', tip: '«¿Cuál es tu…?» → <b>Was</b> ist dein…?' },
    { id: 'mu.hab.cafe', pregunta: 'Guten Tag! Sie wünschen?', sub: 'Estás en un café: pide.', respuesta: 'Eine Tasse Kaffee und einen Kuchen, bitte.', alt: ['Ich möchte einen Tee und einen Schokoladenkuchen, bitte.'], tip: 'der Kuchen → <b>einen</b>.' },
    { id: 'mu.hab.zimmer', pregunta: 'Wie ist dein Zimmer?', respuesta: 'Mein Zimmer ist klein, aber schön. Ich habe ein Bett, einen Tisch und eine Lampe.', tip: 'haben → Akkusativ: <b>einen</b> Tisch.' },
    { id: 'mu.hab.gestern', pregunta: 'Was hast du gestern gemacht?', respuesta: 'Gestern habe ich gearbeitet. Am Abend habe ich eingekauft und eine Serie geschaut.', tip: 'habe (2.º) … participio al final.' },
    { id: 'mu.hab.wochenende', pregunta: 'Was hast du letztes Wochenende gemacht?', respuesta: 'Am Samstag habe ich lange geschlafen und Freunde getroffen. Am Sonntag bin ich ins Kino gegangen.', tip: 'gehen → <b>bin</b> gegangen.' },
    { id: 'mu.hab.sommer', pregunta: 'Wo warst du letzten Sommer? Wie war die Reise?', respuesta: 'Letzten Sommer war ich in Cusco. Ich bin mit Freunden gefahren. Die Reise war super und wir hatten viel Spaß.', tip: 'war · bin gefahren · hatten.' },
    { id: 'mu.hab.geburtstag', pregunta: 'Wann hast du Geburtstag? Wie feierst du?', respuesta: 'Ich habe im Januar Geburtstag. Ich feiere mit meiner Familie.', alt: ['Ich habe im Januar Geburtstag. Ich lade meine Freunde ein.'], tip: '<b>im</b> + mes · el cumpleaños se <b>tiene</b>.' },
    { id: 'mu.hab.abholen', pregunta: 'Ich komme morgen um 8 Uhr am Bahnhof an. Kannst du mich abholen?', respuesta: 'Ja, klar! Natürlich hole ich dich ab. Bis morgen!', alt: ['Tut mir leid, morgen um 8 kann ich leider nicht.'], tip: 'hole … <b>ab</b>.' },
    { id: 'mu.hab.weihnachten', pregunta: 'Wo hast du Weihnachten gefeiert?', respuesta: 'Ich habe Weihnachten in Lima mit meiner Familie gefeiert. Wir hatten viel Spaß.', tip: 'habe … <b>gefeiert</b>.' }
  ],

  /* IA para conversar (cubre M1–M4). */
  promptIA: 'Eres mi profesor de alemán. Terminé Momente A1.1 (Lektionen 1-12) pero no tengo soltura: sé las reglas y no me salen al hablar. Quiero practicar CONVERSACIÓN de verdad.\n\nMi nivel: presentarme, familia, profesiones, idiomas; muebles, objetos, colores, precios; hobbies, können, la hora, quedar, comida, pedir en un café; viajar y transporte, verbos separables, Perfekt con haben y sein, war/hatte, meses, cumpleaños y fiestas. Gramática: verbo en posición 2, preguntas sí/no, Nominativ y Akkusativ (der/den, ein/einen, kein/keinen), nicht/kein, modales con infinitivo al final, am/um/im/von…bis/seit.\n\nNO uses nada por encima de A1 (nada de Dativ salvo frases hechas, nada de subordinadas, nada de Präteritum salvo war/hatte).\n\nHaz esto: una pregunta a la vez, como en una conversación real (no un examen). Mezcla presente y pasado: qué hice ayer, el fin de semana, mi último viaje, qué haré el sábado. Si me equivoco, corrígeme en una línea en español (el porqué) y repite mi frase bien; luego sigue la conversación. Si respondo con una frase muy corta, pídeme una más larga. Cada tanto hazme un roleplay (café, recoger a alguien, quedar). Empieza ya.',

  pestanas: [
    { id: 'hoy', nombre: '☀️ Hoy', bloques: [{ drill: 'sesion' }] },
    { id: 'gram', nombre: '🧩 Gramática', bloques: [{ drill: 'muster' }] },
    { id: 'oir', nombre: '🎧 Escuchar', bloques: [
      { drill: 'historias', h2: 'Mini-historias', nota: 'Escucha primero sin texto (2 veces si hace falta), responde, y solo después mira el texto.' },
      { drill: 'dictado', h2: 'Dictado', nota: 'Escucha la frase y escríbela entera. Es el ejercicio que más entrena el oído y la gramática a la vez.' }
    ] },
    { id: 'hablar', nombre: '🗣️ Hablar', bloques: [
      { drill: 'producir', fuente: 'hablar', h2: 'Te preguntan en alemán', nota: 'Escucha la pregunta, respóndela en voz alta con frases completas (grábate si quieres) y luego compara con el modelo. El modelo es una opción, no la única.', decirPregunta: true, grabar: true },
      { drill: 'ia' }
    ] }
  ]
};
