// Origo · Kapitel IX: Fysiologi under arbejde. Diagrammer: Origo. Plancher: Gray's Anatomy (1918), offentligt domæne.
Object.assign(OB.PLANCHER, {
  g365: { t: 'Muskelformer', d: 'Parallelfibret (A), unipennat (B) og bipennat (C). Fjerformede muskler har flere fibre og mere kraft.' },
  'd-sarkomer': { t: 'Sarkomeret afslappet og kontraheret', d: 'Myosin trækker actin ind mod midten. Filamenterne bliver ikke kortere, de glider forbi hinanden.', src: 'img/d-sarkomer.svg' },
  'd-energi': { t: 'Energisystemerne ved maksimalt arbejde', d: 'ATP-CP dominerer de første sekunder, glykolysen op til et par minutter, derefter den aerobe forbrænding.', src: 'img/d-energi.svg' }
});

OB.LEKTIONER.fysiologi = [
  {
    nr: 'I', titel: 'Sådan trækker en muskel sig sammen', min: 10,
    intro: 'Fra en nerveimpuls til en bevægelse tager det et par tusindedele af et sekund. Her er de trin, der sker undervejs.',
    plancher: ['d-sarkomer', 'g365'],
    afsnit: [
      { h: 'Den motoriske enhed', p: '<p>En <b>motorisk enhed</b> er én motorisk nervecelle og alle de muskelfibre, den forsyner. I øjets muskler styrer én nervecelle få fibre, så bevægelsen bliver præcis. I lårets muskler styrer én nervecelle hundredvis af fibre, så der kommer kraft.</p>' },
      { h: 'Fra nerve til muskel', p: '<ol><li>Nerveimpulsen når <b>den motoriske endeplade</b>, hvor nerven frigiver <b>acetylcholin</b>.</li><li>Muskelfiberens membran depolariseres, og et aktionspotentiale løber ind gennem <b>T-tubuli</b>.</li><li><b>Sarkoplasmatisk reticulum</b> frigiver <b>Ca²⁺</b>.</li><li>Calcium binder til <b>troponin</b>, der flytter <b>tropomyosin</b>, så bindingsstederne på actin bliver frie.</li><li>Myosinhovederne binder sig til actin og trækker: et <b>krydsbrotræk</b>.</li><li><b>ATP</b> løsner myosinhovedet, så det kan trække igen. Når impulsen stopper, pumpes calcium tilbage, og musklen slapper af.</li></ol>' },
      { h: 'Glidefilamentteorien', p: '<p>Sarkomeret er musklens mindste kontraktile enhed, mellem to <b>Z-linjer</b>. Tynde filamenter af <b>actin</b> sidder fast i Z-linjerne, tykke filamenter af <b>myosin</b> ligger i midten. Ved kontraktion glider de forbi hinanden: Z-linjerne nærmer sig, I-båndet og H-zonen bliver kortere, men A-båndet (myosinets længde) er uændret.</p>' },
      { h: 'Længde og kraft', p: '<p>En muskel er stærkest ved en mellemlængde, hvor flest myosinhoveder kan nå actin. Er den meget strakt, overlapper filamenterne for lidt. Er den meget forkortet, støder de ind i hinanden. Det forklarer fx, hvorfor gastrocnemius er svag med bøjet knæ.</p>' }
    ],
    strukturer: [],
    klinik: '<p>Ved <b>dødsstivhed</b> efter døden er der ikke mere ATP, så myosinhovederne kan ikke slippe actin. Det viser, at ATP ikke kun bruges til at trække, men også til at slippe.</p>',
    quiz: [
      { q: 'Hvilket signalstof frigives ved den motoriske endeplade?', a: ['Noradrenalin', 'Acetylcholin', 'Dopamin', 'Serotonin'], r: 1, x: 'Acetylcholin binder til receptorer på muskelfiberen.' },
      { q: 'Hvad binder calcium til for at starte kontraktionen?', a: ['Actin', 'Myosin', 'Troponin', 'Tropomyosin'], r: 2, x: 'Calcium binder til troponin, der flytter tropomyosin væk fra actins bindingssteder.' },
      { q: 'Hvad bliver ikke kortere, når sarkomeret kontraherer?', a: ['I-båndet', 'H-zonen', 'A-båndet', 'Afstanden mellem Z-linjerne'], r: 2, x: 'A-båndet svarer til myosinets længde og ændrer sig ikke.' },
      { q: 'Hvad bruges ATP til i krydsbrocyklus?', a: ['Kun til at trække', 'Til at løsne myosinhovedet fra actin', 'Til at frigive acetylcholin', 'Til at danne calcium'], r: 1, x: 'ATP løsner myosinhovedet, så det kan gøre klar til et nyt træk.' }
    ]
  },
  {
    nr: 'II', titel: 'Fibertyper og muskelarbejde', min: 8,
    intro: 'Ikke alle muskelfibre er ens. Nogle er bygget til udholdenhed, andre til kraft og fart.',
    plancher: ['d-sarkomer', 'g365'],
    afsnit: [
      { h: 'Fibertyperne', p: '<table class="rom"><thead><tr><th></th><th>Type I</th><th>Type IIa</th><th>Type IIx</th></tr></thead><tbody><tr><td>Hastighed</td><td>Langsom</td><td>Hurtig</td><td>Meget hurtig</td></tr><tr><td>Energi</td><td>Aerob</td><td>Aerob og anaerob</td><td>Mest anaerob</td></tr><tr><td>Udtrætning</td><td>Langsom</td><td>Middel</td><td>Hurtig</td></tr><tr><td>Typisk i</td><td>Soleus, rygmusklerne</td><td>De fleste muskler</td><td>Sprintere, vægtløftere</td></tr></tbody></table>' },
      { h: 'Rekruttering', p: '<p>Når du skal bruge lidt kraft, aktiveres først de små motoriske enheder med type I-fibre. Jo mere kraft der skal til, jo flere og større enheder kobles på. Det kaldes <b>Hennemans størrelsesprincip</b>. Kroppen kan også øge kraften ved at sende impulserne hurtigere.</p>' },
      { h: 'Typer af muskelarbejde', p: '<ul><li><b>Koncentrisk</b>: musklen forkortes, fx når du løfter en vægt.</li><li><b>Excentrisk</b>: musklen forlænges under spænding, fx når du sænker vægten langsomt. Her kan du yde mest kraft, og det giver oftest muskelømhed dagen efter.</li><li><b>Isometrisk</b>: musklen arbejder uden at ændre længde, fx når du holder en planke.</li></ul>' },
      { h: 'Styrketræning', p: '<p>I de første uger af styrketræning kommer fremgangen mest fra, at nervesystemet bliver bedre til at aktivere musklerne. Senere vokser musklerne, fordi fibrene bliver tykkere. Muskelkraften afhænger af musklens <b>tværsnitsareal</b>.</p>' }
    ],
    strukturer: [],
    klinik: '<p>Ved genoptræning bruges <b>excentrisk træning</b> meget, fx til senesmerter i achillessenen og knæet. Efter immobilisering svinder især type I-fibrene i posturale muskler som soleus og vastus medialis.</p>',
    quiz: [
      { q: 'Hvilken fibertype er mest udholdende?', a: ['Type I', 'Type IIa', 'Type IIx', 'De er lige udholdende'], r: 0, x: 'Type I-fibre er langsomme, aerobe og trættes langsomt.' },
      { q: 'Hvad kaldes muskelarbejde, hvor musklen forlænges under spænding?', a: ['Koncentrisk', 'Excentrisk', 'Isometrisk', 'Isokinetisk'], r: 1, x: 'Excentrisk arbejde, fx når du sænker en vægt kontrolleret.' },
      { q: 'Hvilke motoriske enheder aktiveres først ved lille kraft?', a: ['De største', 'De små med type I-fibre', 'Type IIx', 'Tilfældige'], r: 1, x: 'Hennemans størrelsesprincip: små enheder først.' },
      { q: 'Hvad giver den første fremgang i styrketræning?', a: ['At fibrene bliver tykkere', 'At nervesystemet aktiverer musklen bedre', 'Flere muskelfibre', 'Flere kapillærer'], r: 1, x: 'De første uger er fremgangen mest neural.' }
    ]
  },
  {
    nr: 'III', titel: 'Energisystemerne', min: 9,
    intro: 'Musklerne kan kun bruge ATP direkte, og de har kun nok til et par sekunder. Resten skal dannes undervejs, og kroppen har tre måder at gøre det på.',
    plancher: ['d-energi'],
    afsnit: [
      { h: 'De tre systemer', p: '<table class="rom"><thead><tr><th>System</th><th>Brændstof</th><th>Dominerer</th><th>Eksempel</th></tr></thead><tbody><tr><td>ATP-CP (kreatinfosfat)</td><td>Kreatinfosfat i musklen</td><td>Op til ca. 10 sekunder</td><td>Et spring, et 60 m-løb</td></tr><tr><td>Anaerob glykolyse</td><td>Glukose og glykogen, uden ilt</td><td>Ca. 30 sekunder til 2 minutter</td><td>Et 400 m-løb</td></tr><tr><td>Aerob forbrænding</td><td>Kulhydrat og fedt, med ilt i mitokondrierne</td><td>Fra et par minutter og frem</td><td>Et 5 km-løb, en lang gåtur</td></tr></tbody></table>' },
      { h: 'Laktat', p: '<p>Ved anaerob glykolyse dannes <b>laktat</b> og hydrogenioner. Det er især syren, der får musklen til at “brænde”. Laktat er ikke et affaldsstof: det bruges som brændstof i hjertet og andre muskler og omdannes til glukose i leveren.</p>' },
      { h: 'Efterforbrænding', p: '<p>Efter hårdt arbejde bruger kroppen stadig ekstra ilt et stykke tid. Det kaldes <b>EPOC</b> (excess post-exercise oxygen consumption) og bruges til at genopbygge kreatinfosfat, fjerne laktat og nedkøle kroppen.</p>' }
    ],
    strukturer: [],
    klinik: '<p>Ved <b>intervaltræning</b> veksler man mellem hårdt arbejde og pauser, så de anaerobe systemer belastes, mens den samlede mængde arbejde bliver stor. Det bruges også i rehabilitering, fx til hjerte- og lungepatienter, hvor intensiteten tilpasses den enkelte.</p>',
    quiz: [
      { q: 'Hvilket system dominerer de første ca. 10 sekunder af maksimalt arbejde?', a: ['Aerob forbrænding', 'Anaerob glykolyse', 'ATP-CP', 'Fedtforbrænding'], r: 2, x: 'Kreatinfosfat gendanner ATP meget hurtigt, men lageret er lille.' },
      { q: 'Hvor foregår den aerobe forbrænding?', a: ['I cytoplasmaet', 'I mitokondrierne', 'I sarkoplasmatisk reticulum', 'I blodet'], r: 1, x: 'Mitokondrierne bruger ilt til at forbrænde kulhydrat og fedt.' },
      { q: 'Hvad sker der med laktat?', a: ['Det er et rent affaldsstof', 'Det bruges som brændstof og omdannes til glukose i leveren', 'Det giver ømhed dagen efter', 'Det lagres i musklen'], r: 1, x: 'Laktat genbruges, bl.a. i hjertet og leveren.' },
      { q: 'Hvad kaldes det ekstra iltforbrug efter hårdt arbejde?', a: ['VO₂max', 'EPOC', 'Respiratorisk kvotient', 'Laktattærskel'], r: 1, x: 'Excess post-exercise oxygen consumption.' }
    ]
  },
  {
    nr: 'IV', titel: 'Kredsløb, vejrtrækning og varme under arbejde', min: 10,
    intro: 'Når du arbejder hårdt, skal ilten frem til musklerne, og varmen skal væk. Hjertet, lungerne og huden arbejder sammen om det.',
    plancher: ['d-kredslob', 'g975', 'g970'],
    afsnit: [
      { h: 'Hvile mod maksimalt arbejde', p: '<table class="rom"><thead><tr><th></th><th>Hvile</th><th>Maksimalt arbejde, utrænet</th></tr></thead><tbody><tr><td>Puls</td><td>60–80 slag/min</td><td>Ca. 220 minus alder (meget groft)</td></tr><tr><td>Slagvolumen</td><td>Ca. 70 ml</td><td>Ca. 100–120 ml</td></tr><tr><td>Minutvolumen</td><td>Ca. 5 l/min</td><td>Ca. 20 l/min</td></tr><tr><td>Andel af blodet til musklerne</td><td>Ca. 15–20 %</td><td>Ca. 80 %</td></tr><tr><td>Ventilation</td><td>Ca. 6–8 l/min</td><td>Over 100 l/min</td></tr></tbody></table><p class="note">Typiske, afrundede værdier. Veltrænede udholdenhedsatleter kan nå meget højere minutvolumen.</p>' },
      { h: 'VO₂max', p: '<p>Den største mængde ilt, kroppen kan optage og bruge pr. minut. Den begrænses mest af, hvor meget blod hjertet kan pumpe. Den angives tit pr. kg kropsvægt og er et godt mål for kondition.</p>' },
      { h: 'Temperaturen', p: '<p>Kun omkring en fjerdedel af energien i musklerne bliver til arbejde. Resten bliver til varme. Kroppen slipper af med varmen ved at sende mere blod ud til huden og ved <b>svedfordampning</b>. Under langt arbejde i varme kan man miste over en liter sved i timen, så det er vigtigt at drikke.</p>' },
      { h: 'Tilpasning til træning', p: '<p>Med udholdenhedstræning bliver hjertet større og stærkere, slagvolumen stiger, og <b>hvilepulsen falder</b>. Musklerne får flere kapillærer og mitokondrier og bliver bedre til at forbrænde fedt.</p>' }
    ],
    strukturer: [],
    klinik: '<p>Brug <b>Borgskalaen</b> (oplevet anstrengelse) eller pulsen til at styre intensiteten hos patienter. Husk, at visse hjertemediciner, fx betablokkere, holder pulsen nede, så pulsen er en dårlig rettesnor for dem.</p>',
    quiz: [
      { q: 'Hvad er minutvolumen ca. ved maksimalt arbejde hos en utrænet?', a: ['5 l/min', '10 l/min', '20 l/min', '50 l/min'], r: 2, x: 'Omkring fire gange hvileværdien.' },
      { q: 'Hvad sker der med hvilepulsen ved udholdenhedstræning?', a: ['Den stiger', 'Den falder', 'Den er uændret', 'Den bliver uregelmæssig'], r: 1, x: 'Slagvolumen stiger, så hjertet behøver færre slag for at pumpe det samme.' },
      { q: 'Hvordan slipper kroppen af med det meste af varmen under hårdt arbejde?', a: ['Ved at trække vejret hurtigere', 'Ved svedfordampning', 'Gennem urinen', 'Ved at sænke stofskiftet'], r: 1, x: 'Sved, der fordamper fra huden, fjerner meget varme.' },
      { q: 'Hvorfor er pulsen en dårlig rettesnor hos patienter i betablokkere?', a: ['Medicinen hæver pulsen', 'Medicinen holder pulsen nede', 'Medicinen giver uregelmæssig puls', 'Pulsen kan ikke måles'], r: 1, x: 'Brug i stedet fx Borgskalaen til at styre intensiteten.' }
    ]
  }
];

Object.assign(OB.KAPITLER.find(k => k.id === 'fysiologi'), {
  klar: true,
  intro: 'Hvad sker der i musklerne, hjertet og lungerne, når du arbejder? Det er grundlaget for al træning, du kommer til at planlægge.'
});

// ---------- Tilføjet: statisk arbejde ----------
Object.assign(OB.PLANCHER, {
  'd-statisk': { t: 'Kredsløbet ved dynamisk og statisk arbejde', d: 'Blodtryk, puls, modstand og gennemstrømning ved de to arbejdsformer.', src: 'img/d-statisk.svg' }
});
OB.LEKTIONER.fysiologi.push({
  nr: 'V', titel: 'Statisk arbejde', min: 8,
  intro: 'Når du holder en vægt stille, flytter intet sig, og alligevel bliver du hurtigt træt. Statisk arbejde virker anderledes på kredsløbet end dynamisk arbejde, og det er vigtigt, når du træner patienter.',
  plancher: ['d-statisk'],
  afsnit: [
    { h: 'Hvad er statisk arbejde', p: '<p>Ved <b>statisk</b> (isometrisk) arbejde udvikler musklen kraft uden at ændre længde. Eksempler er at holde en planke, bære en tung kasse eller trykke mod en væg. Fysikkens arbejde er kraft × vej, så det ydre arbejde er nul. Muskelcellerne bruger dog meget energi til at holde spændingen.</p>' },
    { h: 'Blodforsyningen bliver dårligere', p: '<p>Når en muskel spænder kraftigt, trykker den på de kar, der løber igennem den. Fra cirka 20 til 30 % af maksimal kraft begynder gennemstrømningen at falde, og ved høj kraft er den næsten stoppet. Musklen får altså lidt ilt og kan ikke komme af med stofskiftets affaldsstoffer.</p><p>Derfor er musklen afhængig af energi uden ilt, affaldsstoffer ophobes, og trætheden kommer hurtigt. Jo højere kraft, jo kortere tid kan man holde den.</p>' },
    { h: 'Kredsløbets svar', p: '<p>Trods en lille muskelmasse stiger blodtrykket kraftigt. Både det <b>systoliske</b> og det <b>diastoliske</b> tryk stiger, mens pulsen stiger moderat. Det skyldes, at:</p><ul><li>de sammenpressede kar i musklen giver stor modstand (TPR stiger),</li><li>stoffer fra den iltfattige muskel aktiverer receptorer, som øger sympatikus (<b>pressorrefleksen</b>).</li></ul><p>Til sammenligning stiger kun det systoliske tryk ved dynamisk arbejde, og den samlede modstand falder.</p>' },
    { h: 'Valsalva-manøvren', p: '<p>Ved tunge løft holder mange vejret og presser mod lukket stemmespalte. Det kaldes <b>Valsalva</b>. Trykket i brystkassen stiger, den venøse retur falder, og blodtrykket stiger først og falder derefter. Det belaster hjerte og kredsløb og kan give svimmelhed. Bed derfor patienterne ånde jævnt under belastning.</p>' },
    { h: 'Brug i praksis', p: '<ul><li><b>Smerter i led:</b> isometrisk træning belaster leddet mindre end bevægelse og kan bruges tidligt efter skader eller operationer.</li><li><b>Test:</b> maksimal isometrisk kraft kan måles, fx med et håndtryksdynamometer (grebsstyrke), og bruges som mål for generel muskelstyrke.</li><li><b>Hjerte og blodtryk:</b> hjertepatienter og patienter med forhøjet blodtryk bør undgå lange, tunge statiske spændinger. Brug lav til moderat kraft, korte hold og jævn vejrtrækning.</li></ul>' }
  ],
  strukturer: [],
  klinik: '<p>Til en patient med forhøjet blodtryk er et løft med Valsalva en dårlig idé. Vælg dynamisk træning med lav belastning og mange gentagelser, og mål blodtrykket før start.</p>',
  quiz: [
    { q: 'Hvad sker der med blodtrykket under kraftigt statisk arbejde?', a: ['Kun det systoliske stiger', 'Både systolisk og diastolisk stiger', 'Begge falder', 'Det er uændret'], r: 1, x: 'Karrene i musklen presses sammen, så modstanden stiger, og begge tryk stiger.' },
    { q: 'Hvorfor bliver man hurtigt træt af statisk arbejde ved høj kraft?', a: ['Musklen får for meget ilt', 'Gennemstrømningen i musklen falder, så affaldsstoffer ophobes', 'Nervesystemet er hvilende', 'Musklen mister alt ATP med det samme'], r: 1, x: 'Musklens egne spændinger klemmer karrene sammen.' },
    { q: 'Hvad er Valsalva-manøvren?', a: ['At trække vejret meget langsomt', 'At presse mod lukket stemmespalte, fx ved et tungt løft', 'At hoste kraftigt', 'At hyperventilere'], r: 1, x: 'Det øger trykket i brystkassen og belaster kredsløbet.' }
  ]
});
