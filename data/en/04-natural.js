/* Inglés C2 · Sounding native: collocations, trampas del hispanohablante (falsos
   amigos y errores fosilizados) y registro. ids: au.nat.* — nunca renumerar. */
MODULOS['en-04-natural'] = {
  idioma: 'en',
  prefijo: 'au.nat',
  nombreCorto: 'Natural English',
  titulo: 'Sounding native',
  subtitulo: 'Collocations, Spanish-speaker traps, and getting the register right.',

  /* Collocations: la palabra que «va» con la otra. Distractores = lo que suena a traducción. */
  colocaciones: [
    { id: 'au.nat.col.bitterly', pregunta: 'I was ___ disappointed.', correcta: 'bitterly', distractores: ['strongly', 'highly'], tip: 'Also: deeply / hugely disappointed.' },
    { id: 'au.nat.col.heavy-smoker', pregunta: "He's a ___ smoker.", correcta: 'heavy', distractores: ['strong', 'hard'] },
    { id: 'au.nat.col.heavy-rain', pregunta: '___ rain is expected tonight.', correcta: 'Heavy', distractores: ['Strong', 'Big'], tip: 'Rain is heavy; wind is strong.' },
    { id: 'au.nat.col.strong-coffee', pregunta: 'I need a ___ coffee.', correcta: 'strong', distractores: ['heavy', 'powerful'] },
    { id: 'au.nat.col.make-decision', pregunta: 'We need to ___ a decision by Friday.', correcta: 'make', distractores: ['do', 'give'], tip: '“Take a decision” is also fine in British English.' },
    { id: 'au.nat.col.ask-question', pregunta: 'Can I ___ you a question?', correcta: 'ask', distractores: ['make', 'do'], tip: '“Make a question” = calque of “hacer una pregunta”.' },
    { id: 'au.nat.col.pay-attention', pregunta: 'You need to ___ attention to the details.', correcta: 'pay', distractores: ['put', 'make'] },
    { id: 'au.nat.col.take-photo', pregunta: 'Could you ___ a photo of us?', correcta: 'take', distractores: ['make', 'do'] },
    { id: 'au.nat.col.make-effort', pregunta: 'He really ___ an effort to fit in.', correcta: 'made', distractores: ['did', 'put'] },
    { id: 'au.nat.col.do-favour', pregunta: 'Could you ___ me a favour?', correcta: 'do', distractores: ['make', 'give'] },
    { id: 'au.nat.col.sit-exam', pregunta: 'I have to ___ my exam tomorrow (I’m taking it, no result yet).', correcta: 'sit', distractores: ['pass', 'make'], tip: '“Pass” = succeed. Spanish “pasar/dar un examen” misleads here. “Take an exam” also works.' },
    { id: 'au.nat.col.wide-awake', pregunta: "It's 3 am and I'm ___ awake.", correcta: 'wide', distractores: ['fully', 'very'] },
    { id: 'au.nat.col.fast-asleep', pregunta: 'The kids are ___ asleep.', correcta: 'fast', distractores: ['deep', 'strongly'], tip: 'Also: sound asleep.' },
    { id: 'au.nat.col.fully-aware', pregunta: "I'm ___ aware of the risks.", correcta: 'fully', distractores: ['strongly', 'heavily'] },
    { id: 'au.nat.col.highly-recommend', pregunta: 'I ___ recommend the fish.', correcta: 'highly', distractores: ['deeply', 'heavily'] },
    { id: 'au.nat.col.stroke-luck', pregunta: 'What a ___ of luck!', correcta: 'stroke', distractores: ['hit', 'blow'] },
    { id: 'au.nat.col.foot-bill', pregunta: 'The company will ___ the bill.', correcta: 'foot', distractores: ['hand', 'take'], tip: '= pay for it.' },
    { id: 'au.nat.col.make-living', pregunta: 'She ___ a living from photography.', correcta: 'makes', distractores: ['wins', 'gains'] },
    { id: 'au.nat.col.bend-rules', pregunta: 'Can you ___ the rules just this once?', correcta: 'bend', distractores: ['fold', 'twist'] },
    { id: 'au.nat.col.break-news', pregunta: "I didn't know how to ___ the news to her.", correcta: 'break', distractores: ['give', 'tell'] },
    { id: 'au.nat.col.raise-concern', pregunta: 'Several people ___ concerns about the plan.', correcta: 'raised', distractores: ['made', 'lifted'] },
    { id: 'au.nat.col.meet-deadline', pregunta: "We won't ___ the deadline.", correcta: 'meet', distractores: ['reach', 'achieve'], tip: 'Meet / miss a deadline.' },
    { id: 'au.nat.col.run-business', pregunta: 'They ___ a small business in Newy.', correcta: 'run', distractores: ['lead', 'carry'] },
    { id: 'au.nat.col.tell-truth', pregunta: "To ___ you the truth, I'd rather stay home.", correcta: 'tell', distractores: ['say', 'speak'] }
  ],

  /* Falsos amigos y errores fosilizados del hispanohablante. */
  trampas: [
    { id: 'au.nat.tr.attend', pregunta: '(asistí a la reunión)', correcta: 'I attended the meeting.', distractores: ['I assisted to the meeting.', 'I assisted the meeting.'], tip: '<b>Assist</b> = help.' },
    { id: 'au.nat.tr.currently', pregunta: '(actualmente trabajo en Lima)', correcta: "I'm currently working in Lima.", distractores: ["Actually, I'm working in Lima."], tip: '<b>Actually</b> = in fact / en realidad.' },
    { id: 'au.nat.tr.eventually', pregunta: '(si hace falta, te llamo)', correcta: "If I need to, I'll call you.", distractores: ["Eventually, I'll call you."], tip: '<b>Eventually</b> = in the end / finalmente.' },
    { id: 'au.nat.tr.explain', pregunta: 'Which one sounds right?', correcta: 'Can you explain it to me?', distractores: ['Can you explain me it?', 'Can you explain me?'], tip: 'Explain something <b>to</b> someone. A fossilised error even at C1–C2.' },
    { id: 'au.nat.tr.discuss', pregunta: 'Which one sounds right?', correcta: 'We discussed the plan.', distractores: ['We discussed about the plan.'], tip: 'Discuss takes no preposition. “Talk <b>about</b>” does.' },
    { id: 'au.nat.tr.depend', pregunta: 'Which one sounds right?', correcta: 'It depends on the weather.', distractores: ['It depends of the weather.'] },
    { id: 'au.nat.tr.since', pregunta: '(vivo aquí desde hace tres años)', correcta: "I've lived here for three years.", distractores: ['I live here since three years.', "I'm living here since three years."], tip: 'Present perfect + <b>for</b> (a duration) / <b>since</b> (a starting point).' },
    { id: 'au.nat.tr.agree', pregunta: '(estoy de acuerdo)', correcta: 'I agree.', distractores: ["I'm agree."] },
    { id: 'au.nat.tr.sensitive', pregunta: 'She cries at every film. She’s really ___.', correcta: 'sensitive', distractores: ['sensible'], tip: '<b>Sensible</b> = practical, reasonable (sensato).' },
    { id: 'au.nat.tr.embarrassed', pregunta: 'I spilled wine on my boss. I was so ___.', correcta: 'embarrassed', distractores: ['ashamed', 'shamed'], tip: '<b>Ashamed</b> = moral shame (you did something wrong). Embarrassed = awkward, red face.' },
    { id: 'au.nat.tr.cold', pregunta: '(estoy constipado)', correcta: "I've got a cold.", distractores: ["I'm constipated."], tip: '<b>Constipated</b> = estreñido. Don’t tell your boss that.' },
    { id: 'au.nat.tr.fun', pregunta: 'We went to the beach. It was so ___.', correcta: 'fun', distractores: ['funny'], tip: '<b>Funny</b> = makes you laugh (or strange). Fun = enjoyable.' },
    { id: 'au.nat.tr.advice', pregunta: 'Which one sounds right?', correcta: 'Could you give me some advice?', distractores: ['Could you give me some advices?', 'Could you give me an advice?'], tip: 'Uncountable: advice, information, furniture, news, luggage, feedback.' },
    { id: 'au.nat.tr.degree', pregunta: '(estudio la carrera de ingeniería)', correcta: "I'm doing a degree in engineering.", distractores: ["I'm studying a career in engineering."], tip: '<b>Career</b> = your working life (trayectoria profesional).' },
    { id: 'au.nat.tr.argument', pregunta: 'They were shouting at each other. They had a huge ___.', correcta: 'argument', distractores: ['discussion'], tip: 'A <b>discussion</b> is calm. Spanish “discusión” is usually an argument.' },
    { id: 'au.nat.tr.bookshop', pregunta: 'I bought it at a ___.', correcta: 'bookshop', distractores: ['library'], tip: 'A <b>library</b> lends books (biblioteca).' },
    { id: 'au.nat.tr.commitment', pregunta: 'Getting a dog is a big ___.', correcta: 'commitment', distractores: ['compromise'], tip: '<b>Compromise</b> = a deal where both sides give something up.' },
    { id: 'au.nat.tr.looking-forward', pregunta: 'Which one sounds right?', correcta: "I'm looking forward to seeing you.", distractores: ["I'm looking forward to see you."], tip: '“To” is a preposition here: + -ing.' },
    { id: 'au.nat.tr.information', pregunta: 'Which one sounds right?', correcta: 'Thanks for the info.', distractores: ['Thanks for the informations.'] },
    { id: 'au.nat.tr.let-know', pregunta: '(avísame si necesitas algo)', correcta: 'Let me know if you need anything.', distractores: ['Advise me if you need something.', 'Notice me if you need something.'] },
    { id: 'au.nat.tr.pick-up', pregunta: '(te busco a las 8)', correcta: "I'll pick you up at 8.", distractores: ["I'll search you at 8.", "I'll look for you at 8."] },
    { id: 'au.nat.tr.relatives', pregunta: 'We’re having all the ___ over for Christmas: cousins, aunties, the lot.', correcta: 'relatives', distractores: ['parents'], tip: '<b>Parents</b> = mum and dad only. Casual AU: rellies.' },
    { id: 'au.nat.tr.used-to', pregunta: '(estoy acostumbrado a levantarme temprano)', correcta: "I'm used to getting up early.", distractores: ["I'm used to get up early.", 'I use to get up early.'] },
    { id: 'au.nat.tr.realise', pregunta: '(me di cuenta de que…)', correcta: "I realised I'd left my keys at home.", distractores: ["I realised of that I'd left my keys at home.", "I gave myself account that I'd left my keys."] },
    { id: 'au.nat.tr.people-is', pregunta: 'Which one sounds right?', correcta: 'People are really friendly here.', distractores: ['People is really friendly here.', 'The people is really friendly here.'] }
  ],

  /* Registro: de libro de texto a como se habla. */
  registro: [
    { id: 'au.nat.reg.room', pregunta: 'I would like to inquire about the availability of the room.', respuesta: 'Hi, is the room still going?', alt: ['Just wondering if the room’s still available?'], tip: '“Still going” = still available. Very AU.' },
    { id: 'au.nat.reg.content', pregunta: 'I am very content with the result.', respuesta: "I'm really happy with how it turned out.", tip: '“Content” is formal and means satisfied, calm. Not “contento”.' },
    { id: 'au.nat.reg.repeat', pregunta: 'Please, can you repeat?', respuesta: 'Sorry, what was that?', alt: ['Sorry, say again?', 'Sorry?'], tip: 'Starting with “please” sounds abrupt in AU. Use “sorry” and a modal verb.' },
    { id: 'au.nat.reg.order', pregunta: '(ordering) Give me a flat white.', respuesta: 'Can I get a flat white, please?', alt: ["I'll grab a flat white, thanks.", 'Could I get a flat white?'], tip: 'Imperatives to staff sound rude, even with a smile.' },
    { id: 'au.nat.reg.disagree', pregunta: '(in a meeting) I do not agree with you.', respuesta: "I'm not sure I agree, to be honest.", alt: ['I see where you’re coming from, but…'], tip: 'Aussie workplaces expect softening. A flat “I disagree” sounds aggressive.' },
    { id: 'au.nat.reg.impossible', pregunta: '(refusing a request at work) That is impossible.', respuesta: 'That might be a bit tricky.', alt: ["I'm not sure we can swing that."], tip: 'Understatement: “a bit tricky” often means no.' },
    { id: 'au.nat.reg.rain', pregunta: 'It is raining very heavily.', respuesta: "It's absolutely bucketing down.", alt: ["It's pouring.", "It's pissing down. (crude)"] },
    { id: 'au.nat.reg.tired', pregunta: 'I am very tired.', respuesta: "I'm absolutely stuffed.", alt: ["I'm knackered.", "I'm wrecked."] },
    { id: 'au.nat.reg.good', pregunta: 'It was very good.', respuesta: 'It was unreal.', alt: ['It was so good.', 'It was awesome.'] },
    { id: 'au.nat.reg.come', pregunta: 'Do you want to come with us?', respuesta: 'Keen to come?', alt: ['You coming?', 'Wanna tag along?'] },
    { id: 'au.nat.reg.money', pregunta: 'I do not have money.', respuesta: "I'm a bit broke at the moment.", alt: ["Money's a bit tight right now."] },
    { id: 'au.nat.reg.pass', pregunta: '(crowded bus) Excuse me, can I pass?', respuesta: 'Sorry, mind if I squeeze past?', alt: ['Sorry, just getting past.'], tip: 'Aussies say “sorry” where you’d say “permiso”.' },
    { id: 'au.nat.reg.job', pregunta: 'What is your profession?', respuesta: 'So what do you do?', alt: ['What do you do for work?'] },
    { id: 'au.nat.reg.think', pregunta: '(a soft no) I will think about it.', respuesta: "I'll have a think and let you know.", alt: ['Let me have a think about it.'], tip: '“Have a think” is AU/UK.' },
    { id: 'au.nat.reg.help', pregunta: 'Can you help me with something?', respuesta: 'Could you give us a hand with something?', alt: ['Mind giving me a hand?'] },
    { id: 'au.nat.reg.reply', pregunta: '(email to a colleague) I am sorry for the delay in my response.', respuesta: 'Sorry for the slow reply!', alt: ['Apologies for the late reply.'] }
  ],

  chuleta: [
    { titulo: 'Softeners: the Aussie default', html: '<ul><li><b>just</b>: “I just wanted to check…”</li><li><b>a bit</b>: “It’s a bit tricky.” (= it’s a problem)</li><li><b>I reckon / I guess</b>: opinions as suggestions.</li><li><b>sort of / kind of</b>: blur the edges.</li><li><b>to be honest / to be fair</b>: before a contrasting point.</li><li><b>might</b>: “I might head off.” (= I’m leaving)</li></ul>' },
    { titulo: 'Requests', html: '<table><tr><th>Sounds rude</th><th>Sounds normal</th></tr><tr><td>Give me…</td><td>Can I get… / Could I grab…</td></tr><tr><td>I want…</td><td>I’ll have… / I’m after…</td></tr><tr><td>Send me the file.</td><td>Would you mind sending me the file?</td></tr><tr><td>Please, …</td><td>…, please. / …, thanks.</td></tr></table>' },
    { titulo: '“Sorry” does a lot of work', html: '<p class="note" style="margin:0">Sorry = excuse me, pardon?, I’m getting past, I disagree politely (“Sorry, but I don’t think that’s right”), and also an actual apology.</p>' },
    { titulo: 'Uncountables', html: '<p class="note" style="margin:0">advice · information · feedback · furniture · luggage · equipment · news · homework · research · evidence · stuff<br>→ “a piece of advice”, “some feedback”, “a bit of research”.</p>' }
  ],

  pestanas: [
    { id: 'colloc', nombre: 'Collocations', bloques: [{ drill: 'opciones', fuente: 'colocaciones', h2: 'Which word goes with it?', nota: 'Pick the one a native would say without thinking.', puntuar: true }] },
    { id: 'traps', nombre: 'Spanish traps', bloques: [{ drill: 'opciones', fuente: 'trampas', h2: 'False friends & fossilised errors', nota: 'The mistakes that survive even at C2. The Spanish in brackets is the meaning you want.', puntuar: true, decirRespuesta: true }] },
    { id: 'register', nombre: 'Register', bloques: [{ drill: 'producir', fuente: 'registro', h2: 'Textbook → real life', nota: 'Say it the way an Aussie would.' }] },
    { id: 'tips', nombre: 'Cheat sheet', bloques: [{ drill: 'chuleta' }] }
  ]
};
