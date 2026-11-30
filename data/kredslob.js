// Øvebord · Kapitel VIII: Hjerte, lunger og kredsløb. Plancher: Gray's Anatomy (1918), offentligt domæne. Diagrammer: Øvebord.
Object.assign(OB.PLANCHER, {
  g490: { t: 'Hjertet og lungerne forfra', d: 'Hjertesækken er åbnet. Hjertet ligger i mediastinum mellem lungerne.' },
  g491: { t: 'Hjertet bagfra', d: 'Venstre atrium og lungevenerne ligger bagerst.' },
  g493: { t: 'Hjertets højre side åbnet', d: 'Trikuspidalklappen med chordae tendineae og papillærmuskler.' },
  g496: { t: 'Hjertets venstre side åbnet', d: 'Mitralklappen og den tykke væg i venstre ventrikel.' },
  g495: { t: 'Hjerteklapperne set ovenfra', d: 'De fire klapper ligger i samme plan.' },
  g970: { t: 'Hjerte og lunger forfra', d: 'De store kar: aorta, truncus pulmonalis og v. cava superior.' },
  g965: { t: 'Lungerne og pleura i brystkassen', d: 'Pleura når et par ribben længere ned end lungerne.' },
  g961: { t: 'Larynx, trachea og bronchier', d: 'Trachea deler sig i højre og venstre hovedbronchus.' },
  g962: { t: 'Bronchietræet i lungerne', d: 'Højre lunge har tre lapper, venstre to.' },
  g975: { t: 'En lungelobulus', d: 'Alveolerne omgives af kapillærer fra a. pulmonalis.' },
  g599: { t: 'Ductus thoracicus', d: 'Kroppens største lymfekar munder ud i venevinklen på venstre side.' },
  g806: { t: 'N. phrenicus til diaphragma', d: 'Nerven løber ned over hjertesækken på hver side.' },
  g1034: { t: 'Bryst- og bughulens organer forfra', d: 'Lungerne, hjertet og diaphragma over bugens organer.' },
  'd-kredslob': { t: 'Det lille og det store kredsløb', d: 'Højre side pumper til lungerne, venstre side til resten af kroppen.', src: 'img/d-kredslob.svg' },
  'd-ledning': { t: 'Hjertets ledningssystem og EKG', d: 'Impulsen går fra SA-knuden gennem AV-knuden og His’ bundt ud i ventriklerne.', src: 'img/d-ledning.svg' }
});

OB.LEKTIONER.kredslob = [
  {
    nr: 'I', titel: 'Hjertets opbygning', min: 10,
    intro: 'Hjertet er to pumper side om side. Den højre sender blodet til lungerne, den venstre ud i resten af kroppen.',
    plancher: ['g490', 'd-kredslob', 'g493', 'g496', 'g495', 'g491'],
    afsnit: [
      { h: 'Hvor ligger hjertet?', p: '<p>I <b>mediastinum</b>, midt i brystkassen mellem lungerne, med omkring to tredjedele til venstre for midtlinjen. Spidsen, <b>apex</b>, peger nedad, fremad og til venstre og ligger cirka ud for 5. interkostalrum. Hjertet er omgivet af hjertesækken, <b>pericardium</b>.</p>' },
      { h: 'Fire kamre', p: '<p><b>Atrierne</b> modtager blodet, <b>ventriklerne</b> pumper det ud. Højre atrium modtager iltfattigt blod fra kroppen gennem v. cava superior og inferior. Højre ventrikel pumper det til lungerne gennem truncus pulmonalis. Venstre atrium modtager iltrigt blod fra lungevenerne, og venstre ventrikel pumper det ud i aorta. Væggen i <b>venstre ventrikel</b> er cirka tre gange så tyk som i højre, fordi den skal pumpe mod et meget højere tryk.</p>' },
      { h: 'Fire klapper', p: '<table class="rom"><thead><tr><th>Klap</th><th>Mellem</th></tr></thead><tbody><tr><td>Trikuspidalklappen</td><td>Højre atrium og højre ventrikel</td></tr><tr><td>Pulmonalklappen</td><td>Højre ventrikel og truncus pulmonalis</td></tr><tr><td>Mitralklappen</td><td>Venstre atrium og venstre ventrikel</td></tr><tr><td>Aortaklappen</td><td>Venstre ventrikel og aorta</td></tr></tbody></table><p>Klapperne mellem atrier og ventrikler holdes af <b>chordae tendineae</b> og <b>papillærmusklerne</b>, så de ikke slår tilbage, når ventriklen trækker sig sammen.</p>' },
      { h: 'Hjertets egen blodforsyning', p: '<p>Hjertemusklen får blod fra <b>kranspulsårerne</b>, der udgår lige over aortaklappen. <b>A. coronaria sinistra</b> deler sig i en forreste gren ned mellem ventriklerne og en gren rundt om til venstre. <b>A. coronaria dextra</b> løber rundt om til højre og bagud.</p>' }
    ],
    strukturer: [],
    klinik: '<p>Ved en <b>blodprop i hjertet</b> lukker en kranspulsåre, og den del af hjertemusklen, den forsyner, dør, hvis blodet ikke kommer igen. Hjerterehabilitering med træning er en vigtig fysioterapeutisk opgave bagefter. Træningen tilrettelægges ud fra patientens symptomer og undersøgelser.</p>',
    quiz: [
      { q: 'Hvilken klap sidder mellem venstre atrium og venstre ventrikel?', a: ['Trikuspidalklappen', 'Mitralklappen', 'Aortaklappen', 'Pulmonalklappen'], r: 1, x: 'Mitralklappen (bicuspidalklappen) har to flige.' },
      { q: 'Hvorfor er væggen i venstre ventrikel tykkest?', a: ['Den modtager mest blod', 'Den pumper mod det høje tryk i det store kredsløb', 'Den pumper til lungerne', 'Den indeholder SA-knuden'], r: 1, x: 'Det store kredsløb har et meget højere tryk end lungekredsløbet.' },
      { q: 'Hvor modtager højre atrium blodet fra?', a: ['Lungevenerne', 'Aorta', 'V. cava superior og inferior', 'Truncus pulmonalis'], r: 2, x: 'Det iltfattige blod fra kroppen kommer gennem de to hulvener.' },
      { q: 'Hvad forhindrer AV-klapperne i at slå tilbage?', a: ['Pericardium', 'Chordae tendineae og papillærmusklerne', 'Kranspulsårerne', 'His’ bundt'], r: 1, x: 'Papillærmusklerne trækker sig sammen og holder fligene via chordae tendineae.' }
    ]
  },
  {
    nr: 'II', titel: 'Hjertets pumpe og el-system', min: 10,
    intro: 'Hvert hjerteslag starter med en elektrisk impuls i højre atrium. Det er den, du ser på et EKG.',
    anim: 'hjerte',
    plancher: ['d-ledning', 'd-kredslob', 'g970', 'g495'],
    afsnit: [
      { h: 'Ledningssystemet', p: '<ol><li><b>SA-knuden</b> i højre atrium er hjertets pacemaker. Den sender impulser af sig selv, normalt 60–100 gange i minuttet i hvile.</li><li>Impulsen spreder sig over atrierne til <b>AV-knuden</b>, der forsinker den lidt, så atrierne når at tømme sig.</li><li>Gennem <b>His’ bundt</b> og de to <b>grenbundter</b> i skillevæggen.</li><li>Ud i ventriklerne gennem <b>Purkinjefibrene</b>, så ventriklerne trækker sig sammen nedefra og op.</li></ol>' },
      { h: 'EKG’et', p: '<p><b>P-takken</b> er atriernes depolarisering. <b>QRS-komplekset</b> er ventriklernes depolarisering, lige før de trækker sig sammen. <b>T-takken</b> er ventriklernes repolarisering.</p>' },
      { h: 'Hjertets cyklus og hjertelyde', p: '<p><b>Systole</b> er sammentrækningen, <b>diastole</b> er afslapningen, hvor ventriklerne fyldes. Den første hjertelyd er AV-klapperne, der lukker i starten af systolen. Den anden er aorta- og pulmonalklappen, der lukker i starten af diastolen.</p>' },
      { h: 'Minutvolumen', p: '<p><b>Minutvolumen = slagvolumen × puls.</b> I hvile er det cirka 70 ml × 70 slag ≈ 5 liter i minuttet, altså omtrent hele blodvolumen én gang i minuttet. Et normalt blodtryk i hvile er omkring 120/80 mmHg: det systoliske tryk over det diastoliske.</p>' }
    ],
    strukturer: [],
    klinik: '<p><b>Atrieflimren</b> er den hyppigste rytmeforstyrrelse. Atrierne trækker sig ikke ordentligt sammen, pulsen bliver uregelmæssig, og der er risiko for blodpropper. Mærk altid pulsen i et helt minut, hvis den føles uregelmæssig.</p>',
    quiz: [
      { q: 'Hvor sidder hjertets pacemaker?', a: ['AV-knuden', 'SA-knuden i højre atrium', 'His’ bundt', 'Venstre ventrikel'], r: 1, x: 'SA-knuden i højre atrium sætter normalt rytmen.' },
      { q: 'Hvad viser QRS-komplekset?', a: ['Atriernes depolarisering', 'Ventriklernes depolarisering', 'Ventriklernes repolarisering', 'At klapperne lukker'], r: 1, x: 'QRS er den elektriske impuls gennem ventriklerne.' },
      { q: 'Slagvolumen er 70 ml og pulsen 70. Hvad er minutvolumen ca.?', a: ['0,5 l/min', '2 l/min', '5 l/min', '10 l/min'], r: 2, x: '70 ml × 70 = 4.900 ml, altså cirka 5 liter i minuttet.' },
      { q: 'Hvad skaber den anden hjertelyd?', a: ['AV-klapperne, der lukker', 'Aorta- og pulmonalklappen, der lukker', 'Atrierne, der trækker sig sammen', 'Blodet i kranspulsårerne'], r: 1, x: 'Den anden hjertelyd markerer starten af diastolen.' }
    ]
  },
  {
    nr: 'III', titel: 'Kar, blodtryk og lymfe', min: 8,
    intro: 'Arterierne fører blodet ud under højt tryk, kapillærerne udveksler stoffer, og venerne fører blodet tilbage, hjulpet af musklerne.',
    plancher: ['d-kredslob', 'g599', 'g606', 'g610'],
    afsnit: [
      { h: 'Karrenes opgaver', p: '<table class="rom"><thead><tr><th>Kar</th><th>Opgave</th></tr></thead><tbody><tr><td>Store arterier</td><td>Elastiske. Udjævner trykket fra hvert hjerteslag.</td></tr><tr><td>Arterioler</td><td>Glat muskulatur. Styrer modstanden og dermed blodtrykket og hvor blodet går hen.</td></tr><tr><td>Kapillærer</td><td>Tynde vægge. Her udveksles ilt, næring og affald med vævet.</td></tr><tr><td>Vener</td><td>Tynde vægge og klapper. Rummer omkring to tredjedele af blodet.</td></tr></tbody></table>' },
      { h: 'Muskelpumpen', p: '<p>I benene skal blodet tilbage op mod tyngdekraften. Når læggens muskler trækker sig sammen, presses de dybe vener, og klapperne sørger for, at blodet kun kan løbe mod hjertet. Derfor kan aktive ankelbevægelser forebygge hævelse og blodpropper efter operationer.</p>' },
      { h: 'Lymfesystemet', p: '<p>En lille del af væsken fra kapillærerne går ikke tilbage i venerne. Den samles i <b>lymfekar</b> og filtreres i <b>lymfeknuder</b>. Lymfen fra det meste af kroppen samles i <b>ductus thoracicus</b> og løber ud i venevinklen på venstre side af halsen. Højre side af hoved, hals og bryst samt højre arm drænes til højre venevinkel.</p>' }
    ],
    strukturer: [],
    klinik: '<p><b>Lymfødem</b> opstår, når lymfen ikke kan løbe væk, fx efter fjernelse af lymfeknuder. Behandlingen er kompression, manuel lymfedrænage, aktive øvelser og elevation. <b>Dyb venetrombose</b> giver et hævet, varmt og ømt ben. Det kræver lægevurdering, før du træner patienten.</p>',
    quiz: [
      { q: 'Hvor sker udvekslingen af ilt og næring med vævet?', a: ['I arteriolerne', 'I kapillærerne', 'I venerne', 'I lymfeknuderne'], r: 1, x: 'Kapillærernes tynde vægge tillader udveksling.' },
      { q: 'Hvilke kar styrer især modstanden og blodtrykket?', a: ['Aorta', 'Arteriolerne', 'Kapillærerne', 'Venerne'], r: 1, x: 'Arteriolernes glatte muskulatur kan trække sig sammen eller slappe af.' },
      { q: 'Hvor løber ductus thoracicus ud?', a: ['I højre atrium', 'I venevinklen på venstre side', 'I v. cava inferior', 'I venevinklen på højre side'], r: 1, x: 'Ductus thoracicus munder ud i venstre venevinkel.' },
      { q: 'Hvad hjælper blodet tilbage op fra benene?', a: ['Arteriolerne', 'Muskelpumpen og veneklapperne', 'Lymfeknuderne', 'Tyngdekraften'], r: 1, x: 'Læggens muskler presser venerne, og klapperne styrer retningen.' }
    ]
  },
  {
    nr: 'IV', titel: 'Lungerne og vejrtrækningen', min: 10,
    intro: 'Luften skal ned gennem et træ af rør til omkring 300 millioner små alveoler. Her er der kun en tynd væg mellem luften og blodet.',
    plancher: ['g961', 'g962', 'g965', 'g975', 'g806', 'g1034'],
    afsnit: [
      { h: 'Luftvejene', p: '<p>Næse og mund, pharynx, larynx og <b>trachea</b>, der deler sig i højre og venstre <b>hovedbronchus</b>. Højre hovedbronchus er kortere, bredere og mere lodret end venstre, så fremmedlegemer havner oftest i højre lunge. Bronchierne deler sig igen og igen til bronchioler og ender i <b>alveolerne</b>.</p>' },
      { h: 'Lungerne og pleura', p: '<p>Højre lunge har <b>tre lapper</b>, venstre har <b>to</b>, fordi hjertet tager plads. Hver lunge er dækket af <b>pleura visceralis</b>, og brystkassens inderside af <b>pleura parietalis</b>. Mellem dem er en tynd væskefilm, der får lungerne til at følge med, når brystkassen udvider sig.</p>' },
      { h: 'Vejrtrækningens muskler', p: '<ul><li><b>Indånding i hvile</b>: diaphragma (n. phrenicus, C3–C5) trækker sig ned, og mm. intercostales externi løfter ribbenene.</li><li><b>Hjælpemuskler ved dyb indånding</b>: sternocleidomastoideus, scaleni og pectoralis minor.</li><li><b>Udånding i hvile</b> er passiv: lungerne trækker sig sammen af sig selv.</li><li><b>Forceret udånding</b>: bugmusklerne og mm. intercostales interni.</li></ul>' },
      { h: 'Volumener', p: '<table class="rom"><thead><tr><th>Mål</th><th>Ca. hos en voksen</th></tr></thead><tbody><tr><td>Tidalvolumen (et almindeligt åndedrag)</td><td>0,5 l</td></tr><tr><td>Vitalkapacitet (største udånding efter største indånding)</td><td>4–5 l</td></tr><tr><td>Residualvolumen (det, der altid bliver tilbage)</td><td>1–1,5 l</td></tr></tbody></table><p class="note">Værdierne afhænger af højde, køn og alder.</p>' }
    ],
    strukturer: [],
    nerver: ['phr', 'ic'],
    klinik: '<p>Hos patienter med <b>KOL</b> er udåndingen besværet, og hjælpemusklerne arbejder ofte også i hvile. Fysioterapeuter bruger <b>vejrtrækningsteknikker</b>, fx læbepust, og <b>lungerehabilitering</b> med træning. Efter operationer i brystet eller maven forebygger dybe vejrtrækninger og tidlig mobilisering, at lungerne falder sammen.</p>',
    quiz: [
      { q: 'Hvor mange lapper har højre lunge?', a: ['To', 'Tre', 'Fire', 'Fem'], r: 1, x: 'Højre lunge har tre lapper, venstre to.' },
      { q: 'Hvilken muskel er den vigtigste ved indånding i hvile?', a: ['M. sternocleidomastoideus', 'Mm. intercostales interni', 'Diaphragma', 'M. rectus abdominis'], r: 2, x: 'Diaphragma står for det meste af indåndingen i hvile.' },
      { q: 'Hvordan foregår udånding i hvile?', a: ['Aktivt med bugmusklerne', 'Passivt', 'Med mm. intercostales externi', 'Med scaleni'], r: 1, x: 'Lungernes elasticitet trækker dem sammen af sig selv.' },
      { q: 'Hvorfor havner fremmedlegemer oftest i højre lunge?', a: ['Den er størst', 'Højre hovedbronchus er bredere og mere lodret', 'Den har tre lapper', 'Venstre bronchus er lukket af hjertet'], r: 1, x: 'Højre hovedbronchus fortsætter mere lige ned fra trachea.' }
    ]
  }
];

Object.assign(OB.KAPITLER.find(k => k.id === 'kredslob'), {
  klar: true,
  intro: 'Hjertet, karrene og lungerne. Det er dem, der leverer ilten til musklerne, og dem, du skal kende, når du træner patienter med hjerte- og lungesygdomme.'
});
