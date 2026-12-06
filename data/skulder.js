// Origo · indhold. Kapitel III: Skulderen.
// Teksterne er skrevet til Origo. Plancher: Gray's Anatomy (1918), offentligt domæne.
window.OB = window.OB || {};
OB.PL_M = { g409: ['trap', 'levsc', 'rhomb', 'lat', 'delt', 'infra', 'tmaj'], g203: ['supra', 'infra', 'tmin', 'tmaj', 'delt', 'trap'], g818: ['supra', 'infra', 'tmin', 'delt', 'tri'], g207: ['subsc', 'lat', 'tmaj', 'pecmaj', 'delt', 'corb', 'brach'], g200: ['trap', 'delt', 'pecmaj'] };

OB.PLANCHER = {
  g200: { t: 'Clavicula set ovenfra', d: 'Med muskelfæsterne for trapezius, deltoideus, pectoralis major og sternocleidomastoideus.' },
  g203: { t: 'Scapula, bagsiden', d: 'Fossa supra- og infraspinata, spina scapulae og acromion med muskelfæsterne tegnet ind.' },
  g204: { t: 'Thorax og skulderbælte bagfra', d: 'Scapula ligger på thorax ud for costa 2–7.' },
  g207: { t: 'Humerus forfra', d: 'Caput, collum anatomicum og chirurgicum, tuberculum majus og minus, sulcus intertubercularis og tuberositas deltoidea.' },
  g325: { t: 'Sternoclavicularleddet forfra', d: 'Ledskiven (discus articularis) deler leddet i to kamre.' },
  g326: { t: 'Skulderleddet og AC-leddet', d: 'Lig. coracoacromiale danner taget over leddet. Lig. coracoclaviculare (conoideum og trapezoideum) holder clavicula nede.' },
  g327: { t: 'Skulderleddets kapsel, udspilet', d: 'Kapslen er løs og rummelig nedadtil. Det giver bevægelighed, men gør leddet ustabilt.' },
  g409: { t: 'Musklerne mellem arm og ryg', d: 'Trapezius, latissimus dorsi, deltoideus og på højre side de dybere rhomboidei og levator scapulae.' },
  g410: { t: 'Brystet og overarmen, overfladisk', d: 'Pectoralis major og deltoideus. Mellem dem ligger sulcus deltoideopectoralis med v. cephalica.' },
  g411: { t: 'Brystet og overarmen, dybt', d: 'Pectoralis minor, serratus anterior, subscapularis og coracobrachialis.' },
  g412: { t: 'Skulderbladets muskler bagfra', d: 'Supraspinatus, infraspinatus, teres minor og teres major med triceps nedenunder.' },
  g523: { t: 'A. axillaris og dens grene', d: 'Arterien deles i tre dele af m. pectoralis minor.' },
  g576: { t: 'V. axillaris og dens tilløb', d: 'Venen ligger medialt for arterien i axillen.' },
  g606: { t: 'Armens lymfekar og axillens lymfeknuder', d: 'Det meste af armens lymfe løber til lymfeknuderne i axillen.' },
  g807: { t: 'Plan over plexus brachialis', d: 'Rødder C5–T1, trunci, fasciculi og de endelige nerver.' },
  g808: { t: 'Plexus brachialis på plads', d: 'Plexus løber mellem m. scalenus anterior og medius og videre under clavicula.' },
  g812: { t: 'Armens hudinnervation', d: 'Bemærk n. axillaris’ felt over deltoideus.' },
  g818: { t: 'N. suprascapularis, axillaris og radialis', d: 'N. axillaris løber bag om collum chirurgicum sammen med a. circumflexa humeri posterior.' }
};

// Muskler. id = samme nøgle som i 3D-modellen.
OB.MUSKLER = {
  supra: { n: 'M. supraspinatus', g: 'Rotatorcuffen', o: 'Fossa supraspinata', i: 'Tuberculum majus, øverste facet', inn: 'N. suprascapularis', rod: 'C5–C6', f: 'Starter abduktionen og holder caput humeri centreret i cavitas glenoidalis.' },
  infra: { n: 'M. infraspinatus', g: 'Rotatorcuffen', o: 'Fossa infraspinata', i: 'Tuberculum majus, midterste facet', inn: 'N. suprascapularis', rod: 'C5–C6', f: 'Udadrotation. Stabiliserer caput humeri bagfra.' },
  tmin: { n: 'M. teres minor', g: 'Rotatorcuffen', o: 'Margo lateralis scapulae, øverste del', i: 'Tuberculum majus, nederste facet', inn: 'N. axillaris', rod: 'C5–C6', f: 'Udadrotation. Stabiliserer caput humeri bagfra.' },
  subsc: { n: 'M. subscapularis', g: 'Rotatorcuffen', o: 'Fossa subscapularis på forsiden af scapula', i: 'Tuberculum minus', inn: 'Nn. subscapulares superior og inferior', rod: 'C5–C6', f: 'Indadrotation. Den største cuff-muskel og den vigtigste forreste stabilisator.' },
  delt: { n: 'M. deltoideus', g: 'Skulderens store muskler', o: 'Laterale tredjedel af clavicula, acromion og spina scapulae', i: 'Tuberositas deltoidea humeri', inn: 'N. axillaris', rod: 'C5–C6', f: 'Pars acromialis abducerer. Pars clavicularis flekterer og indadroterer. Pars spinalis ekstenderer og udadroterer.' },
  pecmaj: { n: 'M. pectoralis major', g: 'Skulderens store muskler', o: 'Mediale halvdel af clavicula, sternum og costalbrusk 1–6', i: 'Crista tuberculi majoris', inn: 'Nn. pectorales medialis og lateralis', rod: 'C5–T1', f: 'Adduktion og indadrotation. Pars clavicularis flekterer skulderen.' },
  lat: { n: 'M. latissimus dorsi', g: 'Skulderens store muskler', o: 'Proc. spinosi T7–L5 via fascia thoracolumbalis, crista iliaca og costa 9–12', i: 'Bunden af sulcus intertubercularis', inn: 'N. thoracodorsalis', rod: 'C6–C8', f: 'Ekstension, adduktion og indadrotation. Trækker kroppen op mod armen, fx i en pull-up.' },
  tmaj: { n: 'M. teres major', g: 'Skulderens store muskler', o: 'Angulus inferior scapulae', i: 'Crista tuberculi minoris', inn: 'N. subscapularis inferior', rod: 'C5–C7', f: 'Ekstension, adduktion og indadrotation. Arbejder sammen med latissimus dorsi.' },
  corb: { n: 'M. coracobrachialis', g: 'Skulderens store muskler', o: 'Proc. coracoideus', i: 'Medialsiden af humerus, midt på skaftet', inn: 'N. musculocutaneus', rod: 'C5–C7', f: 'Fleksion og adduktion af skulderen.' },
  trap: { n: 'M. trapezius', g: 'Scapulas muskler', o: 'Protuberantia occipitalis externa, linea nuchae superior, lig. nuchae og proc. spinosi C7–T12', i: 'Laterale tredjedel af clavicula, acromion og spina scapulae', inn: 'N. accessorius (CN XI)', rod: '+ C3–C4', f: 'Pars descendens eleverer, pars transversa retraherer, pars ascendens deprimerer. Sammen roterer de scapula opad.' },
  levsc: { n: 'M. levator scapulae', g: 'Scapulas muskler', o: 'Proc. transversi C1–C4', i: 'Margo medialis scapulae over spina og angulus superior', inn: 'N. dorsalis scapulae', rod: 'C3–C5', f: 'Eleverer scapula og roterer den nedad.' },
  rhomb: { n: 'Mm. rhomboidei', g: 'Scapulas muskler', o: 'Proc. spinosi C7–T5', i: 'Margo medialis scapulae', inn: 'N. dorsalis scapulae', rod: 'C4–C5', f: 'Retraherer, eleverer og roterer scapula nedad.' },
  serr: { n: 'M. serratus anterior', g: 'Scapulas muskler', o: 'Ydersiden af costa 1–8/9', i: 'Margo medialis scapulae, forsiden', inn: 'N. thoracicus longus', rod: 'C5–C7', f: 'Protraherer og roterer scapula opad. Holder scapula ind mod thorax.' },
  pecmin: { n: 'M. pectoralis minor', g: 'Scapulas muskler', o: 'Costa 3–5', i: 'Proc. coracoideus', inn: 'N. pectoralis medialis', rod: 'C8–T1', f: 'Deprimerer, protraherer og tipper scapula fremad. Hjælper ved dyb indånding.' },
  subcl: { n: 'M. subclavius', g: 'Scapulas muskler', o: 'Costa 1', i: 'Undersiden af clavicula', inn: 'N. subclavius', rod: 'C5–C6', f: 'Holder clavicula ind mod sternum og stabiliserer SC-leddet.' },
  bic: { n: 'M. biceps brachii', g: 'Overarmen', o: 'Caput longum: tuberculum supraglenoidale. Caput breve: proc. coracoideus', i: 'Tuberositas radii og aponeurosis bicipitalis', inn: 'N. musculocutaneus', rod: 'C5–C6', f: 'Flekterer albuen og supinerer underarmen. Hjælper med skulderfleksion.' },
  tri: { n: 'M. triceps brachii', g: 'Overarmen', o: 'Caput longum: tuberculum infraglenoidale. Caput laterale og mediale: bagsiden af humerus', i: 'Olecranon', inn: 'N. radialis', rod: 'C6–C8', f: 'Ekstenderer albuen. Caput longum ekstenderer også skulderen.' }
};

OB.KNOGLER = {
  b_scapula: { n: 'Scapula', da: 'Skulderblad', punkter: ['Acromion', 'Processus coracoideus', 'Spina scapulae', 'Cavitas glenoidalis', 'Fossa supraspinata', 'Fossa infraspinata', 'Fossa subscapularis', 'Angulus superior og inferior', 'Margo medialis og lateralis', 'Tuberculum supra- og infraglenoidale'] },
  b_clavicula: { n: 'Clavicula', da: 'Kraveben', punkter: ['Extremitas sternalis', 'Extremitas acromialis', 'Tuberculum conoideum', 'Linea trapezoidea'] },
  b_humerus: { n: 'Humerus', da: 'Overarmsknogle', punkter: ['Caput humeri', 'Collum anatomicum', 'Collum chirurgicum', 'Tuberculum majus', 'Tuberculum minus', 'Sulcus intertubercularis', 'Tuberositas deltoidea', 'Sulcus nervi radialis'] }
};

OB.NERVER = {
  ss: { n: 'N. suprascapularis', rod: 'C5–C6', fra: 'Truncus superior', til: 'M. supraspinatus og m. infraspinatus', note: 'Løber gennem incisura scapulae. Kan klemmes her og give svaghed i udadrotation og abduktion.' },
  ax: { n: 'N. axillaris', rod: 'C5–C6', fra: 'Fasciculus posterior', til: 'M. deltoideus og m. teres minor. Huden over nederste del af deltoideus.', note: 'Slynger sig bag om collum chirurgicum. Kan skades ved fraktur af collum chirurgicum eller ved skulderluksation.' },
  tl: { n: 'N. thoracicus longus', rod: 'C5–C7', fra: 'Rødderne direkte', til: 'M. serratus anterior', note: 'Løber langt nede på thorax’ side. Skade giver scapula alata.' },
  ds: { n: 'N. dorsalis scapulae', rod: 'C5', fra: 'Roden C5 direkte', til: 'Mm. rhomboidei og m. levator scapulae', note: '' },
  td: { n: 'N. thoracodorsalis', rod: 'C6–C8', fra: 'Fasciculus posterior', til: 'M. latissimus dorsi', note: '' },
  sub: { n: 'Nn. subscapulares', rod: 'C5–C6', fra: 'Fasciculus posterior', til: 'M. subscapularis og m. teres major', note: '' },
  pec: { n: 'Nn. pectorales', rod: 'C5–T1', fra: 'Fasciculus lateralis og medialis', til: 'M. pectoralis major og minor', note: '' },
  mc: { n: 'N. musculocutaneus', rod: 'C5–C7', fra: 'Fasciculus lateralis', til: 'M. coracobrachialis, m. biceps brachii og m. brachialis', note: '' },
  ra: { n: 'N. radialis', rod: 'C5–T1', fra: 'Fasciculus posterior', til: 'M. triceps og underarmens ekstensorer', note: 'Ligger i sulcus nervi radialis på bagsiden af humerus.' },
  acc: { n: 'N. accessorius (CN XI)', rod: 'Hjernenerve', fra: 'Hjernestammen og øvre halsmarv', til: 'M. trapezius og m. sternocleidomastoideus', note: 'Ikke en del af plexus brachialis.' }
};

OB.KAPITLER = [
  { id: 'bevaegelser', nr: 'I', titel: 'Bevægelser og planer', klar: false },
  { id: 'knogler', nr: 'II', titel: 'Knogler og led', klar: false },
  { id: 'skulder', nr: 'III', titel: 'Skulderen', klar: true, intro: 'Kroppens mest bevægelige led. Det betaler for bevægeligheden med stabilitet, og derfor ser du det igen og igen i klinikken.',
    r3d: ['trap', 'levsc', 'rhomb', 'serr', 'pecmin', 'subcl', 'pecmaj', 'lat', 'delt', 'supra', 'infra', 'tmin', 'tmaj', 'subsc', 'corb', 'bic', 'tri', 'b_scapula', 'b_clavicula', 'b_humerus', 'b_costae', 'b_sternum', 'b_vertebraethoracicae', 'b_vertebraecervicales'],
    f3d: ['b_scapula', 'b_clavicula', 'b_humerus'], view3d: 'back', side: 'Højre skulder', front: ['pecmaj', 'pecmin', 'subcl', 'serr', 'corb', 'bic', 'subsc'] },
  { id: 'albue', nr: 'IV', titel: 'Albue, underarm og hånd', klar: false },
  { id: 'hofte', nr: 'V', titel: 'Hofte og knæ', klar: false },
  { id: 'fod', nr: 'VI', titel: 'Fod og ankel', klar: false },
  { id: 'ryg', nr: 'VII', titel: 'Ryg, bug og hals', klar: false },
  { id: 'kredslob', nr: 'VIII', titel: 'Hjerte, lunger og kredsløb', klar: false },
  { id: 'fysiologi', nr: 'IX', titel: 'Fysiologi under arbejde', klar: false },
  { id: 'patologi', nr: 'X', titel: 'Patologi og farmakologi', klar: false },
  { id: 'fordoejelse', nr: 'XI', titel: 'Fordøjelse og ernæring', klar: false }
];

OB.LEKTIONER = {
  skulder: [
    {
      nr: 'I', titel: 'Knoglerne og leddene', min: 9,
      intro: 'Skulderen er ikke ét led, men fire, der arbejder sammen. Når du løfter armen, bevæger alle fire sig.',
      tredje: { vis: ['b_scapula', 'b_clavicula', 'b_humerus'], fokus: ['b_scapula', 'b_clavicula', 'b_humerus'], view: 'front' },
      plancher: ['g326', 'g203', 'g207', 'g200', 'g325', 'g327'],
      afsnit: [
        { h: 'Fire led i ét kompleks', p: '<ul><li><b>Art. glenohumeralis</b> mellem caput humeri og cavitas glenoidalis. Det er det, man normalt kalder skulderleddet.</li><li><b>Art. acromioclavicularis</b> (AC-leddet) mellem acromion og clavicula.</li><li><b>Art. sternoclavicularis</b> (SC-leddet) mellem clavicula og sternum. Det er armens eneste knoglede forbindelse til resten af skelettet.</li><li><b>Den scapulothorakale glideflade</b>, hvor scapula glider på thorax. Det er ikke et rigtigt led med kapsel, men det bevæger sig som et.</li></ul>' },
        { h: 'Mobilitet frem for stabilitet', p: '<p>Cavitas glenoidalis er flad og kun omkring en tredjedel så stor som caput humeri. <b>Labrum glenoidale</b>, en ring af fibrøs brusk, gør skålen lidt dybere. Kapslen er løs, især nedadtil. Resultatet er stort bevægeudslag, men leddet holdes mest på plads af muskler, især rotatorcuffen.</p>' },
        { h: 'Skulderrytmen', p: '<p>Ved fuld abduktion til ca. 180° står art. glenohumeralis for omkring 120° og scapula, der roterer opad på thorax, for omkring 60°. Forholdet kaldes den <b>scapulohumerale rytme</b> og er cirka 2:1. Hvis scapula ikke roterer, kommer armen ikke over vandret.</p>' },
        { h: 'Knoglepunkter du skal kunne finde', p: '<p>På <b>scapula</b>: acromion, processus coracoideus, spina scapulae, cavitas glenoidalis, fossa supraspinata, fossa infraspinata og fossa subscapularis, angulus inferior. På <b>humerus</b>: caput, collum anatomicum, collum chirurgicum, tuberculum majus og minus med sulcus intertubercularis imellem, og tuberositas deltoidea. På <b>clavicula</b>: den sternale og den acromiale ende.</p>' }
      ],
      strukturer: [],
      klinik: '<p><b>Clavicula</b> brækkes oftest på midten, typisk ved fald på en udstrakt arm eller på skulderen. <b>Collum chirurgicum</b> brækkes især hos ældre med osteoporose, og her ligger n. axillaris tæt på knoglen. Undersøg derfor deltoideus’ funktion og føleevnen over muskelen.</p>',
      quiz: [
        { q: 'Hvilket led er armens eneste knoglede forbindelse til resten af skelettet?', a: ['Art. glenohumeralis', 'Art. acromioclavicularis', 'Art. sternoclavicularis', 'Den scapulothorakale glideflade'], r: 2, x: 'Clavicula forbinder armen til sternum i SC-leddet. Alt andet hænger i muskler.' },
        { q: 'Omtrent hvor stor del af 180° abduktion står scapula for?', a: ['Ca. 30°', 'Ca. 60°', 'Ca. 90°', 'Ca. 120°'], r: 1, x: 'Den scapulohumerale rytme er cirka 2:1, altså 120° i skulderleddet og 60° fra scapula.' },
        { q: 'Hvilken nerve er i fare ved fraktur af collum chirurgicum humeri?', a: ['N. radialis', 'N. axillaris', 'N. suprascapularis', 'N. musculocutaneus'], r: 1, x: 'N. axillaris slynger sig bag om collum chirurgicum sammen med a. circumflexa humeri posterior.' },
        { q: 'Hvad gør labrum glenoidale?', a: ['Fæster bicepssenen til tuberculum majus', 'Gør ledskålen dybere', 'Forbinder acromion og clavicula', 'Dækker caput humeri med hyalin brusk'], r: 1, x: 'Labrum er en ring af fibrøs brusk på kanten af cavitas glenoidalis, der gør den flade skål lidt dybere.' }
      ]
    },
    {
      nr: 'II', titel: 'Rotatorcuffen', min: 8,
      intro: 'Fire små muskler holder caput humeri inde i den flade cavitas glenoidalis. Uden dem kan deltoideus ikke løfte armen.',
      tredje: { vis: ['supra', 'infra', 'tmin', 'subsc', 'delt', 'b_scapula', 'b_clavicula', 'b_humerus', 'b_costae'], fokus: ['supra', 'infra', 'tmin', 'subsc'], skjul: ['delt'], view: 'back' },
      plancher: ['g412', 'g203', 'g411', 'g818'],
      afsnit: [
        { h: 'SITS: husk dem i rækkefølge', p: '<p><b>S</b>upraspinatus, <b>I</b>nfraspinatus og <b>T</b>eres minor hæfter i den rækkefølge oppefra og ned på de tre facetter på tuberculum majus. <b>S</b>ubscapularis ligger alene på forsiden og hæfter på tuberculum minus. Alle fire sener smelter sammen med ledkapslen og danner en manchet om caput humeri.</p>' },
        { h: 'Hvad cuffen egentlig gør', p: '<p>Når deltoideus trækker, vil den løfte caput humeri op mod acromion. Cuffen trækker samtidig caput ned og ind i skålen. De to muskelgrupper danner et <b>kraftpar</b>: deltoideus løfter armen, og cuffen holder omdrejningspunktet på plads. Derfor giver en svag cuff smerter og nedsat kraft, selv om deltoideus er stærk.</p>' },
        { h: 'Rotationerne', p: '<p>Bagfra roterer <b>infraspinatus og teres minor udad</b>. Forfra roterer <b>subscapularis indad</b>. <b>Supraspinatus</b> starter abduktionen. Husk, at teres minor innerveres af n. axillaris, mens supra- og infraspinatus begge innerveres af n. suprascapularis.</p>' }
      ],
      strukturer: ['supra', 'infra', 'tmin', 'subsc'],
      klinik: '<p>Supraspinatussenen løber under acromion og lig. coracoacromiale og kan klemmes ved <b>impingement</b>. Patienten har typisk en <b>smertefuld bue</b> omkring 60–120° abduktion. Test den med <b>Jobes test</b> (empty can). Udadrotation mod modstand tester infraspinatus og teres minor, og <b>lift-off-testen</b> tester subscapularis.</p>',
      quiz: [
        { q: 'Hvilken nerve innerverer m. teres minor?', a: ['N. suprascapularis', 'N. axillaris', 'N. subscapularis', 'N. radialis'], r: 1, x: 'Teres minor er den eneste cuff-muskel, der innerveres af n. axillaris, ligesom deltoideus.' },
        { q: 'Hvor hæfter m. subscapularis?', a: ['Tuberculum majus, øverste facet', 'Tuberculum majus, nederste facet', 'Tuberculum minus', 'Crista tuberculi minoris'], r: 2, x: 'Subscapularis er den eneste cuff-muskel på forsiden og den eneste, der hæfter på tuberculum minus.' },
        { q: 'Hvilken cuff-muskel starter abduktionen?', a: ['M. supraspinatus', 'M. infraspinatus', 'M. teres minor', 'M. subscapularis'], r: 0, x: 'Supraspinatus starter abduktionen og centrerer samtidig caput humeri.' },
        { q: 'Hvilke to muskler roterer skulderen udad?', a: ['Subscapularis og teres major', 'Infraspinatus og teres minor', 'Supraspinatus og deltoideus', 'Latissimus dorsi og teres major'], r: 1, x: 'Infraspinatus og teres minor ligger bag på scapula og trækker tuberculum majus bagud.' }
      ]
    },
    {
      nr: 'III', titel: 'Deltoideus og scapulas muskler', min: 10,
      intro: 'De store muskler flytter armen. Scapulas muskler sørger for, at skålen følger med og står rigtigt.',
      tredje: { vis: ['delt', 'pecmaj', 'lat', 'tmaj', 'trap', 'rhomb', 'levsc', 'serr', 'pecmin', 'b_scapula', 'b_clavicula', 'b_humerus', 'b_costae', 'b_sternum', 'b_vertebraethoracicae', 'b_vertebraecervicales'], fokus: ['delt', 'trap', 'serr', 'rhomb', 'levsc'], view: 'back' },
      plancher: ['g409', 'g410', 'g411', 'g204'],
      afsnit: [
        { h: 'Deltoideus i tre dele', p: '<p>Deltoideus har tre dele med hver sin funktion. <b>Pars clavicularis</b> forrest flekterer og indadroterer. <b>Pars acromialis</b> i midten abducerer. <b>Pars spinalis</b> bagest ekstenderer og udadroterer. Hele muskelen hæfter på tuberositas deltoidea og innerveres af n. axillaris.</p>' },
        { h: 'De store adduktorer og indadrotatorer', p: '<p><b>Pectoralis major</b> fortil og <b>latissimus dorsi</b> og <b>teres major</b> bagtil adducerer og indadroterer. Latissimus og teres major ekstenderer også. Et godt huskeord: latissimus hæfter i bunden af sulcus intertubercularis, mellem pectoralis major på den laterale kant og teres major på den mediale.</p>' },
        { h: 'Scapulas stabilisatorer', p: '<ul><li><b>Trapezius</b>: pars descendens eleverer, pars transversa retraherer, pars ascendens deprimerer.</li><li><b>Rhomboidei</b> og <b>levator scapulae</b> retraherer og eleverer og roterer scapula nedad.</li><li><b>Serratus anterior</b> protraherer og holder scapula ind mod thorax.</li><li><b>Pectoralis minor</b> tipper scapula fremad og nedad.</li></ul>' },
        { h: 'Opadrotationen er et samarbejde', p: '<p>Når armen løftes over vandret, roterer scapula opad. Det klarer <b>trapezius’ øvre og nedre del sammen med serratus anterior</b>. De trækker i hver sin ende af scapula, og scapula drejer om en akse nær midten.</p>' }
      ],
      strukturer: ['delt', 'pecmaj', 'lat', 'tmaj', 'trap', 'serr', 'rhomb', 'levsc', 'pecmin'],
      klinik: '<p>Skade på <b>n. thoracicus longus</b> lammer serratus anterior. Den mediale kant af scapula løfter sig fra thorax, særligt når patienten skubber mod en væg: <b>scapula alata</b>. Skade på <b>n. accessorius</b>, fx ved operation på halsen, svækker trapezius, så skulderen hænger og armen ikke kan løftes helt.</p>',
      quiz: [
        { q: 'Hvilken del af deltoideus abducerer?', a: ['Pars clavicularis', 'Pars acromialis', 'Pars spinalis', 'Alle tre lige meget'], r: 1, x: 'Pars acromialis i midten er den egentlige abduktor. De to andre dele flytter armen frem og tilbage.' },
        { q: 'Skade på hvilken nerve giver scapula alata?', a: ['N. dorsalis scapulae', 'N. accessorius', 'N. thoracicus longus', 'N. thoracodorsalis'], r: 2, x: 'N. thoracicus longus innerverer serratus anterior, der holder scapula ind mod thorax.' },
        { q: 'Hvilke muskler roterer scapula opad?', a: ['Rhomboidei og levator scapulae', 'Trapezius og serratus anterior', 'Pectoralis minor og subclavius', 'Latissimus dorsi og teres major'], r: 1, x: 'Trapezius’ øvre og nedre del og serratus anterior trækker i hver sin ende af scapula, så den drejer opad.' },
        { q: 'Hvor hæfter m. latissimus dorsi?', a: ['Crista tuberculi majoris', 'Bunden af sulcus intertubercularis', 'Tuberositas deltoidea', 'Tuberculum minus'], r: 1, x: 'Latissimus hæfter i bunden af sulcus intertubercularis, mellem pectoralis major og teres major.' }
      ]
    },
    {
      nr: 'IV', titel: 'Nerver og kar', min: 10,
      intro: 'Plexus brachialis forsyner hele armen. For skulderen er det især n. suprascapularis og n. axillaris, du skal kende.',
      tredje: { vis: ['supra', 'infra', 'tmin', 'delt', 'serr', 'b_scapula', 'b_clavicula', 'b_humerus', 'b_costae', 'b_vertebraecervicales'], fokus: ['delt', 'tmin', 'supra', 'infra', 'serr'], view: 'back' },
      plancher: ['g807', 'g808', 'g818', 'g812', 'g523', 'g576', 'g606'],
      afsnit: [
        { h: 'Plexus brachialis på fem trin', p: '<p>Huskeregel: <b>R</b>ødder, <b>T</b>runci, <b>D</b>ivisiones, <b>F</b>asciculi og <b>G</b>rene. Rødderne <b>C5–T1</b> samles til tre trunci (superior, medius, inferior), der hver deler sig i en forreste og en bageste division. De bliver til tre fasciculi, navngivet efter deres placering om a. axillaris: <b>lateralis, posterior og medialis</b>. Fra dem udgår de fem store armnerver: n. musculocutaneus, n. axillaris, n. radialis, n. medianus og n. ulnaris.</p>' },
        { h: 'Skulderens egne nerver', p: '<ul><li><b>N. suprascapularis</b> (C5–C6) fra truncus superior til supra- og infraspinatus.</li><li><b>N. axillaris</b> (C5–C6) fra fasciculus posterior til deltoideus og teres minor.</li><li><b>N. thoracicus longus</b> (C5–C7) direkte fra rødderne til serratus anterior.</li><li><b>N. dorsalis scapulae</b> (C5) til rhomboidei og levator scapulae.</li><li><b>N. thoracodorsalis</b> (C6–C8) til latissimus dorsi.</li></ul>' },
        { h: 'A. axillaris: 1-2-3-reglen', p: '<p>A. subclavia hedder <b>a. axillaris</b> fra yderkanten af costa 1 til underkanten af teres major. Pectoralis minor deler den i tre dele, og del 1, 2 og 3 har 1, 2 og 3 grene:</p><ol><li>A. thoracica superior.</li><li>A. thoracoacromialis og a. thoracica lateralis.</li><li>A. subscapularis og aa. circumflexae humeri anterior og posterior.</li></ol><p>Derefter fortsætter den som a. brachialis.</p>' },
        { h: 'Vener og lymfe', p: '<p><b>V. cephalica</b> løber i sulcus deltoideopectoralis og munder ud i v. axillaris. Det meste af armens og brystets lymfe løber til <b>lymfeknuderne i axillen</b>. Når de fjernes, fx ved brystkræft, kan armen hæve: lymfødem.</p>' }
      ],
      strukturer: [],
      nerver: ['ss', 'ax', 'tl', 'ds', 'td'],
      klinik: '<p><b>Erbs parese</b> er en skade på den øvre del af plexus (C5–C6), fx ved fødsler eller fald, hvor hoved og skulder trækkes fra hinanden. Armen hænger indadroteret med ekstenderet albue. <b>N. axillaris</b> kan skades ved skulderluksation: tjek abduktionskraften og føleevnen over deltoideus.</p>',
      quiz: [
        { q: 'Hvilke rødder danner plexus brachialis?', a: ['C3–C7', 'C4–C8', 'C5–T1', 'C6–T2'], r: 2, x: 'Plexus brachialis dannes af rødderne C5, C6, C7, C8 og T1.' },
        { q: 'Fra hvilken fasciculus udgår n. axillaris?', a: ['Fasciculus lateralis', 'Fasciculus posterior', 'Fasciculus medialis', 'Den udgår direkte fra rødderne'], r: 1, x: 'Fasciculus posterior afgiver n. axillaris og n. radialis.' },
        { q: 'Hvilken muskel deler a. axillaris i tre dele?', a: ['M. pectoralis major', 'M. pectoralis minor', 'M. subclavius', 'M. teres major'], r: 1, x: 'Del 1 ligger før pectoralis minor, del 2 bagved og del 3 efter.' },
        { q: 'Hvilke muskler innerverer n. suprascapularis?', a: ['Supraspinatus og infraspinatus', 'Supraspinatus og teres minor', 'Deltoideus og teres minor', 'Subscapularis og teres major'], r: 0, x: 'N. suprascapularis løber gennem incisura scapulae til supraspinatus og videre til infraspinatus.' }
      ]
    },
    {
      nr: 'V', titel: 'Klinik og test', min: 9,
      intro: 'Nu skal anatomien bruges. Her er bevægeudslagene, de typiske skulderproblemer og de test, du skal kunne udføre.',
      tredje: { vis: ['supra', 'infra', 'tmin', 'subsc', 'delt', 'b_scapula', 'b_clavicula', 'b_humerus', 'b_costae'], fokus: ['supra'], skjul: ['delt'], view: 'right' },
      plancher: ['g326', 'g327', 'g412'],
      afsnit: [
        { h: 'Normale bevægeudslag', p: '<table class="rom"><thead><tr><th>Bevægelse</th><th>Ca. udslag</th><th>Vigtigste muskler</th></tr></thead><tbody><tr><td>Fleksion</td><td>180°</td><td>Deltoideus (forreste), pectoralis major (pars clavicularis), coracobrachialis</td></tr><tr><td>Ekstension</td><td>50–60°</td><td>Latissimus dorsi, teres major, deltoideus (bageste)</td></tr><tr><td>Abduktion</td><td>180°</td><td>Deltoideus (midterste), supraspinatus</td></tr><tr><td>Udadrotation</td><td>80–90°</td><td>Infraspinatus, teres minor</td></tr><tr><td>Indadrotation</td><td>70°</td><td>Subscapularis, pectoralis major, latissimus dorsi, teres major</td></tr></tbody></table><p class="note">Normalværdier varierer mellem kilder og personer.</p>' },
        { h: 'De typiske skulderproblemer', p: '<ul><li><b>Subacromialt smertesyndrom</b> (impingement): smertefuld bue, smerter ved arbejde over hovedhøjde.</li><li><b>Rotatorcuff-ruptur</b>: oftest supraspinatus. Svaghed og evt. positiv drop arm-test.</li><li><b>Frossen skulder</b> (adhæsiv kapsulitis): stivhed i et <b>kapsulært mønster</b>, hvor udadrotation er mest begrænset, så abduktion, så indadrotation.</li><li><b>Luksation</b>: langt de fleste går fortil. Bagefter kan skulderen være ustabil.</li><li><b>AC-ledsskade</b>: fald direkte på skulderen. Ømhed over AC-leddet.</li></ul>' },
        { h: 'Testene', p: '<table class="rom"><thead><tr><th>Test</th><th>Hvad den tester</th><th>Positiv, hvis</th></tr></thead><tbody><tr><td>Painful arc</td><td>Subacromial klemning</td><td>Smerter ca. 60–120° abduktion</td></tr><tr><td>Jobes test (empty can)</td><td>Supraspinatus</td><td>Smerter eller svaghed mod modstand</td></tr><tr><td>Hawkins-Kennedy</td><td>Impingement</td><td>Smerter ved indadrotation i 90° fleksion</td></tr><tr><td>Udadrotation mod modstand</td><td>Infraspinatus, teres minor</td><td>Svaghed eller smerter</td></tr><tr><td>Lift-off (Gerbers test)</td><td>Subscapularis</td><td>Kan ikke løfte hånden fra lænden</td></tr><tr><td>Apprehension</td><td>Forreste instabilitet</td><td>Utryghed ved udadrotation i 90° abduktion</td></tr><tr><td>Drop arm</td><td>Cuff-ruptur</td><td>Armen falder ukontrolleret ned</td></tr></tbody></table>' }
      ],
      strukturer: ['supra', 'infra', 'tmin', 'subsc'],
      klinik: '<p>Ingen test står alene. Kombinér patientens historie, inspektion, bevægeudslag, kraft og flere test, før du konkluderer noget. Henvis videre ved mistanke om fraktur, nerveskade, akut ruptur hos en ung patient eller røde flag.</p>',
      quiz: [
        { q: 'Hvilken bevægelse er mest begrænset ved frossen skulder?', a: ['Fleksion', 'Indadrotation', 'Udadrotation', 'Ekstension'], r: 2, x: 'Det kapsulære mønster er udadrotation mest, så abduktion, så indadrotation.' },
        { q: 'Hvad tester lift-off-testen?', a: ['M. supraspinatus', 'M. subscapularis', 'M. infraspinatus', 'M. biceps brachii'], r: 1, x: 'Patienten skal løfte hånden fra lænden, og det kræver indadrotation fra subscapularis.' },
        { q: 'Hvor er den smertefulde bue typisk?', a: ['0–30° abduktion', '30–60° abduktion', '60–120° abduktion', '150–180° abduktion'], r: 2, x: 'Mellem ca. 60 og 120° er afstanden mellem tuberculum majus og acromion mindst.' },
        { q: 'I hvilken retning går de fleste skulderluksationer?', a: ['Fortil', 'Bagtil', 'Nedad', 'Opad'], r: 0, x: 'Langt de fleste skulderluksationer går fortil, typisk når armen er abduceret og udadroteret.' }
      ]
    }
  ]
};
