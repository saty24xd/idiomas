/* Inglés C2 · Speaking: diálogos australianos (modo ensayo), reacciones y
   muletillas. ids: au.sp.* — nunca renumerar. */
MODULOS['en-05-speaking'] = {
  idioma: 'en',
  prefijo: 'au.sp',
  nombreCorto: 'Speaking',
  titulo: 'Speaking',
  subtitulo: 'Dialogues, reactions and fillers. Out loud.',

  speaking: {
    dialogoTitulo: 'Real-life dialogues',
    dialogoNota: 'You are <b>B</b>. Read them first, then rehearse with your lines hidden. Say them out loud before you tap.',
    dialogos: [
      { titulo: 'At the pub', lineas: [
        { rol: 'A', linea: 'Hey! How ya going, mate?' },
        { rol: 'B', linea: 'Good thanks, you? Bloody hot today.' },
        { rol: 'A', linea: 'Tell me about it. What are you having?' },
        { rol: 'B', linea: 'Nah, put your wallet away, it’s my shout. Schooner of the usual?' },
        { rol: 'A', linea: 'Legend. Cheers.' },
        { rol: 'B', linea: 'So how’s the new job treating you?' },
        { rol: 'A', linea: 'Yeah, good. Flat out, but the team’s great.' },
        { rol: 'B', linea: 'Good on ya. You still keen for the beach Sunday arvo?' },
        { rol: 'A', linea: 'Yeah nah, can’t. The rellies are up from Sydney. Next weekend?' },
        { rol: 'B', linea: 'Too easy. I’ll tee something up.' }
      ] },
      { titulo: 'Rental inspection', lineas: [
        { rol: 'A', linea: 'Hi, are you here for the ten o’clock inspection?' },
        { rol: 'B', linea: 'Yep, that’s me. Is the place still going?' },
        { rol: 'A', linea: 'It is, but we’ve had a fair bit of interest.' },
        { rol: 'B', linea: 'Fair enough. Is it pet-friendly, and is water included in the rent?' },
        { rol: 'A', linea: 'Pets on application. Water usage is charged separately.' },
        { rol: 'B', linea: 'Righto. How long’s the lease, and when’s it available?' },
        { rol: 'A', linea: 'Twelve months, available from the fifteenth. You can apply online.' },
        { rol: 'B', linea: 'Great, I’ll get my application in today. Do you need references?' },
        { rol: 'A', linea: 'Yeah, previous rental references and proof of income.' },
        { rol: 'B', linea: 'No worries. Thanks for showing me around.' }
      ] },
      { titulo: 'Job interview', lineas: [
        { rol: 'A', linea: 'Thanks for coming in. Tell us a bit about yourself.' },
        { rol: 'B', linea: 'Sure. I’m an engineer by background, and for the last few years I’ve been working on product development.' },
        { rol: 'A', linea: 'And what drew you to this role?' },
        { rol: 'B', linea: 'Honestly, it lines up really well with what I want to be doing, and I’m keen to put down roots here.' },
        { rol: 'A', linea: 'How do you handle disagreements in a team?' },
        { rol: 'B', linea: 'I try to raise things early and keep it low-key: have a chat, hear people out, and find something that works for everyone.' },
        { rol: 'A', linea: 'Great. Any questions for us?' },
        { rol: 'B', linea: 'Yeah, what does a typical week look like, and how’s the team set up?' },
        { rol: 'A', linea: 'Pretty collaborative. We’re a small team, so everyone chips in.' },
        { rol: 'B', linea: 'Sounds good. Thanks so much for your time.' }
      ] },
      { titulo: 'The tradie', lineas: [
        { rol: 'A', linea: 'G’day, I’m here about the power point?' },
        { rol: 'B', linea: 'Oh, legend, thanks for coming. It’s in the kitchen. It stopped working yesterday.' },
        { rol: 'A', linea: 'No worries. Mind if I switch the power off for ten minutes?' },
        { rol: 'B', linea: 'Go for it. Can I get you a cuppa?' },
        { rol: 'A', linea: 'Wouldn’t say no. White with one, thanks.' },
        { rol: 'A', linea: 'Righto, found it. Dodgy wiring behind the bench. Should have it sorted in half an hour.' },
        { rol: 'B', linea: 'Too easy. Roughly how much are we looking at?' },
        { rol: 'A', linea: 'Call-out fee plus parts. Ballpark, about two hundred.' },
        { rol: 'B', linea: 'Fair enough. Can I pay by card?' },
        { rol: 'A', linea: 'Yep, I’ll send through an invoice.' }
      ] },
      { titulo: 'Small talk at a barbie', lineas: [
        { rol: 'A', linea: 'Hey, I don’t think we’ve met. I’m Jess. How do you know Tom?' },
        { rol: 'B', linea: 'Hey Jess. We work together. I’m Seb.' },
        { rol: 'A', linea: 'Oh nice. Where’s the accent from?' },
        { rol: 'B', linea: 'Peru originally. Lima.' },
        { rol: 'A', linea: 'No way! How long have you been in Australia?' },
        { rol: 'B', linea: 'Not long. Still getting my head around the slang.' },
        { rol: 'A', linea: 'Ha, you’re doing better than most. Has anyone taught you “yeah nah” yet?' },
        { rol: 'B', linea: 'Yeah nah, I’ve got that one sorted.' },
        { rol: 'A', linea: 'Legend. Grab a snag before they’re all gone!' },
        { rol: 'B', linea: 'Don’t have to tell me twice.' }
      ] }
    ],
    rescateTitulo: 'Fillers & lifesavers',
    rescateNota: 'Small phrases that buy you time and sound local.',
    rescate: [
      { t: 'Sorry, what was that?', def: "didn't catch it" },
      { t: 'Hang on a sec.', def: 'wait' },
      { t: 'Fair enough.', def: "that's reasonable" },
      { t: 'Too right.', def: 'absolutely' },
      { t: 'Tell me about it.', def: 'I know, same here' },
      { t: 'No way!', def: 'surprise' },
      { t: 'Righto.', def: 'OK then' },
      { t: 'Good call.', def: 'good decision' },
      { t: 'Fair point.', def: 'you’re right' },
      { t: 'To be fair…', def: 'balancing point' },
      { t: 'At the end of the day…', def: 'ultimately' },
      { t: 'Not gonna lie…', def: 'honestly' },
      { t: "That's not ideal.", def: "that's bad" },
      { t: 'Bit of a nightmare.', def: 'a real hassle' },
      { t: 'All good.', def: "it's fine" },
      { t: 'Anyway…', def: 'change of topic / wrap up' }
    ],
    promptIA: "You're my conversation partner: a friendly local from Newcastle, NSW, in your 30s. I'm a C2 English speaker from Peru who lived in Newcastle for a year, and I want to sound natural in Australia.\n\nChat with me casually (work, the weekend, footy, the beach, renting, coffee). Use natural, current Australian English: real slang, not tourist clichés. Keep your replies short, like real speech.\n\nAfter each of my replies, add a short note in brackets: (1) anything that sounded unnatural or textbook, and how an Aussie would say it; (2) one phrasal verb or expression I could have used.\n\nStart by asking me how my weekend was."
  },

  /* Reaccionar con naturalidad. */
  reacciones: [
    { id: 'au.sp.re.engaged', pregunta: 'Your mate: “I just got engaged!”', respuesta: 'No way! Congrats, that’s awesome!', alt: ['Get out! Congratulations!'] },
    { id: 'au.sp.re.flight', pregunta: 'Colleague: “My flight got cancelled and they lost my bag.”', respuesta: 'Oh no, that’s a nightmare. Sorry to hear that.', alt: ['Ugh, that’s rough.'] },
    { id: 'au.sp.re.leftovers', pregunta: 'Housemate: “I ate your leftovers, sorry.”', respuesta: 'All good, don’t worry about it.', alt: ['No dramas.'] },
    { id: 'au.sp.re.barista', pregunta: 'Barista: “What can I get you?”', respuesta: 'Can I get a large flat white, please?', alt: ['I’ll grab a large flat white, thanks.'] },
    { id: 'au.sp.re.hot', pregunta: 'Neighbour: “Bit warm today, eh?”', respuesta: 'Yeah, it’s a scorcher! Hope the southerly comes through.', tip: 'A “southerly (buster)” = the cool change that sweeps up the NSW coast after a hot day.' },
    { id: 'au.sp.re.account', pregunta: 'Boss: “Could you take on the Henderson account?”', respuesta: 'Yeah, happy to. Just give me a heads-up on the deadlines.' },
    { id: 'au.sp.re.surf', pregunta: 'Mate: “Keen for a surf at 6 am?” (you aren’t)', respuesta: 'Yeah nah, I’ll pass this time. Too early for me.' },
    { id: 'au.sp.re.bump', pregunta: 'A stranger bumps into you: “Oh, sorry!”', respuesta: 'You’re right!', alt: ['You’re alright!', 'All good!'], tip: '“You’re right / you’re alright” = no harm done.' },
    { id: 'au.sp.re.grab-this', pregunta: 'Mate (paying): “I’ll grab this one.”', respuesta: 'Cheers, mate. I’ll get the next one.' },
    { id: 'au.sp.re.weekend', pregunta: 'Colleague on Friday: “Any plans for the weekend?”', respuesta: 'Not much. Might hit the beach if the weather holds. You?' },
    { id: 'au.sp.re.joke', pregunta: 'Your mate tells a terrible dad joke.', respuesta: 'Mate. That was terrible.', alt: ['Wow. Just… wow.'], tip: 'Mock outrage is the correct response. Laughing politely is weirder.' },
    { id: 'au.sp.re.moving', pregunta: 'Someone thanks you for helping them move.', respuesta: 'No worries. You owe me a beer.' },
    { id: 'au.sp.re.compliment', pregunta: 'Someone compliments your presentation.', respuesta: 'Oh, cheers! Glad it made sense.', tip: 'Deflect a little. “Thank you, I worked very hard” sounds like bragging here.' },
    { id: 'au.sp.re.running-late', pregunta: 'Text a friend: you’re 10 minutes late.', respuesta: 'Running about 10 late, sorry! Grab a table?' }
  ],

  pestanas: [
    { id: 'dialogues', nombre: 'Dialogues', bloques: [{ drill: 'speaking' }] },
    { id: 'react', nombre: 'React', bloques: [{ drill: 'producir', fuente: 'reacciones', h2: 'What do you say?', nota: 'React out loud first, then reveal.' }] }
  ]
};
