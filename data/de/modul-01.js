/* Modul 1 — Momente A1.1, Lektionen 1–3.
   IDs: permanentes. Nunca los cambies ni los reutilices: son la clave del progreso.
   Origen: app del examen del Modul 1 (fuentes/modul-01/original-index.html)
   + palabras de las capturas del libro que faltaban (marcadas "capturas"). */
MODULOS['modul-01'] = {
  idioma: 'de',
  prefijo: 'm1',
  nombreCorto: '1 · Conocerse',
  titulo: 'Conocerse',
  subtitulo: 'Saludar, presentarte, de dónde eres, familia, trabajo, números y abecedario.',
  lecciones: ['Lektion 1', 'Lektion 2', 'Lektion 3'],
  pronombres: ['ich', 'du', 'er/sie', 'wir', 'ihr', 'sie/Sie'],

  vocabulario: {
    "Familie": [
      { id: "m1.voc.familie.eltern", emo: '👩‍❤️‍👨', soloPlural: true, de: "die Eltern", es: "los padres", genero: "die", ejemplo: "Das sind meine Eltern." },
      { id: "m1.voc.familie.mutter", emo: '👩', de: "die Mutter", es: "la madre", genero: "die", ejemplo: "Meine Mutter heißt Rosa." },
      { id: "m1.voc.familie.vater", emo: '👨', de: "der Vater", es: "el padre", genero: "der", ejemplo: "Mein Vater arbeitet in Lima." },
      { id: "m1.voc.familie.schwester", emo: '👧', de: "die Schwester", es: "la hermana", genero: "die", ejemplo: "Ich habe zwei Schwestern." },
      { id: "m1.voc.familie.bruder", emo: '👦', de: "der Bruder", es: "el hermano", genero: "der", ejemplo: "Ich habe keinen Bruder." },
      { id: "m1.voc.familie.geschwister", emo: '👧👦', soloPlural: true, de: "die Geschwister", es: "los hermanos (en general)", genero: "die", ejemplo: "Hast du Geschwister?" },
      { id: "m1.voc.familie.kind", emo: '🧒', de: "das Kind", es: "el hijo / el niño", genero: "das", ejemplo: "Wir haben ein Kind." },
      { id: "m1.voc.familie.kinder", emo: '🧒👧', soloPlural: true, de: "die Kinder", es: "los hijos", genero: "die", ejemplo: "Ich habe keine Kinder." },
      { id: "m1.voc.familie.sohn", emo: '👨‍👦', de: "der Sohn", es: "el hijo (varón)", genero: "der", ejemplo: "Das ist mein Sohn." },
      { id: "m1.voc.familie.tochter", emo: '👩‍👧', de: "die Tochter", es: "la hija", genero: "die", ejemplo: "Das ist meine Tochter." },
      { id: "m1.voc.familie.grosseltern", emo: '👵👴', soloPlural: true, de: "die Großeltern", es: "los abuelos", genero: "die", ejemplo: "Das sind meine Großeltern." },
      { id: "m1.voc.familie.oma", emo: '👵', de: "die Oma / die Großmutter", es: "la abuela", genero: "die", ejemplo: "Meine Oma ist 80." },
      { id: "m1.voc.familie.opa", emo: '👴', de: "der Opa / der Großvater", es: "el abuelo", genero: "der", ejemplo: "Mein Opa wohnt in Trujillo." },
      { id: "m1.voc.familie.onkel", emo: '🧔', de: "der Onkel", es: "el tío", genero: "der", ejemplo: "Mein Onkel heißt Carlos." },
      { id: "m1.voc.familie.tante", emo: '👩‍🦰', de: "die Tante", es: "la tía", genero: "die", ejemplo: "Das ist meine Tante." },
      { id: "m1.voc.familie.frau", emo: '👰', de: "die Frau", es: "la mujer / la esposa", genero: "die", ejemplo: "Das ist meine Frau." },
      { id: "m1.voc.familie.mann", emo: '🤵', de: "der Mann", es: "el hombre / el esposo", genero: "der", ejemplo: "Das ist mein Mann." },
      { id: "m1.voc.familie.familie", emo: '👨‍👩‍👧‍👦', de: "die Familie", es: "la familia", genero: "die", ejemplo: "Meine Familie wohnt in Lima." },
      // capturas
      { id: "m1.voc.familie.enkel", emo: '👴👦', de: "der Enkel", es: "el nieto", genero: "der", ejemplo: "Das ist mein Enkel." },
      { id: "m1.voc.familie.enkelin", emo: '👵👧', de: "die Enkelin", es: "la nieta", genero: "die", ejemplo: "Das ist meine Enkelin." },
      { id: "m1.voc.familie.papa", emo: '👨👩', de: "der Papa / die Mama", es: "el papá / la mamá", genero: "der", ejemplo: "Mama, wo ist Papa?" },
    ],
    "Berufe": [
      { id: "m1.voc.berufe.student", emo: '🧑‍🎓', de: "der Student / die Studentin", es: "el/la estudiante (universidad)", genero: "der", ejemplo: "Ich bin Student." },
      { id: "m1.voc.berufe.ingenieur", emo: '👷', de: "der Ingenieur / die Ingenieurin", es: "el/la ingeniero/a", genero: "der", ejemplo: "Ich arbeite als Ingenieur." },
      { id: "m1.voc.berufe.arzt", emo: '🧑‍⚕️', de: "der Arzt / die Ärztin", es: "el/la médico/a", genero: "der", ejemplo: "Sie ist Ärztin von Beruf." },
      { id: "m1.voc.berufe.kellner", emo: '🍽️', de: "der Kellner / die Kellnerin", es: "el/la camarero/a", genero: "der", ejemplo: "Er arbeitet als Kellner." },
      { id: "m1.voc.berufe.lehrer", emo: '🧑‍🏫', de: "der Lehrer / die Lehrerin", es: "el/la profesor/a", genero: "der", ejemplo: "Meine Mutter ist Lehrerin." },
      { id: "m1.voc.berufe.friseur", emo: '💇', de: "der Friseur / die Friseurin", es: "el/la peluquero/a", genero: "der", ejemplo: "Ich bin Friseurin." },
      { id: "m1.voc.berufe.schueler", emo: '🎒', de: "der Schüler / die Schülerin", es: "el/la alumno/a (colegio)", genero: "der", ejemplo: "Meine Schwester ist Schülerin." },
      { id: "m1.voc.berufe.rentner", emo: '🧓', de: "der Rentner / die Rentnerin", es: "el/la jubilado/a", genero: "der", ejemplo: "Mein Opa ist Rentner." },
      { id: "m1.voc.berufe.koch", emo: '🧑‍🍳', de: "der Koch / die Köchin", es: "el/la cocinero/a", genero: "der", ejemplo: "Er ist Koch." },
      { id: "m1.voc.berufe.verkaeufer", emo: '🛍️', de: "der Verkäufer / die Verkäuferin", es: "el/la vendedor/a", genero: "der", ejemplo: "Sie arbeitet als Verkäuferin." },
      { id: "m1.voc.berufe.taxifahrer", emo: '🚕', de: "der Taxifahrer", es: "el taxista", genero: "der", ejemplo: "Mein Onkel ist Taxifahrer." },
      { id: "m1.voc.berufe.ausbildung", emo: '🛠️', de: "die Ausbildung", es: "la formación profesional", genero: "die", ejemplo: "Ich mache eine Ausbildung." },
      { id: "m1.voc.berufe.praktikum", emo: '📋', de: "das Praktikum", es: "las prácticas", genero: "das", ejemplo: "Ich mache ein Praktikum bei Siemens." },
      { id: "m1.voc.berufe.stelle", emo: '💼', de: "die Stelle / der Job", es: "el puesto / el trabajo", genero: "die", ejemplo: "Ich habe eine Stelle als Ingenieur." },
      { id: "m1.voc.berufe.arbeiten", emo: '💻', de: "arbeiten", es: "trabajar", genero: null, ejemplo: "Ich arbeite im Moment nicht." },
      { id: "m1.voc.berufe.studieren", emo: '🏛️', de: "studieren", es: "estudiar (en la universidad)", genero: null, ejemplo: "Ich studiere Medizin." },
      { id: "m1.voc.berufe.lernen", emo: '📖', de: "lernen", es: "aprender / estudiar algo", genero: null, ejemplo: "Ich lerne Deutsch." },
      // capturas
      { id: "m1.voc.berufe.kfz-mechatroniker", emo: '🧑‍🔧', de: "der Kfz-Mechatroniker", es: "el mecánico automotriz", genero: "der", ejemplo: "Er ist Kfz-Mechatroniker von Beruf." },
      { id: "m1.voc.berufe.journalist", emo: '🎙️', de: "der Journalist / die Journalistin", es: "el/la periodista", genero: "der", ejemplo: "Sie arbeitet als Journalistin." },
      { id: "m1.voc.berufe.architekt", emo: '📐', de: "der Architekt / die Architektin", es: "el/la arquitecto/a", genero: "der", ejemplo: "Sie ist Architektin." },
      { id: "m1.voc.berufe.paketzusteller", emo: '📦', de: "der Paketzusteller", es: "el repartidor de paquetes", genero: "der", ejemplo: "Er arbeitet als Paketzusteller bei HotSped." },
      { id: "m1.voc.berufe.von-beruf", emo: '👔', de: "… von Beruf", es: "… de profesión", genero: null, ejemplo: "Ich bin Ingenieur von Beruf." },
    ],
    "Länder & Sprachen": [
      { id: "m1.voc.laender.deutschland", emo: '🇩🇪', de: "Deutschland", es: "Alemania", genero: null, ejemplo: "Ich komme aus Deutschland." },
      { id: "m1.voc.laender.oesterreich", emo: '🇦🇹', de: "Österreich", es: "Austria", genero: null, ejemplo: "Sie kommt aus Österreich." },
      { id: "m1.voc.laender.schweiz", emo: '🇨🇭', de: "die Schweiz", es: "Suiza", genero: "die", ejemplo: "Er kommt aus der Schweiz." },
      { id: "m1.voc.laender.tuerkei", emo: '🇹🇷', de: "die Türkei", es: "Turquía", genero: "die", ejemplo: "Sie kommt aus der Türkei." },
      { id: "m1.voc.laender.usa", emo: '🇺🇸', soloPlural: true, de: "die USA", es: "los EE. UU.", genero: "die", ejemplo: "Er kommt aus den USA." },
      { id: "m1.voc.laender.peru", emo: '🇵🇪', de: "Peru", es: "Perú", genero: null, ejemplo: "Ich komme aus Peru." },
      { id: "m1.voc.laender.spanien", emo: '🇪🇸', de: "Spanien", es: "España", genero: null, ejemplo: "Sie kommt aus Spanien." },
      { id: "m1.voc.laender.frankreich", emo: '🇫🇷', de: "Frankreich", es: "Francia", genero: null, ejemplo: "Er kommt aus Frankreich." },
      { id: "m1.voc.laender.italien", emo: '🇮🇹', de: "Italien", es: "Italia", genero: null, ejemplo: "Sie kommt aus Italien." },
      { id: "m1.voc.laender.brasilien", emo: '🇧🇷', de: "Brasilien", es: "Brasil", genero: null, ejemplo: "Er kommt aus Brasilien." },
      { id: "m1.voc.laender.deutsch", emo: '🥨', de: "Deutsch", es: "el alemán", genero: null, ejemplo: "Ich spreche ein bisschen Deutsch." },
      { id: "m1.voc.laender.englisch", emo: '🗽', de: "Englisch", es: "el inglés", genero: null, ejemplo: "Sprichst du Englisch?" },
      { id: "m1.voc.laender.spanisch", emo: '💃', de: "Spanisch", es: "el español", genero: null, ejemplo: "Ich spreche Spanisch." },
      { id: "m1.voc.laender.franzoesisch", emo: '🗼', de: "Französisch", es: "el francés", genero: null, ejemplo: "Ich spreche kein Französisch." },
      { id: "m1.voc.laender.russisch", emo: '🪆', de: "Russisch", es: "el ruso", genero: null, ejemplo: "Sie spricht Russisch." },
      { id: "m1.voc.laender.chinesisch", emo: '🐉', de: "Chinesisch", es: "el chino", genero: null, ejemplo: "Er spricht Chinesisch." },
      { id: "m1.voc.laender.sprache", emo: '🗣️', de: "die Sprache", es: "el idioma", genero: "die", ejemplo: "Welche Sprachen sprichst du?" },
      { id: "m1.voc.laender.ein-bisschen", emo: '🤏', de: "ein bisschen", es: "un poco", genero: null, ejemplo: "Ich spreche ein bisschen Deutsch." },
      { id: "m1.voc.laender.gar-nicht", emo: '🙅', de: "gar nicht", es: "nada en absoluto", genero: null, ejemplo: "Nein, gar nicht." },
      // capturas
      { id: "m1.voc.laender.portugal", emo: '🇵🇹', de: "Portugal", es: "Portugal", genero: null, ejemplo: "Ich komme aus Portugal." },
      { id: "m1.voc.laender.eritrea", emo: '🇪🇷', de: "Eritrea", es: "Eritrea", genero: null, ejemplo: "Ich komme aus Eritrea." },
      { id: "m1.voc.laender.italienisch", emo: '🍕', de: "Italienisch", es: "el italiano", genero: null, ejemplo: "Ich spreche ein bisschen Italienisch." },
      { id: "m1.voc.laender.polnisch", emo: '🥟', de: "Polnisch", es: "el polaco", genero: null, ejemplo: "Sie spricht Polnisch." },
      { id: "m1.voc.laender.tuerkisch", emo: '🧿', de: "Türkisch", es: "el turco", genero: null, ejemplo: "Er spricht Türkisch." },
    ],
    "Persönliches": [
      { id: "m1.voc.persoenliches.verheiratet", emo: '💍', de: "verheiratet", es: "casado/a", genero: null, ejemplo: "Ich bin nicht verheiratet." },
      { id: "m1.voc.persoenliches.geschieden", emo: '💔', de: "geschieden", es: "divorciado/a", genero: null, ejemplo: "Sie ist geschieden." },
      { id: "m1.voc.persoenliches.ledig", emo: '🙋', de: "ledig", es: "soltero/a", genero: null, ejemplo: "Ich bin ledig." },
      { id: "m1.voc.persoenliches.single", emo: '😎', de: "Single", es: "soltero/a (coloq.)", genero: null, ejemplo: "Ich bin Single." },
      { id: "m1.voc.persoenliches.zusammen-leben", emo: '👫🏠', de: "zusammen leben", es: "vivir juntos", genero: null, ejemplo: "Wir leben zusammen." },
      { id: "m1.voc.persoenliches.allein-leben", emo: '🧍🏠', de: "allein leben", es: "vivir solo", genero: null, ejemplo: "Ich lebe allein." },
      { id: "m1.voc.persoenliches.jahre-alt", emo: '🎂', lit: '«<b>Soy</b> 24 años viejo» · EN: I\'m 24 years old (edad = <b>sein</b>, no haben)', de: "… Jahre alt", es: "… años de edad", genero: null, ejemplo: "Ich bin 24 Jahre alt." },
      { id: "m1.voc.persoenliches.name", emo: '📛', de: "der Name", es: "el nombre", genero: "der", ejemplo: "Mein Name ist Sebastián." },
      { id: "m1.voc.persoenliches.wohnort", emo: '🏘️', de: "der Wohnort", es: "el lugar de residencia", genero: "der", ejemplo: "Mein Wohnort ist Lima." },
      { id: "m1.voc.persoenliches.wohnen", emo: '🏠', de: "wohnen", es: "vivir / residir", genero: null, ejemplo: "Ich wohne in Lima." },
      { id: "m1.voc.persoenliches.leben", emo: '🌱', de: "leben", es: "vivir", genero: null, ejemplo: "Ich lebe in Peru." },
      { id: "m1.voc.persoenliches.heissen", emo: '👋', lit: '«llamar» sin «se»: Ich heiße Ana (no <s>heiße mich</s>)', de: "heißen", es: "llamarse", genero: null, ejemplo: "Ich heiße Sebastián." },
      { id: "m1.voc.persoenliches.kommen", emo: '🧳', de: "kommen", es: "venir", genero: null, ejemplo: "Ich komme aus Peru." },
      { id: "m1.voc.persoenliches.sprechen", emo: '💬', de: "sprechen", es: "hablar", genero: null, ejemplo: "Ich spreche Spanisch." },
      { id: "m1.voc.persoenliches.haben", emo: '🤲', de: "haben", es: "tener", genero: null, ejemplo: "Ich habe zwei Schwestern." },
      { id: "m1.voc.persoenliches.sein", emo: '🪞', lit: 'ser <b>y</b> estar = un solo verbo · EN: to be', de: "sein", es: "ser / estar", genero: null, ejemplo: "Ich bin Student." },
      // capturas (formulario y entrevista)
      { id: "m1.voc.persoenliches.vorname", emo: '🏷️', de: "der Vorname", es: "el nombre (de pila)", genero: "der", ejemplo: "Mein Vorname ist Sebastián." },
      { id: "m1.voc.persoenliches.familienname", emo: '👪', de: "der Familienname", es: "el apellido", genero: "der", ejemplo: "Herr Kaminer: Kaminer ist der Familienname." },
      { id: "m1.voc.persoenliches.herkunft", emo: '🌍', de: "die Herkunft", es: "el origen / la procedencia", genero: "die", ejemplo: "Herkunft: Österreich." },
      { id: "m1.voc.persoenliches.familienstand", emo: '💞', de: "der Familienstand", es: "el estado civil", genero: "der", ejemplo: "Familienstand: ledig." },
      { id: "m1.voc.persoenliches.alter", emo: '🕯️', de: "das Alter", es: "la edad", genero: "das", ejemplo: "Alter: 21 Jahre." },
      { id: "m1.voc.persoenliches.studium", emo: '🎓', de: "das Studium", es: "los estudios universitarios", genero: "das", ejemplo: "Studium: Medizin." },
      { id: "m1.voc.persoenliches.partner", emo: '👫', de: "der Partner / die Partnerin", es: "la pareja", genero: "der", ejemplo: "Das ist Arno, mein Partner." },
      { id: "m1.voc.persoenliches.ich-glaube", emo: '💭', lit: '«Creo, …» (sin «que») · EN: I think …', de: "Ich glaube, …", es: "Creo que…", genero: null, ejemplo: "Ich glaube, Dorothea ist Jans Mutter." },
    ],
    "Begrüßungen": [
      { id: "m1.voc.begruessung.hallo", emo: '👋', de: "Hallo!", es: "¡Hola! (informal)", genero: null, ejemplo: "Hallo! Wie heißt du?" },
      { id: "m1.voc.begruessung.guten-morgen", emo: '🌅', lit: '«¡Buena mañana!» · EN: Good morning', de: "Guten Morgen!", es: "¡Buenos días! (mañana)", genero: null, ejemplo: "Guten Morgen, Frau Müller!" },
      { id: "m1.voc.begruessung.guten-tag", emo: '🌞', lit: '«¡Buen día!» (sirve todo el día)', de: "Guten Tag!", es: "¡Buenos días/tardes! (formal)", genero: null, ejemplo: "Guten Tag! Wie heißen Sie?" },
      { id: "m1.voc.begruessung.guten-abend", emo: '🌆', lit: '«¡Buena tarde-noche!» · EN: Good evening', de: "Guten Abend!", es: "¡Buenas noches! (al llegar)", genero: null, ejemplo: "Guten Abend!" },
      { id: "m1.voc.begruessung.tschues", emo: '✌️', de: "Tschüs!", es: "¡Chau! (informal)", genero: null, ejemplo: "Tschüs! Bis bald!" },
      { id: "m1.voc.begruessung.auf-wiedersehen", emo: '🤝', lit: '«¡Hasta volver a <b>vernos</b>!»', de: "Auf Wiedersehen!", es: "¡Hasta luego! (formal)", genero: null, ejemplo: "Auf Wiedersehen, Herr Schmidt!" },
      { id: "m1.voc.begruessung.bis-bald", emo: '🔜', de: "Bis bald!", es: "¡Hasta pronto!", genero: null, ejemplo: "Tschüs, bis bald!" },
      { id: "m1.voc.begruessung.wie-gehts", emo: '🙂', lit: '«¿<b>Cómo</b> va?»', de: "Wie geht’s?", es: "¿Qué tal?", genero: null, ejemplo: "Wie geht’s dir?" },
      { id: "m1.voc.begruessung.sehr-gut", emo: '😄', de: "Sehr gut. / Super!", es: "Muy bien.", genero: null, ejemplo: "Sehr gut, danke!" },
      { id: "m1.voc.begruessung.es-geht", emo: '😐', lit: '«<b>Ello</b> va.» (ni bien ni mal)', de: "Es geht.", es: "Más o menos.", genero: null, ejemplo: "Es geht. Und dir?" },
      { id: "m1.voc.begruessung.nicht-so-gut", emo: '🙁', de: "Nicht so gut.", es: "No muy bien.", genero: null, ejemplo: "Nicht so gut, leider." },
      { id: "m1.voc.begruessung.danke", emo: '🙏', de: "Danke.", es: "Gracias.", genero: null, ejemplo: "Danke! Und dir?" },
      { id: "m1.voc.begruessung.entschuldigung", emo: '🙇', de: "Entschuldigung.", es: "Perdón.", genero: null, ejemplo: "Entschuldigung, wie bitte?" },
      { id: "m1.voc.begruessung.wie-bitte", emo: '👂', lit: '«¿<b>Cómo</b>, por favor?» · EN: Pardon?', de: "Wie bitte?", es: "¿Cómo dice?", genero: null, ejemplo: "Wie bitte? Noch einmal, bitte." },
    ],
  },

  verbos: {
    "kommen": { id: "m1.verb.kommen", formas: ["komme","kommst","kommt","kommen","kommt","kommen"], grupo: "regulares" },
    "lernen": { id: "m1.verb.lernen", formas: ["lerne","lernst","lernt","lernen","lernt","lernen"], grupo: "regulares" },
    "wohnen": { id: "m1.verb.wohnen", formas: ["wohne","wohnst","wohnt","wohnen","wohnt","wohnen"], grupo: "regulares" },
    "leben": { id: "m1.verb.leben", formas: ["lebe","lebst","lebt","leben","lebt","leben"], grupo: "regulares" },
    "heißen": { id: "m1.verb.heissen", formas: ["heiße","heißt","heißt","heißen","heißt","heißen"], grupo: "dificiles", tip: "Raíz en -ß → du solo añade -t: du heißt.", trampas: [1] },
    "arbeiten": { id: "m1.verb.arbeiten", formas: ["arbeite","arbeitest","arbeitet","arbeiten","arbeitet","arbeiten"], grupo: "dificiles", tip: "Raíz en -t → lleva una -e- extra en du, er/sie, ihr.", trampas: [1,2,4] },
    "sprechen": { id: "m1.verb.sprechen", formas: ["spreche","sprichst","spricht","sprechen","sprecht","sprechen"], grupo: "dificiles", tip: "Cambio de vocal e→i solo en du y er/sie.", trampas: [1,2] },
    "studieren": { id: "m1.verb.studieren", formas: ["studiere","studierst","studiert","studieren","studiert","studieren"], grupo: "regulares" },
    "machen": { id: "m1.verb.machen", formas: ["mache","machst","macht","machen","macht","machen"], grupo: "regulares" },
    "sein": { id: "m1.verb.sein", formas: ["bin","bist","ist","sind","seid","sind"], grupo: "sein-haben" },
    "haben": { id: "m1.verb.haben", formas: ["habe","hast","hat","haben","habt","haben"], grupo: "sein-haben" },
  },

  frases: [
    { id: "m1.frase.wie-heisst-du", lit: '«¿Cómo <b>llamas tú</b>?» (heißen no lleva «te»)', es: "¿Cómo te llamas? (informal)", de: "Wie heißt du?", foco: "preguntas" },
    { id: "m1.frase.wie-heissen-sie", lit: '«¿Cómo <b>llama usted</b>?» (heißen no lleva «se»)', es: "¿Cómo se llama usted?", de: "Wie heißen Sie?", foco: "preguntas" },
    { id: "m1.frase.woher-kommst-du", lit: '«¿De dónde <b>vienes</b>?» (¿de dónde eres? → <b>Woher kommst</b> du?)', es: "¿De dónde vienes?", de: "Woher kommst du?", foco: "preguntas" },
    { id: "m1.frase.woher-kommen-sie", es: "¿De dónde viene usted?", de: "Woher kommen Sie?", foco: "preguntas" },
    { id: "m1.frase.wo-wohnst-du", lit: '«¿Dónde vives <b>tú</b>?» (el pronombre nunca se omite)', es: "¿Dónde vives?", de: "Wo wohnst du?", foco: "preguntas" },
    { id: "m1.frase.wie-alt-bist-du", lit: '«¿<b>Cómo</b> de viejo <b>eres</b>?» (edad = <b>sein</b>, no haben)', es: "¿Cuántos años tienes?", de: "Wie alt bist du?", foco: "preguntas" },
    { id: "m1.frase.was-machst-du-beruflich", lit: '«¿<b>Qué</b> haces profesionalmente?»', es: "¿A qué te dedicas?", de: "Was machst du beruflich?", foco: "preguntas" },
    { id: "m1.frase.welche-sprachen-sprichst-du", lit: '«¿<b>Cuáles</b> idiomas hablas?» (qué + sustantivo → <b>Welche</b>)', es: "¿Qué idiomas hablas?", de: "Welche Sprachen sprichst du?", foco: "preguntas" },
    { id: "m1.frase.hast-du-geschwister", lit: '«¿<b>Tienes tú</b> hermanos?» (sí/no: verbo 1.º + pronombre) · EN: Have you got siblings?', es: "¿Tienes hermanos?", de: "Hast du Geschwister?", foco: "preguntas" },
    { id: "m1.frase.haben-sie-kinder", es: "¿Tiene usted hijos?", de: "Haben Sie Kinder?", foco: "preguntas" },
    { id: "m1.frase.ist-das-deine-schwester", lit: '«¿Es <b>eso</b> tu hermana?» (<b>das</b> siempre, aunque sea ella)', es: "¿Es esa tu hermana?", de: "Ist das deine Schwester?", foco: "preguntas" },
    { id: "m1.frase.sprechen-sie-englisch", es: "¿Habla usted inglés?", de: "Sprechen Sie Englisch?", foco: "preguntas" },
    { id: "m1.frase.sind-sie-verheiratet", es: "¿Está usted casado?", de: "Sind Sie verheiratet?", foco: "preguntas" },
    { id: "m1.frase.wer-bist-du", es: "¿Quién eres tú?", de: "Wer bist du?", foco: "preguntas" },
    { id: "m1.frase.wo-arbeiten-sie", es: "¿Dónde trabaja usted?", de: "Wo arbeiten Sie?", foco: "preguntas" },
    { id: "m1.frase.ist-das-dein-vater", lit: '«¿Es <b>eso</b> tu padre?» (<b>das</b> siempre, aunque sea él)', es: "¿Es ese tu padre?", de: "Ist das dein Vater?", foco: "preguntas" },
    { id: "m1.frase.wie-geht-es-dir", lit: '«¿<b>Cómo</b> te va?»', es: "¿Qué tal estás?", de: "Wie geht es dir?", foco: "preguntas" },
    { id: "m1.frase.lebst-du-allein", lit: '«¿<b>Vives tú</b> solo?» (verbo 1.º + pronombre)', es: "¿Vives sola?", de: "Lebst du allein?", foco: "preguntas" },
    { id: "m1.frase.sprichst-du-spanisch", lit: '«¿<b>Hablas tú</b> español?» (verbo 1.º + pronombre)', es: "¿Hablas español?", de: "Sprichst du Spanisch?", foco: "preguntas" },
    { id: "m1.frase.wo-wohnt-sie", es: "¿Dónde vive ella?", de: "Wo wohnt sie?", foco: "preguntas" },
  ],

  jaNeinDoch: [
    { id: "m1.doch.ist-das-nicht-deine-schwester", pregunta: "Ist das nicht deine Schwester?", sub: "Sí, sí es tu hermana.", correcta: "Doch" },
    { id: "m1.doch.ist-das-deine-schwester", pregunta: "Ist das deine Schwester?", sub: "Sí, es tu hermana.", correcta: "Ja" },
    { id: "m1.doch.sprichst-du-nicht-deutsch", pregunta: "Sprichst du nicht Deutsch?", sub: "Sí, sí hablas alemán.", correcta: "Doch" },
    { id: "m1.doch.hast-du-keine-kinder", pregunta: "Hast du keine Kinder?", sub: "Sí, sí tienes hijos.", correcta: "Doch" },
    { id: "m1.doch.kommst-du-aus-peru", pregunta: "Kommst du aus Peru?", sub: "No, no vienes de Perú.", correcta: "Nein" },
    { id: "m1.doch.bist-du-nicht-verheiratet", pregunta: "Bist du nicht verheiratet?", sub: "No, efectivamente no estás casado.", correcta: "Nein" },
    { id: "m1.doch.wohnst-du-in-lima", pregunta: "Wohnst du in Lima?", sub: "Sí, vives en Lima.", correcta: "Ja" },
    { id: "m1.doch.arbeitest-du-nicht", pregunta: "Arbeitest du nicht?", sub: "Sí, sí trabajas.", correcta: "Doch" },
    { id: "m1.doch.ist-das-nicht-dein-vater", pregunta: "Ist das nicht dein Vater?", sub: "No, efectivamente no es tu padre.", correcta: "Nein" },
    { id: "m1.doch.hast-du-geschwister", pregunta: "Hast du Geschwister?", sub: "Sí, tienes hermanos.", correcta: "Ja" },
  ],

  duSie: [
    { id: "m1.dusie.hallo-wie-gehts-dir", pregunta: "Llegas a clase y saludas a tu compañero de 20 años.", correcta: "Hallo! Wie geht’s dir?", distractores: ["Guten Tag! Wie geht es Ihnen?"] },
    { id: "m1.dusie.guten-tag-wie-heissen-sie", pregunta: "Te presentas al profesor nuevo del instituto.", correcta: "Guten Tag! Wie heißen Sie?", distractores: ["Hallo! Wie heißt du?"] },
    { id: "m1.dusie.woher-kommen-sie", pregunta: "Preguntas a una señora mayor en la calle de dónde es.", correcta: "Woher kommen Sie?", distractores: ["Woher kommst du?"] },
    { id: "m1.dusie.was-machst-du-beruflich", pregunta: "Preguntas a un amigo en qué trabaja.", correcta: "Was machst du beruflich?", distractores: ["Was machen Sie beruflich?"] },
    { id: "m1.dusie.haben-sie-kinder", pregunta: "Preguntas a tu jefe si tiene hijos.", correcta: "Haben Sie Kinder?", distractores: ["Hast du Kinder?"] },
    { id: "m1.dusie.tschues-bis-bald", pregunta: "Te despides de un compañero de clase.", correcta: "Tschüs! Bis bald!", distractores: ["Auf Wiedersehen!"] },
    { id: "m1.dusie.auf-wiedersehen", pregunta: "Te despides del director del colegio.", correcta: "Auf Wiedersehen!", distractores: ["Tschüs!"] },
    { id: "m1.dusie.wie-heisst-du", pregunta: "Preguntas a una niña pequeña cómo se llama.", correcta: "Wie heißt du?", distractores: ["Wie heißen Sie?"] },
    { id: "m1.dusie.wo-wohnen-sie", pregunta: "Preguntas a un cliente dónde vive.", correcta: "Wo wohnen Sie?", distractores: ["Wo wohnst du?"] },
    { id: "m1.dusie.sprichst-du-englisch", pregunta: "Preguntas a tu hermana si habla inglés.", correcta: "Sprichst du Englisch?", distractores: ["Sprechen Sie Englisch?"] },
  ],

  /* ---------- Speaking ---------- */
  speaking: {
    fichaTitulo: 'Tu ficha personal — memoriza esto',
    fichaNota: 'Son tus respuestas reales. Si las tienes automáticas, el speaking está resuelto. Ajusta lo que no cuadre.',
    ficha: [
      'Ich heiße <b>Sebastián</b>. / Mein Name ist <b>Sebastián …</b> <i>(+ tu apellido)</i>.',
      'Ich komme <b>aus Peru</b>.',
      'Ich wohne <b>in Lima</b>. / Ich lebe <b>in Lima</b>.',
      'Ich bin <b>24 Jahre alt</b>.',
      'Ich bin <b>Student</b>. / Ich <b>studiere Biomedizintechnik</b>.',
      'Ich bin <b>ledig</b>. Ich habe <b>keine Kinder</b>.',
      'Ich habe <b>zwei Schwestern</b>. Ich habe <b>keinen Bruder</b>.',
      'Ich wohne <b>mit meinen Eltern</b>.',
      'Ich spreche <b>Spanisch</b> und <b>Englisch</b>. Ich spreche <b>ein bisschen Deutsch</b>.',
      'Es geht mir <b>gut</b>, danke.'
    ],
    aviso: '<b>Ojo con "Student":</b> es profesión, así que va <b>sin artículo</b> → <i>Ich bin Student.</i> (nunca <s>Ich bin ein Student</s>). Y <b>studieren</b> = estudiar en la universidad; <b>lernen</b> = estudiar/aprender algo (<i>Ich lerne Deutsch</i>).',
    dialogoNota: 'Practícalo en voz alta en los dos roles. Primero informal (es lo más probable entre compañeros).',
    dialogos: [
      { titulo: 'Parte 1 — presentarse', lineas: [
        { rol: 'A', linea: 'Hallo! Wie heißt du?' },
        { rol: 'B', linea: 'Hallo! Ich heiße Sebastián. Und du?' },
        { rol: 'A', linea: 'Ich heiße … . Wie geht\'s dir?' },
        { rol: 'B', linea: 'Gut, danke. Und dir?' },
        { rol: 'A', linea: 'Auch gut. Woher kommst du?' },
        { rol: 'B', linea: 'Ich komme aus Peru. Und du? Woher kommst du?' },
        { rol: 'A', linea: 'Ich komme aus … . Wo wohnst du?' },
        { rol: 'B', linea: 'Ich wohne in Lima.' } ] },
      { titulo: 'Parte 2 — trabajo y datos', lineas: [
        { rol: 'A', linea: 'Was machst du beruflich?' },
        { rol: 'B', linea: 'Ich bin Student. Ich studiere Biomedizintechnik. Und du?' },
        { rol: 'A', linea: 'Ich arbeite als … bei … .' },
        { rol: 'B', linea: 'Wie alt bist du?' },
        { rol: 'A', linea: 'Ich bin … Jahre alt. Bist du verheiratet?' },
        { rol: 'B', linea: 'Nein, ich bin ledig. Ich habe keine Kinder.' } ] },
      { titulo: 'Parte 3 — familia e idiomas', lineas: [
        { rol: 'A', linea: 'Hast du Geschwister?' },
        { rol: 'B', linea: 'Ja, ich habe zwei Schwestern.' },
        { rol: 'A', linea: 'Ist das deine Schwester? <i>(foto)</i>' },
        { rol: 'B', linea: 'Ja, das ist meine Schwester. / Nein, das ist meine Mutter.' },
        { rol: 'A', linea: 'Welche Sprachen sprichst du?' },
        { rol: 'B', linea: 'Ich spreche Spanisch und Englisch. Und ein bisschen Deutsch. Sprichst du Englisch?' },
        { rol: 'A', linea: 'Ja, ein bisschen. / Nein, gar nicht.' },
        { rol: 'B', linea: 'Tschüs! Bis bald!' } ] }
    ],
    rescateNota: 'Si te quedas en blanco, estas te salvan y además <b>suman puntos</b>: demuestran que manejas el aula.',
    rescate: [
      { de: 'Wie bitte?', lit: '«¿<b>Cómo</b>, por favor?» · EN: Pardon?', es: '¿Cómo dice?' },
      { de: 'Noch einmal, bitte.', lit: '«<b>Todavía una vez</b>, por favor.» · EN: once more', es: 'Otra vez, por favor.' },
      { de: 'Entschuldigung.', es: 'Perdón / disculpe.' },
      { de: 'Langsam, bitte.', es: 'Más despacio.' },
      { de: 'Wie schreibt man das?', lit: '«¿Cómo escribe <b>uno</b> eso?» (man = uno)', es: '¿Cómo se escribe?' },
      { de: 'Das weiß ich nicht.', lit: '«<b>Eso sé yo</b> no.» (verbo 2.º)', es: 'No lo sé.' },
      { de: 'Danke. / Bitte.', lit: '<b>Bitte</b> = por favor <b>y</b> de nada', es: 'Gracias. / De nada.' }
    ],
    promptIA: 'Eres mi profesor de alemán. Estoy en nivel A1.1 (Momente A1.1, Lektionen 1-3). Mañana tengo un examen oral en pareja.\n\nTemas permitidos SOLO: saludos y despedidas, preguntar cómo está alguien, presentarse, origen y lugar de residencia, profesión/estudios, edad, estado civil, familia, idiomas que hablo. Gramática: conjugación en presente (kommen, lernen, wohnen, leben, heißen, arbeiten, sprechen, sein, haben, studieren), W-Fragen, preguntas de sí/no, ja/nein/doch, posesivos mein/dein, negación con nicht, preposiciones aus/in/als/bei, terminación -in, números 1-100.\n\nNO uses nada fuera de ese nivel: nada de Perfekt, nada de acusativo, nada de modales.\n\nHaz esto: sé mi compañero de examen. Hazme una pregunta a la vez y espera mi respuesta. Corrige cada error mío inmediatamente, explícame el porqué en español en una línea, y sigue. Alterna entre preguntas informales (du) y formales (Sie) y avísame cuando cambies. Empieza ya con la primera pregunta.\n\nMis datos: me llamo Sebastián, soy de Perú, vivo en Lima, tengo 24 años, soy estudiante de ingeniería biomédica, soltero, sin hijos, tengo dos hermanas, hablo español e inglés y un poco de alemán.'
  },

  /* ---------- Chuleta ---------- */
  /* Escenas de la chuleta visual (visual.js), con frases de la unidad. lineas: [1 = tú / 0 = la otra persona, alemán, español]. */
  escenas: [
    { emo: "👋", lugar: "Conocerse", decor: "🏫 🌳 ☀️ 🌳", otro: "👩", voz: 'f', lineas: [
      [0, "Hallo! Wie heißt du?", "¡Hola! ¿Cómo te llamas?"],
      [1, "Hallo! Ich heiße Sebastián. Und du?", "¡Hola! Me llamo Sebastián. ¿Y tú?"],
      [0, "Ich heiße Lena. Wie geht’s dir?", "Me llamo Lena. ¿Qué tal?"],
      [1, "Gut, danke. Und dir?", "Bien, gracias. ¿Y tú?"],
      [0, "Auch gut. Woher kommst du?", "También bien. ¿De dónde eres?"],
      [1, "Ich komme aus Peru. Ich wohne in Lima.", "Soy de Perú. Vivo en Lima."],
      [0, "Tschüs! Bis bald!", "¡Chau! ¡Hasta pronto!"]
    ] },
    { emo: "🤝", lugar: "De usted", decor: "🏢 🚪 🪴 💼", otro: "👩‍💼", voz: 'f', lineas: [
      [0, "Guten Tag! Wie heißen Sie?", "¡Buenos días! ¿Cómo se llama usted?"],
      [1, "Guten Tag! Mein Name ist Sebastián.", "¡Buenos días! Mi nombre es Sebastián."],
      [0, "Woher kommen Sie?", "¿De dónde es usted?"],
      [1, "Ich komme aus Peru. Und Sie?", "Soy de Perú. ¿Y usted?"],
      [0, "Wie bitte? Noch einmal, bitte.", "¿Cómo dice? Otra vez, por favor."],
      [1, "Ich komme aus Peru.", "Soy de Perú."],
      [0, "Auf Wiedersehen!", "¡Hasta luego!"]
    ] },
    { emo: "📸", lugar: "La foto de familia", decor: "👵 👴 👩 👨 👧", otro: "👩", voz: 'f', lineas: [
      [0, "Hast du Geschwister?", "¿Tienes hermanos?"],
      [1, "Ja, ich habe zwei Schwestern.", "Sí, tengo dos hermanas."],
      [0, "Ist das deine Schwester?", "¿Es esa tu hermana?"],
      [1, "Nein, das ist meine Mutter.", "No, esa es mi madre."],
      [0, "Bist du verheiratet?", "¿Estás casado?"],
      [1, "Nein, ich bin ledig. Ich habe keine Kinder.", "No, soy soltero. No tengo hijos."]
    ] },
    { emo: "💼", lugar: "Trabajo e idiomas", decor: "💻 📚 ☕ 🗣️", otro: "👩", voz: 'f', lineas: [
      [0, "Was machst du beruflich?", "¿A qué te dedicas?"],
      [1, "Ich bin Student. Und du?", "Soy estudiante. ¿Y tú?"],
      [0, "Ich arbeite als Journalistin.", "Trabajo de periodista."],
      [1, "Welche Sprachen sprichst du?", "¿Qué idiomas hablas?"],
      [0, "Ich spreche Deutsch und Englisch. Und du?", "Hablo alemán e inglés. ¿Y tú?"],
      [1, "Ich spreche Spanisch, Englisch und ein bisschen Deutsch.", "Hablo español, inglés y un poco de alemán."]
    ] }
  ],

  chuleta: [
    { titulo: 'Conjugación — la tabla completa', html:
      '<table><tr><th></th><th>kommen</th><th>arbeiten</th><th>heißen</th><th>sprechen</th></tr>' +
      '<tr><td class="pr">ich</td><td>komme</td><td>arbeite</td><td>heiße</td><td>spreche</td></tr>' +
      '<tr><td class="pr">du</td><td>kommst</td><td><b class="hl">arbeitest</b></td><td><b class="hl">heißt</b></td><td><b class="hl">sprichst</b></td></tr>' +
      '<tr><td class="pr">er/sie</td><td>kommt</td><td><b class="hl">arbeitet</b></td><td>heißt</td><td><b class="hl">spricht</b></td></tr>' +
      '<tr><td class="pr">wir</td><td>kommen</td><td>arbeiten</td><td>heißen</td><td>sprechen</td></tr>' +
      '<tr><td class="pr">ihr</td><td>kommt</td><td><b class="hl">arbeitet</b></td><td>heißt</td><td>sprecht</td></tr>' +
      '<tr><td class="pr">sie/Sie</td><td>kommen</td><td>arbeiten</td><td>heißen</td><td>sprechen</td></tr></table>' +
      '<table><tr><th></th><th>sein</th><th>haben</th></tr>' +
      '<tr><td class="pr">ich</td><td>bin</td><td>habe</td></tr><tr><td class="pr">du</td><td>bist</td><td>hast</td></tr>' +
      '<tr><td class="pr">er/sie</td><td>ist</td><td>hat</td></tr><tr><td class="pr">wir</td><td>sind</td><td>haben</td></tr>' +
      '<tr><td class="pr">ihr</td><td>seid</td><td>habt</td></tr><tr><td class="pr">sie/Sie</td><td>sind</td><td>haben</td></tr></table>' },
    { titulo: 'Preposiciones', html:
      '<table><tr><th>uso</th><th>ejemplo</th></tr>' +
      '<tr><td class="pr">Woher? (origen)</td><td><b>aus</b> Peru, <b>aus</b> Deutschland, <b>aus</b> Österreich</td></tr>' +
      '<tr><td class="pr">países con artículo</td><td><b class="hl">aus der</b> Türkei, <b class="hl">aus der</b> Schweiz, <b class="hl">aus den</b> USA</td></tr>' +
      '<tr><td class="pr">Wo? (dónde vives)</td><td><b>in</b> Lima, <b>in</b> München</td></tr>' +
      '<tr><td class="pr">trabajar DE algo</td><td>Ich arbeite <b>als</b> Ingenieur.</td></tr>' +
      '<tr><td class="pr">trabajar EN (empresa)</td><td>Ich arbeite <b>bei</b> Siemens.</td></tr></table>' +
      '<p class="note" style="margin:6px 0 0">Casi todos los países van sin artículo. Las excepciones son <b>die Türkei</b>, <b>die Schweiz</b>, <b>die USA</b> (plural).</p>' },
    { titulo: 'Posesivos · Genitivo · -in · nicht', html:
      '<table><tr><th></th><th>masculino</th><th>femenino</th><th>plural</th></tr>' +
      '<tr><td class="pr">ich</td><td><b>mein</b> Onkel</td><td><b>meine</b> Schwester</td><td><b>meine</b> Eltern</td></tr>' +
      '<tr><td class="pr">du</td><td><b>dein</b> Vater</td><td><b>deine</b> Schwester</td><td><b>deine</b> Kinder</td></tr></table>' +
      '<p class="note" style="margin:4px 0 10px">Femenino y plural llevan <b>-e</b>. Masculino va pelado.</p>' +
      '<h3 style="margin-top:0">Genitivo con nombres</h3>' +
      '<p class="note" style="margin:0 0 10px">Se añade <b>-s</b> al nombre, sin apóstrofo: <i>Wer ist <b>Jans</b> Mutter? — Ich glaube, Dorothea ist <b>Jans</b> Mutter.</i></p>' +
      '<h3>Profesiones en femenino: + in</h3>' +
      '<p class="note" style="margin:0 0 10px">Student → Student<b>in</b> · Kellner → Kellner<b>in</b> · Ingenieur → Ingenieur<b>in</b> · Arzt → <b class="hl">Ärztin</b> (con Umlaut) · Koch → <b class="hl">Köchin</b> (con Umlaut)</p>' +
      '<h3>Negación con nicht</h3>' +
      '<p class="note" style="margin:0">Va <b>antes</b> de lo que niega: <i>Wir sind <b>nicht</b> verheiratet.</i> · <i>Ich arbeite im Moment <b>nicht</b>.</i><br>Pero con sustantivos se usa <b>kein-</b>: <i>Ich habe <b>keine</b> Kinder.</i> · <i>Ich habe <b>keinen</b> Bruder.</i></p>' }
  ],

  /* ---------- Pestañas: qué drills y bloques ve el usuario, en orden ---------- */
  pestanas: [
    { id: 'ver', g: 'ver', nombre: 'Chuleta', bloques: [{ drill: 'visual', patrones: ['konj', 'v2', 'v1', 'kein'] }] },
    { id: 'juego', g: 'art', nombre: 'Juego', bloques: [{ drill: 'mundos', h2: '¿En qué mundo vive?' }] },
    { id: 'voc', g: 'pal', nombre: 'Tarjetas', bloques: [{ drill: 'flashcards' }] },
    { id: 'conj', g: 'gram', nombre: 'Conjugar', bloques: [
      { drill: 'conjugacion', h2: 'Drill de conjugación', nota: 'Escribe la forma correcta y pulsa Enter.',
        grupos: [['Regulares', 'regulares'], ['Difíciles', 'dificiles'], ['sein / haben', 'sein-haben']] },
      { html: '<div class="card"><h3 style="margin-top:0">Las 3 trampas que te van a caer</h3><ul>' +
        '<li><b>arbeiten</b> → <b class="hl">du arbeit<u>e</u>st</b>, <b class="hl">er arbeit<u>e</u>t</b>, <b class="hl">ihr arbeit<u>e</u>t</b>. Lleva una <b>-e-</b> extra porque la raíz acaba en <i>-t</i>.</li>' +
        '<li><b>heißen</b> → <b class="hl">du heißt</b> (no <s>heißst</s>). La raíz ya acaba en <i>-ß</i>, así que solo añade <b>-t</b>.</li>' +
        '<li><b>sprechen</b> cambia la vocal, pero <b>solo en du y er/sie</b>: <b class="hl">du sprichst</b>, <b class="hl">er spricht</b> — pero <b>wir sprechen, ihr sprecht</b>.</li>' +
        '</ul></div>' }
    ] },
    { id: 'frag', g: 'gram', nombre: 'Preguntar', bloques: [
      { drill: 'constructor_frases', h2: 'Construye la pregunta', nota: 'Toca las palabras en el orden correcto.' },
      { html: '<div class="card"><h3 style="margin-top:0">La regla de oro: el verbo manda</h3><table>' +
        '<tr><th>Tipo</th><th>1</th><th>2 = VERBO</th><th>resto</th></tr>' +
        '<tr><td class="pr">W-Frage</td><td>Woher</td><td><b class="hl">kommst</b></td><td>du?</td></tr>' +
        '<tr><td class="pr">W-Frage</td><td>Was</td><td><b class="hl">machst</b></td><td>du beruflich?</td></tr>' +
        '<tr><td class="pr">Ja/Nein</td><td><b class="hl">Hast</b></td><td>du</td><td>Geschwister?</td></tr>' +
        '<tr><td class="pr">Aussage</td><td>Ich</td><td><b class="hl">komme</b></td><td>aus Peru.</td></tr></table>' +
        '<p class="note" style="margin:8px 0 0">En W-Frage y afirmación el verbo va <b>segundo</b>. En pregunta de sí/no va <b>primero</b>. Siempre.</p></div>' },
      { html: '<div class="card"><h3 style="margin-top:0">Ojo: el español engaña</h3><ul>' +
        '<li>¿<b>Cuántos</b> años tienes? → <b class="hl">Wie alt bist</b> du? (se piensa: ¿cómo de viejo <b>eres</b>?)</li>' +
        '<li>¿<b>Qué</b> tal? → <b class="hl">Wie</b> geht’s? (¿cómo va?)</li>' +
        '<li>¿De dónde <b>eres</b>? → <b class="hl">Woher kommst</b> du? (¿de dónde vienes?)</li>' +
        '<li>¿<b>Qué</b> idiomas hablas? → <b class="hl">Welche</b> Sprachen…? (Welche solo con sustantivo detrás)</li>' +
        '<li>¿<b>Cuál</b> es tu nombre? → <b class="hl">Wie</b> heißt du? Nunca <s>Welche ist</s>.</li>' +
        '</ul></div>' },
      { drill: 'opciones', fuente: 'jaNeinDoch', h3: 'ja · nein · doch',
        nota: '<b>doch</b> = "que sí", solo para contradecir una pregunta <b>negativa</b>.',
        fijas: ['Ja', 'Nein', 'Doch'], prefijoSub: 'Quieres decir: ', estilo: 'font-size:19px', espera: 2200, decirPregunta: true,
        tip: 'Pregunta negativa + quieres decir que SÍ → siempre <b>doch</b>.' }
    ] },
    { id: 'dusie', g: 'hab', nombre: 'du / Sie', bloques: [
      { drill: 'opciones', fuente: 'duSie', h2: '¿Formal o informal?', nota: 'Lee la situación y elige la pregunta correcta.',
        estilo: 'font-size:17px;font-weight:500;line-height:1.45', puntuar: true, espera: 1700, decirRespuesta: true,
        malTexto: '✗ Fíjate en quién es tu interlocutor',
        tip: 'Desconocidos, mayores, jefe, cliente, profesor → <b>Sie</b>. Amigos, compañeros, familia, niños → <b>du</b>.' },
      { html: '<div class="card"><h3 style="margin-top:0">Pares que tienes que tener automáticos</h3><table>' +
        '<tr><th>informal (du)</th><th>formal (Sie)</th></tr>' +
        '<tr><td>Wie heißt <b>du</b>?</td><td>Wie heißen <b>Sie</b>?</td></tr>' +
        '<tr><td>Wer bist <b>du</b>?</td><td>Wer sind <b>Sie</b>?</td></tr>' +
        '<tr><td>Woher kommst <b>du</b>?</td><td>Woher kommen <b>Sie</b>?</td></tr>' +
        '<tr><td>Wo wohnst <b>du</b>?</td><td>Wo wohnen <b>Sie</b>?</td></tr>' +
        '<tr><td>Wie geht\'s <b>dir</b>?</td><td>Wie geht\'s <b>Ihnen</b>?</td></tr>' +
        '<tr><td>Hallo! / Tschüs!</td><td>Guten Tag! / Auf Wiedersehen!</td></tr></table>' +
        '<p class="note" style="margin:8px 0 0"><b>Sie</b> siempre con mayúscula y siempre con la forma de <i>plural</i> del verbo (igual que <i>sie</i> = ellos).</p></div>' }
    ] },
    { id: 'zahl', g: 'pal', nombre: 'Números', bloques: [
      { drill: 'numeros', h2: 'Zahlen 0–100', nota: 'Escribe el número en alemán, todo junto y en minúscula.',
        modos: [{ nombre: '0–100', min: 0, max: 100 }], escuchar: { min: 0, max: 100 } },
      { html: '<div class="card"><h3 style="margin-top:0">Cómo se arma</h3><ul>' +
        '<li>Del 21 al 99 se dice <b>al revés</b>: 24 = <b class="hl">vier·und·zwanzig</b> ("cuatro-y-veinte"). Todo junto, sin espacios.</li>' +
        '<li>Irregulares que casi todos fallan: <b>16 sech<u>zehn</u></b> (sin la -s), <b>17 sieb<u>zehn</u></b> (sin la -en), <b>60 sechzig</b>, <b>70 siebzig</b>, <b>30 drei<u>ß</u>ig</b> (con ß, no -zig).</li>' +
        '<li>1 solo = <b>eins</b>, pero dentro de un número compuesto = <b>ein</b>: 21 = <b>einundzwanzig</b>.</li></ul></div>' }
    ] },
    { id: 'abc', g: 'pal', nombre: 'Alfabeto', bloques: [
      { drill: 'alfabeto_tabla', h2: 'Das Alphabet — cómo suena', nota: 'Pronunciación aproximada en español. Las que te pueden tumbar van marcadas.' },
      { html: '<div class="card"><h3 style="margin-top:0">Buchstabieren — deletrear</h3>' +
        '<p class="note">Te van a pedir deletrear tu nombre o apellido. Practica estos:</p><div class="mine">' +
        '<b>Wie heißen Sie?</b> — Ich heiße Sebastián.<br><b>Wie schreibt man das?</b> / <b>Buchstabieren Sie bitte.</b><br>' +
        '<b>S</b> (es) · <b>E</b> (e) · <b>B</b> (be) · <b>A</b> (a) · <b>S</b> (es) · <b>T</b> (te) · <b>I</b> (i) · <b>A</b> (a) · <b>N</b> (en)<br>' +
        '<i>…y luego tu apellido, letra por letra, con la tabla de arriba.</i></div>' +
        '<p class="note" style="margin-bottom:6px">Letras dobles: puedes decir <b>doppel-R</b> para "RR". Y si no entiendes: <b>Wie bitte?</b> o <b>Noch einmal, bitte.</b></p></div>' },
      { drill: 'alfabeto_quiz', h3: 'Quiz rápido' }
    ] },
    { id: 'speak', g: 'hab', nombre: 'Diálogos', bloques: [{ drill: 'speaking' }] },
    { id: 'gram', g: 'gram', nombre: 'Tablas', bloques: [{ drill: 'chuleta' }] }
  ]
};
