/* Inglés C2 · Aussie English: slang actual, cultura y escucha.
   uso: everyday (lo dice todo el mundo) · casual · slangy (más joven/argot) ·
   regional · crude (ojo) · dated (cliché/anticuado: entiéndelo, no lo uses).
   ids: au.oz.* — nunca renumerar. */
MODULOS['en-02-aussie'] = {
  idioma: 'en',
  prefijo: 'au.oz',
  orden: 1,                 // extra: después de los mazos de inglés americano
  nombreCorto: 'Extra · Aussie',
  titulo: 'Aussie English',
  subtitulo: 'Extra, for understanding Aussies: slang, culture, and all the stuff nobody explains. You don’t need to use it.',

  vocabulario: {
    'Everyday': [
      { id: 'au.oz.arvo', t: 'arvo', def: 'afternoon', ejemplo: 'See you this arvo.', uso: 'everyday' },
      { id: 'au.oz.reckon', t: 'reckon', def: 'think, believe', ejemplo: 'What do you reckon?', nota: 'Everyone uses it, constantly. “I reckon” = I think.', uso: 'everyday' },
      { id: 'au.oz.heaps', t: 'heaps', def: 'lots; very much', ejemplo: "Thanks heaps! It's heaps better than the old one.", uso: 'everyday' },
      { id: 'au.oz.keen', t: 'keen', def: 'eager, up for it', ejemplo: 'Keen for a swim?', nota: '“Keen as” = very keen. The -as intensifier works with lots of adjectives: sweet as, lazy as, cold as.', uso: 'everyday' },
      { id: 'au.oz.no-worries', t: 'no worries', def: "you're welcome / it's fine / sure", ejemplo: '— Sorry! — No worries.', nota: 'A reply to thanks, to apologies and to requests.', uso: 'everyday' },
      { id: 'au.oz.no-dramas', t: 'no dramas', def: 'no problem', ejemplo: 'No dramas, I can swap shifts.', uso: 'casual' },
      { id: 'au.oz.too-easy', t: 'too easy', def: 'no problem, happy to', ejemplo: '— Can you grab milk on the way? — Too easy.', uso: 'casual' },
      { id: 'au.oz.sweet-as', t: 'sweet as', def: 'great, all good', ejemplo: "— I'll pick you up at 7. — Sweet as.", uso: 'casual' },
      { id: 'au.oz.how-ya-going', t: 'how ya going?', def: 'how are you?', ejemplo: "G'day, how ya going?", nota: "They aren't asking where you're going. Answer: “Good thanks, you?”", uso: 'everyday' },
      { id: 'au.oz.fair-enough', t: 'fair enough', def: "that's reasonable; I accept that", ejemplo: "— I can't, I'm working. — Fair enough.", uso: 'everyday' },
      { id: 'au.oz.shell-be-right', t: "she'll be right", def: "it'll be fine (laid-back optimism)", ejemplo: "Don't stress about the dent, she'll be right.", nota: 'It can also be a criticism: a “she’ll be right” attitude = complacency.', uso: 'casual' },
      { id: 'au.oz.yeah-nah', t: 'yeah nah / nah yeah', def: '“yeah nah” = no (softened); “nah yeah” = yes', ejemplo: "— Want another one? — Yeah nah, I'm right.", nota: 'The last word wins. The first word just acknowledges what was said.', uso: 'casual' },
      { id: 'au.oz.good-on-ya', t: 'good on ya', def: 'well done, good for you', ejemplo: 'You ran the half marathon? Good on ya!', uso: 'casual' },
      { id: 'au.oz.legend', t: 'legend', def: 'great person (thanks or praise)', ejemplo: 'Thanks for the lift, legend!', uso: 'casual' },
      { id: 'au.oz.deadset', t: 'deadset', def: 'seriously, truly; genuine', ejemplo: "Deadset, that's the best pie I've ever had.", uso: 'slangy' },
      { id: 'au.oz.heaps-good', t: 'heaps good', def: 'really good', ejemplo: 'The coffee there is heaps good.', nota: 'Typical of South Australia (Adelaide).', uso: 'regional' },
      { id: 'au.oz.fortnight', t: 'fortnight', def: 'two weeks', ejemplo: 'Rent is paid fortnightly.', nota: 'Pay, rent and Centrelink often run fortnightly. Americans barely use the word.', uso: 'everyday' },
      { id: 'au.oz.rego', t: 'rego', def: 'vehicle registration', ejemplo: 'My rego is due next month.', uso: 'everyday' },
      { id: 'au.oz.sickie', t: 'chuck a sickie', def: 'take a day off claiming to be sick', ejemplo: 'He chucked a sickie on Friday. Funny how it was a long weekend.', uso: 'casual' },
      { id: 'au.oz.smoko', t: 'smoko', def: 'short work break', ejemplo: "We'll sort it after smoko.", nota: 'From “smoke break”, but no smoking required. Big in tradie culture.', uso: 'casual' },
      { id: 'au.oz.u-ey', t: 'chuck a U-ey', def: 'do a U-turn', ejemplo: 'Missed the turn. Chuck a U-ey at the roundabout.', uso: 'casual' },
      { id: 'au.oz.flat-out', t: 'flat out', def: 'extremely busy; at full speed', ejemplo: "I've been flat out all week.", uso: 'everyday' },
      { id: 'au.oz.chockers', t: 'chockers', def: 'completely full, packed', ejemplo: 'The beach was chockers.', uso: 'casual' },
      { id: 'au.oz.woop-woop', t: 'woop woop', def: 'the middle of nowhere', ejemplo: 'They bought a place out woop woop.', uso: 'casual' }
    ],
    'Food & drink': [
      { id: 'au.oz.brekkie', t: 'brekkie', def: 'breakfast', ejemplo: 'Wanna grab brekkie?', uso: 'everyday' },
      { id: 'au.oz.avo', t: 'avo', def: 'avocado', ejemplo: 'Smashed avo on toast.', uso: 'everyday' },
      { id: 'au.oz.barbie', t: 'barbie', def: 'barbecue', ejemplo: "We're having a barbie Sunday arvo.", nota: 'Nobody puts “shrimp” on it: in AU they are prawns.', uso: 'everyday' },
      { id: 'au.oz.snag', t: 'snag', def: 'sausage', ejemplo: 'Grab a snag before they’re gone!', nota: 'A “Bunnings snag” = the sausage in bread sold outside the hardware store. A national institution.', uso: 'casual' },
      { id: 'au.oz.sanga', t: 'sanga / sanger', def: 'sandwich', ejemplo: 'I just had a ham sanga for lunch.', uso: 'casual' },
      { id: 'au.oz.esky', t: 'esky', def: 'portable cooler / ice box', ejemplo: 'Chuck the drinks in the esky.', uso: 'everyday' },
      { id: 'au.oz.cuppa', t: 'cuppa', def: 'cup of tea (or coffee)', ejemplo: 'Put the kettle on, I’ll make us a cuppa.', uso: 'everyday' },
      { id: 'au.oz.coldie', t: 'coldie', def: 'cold beer', ejemplo: 'Nothing beats a coldie after work.', uso: 'casual' },
      { id: 'au.oz.tinnie', t: 'tinnie', def: 'can of beer; also a small aluminium boat', ejemplo: 'Grab us a tinnie, would ya?', uso: 'casual' },
      { id: 'au.oz.stubby', t: 'stubby', def: 'small bottle of beer', ejemplo: 'Bring a stubby holder, it’s hot.', uso: 'casual' },
      { id: 'au.oz.schooner', t: 'schooner / middy', def: 'NSW beer glass sizes (schooner ≈ 425 ml, middy ≈ 285 ml)', ejemplo: 'Two schooners, thanks.', nota: 'In Newcastle and Sydney you order a schooner. In Melbourne a “pot” is the standard.', uso: 'regional' },
      { id: 'au.oz.slab', t: 'slab', def: 'carton of 24 beers', ejemplo: 'He rocked up with a slab.', uso: 'casual' },
      { id: 'au.oz.goon', t: 'goon', def: 'cheap boxed (cask) wine', ejemplo: 'Uni parties ran on goon.', uso: 'slangy' },
      { id: 'au.oz.bottle-o', t: 'bottle-o', def: 'bottle shop (liquor store)', ejemplo: "I'm off to the bottle-o, need anything?", uso: 'everyday' },
      { id: 'au.oz.byo', t: 'BYO', def: 'bring your own (alcohol)', ejemplo: "It's a BYO restaurant, so grab a bottle of red.", nota: 'Some places charge “corkage” per bottle.', uso: 'everyday' },
      { id: 'au.oz.bring-a-plate', t: 'bring a plate', def: 'bring some food to share', ejemplo: 'Party at ours Saturday, bring a plate!', nota: 'Classic newcomer trap: not an empty plate.', uso: 'everyday' },
      { id: 'au.oz.shout', t: 'shout', def: 'pay for someone; a round of drinks', ejemplo: "It's my shout. I'll shout you lunch.", nota: 'In a group at the pub you take turns buying rounds. Skipping your shout is a serious faux pas.', uso: 'everyday' },
      { id: 'au.oz.maccas', t: 'Maccas', def: "McDonald's", ejemplo: 'Quick Maccas run?', uso: 'everyday' }
    ],
    'People & places': [
      { id: 'au.oz.mate', t: 'mate', def: 'friend; general way to address anyone', ejemplo: 'Cheers, mate.', nota: 'Tone matters: “Listen, mate…” can be a warning.', uso: 'everyday' },
      { id: 'au.oz.bloke', t: 'bloke', def: 'man, guy', ejemplo: "He's a good bloke.", uso: 'everyday' },
      { id: 'au.oz.tradie', t: 'tradie', def: 'tradesperson (plumber, electrician, builder…)', ejemplo: 'We’re waiting on a tradie for the roof.', uso: 'everyday' },
      { id: 'au.oz.sparky', t: 'sparky', def: 'electrician', ejemplo: 'Get a sparky to look at it.', nota: 'Also: chippy (carpenter), brickie, plumber stays plumber.', uso: 'casual' },
      { id: 'au.oz.ambo', t: 'ambo / firie', def: 'paramedic / firefighter', ejemplo: 'The ambos were there in five minutes.', uso: 'casual' },
      { id: 'au.oz.rellie', t: 'rellies / rellos', def: 'relatives', ejemplo: 'All the rellies are coming for Christmas.', uso: 'casual' },
      { id: 'au.oz.bogan', t: 'bogan', def: 'unrefined, uncultured person', ejemplo: 'Mullet, flanno and a ute: full bogan.', nota: 'Can be an insult, but people also use it about themselves with affection. Flanno = flannel shirt.', uso: 'slangy' },
      { id: 'au.oz.dag', t: 'dag / daggy', def: 'dorky, uncool (affectionate)', ejemplo: "My dad's such a dag.", uso: 'casual' },
      { id: 'au.oz.sook', t: 'sook', def: 'crybaby; someone who sulks', ejemplo: "Don't be a sook.", uso: 'casual' },
      { id: 'au.oz.bludger', t: 'bludger', def: 'lazy person who lets others do the work', ejemplo: "He's a bit of a bludger at work.", uso: 'casual' },
      { id: 'au.oz.galah', t: 'galah', def: 'fool, idiot (mild)', ejemplo: 'Some galah parked across my driveway.', nota: 'A galah is a noisy pink-and-grey cockatoo.', uso: 'casual' },
      { id: 'au.oz.tall-poppy', t: 'tall poppy', def: 'successful person who gets cut down', ejemplo: 'Tall poppy syndrome is real here.', nota: 'Australians dislike showing off. Modesty wins; self-promotion backfires.', uso: 'everyday' },
      { id: 'au.oz.novocastrian', t: 'Novocastrian / Newy', def: 'person from Newcastle / Newcastle (NSW)', ejemplo: "I'm heading up to Newy for the weekend.", uso: 'regional' },
      { id: 'au.oz.footy', t: 'the footy', def: 'football: rugby league in NSW/Qld, AFL in Vic/SA/WA', ejemplo: 'Did you watch the footy?', nota: 'In Newcastle that means the Knights (NRL). Supporting a team = barracking for them.', uso: 'regional' },
      { id: 'au.oz.servo', t: 'servo', def: 'petrol station', ejemplo: 'Pull into the next servo.', uso: 'everyday' },
      { id: 'au.oz.woolies', t: 'Woolies', def: 'Woolworths (supermarket)', ejemplo: 'I ran into her at Woolies.', uso: 'everyday' },
      { id: 'au.oz.the-bush', t: 'the bush', def: 'rural areas / native forest outside the cities', ejemplo: 'He grew up in the bush.', uso: 'everyday' }
    ],
    'Reactions & moods': [
      { id: 'au.oz.stoked', t: 'stoked', def: 'really happy', ejemplo: "I'm stoked with how it turned out.", uso: 'casual' },
      { id: 'au.oz.rapt', t: 'rapt', def: 'delighted', ejemplo: 'She was rapt with the result.', uso: 'casual' },
      { id: 'au.oz.spewing', t: 'spewing', def: 'really annoyed or disappointed', ejemplo: "I'm spewing I missed the game.", nota: 'Literally: vomiting.', uso: 'casual' },
      { id: 'au.oz.devo', t: 'devo', def: 'devastated', ejemplo: 'They ran out of pies. Devo.', uso: 'slangy' },
      { id: 'au.oz.crook', t: 'crook', def: 'sick, ill', ejemplo: "I'm feeling a bit crook.", nota: '“Go crook at someone” = get angry with them.', uso: 'casual' },
      { id: 'au.oz.stuffed', t: 'stuffed / knackered', def: 'exhausted', ejemplo: "Can't come tonight, I'm absolutely stuffed.", uso: 'casual' },
      { id: 'au.oz.hectic', t: 'hectic', def: 'intense, crazy (good or bad)', ejemplo: 'That storm last night was hectic.', uso: 'slangy' },
      { id: 'au.oz.whinge', t: 'whinge', def: 'complain (annoyingly)', ejemplo: 'Stop whingeing and get on with it.', uso: 'everyday' },
      { id: 'au.oz.spit-the-dummy', t: 'spit the dummy', def: 'lose your temper, throw a tantrum', ejemplo: 'He spat the dummy when they changed the roster.', nota: 'A dummy = a pacifier.', uso: 'casual' },
      { id: 'au.oz.taking-the-piss', t: 'take the piss', def: 'mock, joke around; take unfair advantage', ejemplo: "Relax, I'm just taking the piss.", nota: '“That price is taking the piss” = it’s outrageous.', uso: 'casual' },
      { id: 'au.oz.have-a-go', t: 'have a go (at)', def: "try; or criticise someone", ejemplo: 'Have a go! / He had a go at me for being late.', uso: 'everyday' },
      { id: 'au.oz.up-yourself', t: 'up yourself', def: 'arrogant, full of yourself', ejemplo: "She's a bit up herself.", uso: 'casual' },
      { id: 'au.oz.ripper', t: 'ripper', def: 'excellent', ejemplo: 'You little ripper!', nota: 'Still heard, but old-school. Mostly older people, or said ironically.', uso: 'dated' },
      { id: 'au.oz.fair-dinkum', t: 'fair dinkum', def: 'genuine, true; “seriously?”', ejemplo: 'Fair dinkum? He actually said that?', nota: 'Mostly older speakers, or said ironically.', uso: 'dated' },
      { id: 'au.oz.crikey', t: 'crikey / strewth', def: 'expressions of surprise', ejemplo: 'Crikey, look at the size of that spider.', nota: 'Tourist cliché. Saying them unironically marks you as an outsider.', uso: 'dated' },
      { id: 'au.oz.gday', t: "g'day", def: 'hello', ejemplo: "G'day, how ya going?", nota: '“Hey” or “How ya going” are more common with younger people. “G’day mate” from a foreigner can sound like a parody.', uso: 'casual' }
    ],
    'Watch out': [
      { id: 'au.oz.pissed', t: 'pissed', def: 'drunk (NOT angry)', ejemplo: 'He was too pissed to drive.', nota: 'Angry = “pissed off”. “I was so pissed” in AU = I was so drunk.', uso: 'crude' },
      { id: 'au.oz.barrack', t: 'barrack for', def: 'support (a team)', ejemplo: 'Who do you barrack for?', nota: 'Never say you “root for” a team: “root” in AU = have sex (crude). “Rooted” = exhausted or broken.', uso: 'everyday' },
      { id: 'au.oz.fanny', t: 'fanny', def: 'female genitals (crude), NOT your backside', ejemplo: 'A US “fanny pack” is a “bum bag” here.', uso: 'crude' },
      { id: 'au.oz.rubber', t: 'rubber', def: 'eraser', ejemplo: 'Can I borrow your rubber?', nota: 'Totally innocent in an Aussie school. In the US it means condom.', uso: 'everyday' },
      { id: 'au.oz.entree', t: 'entrée', def: 'starter / appetiser', ejemplo: "We'll share the calamari as an entrée.", nota: 'In the US an entrée is the main course. In AU the main is the “main”.', uso: 'everyday' },
      { id: 'au.oz.thongs', t: 'thongs', def: 'flip-flops', ejemplo: "Don't forget your thongs for the beach.", nota: 'Footwear, not underwear.', uso: 'everyday' },
      { id: 'au.oz.durry', t: 'durry', def: 'cigarette', ejemplo: 'He’s out the back having a durry.', uso: 'slangy' },
      { id: 'au.oz.us-me', t: '“us” = me', def: 'casual “us” meaning “me”', ejemplo: 'Give us a hand? Pass us the sauce.', nota: 'Very common in AU/UK casual speech. There’s only one person.', uso: 'casual' }
    ]
  },

  /* ¿Qué quiere decir? */
  contexto: [
    { id: 'au.oz.ctx.schooner', pregunta: '“Keen for a schooner after work?”', correcta: 'Do you want to go for a beer after work?', distractores: ['Are you good at sailing?', 'Will you pay for the beers after work?'] },
    { id: 'au.oz.ctx.yeah-nah', pregunta: "“Yeah nah, I'm right, thanks.”", correcta: "No thanks, I'm fine.", distractores: ['Yes please.', "I'm not sure yet."] },
    { id: 'au.oz.ctx.nah-yeah', pregunta: '“Nah yeah, I reckon that’s a good idea.”', correcta: 'Yes, I think it’s a good idea.', distractores: ["No, it's a bad idea.", "I'm not sure."] },
    { id: 'au.oz.ctx.shout', pregunta: '“It’s my shout.”', correcta: "I'm paying.", distractores: ["It's my turn to talk.", "I'll call you."] },
    { id: 'au.oz.ctx.plate', pregunta: '“Can you bring a plate?”', correcta: 'Bring some food to share.', distractores: ['Bring your own plate to eat from.', 'Bring cutlery and plates.'] },
    { id: 'au.oz.ctx.chockers', pregunta: '“The servo was chockers.”', correcta: 'The petrol station was packed.', distractores: ['The petrol station was closed.', 'The petrol station had run out of fuel.'] },
    { id: 'au.oz.ctx.sickie', pregunta: '“He chucked a sickie on Friday.”', correcta: 'He took Friday off pretending to be sick.', distractores: ['He vomited on Friday.', 'He quit his job on Friday.'] },
    { id: 'au.oz.ctx.flat-out', pregunta: '“She’s flat out at the moment.”', correcta: "She's extremely busy right now.", distractores: ["She's lying down exhausted.", "She's out of money."] },
    { id: 'au.oz.ctx.crook', pregunta: "“I'm feeling a bit crook.”", correcta: "I'm feeling a bit sick.", distractores: ["I'm feeling dishonest.", "I'm feeling broke."] },
    { id: 'au.oz.ctx.sook', pregunta: '“Don’t be such a sook.”', correcta: 'Stop sulking / being a crybaby.', distractores: ["Don't be so lazy.", "Don't be so arrogant."] },
    { id: 'au.oz.ctx.up-himself', pregunta: '“He’s a bit up himself.”', correcta: "He's arrogant.", distractores: ["He's in a good mood.", "He's a bit drunk."] },
    { id: 'au.oz.ctx.had-a-go', pregunta: '“He had a go at me for being late.”', correcta: 'He criticised me for being late.', distractores: ['He tried to be late too.', 'He laughed at me for being late.'] },
    { id: 'au.oz.ctx.spewing', pregunta: "“I'm spewing I missed the game.”", correcta: "I'm really annoyed I missed it.", distractores: ['I was sick during the game.', "I'm glad I missed it."] },
    { id: 'au.oz.ctx.shell-be-right', pregunta: "“She'll be right.”", correcta: "It'll be fine, don't worry.", distractores: ["She's going to be correct.", "She'll arrive soon."] },
    { id: 'au.oz.ctx.too-easy', pregunta: 'You ask a favour and your colleague says: “Too easy.”', correcta: 'Sure, no problem.', distractores: ['That’s too easy for me, ask someone else.', "You're underestimating the job."] },
    { id: 'au.oz.ctx.halves', pregunta: '“Let’s go halves on the rego.”', correcta: "Let's split the car registration 50/50.", distractores: ['Let’s pay the rent in two instalments.', 'Let’s register for half a year.'] },
    { id: 'au.oz.ctx.woop-woop', pregunta: '“They live out woop woop.”', correcta: 'They live in the middle of nowhere.', distractores: ['They live by the beach.', 'They live in a rough area.'] },
    { id: 'au.oz.ctx.pass-us', pregunta: '“Pass us the tomato sauce?”', correcta: 'Pass me the ketchup?', distractores: ['Pass the ketchup to all of us?', 'Pass us the pasta sauce?'], tip: 'Casual “us” often means “me”.' },
    { id: 'au.oz.ctx.on-the-piss', pregunta: '“He’s been on the piss all arvo.”', correcta: "He's been drinking all afternoon.", distractores: ["He's been annoyed all afternoon.", "He's been mocking people all afternoon."] },
    { id: 'au.oz.ctx.root-for', pregunta: 'Why do Aussies smile when a foreigner says “I root for the Knights”?', correcta: '“Root” means have sex in AU. Say “barrack for”.', distractores: ['The Knights are a bad team.', 'It sounds too formal.'] }
  ],

  /* ¿Qué dirías? */
  responder: [
    { id: 'au.oz.resp.thanks-door', pregunta: 'Someone thanks you for holding the door.', correcta: 'No worries.', distractores: ['Of nothing.', 'With pleasure, mate.'], tip: '“With pleasure” = Spanish “con gusto”. Not wrong, but stiff here. “Of nothing” = calque of “de nada”.' },
    { id: 'au.oz.resp.how-going', pregunta: 'A stranger at the bus stop: “How ya going?”', correcta: 'Good thanks, you?', distractores: ["I'm going to the city.", 'Fine, thank you, and you?'], tip: 'The textbook reply sounds stiff. Keep it short.' },
    { id: 'au.oz.resp.leaving', pregunta: "You're leaving a friend's party.", correcta: 'Right, I might head off. Thanks for having me!', distractores: ["I'm going to go out now.", 'I retire for the evening.'] },
    { id: 'au.oz.resp.another-beer', pregunta: '“Want another beer?” You don’t.', correcta: "Nah, I'm right, thanks.", distractores: ["No, I don't want.", 'I prefer not, thank you.'], tip: '“I’m right” / “I’m good” = I don’t need anything.' },
    { id: 'au.oz.resp.colleague-sorry', pregunta: 'Your colleague apologises for a small mistake.', correcta: 'No dramas, happens to everyone.', distractores: ['I forgive you.', 'It is not a problem for me.'] },
    { id: 'au.oz.resp.my-round', pregunta: "It's your turn to buy at the pub.", correcta: 'My shout. What are you having?', distractores: ['I invite you.', 'I will pay the drinks.'], tip: '“I invite you” = calque of “te invito”. In AU it’s your shout.' },
    { id: 'au.oz.resp.got-job', pregunta: 'Your mate got the job.', correcta: 'Good on ya, mate! Stoked for you.', distractores: ['Congratulations for your achievement.', "I'm very content for you."], tip: '“Content” = satisfied (formal). Spanish “contento” = happy.' },
    { id: 'au.oz.resp.weekend-fun', pregunta: 'How was the beach day? It was great.', correcta: 'So good. We had heaps of fun.', distractores: ['It was very funny.', 'We had a lot of funny.'], tip: '“Funny” = makes you laugh. Spanish “divertido” = fun.' },
    { id: 'au.oz.resp.crowded', pregunta: 'Describe a packed concert.', correcta: 'It was absolutely chockers.', distractores: ['It was full of people very much.', 'There was too much people.'] },
    { id: 'au.oz.resp.cancel', pregunta: 'You need to cancel on your mate tonight.', correcta: "Sorry mate, gonna have to bail tonight. I'm stuffed.", distractores: ['I must cancel our appointment.', 'I cannot assist tonight.'], tip: '“Appointment” is for doctors. “Assist” = help (Spanish “asistir” = attend).' },
    { id: 'au.oz.resp.bumped', pregunta: 'Someone bumps into you and says “Oh, sorry!”', correcta: "You're right!", distractores: ['I forgive you.', 'Be careful.'], tip: '“You’re right / you’re alright” = no harm done. Very Aussie.' },
    { id: 'au.oz.resp.paying', pregunta: 'Your mate says: “I’ll grab this one.”', correcta: "Cheers, mate. I'll get the next one.", distractores: ['No, I pay.', 'Thank you very much for inviting me.'] }
  ],

  /* Escuchar: se oye y no se lee (si hay voz). */
  escucha: [
    { id: 'au.oz.oir.arvo-storm', pregunta: "Reckon we'll make it before the arvo storm?", correcta: "Do you think we'll get there before this afternoon's storm?", distractores: ['Did you hear about the storm last night?', 'Should we wait for the storm to pass?'] },
    { id: 'au.oz.oir.coldie', pregunta: 'Grab us a coldie from the esky, would ya?', correcta: 'Get me a cold beer from the cooler.', distractores: ['Put the drinks in the fridge.', 'Grab some ice for the drinks.'] },
    { id: 'au.oz.oir.bottle-o', pregunta: "I'm off to the bottle-o, need anything?", correcta: "I'm going to the liquor store.", distractores: ["I'm taking the bottles out.", "I'm going to the recycling centre."] },
    { id: 'au.oz.oir.bridge', pregunta: 'Mate, the traffic on the bridge was chockers.', correcta: 'The traffic was really heavy.', distractores: ['The bridge was closed.', 'There was an accident on the bridge.'] },
    { id: 'au.oz.oir.dag', pregunta: "He's a bit of a dag, but he's a good bloke.", correcta: "He's a bit dorky, but he's a good guy.", distractores: ["He's a bit rude, but he's a good guy.", "He's a bit lazy, but he's a good worker."] },
    { id: 'au.oz.oir.stuffed', pregunta: "Can't come tonight, I'm absolutely stuffed.", correcta: "I'm exhausted.", distractores: ["I've eaten too much.", "I'm busy."] },
    { id: 'au.oz.oir.barbie', pregunta: "We're having a barbie Sunday arvo. Bring a plate.", correcta: 'BBQ on Sunday afternoon. Bring food to share.', distractores: ['BBQ on Sunday morning. Bring your own plate.', 'Dinner party on Sunday. Bring wine.'] },
    { id: 'au.oz.oir.knights', pregunta: 'Did you see the footy? The Knights were robbed!', correcta: 'The Newcastle team lost unfairly.', distractores: ['Someone broke into the stadium.', 'The Knights won easily.'] },
    { id: 'au.oz.oir.smoko', pregunta: "No dramas, I'll sort it out after smoko.", correcta: "No problem, I'll fix it after the break.", distractores: ["No problem, I'll fix it after work.", "It's not urgent, I'll do it tomorrow."] },
    { id: 'au.oz.oir.u-ey', pregunta: 'I chucked a U-ey at the servo.', correcta: 'I did a U-turn at the petrol station.', distractores: ['I threw up at the petrol station.', 'I got petrol and left.'] },
    { id: 'au.oz.oir.woop-woop', pregunta: "Yeah nah, I'm not keen on driving out to woop woop.", correcta: "I don't want to drive somewhere really remote.", distractores: ["I'd love to drive somewhere remote.", "I don't have a car."] },
    { id: 'au.oz.oir.legend', pregunta: 'Thanks heaps for the lift, legend!', correcta: 'Thanks a lot for the ride.', distractores: ['Thanks for helping me lift that.', 'Thanks for the great story.'] },
    { id: 'au.oz.oir.rounds', pregunta: 'My shout. Schooners all round?', correcta: "I'm buying. A beer for everyone?", distractores: ["Let's sail around the bay.", 'Can someone else pay this round?'] },
    { id: 'au.oz.oir.flat-out', pregunta: "Sorry I haven't texted back, I've been flat out.", correcta: "I've been really busy.", distractores: ["I've been sick in bed.", 'My phone was flat (out of battery).'] }
  ],

  chuleta: [
    { titulo: 'Yeah nah / nah yeah', html: '<p class="note">The last word is the answer. The first one just shows you heard.</p><ul><li><b>Yeah nah</b> = no (politely). “Yeah nah, I’m right.”</li><li><b>Nah yeah</b> = yes. “Nah yeah, sounds good.”</li><li><b>Yeah nah yeah</b> = yes, after some thought. Seriously.</li></ul>' },
    { titulo: 'Shortening everything', html: '<table><tr><th>-o</th><th>-ie / -y</th></tr><tr><td>arvo, servo, rego, ambo, garbo, bottle-o, smoko, journo</td><td>brekkie, barbie, sunnies, tradie, firie, mozzie, rellie, pressie, Chrissie</td></tr></table><p class="note" style="margin:0">Names too: Gary → Gazza, Sharon → Shazza, David → Davo, Jonathan → Jono.</p>' },
    { titulo: 'Understatement & irony', html: '<ul><li><b>“Not bad”</b> often means great. <b>“A bit of rain”</b> might be a flood.</li><li>Humour is dry and self-deprecating. Bragging kills it (tall poppy syndrome).</li><li><b>“That’s not ideal”</b> = this is bad.</li></ul>' },
    { titulo: 'Banter & taking the piss', html: '<p class="note" style="margin:0">Mates insult each other affectionately. If they give you a hard time, it usually means you’re in. Take it well and give a bit back, but gently. Never punch down.</p>' },
    { titulo: 'Swearing', html: '<p class="note" style="margin:0">More relaxed than in the US. “Bloody” is mild; “shit” is everyday. Some mates use the c-word affectionately. As a non-native, <b>don’t</b>: it’s very easy to get wrong.</p>' },
    { titulo: 'Shouts & rounds', html: '<p class="note" style="margin:0">In a group at the pub, everyone takes turns buying a round (“my shout”). Leaving before your shout, or always skipping it, is noticed and remembered.</p>' },
    { titulo: 'The sound', html: '<ul><li>Non-rhotic: no “r” after vowels. <b>car</b> ≈ “cah”, <b>later</b> ≈ “lay-tah”.</li><li>“day” slides towards “die”; “mate” ≈ “mite”.</li><li>Rising intonation at the end of statements is common. It doesn’t mean it’s a question.</li><li>Place names are swallowed: Melbourne ≈ “MEL-bn”, Brisbane ≈ “BRIZ-bn”, Cairns ≈ “Cans”.</li></ul>' }
  ],

  pestanas: [
    { id: 'cards', nombre: 'Cards', bloques: [{ drill: 'flashcards', nota: 'Tags: <span class="tag tag-everyday">everyday</span> everyone says it · <span class="tag tag-casual">casual</span> · <span class="tag tag-slangy">slangy</span> younger/more slangy · <span class="tag tag-regional">regional</span> · <span class="tag tag-crude">crude ⚠</span> · <span class="tag">dated / cliché</span> understand it, don’t use it.' }] },
    { id: 'meaning', nombre: 'Meaning', bloques: [{ drill: 'opciones', fuente: 'contexto', h2: 'What do they mean?', puntuar: true, decirPregunta: true }] },
    { id: 'respond', nombre: 'What’d you say?', bloques: [{ drill: 'opciones', fuente: 'responder', h2: 'What would a local say?', nota: 'Pick the most natural reply. The tips flag the Spanish calques.', puntuar: true, decirRespuesta: true }] },
    { id: 'listen', nombre: '🎧 Listen', bloques: [{ drill: 'opciones', fuente: 'escucha', soloAudio: true, h2: 'Listen and pick the meaning', nota: 'Tap 🔊 again to hear it slower. Switch the accent at the top (🇦🇺 Aussie / 🇺🇸 American) to hear the same lines in the other accent.', puntuar: true }] },
    { id: 'culture', nombre: 'Culture', bloques: [{ drill: 'chuleta' }] }
  ]
};
