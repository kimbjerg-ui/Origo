// Øvebord · Kapitel V: Hofte og knæ. Plancher: Gray's Anatomy (1918), offentligt domæne.
Object.assign(OB.PLANCHER, {
  g235: { t: 'Os coxae, udvendig flade', d: 'Ilium, ischium og pubis mødes i acetabulum.' },
  g241: { t: 'Bækkenet', d: 'De to os coxae og os sacrum danner en ring.' },
  g244: { t: 'Femur forfra', d: 'Caput, collum, trochanter major og minor og condylerne.' },
  g245: { t: 'Femur bagfra', d: 'Linea aspera, hvor adduktorerne og vasti hæfter.' },
  g255: { t: 'Patella forfra', d: 'Kroppens største sesamknogle, indlejret i quadricepssenen.' },
  g319: { t: 'Bækkenets ledbånd forfra', d: 'Ledbåndene om SI-leddet og symphysis pubica.' },
  g320: { t: 'Bækkenets ledbånd bagfra', d: 'Lig. sacrotuberale og sacrospinale.' },
  g321: { t: 'Symphysis pubica i snit', d: 'En fibrobruskskive forbinder de to pubisknogler.' },
  g339: { t: 'Hofteleddet forfra', d: 'Lig. iliofemorale, det stærkeste ledbånd i kroppen.' },
  g340: { t: 'Hofteleddet bagfra', d: 'Lig. ischiofemorale snor sig om collum femoris.' },
  g342: { t: 'Hofteleddet åbnet', d: 'Labrum acetabuli og lig. capitis femoris.' },
  g430: { t: 'Lårets forside', d: 'Sartorius, quadriceps og adduktorerne.' },
  g430p: { t: 'M. iliopsoas', d: 'Den kraftigste hoftefleksor, fra lænden og fossa iliaca til trochanter minor.' },
  g433: { t: 'Lårets medialside', d: 'Adduktorerne fra os pubis til linea aspera.' },
  g434: { t: 'Balden og lårets bagside', d: 'Gluteus maximus og hamstrings.' },
  g436: { t: 'M. obturatorius externus', d: 'En af de dybe udadrotatorer.' },
  g346: { t: 'Knæleddet bagfra', d: 'Kapslen og de bageste ledbånd.' },
  g347: { t: 'Knæleddet åbnet forfra', d: 'Korsbåndene krydser hinanden midt i leddet.' },
  g348: { t: 'Knæleddet bagfra med korsbånd', d: 'Det bageste korsbånd set bagfra.' },
  g349: { t: 'Tibias top med menisker', d: 'Den mediale menisk er C-formet, den laterale næsten rund.' },
  g350: { t: 'Knæleddet i sagittalsnit', d: 'Patella, fedtpuden og bursaerne.' },
  g822: { t: 'Plan over plexus lumbalis', d: 'Rødderne L1–L4 og deres grene.' },
  g823: { t: 'Plexus lumbalis på plads', d: 'N. femoralis og n. obturatorius kommer frem ved m. psoas.' },
  g827: { t: 'Benets nerver forfra', d: 'N. femoralis og n. obturatorius.' },
  g828: { t: 'Plan over plexus sacralis', d: 'Rødderne L4–S4 og n. ischiadicus.' },
  g832: { t: 'Benets nerver bagfra', d: 'N. ischiadicus deler sig i n. tibialis og n. peroneus communis.' },
  g610: { t: 'Lyskens lymfeknuder', d: 'Benets lymfe samles i lysken.' }
});

Object.assign(OB.MUSKLER, {
  ilio: { n: 'M. iliopsoas', g: 'Hoftens muskler', o: 'Psoas: corpora og processus transversi T12–L4. Iliacus: fossa iliaca', i: 'Trochanter minor', inn: 'Plexus lumbalis og n. femoralis', rod: 'L1–L3', f: 'Den kraftigste hoftefleksor. Psoas stabiliserer også lænden.' },
  gmax: { n: 'M. gluteus maximus', g: 'Hoftens muskler', o: 'Bagsiden af ilium, os sacrum, os coccygis og lig. sacrotuberale', i: 'Tuberositas glutea og tractus iliotibialis', inn: 'N. gluteus inferior', rod: 'L5–S2', f: 'Ekstenderer og udadroterer hoften. Arbejder hårdt, når du rejser dig eller går på trapper.' },
  gmed: { n: 'M. gluteus medius', g: 'Hoftens muskler', o: 'Udvendige flade af ilium', i: 'Trochanter major, lateralt', inn: 'N. gluteus superior', rod: 'L4–S1', f: 'Abducerer hoften og holder bækkenet vandret, når du står på ét ben.' },
  gmin: { n: 'M. gluteus minimus', g: 'Hoftens muskler', o: 'Udvendige flade af ilium, under medius', i: 'Trochanter major, fortil', inn: 'N. gluteus superior', rod: 'L4–S1', f: 'Abducerer og indadroterer hoften. Stabiliserer bækkenet.' },
  tfl: { n: 'M. tensor fasciae latae', g: 'Hoftens muskler', o: 'Spina iliaca anterior superior (SIAS)', i: 'Tractus iliotibialis til tibias laterale condyl', inn: 'N. gluteus superior', rod: 'L4–S1', f: 'Flekterer, abducerer og indadroterer hoften og strammer tractus iliotibialis.' },
  pir: { n: 'M. piriformis', g: 'Hoftens muskler', o: 'Forsiden af os sacrum', i: 'Spidsen af trochanter major', inn: 'N. ad m. piriformem', rod: 'S1–S2', f: 'Udadroterer hoften. N. ischiadicus løber lige under den.' },
  gem: { n: 'Mm. gemelli', g: 'Hoftens muskler', o: 'Spina ischiadica og tuber ischiadicum', i: 'Trochanter major sammen med obturatorius internus', inn: 'Plexus sacralis', rod: 'L4–S2', f: 'Udadroterer hoften.' },
  obtint: { n: 'M. obturatorius internus', g: 'Hoftens muskler', o: 'Indersiden af membrana obturatoria', i: 'Trochanter major, medialt', inn: 'N. ad m. obturatorium internum', rod: 'L5–S2', f: 'Udadroterer hoften og holder caput femoris i acetabulum.' },
  obtext: { n: 'M. obturatorius externus', g: 'Hoftens muskler', o: 'Ydersiden af membrana obturatoria', i: 'Fossa trochanterica', inn: 'N. obturatorius', rod: 'L3–L4', f: 'Udadroterer hoften.' },
  qf: { n: 'M. quadratus femoris', g: 'Hoftens muskler', o: 'Tuber ischiadicum, lateralt', i: 'Crista intertrochanterica', inn: 'N. ad m. quadratum femoris', rod: 'L4–S1', f: 'Udadroterer hoften.' },
  pect: { n: 'M. pectineus', g: 'Lårets muskler', o: 'Pecten ossis pubis', i: 'Linea pectinea femoris', inn: 'N. femoralis (evt. også n. obturatorius)', rod: 'L2–L3', f: 'Adducerer og flekterer hoften.' },
  addl: { n: 'M. adductor longus', g: 'Lårets muskler', o: 'Os pubis, under tuberculum pubicum', i: 'Linea aspera, midterste tredjedel', inn: 'N. obturatorius', rod: 'L2–L4', f: 'Adducerer hoften.' },
  addb: { n: 'M. adductor brevis', g: 'Lårets muskler', o: 'Ramus inferior ossis pubis', i: 'Linea aspera, øverste del', inn: 'N. obturatorius', rod: 'L2–L4', f: 'Adducerer hoften.' },
  addm: { n: 'M. adductor magnus', g: 'Lårets muskler', o: 'Os pubis, ramus ossis ischii og tuber ischiadicum', i: 'Linea aspera og tuberculum adductorium', inn: 'N. obturatorius og n. ischiadicus', rod: 'L2–L4', f: 'Adducerer hoften. Den bageste del ekstenderer også.' },
  grac: { n: 'M. gracilis', g: 'Lårets muskler', o: 'Ramus inferior ossis pubis', i: 'Pes anserinus', inn: 'N. obturatorius', rod: 'L2–L3', f: 'Adducerer hoften og flekterer og indadroterer knæet.' },
  sart: { n: 'M. sartorius', g: 'Lårets muskler', o: 'Spina iliaca anterior superior (SIAS)', i: 'Pes anserinus', inn: 'N. femoralis', rod: 'L2–L3', f: 'Flekterer, abducerer og udadroterer hoften og flekterer knæet: skrædderstilling.' },
  rf: { n: 'M. rectus femoris', g: 'Lårets muskler', o: 'Spina iliaca anterior inferior (SIAI)', i: 'Tuberositas tibiae via patella og lig. patellae', inn: 'N. femoralis', rod: 'L2–L4', f: 'Ekstenderer knæet og flekterer hoften. Den eneste del af quadriceps over to led.' },
  vasti: { n: 'Mm. vasti', g: 'Lårets muskler', o: 'Femurs skaft og linea aspera', i: 'Tuberositas tibiae via patella og lig. patellae', inn: 'N. femoralis', rod: 'L2–L4', f: 'Ekstenderer knæet. Vastus medialis styrer patella.' },
  bf: { n: 'M. biceps femoris', g: 'Lårets muskler', o: 'Caput longum: tuber ischiadicum. Caput breve: linea aspera', i: 'Caput fibulae', inn: 'N. ischiadicus', rod: 'L5–S2', f: 'Flekterer og udadroterer knæet. Caput longum ekstenderer hoften.' },
  st: { n: 'M. semitendinosus', g: 'Lårets muskler', o: 'Tuber ischiadicum', i: 'Pes anserinus', inn: 'N. ischiadicus (tibialdelen)', rod: 'L5–S2', f: 'Flekterer og indadroterer knæet og ekstenderer hoften.' },
  sm: { n: 'M. semimembranosus', g: 'Lårets muskler', o: 'Tuber ischiadicum', i: 'Bagsiden af tibias mediale condyl', inn: 'N. ischiadicus (tibialdelen)', rod: 'L5–S2', f: 'Flekterer og indadroterer knæet og ekstenderer hoften.' },
  pop: { n: 'M. popliteus', g: 'Knæets muskler', o: 'Femurs laterale condyl', i: 'Bagsiden af proksimale tibia', inn: 'N. tibialis', rod: 'L4–S1', f: 'Låser det strakte knæ op ved at indadrotere tibia.' }
});

Object.assign(OB.KNOGLER, {
  b_oscoxae: { n: 'Os coxae', da: 'Hofteben', punkter: ['Crista iliaca', 'Spina iliaca anterior superior (SIAS)', 'Spina iliaca anterior inferior (SIAI)', 'Spina iliaca posterior superior (SIPS)', 'Acetabulum', 'Tuber ischiadicum', 'Foramen obturatum', 'Symphysis pubica', 'Tuberculum pubicum'] },
  b_femur: { n: 'Femur', da: 'Lårben', punkter: ['Caput femoris', 'Collum femoris', 'Trochanter major', 'Trochanter minor', 'Linea aspera', 'Condylus medialis og lateralis', 'Epicondylus medialis og lateralis', 'Tuberculum adductorium'] },
  b_patella: { n: 'Patella', da: 'Knæskal', punkter: ['Basis', 'Apex', 'Facies articularis'] },
  b_tibia: { n: 'Tibia', da: 'Skinneben', punkter: ['Condylus medialis og lateralis', 'Tuberositas tibiae', 'Eminentia intercondylaris', 'Margo anterior (skinnebenskanten)', 'Malleolus medialis'] }
});

Object.assign(OB.NERVER, {
  fe: { n: 'N. femoralis', rod: 'L2–L4', fra: 'Plexus lumbalis', til: 'Quadriceps, sartorius, iliacus og pectineus. Huden på lårets forside og via n. saphenus underbenets medialside.', note: 'Går under lig. inguinale lateralt for a. femoralis.' },
  ob: { n: 'N. obturatorius', rod: 'L2–L4', fra: 'Plexus lumbalis', til: 'Adduktorerne og gracilis. Et lille hudområde på lårets medialside.', note: 'Løber gennem foramen obturatum.' },
  cfl: { n: 'N. cutaneus femoris lateralis', rod: 'L2–L3', fra: 'Plexus lumbalis', til: 'Huden på lårets lateralside.', note: 'Kan klemmes ved SIAS og give brændende smerter på låret (meralgia paraesthetica).' },
  gs: { n: 'N. gluteus superior', rod: 'L4–S1', fra: 'Plexus sacralis', til: 'Gluteus medius, gluteus minimus og tensor fasciae latae.', note: 'Skade giver Trendelenburgs tegn.' },
  gi: { n: 'N. gluteus inferior', rod: 'L5–S2', fra: 'Plexus sacralis', til: 'Gluteus maximus.', note: '' },
  is: { n: 'N. ischiadicus', rod: 'L4–S3', fra: 'Plexus sacralis', til: 'Hamstrings og en del af adductor magnus. Via sine grene hele underbenet og foden.', note: 'Kroppens tykkeste nerve. Går ud under piriformis og deler sig over knæhasen i n. tibialis og n. peroneus communis.' }
});

const LEG = ['ilio', 'gmax', 'gmed', 'gmin', 'tfl', 'pir', 'gem', 'obtint', 'obtext', 'qf', 'pect', 'addl', 'addb', 'addm', 'grac', 'sart', 'rf', 'vasti', 'bf', 'st', 'sm', 'pop', 'gas', 'sol', 'b_oscoxae', 'b_ossacrum', 'b_vertebraelumbales', 'b_femur', 'b_patella', 'b_tibia', 'b_fibula'];
const LEGB = ['b_oscoxae', 'b_ossacrum', 'b_vertebraelumbales', 'b_femur', 'b_patella', 'b_tibia', 'b_fibula'];

OB.LEKTIONER.hofte = [
  {
    nr: 'I', titel: 'Bækkenet og hofteleddet', min: 10,
    intro: 'Hoften er et dybt kugleled, der skal bære kroppens vægt. Her er stabilitet vigtigere end bevægelighed, det omvendte af skulderen.',
    tredje: { vis: LEGB, fokus: ['b_oscoxae', 'b_femur'], frame: ['b_oscoxae', 'b_ossacrum', 'b_femur'], view: 'front' },
    plancher: ['g241', 'g235', 'g244', 'g339', 'g340', 'g342', 'g319', 'g321'],
    afsnit: [
      { h: 'Bækkenringen', p: '<p>Hvert <b>os coxae</b> er tre knogler, der er vokset sammen i acetabulum: <b>ilium</b> foroven, <b>ischium</b> bagtil og nedad og <b>pubis</b> fortil. De to os coxae mødes fortil i <b>symphysis pubica</b> og bagtil i de to <b>SI-led</b> mod os sacrum. Tilsammen er de en ring, der fører vægten fra columna ned i benene.</p>' },
      { h: 'Femur', p: '<p>Caput femoris sidder på <b>collum femoris</b>, der danner en vinkel på omkring 125° med skaftet. Collum peger også lidt fremad (anteversion, normalt ca. 10–15°). Lateralt sidder <b>trochanter major</b>, hvor gluteerne hæfter, og medialt <b>trochanter minor</b>, hvor iliopsoas hæfter. Bagpå løber <b>linea aspera</b>.</p>' },
      { h: 'Hofteleddet', p: '<p>Et kugleled med tre akser. Acetabulum er dybt og gøres dybere af <b>labrum acetabuli</b>. Tre kraftige ledbånd snor sig om collum: <b>lig. iliofemorale</b> (Y-formet og kroppens stærkeste), <b>lig. pubofemorale</b> og <b>lig. ischiofemorale</b>. De strammes alle i ekstension, så du kan stå oprejst uden at bruge ret meget muskelkraft.</p>' },
      { h: 'Bevægeudslag', p: '<table class="rom"><thead><tr><th>Bevægelse</th><th>Ca. udslag</th></tr></thead><tbody><tr><td>Fleksion (bøjet knæ)</td><td>120°</td></tr><tr><td>Ekstension</td><td>10–20°</td></tr><tr><td>Abduktion</td><td>40–45°</td></tr><tr><td>Adduktion</td><td>20–30°</td></tr><tr><td>Indadrotation</td><td>35–40°</td></tr><tr><td>Udadrotation</td><td>45°</td></tr></tbody></table><p class="note">Normalværdier varierer mellem kilder og personer.</p>' }
    ],
    strukturer: [],
    klinik: '<p><b>Collum femoris-fraktur</b> ses især hos ældre efter fald. Benet er typisk forkortet og udadroteret. Blodforsyningen til caput kommer mest gennem collum, så caput kan dø efter bruddet. Ved <b>hofteartrose</b> mister patienten først og fremmest indadrotation, dernæst fleksion og abduktion.</p>',
    quiz: [
      { q: 'Hvilke tre knogler vokser sammen i acetabulum?', a: ['Ilium, ischium og pubis', 'Ilium, sacrum og pubis', 'Ischium, femur og pubis', 'Ilium, ischium og sacrum'], r: 0, x: 'Os coxae er ilium, ischium og pubis, der mødes i acetabulum.' },
      { q: 'Hvilket ledbånd er kroppens stærkeste?', a: ['Lig. pubofemorale', 'Lig. ischiofemorale', 'Lig. iliofemorale', 'Lig. capitis femoris'], r: 2, x: 'Det Y-formede lig. iliofemorale foran hofteleddet.' },
      { q: 'Hvor hæfter m. iliopsoas?', a: ['Trochanter major', 'Trochanter minor', 'Linea aspera', 'Tuberositas glutea'], r: 1, x: 'Iliopsoas hæfter på trochanter minor på femurs medialside.' },
      { q: 'Hvilken bevægelse forsvinder typisk først ved hofteartrose?', a: ['Ekstension', 'Adduktion', 'Indadrotation', 'Udadrotation'], r: 2, x: 'Indadrotation begrænses tidligt ved hofteartrose.' }
    ]
  },
  {
    nr: 'II', titel: 'Hoftens muskler', min: 10,
    intro: 'Gluteerne bærer dig op ad trapper og holder bækkenet vandret, når du går. Iliopsoas løfter benet.',
    tredje: { vis: LEG, fokus: ['ilio', 'gmax', 'gmed', 'gmin', 'tfl', 'pir', 'gem', 'obtint', 'qf'], skjul: ['gmax'], frame: ['b_oscoxae', 'b_ossacrum', 'b_femur'], view: 'back' },
    plancher: ['g434', 'g430p', 'g430', 'g436', 'g320'],
    afsnit: [
      { h: 'Hoftens muskler sorteret efter funktion', p: '<table class="rom"><thead><tr><th>Bevægelse</th><th>Vigtigste muskler</th></tr></thead><tbody><tr><td>Fleksion</td><td>Iliopsoas, rectus femoris, sartorius, tensor fasciae latae</td></tr><tr><td>Ekstension</td><td>Gluteus maximus, hamstrings</td></tr><tr><td>Abduktion</td><td>Gluteus medius og minimus, tensor fasciae latae</td></tr><tr><td>Adduktion</td><td>Adductor longus, brevis og magnus, gracilis, pectineus</td></tr><tr><td>Udadrotation</td><td>Piriformis, gemelli, obturatorius internus og externus, quadratus femoris, gluteus maximus</td></tr><tr><td>Indadrotation</td><td>Gluteus medius og minimus (forreste dele), tensor fasciae latae</td></tr></tbody></table>' },
      { h: 'Gluteus medius holder bækkenet vandret', p: '<p>Når du står på venstre ben, vil bækkenet falde ned til højre. Det forhindres af <b>gluteus medius og minimus på venstre side</b>, der trækker mellem bækkenet og trochanter major. Er de svage, falder bækkenet ned på den side, hvor benet er løftet: <b>Trendelenburgs tegn</b>.</p>' },
      { h: 'De dybe udadrotatorer', p: '<p>Under gluteus maximus ligger seks små muskler: <b>piriformis, gemellus superior, obturatorius internus, gemellus inferior, quadratus femoris</b> og dybest <b>obturatorius externus</b>. De udadroterer og holder caput femoris inde i acetabulum, ligesom rotatorcuffen gør i skulderen.</p>' }
    ],
    strukturer: ['ilio', 'gmax', 'gmed', 'gmin', 'tfl', 'pir', 'obtint', 'qf'],
    klinik: '<p><b>Trendelenburgs test</b>: patienten står på ét ben. Falder bækkenet til den modsatte side, er abduktorerne på standbenets side svage. <b>Thomas’ test</b> viser forkortet iliopsoas: med det ene knæ trukket op mod brystet løfter det andet lår sig fra briksen. Ved <b>piriformissyndrom</b> kan en stram piriformis irritere n. ischiadicus.</p>',
    quiz: [
      { q: 'Hvilken muskel er den kraftigste hoftefleksor?', a: ['M. rectus femoris', 'M. sartorius', 'M. iliopsoas', 'M. tensor fasciae latae'], r: 2, x: 'Iliopsoas er den kraftigste fleksor af hoften.' },
      { q: 'Patienten står på højre ben, og venstre side af bækkenet falder ned. Hvad er svagt?', a: ['Venstre gluteus medius', 'Højre gluteus medius', 'Højre iliopsoas', 'Venstre adduktorer'], r: 1, x: 'Abduktorerne på standbenets side holder bækkenet vandret.' },
      { q: 'Hvilken nerve innerverer m. gluteus maximus?', a: ['N. gluteus superior', 'N. gluteus inferior', 'N. ischiadicus', 'N. femoralis'], r: 1, x: 'Gluteus maximus: n. gluteus inferior. Medius og minimus: n. gluteus superior.' },
      { q: 'Hvilken muskel løber n. ischiadicus typisk ud under?', a: ['M. gluteus medius', 'M. quadratus femoris', 'M. piriformis', 'M. obturatorius externus'], r: 2, x: 'N. ischiadicus forlader bækkenet lige under piriformis.' }
    ]
  },
  {
    nr: 'III', titel: 'Lårets muskler', min: 9,
    intro: 'Låret har tre rum: forsiden strækker knæet, medialsiden adducerer, og bagsiden bøjer knæet. Hvert rum har sin egen nerve.',
    tredje: { vis: LEG, fokus: ['rf', 'vasti', 'sart', 'pect', 'addl', 'addb', 'addm', 'grac', 'bf', 'st', 'sm'], frame: ['b_femur'], view: 'front' },
    plancher: ['g430', 'g433', 'g434', 'g245'],
    afsnit: [
      { h: 'Forsiden: quadriceps og sartorius', p: '<p><b>Quadriceps femoris</b> er fire hoveder: rectus femoris og vastus lateralis, medialis og intermedius. De samles i quadricepssenen om patella og fortsætter som <b>lig. patellae</b> til tuberositas tibiae. Kun rectus femoris krydser også hofteleddet. <b>Sartorius</b> er kroppens længste muskel og løber skråt fra SIAS til knæets medialside. Hele forsiden innerveres af <b>n. femoralis</b>.</p>' },
      { h: 'Medialsiden: adduktorerne', p: '<p>Pectineus, adductor longus, brevis og magnus og gracilis går fra os pubis og ischium til linea aspera. De innerveres af <b>n. obturatorius</b>. Adduktorerne er vigtige for at stabilisere bækkenet, når du løber og sparker.</p>' },
      { h: 'Bagsiden: hamstrings', p: '<p><b>Biceps femoris</b> lateralt og <b>semitendinosus</b> og <b>semimembranosus</b> medialt går fra tuber ischiadicum ned forbi knæet. De ekstenderer hoften og flekterer knæet. De innerveres af <b>n. ischiadicus</b>. Biceps femoris’ korte hoved krydser kun knæet.</p>' },
      { h: 'Pes anserinus', p: '<p>Tre sener hæfter sammen på tibias medialside lige under knæet: <b>S</b>artorius, <b>G</b>racilis og semi<b>T</b>endinosus. Huskeord: <b>SGT</b>. De tre muskler kommer fra hver sit rum og har hver sin nerve.</p>' }
    ],
    strukturer: ['rf', 'vasti', 'sart', 'addl', 'addm', 'grac', 'bf', 'st', 'sm'],
    klinik: '<p><b>Hamstringsskader</b> sker typisk i sprint, når musklerne bremser underbenet. <b>Lyskeskader</b> rammer ofte adductor longus hos fodboldspillere. Efter knæskader svinder quadriceps hurtigt, især vastus medialis, så tidlig genoptræning af quadriceps er vigtig.</p>',
    quiz: [
      { q: 'Hvilken del af quadriceps krydser også hofteleddet?', a: ['Vastus lateralis', 'Vastus medialis', 'Vastus intermedius', 'Rectus femoris'], r: 3, x: 'Rectus femoris udspringer fra SIAI og flekterer derfor også hoften.' },
      { q: 'Hvilken nerve innerverer adduktorerne?', a: ['N. femoralis', 'N. obturatorius', 'N. ischiadicus', 'N. gluteus superior'], r: 1, x: 'Medialsiden af låret innerveres af n. obturatorius.' },
      { q: 'Hvilke tre muskler hæfter i pes anserinus?', a: ['Sartorius, gracilis og semitendinosus', 'Sartorius, gracilis og semimembranosus', 'Gracilis, semitendinosus og biceps femoris', 'Sartorius, rectus femoris og gracilis'], r: 0, x: 'SGT: Sartorius, Gracilis, semiTendinosus.' },
      { q: 'Hvor udspringer hamstrings (bortset fra biceps femoris’ korte hoved)?', a: ['Crista iliaca', 'Tuber ischiadicum', 'Os pubis', 'Linea aspera'], r: 1, x: 'Hamstrings udspringer fra tuber ischiadicum, sædeknuden.' }
    ]
  },
  {
    nr: 'IV', titel: 'Knæleddet', min: 11,
    intro: 'Knæet er kroppens største led. Det holdes sammen af ledbånd og muskler, ikke af knoglernes form, og derfor bliver det ofte skadet.',
    tredje: { vis: LEGB.concat(['pop', 'gas', 'vasti', 'rf', 'bf', 'sm', 'st']), fokus: ['b_femur', 'b_tibia', 'b_patella', 'pop'], frame: ['b_patella', 'b_tibia'], view: 'front' },
    plancher: ['g347', 'g349', 'g348', 'g346', 'g350', 'g255'],
    afsnit: [
      { h: 'To led i ét', p: '<p><b>Art. femorotibialis</b> mellem femurs og tibias condyler og <b>art. femoropatellaris</b> mellem patella og femur. Knæet flekterer til omkring 135–140° og ekstenderer til 0°. Med bøjet knæ kan tibia også rotere lidt.</p>' },
      { h: 'Meniskerne', p: '<p>To halvmåneformede skiver af fibrøs brusk ligger på tibia. De gør ledfladen dybere og fordeler trykket. Den <b>mediale menisk</b> er C-formet og vokset fast til det mediale kollateralligament. Den kan ikke flytte sig så meget og skades oftere end den <b>laterale</b>, der er næsten rund og mere bevægelig.</p>' },
      { h: 'Korsbåndene', p: '<p>De krydser hinanden inde i leddet. <b>Det forreste korsbånd</b> (ACL) forhindrer tibia i at glide fremad i forhold til femur. <b>Det bageste korsbånd</b> (PCL) forhindrer tibia i at glide bagud. Navnene kommer af, hvor de hæfter på tibia.</p>' },
      { h: 'Kollateralligamenterne', p: '<p><b>Det mediale kollateralligament</b> (MCL) beskytter mod valgus, altså at knæet presses indad. Det er vokset sammen med kapslen og den mediale menisk. <b>Det laterale kollateralligament</b> (LCL) beskytter mod varus og ligger frit uden for kapslen.</p>' },
      { h: 'Låsningen', p: '<p>I de sidste grader af ekstension roterer tibia lidt udad, og knæet låses. Det kaldes <b>screw home-mekanismen</b>. Når du skal bøje knæet igen, låser <b>m. popliteus</b> det op ved at indadrotere tibia.</p>' }
    ],
    strukturer: ['pop', 'vasti', 'rf'],
    klinik: '<p><b>ACL-ruptur</b> sker typisk ved et vrid eller en landing med knæet i valgus. Test med <b>Lachmans test</b> og <b>den forreste skuffetest</b>. Et kraftigt valgustraume kan skade MCL, den mediale menisk og ACL på én gang. <b>Valgus- og varusstresstest</b> tester kollateralligamenterne, og <b>McMurrays test</b> provokerer meniskskader.</p>',
    quiz: [
      { q: 'Hvilken menisk skades oftest, og hvorfor?', a: ['Den laterale, fordi den er mindst', 'Den mediale, fordi den er vokset fast til MCL', 'Den laterale, fordi den bærer mest vægt', 'Begge lige ofte'], r: 1, x: 'Den mediale menisk er fæstnet til MCL og kan ikke flytte sig væk fra belastningen.' },
      { q: 'Hvad forhindrer det forreste korsbånd?', a: ['At tibia glider bagud', 'At tibia glider fremad', 'Valgus', 'Varus'], r: 1, x: 'ACL forhindrer tibia i at glide fremad i forhold til femur. Det testes med Lachmans test.' },
      { q: 'Hvilken muskel låser det strakte knæ op?', a: ['M. gastrocnemius', 'M. popliteus', 'M. biceps femoris', 'M. vastus medialis'], r: 1, x: 'Popliteus indadroterer tibia og ophæver screw home-låsningen.' },
      { q: 'Hvilket ledbånd ligger uden for ledkapslen?', a: ['Det mediale kollateralligament', 'Det forreste korsbånd', 'Det laterale kollateralligament', 'Det bageste korsbånd'], r: 2, x: 'LCL er en fri streng mellem femur og caput fibulae uden for kapslen.' }
    ]
  },
  {
    nr: 'V', titel: 'Nerver, kar og klinik', min: 10,
    intro: 'Benet forsynes af to fletninger: plexus lumbalis til forsiden og medialsiden og plexus sacralis til balden, bagsiden og hele underbenet.',
    tredje: { vis: LEG, fokus: ['vasti', 'rf', 'addl', 'addm', 'gmed', 'gmax', 'bf', 'st', 'sm'], frame: ['b_oscoxae', 'b_femur'], view: 'front' },
    plancher: ['g822', 'g823', 'g827', 'g828', 'g832', 'g610'],
    afsnit: [
      { h: 'Plexus lumbalis (L1–L4)', p: '<ul><li><b>N. femoralis</b> (L2–L4) går under lig. inguinale til quadriceps, sartorius og huden på lårets forside. Grenen n. saphenus fortsætter ned langs underbenets medialside.</li><li><b>N. obturatorius</b> (L2–L4) går gennem foramen obturatum til adduktorerne.</li><li><b>N. cutaneus femoris lateralis</b> går tæt forbi SIAS til huden på lårets lateralside.</li></ul>' },
      { h: 'Plexus sacralis (L4–S4)', p: '<ul><li><b>N. gluteus superior</b> (L4–S1) til gluteus medius, minimus og tensor fasciae latae.</li><li><b>N. gluteus inferior</b> (L5–S2) til gluteus maximus.</li><li><b>N. ischiadicus</b> (L4–S3), kroppens tykkeste nerve, går ud under piriformis, ned bag på låret til hamstrings og deler sig over knæhasen i <b>n. tibialis</b> og <b>n. peroneus communis</b>.</li></ul>' },
      { h: 'Arterierne', p: '<p>A. iliaca externa skifter navn til <b>a. femoralis</b>, når den passerer under lig. inguinale. Pulsen mærkes midt i lysken. Den afgiver <b>a. profunda femoris</b> til lårets muskler og fortsætter ned bag knæet som <b>a. poplitea</b>. I lysken ligger strukturerne fra lateralt mod medialt i rækkefølgen <b>nerve, arterie, vene</b> (huskeord: NAV).</p>' }
    ],
    strukturer: [],
    nerver: ['fe', 'ob', 'cfl', 'gs', 'gi', 'is'],
    klinik: '<p><b>Iskias</b>: et diskusprolaps eller en forsnævring i lænden kan klemme en nerverod, typisk L5 eller S1, og give smerter ned langs benet. <b>Lasègues test</b> (straight leg raise) strækker nerven og provokerer smerten. Injektioner i balden gives i den <b>øvre laterale kvadrant</b> for at undgå n. ischiadicus. <b>Meralgia paraesthetica</b> er en afklemning af n. cutaneus femoris lateralis med brændende smerter på lårets lateralside.</p>',
    quiz: [
      { q: 'Hvilken nerve innerverer quadriceps?', a: ['N. obturatorius', 'N. femoralis', 'N. ischiadicus', 'N. gluteus superior'], r: 1, x: 'N. femoralis (L2–L4) innerverer lårets forside.' },
      { q: 'Hvor deler n. ischiadicus sig typisk?', a: ['I bækkenet', 'Under piriformis', 'Over knæhasen', 'Ved ankelen'], r: 2, x: 'Den deler sig over fossa poplitea i n. tibialis og n. peroneus communis.' },
      { q: 'Hvad er rækkefølgen i lysken fra lateralt mod medialt?', a: ['Arterie, vene, nerve', 'Nerve, arterie, vene', 'Vene, arterie, nerve', 'Nerve, vene, arterie'], r: 1, x: 'NAV: n. femoralis, a. femoralis, v. femoralis.' },
      { q: 'Hvor gives en injektion i balden sikrest?', a: ['Nedre mediale kvadrant', 'Nedre laterale kvadrant', 'Øvre mediale kvadrant', 'Øvre laterale kvadrant'], r: 3, x: 'Den øvre laterale kvadrant ligger væk fra n. ischiadicus.' }
    ]
  }
];

Object.assign(OB.KAPITLER.find(k => k.id === 'hofte'), {
  klar: true, titel: 'Hofte og knæ',
  intro: 'Fra bækkenet til knæet. Hoften bærer kroppens vægt, og knæet er det led, du kommer til at undersøge allermest i klinikken.',
  r3d: LEG, f3d: ['b_oscoxae', 'b_femur', 'b_tibia'], view3d: 'front', side: 'Højre ben',
  front: ['ilio', 'tfl', 'pect', 'addl', 'addb', 'addm', 'grac', 'sart', 'rf', 'vasti']
});
Object.assign(OB.PL_M, { g430: ['sart', 'rf', 'vasti', 'addl', 'pect', 'tfl', 'grac'], g430p: ['ilio'], g433: ['addl', 'addb', 'addm', 'grac', 'pect'], g434: ['gmax', 'gmed', 'bf', 'st', 'sm', 'pir', 'gem', 'obtint', 'qf'], g436: ['obtext'] });
