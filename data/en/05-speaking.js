/* Inglés C2 · Speaking: diálogos americanos (modo ensayo), reacciones y
   muletillas. Desde 2026-12-22: inglés americano (antes australiano).
   ids: au.sp.* — nunca renumerar (el prefijo «au» es histórico). */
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
      { titulo: 'At a bar', lineas: [
        { rol: 'A', linea: 'Hey! How’s it going, man?' },
        { rol: 'B', linea: 'Good, you? It’s so hot today.' },
        { rol: 'A', linea: 'Tell me about it. What are you drinking?' },
        { rol: 'B', linea: 'Nah, put your wallet away, this round’s on me. Another IPA?' },
        { rol: 'A', linea: 'You’re the best. Thanks.' },
        { rol: 'B', linea: 'So how’s the new job going?' },
        { rol: 'A', linea: 'Pretty good. Super busy, but the team’s great.' },
        { rol: 'B', linea: 'Good for you. You still down for the lake on Sunday afternoon?' },
        { rol: 'A', linea: 'Ah, I can’t. My in-laws are in town. Next weekend?' },
        { rol: 'B', linea: 'Sounds good. I’ll set something up.' }
      ] },
      { titulo: 'Apartment viewing', lineas: [
        { rol: 'A', linea: 'Hi, are you here for the ten o’clock showing?' },
        { rol: 'B', linea: 'Yep, that’s me. Is the unit still available?' },
        { rol: 'A', linea: 'It is, but we’ve had a lot of interest.' },
        { rol: 'B', linea: 'Makes sense. Is it pet-friendly, and are utilities included?' },
        { rol: 'A', linea: 'Cats are OK, dogs case by case. Utilities are separate, except water and trash.' },
        { rol: 'B', linea: 'Got it. How long is the lease, and when can I move in?' },
        { rol: 'A', linea: 'Twelve months, available on the fifteenth. You can apply online.' },
        { rol: 'B', linea: 'Great, I’ll get my application in today. Do you run a credit check?' },
        { rol: 'A', linea: 'Yeah, plus proof of income and a security deposit.' },
        { rol: 'B', linea: 'Sounds good. Thanks for showing me around.' }
      ] },
      { titulo: 'Job interview', lineas: [
        { rol: 'A', linea: 'Thanks for coming in. So, tell me a little about yourself.' },
        { rol: 'B', linea: 'Sure. I’m an engineer by background, and for the last few years I’ve been working on product development.' },
        { rol: 'A', linea: 'And what drew you to this role?' },
        { rol: 'B', linea: 'Honestly, it lines up really well with what I want to be doing, and I’m excited about where the company’s headed.' },
        { rol: 'A', linea: 'How do you handle disagreements on a team?' },
        { rol: 'B', linea: 'I try to bring things up early and keep it low-key: talk it through, hear people out, and find something that works for everyone.' },
        { rol: 'A', linea: 'Great. Do you have any questions for us?' },
        { rol: 'B', linea: 'Yeah, what does a typical week look like, and how is the team structured?' },
        { rol: 'A', linea: 'Pretty collaborative. We’re a small team, so everyone pitches in.' },
        { rol: 'B', linea: 'Sounds great. Thanks so much for your time.' }
      ] },
      { titulo: 'The repair guy', lineas: [
        { rol: 'A', linea: 'Hi, I’m here about the outlet?' },
        { rol: 'B', linea: 'Oh, awesome, thanks for coming. It’s in the kitchen. It stopped working yesterday.' },
        { rol: 'A', linea: 'No problem. Mind if I shut off the power for ten minutes?' },
        { rol: 'B', linea: 'Go for it. Can I get you some coffee?' },
        { rol: 'A', linea: 'I’m good, thanks. Just some water would be great.' },
        { rol: 'A', linea: 'OK, found it. Bad wiring behind the counter. I should have it fixed in half an hour.' },
        { rol: 'B', linea: 'Perfect. Roughly how much are we looking at?' },
        { rol: 'A', linea: 'Service call plus parts. Ballpark, about two hundred.' },
        { rol: 'B', linea: 'That’s fair. Can I pay by card?' },
        { rol: 'A', linea: 'Sure, I’ll email you an invoice.' }
      ] },
      { titulo: 'Small talk at a cookout', lineas: [
        { rol: 'A', linea: 'Hey, I don’t think we’ve met. I’m Jess. How do you know Tom?' },
        { rol: 'B', linea: 'Hey Jess. We work together. I’m Seb.' },
        { rol: 'A', linea: 'Oh, nice. Where’s your accent from?' },
        { rol: 'B', linea: 'Peru, originally. Lima.' },
        { rol: 'A', linea: 'No way! How long have you been in the States?' },
        { rol: 'B', linea: 'Not long. Still getting used to the portion sizes.' },
        { rol: 'A', linea: 'Ha, you’ll get used to it. Have you had real barbecue yet?' },
        { rol: 'B', linea: 'Not yet, but I’m about to fix that.' },
        { rol: 'A', linea: 'Grab a burger before they’re all gone!' },
        { rol: 'B', linea: 'You don’t have to tell me twice.' }
      ] }
    ],
    rescateTitulo: 'Fillers & lifesavers',
    rescateNota: 'Small phrases that buy you time and sound natural.',
    rescate: [
      { t: 'Sorry, what was that?', def: "didn't catch it" },
      { t: 'Hang on a sec.', def: 'wait' },
      { t: 'Makes sense.', def: "that's reasonable" },
      { t: 'Totally.', def: 'absolutely' },
      { t: 'Tell me about it.', def: 'I know, same here' },
      { t: 'No way!', def: 'surprise' },
      { t: 'Got it.', def: 'OK, understood' },
      { t: 'Good call.', def: 'good decision' },
      { t: 'Fair point.', def: 'you’re right' },
      { t: 'To be fair…', def: 'balancing point' },
      { t: 'At the end of the day…', def: 'ultimately' },
      { t: 'Not gonna lie…', def: 'honestly' },
      { t: "That's not ideal.", def: "that's bad" },
      { t: 'What a pain.', def: 'a real hassle' },
      { t: "You're good.", def: "it's fine, no problem" },
      { t: 'Anyway…', def: 'change of topic / wrap up' }
    ],
    promptIA: "You're my conversation partner: a friendly American in your 30s from Denver, Colorado. I'm a C2 English speaker from Peru who lived in Colorado for six months, and I want to sound natural in American English.\n\nChat with me casually (work, the weekend, sports, hiking, renting, food). Use natural, current American English: real everyday expressions, not textbook phrases. Keep your replies short, like real speech.\n\nAfter each of my replies, add a short note in brackets: (1) anything that sounded unnatural, textbook or British/Australian, and how an American would say it; (2) one phrasal verb or expression I could have used.\n\nStart by asking me how my weekend was."
  },

  /* Reaccionar con naturalidad. */
  reacciones: [
    { id: 'au.sp.re.engaged', pregunta: 'Your friend: “I just got engaged!”', respuesta: 'No way! Congrats, that’s awesome!', alt: ['Shut up! Congratulations!'] },
    { id: 'au.sp.re.flight', pregunta: 'Coworker: “My flight got canceled and they lost my bag.”', respuesta: 'Oh no, that’s a nightmare. Sorry to hear that.', alt: ['Ugh, that’s rough.', 'That sucks.'] },
    { id: 'au.sp.re.leftovers', pregunta: 'Roommate: “I ate your leftovers, sorry.”', respuesta: 'You’re good, don’t worry about it.', alt: ['No worries.', 'All good.'] },
    { id: 'au.sp.re.barista', pregunta: 'Barista: “What can I get you?”', respuesta: 'Can I get a large iced latte, please?', alt: ['I’ll do a large iced latte, thanks.'] },
    { id: 'au.sp.re.hot', pregunta: 'Neighbor: “Hot enough for ya?”', respuesta: 'Seriously, it’s brutal! Supposed to cool down this weekend.', tip: '“Hot enough for ya?” is classic American weather small talk. Agree and add one detail.' },
    { id: 'au.sp.re.account', pregunta: 'Boss: “Could you take on the Henderson account?”', respuesta: 'Sure, happy to. Just give me a heads-up on the deadlines.' },
    { id: 'au.sp.re.surf', pregunta: 'Friend: “Wanna go hiking at 6 am?” (you don’t)', respuesta: 'I’m gonna pass this time. Way too early for me.', alt: ['Ah, I’ll sit this one out.'] },
    { id: 'au.sp.re.bump', pregunta: 'A stranger bumps into you: “Oh, sorry!”', respuesta: 'You’re good!', alt: ['No worries!', 'All good!'], tip: '“You’re good” / “you’re fine” = no harm done.' },
    { id: 'au.sp.re.grab-this', pregunta: 'Friend (paying): “I got this one.”', respuesta: 'Thanks, man. Next one’s on me.' },
    { id: 'au.sp.re.weekend', pregunta: 'Coworker on Friday: “Any plans for the weekend?”', respuesta: 'Not much. Might go for a hike if the weather holds. You?' },
    { id: 'au.sp.re.joke', pregunta: 'Your friend tells a terrible dad joke.', respuesta: 'Dude. That was terrible.', alt: ['Wow. Just… wow.', 'Boo!'], tip: 'Mock outrage (or a groan) is the right response. Laughing politely is weirder.' },
    { id: 'au.sp.re.moving', pregunta: 'Someone thanks you for helping them move.', respuesta: 'No problem. You owe me a beer.' },
    { id: 'au.sp.re.compliment', pregunta: 'Someone compliments your presentation.', respuesta: 'Oh, thanks! Glad it made sense.', alt: ['Thank you, I really appreciate that!'], tip: 'Americans accept compliments more openly than Aussies, but a short, warm “thanks” is perfect.' },
    { id: 'au.sp.re.running-late', pregunta: 'Text a friend: you’re 10 minutes late.', respuesta: 'Running about 10 min late, sorry! Grab a table?' }
  ],

  pestanas: [
    { id: 'dialogues', nombre: 'Dialogues', bloques: [{ drill: 'speaking' }] },
    { id: 'react', nombre: 'React', bloques: [{ drill: 'producir', fuente: 'reacciones', h2: 'What do you say?', nota: 'React out loud first, then reveal.' }] }
  ]
};
