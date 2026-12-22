/* Inglés C2 · AU ↔ US (extra desde 2026-12-22, cuando el inglés pasó a americano): entender
   las palabras australianas y saber su equivalente americano (vocabulario y ortografía).
   Ítems de vocabulario: t = palabra australiana, us = la americana, def = us
   (el drill «pares» usa t/us). ids: au.us.* — nunca renumerar. */
MODULOS['en-03-us-au'] = {
  idioma: 'en',
  prefijo: 'au.us',
  orden: 1,                 // extra: después de los mazos de inglés americano
  nombreCorto: 'Extra · AU ↔ US',
  titulo: 'AU ↔ US',
  subtitulo: 'Extra: the Aussie words you’ll hear, and the American word you’d use.',

  vocabulario: {
    'Clothes & kids': [
      { id: 'au.us.jumper', t: 'jumper', us: 'sweater', def: 'sweater', ejemplo: 'Bring a jumper, it gets cold at night.' },
      { id: 'au.us.thongs', t: 'thongs', us: 'flip-flops', def: 'flip-flops', ejemplo: 'Thongs, boardies and a singlet: dressed for the day.', nota: 'Footwear, not underwear.' },
      { id: 'au.us.singlet', t: 'singlet', us: 'tank top', def: 'tank top' },
      { id: 'au.us.trackies', t: 'trackies', us: 'sweatpants', def: 'sweatpants', ejemplo: 'Sunday is a trackies day.' },
      { id: 'au.us.joggers', t: 'joggers / runners', us: 'sneakers', def: 'sneakers', nota: '“Joggers” in NSW and Qld (Newcastle included); “runners” in Victoria.' },
      { id: 'au.us.swimmers', t: 'swimmers / cossie', us: 'swimsuit', def: 'swimsuit', nota: 'NSW: swimmers or cossie. Qld: togs. Vic/SA/WA: bathers.' },
      { id: 'au.us.boardies', t: 'boardies', us: 'board shorts', def: 'board shorts' },
      { id: 'au.us.bum-bag', t: 'bum bag', us: 'fanny pack', def: 'fanny pack', nota: '“Fanny” is crude in AU. Avoid.' },
      { id: 'au.us.dressing-gown', t: 'dressing gown', us: 'bathrobe', def: 'bathrobe' },
      { id: 'au.us.nappy', t: 'nappy', us: 'diaper', def: 'diaper' },
      { id: 'au.us.dummy', t: 'dummy', us: 'pacifier', def: 'pacifier', nota: 'Hence “spit the dummy” = throw a tantrum.' },
      { id: 'au.us.pram', t: 'pram', us: 'stroller', def: 'stroller' },
      { id: 'au.us.cot', t: 'cot', us: 'crib', def: 'crib' }
    ],
    'Food': [
      { id: 'au.us.capsicum', t: 'capsicum', us: 'bell pepper', def: 'bell pepper' },
      { id: 'au.us.rockmelon', t: 'rockmelon', us: 'cantaloupe', def: 'cantaloupe' },
      { id: 'au.us.coriander', t: 'coriander', us: 'cilantro', def: 'cilantro' },
      { id: 'au.us.prawns', t: 'prawns', us: 'shrimp', def: 'shrimp' },
      { id: 'au.us.lollies', t: 'lollies', us: 'candy', def: 'candy' },
      { id: 'au.us.biscuit', t: 'biscuit / bikkie', us: 'cookie', def: 'cookie', nota: 'An American “biscuit” is closer to a scone.' },
      { id: 'au.us.hot-chips', t: 'hot chips', us: 'fries', def: 'fries', nota: '“Chips” alone can mean either fries or crisps. “Hot” makes it clear.' },
      { id: 'au.us.chips', t: 'chips (packet)', us: 'potato chips', def: 'potato chips' },
      { id: 'au.us.tomato-sauce', t: 'tomato sauce', us: 'ketchup', def: 'ketchup' },
      { id: 'au.us.mince', t: 'mince', us: 'ground beef', def: 'ground beef' },
      { id: 'au.us.fairy-floss', t: 'fairy floss', us: 'cotton candy', def: 'cotton candy' },
      { id: 'au.us.icy-pole', t: 'icy pole', us: 'popsicle', def: 'popsicle' },
      { id: 'au.us.entree', t: 'entrée', us: 'appetizer', def: 'appetizer', nota: 'The trap: a US entrée is a main course. In AU you order an entrée, then a main.' },
      { id: 'au.us.takeaway', t: 'takeaway', us: 'takeout', def: 'takeout' },
      { id: 'au.us.bill', t: 'the bill', us: 'the check', def: 'the check', ejemplo: 'Could we get the bill, please?' },
      { id: 'au.us.serviette', t: 'serviette', us: 'napkin', def: 'napkin', nota: '“Napkin” is understood too.' }
    ],
    'Home': [
      { id: 'au.us.unit', t: 'unit / flat', us: 'apartment', def: 'apartment', nota: '“Unit” is the most Australian. “Apartment” is used for newer, fancier blocks.' },
      { id: 'au.us.doona', t: 'doona', us: 'comforter', def: 'comforter' },
      { id: 'au.us.tap', t: 'tap', us: 'faucet', def: 'faucet' },
      { id: 'au.us.bin', t: 'bin', us: 'trash can', def: 'trash can', ejemplo: 'Bin night is Tuesday.', nota: 'Which bin goes out which week is a genuine household topic.' },
      { id: 'au.us.rubbish', t: 'rubbish', us: 'garbage', def: 'garbage', nota: 'Also: “That’s rubbish!” = that’s nonsense.' },
      { id: 'au.us.bench', t: 'benchtop / bench', us: 'countertop', def: 'countertop' },
      { id: 'au.us.lounge', t: 'lounge room', us: 'living room', def: 'living room', nota: 'And the sofa is often “the lounge”.' },
      { id: 'au.us.power-point', t: 'power point', us: 'outlet', def: 'outlet' },
      { id: 'au.us.torch', t: 'torch', us: 'flashlight', def: 'flashlight' },
      { id: 'au.us.gumboots', t: 'gumboots', us: 'rubber boots', def: 'rubber boots' },
      { id: 'au.us.esky', t: 'esky', us: 'cooler', def: 'cooler' },
      { id: 'au.us.manchester', t: 'manchester', us: 'bed linen', def: 'bed linen', nota: 'A real section name in Aussie department stores.' },
      { id: 'au.us.real-estate', t: 'real estate agent', us: 'realtor', def: 'realtor', ejemplo: 'The real estate called about the inspection.', nota: 'People also just say “the real estate” for the agency.' }
    ],
    'Driving': [
      { id: 'au.us.ute', t: 'ute', us: 'pickup truck', def: 'pickup truck' },
      { id: 'au.us.petrol', t: 'petrol', us: 'gas', def: 'gas' },
      { id: 'au.us.servo', t: 'servo', us: 'gas station', def: 'gas station' },
      { id: 'au.us.boot', t: 'boot', us: 'trunk', def: 'trunk' },
      { id: 'au.us.bonnet', t: 'bonnet', us: 'hood', def: 'hood' },
      { id: 'au.us.windscreen', t: 'windscreen', us: 'windshield', def: 'windshield' },
      { id: 'au.us.indicator', t: 'indicator / blinker', us: 'turn signal', def: 'turn signal' },
      { id: 'au.us.footpath', t: 'footpath', us: 'sidewalk', def: 'sidewalk' },
      { id: 'au.us.car-park', t: 'car park', us: 'parking lot', def: 'parking lot' },
      { id: 'au.us.roundabout', t: 'roundabout', us: 'traffic circle', def: 'traffic circle' },
      { id: 'au.us.give-way', t: 'give way', us: 'yield', def: 'yield' },
      { id: 'au.us.bitumen', t: 'bitumen', us: 'asphalt', def: 'asphalt', nota: '“The bitumen” = the sealed road (vs a dirt road).' },
      { id: 'au.us.hire-car', t: 'hire car', us: 'rental car', def: 'rental car' }
    ],
    'Daily life': [
      { id: 'au.us.mobile', t: 'mobile', us: 'cell phone', def: 'cell phone' },
      { id: 'au.us.uni', t: 'uni', us: 'college', def: 'college', nota: 'In AU “college” can mean a private high school or a residential hall at uni.' },
      { id: 'au.us.tafe', t: 'TAFE', us: 'community college (vocational)', def: 'community college (vocational)' },
      { id: 'au.us.holiday', t: 'holiday / hols', us: 'vacation', def: 'vacation' },
      { id: 'au.us.queue', t: 'queue', us: 'line', def: 'line', ejemplo: 'The queue was out the door.' },
      { id: 'au.us.chemist', t: 'chemist', us: 'drugstore', def: 'drugstore', nota: 'Also: “pharmacy”.' },
      { id: 'au.us.gp', t: 'GP', us: 'family doctor', def: 'family doctor' },
      { id: 'au.us.maths', t: 'maths', us: 'math', def: 'math' },
      { id: 'au.us.mum', t: 'mum', us: 'mom', def: 'mom' },
      { id: 'au.us.full-stop', t: 'full stop', us: 'period (.)', def: 'period (.)' },
      { id: 'au.us.zed', t: 'zed', us: 'zee (the letter Z)', def: 'zee (the letter Z)' },
      { id: 'au.us.rubber', t: 'rubber', us: 'eraser', def: 'eraser' },
      { id: 'au.us.texta', t: 'texta', us: 'marker (felt-tip)', def: 'marker (felt-tip)' },
      { id: 'au.us.biro', t: 'biro', us: 'ballpoint pen', def: 'ballpoint pen' },
      { id: 'au.us.super', t: 'super', us: '401(k) / retirement fund', def: '401(k) / retirement fund', nota: 'Superannuation: your employer pays a percentage of your salary into it. Check it on every payslip.' },
      { id: 'au.us.doctors-certificate', t: "doctor's certificate / med cert", us: "doctor's note", def: "doctor's note" }
    ]
  },

  /* Ortografía australiana (sigue al británico… casi siempre). */
  ortografia: [
    { id: 'au.us.sp.colour', pregunta: 'My favourite ___ is green.', sub: 'colour / color', correcta: 'colour', distractores: ['color'], tip: 'AU follows British -our: colour, favour, neighbour, labour. Famous exception: the Australian <b>Labor</b> Party.' },
    { id: 'au.us.sp.organise', pregunta: "I'll ___ the meeting.", correcta: 'organise', distractores: ['organize'], tip: '-ise is standard in AU: organise, realise, apologise.' },
    { id: 'au.us.sp.centre', pregunta: 'The shopping ___ closes at 9.', correcta: 'centre', distractores: ['center'], tip: '-re: centre, metre, theatre, litre.' },
    { id: 'au.us.sp.travelled', pregunta: 'We ___ around the country.', correcta: 'travelled', distractores: ['traveled'], tip: 'Double l: travelled, cancelled, labelled, modelling.' },
    { id: 'au.us.sp.program', pregunta: 'A TV ___ / a computer ___', correcta: 'program', distractores: ['programme'], tip: 'Trap: unlike the UK, Australian standard is <b>program</b> for everything.' },
    { id: 'au.us.sp.licence', pregunta: "Can I see your driver's ___?", sub: 'noun', correcta: 'licence', distractores: ['license'], tip: 'Noun = licence; verb = license (“licensed venue”).' },
    { id: 'au.us.sp.practise', pregunta: 'I need to ___ my presentation.', sub: 'verb', correcta: 'practise', distractores: ['practice'], tip: 'Verb = practise; noun = practice (“a medical practice”).' },
    { id: 'au.us.sp.defence', pregunta: 'The Department of ___', correcta: 'Defence', distractores: ['Defense'], tip: '-ence: defence, offence, licence.' },
    { id: 'au.us.sp.analyse', pregunta: "Let's ___ the data.", correcta: 'analyse', distractores: ['analyze'] },
    { id: 'au.us.sp.cheque', pregunta: 'Can I pay by ___?', correcta: 'cheque', distractores: ['check'] },
    { id: 'au.us.sp.tyre', pregunta: 'I got a flat ___.', correcta: 'tyre', distractores: ['tire'] },
    { id: 'au.us.sp.kerb', pregunta: 'Park close to the ___.', correcta: 'kerb', distractores: ['curb'] },
    { id: 'au.us.sp.jewellery', pregunta: 'She sells handmade ___.', correcta: 'jewellery', distractores: ['jewelry'] },
    { id: 'au.us.sp.aluminium', pregunta: 'Wrap it in ___ foil.', correcta: 'aluminium', distractores: ['aluminum'], tip: 'Also pronounced differently: al-u-MIN-i-um.' },
    { id: 'au.us.sp.grey', pregunta: 'A ___ sky.', correcta: 'grey', distractores: ['gray'] },
    { id: 'au.us.sp.mould', pregunta: "There's ___ in the bathroom.", correcta: 'mould', distractores: ['mold'], tip: 'A real topic in rentals: mould is the classic complaint in a damp unit.' },
    { id: 'au.us.sp.enrol', pregunta: 'I need to ___ at uni by Friday.', correcta: 'enrol', distractores: ['enroll'], tip: 'enrol, enrolment, fulfil, instalment: one l.' },
    { id: 'au.us.sp.pyjamas', pregunta: 'Still in my ___ at noon.', correcta: 'pyjamas', distractores: ['pajamas'] }
  ],

  pestanas: [
    { id: 'cards', nombre: 'Cards', bloques: [{ drill: 'flashcards', nota: 'Front: the Aussie word you’ll hear. Back: the American word you’d use.' }] },
    { id: 'match', nombre: 'Match', bloques: [{ drill: 'pares', h2: 'US ↔ AU', nota: 'Switch direction with the chips.' }] },
    { id: 'spelling', nombre: 'Spelling', bloques: [{ drill: 'opciones', fuente: 'ortografia', h2: 'Australian spelling', nota: 'Just to recognize it: you write American (color, organize, center). Aussies and Brits write it this way.', puntuar: true }] }
  ]
};
