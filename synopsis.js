// Origo · Synopsis-hjælper til 2. semesters prøve, del 1 (fysisk aktivitet og holdtræning).
// Indholdet er skrevet af Origo som tænkehjælp. Det er ikke pensum. Tjek mod jeres undervisning og kravene til synopsis.
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const MAAL = [
  { id: 'born', t: 'Børn', kort: 'Leg, korte opgaver og meget variation.',
    tanker: ['Leg og glæde virker bedre end lange forklaringer. Brug lege, historier og samarbejde frem for kamp.',
      'Hold forklaringerne korte, og vis øvelserne. Børn lærer meget af at se, prøve og få hurtig feedback.',
      'Alder og motorisk udvikling afgør, hvad børnene kan. Tænk i grovmotorik og samarbejde før præcision.',
      'Koncentrationen er kort. Skift aktivitet ofte, og undgå køer, hvor nogen står og venter.',
      'Brug kropsvægt og leg, og læg vægt på teknik og passende belastning frem for maksimal belastning.',
      'Sundhedsstyrelsen anbefaler, at børn og unge i alderen 5 til 17 år er fysisk aktive mindst 60 minutter om dagen.'] },
  { id: 'unge', t: 'Unge', kort: 'Selvbestemmelse, fællesskab og mestring.',
    tanker: ['Selvstændighed og tilhørsforhold er vigtigt. Lad de unge vælge, samarbejde og være med til at bestemme.',
      'Motivationen svinger. Læg vægt på mestring, sjov og fællesskab frem for præstation og udseende.',
      'Hurtig vækst kan midlertidigt påvirke koordination og balance. Det kan se ud som klodsethed.',
      'Vær opmærksom på overbelastning ved høj aktivitet og hurtig vækst.',
      'Gør øvelserne relevante for deres hverdag, fx sport og fritid.',
      'Samme anbefaling som for børn: mindst 60 minutters fysisk aktivitet om dagen.'] },
  { id: 'voksne', t: 'Voksne og erhvervsaktive', kort: 'Travl hverdag, forskellige niveauer og belastninger fra arbejdet.',
    tanker: ['Mange har stillesiddende arbejde og lidt tid. Vælg øvelser, der også kan laves i hverdagen.',
      'Niveauerne er meget forskellige. Planlæg flere niveauer af samme øvelse, så alle kan være med.',
      'Barrierer er ofte tid, smerter og dårlige erfaringer. Tal om mål, og gør det realistisk.',
      'Sundhedsstyrelsen anbefaler for voksne mindst 150 minutters moderat eller 75 minutters høj intensitet om ugen og muskelstyrkende aktivitet mindst to gange om ugen.',
      'Tænk på arbejdsbelastninger, fx nakke, skuldre og ryg.',
      'Spørg ind til skader og sygdom, og tilpas efter det.'] },
  { id: 'gravide', t: 'Gravide', kort: 'Forandret krop, anden dosering og tydelige stopsignaler.',
    tanker: ['De fleste gravide uden komplikationer kan og bør være aktive. Er der tvivl, kontakter de jordemoder eller læge.',
      'Kroppen forandres: tyngdepunktet flytter sig, ledbåndene bliver løsere, og ryg og bækken belastes mere. Hjerte og åndedræt arbejder anderledes.',
      'Styr intensiteten med samtaletest eller Borgs skala frem for puls.',
      'Undgå fald, stød mod maven, overophedning og for lidt væske.',
      'Vær opmærksom på øvelser i rygliggende stilling sent i graviditeten. Stop ved svimmelhed eller utilpashed.',
      'Stopsignaler er fx blødning, tab af væske, smerter, svimmelhed og åndenød i hvile. Deltageren skal stoppe og kontakte sundhedsfaglig hjælp.',
      'Bækkenbund og mavemuskler er særligt relevante at tale om.'] },
  { id: 'aeldre', t: 'Ældre', kort: 'Sikkerhed, balance og stor forskel i funktionsniveau.',
    tanker: ['Funktionsniveauet varierer meget. Tilpas niveauet, og giv valgmuligheder.',
      'Fald er en stor risiko. Sørg for stabile stole, god plads, mulighed for at holde fast og en person, der kan gribe.',
      'Muskelstyrke, balance og gangfunktion falder med alderen, og træning kan modvirke det. For ældre anbefales der også balanceøvelser.',
      'Medicin, kroniske sygdomme og nedsat syn eller hørelse påvirker træningen. Spørg ind, og tilpas.',
      'Tal tydeligt og roligt, og giv god tid til at forstå og udføre øvelserne.',
      'Længere opvarmning kan være en fordel. Vær forsigtig ved hurtige stillingsskift, fordi blodtrykket kan falde.'] },
  { id: 'cancer', t: 'Canceroverlevere', kort: 'Tilpas efter behandling, træthed og senfølger.',
    tanker: ['Tilpas efter diagnose, behandling og tid siden behandling. Spørg altid ind til sygehistorie og begrænsninger.',
      'Træthed (fatigue) er almindelig og svinger fra dag til dag. Giv valgfri intensitet og tid til pauser.',
      'Senfølger kan være nedsat kondition og muskelstyrke, nervepåvirkning, lymfødem, nedsat knogletæthed, smerter og angst.',
      'Immunforsvaret kan være påvirket. Tænk på hygiejne og på at undgå smittekilder.',
      'Fysisk aktivitet er for de fleste trygt og gavnligt og kan forbedre funktion og livskvalitet. Er der tvivl, kontaktes behandlende læge.',
      'Fællesskabet på holdet betyder meget, så giv plads til støtte og social kontakt.'] }
];

const FORM = [
  { id: 'motorisk', t: 'Motorisk træning', formaal: 'Forbedre koordination, bevægelseskvalitet og kontrol.',
    principper: ['Motorisk læring kræver mange varierede gentagelser, ikke mange ens.', 'Giv tydelig instruktion, demonstration og feedback. Læringen går fra kognitiv over associativ til automatisk fase.', 'Start med enkle opgaver, og gør dem sværere med tempo, præcision eller en ekstra opgave.', 'Peg på målet uden for kroppen (fx at ramme et mål) frem for kropsdele.'],
    ideer: ['Kast og grib, boldlege, koordinationsbaner, spejling i par.'],
    prog: 'Højere tempo, mindre understøttelsesflade, flere samtidige opgaver.', reg: 'Færre dele, langsommere tempo, mere støtte.',
    mal: 'Observation af bevægelseskvalitet, tid eller antal fejl.' },
  { id: 'afspaending', t: 'Afspænding og kropsbevidsthed', formaal: 'Mindske spænding og stress og øge opmærksomheden på kroppen.',
    principper: ['Ro, tryghed og en tydelig, rolig stemme er forudsætninger.', 'Eksempler: åndedrætsøvelser, progressiv afspænding (spænd og slap), kropsscanning og bevidst vægtoverførsel.', 'Lad deltagerne selv vælge, om de vil lukke øjnene.', 'Forklar, hvad øvelsen skal give, så deltagerne ved, hvad de skal mærke efter.'],
    ideer: ['Mavepusten, progressiv afspænding af ben og arme, kropsscanning liggende eller siddende.'],
    prog: 'Længere varighed, flere kropsdele, øvelsen i hverdagssituationer.', reg: 'Kortere varighed, enklere instruktion, siddende stilling.',
    mal: 'Selvrapporteret spænding (fx VAS), åndedrætsfrekvens, puls.' },
  { id: 'styrke', t: 'Styrketræning', formaal: 'Øge muskelstyrke og funktion.',
    principper: ['Specificitet, progressiv overbelastning og restitution.', 'Teknik før belastning.', 'Doseringen kan beskrives med øvelse, sæt, gentagelser, belastning, pause, tempo og frekvens.', 'Intensiteten kan styres med antal gentagelser, du kunne have lavet endnu (RIR) eller Borgs skala. Fx 2–3 sæt med 8–15 gentagelser for mange begyndere, tilpasset målgruppen.'],
    ideer: ['Kropsvægtøvelser, elastik, håndvægte. Én øvelse med flere niveauer, fx squat til stol, squat og squat med belastning.'],
    prog: 'Mere belastning, flere gentagelser, langsommere tempo, mere ustabilt underlag.', reg: 'Mindre belastning, støtte, mindre bevægeudslag, færre gentagelser.',
    mal: 'Antal gentagelser, løftet vægt, funktionelle tests som rejse sig fra stol.' },
  { id: 'kredslob', t: 'Kredsløbstræning', formaal: 'Øge kondition og udholdenhed.',
    principper: ['Dosering: intensitet, varighed, frekvens og type.', 'Intensitet kan styres med Borgs RPE-skala, samtaletest eller puls.', 'Intervaller bruger korte perioder med høj belastning og pauser imellem.', 'Husk opvarmning og nedkøling. Vær opmærksom på tegn på overbelastning som brystsmerter, svimmelhed eller åndenød, der er ude af proportion.'],
    ideer: ['Cirkeltræning, stafetter, dans, intervaller i gruppe.'],
    prog: 'Længere arbejdsperioder, kortere pauser, højere tempo.', reg: 'Kortere arbejdsperioder, længere pauser, lavere tempo.',
    mal: 'Borgs RPE, puls, gangtest eller submaksimal test.' },
  { id: 'bevaeg', t: 'Bevægelighedstræning', formaal: 'Øge bevægeligheden i led og væv.',
    principper: ['Typer: statisk udspænding, dynamisk mobilitet og spænd-slap-teknikker.', 'Statisk udspænding holdes typisk i 15 til 60 sekunder og gentages. Dynamisk mobilitet passer til opvarmning.', 'Moderat strækfornemmelse. Smerte skal ikke fremprovokeres.', 'Vær opmærksom på ledhypermobilitet. Kombiner med styrke i bevægelsens ender, så kontrollen følger med.'],
    ideer: ['Dynamisk opvarmning, udspænding af store muskelgrupper, mobilitet for skuldre og hofter.'],
    prog: 'Større bevægeudslag, længere hold, flere led på én gang.', reg: 'Mindre bevægeudslag, kortere hold, støtte.',
    mal: 'Bevægeudslag, fx fingertipafstand til gulv eller goniometri.' },
  { id: 'postural', t: 'Postural kontrol og balancetræning', formaal: 'Forbedre stabilitet og balance og forebygge fald.',
    principper: ['Udfordr balancen gradvist: mindre understøttelsesflade, tandemstand, ét ben, blødt underlag, lukkede øjne og dobbeltopgaver.', 'Sikkerhed er en forudsætning: plads, noget at holde fast i, en person tæt på og passende fodtøj.', 'Kombiner med styrke i ben og krop og med gangtræning.', 'Balancen trænes i situationer, der ligner hverdagen.'],
    ideer: ['Tandemstand, ét ben, gang med retningsskift, boldkast på ét ben.'],
    prog: 'Mindre understøttelsesflade, ustabilt underlag, lukkede øjne, ekstra opgave.', reg: 'Større understøttelsesflade, støtte med hænderne, åbne øjne.',
    mal: 'Tid på ét ben, tandemstand, Timed Up and Go.' },
  { id: 'baekken', t: 'Bækkenbundstræning', formaal: 'Øge styrke og kontrol i bækkenbundsmusklerne.',
    principper: ['Først lokaliseres og mærkes musklen, derefter trænes styrke, udholdenhed og hurtige sammentrækninger, og til sidst bruges den i hverdagens funktioner som at hoste og løfte.', 'Undgå at holde vejret eller presse nedad. Slap helt af mellem gentagelserne.', 'Tilpas til målgruppen, fx forebyggelse hos gravide eller efter behandling hos canceroverlevere.', 'Emnet er privat. Giv en tydelig ramme, og brug sprog og instruktion, så ingen skal vise noget fysisk frem.'],
    ideer: ['Lokalisering i siddende eller liggende stilling, hold af sammentrækning, kombination med vejrtrækning og hverdagsbevægelser.'],
    prog: 'Længere hold, flere gentagelser, stående stilling, sammen med belastning.', reg: 'Kortere hold, færre gentagelser, liggende stilling.',
    mal: 'Selvrapporteret kontrol, antal sekunder med hold, symptomer ved fx hoste.' }
];

const SEKTION = [
  ['maal', '1. Målgruppe og case', 'Hvem er deltagerne? Alder, forudsætninger, motivation og risici.'],
  ['formaal', '2. Formål og mål', 'Hvad skal holdet opnå? Skriv målene konkret.'],
  ['grundlag', '3. Anatomisk og fysiologisk grundlag', 'Hvilke muskler, led og systemer arbejder, og hvorfor er det relevant for målgruppen?'],
  ['valg', '4. Valg af træningsform', 'Hvorfor netop denne træningsform til denne målgruppe? Henvis til kilder.'],
  ['program', '5. Programmet (10 minutter)', 'Opvarmning, hoveddel og afslutning. Tid pr. øvelse, organisering og udstyr. Husk 3–6 deltagere.'],
  ['prog', '6. Progression og regression', 'Hvordan gør du hver hovedøvelse lettere og sværere?'],
  ['didaktik', '7. Didaktik og kommunikation', 'Instruktion, demonstration, feedback og motivation. Hvordan tilpasser du undervejs?'],
  ['sikker', '8. Sikkerhed og forbehold', 'Kontraindikationer, advarselstegn og tilpasninger.'],
  ['evaluer', '9. Test og evaluering', 'Hvordan ved du, om det virker? Hvilke målemetoder bruger du?'],
  ['kilder', '10. Kilder', 'Hvad bygger du på?']
];

const SPM = [
  'Hvorfor valgte du netop disse øvelser til {mg}?',
  'Hvordan kunne du gøre din sværeste øvelse lettere, og din letteste sværere?',
  'Hvilke anatomiske strukturer arbejder i din hovedøvelse, og hvordan?',
  'Hvad gør du, hvis en deltager får ondt eller bliver svimmel?',
  'Hvordan tilpasser du programmet, hvis deltagerne har meget forskelligt niveau?',
  'Hvilke fysiologiske ændringer kan man forvente på lang sigt af {tf}?',
  'Hvordan instruerede du, og hvorfor valgte du den måde?',
  'Hvilke forholdsregler har du taget i forhold til {mg}?',
  'Hvordan kan du måle, om holdet får fremgang?',
  'Hvad ville du gøre anderledes næste gang?'
];

const byId = (L, id) => L.find(x => x.id === id);

export function synopsis(ctx) {
  const { app, S, save, toast } = ctx;
  S.syn ||= { m: '', t: '', txt: {} };
  S.syn.txt ||= {};
  const Y = S.syn;
  let timer = 0;
  const put = () => { clearTimeout(timer); timer = setTimeout(save, 400); };
  const key = () => `${Y.m}|${Y.t}`;
  const list = (a) => `<ul class="plain syl">${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;

  function exportText(m, f) {
    const tx = Y.txt[key()] || {};
    return [`Synopsis: ${m.t} og ${f.t.toLowerCase()}`, '', ...SEKTION.flatMap(([id, h]) => [h, (tx[id] || '').trim() || '(ikke skrevet endnu)', ''])].join('\n');
  }

  function draw() {
    const m = byId(MAAL, Y.m), f = byId(FORM, Y.t);
    const btn = (L, cur, a) => L.map(x => `<button type="button" class="synb" data-${a}="${x.id}" aria-pressed="${x.id === cur}">${esc(x.t)}</button>`).join('');
    app.innerHTML = `<div class="syn">
    <a class="eback" href="#eksamen">← Eksamen</a>
    <div class="kick">Eksamen · 2. semester · del 1</div>
    <h1>Synopsis-hjælper</h1>
    <p class="lead">Du får tildelt en målgruppe og en træningsform og har 48 timer til at skrive en synopsis. Derefter viser du et program på 10 minutter for 3 til 6 deltagere og bliver eksamineret i 10 minutter i valg af øvelser, didaktik, progression og regression. Vælg dit case, og få hjælp til at tænke og skrive.</p>
    <section class="card synsel">
      <h2>Dit case</h2>
      <div class="synrow"><b>Målgruppe</b><div class="synbs">${btn(MAAL, Y.m, 'm')}</div></div>
      <div class="synrow"><b>Træningsform</b><div class="synbs">${btn(FORM, Y.t, 't')}</div></div>
      <button type="button" class="btn line" id="synDraw">Træk et tilfældigt case</button>
    </section>
    ${m && f ? caseHtml(m, f) : '<p class="mut" style="margin-top:20px">Vælg både en målgruppe og en træningsform, eller træk et tilfældigt case.</p>'}
    <p class="note" style="margin-top:28px">Indholdet er skrevet af Origo som tænkehjælp og er ikke pensum. Tjek altid mod jeres undervisning og de krav, jeres undervisere stiller til en synopsis.</p>
    </div>`;
    wire();
  }

  function caseHtml(m, f) {
    const tx = Y.txt[key()] || {};
    const spm = SPM.map(s => s.replace('{mg}', m.t.toLowerCase()).replace('{tf}', f.t.toLowerCase()));
    return `<section class="card" style="margin-top:18px"><div class="kick">Dit case</div><h2>${esc(m.t)} og ${esc(f.t.toLowerCase())}</h2>
      <div class="syncols">
        <div><h3>Om målgruppen</h3><p class="mut small">${esc(m.kort)}</p>${list(m.tanker)}</div>
        <div><h3>Om træningsformen</h3><p class="mut small">${esc(f.formaal)}</p>${list(f.principper)}
          <p class="small"><b>Idéer:</b> ${esc(f.ideer.join(' '))}</p>
          <p class="small"><b>Progression:</b> ${esc(f.prog)}</p>
          <p class="small"><b>Regression:</b> ${esc(f.reg)}</p>
          <p class="small"><b>Evaluering:</b> ${esc(f.mal)}</p></div>
      </div></section>
    <section class="card" style="margin-top:18px"><h2>Dit udkast</h2>
      <p class="mut small" style="margin-top:0">Det her er et forslag til en opbygning. Din tekst gemmes automatisk i din browser og på din profil, hvis du er logget ind.</p>
      ${SEKTION.map(([id, h, p]) => `<label class="synf"><span class="synh">${esc(h)}</span><span class="mut small">${esc(p)}</span><textarea data-s="${id}" rows="4" maxlength="6000">${esc(tx[id] || '')}</textarea></label>`).join('')}
      <button type="button" class="btn acc" id="synCopy">Kopiér udkast som tekst</button>
    </section>
    <section class="card" style="margin-top:18px"><h2>Spørgsmål, du kan få til eksaminationen</h2>
      <p class="mut small" style="margin-top:0">Øv dig i at svare højt. Svar med afsæt i dit eget program.</p>
      <ol class="syl">${spm.map(s => `<li>${esc(s)}</li>`).join('')}</ol></section>`;
  }

  function wire() {
    app.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { Y.m = b.dataset.m; save(); draw(); });
    app.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { Y.t = b.dataset.t; save(); draw(); });
    app.querySelector('#synDraw').onclick = () => { Y.m = MAAL[Math.floor(Math.random() * MAAL.length)].id; Y.t = FORM[Math.floor(Math.random() * FORM.length)].id; save(); draw(); };
    app.querySelectorAll('textarea[data-s]').forEach(t => t.oninput = () => { (Y.txt[key()] ||= {})[t.dataset.s] = t.value; put(); });
    const c = app.querySelector('#synCopy');
    if (c) c.onclick = async () => {
      const m = byId(MAAL, Y.m), f = byId(FORM, Y.t);
      try { await navigator.clipboard.writeText(exportText(m, f)); toast('Udkastet er kopieret'); } catch (e) { toast('Kunne ikke kopiere. Marker teksten og kopiér selv.'); }
    };
  }
  draw();
}
