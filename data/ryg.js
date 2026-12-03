// Origo · Kapitel VII: Ryg, bug og hals. Plancher: Gray's Anatomy (1918), offentligt domæne.
Object.assign(OB.PLANCHER, {
  g84: { t: 'Halshvirvel set ovenfra', d: 'Foramen transversarium og den kløvede processus spinosus.' },
  g86: { t: 'Atlas (C1) set ovenfra', d: 'Atlas har intet corpus, kun en ring.' },
  g88: { t: 'Axis (C2) set fra siden', d: 'Dens axis rager op i atlas’ ring.' },
  g90: { t: 'Brysthvirvel', d: 'Ledflader til ribbenene på corpus og processus transversus.' },
  g92: { t: 'Lændehvirvel set fra siden', d: 'Store corpora til at bære vægten.' },
  g94: { t: 'Lændehvirvel set ovenfra', d: 'Facetleddene står næsten lodret og begrænser rotation.' },
  g95: { t: 'Os sacrum forfra', d: 'Fem hvirvler vokset sammen.' },
  g96: { t: 'Os sacrum bagfra', d: 'Crista sacralis mediana og foramina sacralia.' },
  g112: { t: 'Thorax forfra', d: 'Sternum, costae og costalbrusk.' },
  g113: { t: 'Thorax bagfra', d: 'Ribbenene leder mod brysthvirvlerne.' },
  g115: { t: 'Sternum og costalbrusk', d: 'Manubrium, corpus og processus xiphoideus.' },
  g301: { t: 'To lændehvirvler i midtsnit', d: 'Discus, lig. longitudinale anterius og posterius, lig. flavum og lig. interspinale.' },
  g305: { t: 'Membrana atlantooccipitalis posterior', d: 'Forbindelsen mellem kraniet og atlas bagfra.' },
  g307: { t: 'De øverste halsleds ledbånd', d: 'Lig. transversum holder dens på plads.' },
  g312: { t: 'Ribbenenes led mod hvirvlerne', d: 'Hvert ribben leder med corpus og processus transversus.' },
  g315: { t: 'Sternocostale led', d: 'Costalbrusken leder med sternum fortil.' },
  g385: { t: 'Halsens muskler fra siden', d: 'Sternocleidomastoideus, trapezius og scaleni.' },
  g386: { t: 'Halsens forside', d: 'De overfladiske muskler foran på halsen.' },
  g387: { t: 'De dybe halsmuskler', d: 'Longus colli og capitis og scaleni foran columna.' },
  g384: { t: 'Tværsnit af halsen', d: 'Fascielagene og hvor musklerne ligger i forhold til hinanden.' },
  g389: { t: 'Rygmusklerne, dybt lag', d: 'Erector spinae’s tre søjler og de korte muskler under dem.' },
  g388: { t: 'Tværsnit af bagerste bugvæg', d: 'Fascia thoracolumbalis omgiver rygmusklerne og quadratus lumborum.' },
  g392: { t: 'M. obliquus externus abdominis', d: 'Fibrene løber skråt fremad og nedad, som når du har hænderne i lommerne.' },
  g395: { t: 'M. obliquus internus abdominis', d: 'Fibrene løber vinkelret på externus.' },
  g397: { t: 'M. transversus abdominis og rectusskeden', d: 'Det inderste lag, med vandrette fibre som et korset.' },
  g391: { t: 'Diaphragma nedefra', d: 'Kuplen med åbningerne til aorta, oesophagus og v. cava inferior.' },
  g404: { t: 'Bækkenbunden indefra', d: 'M. levator ani lukker bækkenet nedadtil.' },
  g675: { t: 'Spinalnervens dannelse', d: 'Den forreste (motoriske) og bageste (sensoriske) rod samles.' },
  g799: { t: 'En typisk spinalnerve', d: 'Ramus dorsalis til ryggen, ramus ventralis til fletningerne og kroppens forside.' },
  g804: { t: 'Plan over plexus cervicalis', d: 'C1–C4 med n. phrenicus.' },
  g819: { t: 'En interkostalnerve', d: 'Løber under ribbenet sammen med vene og arterie.' }
});

Object.assign(OB.MUSKLER, {
  es: { n: 'M. erector spinae', g: 'Rygmusklerne', o: 'Os sacrum, crista iliaca, processus spinosi i lænden og fascia thoracolumbalis', i: 'Costae og processus transversi og spinosi op gennem columna til processus mastoideus', inn: 'Rami dorsales af spinalnerverne', rod: 'C1–L5', f: 'Ekstenderer columna og holder dig oprejst. Ensidigt: lateralfleksion til samme side.' },
  multi: { n: 'Mm. multifidi', g: 'Rygmusklerne', o: 'Os sacrum og processus transversi og mamillares', i: 'Processus spinosi 2–4 segmenter højere', inn: 'Rami dorsales', rod: 'C3–S3', f: 'Stabiliserer hvert enkelt segment, især i lænden. Ensidigt: rotation til modsatte side.' },
  rot: { n: 'Mm. rotatores', g: 'Rygmusklerne', o: 'Processus transversi', i: 'Processus spinosus 1–2 segmenter højere', inn: 'Rami dorsales', rod: 'Mest thorakalt', f: 'Rotation til modsatte side og fin stabilisering. Vigtige for ledsansen.' },
  ql: { n: 'M. quadratus lumborum', g: 'Rygmusklerne', o: 'Bageste del af crista iliaca', i: 'Costa 12 og processus transversi L1–L4', inn: 'N. subcostalis og plexus lumbalis', rod: 'T12–L4', f: 'Lateralfleksion af lænden og løfter bækkenet til samme side. Fikserer costa 12 ved indånding.' },
  splen: { n: 'M. splenius capitis et cervicis', g: 'Halsens og nakkens muskler', o: 'Lig. nuchae og processus spinosi C7–T6', i: 'Processus mastoideus og processus transversi C1–C3', inn: 'Rami dorsales', rod: 'C2–C6', f: 'Ekstenderer hoved og nakke. Ensidigt: rotation til samme side.' },
  subocc: { n: 'Mm. suboccipitales', g: 'Halsens og nakkens muskler', o: 'Atlas og axis', i: 'Linea nuchae inferior og processus transversus på atlas', inn: 'N. suboccipitalis', rod: 'C1', f: 'Ekstenderer og roterer hovedet og finjusterer dets stilling.' },
  ra: { n: 'M. rectus abdominis', g: 'Bugvæggens muskler', o: 'Crista pubica og symphysis pubica', i: 'Costalbrusk 5–7 og processus xiphoideus', inn: 'Nn. intercostales', rod: 'T7–T12', f: 'Flekterer columna og øger bugtrykket. Tipper bækkenet bagover.' },
  obe: { n: 'M. obliquus externus abdominis', g: 'Bugvæggens muskler', o: 'Ydersiden af costa 5–12', i: 'Crista iliaca, lig. inguinale og linea alba', inn: 'Nn. intercostales og n. subcostalis', rod: 'T7–T12', f: 'Flekterer columna. Ensidigt: lateralfleksion til samme side og rotation til modsatte side.' },
  obi: { n: 'M. obliquus internus abdominis', g: 'Bugvæggens muskler', o: 'Fascia thoracolumbalis, crista iliaca og lig. inguinale', i: 'Costa 10–12 og linea alba', inn: 'Nn. intercostales, n. iliohypogastricus og n. ilioinguinalis', rod: 'T7–L1', f: 'Flekterer columna. Ensidigt: lateralfleksion og rotation til samme side.' },
  tabd: { n: 'M. transversus abdominis', g: 'Bugvæggens muskler', o: 'Costalbrusk 7–12, fascia thoracolumbalis, crista iliaca og lig. inguinale', i: 'Linea alba', inn: 'Nn. intercostales, n. iliohypogastricus og n. ilioinguinalis', rod: 'T7–L1', f: 'Strammer om maven som et korset, øger bugtrykket og stabiliserer lænden.' },
  scm: { n: 'M. sternocleidomastoideus', g: 'Halsens og nakkens muskler', o: 'Manubrium sterni og clavicula, medialt', i: 'Processus mastoideus', inn: 'N. accessorius (CN XI)', rod: '+ C2–C3', f: 'Ensidigt: lateralfleksion til samme side og rotation af hovedet til modsatte side. Begge sider: hjælper ved dyb indånding.' },
  scal: { n: 'Mm. scaleni', g: 'Halsens og nakkens muskler', o: 'Processus transversi C2–C7', i: 'Costa 1 (anterior og medius) og costa 2 (posterior)', inn: 'Rami ventrales', rod: 'C3–C8', f: 'Løfter de øverste ribben ved indånding og lateralflekterer nakken.' },
  longcol: { n: 'M. longus colli et capitis', g: 'Halsens og nakkens muskler', o: 'Corpora og processus transversi C3–T3', i: 'Corpora C1–C4 og kraniebasis', inn: 'Rami ventrales', rod: 'C1–C8', f: 'Flekterer nakke og hoved. De dybe nakkefleksorer, der stabiliserer halscolumna.' }
});

Object.assign(OB.KNOGLER, {
  b_vertebraecervicales: { n: 'Vertebrae cervicales', da: 'Halshvirvler', punkter: ['Atlas (C1) og axis (C2) med dens', 'Foramen transversarium', 'Kløvet processus spinosus', 'C7, vertebra prominens'] },
  b_vertebraethoracicae: { n: 'Vertebrae thoracicae', da: 'Brysthvirvler', punkter: ['Ledflader til costae på corpus og processus transversus', 'Lange, nedadrettede processus spinosi'] },
  b_vertebraelumbales: { n: 'Vertebrae lumbales', da: 'Lændehvirvler', punkter: ['Store corpora', 'Kraftige processus transversi', 'Lodrette facetled'] },
  b_ossacrum: { n: 'Os sacrum', da: 'Korsben', punkter: ['Promontorium', 'Foramina sacralia', 'Facies auricularis (SI-leddet)'] },
  b_sternum: { n: 'Sternum', da: 'Brystben', punkter: ['Manubrium', 'Corpus', 'Processus xiphoideus', 'Angulus sterni (ud for costa 2)', 'Incisura jugularis'] },
  b_costae: { n: 'Costae', da: 'Ribben', punkter: ['Costa 1–7: ægte ribben', 'Costa 8–10: falske ribben', 'Costa 11–12: frie ribben', 'Caput, collum og tuberculum costae'] }
});

Object.assign(OB.NERVER, {
  phr: { n: 'N. phrenicus', rod: 'C3–C5', fra: 'Plexus cervicalis', til: 'Diaphragma.', note: 'Huskeregel: “C3, 4 og 5 holder diaphragma i live”. Skade på halsmarven over C3 lammer vejrtrækningen.' },
  rd: { n: 'Rami dorsales', rod: 'Alle segmenter', fra: 'Spinalnerverne', til: 'Rygmusklerne (erector spinae, multifidi m.fl.) og huden på ryggen.', note: '' },
  ic: { n: 'Nn. intercostales', rod: 'T1–T11', fra: 'Rami ventrales', til: 'Interkostalmusklerne, bugmusklerne og huden på bryst og mave.', note: 'Løber i rillen under hvert ribben. Hudområderne kaldes dermatomer.' }
});

const TRUNK = ['es', 'multi', 'rot', 'ql', 'ra', 'obe', 'obi', 'tabd', 'scm', 'scal', 'splen', 'subocc', 'longcol', 'trap', 'lat', 'levsc', 'rhomb', 'b_vertebraecervicales', 'b_vertebraethoracicae', 'b_vertebraelumbales', 'b_ossacrum', 'b_oscoxae', 'b_costae', 'b_cartilagocostalis', 'b_sternum', 'b_cranium', 'b_clavicula', 'b_scapula'];
const SPINE = ['b_vertebraecervicales', 'b_vertebraethoracicae', 'b_vertebraelumbales', 'b_ossacrum', 'b_oscoxae', 'b_costae', 'b_cartilagocostalis', 'b_sternum', 'b_cranium'];

OB.LEKTIONER.ryg = [
  {
    nr: 'I', titel: 'Columna og hvirvlerne', min: 11,
    intro: 'Rygsøjlen skal både bære, bevæge sig og beskytte rygmarven. Hver region er bygget lidt forskelligt til sin opgave.',
    tredje: { vis: SPINE, fokus: ['b_vertebraecervicales', 'b_vertebraethoracicae', 'b_vertebraelumbales', 'b_ossacrum'], frame: ['b_vertebraecervicales', 'b_vertebraethoracicae', 'b_vertebraelumbales', 'b_ossacrum'], view: 'right' },
    plancher: ['g301', 'g92', 'g94', 'g90', 'g84', 'g86', 'g88', 'g95', 'g96', 'g112'],
    afsnit: [
      { h: 'Opbygningen', p: '<p>7 halshvirvler (C), 12 brysthvirvler (T), 5 lændehvirvler (L), os sacrum (5 sammenvoksede) og os coccygis. Set fra siden har columna fire krumninger: <b>lordose</b> i nakke og lænd og <b>kyfose</b> i brystryg og sacrum. Krumningerne virker som en fjeder.</p>' },
      { h: 'En typisk hvirvel', p: '<p>Fortil sidder <b>corpus</b>, der bærer vægten. Bagtil danner <b>arcus vertebrae</b> en bue omkring foramen vertebrale, hvor rygmarven løber. Fra buen udgår <b>processus spinosus</b> bagud, to <b>processus transversi</b> til siden og fire <b>processus articulares</b>, der danner facetleddene med naboerne.</p>' },
      { h: 'Forskellene mellem regionerne', p: '<table class="rom"><thead><tr><th>Region</th><th>Kendetegn</th></tr></thead><tbody><tr><td>Hals</td><td>Små corpora, hul i processus transversus til a. vertebralis. Atlas (C1) har intet corpus, axis (C2) har dens. Meget rotation.</td></tr><tr><td>Bryst</td><td>Ledflader til ribbenene. Lange processus spinosi, der peger nedad. Brystkassen begrænser bevægelsen.</td></tr><tr><td>Lænd</td><td>Store corpora. Facetleddene står næsten lodret, så der er meget fleksion og ekstension, men lidt rotation.</td></tr></tbody></table>' },
      { h: 'Disci og ledbånd', p: '<p>Mellem corpora ligger en <b>discus intervertebralis</b>: en geléagtig kerne, <b>nucleus pulposus</b>, omgivet af ringe af fibrøs brusk, <b>anulus fibrosus</b>. Ledbånd binder hvirvlerne sammen: <b>lig. longitudinale anterius og posterius</b> foran og bag corpora, <b>lig. flavum</b> mellem buerne og lig. interspinale og supraspinale mellem processus spinosi.</p>' },
      { h: 'Spinalnerverne', p: '<p>Der er 31 par spinalnerver. I halsen kommer nerven ud <b>over</b> hvirvlen med samme nummer (C1–C7), og C8 kommer ud under C7. Fra brystryggen og ned kommer nerven ud <b>under</b> sin hvirvel. Hver nerve deler sig i en <b>ramus dorsalis</b> til ryggen og en <b>ramus ventralis</b> til kroppens forside og fletningerne.</p>' }
    ],
    strukturer: [],
    klinik: '<p><b>Diskusprolaps</b> sker oftest i lænden mellem L4–L5 og L5–S1. Kernen trykker typisk bagud og lateralt og rammer den nerverod, der går ud et segment længere nede. Et prolaps mellem L4 og L5 rammer derfor oftest L5-roden. Patienten får udstrålende smerter, føleforstyrrelser og evt. kraftnedsættelse i rodens område.</p>',
    quiz: [
      { q: 'Hvor mange lændehvirvler har et menneske normalt?', a: ['4', '5', '7', '12'], r: 1, x: '7 cervikale, 12 thorakale og 5 lumbale.' },
      { q: 'Hvad hedder discus’ geléagtige kerne?', a: ['Anulus fibrosus', 'Nucleus pulposus', 'Lig. flavum', 'Corpus vertebrae'], r: 1, x: 'Nucleus pulposus omgives af anulus fibrosus.' },
      { q: 'Hvilken hvirvel har ikke noget corpus?', a: ['Axis (C2)', 'Atlas (C1)', 'C7', 'L5'], r: 1, x: 'Atlas er en ring, der hviler på dens axis.' },
      { q: 'Hvilken rod rammes oftest ved et prolaps mellem L4 og L5?', a: ['L3', 'L4', 'L5', 'S1'], r: 2, x: 'Et posterolateralt prolaps rammer den rod, der går ud et segment længere nede.' }
    ]
  },
  {
    nr: 'II', titel: 'Rygmusklerne', min: 9,
    intro: 'Ryggens dybe muskler ligger i lag fra de lange og kraftige til de små, der styrer hvert enkelt segment.',
    tredje: { vis: TRUNK, fokus: ['es', 'multi', 'rot', 'ql', 'splen', 'subocc'], skjul: ['trap', 'lat', 'rhomb', 'levsc'], frame: ['b_vertebraethoracicae', 'b_vertebraelumbales', 'b_ossacrum'], view: 'back' },
    plancher: ['g389', 'g388', 'g409', 'g799'],
    afsnit: [
      { h: 'Lagene', p: '<ul><li><b>Overfladisk</b>: trapezius, latissimus dorsi, rhomboidei og levator scapulae. De hører egentlig til armen og innerveres af andre nerver.</li><li><b>Dybt</b>, de ægte rygmuskler: erector spinae, multifidi, rotatores og i nakken splenius og de suboccipitale muskler. De innerveres af <b>rami dorsales</b>.</li></ul>' },
      { h: 'Erector spinae', p: '<p>Tre lange søjler på hver side af columna: <b>iliocostalis</b> lateralt, <b>longissimus</b> i midten og <b>spinalis</b> medialt. De ekstenderer ryggen og arbejder hele tiden, når du står og sidder, især når du bøjer dig fremover.</p>' },
      { h: 'Multifidi og rotatores', p: '<p>Korte muskler, der springer få segmenter op. De styrer bevægelsen mellem de enkelte hvirvler og giver hjernen information om ryggens stilling. Hos mange med længerevarende lændesmerter er <b>multifidus</b> svagere og delvist erstattet af fedt.</p>' },
      { h: 'Quadratus lumborum', p: '<p>Ligger dybt i lændens side mellem crista iliaca, costa 12 og lændehvirvlerne. Den lateralflekterer lænden og løfter bækkenet til samme side, fx når du går med en hofte, der ikke kan bøje.</p>' }
    ],
    strukturer: ['es', 'multi', 'rot', 'ql', 'splen', 'subocc'],
    klinik: '<p>De fleste lændesmerter er <b>uspecifikke</b>: der er ingen bestemt skade, man kan pege på. Her hjælper aktivitet og træning, mens sengeleje gør det værre. Spørg altid efter <b>røde flag</b>, fx vandladningsbesvær, føleforstyrrelser i skridtet, feber, vægttab eller tidligere kræft.</p>',
    quiz: [
      { q: 'Hvad innerverer de dybe rygmuskler?', a: ['Rami ventrales', 'Rami dorsales', 'N. accessorius', 'Plexus lumbalis'], r: 1, x: 'De ægte rygmuskler innerveres af spinalnervernes bageste grene.' },
      { q: 'Hvilken søjle i erector spinae ligger lateralt?', a: ['Spinalis', 'Longissimus', 'Iliocostalis', 'Multifidus'], r: 2, x: 'Fra lateralt mod medialt: iliocostalis, longissimus, spinalis.' },
      { q: 'Hvilke muskler stabiliserer især det enkelte segment i lænden?', a: ['Mm. multifidi', 'M. latissimus dorsi', 'M. trapezius', 'M. rectus abdominis'], r: 0, x: 'Multifidi går få segmenter op og styrer bevægelsen mellem hvirvlerne.' },
      { q: 'Hvilken muskel løfter bækkenet til samme side?', a: ['M. rectus abdominis', 'M. quadratus lumborum', 'M. multifidus', 'M. splenius'], r: 1, x: 'Quadratus lumborum trækker mellem crista iliaca og costa 12.' }
    ]
  },
  {
    nr: 'III', titel: 'Bugvæggen og den dybe stabilitet', min: 9,
    intro: 'Fire bugmuskler i tre lag. Sammen med diaphragma, bækkenbunden og multifidi danner de en trykbeholder, der stiver lænden af.',
    tredje: { vis: TRUNK, fokus: ['ra', 'obe', 'obi', 'tabd'], frame: ['b_costae', 'b_oscoxae', 'b_vertebraelumbales'], view: 'front' },
    plancher: ['g392', 'g395', 'g397', 'g388', 'g391', 'g404'],
    afsnit: [
      { h: 'De fire bugmuskler', p: '<ul><li><b>Rectus abdominis</b> løber lodret på hver side af linea alba og er delt af sene-tværbånd: “sixpacket”.</li><li><b>Obliquus externus</b> er det yderste lag. Fibrene løber fremad og nedad, som hænderne i lommerne.</li><li><b>Obliquus internus</b> ligger under, med fibre vinkelret på externus.</li><li><b>Transversus abdominis</b> er inderst, med vandrette fibre som et korset.</li></ul><p>Aponeuroserne fra de tre flade muskler danner <b>rectusskeden</b> omkring rectus og mødes i <b>linea alba</b>.</p>' },
      { h: 'Rotation med de skrå muskler', p: '<p>Når du drejer overkroppen til højre, arbejder <b>venstre obliquus externus</b> sammen med <b>højre obliquus internus</b>. Externus roterer til modsat side, internus til samme side.</p>' },
      { h: 'Trykbeholderen', p: '<p>Bughulen er lukket af <b>diaphragma</b> foroven, <b>bækkenbunden</b> forneden, <b>transversus abdominis</b> rundt om og <b>multifidi</b> bagtil. Når de spændes samtidig, stiger trykket i bughulen, og lænden stives af, fx når du løfter noget tungt.</p>' }
    ],
    strukturer: ['ra', 'obe', 'obi', 'tabd'],
    klinik: '<p><b>Lyskebrok</b>: tarm skubbes ud gennem canalis inguinalis (indirekte) eller gennem bugvæggen lige ved siden af (direkte). <b>Rectus diastase</b> efter graviditet er en udvidelse af linea alba mellem de to recti. <b>Bækkenbundstræning</b> bruges ved inkontinens og efter fødsler.</p>',
    quiz: [
      { q: 'Hvilken bugmuskel er inderst?', a: ['Obliquus externus', 'Obliquus internus', 'Transversus abdominis', 'Rectus abdominis'], r: 2, x: 'Fra yderst: externus, internus, transversus.' },
      { q: 'Hvilken retning har fibrene i obliquus externus?', a: ['Vandret', 'Lodret', 'Fremad og nedad', 'Fremad og opad'], r: 2, x: 'Som hænderne i lommerne: fremad og nedad.' },
      { q: 'Du drejer overkroppen til højre. Hvilken obliquus externus arbejder?', a: ['Den højre', 'Den venstre', 'Begge', 'Ingen'], r: 1, x: 'Obliquus externus roterer til modsat side.' },
      { q: 'Hvad lukker bughulen nedadtil?', a: ['Diaphragma', 'Bækkenbunden', 'Transversus abdominis', 'Quadratus lumborum'], r: 1, x: 'Bækkenbunden med m. levator ani er bughulens bund.' }
    ]
  },
  {
    nr: 'IV', titel: 'Halsen og nakken', min: 9,
    intro: 'Nakken bærer et hoved på omkring fem kilo og kan dreje det næsten 90° til hver side. Det kræver både bevægelige led og præcis muskelkontrol.',
    tredje: { vis: TRUNK, fokus: ['scm', 'scal', 'longcol', 'splen', 'subocc', 'levsc', 'trap'], frame: ['b_vertebraecervicales', 'b_cranium'], view: 'right' },
    plancher: ['g385', 'g387', 'g386', 'g384', 'g804', 'g307', 'g305'],
    afsnit: [
      { h: 'De øverste halsled', p: '<p>Mellem kraniet og atlas sker det meste af <b>nik</b>-bevægelsen. Mellem atlas og axis, hvor atlas drejer om dens, sker omkring <b>halvdelen af nakkens rotation</b>. Dens holdes på plads af <b>lig. transversum atlantis</b>.</p>' },
      { h: 'Musklerne', p: '<ul><li><b>Sternocleidomastoideus</b>: ensidigt lateralfleksion til samme side og rotation til modsat side.</li><li><b>Scaleni</b>: løfter de to øverste ribben og lateralflekterer.</li><li><b>Longus colli og capitis</b>: de dybe nakkefleksorer, der stabiliserer halscolumna.</li><li><b>Splenius</b> og de <b>suboccipitale muskler</b>: ekstenderer og roterer hovedet.</li><li><b>Trapezius’ øverste del</b> og <b>levator scapulae</b> forbinder nakken med skulderen.</li></ul>' },
      { h: 'Plexus cervicalis og n. phrenicus', p: '<p>Rødderne C1–C4 danner plexus cervicalis til halsens muskler og hud. Den vigtigste gren er <b>n. phrenicus</b> (C3–C5) til diaphragma. Plexus brachialis og a. subclavia går ud mellem <b>scalenus anterior og medius</b>.</p>' }
    ],
    strukturer: ['scm', 'scal', 'longcol', 'splen', 'subocc'],
    nerver: ['phr'],
    klinik: '<p><b>Whiplash</b> efter påkørsel bagfra giver nakkesmerter og stivhed. Træning af de dybe nakkefleksorer indgår ofte i genoptræningen. Ved <b>cervikal radikulopati</b> stråler smerten ud i armen. <b>Spurlings test</b> (ekstension, lateralfleksion og tryk ned mod den symptomgivende side) kan provokere smerten.</p>',
    quiz: [
      { q: 'Hvor sker omkring halvdelen af nakkens rotation?', a: ['Mellem kraniet og atlas', 'Mellem atlas og axis', 'Mellem C5 og C6', 'Mellem C7 og T1'], r: 1, x: 'Atlas drejer om dens axis.' },
      { q: 'Du drejer hovedet til venstre. Hvilken sternocleidomastoideus arbejder?', a: ['Den venstre', 'Den højre', 'Begge', 'Ingen'], r: 1, x: 'Sternocleidomastoideus roterer hovedet til modsat side.' },
      { q: 'Hvilke rødder danner n. phrenicus?', a: ['C1–C3', 'C3–C5', 'C5–C7', 'C7–T1'], r: 1, x: '“C3, 4 og 5 holder diaphragma i live.”' },
      { q: 'Hvad går ud mellem scalenus anterior og medius?', a: ['N. phrenicus', 'Plexus brachialis og a. subclavia', 'V. jugularis interna', 'N. accessorius'], r: 1, x: 'Det såkaldte scalenushul. Trange forhold her kan give thoracic outlet-syndrom.' }
    ]
  }
];

Object.assign(OB.KAPITLER.find(k => k.id === 'ryg'), {
  klar: true, both: true,
  intro: 'Rygsøjlen, rygmusklerne, bugvæggen og nakken. Ryg- og nakkesmerter er blandt de hyppigste grunde til, at folk opsøger en fysioterapeut.',
  r3d: TRUNK, f3d: ['b_vertebraethoracicae', 'b_vertebraelumbales', 'b_ossacrum', 'b_costae'], view3d: 'back', side: 'Krop og nakke',
  front: ['ra', 'obe', 'obi', 'tabd', 'scm', 'scal', 'longcol']
});
Object.assign(OB.PL_M, { g389: ['es', 'multi', 'rot', 'splen', 'subocc'], g388: ['es', 'multi', 'ql', 'tabd', 'obi', 'obe', 'lat'], g392: ['obe', 'ra'], g395: ['obi'], g397: ['tabd', 'ra'], g385: ['scm', 'scal', 'trap', 'splen', 'levsc'], g387: ['longcol', 'scal'], g386: ['scm'] });
