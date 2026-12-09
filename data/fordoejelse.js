// Origo · Kapitel XI: Fordøjelse og ernæring (2. semester). Tekst og diagrammer: Origo, skrevet til dette kapitel.
// Tjek altid mod din egen undervisning. Kostråd og anbefalinger opdateres jævnligt.
Object.assign(OB.PLANCHER, {
  'd-fordojelse': { t: 'Fordøjelseskanalen', d: 'Fra mundhule til endetarm, med spytkirtler, lever, galdeblære og bugspytkirtel som hjælpere.', src: 'img/d-fordojelse.svg' },
  'd-optagelse': { t: 'Fordøjelse af kulhydrat, protein og fedt', d: 'Hvilke enzymer der nedbryder hvad, og hvor de små byggesten ender.', src: 'img/d-optagelse.svg' },
  'd-energi-naering': { t: 'Energi i maden og energiforbrug', d: 'Energi pr. gram og hvad energien bruges til i løbet af et døgn.', src: 'img/d-energi-naering.svg' },
  'd-kostraad': { t: 'Anbefalet energifordeling', d: 'Nordiske anbefalinger for kulhydrat, fedt og protein som procent af energiindtaget.', src: 'img/d-kostraad.svg' },
  'd-madtraening': { t: 'Mad og træning', d: 'Før, under og efter træning: kulhydrat, protein og væske.', src: 'img/d-madtraening.svg' }
});

OB.LEKTIONER.fordoejelse = [
  {
    nr: 'I', titel: 'Fordøjelseskanalen', min: 8,
    intro: 'Maden er et langt rør igennem kroppen. Undervejs bliver den slået i stykker, så kroppen kan bruge den.',
    plancher: ['d-fordojelse'],
    afsnit: [
      { h: 'Et rør med stationer', p: '<p>Fordøjelseskanalen går fra munden til endetarmen. Hver station har sin opgave: <b>mundhulen</b> tygger og blander med spyt, <b>spiserøret</b> transporterer, <b>mavesækken</b> blander og starter proteinfordøjelsen, <b>tyndtarmen</b> fordøjer og optager det meste, og <b>tyktarmen</b> optager vand og salte og former afføringen.</p>' },
      { h: 'Peristaltik', p: '<p>Kanalens glatte muskulatur trækker sig sammen i bølger, så maden skubbes fremad. Det kaldes <b>peristaltik</b>. Du behøver ikke tænke på det, for det styres af det autonome nervesystem og af kanalens egne nerver.</p>' },
      { h: 'Mavesækken', p: '<p>I mavesækken blandes maden med mavesaft, der indeholder <b>saltsyre</b> og enzymet <b>pepsin</b>. Syren dræber mange bakterier og hjælper proteinnedbrydningen i gang. Resultatet er en tyk grød, <b>chymus</b>, som lukkes ud i tyndtarmen i små portioner.</p>' },
      { h: 'Tyndtarmen og hjælperne', p: '<p>Tyndtarmen har store overflader, fordi væggen er foldet og dækket af små udposninger (<b>villi</b>), så mange næringsstoffer kan optages. Her mødes maden med <b>galde</b> fra leveren (gemt i galdeblæren) og med enzymer og bikarbonat fra <b>bugspytkirtlen</b>. Bikarbonatet neutraliserer mavesyren.</p>' },
      { h: 'Tyktarmen', p: '<p>Her optages vand og salte. Tarmens bakterier gærer fibre og danner bl.a. korte fedtsyrer, som tarmcellerne kan bruge. Det, der er tilbage, bliver til afføring og opbevares i endetarmen, til den tømmes.</p>' }
    ],
    strukturer: [],
    klinik: '<p>Du møder mange patienter med mave-tarm-problemer, og fordøjelsen påvirkes af stress, medicin og lav aktivitet. Mavesmerter, vedvarende diarré, blod i afføringen eller uforklarlig vægtnedgang skal vurderes af en læge. Det er ikke noget, du skal behandle selv.</p>',
    quiz: [
      { q: 'Hvad kaldes de bølgeformede sammentrækninger, der skubber maden fremad?', a: ['Peristaltik', 'Fagocytose', 'Diffusion', 'Emulgering'], r: 0, x: 'Peristaltik er glat muskulaturs bølger gennem kanalen.' },
      { q: 'Hvad hedder den tykke grød, der forlader mavesækken?', a: ['Galde', 'Chymus', 'Lymfe', 'Spyt'], r: 1, x: 'Maden blandet med mavesaft kaldes chymus.' },
      { q: 'Hvilket organ danner galde?', a: ['Galdeblæren', 'Bugspytkirtlen', 'Leveren', 'Milten'], r: 2, x: 'Leveren danner galde. Galdeblæren gemmer og koncentrerer den.' },
      { q: 'Hvad er hovedformålet med tyndtarmens villi?', a: ['At danne mavesyre', 'At øge overfladen til optagelse', 'At lagre fedt', 'At gære fibre'], r: 1, x: 'Villi gør overfladen stor, så flere næringsstoffer kan optages.' },
      { q: 'Hvad sker der hovedsagelig i tyktarmen?', a: ['Proteiner nedbrydes til aminosyrer', 'Vand og salte optages, og afføringen formes', 'Galde dannes', 'Stivelse nedbrydes af spyt'], r: 1, x: 'Tyktarmen optager vand og salte og former afføringen.' }
    ]
  },
  {
    nr: 'II', titel: 'Fra mad til næringsstof', min: 9,
    intro: 'Stivelse, protein og fedt er for store til at komme ind i blodet. De skal først skæres i små stykker.',
    plancher: ['d-optagelse'],
    afsnit: [
      { h: 'Tre stoffer, tre veje', p: '<table class="rom"><thead><tr><th>Stof</th><th>Nedbrydes af</th><th>Ender som</th></tr></thead><tbody><tr><td>Kulhydrat</td><td>Amylase og enzymer i tyndtarmens væg</td><td>Glukose, fruktose, galaktose</td></tr><tr><td>Protein</td><td>Pepsin, så enzymer fra bugspytkirtel og tarm</td><td>Aminosyrer og små peptider</td></tr><tr><td>Fedt</td><td>Galde og lipase</td><td>Fedtsyrer og monoglycerider</td></tr></tbody></table>' },
      { h: 'Galde er sæbe, ikke enzym', p: '<p>Fedt klumper sig sammen i vandige omgivelser. <b>Galden</b> deler det op i små dråber (<b>emulgering</b>), så <b>lipase</b> fra bugspytkirtlen kan nå ind til fedtet. Galde indeholder altså ingen fordøjelsesenzymer, men gør enzymerne effektive.</p>' },
      { h: 'Optagelse', p: '<p>Glukose og aminosyrer går fra tarmcellerne til blodet og fragtes med <b>portåren</b> til <b>leveren</b>. Her sorteres, lagres og omdannes de. Fedtsyrer og monoglycerider samles igen i tarmcellerne og sendes via <b>lymfen</b> til blodet. Derfor går fedt ikke direkte til leveren.</p>' },
      { h: 'Vitaminer og fibre', p: '<p>De <b>fedtopløselige vitaminer</b> (A, D, E og K) optages sammen med fedtet. <b>Kostfibre</b> kan menneskets enzymer ikke nedbryde. De giver bulk til afføringen, og tarmbakterier gærer en del af dem.</p>' }
    ],
    strukturer: [],
    klinik: '<p>Ved <b>laktoseintolerans</b> mangler enzymet laktase, så mælkesukker ikke bliver nedbrudt og giver luft og løs mave. Ved <b>cøliaki</b> reagerer immunforsvaret på gluten og skader tyndtarmens villi, så optagelsen forringes. Begge dele kræver afklaring hos lægen.</p>',
    quiz: [
      { q: 'Hvad gør galden ved fedt?', a: ['Nedbryder det til glukose', 'Deler det i små dråber (emulgerer)', 'Neutraliserer det', 'Optager det i blodet'], r: 1, x: 'Galde emulgerer fedt, så lipase kan nedbryde det.' },
      { q: 'Hvilket enzym nedbryder stivelse i munden?', a: ['Pepsin', 'Lipase', 'Amylase', 'Laktase'], r: 2, x: 'Spyt indeholder amylase, som starter nedbrydningen af stivelse.' },
      { q: 'Hvad er slutprodukterne af proteinfordøjelsen?', a: ['Fedtsyrer', 'Aminosyrer og små peptider', 'Glukose', 'Kolesterol'], r: 1, x: 'Proteiner nedbrydes til aminosyrer og små peptider.' },
      { q: 'Hvilken vej tager glukose fra tarmen?', a: ['Via lymfen direkte til hjertet', 'Via portåren til leveren', 'Direkte til musklerne', 'Via galdegangen'], r: 1, x: 'Glukose optages i blodet og går med portåren til leveren.' },
      { q: 'Hvilke vitaminer optages sammen med fedt?', a: ['B og C', 'A, D, E og K', 'Kun C', 'Kun B12'], r: 1, x: 'A, D, E og K er fedtopløselige.' },
      { q: 'Case: En patient får luft og løs mave af mælk. Hvilket enzym kan mangle?', a: ['Amylase', 'Pepsin', 'Laktase', 'Lipase'], r: 2, x: 'Laktase nedbryder mælkesukker (laktose).' }
    ]
  },
  {
    nr: 'III', titel: 'Energi og energibehov', min: 8,
    intro: 'Mad er brændstof. Hvor meget du skal spise, afhænger af, hvor meget du bruger.',
    plancher: ['d-energi-naering'],
    afsnit: [
      { h: 'Energi i maden', p: '<p>Energi måles i <b>kilojoule (kJ)</b> eller <b>kilokalorier (kcal)</b>. 1 kcal er omtrent 4,2 kJ. Pr. gram giver fedt næsten dobbelt så meget energi som kulhydrat og protein.</p><ul><li>Fedt: ca. 37 kJ (9 kcal)</li><li>Alkohol: ca. 29 kJ (7 kcal)</li><li>Kulhydrat: ca. 17 kJ (4 kcal)</li><li>Protein: ca. 17 kJ (4 kcal)</li></ul>' },
      { h: 'Energiforbrug', p: '<p>Kroppens energiforbrug består af <b>hvilestofskiftet</b> (det, kroppen bruger for at holde sig i gang), <b>fysisk aktivitet</b> og <b>kostens termiske effekt</b> (energi til at fordøje og optage maden, ca. 10 %). Hvilestofskiftet er den største del hos de fleste.</p>' },
      { h: 'Energibalance', p: '<p>Spiser du lige så meget energi, som du bruger, er vægten stabil. Spiser du mere, lagres overskuddet, især som fedt. Spiser du mindre, bruger kroppen af sine lagre. Til at anslå behovet ganges hvilestofskiftet med en <b>aktivitetsfaktor (PAL)</b>.</p>' },
      { h: 'Muskler og stofskifte', p: '<p>Muskelvæv bruger mere energi i hvile end fedtvæv. Mere muskelmasse hæver derfor hvilestofskiftet en smule. Effekten er mindre, end mange tror.</p>' }
    ],
    strukturer: [],
    klinik: '<p>Mange patienter spørger dig om vægt og kost. Du kan forklare energibalancen, men detaljerede diæt- og ernæringsplaner hører til klinisk diætist. Vær særligt opmærksom på tegn på, at en patient spiser for lidt, fx hurtigt vægttab, træthed og hyppige skader, og tal med vedkommende om det.</p>',
    quiz: [
      { q: 'Hvilket næringsstof giver mest energi pr. gram?', a: ['Kulhydrat', 'Protein', 'Fedt', 'Vitamin'], r: 2, x: 'Fedt giver ca. 37 kJ pr. gram, næsten dobbelt så meget som kulhydrat og protein.' },
      { q: 'Hvor mange kJ svarer 1 kcal omtrent til?', a: ['1', '2', '4,2', '10'], r: 2, x: '1 kcal er ca. 4,2 kJ.' },
      { q: 'Hvad udgør normalt den største del af energiforbruget?', a: ['Fysisk aktivitet', 'Hvilestofskiftet', 'Fordøjelsen', 'Rystetemperatur'], r: 1, x: 'Hvilestofskiftet er den største del hos de fleste.' },
      { q: 'Hvad betyder det, at energibalancen er positiv?', a: ['Man bruger mere end man spiser', 'Man spiser mere end man bruger', 'Man har ingen lagre', 'Man spiser kun fedt'], r: 1, x: 'Positiv energibalance betyder, at indtaget er større end forbruget.' },
      { q: 'Hvad hedder energien til at fordøje og optage maden?', a: ['Hvilestofskifte', 'Aktivitetsfaktor', 'Kostens termiske effekt', 'Kalorietal'], r: 2, x: 'Fordøjelsen koster ca. 10 % af den energi, maden giver.' }
    ]
  },
  {
    nr: 'IV', titel: 'Kostråd og næringsstoffer', min: 9,
    intro: 'Der er ikke én rigtig måde at spise på. Der er til gengæld nogle rammer, de fleste kan holde sig inden for.',
    plancher: ['d-kostraad'],
    afsnit: [
      { h: 'Makro og mikro', p: '<p><b>Makronæringsstoffer</b> er kulhydrat, fedt og protein. De giver energi og byggesten. <b>Mikronæringsstoffer</b> er vitaminer og mineraler. De giver ikke energi, men er nødvendige for kroppens funktioner. Vand og kostfibre hører også med til en sund kost.</p>' },
      { h: 'Nordiske anbefalinger', p: '<p>Anbefalingerne angives som andel af energiindtaget, <b>E%</b>: kulhydrat 45–60 E%, fedt 25–40 E% og protein 10–20 E%. Mættet fedt bør være højst 10 E%, og helst skal en stor del af fedtet være umættet. Tilsat sukker bør holdes lavt. Ældre har ofte brug for mere protein (15–20 E%).</p>' },
      { h: 'De officielle kostråd', p: '<p>Fødevarestyrelsens kostråd handler om hele måltidet og ikke enkelte stoffer. Overordnet: spis planterigt og varieret, og spis ikke for meget. Grøntsager, frugt, fuldkorn og fisk fylder mere, og rødt kød, forarbejdet kød, sukker og salt fylder mindre.</p>' },
      { h: 'Protein', p: '<p>Protein bruges til at opbygge og vedligeholde væv, enzymer og meget mere. Kroppen kan ikke lagre protein som fedt og kulhydrat. De <b>essentielle aminosyrer</b> skal komme fra kosten, fordi kroppen ikke selv kan danne dem.</p>' },
      { h: 'Vand', p: '<p>Vand udgør størstedelen af kroppens vægt og tabes via urin, sved, udånding og afføring. Tørst og urinens farve er en god rettesnor for de fleste.</p>' }
    ],
    strukturer: [],
    klinik: '<p>Kostråd er for raske voksne. Ved sygdom, graviditet, allergi, spiseforstyrrelser eller anden særlig tilstand kan behovene være anderledes. Her skal du henvise til læge eller klinisk diætist. Mistanke om en spiseforstyrrelse skal altid tages alvorligt og bringes videre.</p>',
    quiz: [
      { q: 'Hvad står E% for?', a: ['Elektrolyt-procent', 'Procentandel af energiindtaget', 'Essentiel procent', 'Energi pr. time'], r: 1, x: 'E% er andelen af det samlede energiindtag.' },
      { q: 'Hvilket interval er anbefalet for kulhydrat hos voksne?', a: ['10–20 E%', '25–40 E%', '45–60 E%', '70–80 E%'], r: 2, x: 'Kulhydrat anbefales til 45–60 E%.' },
      { q: 'Hvor meget mættet fedt anbefales højst?', a: ['10 E%', '30 E%', '40 E%', '0 E%'], r: 0, x: 'Mættet fedt bør højst udgøre 10 E%.' },
      { q: 'Hvad er essentielle aminosyrer?', a: ['Aminosyrer kroppen selv kan danne', 'Aminosyrer, der skal komme fra kosten', 'Aminosyrer i fedt', 'Aminosyrer, der ikke bruges'], r: 1, x: 'Kroppen kan ikke selv danne de essentielle aminosyrer.' },
      { q: 'Hvad er mikronæringsstoffer?', a: ['Kulhydrat og fedt', 'Vitaminer og mineraler', 'Protein og vand', 'Fibre'], r: 1, x: 'Mikronæringsstoffer er vitaminer og mineraler.' },
      { q: 'Case: En patient på 78 år har tabt sig og spiser lidt. Hvad er rimeligt at gøre?', a: ['Rose vægttabet', 'Tage det alvorligt og tale med læge eller diætist', 'Anbefale faste', 'Ignorere det'], r: 1, x: 'Utilsigtet vægttab hos ældre kan have mange årsager og skal følges op.' }
    ]
  },
  {
    nr: 'V', titel: 'Mad og træning', min: 8,
    intro: 'Det, du spiser omkring træningen, påvirker både præstationen og restitutionen.',
    plancher: ['d-madtraening'],
    afsnit: [
      { h: 'Kulhydrat er hurtigt brændstof', p: '<p>Musklerne og leveren lagrer kulhydrat som <b>glykogen</b>. Lagrene er begrænsede og bruges især ved længere og hårdere arbejde. Er de tomme, falder præstationen. Derfor spiser mange kulhydrat før og efter længere træning.</p>' },
      { h: 'Protein til opbygning', p: '<p>Protein leverer byggestenene til muskler og andet væv. Aktive har ofte brug for mere end stillesiddende. Det er en fordel at fordele proteinet over dagens måltider og få noget efter træningen.</p>' },
      { h: 'Væske', p: '<p>Sved giver væsketab. Et lille tab kan allerede mærkes som dårligere præstation og hovedpine. Drik jævnligt, og lad tørst og urinens farve være en rettesnor. Ved lang eller varm træning kan man også have brug for salt.</p>' },
      { h: 'For lidt energi', p: '<p>Spiser man for lidt i forhold til, hvad man bruger, kan det give træthed, dårlig restitution, hyppigere skader og hos nogle forstyrrelser i hormonbalancen. Det kan ramme både motionister og elitesportsfolk.</p>' }
    ],
    strukturer: [],
    klinik: '<p>Når du vejleder om træning, kan du kort nævne kostens betydning. Du kan fortælle om grundprincipper, men individuelle planer og kosttilskud hører til diætisten. Vær kritisk over for kosttilskud og skriftlige kostråd på nettet.</p>',
    quiz: [
      { q: 'Hvad hedder kroppens lager af kulhydrat?', a: ['Glykogen', 'Kolesterol', 'Pepsin', 'Fibrin'], r: 0, x: 'Glykogen lagres i muskler og lever.' },
      { q: 'Hvorfor er protein efter træning en fordel?', a: ['Det giver byggesten til reparation og opbygning', 'Det fylder glykogenlagrene', 'Det erstatter vand', 'Det sænker pulsen'], r: 0, x: 'Protein leverer aminosyrer til opbygning og reparation af væv.' },
      { q: 'Hvad er en simpel rettesnor for væskebalancen?', a: ['Pulsen', 'Urinens farve', 'Kropstemperaturen', 'Vægten om morgenen'], r: 1, x: 'Mørk urin tyder på for lidt væske.' },
      { q: 'Hvad kan det give at spise for lidt i forhold til forbruget over tid?', a: ['Bedre restitution', 'Træthed og dårligere restitution', 'Større muskler', 'Ingen forskel'], r: 1, x: 'For lav energitilgængelighed giver bl.a. træthed og dårligere restitution.' },
      { q: 'Case: En patient vil have et kosttilskud anbefalet. Hvad er rimeligt?', a: ['Anbefale et vilkårligt produkt', 'Kort nævne grundprincipper og henvise til diætist for individuel rådgivning', 'Afvise at tale om kost', 'Lave en kostplan'], r: 1, x: 'Du kan give grundprincipper, men individuel rådgivning hører til diætisten.' }
    ]
  }
];

Object.assign(OB.KAPITLER.find(k => k.id === 'fordoejelse'), {
  klar: true,
  intro: 'Hvordan bliver mad til energi og byggesten, og hvordan hænger kost og træning sammen? Til dig på 2. semester.'
});

// ---------- Tilføjet: blodsukker og insulin ----------
Object.assign(OB.PLANCHER, {
  'd-blodsukker': { t: 'Blodsukkerregulering', d: 'Insulin og glukagon holder blodsukkeret stabilt efter måltid, ved faste og under træning.', src: 'img/d-blodsukker.svg' }
});
OB.LEKTIONER.fordoejelse.push({
  nr: 'VI', titel: 'Blodsukker og insulin', min: 9,
  intro: 'Hjernen og musklerne skal hele tiden have sukker (glukose). Kroppen holder blodsukkeret inden for et smalt område ved hjælp af to hormoner, der arbejder mod hinanden.',
  plancher: ['d-blodsukker'],
  afsnit: [
    { h: 'Normalt blodsukker', p: '<p>Fastende er blodsukkeret (plasmaglukose) normalt cirka <b>4 til 6 mmol/l</b>. Efter et måltid stiger det midlertidigt og falder derefter igen. Hjernen er meget afhængig af glukose, så et for lavt blodsukker giver hurtigt symptomer.</p>' },
    { h: 'Insulin sænker blodsukkeret', p: '<p>Bugspytkirtlen har små øer (Langerhans’ øer). Her danner <b>beta-cellerne</b> hormonet <b>insulin</b>, når blodsukkeret stiger. Insulin:</p><ul><li>får muskel- og fedtceller til at optage glukose (via glukosetransportøren GLUT4),</li><li>får leveren og musklerne til at lagre glukose som <b>glykogen</b>,</li><li>fremmer lagring af fedt og hæmmer, at leveren danner ny glukose.</li></ul>' },
    { h: 'Glukagon hæver blodsukkeret', p: '<p>Falder blodsukkeret, fx ved faste, frigiver <b>alfa-cellerne</b> hormonet <b>glukagon</b>. Det får leveren til at nedbryde glykogen til glukose (<b>glykogenolyse</b>) og danne ny glukose af aminosyrer og andre stoffer (<b>glukoneogenese</b>). Adrenalin, kortisol og væksthormon virker i samme retning.</p>' },
    { h: 'Blodsukker og træning', p: '<p>Under træning falder insulin, mens glukagon og adrenalin stiger. Musklen kan også optage glukose <b>uden insulin</b>, fordi selve sammentrækningen får glukosetransportørerne til cellemembranen. Derfor sænker træning blodsukkeret. Efter træning er cellerne i en periode mere følsomme for insulin.</p>' },
    { h: 'Diabetes', p: '<p>Ved <b>type 1-diabetes</b> ødelægger immunsystemet beta-cellerne, så der mangler insulin. Behandlingen er insulin. Ved <b>type 2-diabetes</b> virker insulin dårligere (insulinresistens), ofte sammen med overvægt og stillesiddende liv, og bugspytkirtlen kan med tiden producere for lidt. Diagnosen stilles bl.a. ved fastende plasmaglukose på mindst 7,0 mmol/l eller HbA1c på mindst 48 mmol/mol. Tjek grænserne mod din egen undervisning.</p><p>Højt blodsukker over lang tid skader små kar og nerver, bl.a. i øjne, nyrer og fødder.</p>' },
    { h: 'For lavt blodsukker', p: '<p>Hypoglykæmi giver rysten, svedtendens, hjertebanken, sult og koncentrationsbesvær og kan ende med forvirring og bevidstløshed. Den kan opstå ved insulinbehandling, hvis man træner uden at spise. Første hjælp er hurtige kulhydrater, fx druesukker eller saft.</p>' }
  ],
  strukturer: [],
  klinik: '<p>Til patienter med diabetes er træning gavnligt, men planlæg den. Ved type 1 kan træning give hypoglykæmi under og flere timer efter, så blodsukker måles før, under og efter, og hurtige kulhydrater skal være ved hånden. Ved type 2 forbedrer regelmæssig træning insulinfølsomheden og sænker HbA1c.</p>',
  quiz: [
    { q: 'Hvilke celler danner insulin?', a: ['Alfa-celler', 'Beta-celler i Langerhans’ øer', 'Leverceller', 'Muskelceller'], r: 1, x: 'Beta-cellerne danner insulin, alfa-cellerne glukagon.' },
    { q: 'Hvad gør glukagon?', a: ['Sænker blodsukkeret', 'Får leveren til at frigive glukose og hæver blodsukkeret', 'Lagrer glukose i fedt', 'Nedbryder protein i tarmen'], r: 1, x: 'Glukagon øger glykogenolyse og glukoneogenese i leveren.' },
    { q: 'Hvorfor sænker træning blodsukkeret?', a: ['Musklerne kan optage glukose uden insulin ved sammentrækning', 'Insulin stiger kraftigt', 'Leveren danner mere glukose', 'Fedtvæv optager sukker'], r: 0, x: 'Sammentrækningen får glukosetransportørerne til cellemembranen.' },
    { q: 'Hvad er den grundlæggende årsag til type 1-diabetes?', a: ['Insulinresistens', 'Immunsystemet ødelægger beta-cellerne, så insulin mangler', 'For lidt glukagon', 'For meget kost'], r: 1, x: 'Det er en autoimmun sygdom.' }
  ]
});
