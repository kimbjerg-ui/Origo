// Øvebord · indhold. Kapitel IV: Albue, underarm og hånd.
// Teksterne er skrevet til Øvebord. Plancher: Gray's Anatomy (1918), offentligt domæne.
Object.assign(OB.PLANCHER, {
  g213: { t: 'Ulna og radius forfra', d: 'Olecranon, processus coronoideus, caput og tuberositas radii og de to processus styloidei, med muskelfæsterne tegnet ind.' },
  g219: { t: 'Håndens knogler, håndfladesiden', d: 'Carpus, metacarpus og phalanges med muskelfæsterne tegnet ind.' },
  g329: { t: 'Albueleddet forfra og medialt', d: 'Lig. collaterale ulnare og lig. anulare radii.' },
  g330: { t: 'Albueleddet bagfra og lateralt', d: 'Lig. collaterale radiale smelter sammen med lig. anulare radii.' },
  g333: { t: 'Lig. anulare radii set ovenfra', d: 'Ringen holder caput radii ind mod ulna, men lader den rotere.' },
  g334: { t: 'Håndleddets ledbånd forfra', d: 'De palmare ledbånd mellem radius, ulna og carpus.' },
  g335: { t: 'Håndleddets ledbånd bagfra', d: 'De dorsale ledbånd mellem radius, ulna og carpus.' },
  g336: { t: 'Snit gennem håndleddet', d: 'Ledhulerne i art. radiocarpea, mediocarpea og carpometacarpea. Ulna rører ikke carpus direkte.' },
  g338: { t: 'MCP- og fingerled set fra ulnarsiden', d: 'Kollateralligamenterne på hvert led.' },
  g414: { t: 'Underarmens forside, overfladisk', d: 'Pronator teres, flexor carpi radialis, palmaris longus og flexor carpi ulnaris fra epicondylus medialis.' },
  g415: { t: 'Underarmens forside, dybt', d: 'Flexor digitorum profundus, flexor pollicis longus og pronator quadratus.' },
  g418: { t: 'Underarmens bagside, overfladisk', d: 'Ekstensorerne fra epicondylus lateralis og tommelens tre muskler, der krydser radius.' },
  g419: { t: 'Underarmens bagside, dybt', d: 'Supinator, abductor pollicis longus og tommelens ekstensorer.' },
  g420: { t: 'M. supinator omkring radius', d: 'N. radialis’ dybe gren løber gennem musklen.' },
  g421: { t: 'Tværsnit af underarmen ved håndleddet', d: 'Se hvor n. medianus, n. ulnaris, arterierne og alle senerne ligger i forhold til hinanden.' },
  g423: { t: 'Håndfladen med seneskeder', d: 'Retinaculum flexorum danner taget over karpaltunnelen.' },
  g427: { t: 'Håndfladens muskler', d: 'Thenar- og hypothenarmusklerne, adductor pollicis og lumbricales.' },
  g525: { t: 'A. brachialis på overarmen', d: 'Arterien følger n. medianus langs medialsiden af biceps.' },
  g526: { t: 'Arterierne omkring albuen', d: 'A. brachialis deler sig i a. radialis og a. ulnaris lige under albuen.' },
  g527: { t: 'Underarmens og håndens arterier', d: 'Arcus palmaris superficialis dannes især af a. ulnaris.' },
  g528: { t: 'Underarmens arterier, dybt', d: 'A. interossea og grenene til albuen.' },
  g573: { t: 'Håndryggens vener', d: 'Venenettet på håndryggen løber op i v. cephalica og v. basilica.' }
});

Object.assign(OB.MUSKLER, {
  brach: { n: 'M. brachialis', g: 'Albuens muskler', o: 'Distale halvdel af humerus’ forside', i: 'Tuberositas ulnae og processus coronoideus', inn: 'N. musculocutaneus', rod: 'C5–C6', f: 'Flekterer albuen, uanset hvordan underarmen er drejet.' },
  brrad: { n: 'M. brachioradialis', g: 'Albuens muskler', o: 'Crista supracondylaris lateralis humeri', i: 'Processus styloideus radii', inn: 'N. radialis', rod: 'C5–C6', f: 'Flekterer albuen, stærkest med underarmen i midtstilling.' },
  anc: { n: 'M. anconeus', g: 'Albuens muskler', o: 'Epicondylus lateralis humeri', i: 'Lateralsiden af olecranon', inn: 'N. radialis', rod: 'C7–C8', f: 'Hjælper triceps med at ekstendere albuen.' },
  sup: { n: 'M. supinator', g: 'Albuens muskler', o: 'Epicondylus lateralis humeri og crista m. supinatoris ulnae', i: 'Proksimale tredjedel af radius', inn: 'N. radialis, ramus profundus', rod: 'C5–C6', f: 'Supinerer underarmen.' },
  prt: { n: 'M. pronator teres', g: 'Underarmens fleksorer', o: 'Epicondylus medialis humeri og processus coronoideus', i: 'Lateralsiden af radius midt på skaftet', inn: 'N. medianus', rod: 'C6–C7', f: 'Pronerer underarmen. Hjælper lidt med albuefleksion.' },
  prq: { n: 'M. pronator quadratus', g: 'Underarmens fleksorer', o: 'Distale fjerdedel af ulna, forsiden', i: 'Distale fjerdedel af radius, forsiden', inn: 'N. interosseus anterior (n. medianus)', rod: 'C8–T1', f: 'Den vigtigste pronator.' },
  fcr: { n: 'M. flexor carpi radialis', g: 'Underarmens fleksorer', o: 'Epicondylus medialis humeri', i: 'Basis af os metacarpale II', inn: 'N. medianus', rod: 'C6–C7', f: 'Palmarflekterer og radialdevierer håndleddet.' },
  pl: { n: 'M. palmaris longus', g: 'Underarmens fleksorer', o: 'Epicondylus medialis humeri', i: 'Aponeurosis palmaris', inn: 'N. medianus', rod: 'C7–C8', f: 'Palmarflekterer håndleddet. Mangler hos omkring hver syvende.' },
  fcu: { n: 'M. flexor carpi ulnaris', g: 'Underarmens fleksorer', o: 'Epicondylus medialis humeri og olecranon', i: 'Os pisiforme, os hamatum og basis af os metacarpale V', inn: 'N. ulnaris', rod: 'C7–T1', f: 'Palmarflekterer og ulnardevierer håndleddet.' },
  fds: { n: 'M. flexor digitorum superficialis', g: 'Underarmens fleksorer', o: 'Epicondylus medialis, processus coronoideus og radius', i: 'Mellemphalanx på 2.–5. finger', inn: 'N. medianus', rod: 'C8–T1', f: 'Flekterer PIP- og MCP-leddene.' },
  fdp: { n: 'M. flexor digitorum profundus', g: 'Underarmens fleksorer', o: 'Ulnas forside og membrana interossea', i: 'Yderste phalanx på 2.–5. finger', inn: 'N. medianus (2.–3. finger) og n. ulnaris (4.–5. finger)', rod: 'C8–T1', f: 'Den eneste muskel, der flekterer DIP-leddene.' },
  fpl: { n: 'M. flexor pollicis longus', g: 'Underarmens fleksorer', o: 'Radius’ forside', i: 'Yderste phalanx på tommelen', inn: 'N. interosseus anterior (n. medianus)', rod: 'C8–T1', f: 'Flekterer tommelens IP-led.' },
  ecrl: { n: 'M. extensor carpi radialis longus', g: 'Underarmens ekstensorer', o: 'Crista supracondylaris lateralis humeri', i: 'Basis af os metacarpale II, dorsalt', inn: 'N. radialis', rod: 'C6–C7', f: 'Dorsalflekterer og radialdevierer håndleddet.' },
  ecrb: { n: 'M. extensor carpi radialis brevis', g: 'Underarmens ekstensorer', o: 'Epicondylus lateralis humeri', i: 'Basis af os metacarpale III, dorsalt', inn: 'N. radialis, ramus profundus', rod: 'C7–C8', f: 'Dorsalflekterer håndleddet. Oftest involveret ved tennisalbue.' },
  ed: { n: 'M. extensor digitorum', g: 'Underarmens ekstensorer', o: 'Epicondylus lateralis humeri', i: 'Dorsalaponeurosen på 2.–5. finger', inn: 'N. interosseus posterior (n. radialis)', rod: 'C7–C8', f: 'Ekstenderer fingrene og håndleddet.' },
  ecu: { n: 'M. extensor carpi ulnaris', g: 'Underarmens ekstensorer', o: 'Epicondylus lateralis humeri og ulnas bagside', i: 'Basis af os metacarpale V', inn: 'N. interosseus posterior (n. radialis)', rod: 'C7–C8', f: 'Dorsalflekterer og ulnardevierer håndleddet.' },
  apl: { n: 'M. abductor pollicis longus', g: 'Underarmens ekstensorer', o: 'Bagsiden af ulna, radius og membrana interossea', i: 'Basis af os metacarpale I', inn: 'N. interosseus posterior (n. radialis)', rod: 'C7–C8', f: 'Abducerer tommelen.' },
  epb: { n: 'M. extensor pollicis brevis', g: 'Underarmens ekstensorer', o: 'Radius’ bagside', i: 'Proksimale phalanx på tommelen', inn: 'N. interosseus posterior (n. radialis)', rod: 'C7–C8', f: 'Ekstenderer tommelens MCP-led.' },
  epl: { n: 'M. extensor pollicis longus', g: 'Underarmens ekstensorer', o: 'Ulnas bagside', i: 'Yderste phalanx på tommelen', inn: 'N. interosseus posterior (n. radialis)', rod: 'C7–C8', f: 'Ekstenderer tommelen. Danner den ulnare kant af tabatièren.' },
  thenar: { n: 'Thenarmusklerne', g: 'Håndens muskler', o: 'Retinaculum flexorum, os scaphoideum og os trapezium', i: 'Os metacarpale I og tommelens proksimale phalanx', inn: 'N. medianus, ramus recurrens', rod: 'C8–T1', f: 'Abducerer, flekterer og opponerer tommelen.' },
  hypo: { n: 'Hypothenarmusklerne', g: 'Håndens muskler', o: 'Os pisiforme, hamulus ossis hamati og retinaculum flexorum', i: 'Os metacarpale V og lillefingerens proksimale phalanx', inn: 'N. ulnaris, ramus profundus', rod: 'C8–T1', f: 'Abducerer, flekterer og opponerer lillefingeren.' },
  addp: { n: 'M. adductor pollicis', g: 'Håndens muskler', o: 'Os capitatum og os metacarpale II–III', i: 'Tommelens proksimale phalanx, ulnart', inn: 'N. ulnaris, ramus profundus', rod: 'C8–T1', f: 'Adducerer tommelen, fx når du klemmer et stykke papir.' },
  lumb: { n: 'Mm. lumbricales', g: 'Håndens muskler', o: 'Senerne fra m. flexor digitorum profundus', i: 'Dorsalaponeurosen på 2.–5. finger', inn: '1.–2.: n. medianus. 3.–4.: n. ulnaris', rod: 'C8–T1', f: 'Flekterer MCP-leddene og ekstenderer samtidig PIP og DIP.' },
  inteross: { n: 'Mm. interossei', g: 'Håndens muskler', o: 'Mellem ossa metacarpalia', i: 'Proksimale phalanx og dorsalaponeurosen', inn: 'N. ulnaris, ramus profundus', rod: 'C8–T1', f: 'De dorsale abducerer fingrene (DAB), de palmare adducerer (PAD).' }
});
OB.MUSKLER.bic.g = 'Albuens muskler'; OB.MUSKLER.tri.g = 'Albuens muskler';
OB.MUSKLER.bic.f = 'Flekterer albuen og er en stærk supinator. Stærkest som fleksor med supineret underarm. Hjælper med skulderfleksion.';

Object.assign(OB.KNOGLER, {
  b_radius: { n: 'Radius', da: 'Spolebenet', punkter: ['Caput radii', 'Collum radii', 'Tuberositas radii', 'Processus styloideus radii', 'Tuberculum dorsale (Listers tuberkel)', 'Incisura ulnaris'] },
  b_ulna: { n: 'Ulna', da: 'Albuebenet', punkter: ['Olecranon', 'Processus coronoideus', 'Incisura trochlearis', 'Incisura radialis', 'Tuberositas ulnae', 'Caput ulnae', 'Processus styloideus ulnae'] },
  b_ossacarpi: { n: 'Ossa carpi', da: 'Håndrodsknoglerne', punkter: ['Proksimale række: scaphoideum, lunatum, triquetrum, pisiforme', 'Distale række: trapezium, trapezoideum, capitatum, hamatum', 'Hamulus ossis hamati', 'Tuberculum ossis scaphoidei'] }
});
OB.KNOGLER.b_humerus.punkter.push('Epicondylus medialis og lateralis', 'Trochlea humeri', 'Capitulum humeri', 'Fossa olecrani', 'Sulcus nervi ulnaris');

Object.assign(OB.NERVER, {
  me: { n: 'N. medianus', rod: 'C6–T1', fra: 'Fasciculus lateralis og medialis', til: 'De fleste fleksorer på underarmen, thenarmusklerne og lumbricales 1–2. Huden på håndfladen over de 3½ radiale fingre.', note: 'Afgiver ingen grene på overarmen. Går gennem karpaltunnelen.' },
  ul: { n: 'N. ulnaris', rod: 'C8–T1', fra: 'Fasciculus medialis', til: 'M. flexor carpi ulnaris, den ulnare halvdel af flexor digitorum profundus og de fleste af håndens små muskler. Huden over de 1½ ulnare fingre.', note: 'Ligger frit bag epicondylus medialis, hvor du kan ramme “snurrebenet”. Går uden om karpaltunnelen gennem Guyons kanal.' }
});
OB.NERVER.ra.til = 'M. triceps, m. brachioradialis og alle ekstensorer på underarmen. Huden på håndryggens radiale side.';
OB.NERVER.ra.note = 'Ligger i sulcus nervi radialis på humerus’ bagside. Den dybe gren går gennem m. supinator og fortsætter som n. interosseus posterior.';
OB.NERVER.mc.til = 'M. coracobrachialis, m. biceps brachii og m. brachialis. Huden på underarmens laterale side.';

const ARM = ['bic', 'brach', 'brrad', 'tri', 'anc', 'sup', 'prt', 'prq', 'fcr', 'pl', 'fcu', 'fds', 'fdp', 'fpl', 'ecrl', 'ecrb', 'ed', 'ecu', 'apl', 'epb', 'epl', 'thenar', 'hypo', 'addp', 'lumb', 'inteross', 'b_humerus', 'b_radius', 'b_ulna', 'b_ossacarpi', 'b_ossametacarpi', 'b_phalangeshnd'];
const ARMB = ['b_humerus', 'b_radius', 'b_ulna', 'b_ossacarpi', 'b_ossametacarpi', 'b_phalangeshnd'];

OB.LEKTIONER.albue = [
  {
    nr: 'I', titel: 'Albuen og underarmens knogler', min: 9,
    intro: 'Albuen er tre led i én ledkapsel. To af dem bøjer armen, og det tredje drejer underarmen.',
    tredje: { vis: ARMB, fokus: ['b_radius', 'b_ulna'], frame: ['b_humerus', 'b_radius', 'b_ulna'], view: 'front' },
    plancher: ['g329', 'g330', 'g333', 'g213', 'g207'],
    afsnit: [
      { h: 'Tre led i én kapsel', p: '<ul><li><b>Art. humeroulnaris</b> mellem trochlea humeri og incisura trochlearis på ulna. Et rent hængselled: fleksion og ekstension.</li><li><b>Art. humeroradialis</b> mellem capitulum humeri og caput radii. Følger med i fleksion og lader radius rotere.</li><li><b>Art. radioulnaris proximalis</b> mellem caput radii og incisura radialis på ulna. Her sker pronation og supination.</li></ul><p>Længere nede er radius og ulna forbundet af <b>membrana interossea</b> og af <b>art. radioulnaris distalis</b> ved håndleddet.</p>' },
      { h: 'Ledbåndene', p: '<p><b>Lig. collaterale ulnare</b> på medialsiden beskytter mod valgus, altså mod at underarmen presses udad. <b>Lig. collaterale radiale</b> på lateralsiden går over i <b>lig. anulare radii</b>, en ring, der holder caput radii ind mod ulna og lader den dreje.</p>' },
      { h: 'Pronation og supination', p: '<p>Når du drejer håndfladen nedad (pronation), krydser radius hen over ulna. Ulna står næsten stille, og radius roterer om den. Med albuen bøjet 90° kan du skelne underarmens rotation fra skulderens. Normalt udslag er omkring 80° pronation og 80–90° supination. Albuen flekterer til omkring 145° og ekstenderer til 0°.</p>' },
      { h: 'Bærevinklen', p: '<p>Med strakt arm og supineret underarm peger underarmen lidt udad i forhold til overarmen. Den vinkel kaldes <b>bærevinklen</b> og er normalt omkring 5–15°, ofte lidt større hos kvinder.</p>' },
      { h: 'Knoglepunkter du skal kunne finde', p: '<p>På <b>humerus</b>: epicondylus medialis og lateralis, trochlea, capitulum og fossa olecrani. På <b>ulna</b>: olecranon, processus coronoideus og processus styloideus ulnae. På <b>radius</b>: caput radii, tuberositas radii og processus styloideus radii, der når længere ned end ulnas. De to epicondyler og olecranon danner en lige linje med strakt albue og en trekant med bøjet albue.</p>' }
    ],
    strukturer: [],
    klinik: '<p><b>Subluksation af caput radii</b> (“pulled elbow”) ses hos småbørn, når nogen trækker hårdt i armen. Caput radii glider delvist ud af lig. anulare. <b>Suprakondylær humerusfraktur</b> hos børn efter fald på strakt arm kan skade a. brachialis og n. medianus. Tjek derfor puls og føleevne i hånden.</p>',
    quiz: [
      { q: 'I hvilket led sker pronation og supination ved albuen?', a: ['Art. humeroulnaris', 'Art. humeroradialis', 'Art. radioulnaris proximalis', 'Art. radiocarpea'], r: 2, x: 'Caput radii roterer i incisura radialis på ulna og holdes på plads af lig. anulare radii.' },
      { q: 'Hvad holder caput radii ind mod ulna?', a: ['Lig. collaterale ulnare', 'Lig. anulare radii', 'Membrana interossea', 'Retinaculum flexorum'], r: 1, x: 'Lig. anulare radii er en ring omkring caput radii, der fæster på ulna.' },
      { q: 'Hvilket ledbånd beskytter mod valgusbelastning af albuen?', a: ['Lig. collaterale radiale', 'Lig. anulare radii', 'Lig. collaterale ulnare', 'Lig. quadratum'], r: 2, x: 'Lig. collaterale ulnare sidder medialt og spændes, når underarmen presses udad.' },
      { q: 'Hvilken knogle roterer om den anden ved pronation?', a: ['Ulna om radius', 'Radius om ulna', 'Begge roterer lige meget', 'Humerus om ulna'], r: 1, x: 'Ulna står næsten stille, og radius drejer hen over den.' }
    ]
  },
  {
    nr: 'II', titel: 'Albuens muskler', min: 8,
    intro: 'Tre muskler bøjer albuen, én strækker den, og fire drejer underarmen. Hvilken der arbejder mest, afhænger af, hvordan hånden vender.',
    tredje: { vis: ARM, fokus: ['bic', 'brach', 'brrad', 'tri', 'anc', 'sup', 'prt', 'prq'], frame: ['b_humerus', 'b_radius', 'b_ulna'], view: 'front' },
    plancher: ['g410', 'g414', 'g420', 'g412'],
    afsnit: [
      { h: 'Fleksorerne', p: '<ul><li><b>M. biceps brachii</b> er stærkest med supineret underarm, fordi den hæfter på tuberositas radii og samtidig supinerer.</li><li><b>M. brachialis</b> hæfter på ulna og flekterer lige godt, uanset hvordan underarmen er drejet. Den kaldes albuens arbejdshest.</li><li><b>M. brachioradialis</b> er stærkest med underarmen i midtstilling, som når du løfter en kop.</li></ul>' },
      { h: 'Ekstensorerne', p: '<p><b>M. triceps brachii</b> ekstenderer albuen. Caput longum krydser også skulderleddet. <b>M. anconeus</b> er en lille hjælper på lateralsiden af olecranon. Begge innerveres af n. radialis.</p>' },
      { h: 'Pronatorer og supinatorer', p: '<p>Pronation: <b>m. pronator quadratus</b> (den vigtigste) og <b>m. pronator teres</b>. Supination: <b>m. supinator</b> og <b>m. biceps brachii</b>. Biceps er den stærkeste supinator, især med bøjet albue. Derfor skruer de fleste højrehåndede skruer i med supination.</p>' },
      { h: 'Fossa cubitalis', p: '<p>Albuebøjningen er en trekant. Lateralt begrænses den af brachioradialis, medialt af pronator teres og opadtil af en linje mellem epicondylerne. Indholdet fra lateralt mod medialt: <b>bicepssenen, a. brachialis og n. medianus</b>. Huskeord: <b>TAN</b> (Tendon, Artery, Nerve).</p>' }
    ],
    strukturer: ['bic', 'brach', 'brrad', 'tri', 'anc', 'sup', 'prt', 'prq'],
    klinik: '<p>Ruptur af <b>bicepsseneens caput longum</b> ved skulderen giver en bule på overarmen, men kun lidt tab af kraft. En <b>distal bicepsruptur</b> ved albuen giver mærkbart tab af supinationskraft og bør vurderes hurtigt. Blodtrykket måles over a. brachialis i fossa cubitalis, og blodprøver tages typisk fra v. mediana cubiti.</p>',
    quiz: [
      { q: 'Hvilken muskel flekterer albuen lige godt, uanset hvordan underarmen er drejet?', a: ['M. biceps brachii', 'M. brachialis', 'M. brachioradialis', 'M. pronator teres'], r: 1, x: 'Brachialis hæfter på ulna, der ikke roterer, så dens trækretning ændrer sig ikke.' },
      { q: 'Hvad ligger midt i fossa cubitalis mellem bicepssenen og n. medianus?', a: ['N. radialis', 'A. brachialis', 'V. cephalica', 'N. ulnaris'], r: 1, x: 'TAN fra lateralt mod medialt: bicepssenen, a. brachialis, n. medianus.' },
      { q: 'Hvilken muskel er den stærkeste supinator?', a: ['M. supinator', 'M. brachioradialis', 'M. biceps brachii', 'M. anconeus'], r: 2, x: 'Biceps er den stærkeste supinator, særligt med albuen bøjet.' },
      { q: 'Hvilken nerve innerverer m. triceps brachii?', a: ['N. musculocutaneus', 'N. axillaris', 'N. radialis', 'N. ulnaris'], r: 2, x: 'N. radialis innerverer alle ekstensorer på over- og underarmen.' }
    ]
  },
  {
    nr: 'III', titel: 'Underarmens fleksorer og ekstensorer', min: 11,
    intro: 'Fleksorerne starter på epicondylus medialis, ekstensorerne på epicondylus lateralis. Den regel bærer dig langt.',
    tredje: { vis: ARM, fokus: ['prt', 'fcr', 'pl', 'fcu', 'fds', 'fdp', 'fpl', 'ecrl', 'ecrb', 'ed', 'ecu', 'apl', 'epb', 'epl'], frame: ['b_radius', 'b_ulna'], view: 'front' },
    plancher: ['g414', 'g415', 'g418', 'g419', 'g421'],
    afsnit: [
      { h: 'Forsiden: fleksorerne i tre lag', p: '<ul><li><b>Overfladisk</b>, fra radialt mod ulnart: pronator teres, flexor carpi radialis, palmaris longus og flexor carpi ulnaris. Læg din modsatte hånd på underarmen med tommelen på epicondylus medialis: fingrene peger i samme retning som de fire muskler.</li><li><b>Midterste</b>: flexor digitorum superficialis.</li><li><b>Dybt</b>: flexor digitorum profundus, flexor pollicis longus og pronator quadratus.</li></ul>' },
      { h: 'Hvem innerverer fleksorerne?', p: '<p>Næsten alle innerveres af <b>n. medianus</b>. Kun halvanden muskel er undtagelsen: <b>flexor carpi ulnaris</b> og <b>den ulnare halvdel af flexor digitorum profundus</b>, der innerveres af <b>n. ulnaris</b>.</p>' },
      { h: 'Bagsiden: ekstensorerne i to lag', p: '<ul><li><b>Overfladisk</b>: brachioradialis, extensor carpi radialis longus og brevis, extensor digitorum, extensor digiti minimi og extensor carpi ulnaris.</li><li><b>Dybt</b>: supinator, abductor pollicis longus, extensor pollicis brevis og longus og extensor indicis.</li></ul><p>Alle innerveres af <b>n. radialis</b>, de fleste via dens dybe gren, <b>n. interosseus posterior</b>.</p>' },
      { h: 'Tabatièren', p: '<p>Spænd tommelen ud, så ser du en lille fordybning på håndleddets radiale side: <b>den anatomiske tabatière</b>. Den ulnare kant er senen fra extensor pollicis longus, den radiale kant er abductor pollicis longus og extensor pollicis brevis. I bunden mærker du <b>os scaphoideum</b>, og a. radialis løber igennem.</p>' }
    ],
    strukturer: ['prt', 'fcr', 'pl', 'fcu', 'fds', 'fdp', 'fpl', 'ecrl', 'ecrb', 'ed', 'ecu', 'apl', 'epb', 'epl'],
    klinik: '<p><b>Lateral epikondylalgi</b> (tennisalbue) er en overbelastning af ekstensorernes fælles sene, især fra extensor carpi radialis brevis. Det gør ondt på epicondylus lateralis ved dorsalfleksion mod modstand (Cozens test). <b>Medial epikondylalgi</b> (golferalbue) giver smerter ved palmarfleksion og pronation mod modstand. <b>De Quervains tenosynovitis</b> rammer seneskeden for abductor pollicis longus og extensor pollicis brevis. Finkelsteins test provokerer smerten.</p>',
    quiz: [
      { q: 'Hvilken muskel på underarmens forside innerveres af n. ulnaris?', a: ['M. flexor carpi radialis', 'M. flexor carpi ulnaris', 'M. palmaris longus', 'M. pronator teres'], r: 1, x: 'Flexor carpi ulnaris og den ulnare halvdel af flexor digitorum profundus er de eneste fleksorer, n. ulnaris innerverer.' },
      { q: 'Hvilken muskel er den eneste, der kan flektere fingrenes DIP-led?', a: ['M. flexor digitorum superficialis', 'Mm. lumbricales', 'M. flexor digitorum profundus', 'Mm. interossei'], r: 2, x: 'Profundus hæfter på den yderste phalanx. Superficialis stopper på mellemphalanx.' },
      { q: 'Hvor udspringer ekstensorerne på underarmen?', a: ['Epicondylus medialis', 'Epicondylus lateralis', 'Olecranon', 'Processus coronoideus'], r: 1, x: 'Ekstensorerne har fælles udspring på epicondylus lateralis. Derfor gør tennisalbue ondt her.' },
      { q: 'Hvilken knogle mærker du i bunden af tabatièren?', a: ['Os lunatum', 'Os trapezium', 'Os scaphoideum', 'Os capitatum'], r: 2, x: 'Os scaphoideum ligger i bunden. Ømhed her efter et fald kan betyde en scaphoideumfraktur.' }
    ]
  },
  {
    nr: 'IV', titel: 'Håndleddet og hånden', min: 10,
    intro: 'Otte små knogler i håndroden, fem i mellemhånden og fjorten i fingrene. Hånden er bygget til både kraft og præcision.',
    tredje: { vis: ARM, fokus: ['thenar', 'hypo', 'addp', 'lumb', 'inteross', 'b_ossacarpi'], frame: ['b_ossacarpi', 'b_ossametacarpi', 'b_phalangeshnd'], view: 'front' },
    plancher: ['g219', 'g336', 'g334', 'g335', 'g427', 'g423', 'g338'],
    afsnit: [
      { h: 'Håndrodens otte knogler', p: '<table class="rom"><thead><tr><th>Række</th><th>Fra radialt mod ulnart</th></tr></thead><tbody><tr><td>Proksimal</td><td>Scaphoideum, lunatum, triquetrum, pisiforme</td></tr><tr><td>Distal</td><td>Trapezium, trapezoideum, capitatum, hamatum</td></tr></tbody></table><p>En engelsk huskeregel er “Some Lovers Try Positions That They Can’t Handle”. Tommelen sidder på trapezium, og hamatum har en krog, <b>hamulus</b>, du kan mærke i håndfladen.</p>' },
      { h: 'Leddene', p: '<p><b>Art. radiocarpea</b> er håndleddet mellem radius og den proksimale række. Ulna rører ikke carpus direkte, men er adskilt af en ledskive. <b>Art. mediocarpea</b> ligger mellem de to rækker. Tommelens <b>CMC-led</b> er et sadelled, og det gør opposition mulig. Fingrene har MCP-, PIP- og DIP-led. Normalt bevægeudslag i håndleddet er omkring 80° palmarfleksion, 70° dorsalfleksion, 20° radial- og 30° ulnardeviation.</p>' },
      { h: 'Karpaltunnelen', p: '<p>Carpus danner en rende, og <b>retinaculum flexorum</b> lægger låg på. Gennem tunnelen løber <b>n. medianus og ni sener</b>: fire fra flexor digitorum superficialis, fire fra profundus og flexor pollicis longus. N. ulnaris og a. ulnaris går uden om tunnelen gennem <b>Guyons kanal</b>.</p>' },
      { h: 'Håndens egne muskler', p: '<ul><li><b>Thenar</b> (tommelballen): abducerer, flekterer og opponerer tommelen. N. medianus.</li><li><b>Hypothenar</b> (lillefingerballen): samme funktioner for lillefingeren. N. ulnaris.</li><li><b>Adductor pollicis</b>: adducerer tommelen. N. ulnaris.</li><li><b>Lumbricales</b>: flekterer MCP og ekstenderer PIP og DIP. 1–2 af n. medianus, 3–4 af n. ulnaris.</li><li><b>Interossei</b>: dorsale abducerer (DAB), palmare adducerer (PAD). N. ulnaris.</li></ul>' }
    ],
    strukturer: ['thenar', 'hypo', 'addp', 'lumb', 'inteross'],
    klinik: '<p><b>Scaphoideumfraktur</b> sker typisk ved fald på strakt hånd. Mistænk den ved ømhed i tabatièren, selv om røntgenbilledet ser normalt ud. Blodforsyningen kommer distalt fra, så den proksimale del kan dø (avaskulær nekrose), hvis frakturen overses. <b>Froments tegn</b>: hvis adductor pollicis er svag (n. ulnaris), flekterer patienten tommelens IP-led med flexor pollicis longus for at holde et stykke papir.</p>',
    quiz: [
      { q: 'Hvilken carpalknogle sidder tommelen på?', a: ['Os scaphoideum', 'Os trapezium', 'Os trapezoideum', 'Os capitatum'], r: 1, x: 'Tommelens CMC-led er et sadelled mellem os trapezium og os metacarpale I.' },
      { q: 'Hvilken nerve løber gennem karpaltunnelen?', a: ['N. ulnaris', 'N. radialis', 'N. medianus', 'N. musculocutaneus'], r: 2, x: 'N. medianus og ni sener. N. ulnaris går uden om gennem Guyons kanal.' },
      { q: 'Hvad gør de dorsale mm. interossei?', a: ['Adducerer fingrene', 'Abducerer fingrene', 'Flekterer DIP-leddene', 'Opponerer tommelen'], r: 1, x: 'DAB: Dorsale ABducerer. PAD: Palmare ADducerer.' },
      { q: 'Hvilken nerve innerverer m. adductor pollicis?', a: ['N. medianus', 'N. ulnaris', 'N. radialis', 'N. interosseus anterior'], r: 1, x: 'Adductor pollicis innerveres af n. ulnaris’ dybe gren, selv om den ligger ved tommelen.' }
    ]
  },
  {
    nr: 'V', titel: 'Nerver, kar og klinik', min: 11,
    intro: 'Tre nerver deler underarm og hånd mellem sig. Når én af dem bliver skadet, giver den et skadebillede, du kan genkende ved at se på hånden.',
    tredje: { vis: ARM, fokus: ['fcu', 'thenar', 'hypo', 'ed', 'fds', 'ecrl'], frame: ['b_humerus', 'b_radius', 'b_ulna', 'b_ossacarpi'], view: 'front' },
    plancher: ['g812', 'g421', 'g525', 'g526', 'g527', 'g528', 'g573', 'g818'],
    afsnit: [
      { h: 'Tre nerver, tre territorier', p: '<ul><li><b>N. medianus</b> (C6–T1) har ingen grene på overarmen. Den forsyner de fleste fleksorer på underarmen, går gennem karpaltunnelen og forsyner thenar og lumbricales 1–2. Huskeord for håndens medianusmuskler: <b>LOAF</b> (Lumbricales 1–2, Opponens pollicis, Abductor pollicis brevis, Flexor pollicis brevis).</li><li><b>N. ulnaris</b> (C8–T1) løber bag epicondylus medialis og forsyner flexor carpi ulnaris, halvdelen af profundus og de fleste af håndens små muskler.</li><li><b>N. radialis</b> (C5–T1) løber i sulcus nervi radialis på humerus’ bagside og forsyner alle ekstensorer.</li></ul>' },
      { h: 'Følesansen i hånden', p: '<p>På håndfladen dækker <b>n. medianus</b> de 3½ radiale fingre og <b>n. ulnaris</b> de 1½ ulnare. På håndryggen dækker <b>n. radialis</b> den radiale side og <b>n. ulnaris</b> den ulnare. Det sikreste sted at teste n. radialis er huden mellem tommelen og pegefingeren på håndryggen.</p>' },
      { h: 'Skadebillederne', p: '<table class="rom"><thead><tr><th>Nerve</th><th>Typisk årsag</th><th>Det ser du</th></tr></thead><tbody><tr><td>N. radialis</td><td>Fraktur af humerusskaftet</td><td>Drophånd: kan ikke dorsalflektere håndleddet eller strække fingrene</td></tr><tr><td>N. ulnaris</td><td>Tryk eller skade ved albuen</td><td>Klohånd på 4.–5. finger, svag adductor pollicis (Froments tegn)</td></tr><tr><td>N. medianus, høj</td><td>Skade ved albuen</td><td>Kan ikke flektere 2.–3. finger, når patienten knytter hånden (“præstehånd”)</td></tr><tr><td>N. medianus, lav</td><td>Karpaltunnelsyndrom, snitsår</td><td>Svag og atrofisk thenar, kan ikke opponere tommelen</td></tr></tbody></table>' },
      { h: 'Arterier og vener', p: '<p><b>A. brachialis</b> deler sig i fossa cubitalis i <b>a. radialis</b> og <b>a. ulnaris</b>. I hånden danner de to buer: <b>arcus palmaris superficialis</b> (mest fra a. ulnaris) og <b>arcus palmaris profundus</b> (mest fra a. radialis). Radialispulsen mærkes lateralt for flexor carpi radialis’ sene. De overfladiske vener er <b>v. cephalica</b> på den radiale side, <b>v. basilica</b> på den ulnare og <b>v. mediana cubiti</b>, der forbinder dem i albuebøjningen.</p>' }
    ],
    strukturer: [],
    nerver: ['me', 'ul', 'ra', 'mc'],
    klinik: '<p><b>Karpaltunnelsyndrom</b>: n. medianus klemmes i tunnelen. Patienten mærker snurren og prikken i de 3½ radiale fingre, ofte værst om natten, og taber ting. Senere svinder thenar. Test med <b>Phalens test</b> (håndleddene holdes maksimalt palmarflekteret i ca. et minut) og <b>Tinels tegn</b> (bank over nerven ved håndleddet). <b>Allens test</b> viser, om a. radialis og a. ulnaris hver for sig kan forsyne hånden.</p>',
    quiz: [
      { q: 'Hvilken nerve giver drophånd, når den skades?', a: ['N. medianus', 'N. ulnaris', 'N. radialis', 'N. musculocutaneus'], r: 2, x: 'N. radialis innerverer alle ekstensorer, så patienten kan ikke løfte hånden.' },
      { q: 'Hvad står LOAF for?', a: ['Håndens ulnarismuskler', 'Håndens medianusmuskler', 'Underarmens dybe ekstensorer', 'Fossa cubitalis’ indhold'], r: 1, x: 'Lumbricales 1–2, Opponens pollicis, Abductor pollicis brevis og Flexor pollicis brevis: håndens muskler fra n. medianus.' },
      { q: 'Hvilken arterie danner hovedsageligt arcus palmaris superficialis?', a: ['A. radialis', 'A. ulnaris', 'A. interossea', 'A. brachialis'], r: 1, x: 'Den overfladiske bue kommer mest fra a. ulnaris, den dybe mest fra a. radialis.' },
      { q: 'Hvilken test bruges ved mistanke om karpaltunnelsyndrom?', a: ['Finkelsteins test', 'Phalens test', 'Cozens test', 'Jobes test'], r: 1, x: 'Phalens test presser n. medianus i tunnelen ved at holde håndleddet palmarflekteret.' }
    ]
  }
];

OB.PL_M = Object.assign(OB.PL_M || {}, {
  g410: ['pecmaj', 'delt', 'bic', 'brach', 'tri'], g411: ['pecmin', 'subcl', 'serr', 'corb', 'subsc', 'bic', 'brach'], g412: ['supra', 'infra', 'tmin', 'tmaj', 'tri'],
  g414: ['brrad', 'prt', 'fcr', 'pl', 'fcu', 'fds'], g415: ['fdp', 'fpl', 'prq', 'sup', 'lumb'], g418: ['anc', 'brrad', 'ecrl', 'ecrb', 'ed', 'ecu', 'apl', 'epb', 'epl'],
  g419: ['sup', 'apl', 'epl', 'epb', 'fdp', 'fcu'], g420: ['sup'], g427: ['thenar', 'hypo', 'addp', 'lumb'], g423: ['thenar', 'hypo', 'fds', 'fdp'],
  g421: ['prq', 'fcr', 'pl', 'fcu', 'fds', 'fdp', 'fpl', 'apl', 'epb', 'ecrl', 'ecrb', 'ed', 'ecu', 'epl'], g213: ['brach', 'sup', 'prt', 'prq', 'fdp', 'fpl', 'bic', 'brrad'],
  g219: ['fcu', 'thenar', 'hypo', 'addp', 'inteross', 'fds', 'fdp', 'fpl']
});

Object.assign(OB.KAPITLER.find(k => k.id === 'albue'), {
  klar: true,
  intro: 'Fra albuebøjningen til fingerspidserne. Her skal du kende tre nerver rigtig godt, for deres skadebilleder ser du igen og igen.',
  r3d: ARM, view3d: 'front', side: 'Højre arm', f3d: ['b_radius', 'b_ulna', 'b_ossacarpi'],
  front: ['bic', 'brach', 'prt', 'prq', 'fcr', 'pl', 'fcu', 'fds', 'fdp', 'fpl', 'thenar', 'hypo', 'addp', 'lumb', 'b_radius', 'b_ulna', 'b_ossacarpi']
});
