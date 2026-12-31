/* Inglés C2 · Accent & flow: la meta actual (desde 2026-12-30) es la PRONUNCIACIÓN y la fluidez.
   Acento de referencia: General American, en su versión del Oeste (California): sin marcas regionales.
   Modelo de shadowing: Jim Halpert (The Office). Arthur Morgan (Red Dead Redemption 2) = capricho.
   Los monólogos son ORIGINALES, escritos al estilo del personaje: no copiar guiones reales (derechos).
   ids: en.acc.* — salen de la posición (ver pronunciacion.js): añadir frases y pares solo al final. */
MODULOS['en-00-accent'] = {
  idioma: 'en',
  prefijo: 'en.acc',
  nombreCorto: '🎬 Accent',
  titulo: 'Accent & flow',
  subtitulo: 'Sound American. Whole sentences, out loud.',

  shadowing: [
    { id: 'en.acc.sh.mug', emo: '☕', corto: 'The mug', titulo: 'The mug', quien: 'Jim Halpert style · deadpan, straight to camera', lineas: [
      ['So I *bring* my own *mug* to work. | *Nothing* special.', 'so I BRING my own MUG tuh work. NUTH’n special'],
      ['And every *Mon*day | it’s_on *some*body_else’s *desk*.', 'an’ evry MUN-day it-sahn SUM-buddy-elsez DESK'],
      ['*Same* guy. | *Every* time.', 'SAME guy. EV-ry time'],
      ['And I *could* say something. | I’m_an_a*dult*. | A*dults* do that.', 'an’ I KUD say sum’n. I’m-un-uh-DULT. uh-DULTS do that'],
      ['In*stead*, | I *bought*_him | the_exact *same* mug.', 'in-STED, I BOT’m thee-ig-zact SAME mug'],
      ['So now he’s got_a *spare*, | and_I’ve got_a *prob*lem.', 'so now he’s gotta SPAIR, an-I’ve gotta PRAH-blum']
    ] },
    { id: 'en.acc.sh.meeting', emo: '📊', corto: 'The meeting', titulo: 'The meeting', quien: 'Jim Halpert style · tired, amused', lineas: [
      ['We just had_a *two*-hour *meet*ing | about_how we have too many *meet*ings.', 'we just hadda TOO-our MEE-ding abow-how we have too many MEE-dingz'],
      ['There was_a *slide*. | It just said, | “*Why* are we *here*?”', 'there wuz-uh SLIDE. it just sed, WHY-er we HERE'],
      ['Which, | *hon*estly? | *Great* question.', 'which, AH-nist-lee? GRAY(t) KWES-chun'],
      ['No_one *an*swered it. | We just kind_of *looked* at_it.', 'no-wun AN-serd it. we just kinda LOOK-tad-it'],
      ['And then we *sched*uled | a *follow*-up.', 'an’ then we SKEH-joold uh FAH-low-up'],
      ['It’s_on *Thurs*day. | I’m_*bring*ing *snacks*.', 'it-sahn THERZ-day. I’m BRING-ing SNAX']
    ] },
    { id: 'en.acc.sh.gym', emo: '🏋️', corto: 'The gym', titulo: 'The gym', quien: 'Jim Halpert style · mock pride', lineas: [
      ['I *joined* a gym in *Jan*uary, | like_*every*body.', 'I JOIND uh jim in JAN-yoo-airy, like EV-ry-buddy'],
      ['And I *went*. | I wanna be *clear* about that. | I *went*.', 'an-I WENT. I wanna be KLEER abow-that. I WENT'],
      ['*Once*.', 'WUNSS'],
      ['The *guy* at the *desk* | *still* waves at me.', 'thuh GUY at thuh DESK STILL wayvz at me'],
      ['Which is *nice*, | ex*cept* | he works at the *gro*cery store now.', 'which iz NICE, ik-SEPT he werks at thuh GROH-shree store now'],
      ['So_I’m *pay*ing *for*ty bucks a month | to get *waved* at | in the *ce*real aisle.', 'so I’m PAY-ing FOR-dy bucks uh month duh ged WAYVD at in thuh SEER-ee-ul I’ll']
    ] },
    { id: 'en.acc.sh.wifi', emo: '📶', corto: 'The Wi-Fi', titulo: 'The Wi-Fi', quien: 'Jim Halpert style · building to the punchline', lineas: [
      ['My *neigh*bor | *changed* his Wi-Fi name.', 'my NAY-ber CHAYNJD iz WHY-fy name'],
      ['It *used* to be “Dave’s *House*.” | *Per*fectly normal.', 'it YOOSS-tuh be DAYVZ HOWSS. PER-fik-lee NOR-mul'],
      ['*Now* it’s | “I can *hear* you *sing*ing.”', 'NOW it’s I-k’n HEER you SING-ing'],
      ['And I don’t *know* any *oth*er Daves, | so_I *have* to assume | that’s for *me*.', 'an’ I don’ NO any UH-ther DAYVZ, so I HAF-tuh-suhm that’s fer ME'],
      ['So I *changed* mine | to “Any re*quests*?”', 'so I CHAYNJD mine to EN-ee ruh-KWESTS'],
      ['He *wants* | *coun*try music. | So that’s_a *hard* no.', 'he WAHNTS KUN-tree myoo-zik. so that-suh HARD no']
    ] },
    { id: 'en.acc.sh.outlaw', emo: '🤠', corto: 'The outlaw', titulo: 'The outlaw (just for fun)', quien: 'Arthur Morgan style · slow, low, gravelly', lineas: [
      ['Well, | I ain’t a *smart* man.', 'wayull, ah ain’t uh SMART mayun'],
      ['But_I *know* a bad i*dea* | when_I’m *rid*in’ with_one.', 'but ah NO uh bad ah-DEE-uh when ahm RAHD’n with wun'],
      ['*That* horse | don’t *like* me. | And_I *res*pect that.', 'THAT horss don’ LAHK me. an’ ah riz-PECT that'],
      ['We *ride* till *night*, | we make *camp*, | and we *don’t* talk about_it.', 'we RAHD till NAHT, we make KAMP, an’ we DOHN talk about it'],
      ['I’ve been *called* | a lot_of *things*, partner. | *Pa*tient | ain’t one of_’em.', 'ahv bin KAWLD uh lodda THANGZ, pard-ner. PAY-shunt ain’t wun uv’m']
    ] }
  ],

  sonidos: [
    { id: 'en.acc.s.ship', nombre: 'ship / sheep', como: '<b>sheep</b>: smile, long and tight, like Spanish <i>i</i>. <b>ship</b>: relax everything. It’s short and lazy, halfway to <i>e</i>. Spanish only has the first one.',
      pares: [['ship', 'sheep'], ['sit', 'seat'], ['chip', 'cheap'], ['hit', 'heat'], ['slip', 'sleep'], ['bit', 'beat'], ['fill', 'feel']],
      frases: [['*This* is the *cheap*est *ship* I’ve ever *seen*.', 'THISS iz thuh CHEE-pist SHIP I’ve ever SEEN'], ['She *still* *feels* a little *sick*.', 'she STILL FEELZ uh liddle SIK'], ['*Pick* a *seat* and *sit*.', 'PIK uh SEET n SIT']] },
    { id: 'en.acc.s.cat', nombre: 'cat / cut', como: '<b>cat</b>: jaw down AND lips wide, like a bored teenager saying “aaa”. <b>cut</b>: mouth barely open, zero effort. Neither one is Spanish <i>a</i>.',
      pares: [['cat', 'cut'], ['bag', 'bug'], ['ran', 'run'], ['cap', 'cup'], ['match', 'much'], ['mad', 'mud'], ['fan', 'fun']],
      frases: [['That was *so* much *fun*, | I’m not even *mad*.', 'that wuz SO much FUN, I’m nod even MAD'], ['The *cat* *ran* under the *truck*.', 'thuh KAT RAN under thuh TRUK'], ['*Grab* a *cup*, | *not* a *can*.', 'GRAB uh KUP, NOT uh KAN']] },
    { id: 'en.acc.s.bad', nombre: 'bad / bed', como: '<b>bed</b> is close to Spanish <i>e</i>. For <b>bad</b>, start there and drop your jaw. It’s also longer: baaad.',
      pares: [['bad', 'bed'], ['sat', 'set'], ['man', 'men'], ['pan', 'pen'], ['dad', 'dead'], ['sand', 'send'], ['laughed', 'left']],
      frases: [['My *dad* *said* it wasn’t that *bad*.', 'my DAD SED it wuzn’ that BAD'], ['The *men* *left* the *bags* in the *van*.', 'thuh MEN LEFT thuh BAGZ in thuh VAN'], ['I’m *glad* you *went* to *bed*.', 'I’m GLAD you WENT tuh BED']] },
    { id: 'en.acc.s.cot', nombre: 'hot / hut', como: '<b>hot</b>: open wide, like at the dentist: “ahh”. No rounded lips: it’s not Spanish <i>o</i>. <b>hut</b>: the lazy one again.',
      pares: [['hot', 'hut'], ['not', 'nut'], ['lock', 'luck'], ['shot', 'shut'], ['boss', 'bus'], ['cop', 'cup'], ['dock', 'duck']],
      frases: [['My *boss* *got* off the *bus*.', 'my BAHSS GAHD off thuh BUS'], ['*Lots* of *luck* with the *lock*.', 'LAHTS uh LUK with thuh LAHK'], ['It’s *not* *hot*, | it’s *love*ly.', 'it’s NAHT HAHT, it’s LUV-lee']] },
    { id: 'en.acc.s.er', nombre: 'work / walk', como: 'The <b>er</b> sound has no vowel in it: pull your tongue back, don’t let it touch anything, and growl. <b>work, bird, her, first, nurse</b> are all the same sound. It’s the most American sound there is.',
      pares: [['work', 'walk'], ['fur', 'four'], ['heard', 'hard'], ['hurt', 'heart'], ['shirt', 'short'], ['bird', 'board'], ['burn', 'barn']],
      frases: [['I *heard* her *first* day of *work* was the *worst*.', 'I HERD er FERST day uh WERK wuz thuh WERST'], ['The *nurse* *worked* on *Thurs*day.', 'thuh NERSS WERKT ahn THERZ-day'], ['I’m *sure* the *bur*ger | was *worth* it.', 'I’m SHER thuh BER-ger wuz WERTH it']] },
    { id: 'en.acc.s.pull', nombre: 'pull / pool', como: '<b>pool</b>: kiss lips, long. <b>pull</b>: loose lips, short. Same lazy trick as ship and sheep.',
      pares: [['pull', 'pool'], ['full', 'fool'], ['look', 'Luke'], ['soot', 'suit']],
      frases: [['*Look* at that *pool*. | It’s *full*.', 'LUUK at that POOL. it’s FUUL'], ['You *should* put the *book* in your *room*.', 'you SHUD puut thuh BUUK in yer ROOM'], ['He *took* the *food* and *stood* there.', 'he TUUK thuh FOOD n STUUD there']] },
    { id: 'en.acc.s.bv', nombre: 'b / v', como: '<b>v</b>: top teeth on your bottom lip, and buzz. You should feel it tickle. <b>b</b>: both lips fully closed, then pop. In Spanish they’re the same letter with two names. Not here.',
      pares: [['berry', 'very'], ['boat', 'vote'], ['ban', 'van'], ['best', 'vest'], ['bet', 'vet'], ['curb', 'curve']],
      frases: [['I’m *ver*y *bus*y this *Val*entine’s Day.', 'I’m VER-ee BIZ-ee this VAL-in-tynz day'], ['*Ev*erybody *loves* *Bev*.', 'EV-ry-buddy LUVZ BEV'], ['We’ve *nev*er *vis*ited the *vil*lage.', 'weev NEV-er VIZ-ih-did thuh VIL-ij']] },
    { id: 'en.acc.s.yj', nombre: 'yet / jet', como: '<b>y</b>: tongue touches nothing, it glides. <b>j</b>: tongue hits the roof first, like “d + zh”. Spanish <i>yo</i> floats between the two, so <i>yes</i> comes out as <i>jess</i>. Start <b>yes</b> with a tiny “ee”: ee-yes.',
      pares: [['yet', 'jet'], ['yellow', 'Jello'], ['yam', 'jam'], ['year', 'jeer'], ['mayor', 'major']],
      frases: [['*Yes*, | *you* did it *yes*terday.', 'ee-YES, YOO did it YES-ter-day'], ['*Jess* isn’t here *yet*.', 'JESS iznt here YET'], ['*You* should *join* us this *year*.', 'YOO should JOYN us this YEER']] },
    { id: 'en.acc.s.sz', nombre: 'ice / eyes', como: 'Put your fingers on your throat. <b>s</b> hisses, <b>z</b> vibrates. Most final S’s are really Z: <b>is, was, does, plays, friends, because</b>. And the vowel before a Z is longer.',
      pares: [['ice', 'eyes'], ['price', 'prize'], ['bus', 'buzz'], ['place', 'plays'], ['rice', 'rise'], ['peace', 'peas'], ['sip', 'zip']],
      frases: [['He *al*ways *plays* with his *friends*.', 'he AHL-wayz PLAYZ with iz FRENDZ'], ['It *was* *eas*y be*cause* of *Liz*.', 'it WUZ EE-zee buh-KUZ uh LIZ'], ['*Close* your *eyes*, | the *price* is a sur*prise*.', 'KLOHZ yer EYZ, thuh PRISE iz uh ser-PRIZE']] },
    { id: 'en.acc.s.shch', nombre: 'share / chair', como: '<b>sh</b> is a stream: you can hold it forever (shhhh). <b>ch</b> is a pop: it stops the air first.',
      pares: [['share', 'chair'], ['shoes', 'choose'], ['wash', 'watch'], ['cash', 'catch'], ['ship', 'chip'], ['sheet', 'cheat']],
      frases: [['*Show* me which *shoes* you’d *choose*.', 'SHOH me which SHOOZ you’d CHOOZ'], ['She *cashed* the *check* | and *washed* the *dish*es.', 'she KASHT thuh CHEK n WAHSHT thuh DISH-iz'], ['*Share* the *chair*, | don’t *chase* the *sheep*.', 'SHAIR thuh CHAIR, don’ CHAYSS thuh SHEEP']] },
    { id: 'en.acc.s.th', nombre: 'th / t · d', como: 'Tip of the tongue between your teeth, and blow. <b>think, three, thanks</b>: just air. <b>this, they, breathe</b>: with voice. The tongue has to come out: check it in a mirror.',
      pares: [['three', 'tree'], ['thank', 'tank'], ['thought', 'taught'], ['they', 'day'], ['then', 'den'], ['breathe', 'breed']],
      frases: [['I *think* | that’s the *third* one *this* month.', 'I THINK that’s thuh THERD wun THISS munth'], ['*Thanks*, | but *they* thought of *ev*erything.', 'THANKS, but THAY thod-uv EV-ry-thing'], ['My *broth*er’s *birth*day is the *thir*tieth.', 'my BRUH-therz BERTH-day iz thuh THER-dee-ith']] },
    { id: 'en.acc.s.ng', nombre: 'win / wing', como: '<b>n</b>: tongue tip behind your teeth. <b>ng</b>: the back of your tongue does it and nothing touches the front. In Spanish, a final <i>n</i> often slides into <i>ng</i>: keep the tip up in <b>win, fun, ten</b>.',
      pares: [['win', 'wing'], ['thin', 'thing'], ['ran', 'rang'], ['sun', 'sung'], ['ban', 'bang']],
      frases: [['*Come* on *in*, | the *phone* *rang*.', 'KUM ahn IN, thuh FOHN RANG'], ['It’s the *one* *thing* I can *win*.', 'it’s thuh WUN THING I-k’n WIN'], ['*Some*one *sang* in the *sun*.', 'SUM-wun SANG in thuh SUN']] },
    { id: 'en.acc.s.can', nombre: 'can / can’t', como: 'Nobody hears the T. <b>can</b> is tiny (k’n) and the verb gets the punch: I k’n <b>GO</b>. <b>can’t</b> gets the punch itself: I <b>CAN(t)</b> go. If you stress “can”, people hear “can’t”.',
      pares: [['I can do it.', 'I can’t do it.'], ['She can come.', 'She can’t come.'], ['We can wait.', 'We can’t wait.'], ['You can tell.', 'You can’t tell.']],
      frases: [['I can *do* it, | I just *can’t* do it *now*.', 'I-k’n DO it, I just KAN(t) do it NOW'], ['*Can* you hear me? | I *can’t* hear *you*.', 'k’n-yuh HEER me? I KAN(t) hear YOO']] }
  ],

  flow: [
    { id: 'en.acc.f.flap', nombre: 'Soft T', regla: 'Between vowels, American <b>T</b> turns into a quick tap: the <b>r in Spanish “pero”</b>. You already have this sound! <b>water</b> = wah-rer, <b>city</b> = si-ry. It works between words too: <b>get it</b> = ge-rit.', items: [
      ['Can I *get*_a *bot*tle_of *wa*ter?', 'k’n I GEDDA BAH-dle-uh WAH-der'],
      ['*Put*_it_on the *ta*ble.', 'PUUD-id-ahn thuh TAY-bul'],
      ['I *bought*_it_in the *cit*y.', 'I BAH-did-in thuh SID-ee'],
      ['*What*_are you *wait*ing for?', 'WUH-der you WAY-ding for'],
      ['It’s *get*ting a *lit*tle *bet*ter.', 'it’s GED-ing uh LID-dle BED-der'],
      ['*Not*_at_*all*. | *Let*_it *go*.', 'nah-dad-AHL. LED-it GO'],
      ['We *ought*_to *meet*_up *lat*er.', 'we AHDDA MEED-up LAY-der']] },
    { id: 'en.acc.f.gonna', nombre: 'Gonna & co.', regla: 'Small words shrink so the big ones can shine: <b>going to</b> → gonna, <b>want to</b> → wanna, <b>got to</b> → gotta, <b>have to</b> → hafta, <b>let me</b> → lemme, <b>kind of</b> → kinda, <b>don’t know</b> → dunno. Not sloppy: it’s how everyone talks, bosses included.', items: [
      ['I’m gonna *grab* some *lunch*. | You wanna *come*?', 'I’m gunna GRAB s’m LUNCH. yuh wanna KUM'],
      ['I gotta *get* outta here.', 'I godda GED oudda here'],
      ['Lemme *think* about it.', 'lemme THINK abowd-it'],
      ['What are you gonna *do* about it?', 'whuddaya gunna DO abowd-it'],
      ['I should’ve *told* you.', 'I shudda TOLD-juh'],
      ['It’s kinda *hard* to explain.', 'it’s kinda HARD duh-ik-SPLAYN'],
      ['I dunno, | I’d hafta *check*.', 'I d’no, I’d hafta CHEK'],
      ['Whaddaya *mean*, | you *sold* it?', 'whuddaya MEEN, yuh SOLD it']] },
    { id: 'en.acc.f.link', nombre: 'Glue words', regla: 'Don’t stop between words. If one ends in a consonant and the next starts with a vowel, move the consonant over: <b>pick it up</b> = pi-ki-tup. Spanish does this too: <i>los otros</i> = lo-so-tros.', items: [
      ['*Pick*_it_*up*.', 'PIK-id-UP'],
      ['*Turn*_it_*off* | and come_*in*side.', 'TER-nid-OFF n kum-IN-side'],
      ['He’s_*al*ways | *one*_of_us.', 'heez AHL-wayz WUN-uv-us'],
      ['An_*hour*_and_a *half*.', 'uh-NOW-ern-duh HAF'],
      ['*Look*_at_*all*_of_it.', 'LUUK-ad-AHL-uv-it'],
      ['*Did* you eat *yet*?', 'DIJ-uh eet YET'],
      ['*Would* you mind if_I *sat* here?', 'WUUD-juh mind if-I SAT here']] },
    { id: 'en.acc.f.h', nombre: 'Lost H', regla: '<b>he, him, his, her, have</b> lose their H in the middle of a sentence: <b>tell him</b> = tellim. At the start of a sentence, the H stays.', items: [
      ['*Tell*_him I *called*.', 'TELL-im I KAHLD'],
      ['*What*_did_he *say*?', 'WUD-ee SAY'],
      ['*Give*_her a *break*.', 'GIV-er uh BRAYK'],
      ['I *think*_he’s *lost*_his *keys*.', 'I THINK-eez LAHST-iz KEEZ'],
      ['*Is*_he *com*ing or not?', 'IZ-ee KUM-ing er NAH(t)'],
      ['You *should*_have *seen*_him.', 'you SHUD-uv SEEN-im']] },
    { id: 'en.acc.f.stop', nombre: 'Swallowed T', regla: 'At the end of a word, or before N, the T isn’t released: you just stop the air in your throat. <b>right</b> = rai(t), <b>button</b> = buh’n, <b>important</b> = im-por’nt. A crisp T there sounds foreign.', items: [
      ['*Right*. | *Great*. | *Got* it.', 'RYE(t). GRAY(t). GAHD it'],
      ['*Wait* a *min*ute. | That’s *not* right.', 'WAYD uh MIN-i(t). that’s NAH(t) rye(t)'],
      ['It’s im*por*tant. | I’m *cer*tain.', 'it’s im-POR’nt. I’m SER’n'],
      ['There’s a *but*ton on the *cur*tain.', 'there’z uh BUH’n ahn thuh KER’n'],
      ['I *can’t* *eat* that *much*.', 'I KAN(t) EE(t) tha(t) MUCH']] }
  ],

  ritmo: [
    { id: 'en.acc.r.beat', nombre: 'The beat', regla: 'Spanish gives every syllable the same time. English gives time only to the <b>important words</b> and squeezes the rest. Clap on the bold ones: these four take about the same time to say, even though they get longer.', items: [
      ['*Dogs* | *chase* | *cats*.', 'DOGS… CHASE… CATS'],
      ['The *dogs* | *chase* the | *cats*.', 'thuh DOGS… CHASE thuh… CATS'],
      ['The *dogs* have been | *chas*ing the | *cats*.', 'thuh DOGS uv bin… CHASE-ing thuh… CATS'],
      ['The *dogs* could have been | *chas*ing some_of the | *cats*.', 'thuh DOGS kudda bin… CHASE-ing summa thuh… CATS']] },
    { id: 'en.acc.r.move', nombre: 'Move the punch', regla: 'Same words, different meaning: the stressed word carries the message. Say the sentence, hear what it implies.', items: [
      ['*I* didn’t say he stole it.', '→ somebody else said it'],
      ['I didn’t *say* he stole it.', '→ I hinted at it'],
      ['I didn’t say *he* stole it.', '→ it was someone else'],
      ['I didn’t say he *stole* it.', '→ maybe he borrowed it'],
      ['I didn’t say he stole *it*.', '→ he stole something else']] },
    { id: 'en.acc.r.words', nombre: 'Tricky words', regla: 'Words that even C2 speakers from Latin America get wrong. Most have <b>fewer syllables</b> than the spelling suggests.', items: [
      ['This *couch* is so *com*fortable.', 'KUMF-ter-bul (3 syllables)'],
      ['My *clothes* are still *wet*.', 'KLOHZ (one syllable, like “close”)'],
      ['We’re de*ter*mined to *fin*ish.', 'dee-TER-mind (not “mined”)'],
      ['An *in*teresting *cho*colate.', 'IN-tris-ting CHAHK-lit'],
      ['*Wednes*day, | *not* *Tues*day.', 'WENZ-day, NAHT TOOZ-day'],
      ['She *works* for the *gov*ernment.', 'GUV-er-mint'],
      ['It’s *ac*tually a *veg*etable.', 'AK-shlee uh VEJ-tuh-bul'],
      ['The re*ceipt* for the *sal*mon.', 'ruh-SEET fer thuh SAM-un (no P, no L)'],
      ['I’m *work*ing on my pronunci*a*tion.', 'pruh-NUN-see-AY-shun (not “pronoun”)'],
      ['*Iron* the *is*land shirt.', 'EYE-ern thee EYE-lund shert'],
      ['He de*vel*oped a de*ter*gent.', 'duh-VEL-upt uh duh-TER-jint'],
      ['A *hier*archy in the *jew*elry business.', 'HIRE-ar-kee, JOOL-ree']] },
    { id: 'en.acc.r.nv', nombre: 'Record / record', regla: 'Two-syllable twins: the <b>noun</b> punches the first half, the <b>verb</b> punches the second.', items: [
      ['Re*cord* a new *re*cord.', 'ruh-KORD… REK-erd'],
      ['They pro*test* at every *pro*test.', 'pruh-TEST… PROH-test'],
      ['We im*port* those *im*ports.', 'im-PORT… IM-ports'],
      ['I ob*ject* to that *ob*ject.', 'ub-JEKT… AHB-jikt'],
      ['She pre*sent*ed me with a *pres*ent.', 'pruh-ZEN-tid… PREZ-int']] }
  ],

  pegamento: ['So basically…', 'The thing is…', 'And I’m like…', 'Long story short…', 'Which, honestly…', 'Anyway…', 'It turns out…', 'I mean…', 'At that point…', 'You know what I mean?', 'The funny thing is…', 'Next thing you know…'],
  temas: [
    { id: 'en.acc.t.annoyed', t: 'A tiny thing that annoyed you this week', pasos: ['Set the scene: where, who', 'What happened (do the voices!)', 'What you wish you’d said'] },
    { id: 'en.acc.t.trip', t: 'A trip that went wrong', pasos: ['The plan', 'The moment it fell apart', 'How it ended, and what you’d do now'] },
    { id: 'en.acc.t.food', t: 'Convince me to try a Peruvian dish', pasos: ['What it is, no fancy words', 'Your first memory of it', 'Why I can’t leave without trying it'] },
    { id: 'en.acc.t.movie', t: 'A movie or show you’d defend to the death', pasos: ['What it’s about, in one line', 'The scene that got you', 'Why the haters are wrong'] },
    { id: 'en.acc.t.friend', t: 'Your funniest friend', pasos: ['How you met', 'One story that sums them up', 'What you’ve learned from them'] },
    { id: 'en.acc.t.learn', t: 'Something you taught yourself', pasos: ['Why you started', 'The part that was frustrating', 'Where you are now'] },
    { id: 'en.acc.t.opinion', t: 'An unpopular opinion you actually hold', pasos: ['Say it straight', 'Your best argument', 'What the other side gets right'] },
    { id: 'en.acc.t.day', t: 'Your perfect day off', pasos: ['The morning, hour by hour', 'Who’s there', 'How it ends'] },
    { id: 'en.acc.t.culture', t: 'A culture shock you’ve lived through', pasos: ['What you expected', 'What actually happened', 'What you do differently now'] },
    { id: 'en.acc.t.job', t: 'Explain what you do to a ten-year-old', pasos: ['The simple version', 'The boring part', 'The part you’d do for free'] }
  ],

  chuleta: [
    { titulo: '🗓 Ten minutes a day', html: '<ul><li><b>2 min · Sounds</b>: one pair a day. The one that gets you.</li><li><b>5 min · Shadowing</b>: one piece for the <b>whole week</b>. Bored of it = it’s working.</li><li><b>3 min · Talk</b>: one topic, or just round 3.</li></ul><p class="note" style="margin:8px 0 0">Sundays: record the same piece and keep the audio. Compare with the one from a month ago, not with yesterday’s.</p>' },
    { titulo: '🎬 Who to copy: Jim Halpert', html: '<p><b>The Office (US).</b> He talks straight to the camera, alone, in short dry sentences: made for shadowing. Neutral American, no regional accent, everyday words, and the humor lives in the <b>pauses and the melody</b>.</p><p class="note" style="margin:8px 0 0">The voice in this app is your iPhone’s, not his, and these pieces are written in his style (they’re not lines from the show). Use them to train, then do the real thing: find a <a href="https://www.youtube.com/results?search_query=jim+halpert+talking+heads" target="_blank" rel="noopener">clip of Jim’s talking heads</a>, pick 15 seconds, type the lines into <b>Shadowing → ✍️ Yours</b>, and shadow the clip at 0.75 speed first.</p>' },
    { titulo: '🤠 And Arthur Morgan?', html: '<p>Great for fun, not as a base. It’s a slow Old West drawl: put on all day, it sounds like a costume. But it’s a great workout: it teaches you to <b>slow down</b> and drop your pitch.</p><ul><li><b>I, my, ride</b> → ah, mah, rahd</li><li><b>-ing</b> → -in’ (ridin’)</li><li>Stretch the stressed vowel: <b>well</b> → way-ull</li></ul>' },
    { titulo: '🌴 Why the West Coast accent', html: '<p>It’s the easiest one to land: it’s basically neutral American, and it has <b>one vowel less</b> to learn. In most of California, <b>cot</b> and <b>caught</b>, <b>Don</b> and <b>Dawn</b> sound the same: always the open “ah”.</p>' },
    { titulo: '🎯 The five that give you away', html: '<ol><li>The strong Spanish <b>R</b>. Never tap or roll it at the start of a word: start <b>red</b> with rounded lips, tongue floating.</li><li><b>e</b> before S: it’s <b>school</b>, not eschool. Hold the hiss: sssschool.</li><li>Every syllable the same length. Squeeze the small words.</li><li>Final consonants that vanish: <b>worl(d), jus(t), frien(ds)</b>. Hook them onto the next word.</li><li><b>ship/sheep</b>. Yes, still.</li></ol>' }
  ],

  pestanas: [
    { id: 'shadow', nombre: '🎬 Shadowing', bloques: [{ drill: 'shadowing' }] },
    { id: 'sounds', nombre: '👂 Sounds', bloques: [{ drill: 'sonidos' }] },
    { id: 'flow', nombre: '🔗 Flow', bloques: [{ drill: 'decir', fuente: 'flow' }] },
    { id: 'rhythm', nombre: '🥁 Rhythm', bloques: [{ drill: 'decir', fuente: 'ritmo' }] },
    { id: 'talk', nombre: '⏱ Talk', bloques: [{ drill: 'fluidez', h2: 'Same story, less time', nota: 'Tell it three times: 2:00, 1:30, 1:00. The words are already there, so your mouth can speed up.' }] },
    { id: 'plan', nombre: 'Game plan', bloques: [{ drill: 'chuleta' }] }
  ]
};
/* Para «Items: ~n» en Progress: frases y pares de las listas anidadas. */
(function (m) {
  var n = 0;
  m.shadowing.forEach(function (p) { n += p.lineas.length - 1; });
  m.sonidos.forEach(function (s) { n += s.pares.length + s.frases.length - 1; });
  m.flow.concat(m.ritmo).forEach(function (g) { n += g.items.length - 1; });
  m.itemsExtra = n;
})(MODULOS['en-00-accent']);
