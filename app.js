import { startSprog, LANG, SPROG, saetSprog } from './i18n.js?v=41';
import { mount } from './viewer3d.js';
import { eksamen, eksForLekt } from './eksamen.js';
import { grupper, gruppeSync } from './grupper.js?v=41';
import { filer, filMeta, filIndlaes, filSky, filSync, filLogUd, filTekst, filTilfoej } from './filer.js?v=41';
import { synopsis } from './synopsis.js?v=41';
import { tutor } from './tutor.js?v=41';
startSprog();
{
const OB = window.OB;
const REN = window.OVB_CONFIG?.variant === 'ren';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const dayStr = (d = new Date()) => d.toISOString().slice(0, 10);
const addDays = (s, n) => { const d = new Date(s + 'T12:00:00'); d.setDate(d.getDate() + n); return dayStr(d); };
const app = $('#app');
const src = id => OB.PLANCHER[id]?.src || `img/${id}.webp`;
const kilde = id => OB.PLANCHER[id]?.sv ? 'Illustration: Servier Medical Art, CC BY 4.0.' : OB.PLANCHER[id]?.os ? 'Figur: OpenStax, Anatomy and Physiology 2e, CC BY-NC-SA 4.0.' : OB.PLANCHER[id]?.src ? 'Diagram: Origo.' : `Gray's Anatomy, fig. ${id.slice(1).replace(/[a-z]+$/, '')}.`;

// ---------- kapitler ----------
const KAPS = OB.KAPITLER.filter(k => k.klar && OB.LEKTIONER[k.id] && !k.skjult);
const KAP = Object.fromEntries(KAPS.map(k => [k.id, k]));
const LES = id => OB.LEKTIONER[id];
// Semestre: hvilke semestre hvert kapitel hører til. Man kan slå semestre til og fra (S.sem; ingen værdi = alle er slået til).
// Fravalgte kapitler skjules, men er stadig i appen, og fremgangen bevares.
const SEM = { bevaegelser: [1, 2], knogler: [1, 2], skulder: [1, 2], albue: [1, 2], hofte: [1, 2], fod: [1, 2], ryg: [1, 2], patologi: [1], fordoejelse: [2], kredslob: [2, 3], fysiologi: [2, 3] };
const SEMS = [...new Set(Object.values(SEM).flat())].sort();
// Semestrene er fysioterapiens (KP). Andre uddannelser ser alt, undtagen at sygepleje og andre sundhedsfag får led- og regionsanatomien skjult som fordybelse, indtil de slår den til.
const ikkeFys = () => !!S.udd && S.udd !== 'fys';
const FORDYB = new Set(['skulder', 'albue', 'hofte', 'fod', 'ryg']);
const fordybSkjult = () => (S.udd === 'syg' || S.udd === 'andre') && !S.alle;
const semOn = n => ikkeFys() || !Array.isArray(S.sem) || S.sem.includes(n);
const kapSyn = k => !!k && !k.skjult && !(FORDYB.has(k.id) && fordybSkjult()) && (!SEM[k.id] || SEM[k.id].some(semOn));
const alleBar = () => (S.udd === 'syg' || S.udd === 'andre') ? `<div class="sembar" role="group" aria-label="Fordybelse"><span class="mut">Led og regioner (skulder, albue, hofte, fod, ryg)</span><button type="button" class="chip semc${S.alle ? ' on' : ''}" data-alle aria-pressed="${!!S.alle}">${S.alle ? 'Vises' : 'Skjult som fordybelse'}</button></div>` : '';
const semBar = () => ikkeFys() ? alleBar() : `<div class="sembar" role="group" aria-label="Semestre"><span class="mut">Mine semestre</span>${SEMS.map(n => `<button type="button" class="chip semc${semOn(n) ? ' on' : ''}" data-sem="${n}" aria-pressed="${semOn(n)}">${n}. semester</button>`).join('')}</div>`;
// Min profil: uddannelse og mål. Gemmes i S og følger med brugerens data.
const profilKort = () => `<section class="profil card" aria-labelledby="pf"><h2 id="pf">Min profil</h2>
  <p class="mut">Vælg din uddannelse. Anatomi og fysiologi i Origo gælder alle sundhedsuddannelser.</p>
  <div class="sembar" role="group" aria-label="Uddannelse">${UDD.map(([k, t]) => `<button type="button" class="chip semc${S.udd === k ? ' on' : ''}" data-udd="${k}" aria-pressed="${S.udd === k}">${t}</button>`).join('')}</div>
  ${S.udd === 'andre' ? `<input class="pfin" id="pfAndet" type="text" maxlength="60" value="${esc(S.uddAndet)}" placeholder="Hvilken uddannelse? Fx radiografi, jordemoder, bioanalytiker" aria-label="Din uddannelse">` : ''}
  <input class="pfin" id="pfMaal" type="text" maxlength="140" value="${esc(S.maal)}" placeholder="Dit mål, fx bestå anatomieksamen i januar" aria-label="Dit mål">
  ${S.udd && S.udd !== 'fys' ? `<p class="mut small">Forløbet er skrevet til fysioterapi, men du kan indsætte dine egne slides, PowerPoints og andet under Mit stof. Anatomi, fysiologi, kredsløb, fordøjelse og patologi kan du bruge som de er.${S.udd === 'syg' || S.udd === 'andre' ? ' Led- og regionsanatomien er skjult som fordybelse, og du kan slå den til under Kapitler.' : ''} Sygepleje- og andre uddannelsesspecifikke cases er ikke lavet endnu.</p>` : ''}</section>`;
function profilWire() {
  $$('[data-udd]').forEach(b => b.onclick = () => { S.udd = S.udd === b.dataset.udd ? '' : b.dataset.udd; SIDX = null; EIDX = null; save(); route(); });
  $$('[data-alle]').forEach(b => b.onclick = () => { S.alle = !S.alle; SIDX = null; EIDX = null; save(); route(); });
  const m = $('#pfMaal'), o = $('#pfAndet');
  if (m) m.onchange = () => { S.maal = m.value.trim().slice(0, 140); save(); };
  if (o) o.onchange = () => { S.uddAndet = o.value.trim().slice(0, 60); save(); };
}
function semWire() {
  $$('[data-alle]').forEach(b => b.onclick = () => { S.alle = !S.alle; SIDX = null; EIDX = null; save(); route(); });
  $$('[data-sem]').forEach(b => b.onclick = () => {
    const n = +b.dataset.sem, cur = Array.isArray(S.sem) ? S.sem.slice() : SEMS.slice();
    const nu = cur.includes(n) ? cur.filter(x => x !== n) : cur.concat(n);
    S.sem = nu.length === 0 ? SEMS.slice() : nu.length === SEMS.length ? null : nu.sort();
    SIDX = null; EIDX = null; save(); route();
  });
}
const OVER = { ryg: ['trap', 'lat', 'rhomb', 'levsc', 'x:M. serratus posterior superior', 'x:M. serratus posterior inferior'], skulder: ['trap', 'delt', 'lat', 'pecmaj'], albue: ['brrad', 'prt', 'fcr', 'pl', 'fcu', 'ecrl', 'ecrb', 'ed', 'ecu', 'bic', 'tri', 'anc'] };
const KEYS = {};
for (const k of KAPS) {
  const set = new Set(k.r3d || []);
  for (const l of LES(k.id)) { (l.strukturer || []).forEach(x => set.add(x)); (l.nerver || []).forEach(x => set.add('n:' + x)); }
  KEYS[k.id] = set;
}
const kapsOf = key => KAPS.filter(k => KEYS[k.id].has(key)).map(k => k.id);
const nameOf = k => k && k.includes(':') ? k.slice(k.indexOf(':') + 1) : OB.MUSKLER[k]?.n || OB.KNOGLER[k]?.n || (window.BONE_NAMES?.[k]?.[0]) || k;
const KIND = { n: 'Nerve', a: 'Arterie', v: 'Vene', l: 'Ledbånd, kapsel, brusk eller slimsæk', f: 'Fascie', x: 'Muskel', c: 'Brusk' };
const lessonDone = kap => LES(kap).filter((_, i) => S.done[`${kap}-${i + 1}`]).length;

// ---------- fremgang ----------
const KEY = 'oevebord2';
const DEF = { sem: null, done: {}, quiz: {}, xp: 0, days: [], cards: {}, stats: {}, mine: [], noter: [], fnavn: {}, eksamen: '', fejl: {}, udd: '', uddAndet: '', maal: '', sidst: '', scope: 'alt', scope3d: 'skulder' };
let S = { ...DEF };
try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch (e) {}
if (S.scope3d !== 'alle' && (!KAP[S.scope3d] || !KAP[S.scope3d].r3d)) S.scope3d = KAPS.find(k => k.r3d)?.id || 'alle';
if (!Array.isArray(S.sem) || !S.sem.length) S.sem = null;
if (!Array.isArray(S.mine)) S.mine = [];
if (!S.fejl || typeof S.fejl !== 'object' || Array.isArray(S.fejl)) S.fejl = {};
const UDD = [['fys', 'Fysioterapi'], ['syg', 'Sygepleje'], ['erg', 'Ergoterapi'], ['med', 'Medicin'], ['andre', 'Andre sundhedsfag']];
if (!UDD.some(([k]) => k === S.udd)) S.udd = '';
S.alle = !!S.alle;
S.uddAndet = String(S.uddAndet || '').slice(0, 60); S.maal = String(S.maal || '').slice(0, 140);
if (!Array.isArray(S.noter)) S.noter = [];
if (!S.fnavn || typeof S.fnavn !== 'object') S.fnavn = {};
if (S.scope !== 'alt' && S.scope !== 'egne' && !KAP[S.scope]) S.scope = 'alt';
// Fremgang: gemmes altid i browseren. Er man logget ind (valgfrit), gemmes den også på ens egen profil (Supabase, EU) og følger med på tværs af enheder.
const CFG = window.OVB_CONFIG || {};
const CLOUD = { sb: null, user: null, timer: 0, state: CFG.supabaseUrl ? 'ude' : 'local' };
const save = () => {
  S._t = Date.now();
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
  if (CLOUD.user) { clearTimeout(CLOUD.timer); CLOUD.timer = setTimeout(push, 1500); }
};
async function push() {
  try {
    const { error } = await CLOUD.sb.from('fremgang').upsert({ user_id: CLOUD.user.id, data: S, updated_at: new Date().toISOString() });
    if (error) throw error; setCloud('ok'); gruppeSync(GCTX());
  } catch (e) { setCloud('fejl'); }
}
async function pull() {
  setCloud('henter');
  try {
    const { data, error } = await CLOUD.sb.from('fremgang').select('data').eq('user_id', CLOUD.user.id).maybeSingle();
    if (error) throw error;
    const d = data && data.data;
    filSky(CLOUD.sb, CLOUD.user.id); filSync().then(() => { if (location.hash.startsWith('#filer')) route(); });
    if (d && (d._t || 0) > (S._t || 0)) {
      S = { ...DEF, ...d };
      try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
      setCloud('ok'); route();
    } else await push();
  } catch (e) { setCloud('fejl'); }
}
function setCloud(st) { CLOUD.state = st; chips(); }
(async () => {
  if (!CFG.supabaseUrl || !CFG.supabaseKey) return;
  try {
    const { createClient } = await import('./vendor/supabase/supabase.js?v=41');
    CLOUD.sb = createClient(CFG.supabaseUrl, CFG.supabaseKey, { auth: { persistSession: true, autoRefreshToken: true } });
    const { data } = await CLOUD.sb.auth.getSession();
    if (data.session) { CLOUD.user = data.session.user; await pull(); } else setCloud('ude');
    CLOUD.sb.auth.onAuthStateChange((ev, ses) => {
      if (ev === 'SIGNED_IN' && ses && (!CLOUD.user || CLOUD.user.id !== ses.user.id)) { CLOUD.user = ses.user; pull(); }
      if (ev === 'SIGNED_OUT') { CLOUD.user = null; filSky(null); setCloud('ude'); }
    });
  } catch (e) { setCloud('fejl'); }
})();

// ---------- login (valgfrit) ----------
const ERR = m => /invalid login/i.test(m) ? 'Forkert e-mail eller adgangskode.' : /already registered|already exists/i.test(m) ? 'Der findes allerede en profil med den e-mail. Log ind i stedet.' : /password/i.test(m) && /6|short|least/i.test(m) ? 'Adgangskoden skal være på mindst 6 tegn.' : /email.*(invalid|valid)/i.test(m) ? 'E-mailen ser ikke rigtig ud.' : /rate|too many/i.test(m) ? 'For mange forsøg. Vent et par minutter, og prøv igen.' : /not confirmed/i.test(m) ? 'Bekræft din e-mail først. Tjek din indbakke.' : 'Noget gik galt: ' + m;
function konto(mode) {
  const old = $('#acc'); if (old) old.remove();
  const d = document.createElement('div'); d.id = 'acc'; d.className = 'accw'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
  const close = () => { d.remove(); document.removeEventListener('keydown', k); };
  const k = e => { if (e.key === 'Escape') close(); };
  if (!CLOUD.sb) {
    d.innerHTML = `<div class="accb"><h2>Profiler er ikke slået til endnu</h2><p class="mut">Din fremgang gemmes i denne browser, så du kan bruge alt uden profil.</p><div class="accr"><button class="btn" data-x>Luk</button></div></div>`;
  } else if (CLOUD.user) {
    d.innerHTML = `<div class="accb"><div class="eyebrow">Din profil</div><h2>${esc(CLOUD.user.email)}</h2>
      <p class="mut">${{ ok: 'Din fremgang er gemt på profilen og følger dig på alle enheder.', henter: 'Henter din fremgang …', fejl: 'Kunne ikke gemme på profilen lige nu. Fremgangen er gemt i browseren og sendes, når forbindelsen er tilbage.' }[CLOUD.state] || ''}</p>
      <div class="accr"><button class="btn acc" data-out>Log ud</button><a class="btn" href="#privatliv" data-x>Privatliv</a><a class="btn" href="#vilkaar" data-x>Vilkår</a><button class="btn" data-x>Luk</button></div>
      <details class="accdel"><summary>Slet min profil</summary><p class="mut">Profilen og al gemt fremgang slettes for altid. Det kan ikke fortrydes.</p><button class="btn warn" data-del>Slet profil og fremgang</button></details>
      <p class="accm" role="status"></p></div>`;
  } else {
    const up = mode === 'op';
    d.innerHTML = `<form class="accb"><div class="eyebrow">Valgfrit</div><h2>${up ? 'Opret profil' : 'Log ind'}</h2>
      <p class="mut">${up ? 'Med en profil gemmes din fremgang, så du kan fortsætte på telefon, computer og iPad. Du kan sagtens bruge Origo uden.' : 'Log ind for at hente din fremgang på denne enhed.'}</p>
      <label>E-mail<input type="email" name="e" autocomplete="email" required></label>
      <label>Adgangskode<input type="password" name="p" autocomplete="${up ? 'new-password' : 'current-password'}" minlength="6" required>${up ? '<small class="mut">Mindst 6 tegn.</small>' : ''}</label>
      ${up ? '<p class="mut acct">Vi gemmer kun din e-mail og din fremgang. <a href="#privatliv" data-x>Sådan behandler vi dine data</a>.</p>' : ''}
      ${up ? '<label class="chk"><input type="checkbox" name="v" required> Jeg er fyldt 18 år og accepterer <a href="#vilkaar" data-x>vilkårene</a>.</label>' : ''}
      <div class="accr"><button class="btn acc" type="submit">${up ? 'Opret profil' : 'Log ind'}</button><button class="btn" type="button" data-x>Annullér</button></div>
      <p class="accm" role="status"></p>
      <p class="acct">${up ? 'Har du allerede en profil? <a href="#" data-sw="ind">Log ind</a>' : 'Ny her? <a href="#" data-sw="op">Opret en profil</a>'}</p></form>`;
  }
  document.body.appendChild(d); document.addEventListener('keydown', k);
  d.addEventListener('click', async e => {
    if (e.target === d || e.target.closest('[data-x]')) return close();
    const sw = e.target.closest('[data-sw]'); if (sw) { e.preventDefault(); return konto(sw.dataset.sw); }
    if (e.target.closest('[data-out]')) { await CLOUD.sb.auth.signOut(); await filLogUd(); try { localStorage.removeItem(KEY); } catch (x) {} location.hash = '#hjem'; location.reload(); }
    if (e.target.closest('[data-del]')) {
      const m = $('.accm', d); m.textContent = 'Sletter …';
      const { error } = await CLOUD.sb.rpc('slet_mig');
      if (error) { m.textContent = ERR(error.message); return; }
      await CLOUD.sb.auth.signOut(); await filLogUd(); try { localStorage.removeItem(KEY); } catch (x) {} location.hash = '#hjem'; location.reload();
    }
  });
  const f = $('form', d);
  if (f) {
    f.e.focus();
    f.onsubmit = async e => {
      e.preventDefault(); const m = $('.accm', f), btn = $('[type=submit]', f); btn.disabled = true; m.textContent = mode === 'op' ? 'Opretter …' : 'Logger ind …';
      const cred = { email: f.e.value.trim(), password: f.p.value };
      const { data, error } = mode === 'op' ? await CLOUD.sb.auth.signUp(cred) : await CLOUD.sb.auth.signInWithPassword(cred);
      btn.disabled = false;
      if (error) { m.textContent = ERR(error.message); return; }
      if (!data.session) { m.textContent = 'Næsten færdig: tjek din e-mail, og tryk på linket for at bekræfte. Log derefter ind her.'; return; }
      CLOUD.user = data.session.user; close(); await pull();
    };
  } else $('button', d).focus();
}
$('#chips').addEventListener('click', e => { if (e.target.closest('.cloud')) konto('op'); });

function privatliv() {
  app.innerHTML = `<article class="prose priv"><div class="kick">Privatliv</div><h1>Sådan behandler Origo dine data</h1>
  <p class="lead">Kort sagt: du kan bruge alt uden profil. Opretter du en profil, gemmer vi kun det, der skal til for at din fremgang følger dig.</p>
  <h2>Uden profil</h2><p>Din fremgang (færdige lektioner, quizsvar, repetitionskort, dine egne kort, XP, eksamensdato${CFG.kpMateriale === false ? '' : ' og en evt. holdkode'}) gemmes kun i din egen browser. Intet sendes til os.</p>
  <h2>Med profil</h2><p>Vi gemmer din e-mail, en krypteret version af din adgangskode og din fremgang. Data ligger hos Supabase på servere i EU. Vi bruger dem kun til at vise dig din egen fremgang: de sælges ikke, deles ikke og bruges ikke til reklame. Andre brugere kan ikke se dine data, bortset fra det, du selv deler i en studiegruppe (se nedenfor).</p>
  <h2>Dine egne filer</h2><p>PowerPoints, Word-filer, PDF'er og billeder, du lægger ind under Mit stof, læses i din browser og gemmes på den enhed, du bruger. Er du logget ind, gemmes teksten fra filerne (ikke billederne) også på din profil hos Supabase i EU, så du har den på alle dine enheder. Kun du kan se dine filer. De deles ikke med andre, medmindre du selv deler en fil i en studiegruppe, og du kan slette dem når som helst. Bruger du «Lav kort med AI», sendes teksten fra den valgte fil (aldrig billederne) til Claude fra Anthropic, som laver kortforslagene. Teksten bruges kun til det. Læg kun materiale ind, du selv har adgang til gennem din uddannelse, og del det ikke videre.</p><h2>Studiegrupper</h2><p>Opretter eller deltager du i en studiegruppe, kan de andre i gruppen se dit kaldenavn og disse tal: din streak, dine point, hvor mange lektioner du har gennemført, og hvor mange kort der sidder. De ser aldrig dine fejl, svar eller noter. Det, du selv vælger at dele, ligger i gruppen og kan ses af alle medlemmer: kort, noter, filer (kun tekst, aldrig billeder) og dine point i en quiz-udfordring. Del kun materiale, du har lov til at dele. Underviserens slides og bøger er ofte beskyttet af ophavsret. Ingen uden for gruppen kan se noget af det. Man kommer kun med i en gruppe med dens kode, og ejeren kan fjerne medlemmer og lave en ny kode.</p><p>Forlader du en gruppe, fjernes din fremgang og dine udfordringssvar fra den. Kort, noter og filer, du har delt, bliver i gruppen, og kopier, andre har taget, bliver hos dem, men du kan bede ejeren om at slette det delte. Sletter du din profil, slettes alt, du har delt, også. Er du ejer, bør du forlade gruppen først, så ejerskabet går videre til et andet medlem. Ellers slettes hele gruppen sammen med din profil.</p><h2>Cookies og sporing</h2><p>Origo bruger ingen reklame- eller statistikcookies. Når du er logget ind, gemmer browseren en login-nøgle, så du ikke skal logge ind hver gang.</p>
  <h2>Dine rettigheder</h2><p>Du kan til enhver tid slette din profil og al gemt fremgang: tryk på profilknappen øverst og vælg «Slet min profil». Er du ejer af en studiegruppe, går ejerskabet videre til det ældste medlem; er du alene i gruppen, slettes den. Det, du selv har delt i en gruppe (kort, filer og udfordringer), fjernes sammen med din profil. Spørgsmål kan sendes til Kim Bjerg, der står bag Origo.</p>
  <p class="mut">Plancher og 3D-modeller er under åbne licenser, se bunden af siden.${CFG.kpMateriale === false ? '' : ' Forelæsningsmateriale fra holdet er låst med en holdkode og kan kun åbnes af holdet.'}</p></article>`;
}
function vilkaar() {
  app.innerHTML = `<article class="prose priv"><div class="kick">Vilkår</div><h1>Vilkår for brug af Origo</h1>
  <p class="mut">Betaversion · sidst opdateret 9. december 2026</p>
  <p class="lead">Origo er et øvebord til anatomi og fysiologi. Her er reglerne, kort og uden juridisk fyld.</p>
  <h2>Hvem kan bruge Origo</h2><p>Du skal være fyldt 18 år for at oprette en profil. Du kan bruge appen uden profil, men Origo er skrevet til studerende på de sundhedsfaglige uddannelser.</p>
  <h2>Dine egne filer og dit ansvar</h2><p>Du kan lægge dine egne slides, noter, Word-filer, PDF'er og billeder ind. Når du gør det, bekræfter du, at du har ret til at bruge materialet på den måde: det er dit eget, du har fået lov, eller det er til personlig brug på din uddannelse. Du er selv ansvarlig for, hvad du lægger ind. Læg ikke andres materiale ind, hvis du ikke har ret til det, og læg aldrig oplysninger om andre personer ind, for eksempel patienter.</p>
  <p>Filerne bruges kun til dig. De deles ikke med andre, medmindre du selv deler dem i en studiegruppe. Deler du en fil i en gruppe, deler du kun teksten, og du bekræfter, at du må dele den.</p>
  <h2>AI-kort kan tage fejl</h2><p>Kort, quizzer og forslag, der laves med AI, kan indeholde fejl, mangler eller forældede oplysninger. Tjek dem mod din pensumbog og dine undervisere, før du stoler på dem eller bruger dem til eksamen. Origo er et øvebord, ikke en erstatning for din undervisning, og indholdet er ikke rådgivning om behandling af rigtige patienter.</p>
  <p>Når du laver AI-kort, sendes teksten fra den valgte fil til Claude fra Anthropic. Billederne sendes ikke. Teksten bruges ikke til at træne modeller. Der er en grænse for, hvor mange AI-kort du kan lave om måneden.</p>
  <h2>Hvis noget skal fjernes</h2><p>Mener du, at noget i Origo eller i en brugers fil krænker dine rettigheder, så skriv til os ${CFG.kontaktMail ? `på <a href="mailto:${esc(CFG.kontaktMail)}">${esc(CFG.kontaktMail)}</a>` : 'via <a href="feedback.html">feedback-siden</a>'} og skriv «Fjern materiale» sammen med, hvad det drejer sig om og hvor du har set det. Vi fjerner materialet hurtigst muligt og vurderer sagen bagefter. Vi kan lukke en profil, der gentagne gange lægger materiale ind uden ret.</p>
  <h2>Indhold og licenser</h2><p>Plancher og 3D-modeller er under åbne licenser, som står nederst på siden. Origos egne tekster, quizzer og tegninger tilhører Kim Bjerg. Du må bruge dem til din egen læring, men ikke videregive eller sælge dem.</p>
  <h2>Betaen og ændringer</h2><p>Origo er under udvikling og stilles til rådighed, som det er. Vi kan ændre appen og disse vilkår. Gør vi det på en måde, der betyder noget for dig, siger vi det i appen.</p>
  <h2>Din profil og dine data</h2><p>Du kan slette din profil og dine data, når du vil. Se <a href="#privatliv">privatlivssiden</a> for, hvordan dine data behandles.</p></article>`;
}
function touch(xp) {
  const t = dayStr(); if (!S.days.includes(t)) S.days.push(t);
  S.xp += xp || 0; save(); chips();
}
function streak() {
  const set = new Set(S.days); let d = dayStr(); if (!set.has(d)) d = addDays(d, -1);
  let n = 0; while (set.has(d)) { n++; d = addDays(d, -1); } return n;
}
function chips() {
  const s = streak();
  const cl = { ok: ['Gemt på din profil', 'Din fremgang følger dig på alle enheder. Tryk for at se profilen.'], henter: ['Henter fremgang …', ''], fejl: ['Gemt i browseren', 'Kunne ikke nå din profil lige nu. Fremgangen er gemt i browseren.'], ude: ['Log ind', 'Valgfrit: log ind for at gemme din fremgang på tværs af enheder.'], local: ['Gemt i browseren', 'Din fremgang gemmes i denne browser.'] }[CLOUD.state];
  $('#chips').innerHTML = `<button type="button" class="chip cloud ${CLOUD.state}" title="${cl[1]}"><i></i>${cl[0]}</button><span class="chip">${s} ${s === 1 ? 'dag' : 'dage'} i træk</span><span class="chip acc">${S.xp} XP</span><button type="button" class="chip fbk">Giv feedback</button>`;
}

// ---------- kort til repetition ----------
const FIELD = { inn: 'Hvilken nerve innerverer', i: 'Hvor hæfter', o: 'Hvor udspringer' };
const CARDS = [];
for (const [k, m] of Object.entries(OB.MUSKLER)) {
  const kaps = kapsOf(k); if (!kaps.length) continue;
  for (const f of Object.keys(FIELD)) {
    const near = Object.entries(OB.MUSKLER).filter(([k2]) => k2 !== k && kapsOf(k2).some(c => kaps.includes(c))).map(([, x]) => x[f]);
    const all = [...new Set(near.length >= 3 ? near : Object.values(OB.MUSKLER).map(x => x[f]))].filter(v => v !== m[f]);
    CARDS.push({ id: `m:${k}:${f}`, kaps, q: `${FIELD[f]} <i class="la">${esc(m.n)}</i>?`, a: m[f], d: all, x: `${m.n}: ${f === 'inn' ? m.inn + ' (' + m.rod + ')' : m[f]}.` });
  }
}
for (const [k, n] of Object.entries(OB.NERVER)) {
  const kaps = kapsOf('n:' + k); const use = kaps.length ? kaps : KAPS[0] ? [KAPS[0].id] : [];
  const all = Object.values(OB.NERVER).map(x => x.til).filter(v => v !== n.til);
  if (use.length) CARDS.push({ id: `n:${k}`, kaps: use, q: `Hvad innerverer <i class="la">${esc(n.n)}</i>?`, a: n.til, d: all, x: `${n.n} (${n.rod}) fra ${n.fra.toLowerCase()}. ${n.note}` });
}
for (const k of KAPS) LES(k.id).forEach((l, n) => l.quiz.forEach((q, j) => CARDS.push({ id: `q:${k.id}-${n + 1}-${j}`, kaps: [k.id], q: esc(q.q), a: q.a[q.r], d: q.a.filter((_, x) => x !== q.r), x: q.x })));
const CARD = Object.fromEntries(CARDS.map(c => [c.id, c]));
const INT = [0, 1, 2, 4, 8, 16];
const inScope = (c, sc) => sc === 'alt' ? c.kaps.includes('egne') || c.kaps.some(id => kapSyn(KAP[id])) : c.kaps.includes(sc);
// Egne kort: brugerens egne spørgsmål og svar. Gemmes i S.mine og følger med profilen. Øves som vendekort, man selv bedømmer.
// AI-kort kan være quiz (t: 'quiz', d: forkerte svar), Find i 3D (t: '3d', m3: muskel) og have en planche fra Origo (pl).
const myCards = () => (S.mine || []).map(m => m.t === 'quiz' && (m.d || []).length >= 3
  ? { id: m.id, kaps: ['egne'], q: esc(m.q), a: m.a, d: m.d, x: m.x || '', emne: m.e || '', pl: m.pl, mine: true }
  : { id: m.id, kaps: ['egne'], q: m.t === '3d' ? `Hvor sidder <i class="la">${esc(m.q)}</i>? Peg på den, og vend kortet.` : esc(m.q), a: m.a, x: m.x || '', emne: m.e || '', self: true, pl: m.pl, m3: m.m3 });
// Begreber fra en forelæsning (fx "M. supraspinatus") kobles til Origos egne muskler, nerver, plancher og 3D.
const normNavn = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\(.*?\)/g, ' ').replace(/^\s*(mm?|musculus|musculi|nn?|nervus|nervi)\.?\s+/, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
let NAVNEREG = null;
function findBegreb(term) {
  NAVNEREG ||= [...Object.entries(OB.MUSKLER).map(([k, m]) => [normNavn(m.n), { m: k }]), ...Object.entries(OB.NERVER).map(([k, n]) => [normNavn(n.n), { n: k }])].filter(([n]) => n);
  const t = normNavn(term); if (t.length < 3) return null;
  return (NAVNEREG.find(([n]) => n === t) || NAVNEREG.find(([n]) => n.startsWith(t + ' ') || t.startsWith(n + ' ')) || [])[1] || null;
}
const has3d = k => KAPS.some(K => K.r3d && K.r3d.includes(k));
const planteFor = k => Object.entries(OB.PL_M || {}).find(([id, ms]) => ms.includes(k) && OB.PLANCHER[id])?.[0];
async function vis3d(el, k) {
  const K = KAP[kapsOf(k).filter(c => KAP[c].r3d && KAP[c].r3d.includes(k)).at(-1)] || KAPS.find(K => K.r3d && K.r3d.includes(k)); if (!K) return;
  const v = await mount(el, { both: K.both, vis: K.r3d, fokus: [k], view: (K.front || []).includes(k) ? 'front' : 'back', name: nameOf });
  v?.select(k, true);
}
const kortBil = c => c.pl && OB.PLANCHER[c.pl] ? `<button class="kortbil" type="button" data-pl="${c.pl}" aria-label="Vis planchen i fuld størrelse"><img src="${src(c.pl)}" alt="${esc(OB.PLANCHER[c.pl].t)}" loading="lazy"><span>${esc(OB.PLANCHER[c.pl].t)}</span></button>` : '';
function dueList(sc = S.scope) {
  const t = dayStr(), pool = CARDS.concat(myCards(), fejlKort()).filter(c => inScope(c, sc));
  const due = pool.filter(c => S.cards[c.id] && S.cards[c.id].due <= t);
  const fresh = pool.filter(c => !S.cards[c.id]);
  return shuf(due).concat(shuf(fresh).slice(0, 8)).slice(0, 15);
}
// Spørgsmål, du har svaret forkert på i en lektion eller hos tutoren, kommer ind i repetitionen.
const fejlKort = () => Object.entries(S.fejl).map(([id, f]) => ({ id, kaps: KAP[f.k] ? [f.k] : ['egne'], q: esc(f.q), a: f.a, d: f.d, x: f.x || '', fejl: true }));
function noteFejl(id, f) {
  const k = Object.keys(S.fejl); if (!S.fejl[id] && k.length >= 300) delete S.fejl[k[0]];
  S.fejl[id] = { k: f.k, q: String(f.q).slice(0, 300), a: String(f.a).slice(0, 200), d: f.d.slice(0, 3).map(x => String(x).slice(0, 200)), x: String(f.x || '').slice(0, 300) };
  grade(id, false); save();
}
function grade(id, ok) {
  const t = dayStr(), c = S.cards[id] || { box: 0 };
  c.box = ok ? Math.min(c.box + 1, 5) : 1; c.due = ok ? addDays(t, INT[c.box]) : t; S.cards[id] = c;
  const st = S.stats[id] || { r: 0, w: 0 }; ok ? st.r++ : st.w++; st.t = t; S.stats[id] = st;
}
const opts4 = (a, d) => shuf([a, ...shuf(d).slice(0, 3)]);

// ---------- lightbox ----------
const lb = $('#lb');
// Lightbox: viser én planche ad gangen og kan bladre i den række, den blev åbnet fra (pile, knapper eller swipe).
const LB = { list: [], i: 0 };
function openPlate(id, list) {
  if (!OB.PLANCHER[id]) return;
  if (!list) list = [...new Set($$('[data-pl]').map(b => b.dataset.pl))];
  list = list.filter(x => OB.PLANCHER[x]); if (!list.includes(id)) list = [id];
  LB.list = list; LB.i = list.indexOf(id); const was = lb.hidden; showPlate(); lb.hidden = false; if (was) $('#lbX').focus();
}
// Mærkede illustrationer: prikker med navne oven på billedet. 'Skjul navne' = test dig selv (tryk på en prik for at se svaret).
let lbHide = false;
function lbPins(p) {
  const s = $('#lbS'); s.querySelectorAll('.pins').forEach(e => e.remove());
  const bar = $('#lbL'); bar.hidden = !p.lab; if (!p.lab) return;
  bar.textContent = lbHide ? 'Vis navne' : 'Skjul navne';
  const img = $('#lbI'), ov = document.createElement('div'); ov.className = 'pins'; if (lbHide) ov.classList.add('hide');
  ov.innerHTML = p.lab.map((l, i) => `<button type="button" class="pin${l[0] > 55 ? ' fl' : ''}" data-i="${i}" style="left:${l[0]}%;top:${l[1]}%" aria-label="${esc(l[2])}"><b>${i + 1}</b><span>${esc(l[2])}<em>${esc(l[3])}</em></span></button>`).join('');
  ov.onclick = e => { const b = e.target.closest('.pin'); if (b) b.classList.toggle('open'); };
  s.appendChild(ov);
  $('#lbC').insertAdjacentHTML('beforeend', lbHide ? `<div class="lbleg">Tryk på en prik for at se navnet. Tryk på Vis navne for at få dem alle frem igen.</div>` : `<ol class="lbleg">${p.lab.map(l => `<li>${esc(l[2])} <em>${esc(l[3])}</em></li>`).join('')}</ol>`);
  const fit = () => { const r = img.getBoundingClientRect(), q = s.getBoundingClientRect(), nw = img.naturalWidth || 1, nh = img.naturalHeight || 1, k = Math.min(r.width / nw, r.height / nh), w = nw * k, h = nh * k; ov.style.cssText = `left:${r.left - q.left + s.scrollLeft + (r.width - w) / 2}px;top:${r.top - q.top + s.scrollTop + (r.height - h) / 2}px;width:${w}px;height:${h}px`; };
  if (img.complete) fit(); img.addEventListener('load', fit, { once: true }); addEventListener('resize', fit, { once: true }); requestAnimationFrame(fit);
}
function showPlate() {
  const id = LB.list[LB.i], p = OB.PLANCHER[id], n = LB.list.length;
  $('#lbT').textContent = p.t; $('#lbC').textContent = p.d + ' ' + kilde(id);
  $('#lbI').src = src(id); $('#lbI').alt = p.t; $('#lbI').classList.toggle('sv', !!p.sv); lb.classList.remove('z'); $('#lbS').scrollTo(0, 0);
  lbPins(p);
  $('#lbN').textContent = n > 1 ? `${LB.i + 1} af ${n}` : '';
  $('#lbP').hidden = $('#lbF').hidden = n < 2; $('#lbP').disabled = LB.i === 0; $('#lbF').disabled = LB.i === n - 1;
}
const bladr = d => { const j = LB.i + d; if (j < 0 || j >= LB.list.length) return; LB.i = j; showPlate(); };
$('#lbP').onclick = () => bladr(-1); $('#lbF').onclick = () => bladr(1);
// Swipe til siden på telefon og tablet. Ikke når billedet er zoomet, så man kan panorere.
function swipe(el, fn) {
  let x0 = null, y0 = 0;
  el.addEventListener('touchstart', e => { if (e.touches.length === 1) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; } else x0 = null; }, { passive: true });
  el.addEventListener('touchend', e => {
    if (x0 === null) return; const t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0; x0 = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) fn(dx < 0 ? 1 : -1, e);
  }, { passive: true });
}
swipe($('#lbS'), d => { if (!lb.classList.contains('z')) bladr(d); });
$('#lbX').onclick = () => { lb.hidden = true; };
$('#lbL').onclick = () => { lbHide = !lbHide; showPlate(); };
$('#lbI').onclick = () => lb.classList.toggle('z');
lb.addEventListener('click', e => { if (e.target === lb) lb.hidden = true; });
document.addEventListener('keydown', e => {
  if (lb.hidden) return;
  if (e.key === 'Escape') lb.hidden = true;
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); bladr(e.key === 'ArrowLeft' ? -1 : 1); }
});

// ---------- visninger ----------
const kapCard = k => {
  if (!k.klar || !KAP[k.id]) return `<div class="kap off"><span class="nr">${k.nr}</span><b>${esc(k.titel)}</b><span class="bar"><i style="width:0"></i></span><small>Bygges om til det nye format</small></div>`;
  const n = lessonDone(k.id), L = LES(k.id);
  return `<a class="kap on" href="#${k.id}"><span class="nr">${k.nr}</span><b>${esc(k.titel)}</b><span class="bar"><i style="width:${Math.round(n / L.length * 100)}%"></i></span><small>${n} af ${L.length} lektioner</small></a>`;
};
function parseLesson(h) { const m = /^([a-z]+)-(\d+)$/.exec(h || ''); return m && KAP[m[1]] && LES(m[1])[+m[2] - 1] ? [m[1], +m[2] - 1] : null; }

// ---------- studiegrupper ----------
const GCTX = () => ({ app, S, save, route, toast, dialog, newId, nId, OB, KAPS, KAP, kapSyn, streak, touch, filMeta, filTekst, filTilfoej, sb: () => CLOUD.sb, user: () => CLOUD.user, login: () => konto('ind') });
// ---------- overblik ----------
function overblik() {
  const t = dayStr(), vis = KAPS.filter(kapSyn);
  const kort = CARDS.concat(myCards(), fejlKort()), forKap = id => kort.filter(c => c.kaps.includes(id));
  const rows = vis.map(k => {
    const L = LES(k.id), n = lessonDone(k.id), cs = forKap(k.id);
    const qb = L.reduce((s, _, i) => s + (S.quiz[`${k.id}-${i + 1}`]?.best || 0), 0), qo = L.reduce((s, _, i) => s + (S.quiz[`${k.id}-${i + 1}`]?.of || 0), 0);
    let r = 0, w = 0; cs.forEach(c => { const s = S.stats[c.id]; if (s) { r += s.r; w += s.w; } });
    const sat = cs.filter(c => S.cards[c.id] && S.cards[c.id].box >= 3).length, due = cs.filter(c => S.cards[c.id] && S.cards[c.id].due <= t).length;
    const tal = qo + r + w, rigtig = tal ? (qb + r) / tal : null;
    return { k, L, n, qb, qo, sat, tot: cs.length, due, tal, rigtig };
  });
  const dueAlle = dueList('alt').length, fejlN = Object.keys(S.fejl).length;
  const med = rows.filter(x => x.tal >= 4 && x.rigtig !== null).sort((a, b) => b.rigtig - a.rigtig);
  const staerke = med.filter(x => x.rigtig >= .75).slice(0, 2), svage = [...med].reverse().filter(x => x.rigtig < .75).slice(0, 3);
  const ulaest = rows.find(x => x.n < x.L.length), nyL = ulaest ? ulaest.k.id + '-' + (ulaest.n + 1) : '';
  const skridt = [];
  if (dueAlle) skridt.push(['#oev', `Repeter ${dueAlle} kort`, 'Kort, der er klar til gentagelse i dag, og dine fejl fra lektioner.']);
  if (svage[0]) skridt.push(['#' + svage[0].k.id, `Øv ${svage[0].k.titel}`, `Din svageste del lige nu (${Math.round(svage[0].rigtig * 100)} % rigtige).`]);
  if (ulaest) skridt.push(['#' + nyL, `Læs ${ulaest.L[Math.min(ulaest.n, ulaest.L.length - 1)].titel}`, `Næste lektion, du ikke har gennemført, i ${ulaest.k.titel}.`]);
  if (!skridt.length) skridt.push(['#tutor', 'Spørg tutoren', 'Du er ajour. Træn eksamensspørgsmål eller stil et spørgsmål.']);
  const bar = v => `<span class="ebar"><i style="width:${Math.round(v * 100)}%"></i></span>`;
  const days = S.eksamen ? Math.ceil((new Date(S.eksamen + 'T12:00:00') - new Date(t + 'T12:00:00')) / 864e5) : null;
  app.innerHTML = `<div class="ovb"><div class="kick">Mit overblik</div><h1>Dit overblik</h1>
    <p class="lead">${S.maal ? `Dit mål: <b>${esc(S.maal)}</b>. ` : ''}${days !== null && days >= 0 ? `${days} dage til eksamen. ` : ''}Her ser du, hvad du har gennemgået, hvad der sidder, og hvad du bør gøre næste gang.</p>
    <h2>Næste skridt</h2><div class="ovstep">${skridt.slice(0, 3).map(([h, t2, d]) => `<a class="card ovs" href="${h}"><b>${esc(t2)}</b><span class="mut small">${esc(d)}</span></a>`).join('')}</div>
    <div class="ovtal"><div class="stat"><b>${dueAlle}</b><span>kort til repetition</span></div><div class="stat"><b>${fejlN}</b><span>fejl, du øver igen</span></div><div class="stat"><b>${rows.reduce((s, x) => s + x.n, 0)}/${rows.reduce((s, x) => s + x.L.length, 0)}</b><span>lektioner gennemført</span></div></div>
    <h2>Styrker og svagheder</h2>${med.length ? `<div class="ovsv"><div><h3>Det sidder</h3>${staerke.length ? staerke.map(x => `<p>${esc(x.k.titel)} <span class="mut">${Math.round(x.rigtig * 100)} %</span></p>`).join('') : '<p class="mut">Ingen endnu. Du kommer her, når du har mindst 75 % rigtige.</p>'}</div><div><h3>Det skal øves</h3>${svage.length ? svage.map(x => `<p>${esc(x.k.titel)} <span class="mut">${Math.round(x.rigtig * 100)} %</span></p>`).join('') : '<p class="mut">Intet område under 75 %.</p>'}</div></div>` : '<p class="mut">Svar på quizzer og kort, så viser jeg her, hvor du er stærk, og hvor du skal øve mere. Der skal mindst fire svar til pr. kapitel.</p>'}
    <h2>Kapitler</h2><div class="ovtab">${rows.map(x => `<a class="ovrow card" href="#${x.k.id}"><b>${esc(x.k.titel)}</b>${bar(x.n / x.L.length)}<span class="mut small">${x.n} af ${x.L.length} lektioner · ${x.sat} af ${x.tot} kort sidder${x.due ? ` · ${x.due} til repetition` : ''}${x.rigtig !== null ? ` · ${Math.round(x.rigtig * 100)} % rigtige` : ''}</span></a>`).join('')}</div></div>`;
}

// Rundtur ved første besøg: tre korte trin.
function tur(i = 0) {
  const T = [
    ['Velkommen til Origo', 'Lær anatomi og fysiologi med korte lektioner, huskekort og quizzer. Appen husker, hvad du kan, og minder dig om det, du er ved at glemme.'],
    ['Se kroppen', 'Tryk på et af ikonerne på forsiden, fx hjertet. Tryk så på de grønne prikker for at se, hvad delene hedder. Med Skjul navne kan du teste dig selv.'],
    ['Slå op og se i 3D', 'Under Opslag finder du muskler, nerver og knogler. Mange kan drejes og zoomes i 3D, og alle billeder har kreditering.']
  ];
  const [t, d] = T[i], sidste = i === T.length - 1;
  dialog(`<h2>${t}</h2><p>${d}</p><p class="mut">${i + 1} af ${T.length}</p><div class="row"><button class="btn" data-x id="turX">${sidste ? 'Luk' : 'Spring over'}</button>${sidste ? '' : '<button class="btn acc" id="turN">Næste</button>'}</div>`);
  S.tur = 1; save();
  const n = $('#turN'); if (n) n.onclick = () => tur(i + 1);
}
function home() {
  const TOM = !KAPS.length;
  let [kap, li] = TOM ? ['', 0] : parseLesson(S.sidst) || [KAPS[0].id, 0];
  if (!TOM && !kapSyn(KAP[kap])) [kap, li] = [(KAPS.find(kapSyn) || KAPS[0]).id, 0];
  const L = TOM ? [] : LES(kap), les = L[li], last = `${kap}-${li + 1}`, n = TOM ? 0 : lessonDone(kap), pct = TOM ? 0 : Math.round(n / L.length * 100);
  const due = dueList('alt').length;
  const days = S.eksamen ? Math.ceil((new Date(S.eksamen + 'T12:00:00') - new Date(dayStr() + 'T12:00:00')) / 864e5) : null;
  const known = CARDS.filter(c => S.cards[c.id] && S.cards[c.id].box >= 3).length;
  const weak = Object.entries(S.stats).filter(([id, s]) => CARD[id] && s.w > 0).sort((a, b) => (b[1].w - b[1].r) - (a[1].w - a[1].r)).slice(0, 3);
  const h = new Date().getHours(), tid = h < 10 ? 'morgen' : h < 17 ? 'dag' : 'aften';
  const started = Object.keys(S.done).length > 0;
  app.innerHTML = `
  <div class="hero">
    <div><div class="kick">For sundhedsfaglige</div><h1>Hvad vil du lære i <i style="font-weight:500">${tid}</i>?</h1></div>
    <div class="stats">
      <div class="stat">${days !== null && days >= 0 ? `<b>${days}</b><span>dage til eksamen · <button id="setEx">ændr</button></span>` : `<b>–</b><span><button id="setEx">Sæt eksamensdato</button></span>`}</div>
      <div class="stat"><b class="acc">${known}</b><span>af ${CARDS.length} kort sidder</span></div>
    </div>
  </div>
  ${S.tur ? '' : '<button type="button" class="turk" id="turStart"><b>Ny her?</b><span>Tag en rundtur på 30 sekunder</span></button>'}
  ${(() => { const S8 = [['skeleton', 'Skelet', 'sv-skelet'], ['heart-organ', 'Hjerte', 'sv-hjerte-snit'], ['lungs', 'Lunger', 'sv-lunger'], ['neurology', 'Hjerne', 'sv-hjerne'], ['nerve', 'Nerver', 'sv-nerve'], ['stomach', 'Fordøjelse', 'sv-fordojelse'], ['kidneys', 'Nyrer', 'sv-nyre'], ['ear', 'Øre', 'sv-oere']].filter(x => OB.PLANCHER[x[2]]); return S8.length ? `<div class="osys" role="group" aria-label="Organsystemer">${S8.map(x => `<button type="button" class="os" data-pl="${x[2]}"><i style="--ic:url(ikoner/hi/${x[0]}.svg)"></i><span>${x[1]}</span></button>`).join('')}</div>` : ''; })()}
  ${(() => { const v = Object.keys(OB.PLANCHER).filter(i => OB.PLANCHER[i].sv); return v.length ? `<a class="bilstrip" href="#opslag"><div class="bsh"><span class="eyebrow">Anatomiske billeder</span><span class="t">${v.length} illustrationer til skelet, hjerte, nerver og organer</span></div><div class="bsg">${['sv-skelet', 'sv-hjerte-snit', 'sv-hjerne', 'sv-lunger'].filter(i => OB.PLANCHER[i]).map(i => `<img src="${src(i)}" alt="" loading="lazy">`).join('')}</div></a>` : ''; })()}
  <div id="exBox" hidden class="card" style="margin:-10px 0 24px;display:flex;gap:12px;flex-wrap:wrap;align-items:center"><label for="exD">Eksamensdato</label><input id="exD" type="date" value="${esc(S.eksamen)}" style="font:16px var(--sans);min-height:44px;padding:0 10px;border-radius:10px;border:1px solid var(--line);background:var(--s2);color:var(--ink)"><button class="btn acc" id="exOk">Gem</button></div>
  <div class="duo">
    ${TOM ? `<a class="cont" href="#noter"><span class="eyebrow">Kom i gang</span><span class="t">Læg dit eget stof ind</span><p>Upload dine noter, slides og PDF'er under Mit stof, og få kort og spørgsmål ud fra dem.</p><span style="display:flex;align-items:center;gap:14px;margin-top:8px;flex-wrap:wrap;position:relative"><span class="btn acc">Åbn Mit stof</span></span></a>` : `<a class="cont" href="#${last}">
      <img src="${src(les.plancher[0])}" alt="">
      <span class="eyebrow">${started ? 'Fortsæt hvor du slap' : 'Start her'}</span>
      <span class="t">${esc(KAP[kap].titel)} · ${les.nr}. ${esc(les.titel)}</span>
      <p>${esc(les.intro)}</p>
      <span style="display:flex;align-items:center;gap:14px;margin-top:8px;flex-wrap:wrap;position:relative"><span class="btn acc">${S.done[last] ? 'Gennemgå igen' : started ? 'Fortsæt lektionen' : 'Start lektionen'}</span><span class="note">Kapitlet er ${pct} % færdigt</span></span>
    </a>`}
    <div class="card rep">
      <span class="eyebrow">Dagens repetition</span>
      <span class="n">${due} <span style="font-size:20px;font-weight:500">kort</span></span>
      <span style="color:var(--ink2)">Det, du er ved at glemme, og nogle nye. Omkring ${Math.max(1, Math.round(due * 0.4))} minutter.</span>
      <a class="btn line" href="#oev" id="goRep" style="margin-top:auto">Start runden</a>
    </div>
  </div>
  ${!REN && semOn(2) ? `<a class="exban" href="#eksamen"><span><span class="eyebrow">Eksamen · 2. semester</span><b>Regioner, generelle spørgsmål, fysiologi og prøveeksamen</b><span class="mut">Modelbesvarelser, stikord og mundtlig træning på tid.</span></span><span class="btn line">Åbn eksamen →</span></a>` : ''}
  <a class="exban" href="#grupper"><span><span class="eyebrow">Studiegrupper</span><b>Læs sammen med dem, du læser med</b><span class="mut">Fælles kort, noter og filer, quiz-udfordringer og hinandens fremgang. Man deltager med en kode.</span></span><span class="btn line">Åbn grupperne →</span></a>
  <a class="exban" href="#overblik"><span><span class="eyebrow">Dit overblik</span><b>Se, hvad der sidder, og hvad du skal øve</b><span class="mut">Fremgang pr. kapitel, styrker og svagheder og dine næste skridt.</span></span><span class="btn line">Åbn overblikket →</span></a>
  <a class="exban" href="#tutor"><span><span class="eyebrow">Nyt · Øvelser</span><b>Spørg din tutor</b><span class="mut">Stil et spørgsmål og få svar fra lektionerne, eksamenssvarene og dine egne noter, med kilde. Den gætter ikke.</span></span><span class="btn acc">Prøv tutoren →</span></a>
  ${!REN && semOn(2) ? `<a class="exban" href="#synopsis"><span><span class="eyebrow">Eksamen · 2. semester · del 1</span><b>Synopsis-hjælper til holdtræning</b><span class="mut">Vælg målgruppe og træningsform, og få hjælp til synopsis og eksamination.</span></span><span class="btn line">Åbn hjælperen →</span></a>` : ''}
  ${!REN && (semOn(2) || semOn(3)) ? `<a class="exban" href="#eks/fys"><span><span class="eyebrow">Eksamen · 3. semester · humanfysiologi</span><b>Fysiologi-eksamen: de kendte spørgsmål</b><span class="mut">Kredsløb, åndedræt, muskler, træning og stofskifte med stikord, modelbesvarelser og quiz.</span></span><span class="btn line">Åbn</span></a>` : ''}
  <section aria-labelledby="kh" style="margin-bottom:34px"><h2 id="kh" style="margin-bottom:14px">Kapitler</h2>${profilKort()}${semBar()}<div class="kgrid">${OB.KAPITLER.filter(kapSyn).map(kapCard).join('')}</div></section>
  <section class="card" aria-labelledby="wh"><h2 id="wh" style="font-size:22px;margin-bottom:8px">Det driller dig lige nu</h2>${weak.length
    ? `<ul class="plain weak">${weak.map(([id, s]) => `<li><span>${CARD[id].q}</span><span>${s.w} forkert, ${s.r} rigtigt</span></li>`).join('')}</ul>`
    : `<p class="mut" style="margin:0">Her samler Origo det, du svarer forkert på, så du ved, hvad du skal øve. Tag en lektion eller en repetitionsrunde for at komme i gang.</p>`}</section>`;
  semWire(); profilWire();
  $('#setEx').onclick = () => { const b = $('#exBox'); b.hidden = !b.hidden; if (!b.hidden) $('#exD').focus(); };
  $('#turStart') && ($('#turStart').onclick = () => tur(0));
  app.querySelectorAll('.osys .os').forEach(b => b.onclick = () => openPlate(b.dataset.pl, [b.dataset.pl]));
  $('#exOk').onclick = () => { S.eksamen = $('#exD').value; save(); home(); };
  $('#goRep').onclick = () => { S.scope = 'alt'; pmode = 'kort'; save(); };
}

function chapters() {
  app.innerHTML = `<div class="kick">Lær</div><h1 style="margin-bottom:8px">Kapitler</h1><p class="lead" style="margin-bottom:26px">Hvert kapitel er en række korte lektioner med plancher, 3D eller diagrammer, tekst, klinik og en test til sidst. Start med kapitel I, hvis anatomiens sprog er nyt for dig.</p>
  ${semBar()}<div class="kgrid">${OB.KAPITLER.filter(kapSyn).map(kapCard).join('')}</div>`;
  semWire();
}

function chapter(kap) {
  const k = KAP[kap], L = LES(kap);
  app.innerHTML = `<div class="kick">Kapitel ${k.nr}</div><h1>${esc(k.titel)}</h1><p class="lead" style="margin-bottom:28px">${esc(k.intro)}</p>
  <div class="mgrid">${L.map((l, i) => `<a class="card" href="#${kap}-${i + 1}" style="text-decoration:none;color:var(--ink);display:flex;flex-direction:column;gap:8px;padding:0;overflow:hidden">
    <span style="display:grid;place-items:center;height:170px;background:var(--paper)"><img src="${src(l.plancher[0])}" alt="" style="max-height:150px;max-width:90%;object-fit:contain"></span>
    <span style="padding:4px 18px 18px;display:flex;flex-direction:column;gap:6px"><span class="kick">Lektion ${l.nr} · ca. ${l.min} min${S.done[`${kap}-${i + 1}`] ? ' · <b style="color:var(--acc-ink)">✓ gennemført</b>' : ''}</span><b style="font:600 22px var(--serif)">${esc(l.titel)}</b><span class="mut small">${esc(l.intro)}</span></span></a>`).join('')}</div>`;
}

// ---------- dialog, feedback og velkomst ----------
function dialog(html, cls = '') {
  const old = $('#acc'); if (old) old.remove();
  const d = document.createElement('div'); d.id = 'acc'; d.className = 'accw'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
  d.innerHTML = `<div class="accb ${cls}">${html}</div>`;
  const prev = document.activeElement;
  const close = () => { d.remove(); document.removeEventListener('keydown', k); prev?.focus?.(); };
  const k = e => { if (e.key === 'Escape') close(); };
  d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-x]')) close(); });
  document.addEventListener('keydown', k); document.body.append(d);
  (d.querySelector('[autofocus]') || d.querySelector('button, textarea, input'))?.focus();
  return { d, close };
}
const enhed = () => {
  const u = navigator.userAgent, os = /iPhone/.test(u) ? 'iPhone' : /iPad|Macintosh.*Mobile/.test(u) ? 'iPad' : /Android/.test(u) ? 'Android' : /Mac/.test(u) ? 'Mac' : /Windows/.test(u) ? 'Windows' : /Linux/.test(u) ? 'Linux' : 'Andet';
  const br = /Edg\//.test(u) ? 'Edge' : /Firefox\//.test(u) ? 'Firefox' : /Chrome\//.test(u) ? 'Chrome' : /Safari\//.test(u) ? 'Safari' : 'Andet';
  const app = matchMedia('(display-mode: standalone)').matches || navigator.standalone ? ', installeret' : '';
  return `${os}, ${br}${app}, ${innerWidth}×${innerHeight}`;
};
function feedback() {
  const side = location.hash.slice(1) || 'hjem';
  const { d, close } = dialog(`<form class="fbf" novalidate><div class="eyebrow">Beta</div><h2>Hvad skal Origo vide?</h2>
    <p class="mut">Fejl, idéer og ros hjælper alle sammen. Siden, du står på, sendes med, så det er let at finde.</p>
    <fieldset class="fbt"><legend>Hvad drejer det sig om?</legend>
      ${['Fejl', 'Idé', 'Ros', 'Andet'].map((t, i) => `<label><input type="radio" name="type" value="${t}"${i ? '' : ' checked'}><span>${t}</span></label>`).join('')}</fieldset>
    <label>Din besked<textarea name="tekst" maxlength="2000" autofocus placeholder="Fx: 3D-modellen hakker på min telefon, når jeg skræller lag."></textarea></label>
    <label>E-mail <span class="mut" style="font-weight:400">(valgfri, hvis jeg må svare dig)</span><input type="email" name="email" maxlength="160" autocomplete="email" value="${esc(CLOUD.user?.email || '')}"></label>
    <div class="accr"><button class="btn acc" type="submit">Send</button><button class="btn" type="button" data-x>Annullér</button></div>
    <p class="accm" role="status"></p></form>`);
  const f = d.querySelector('form'), m = d.querySelector('.accm'), vis = (t, c) => { m.textContent = t; m.className = 'accm ' + (c || ''); };
  f.oninput = () => { if (m.classList.contains('fejl')) vis(''); };
  f.onsubmit = async e => {
    e.preventDefault();
    const x = new FormData(f), tekst = String(x.get('tekst')).trim(), email = String(x.get('email')).trim() || null;
    if (!tekst) return vis('Skriv lidt om, hvad du har oplevet.', 'fejl');
    if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return vis('Tjek din e-mail, eller lad feltet stå tomt.', 'fejl');
    const cfg = window.OVB_CONFIG || {}, b = f.querySelector('[type=submit]'); b.disabled = true; vis('Sender …');
    try {
      const r = await fetch(cfg.supabaseUrl + '/rest/v1/beta_besked', { method: 'POST',
        headers: { apikey: cfg.supabaseKey, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify({ type: x.get('type'), tekst, side, enhed: enhed(), email }) });
      if (!r.ok) throw new Error(r.status);
      vis('Tak! Din besked er sendt.', 'ok'); f.querySelector('textarea').value = ''; setTimeout(close, 1600);
    } catch (err) { vis('Beskeden kunne ikke sendes lige nu. Prøv igen om lidt.', 'fejl'); b.disabled = false; }
  };
}
function velkomst(tving) {
  let set = false; try { set = localStorage.getItem('origo-velkommen') === '1'; } catch (e) { }
  if (set && !tving) return;
  const { d, close } = dialog(`<div class="eyebrow">Velkommen til betaen</div><h2>Origo er dit øvebord til anatomi og fysiologi</h2>
    <ul>
      <li><i>1</i><div><b>Lær</b><span>Lektioner med plancher, figurer og 3D. I 3D kan du skrælle musklerne af lag for lag.</span></div></li>
      <li><i>2</i><div><b>Øvelser</b><span>Dagens repetition giver dig de kort, du er ved at glemme. Find i 3D træner, hvor musklerne sidder.</span></div></li>
      <li><i>3</i><div><b>Egne kort</b><span>Skriv dine egne kort til alle fag under Øvelser.</span></div></li>
      <li><i>4</i><div><b>Giv feedback</b><span>Knappen øverst. Brug den, når noget driller eller mangler.</span></div></li>
    </ul>
    <p class="mut">Alt virker uden profil. Med en profil følger din fremgang med på alle dine enheder.</p>
    <div class="accr"><button class="btn acc" data-x autofocus>Kom i gang</button>${CFG.supabaseUrl && !CLOUD.user ? '<button class="btn" data-op>Opret profil</button>' : ''}</div>`, 'velk');
  try { localStorage.setItem('origo-velkommen', '1'); } catch (e) { }
  d.querySelector('[data-op]')?.addEventListener('click', () => { close(); konto('op'); });
}

// ---------- skræl lag i 3D ----------
function skraelInfo(v, peel, out, back, skjulNavne) {
  if (peel) {
    const navne = v.skrael();
    out.innerHTML = navne.length ? (skjulNavne ? `<span class="mut">Lag ${v.antalLag()} er skrællet af (${navne.length} ${navne.length === 1 ? 'muskel' : 'muskler'}). Drej modellen for at skrælle fra en anden side.</span>` : `<span class="mut">Lag ${v.antalLag()} fjernet:</span> ${navne.map(n => `<span class="la">${esc(n)}</span>`).join(', ')}. <span class="mut">Drej modellen for at skrælle fra en anden side.</span>`)
      : '<span class="mut">Der er ikke flere muskler at skrælle fra denne vinkel. Drej modellen, eller læg et lag tilbage.</span>';
  } else {
    const n = v.laegTilbage();
    out.innerHTML = `<span class="mut">${n ? `Lag ${n + 1} er lagt tilbage. ${n} lag er stadig skrællet af.` : 'Alle lag er lagt tilbage.'}</span>`;
  }
  back.disabled = !v.antalLag();
}

// ---------- lektion ----------
const MND = ['jan.', 'feb.', 'mar.', 'apr.', 'maj', 'jun.', 'jul.', 'aug.', 'sep.', 'okt.', 'nov.', 'dec.'];
function tjekLinje(id) {
  const t = (OB.TJEK || {})[id], m = t && /^(\d{4})-(\d{2})-(\d{2})$/.exec(t.dato || '');
  if (!t || !t.af || !m) return '<p class="tjek" title="Lektionen er skrevet til Origo og er ikke gennemlæst af en fagperson endnu.">Ikke fagligt tjekket endnu</p>';
  return `<p class="tjek ok"><span>✓ Fagligt gennemlæst af <b>${esc(t.af)}</b>${t.titel ? `, ${esc(t.titel)}` : ''} · ${+m[3]}. ${MND[+m[2] - 1]} ${m[1]}</span></p>`;
}
function lesson(kap, i) {
  const K = KAP[kap], L = LES(kap), l = L[i], id = `${kap}-${i + 1}`; S.sidst = id; save();
  const t3 = l.tredje;
  app.innerHTML = `<div class="lesson">
  <aside class="lside" aria-label="Lektioner i ${esc(K.titel)}">
    <a href="#${kap}" class="eyebrow" style="text-decoration:none">Kapitel ${K.nr} · ${esc(K.titel)}</a>
    <div class="bar"><i style="width:${Math.round(lessonDone(kap) / L.length * 100)}%"></i></div>
    <ol>${L.map((x, j) => `<li><a href="#${kap}-${j + 1}"${j === i ? ' aria-current="page"' : ''}><span class="nr">${x.nr}</span>${esc(x.titel)}${S.done[`${kap}-${j + 1}`] ? '<span class="ok">✓</span>' : ''}</a></li>`).join('')}</ol>
  </aside>
  <article class="lart">
    <div><div class="kick">Lektion ${l.nr} · ca. ${l.min} minutter · +40 XP</div><h1 style="margin-top:6px">${esc(l.titel)}</h1><p class="lead">${esc(l.intro)}</p>${tjekLinje(id)}</div>
    <figure class="fig" style="margin:0">
      <div class="ftabs" role="tablist">${l.anim ? '<button role="tab" aria-selected="true" data-t="an">Animation</button>' : ''}<button role="tab" aria-selected="${!l.anim}" data-t="pl">Plancher</button>${t3 ? '<button role="tab" aria-selected="false" data-t="3d">3D-model</button>' : ''}<span class="sp note" id="fHint">Tryk på planchen for at zoome</span></div>
      <div id="fBody"></div>
    </figure>
    ${l.afsnit.map(a => `<section class="sect"><h2>${esc(a.h)}</h2>${a.p}</section>`).join('')}
    ${l.strukturer.length ? `<section><h2 style="margin-bottom:14px">Musklerne</h2><div class="mgrid">${l.strukturer.map(k => mcard(k, true)).join('')}</div></section>` : ''}
    ${l.nerver ? `<section><h2 style="margin-bottom:14px">Nerverne</h2><div class="mgrid">${l.nerver.map(ncard).join('')}</div></section>` : ''}
    <section class="klin"><h2>I klinikken</h2>${l.klinik}</section>
    ${noteBox(id)}
    <section class="card brug" id="brug"></section>
    <section class="card quiz" id="quiz" aria-live="polite"></section>
    <nav style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap">${i > 0 ? `<a class="btn ghost" href="#${kap}-${i}">← ${esc(L[i - 1].titel)}</a>` : '<span></span>'}${i < L.length - 1 ? `<a class="btn ghost" href="#${kap}-${i + 2}">${esc(L[i + 1].titel)} →</a>` : ''}</nav>
  </article></div>`;
  eksLoad().then(() => { const el = $('#brug'); if (!el) return; const E = eksForLekt(kap, i + 1); el.innerHTML = `<h2>Brug det her</h2><div class="echips"><a class="chip" href="#tutor/${kap}/${encodeURIComponent(l.titel)}">Spørg tutoren om lektionen</a><a class="chip" href="#oev">Øv kortene</a>${E.map(e => `<a class="chip" href="#eks/${esc(e.id)}">Eksamen: ${esc(e.titel)}</a>`).join('')}<a class="chip" href="#overblik">Se din fremgang</a></div>`; });
  const fig = { tab: l.anim ? 'an' : 'pl', p: 0, v: null };
  const body = $('#fBody');
  function plates() {
    const pid = l.plancher[fig.p], p = OB.PLANCHER[pid]; if (!p) { body.innerHTML = '<p class="mut">Der er ingen figurer til denne lektion endnu.</p>'; return; }
    body.innerHTML = `<div class="plate"><button class="pimg" id="pBig" aria-label="Åbn ${esc(p.t)} i fuld størrelse"><img src="${src(pid)}" alt="${esc(p.t)}"></button>
      <div class="pcap"><b>${p.sv ? 'Illustration' : p.os ? 'OpenStax' : p.src ? 'Diagram' : 'Fig. ' + esc(pid.slice(1).replace(/[a-z]+$/, ''))}</b> · ${esc(p.t)}. ${esc(p.d)}${p.os ? ' <span class="mut">CC BY-NC-SA 4.0</span>' : ''}</div>
      <div class="thumbs">${l.plancher.map((x, j) => `<button aria-pressed="${j === fig.p}" data-p="${j}" aria-label="${esc(OB.PLANCHER[x].t)}"><img src="${src(x)}" alt=""></button>`).join('')}</div></div>`;
    $('#pBig').onclick = () => openPlate(pid, l.plancher);
    if (l.plancher.length > 1) { $('#pBig').insertAdjacentHTML('afterend', `<button class="pnav pv" aria-label="Forrige planche"${fig.p ? '' : ' disabled'}>‹</button><button class="pnav nx" aria-label="Næste planche"${fig.p < l.plancher.length - 1 ? '' : ' disabled'}>›</button>`); body.querySelector('.pv').onclick = () => step(-1); body.querySelector('.nx').onclick = () => step(1); swipe($('#pBig'), step); }
    body.querySelector('.thumbs').onclick = e => { const b = e.target.closest('[data-p]'); if (b) { fig.p = +b.dataset.p; plates(); } };
    $('#fHint').textContent = l.plancher.length > 1 ? `Planche ${fig.p + 1} af ${l.plancher.length} · swipe eller brug piletasterne` : 'Tryk på planchen for at zoome';
  }
  function step(d) { const j = fig.p + d; if (fig.tab !== 'pl' || j < 0 || j >= l.plancher.length) return; fig.p = j; plates(); }
  // Pile til siden blader i lektionens plancher, når man ikke skriver i et felt.
  const pil = e => { if (!body.isConnected) return document.removeEventListener('keydown', pil); if (!lb.hidden || $('#acc') || e.target.closest?.('input, textarea, select') || e.metaKey || e.ctrlKey || e.altKey) return; if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); };
  document.addEventListener('keydown', pil);
  async function three(sel) {
    body.innerHTML = `<div class="v3" id="v3"></div><div class="v3bar">
      <button class="pill" data-v="front">Forfra</button><button class="pill" data-v="back">Bagfra</button><button class="pill" data-v="right">Fra siden</button><button class="pill" data-v="top">Oppefra</button>
      ${(t3.skjul || []).map(k => `<button class="pill" data-h="${k}" aria-pressed="false">Vis ${esc(nameOf(k).replace(/^Mm?\. /, ''))}</button>`).join('')}
      <button class="pill skr" id="vPeel">Skræl et lag</button><button class="pill" id="vBack" disabled>Læg lag tilbage</button>
      <button class="pill" id="vOnly" aria-pressed="false">Kun valgt + knogler</button><button class="pill" id="vReset">Nulstil</button></div>
      <div class="v3sel" id="v3sel"><span class="mut">Træk for at dreje. Tryk på en muskel for at se, hvad den hedder. Lysegrøn = valgt, rød = lektionens fokus.</span></div>`;
    $('#fHint').textContent = K.side || 'Højre side';
    fig.v = await mount($('#v3'), { both: t3.both || K.both, vis: t3.vis, fokus: t3.fokus, skjul: t3.skjul, frameKeys: t3.frame, view: t3.view, name: nameOf, onPick: k => pickInfo(k) });
    if (!fig.v) return;
    const LG = { n: 'Nerver', kar: 'Kar', led: 'Ledbånd og kapsler' }, ly = fig.v.layers();
    if (ly.length) body.querySelector('#vReset').insertAdjacentHTML('beforebegin', ly.map(l => `<button class="pill lag" data-l="${l}" aria-pressed="false"><i class="dot ${l}"></i>${LG[l]}</button>`).join(''));
    body.querySelector('.v3bar').onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.v) fig.v.view(b.dataset.v);
      if (b.dataset.h) b.setAttribute('aria-pressed', fig.v.toggleHidden(b.dataset.h));
      if (b.dataset.l) b.setAttribute('aria-pressed', fig.v.layer(b.dataset.l, b.getAttribute('aria-pressed') !== 'true'));
      if (b.id === 'vOnly') { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); fig.v.only(on); }
      if (b.id === 'vReset') { fig.v.reset(); pickInfo(null); $('#vBack').disabled = true; }
      if (b.id === 'vPeel' || b.id === 'vBack') skraelInfo(fig.v, b.id === 'vPeel', $('#v3sel'), $('#vBack'));
    };
    if (sel) { fig.v.select(sel, true); pickInfo(sel, true); }
  }
  function pickInfo(k, quiet) {
    if (!quiet && fig.v) fig.v.select(k);
    const m = OB.MUSKLER[k], b = OB.KNOGLER[k];
    $('#v3sel').innerHTML = !k ? '<span class="mut">Intet valgt. Tryk på en struktur i modellen.</span>'
      : k.includes(':') ? `<b class="la" style="font-size:18px">${esc(nameOf(k))}</b> · <span class="mut">${KIND[k[0]] || ''}</span>`
      : m ? `<b class="la" style="font-size:18px">${esc(m.n)}</b> · ${esc(m.inn)} <span class="rod">${esc(m.rod)}</span><br><span class="mut">${esc(m.f)}</span>`
      : `<b class="la" style="font-size:18px">${esc(nameOf(k))}</b>${b ? ` · ${esc(b.da)}<br><span class="mut">Find: ${esc(b.punkter.join(', '))}.</span>` : ''}`;
  }
  function tab(t, sel) {
    fig.tab = t; $$('.ftabs [data-t]').forEach(b => b.setAttribute('aria-selected', b.dataset.t === t));
    t === 'pl' ? plates() : t === 'an' ? anim() : three(sel);
  }
  async function anim() {
    body.innerHTML = '';
    $('#fHint').textContent = 'Træk i grafen for at spole';
    const m = await import(`./anim/${l.anim}.js`);
    if (fig.tab === 'an' && body.isConnected) m.mount(body);
  }
  $('.ftabs').onclick = e => { const b = e.target.closest('[data-t]'); if (b && b.dataset.t !== fig.tab) tab(b.dataset.t); };
  app.querySelectorAll('[data-show3d]').forEach(b => b.onclick = () => { $('.fig').scrollIntoView({ behavior: 'smooth', block: 'start' }); if (fig.tab === '3d' && fig.v) { fig.v.select(b.dataset.show3d, true); pickInfo(b.dataset.show3d, true); } else tab('3d', b.dataset.show3d); });
  l.anim ? anim() : plates();
  noteWire(id, l.titel);
  quiz(kap, i);
}

function mcard(k, btn) {
  const m = OB.MUSKLER[k];
  return `<div class="card mcard"><div class="eyebrow">${esc(m.g)}</div><h3>${esc(m.n)}</h3>
  <dl class="facts"><dt>Udspring</dt><dd>${esc(m.o)}</dd><dt>Hæfte</dt><dd>${esc(m.i)}</dd><dt>Innervation</dt><dd>${esc(m.inn)} <span class="rod">${esc(m.rod)}</span></dd><dt>Funktion</dt><dd>${esc(m.f)}</dd></dl>
  ${btn && OB.MUSKLER[k].r3 !== false ? `<button class="btn ghost" data-show3d="${k}" style="align-self:flex-start;min-height:40px">Vis i 3D</button>` : ''}</div>`;
}
function ncard(k) {
  const n = OB.NERVER[k];
  return `<div class="card mcard"><div class="eyebrow">${esc(n.fra)}</div><h3>${esc(n.n)}</h3>
  <dl class="facts"><dt>Rødder</dt><dd><span class="rod">${esc(n.rod)}</span></dd><dt>Forsyner</dt><dd>${esc(n.til)}</dd>${n.note ? `<dt>Husk</dt><dd>${esc(n.note)}</dd>` : ''}</dl></div>`;
}

function quiz(kap, i) {
  const L = LES(kap), l = L[i], id = `${kap}-${i + 1}`;
  const box = $('#quiz'); const st = { i: 0, ok: 0, picked: null };
  const order = l.quiz.map(q => { const o = shuf(q.a.map((a, j) => ({ a, r: j === q.r }))); return { ...q, o }; });
  function draw() {
    if (st.i >= order.length) {
      const best = Math.max(st.ok, S.quiz[id]?.best || 0); S.quiz[id] = { best, of: order.length };
      const first = !S.done[id]; S.done[id] = true; touch(first ? 40 : 0);
      const nxk = KAPS[KAPS.findIndex(k => k.id === kap) + 1];
      const next = i + 1 < L.length ? `<a class="btn acc" href="#${kap}-${i + 2}">Næste lektion: ${esc(L[i + 1].titel)}</a>`
        : `<a class="btn acc" href="#oev" id="qOev">Øv hele kapitlet</a>${nxk ? `<a class="btn ghost" href="#${nxk.id}-1">Næste kapitel: ${esc(nxk.titel)}</a>` : ''}`;
      box.innerHTML = `<div class="qhead"><h2>Lektionen er gennemført</h2><span class="chip acc">${st.ok} af ${order.length} rigtige${first ? ' · +40 XP' : ''}</span></div>
        <p style="margin:0;color:var(--ink2)">${st.ok === order.length ? 'Alt rigtigt. Kortene fra lektionen kommer med i din repetition.' : 'Det, du svarede forkert på, kommer igen i repetitionen.'}</p>
        <div class="done">${next}<button class="btn ghost" id="qAgain">Tag testen igen</button></div>`;
      $('#qAgain').onclick = () => { st.i = 0; st.ok = 0; st.picked = null; draw(); };
      $('#qOev') && ($('#qOev').onclick = () => { S.scope = kap; S.scope3d = kap; pmode = 'kort'; save(); });
      return;
    }
    const q = order[st.i], done = st.picked !== null;
    box.innerHTML = `<div class="qhead"><h2>Tjek dig selv <span style="font:600 14px var(--sans);color:var(--acc-ink)">+10 XP pr. rigtigt svar</span></h2><span class="mut small">${st.i + 1} af ${order.length}</span></div>
      <p class="qq">${esc(q.q)}</p>
      <div class="opts" role="group">${q.o.map((o, j) => `<button class="opt${done ? (o.r ? ' right' : j === st.picked ? ' wrongo' : '') : ''}" data-j="${j}"${done ? ' aria-disabled="true"' : ''}>${String.fromCharCode(97 + j)}) ${esc(o.a)}${done && o.r ? ' ✓' : ''}</button>`).join('')}</div>
      ${done ? `<div class="expl${q.o[st.picked].r ? '' : ' bad'}"><b>${q.o[st.picked].r ? 'Rigtigt.' : 'Ikke helt.'}</b> ${esc(q.x)}</div><div><button class="btn acc" id="qNext">${st.i + 1 < order.length ? 'Næste spørgsmål' : 'Se resultat'}</button></div>` : ''}`;
    box.querySelector('.opts').onclick = e => {
      const b = e.target.closest('[data-j]'); if (!b || st.picked !== null) return;
      st.picked = +b.dataset.j; const ok = q.o[st.picked].r; if (ok) st.ok++; touch(ok ? 10 : 0);
      const fid = `q:${id}:${st.i}`, orig = l.quiz[st.i];
      if (!ok && orig) noteFejl(fid, { k: kap, q: orig.q, a: orig.a[orig.r], d: orig.a.filter((_, j) => j !== orig.r), x: orig.x });
      else if (ok && S.fejl[fid]) { grade(fid, true); save(); }
      draw(); $('#qNext')?.focus();
    };
    $('#qNext') && ($('#qNext').onclick = () => { st.i++; st.picked = null; draw(); });
  }
  draw();
}

// ---------- øv ----------
let pmode = 'kort';
function practice() {
  const scopes = pmode === 'kort' ? [['alt', 'Alle kapitler'], ...(S.mine.length ? [['egne', 'Egne kort']] : []), ...KAPS.filter(kapSyn).map(k => [k.id, k.titel])] : pmode === '3d' || pmode === 'anat' ? [...(pmode === 'anat' ? [['alle', 'Alle kapitler']] : []), ...KAPS.filter(k => k.r3d && kapSyn(k)).map(k => [k.id, k.titel])] : [];
  if ((pmode === '3d' || pmode === 'anat') && scopes.length && !scopes.some(([id]) => id === S.scope3d)) S.scope3d = scopes[0][0];
  const cur = pmode === 'kort' ? S.scope : S.scope3d;
  app.innerHTML = `<div class="prac"><div class="kick">Øvelser</div><h1>Øv dig</h1>
    <p class="lead">Repetitionen husker, hvad du kan, og spørger oftere om det, du glemmer. 3D-runden tester, om du kan genkende musklerne på modellen.</p>
    <div class="modes" role="group" aria-label="Vælg øvelse"><button class="mode" data-m="kort" aria-pressed="${pmode === 'kort'}">Dagens repetition</button><button class="mode" data-m="3d" aria-pressed="${pmode === '3d'}">Find i 3D</button><button class="mode" data-m="anat" aria-pressed="${pmode === 'anat'}">Anatomi-quiz</button><button class="mode" data-m="egne" aria-pressed="${pmode === 'egne'}">Egne kort</button></div>
    <div class="v3bar" role="group" aria-label="Vælg kapitel" style="padding:0;border:0;margin:-8px 0 20px"${scopes.length ? '' : ' hidden'}>${scopes.map(([id, t]) => `<button class="pill" data-s="${id}" aria-pressed="${id === cur}">${esc(t)}</button>`).join('')}</div>
    <div id="pBody"></div></div>`;
  $('.modes').onclick = e => { const b = e.target.closest('[data-m]'); if (b) { pmode = b.dataset.m; practice(); } };
  app.querySelector('[aria-label="Vælg kapitel"]').onclick = e => { const b = e.target.closest('[data-s]'); if (!b) return; if (pmode === 'kort') S.scope = b.dataset.s; else S.scope3d = b.dataset.s; save(); practice(); };
  pmode === 'kort' ? cardRound() : pmode === 'egne' ? mine() : pmode === 'anat' ? anatQuiz(S.scope3d) : find3d(S.scope3d);
}
function cardRound() {
  const body = $('#pBody'), list = dueList(); const st = { i: 0, ok: 0, picked: null, opts: null };
  if (!list.length) { body.innerHTML = `<div class="card"><h2 style="font-size:22px">Ingen kort i dag</h2><p class="mut">Du er helt ajour her. Kom tilbage i morgen, vælg et andet kapitel, eller prøv Find i 3D.</p></div>`; return; }
  function draw() {
    if (st.i < list.length && list[st.i].self) return drawSelf(list[st.i]);
    if (st.i >= list.length) {
      body.innerHTML = `<div class="card quiz"><h2>Runden er færdig</h2><p style="margin:0;color:var(--ink2)">${st.ok} af ${list.length} rigtige. Kortene, du svarede forkert på, kommer igen snart.</p><div class="done"><a class="btn acc" href="#hjem">Til forsiden</a><button class="btn ghost" id="again">Ny runde</button></div></div>`;
      $('#again').onclick = cardRound; return;
    }
    const c = list[st.i]; st.opts ||= opts4(c.a, c.d); const done = st.picked !== null;
    body.innerHTML = `<div class="card quiz"><div class="qhead"><span class="eyebrow">${S.cards[c.id] ? 'Repetition' : 'Nyt kort'}${c.mine ? ' · eget kort' + (c.emne ? ' · ' + esc(c.emne) : '') : ''}</span><span class="mut small">${st.i + 1} af ${list.length} · ${st.ok} rigtige</span></div>
      <div class="bar"><i style="width:${st.i / list.length * 100}%"></i></div>
      <p class="qq" style="font-size:22px;font-family:var(--serif)">${c.q}</p>
      <div class="opts">${st.opts.map((o, j) => `<button class="opt${done ? (o === c.a ? ' right' : j === st.picked ? ' wrongo' : '') : ''}" data-j="${j}"${done ? ' aria-disabled="true"' : ''}>${esc(o)}</button>`).join('')}</div>
      ${done ? `<div class="expl${st.opts[st.picked] === c.a ? '' : ' bad'}"><b>${st.opts[st.picked] === c.a ? 'Rigtigt.' : 'Ikke helt.'}</b> ${esc(c.x)}</div>${kortBil(c)}<div><button class="btn acc" id="nx">Næste</button></div>` : ''}</div>`;
    body.querySelector('.kortbil')?.addEventListener('click', e => openPlate(e.currentTarget.dataset.pl, [e.currentTarget.dataset.pl]));
    body.querySelector('.opts').onclick = e => {
      const b = e.target.closest('[data-j]'); if (!b || st.picked !== null) return;
      st.picked = +b.dataset.j; const ok = st.opts[st.picked] === c.a; if (ok) st.ok++; grade(c.id, ok); touch(ok ? 10 : 0); draw(); $('#nx')?.focus();
    };
    $('#nx') && ($('#nx').onclick = () => { st.i++; st.picked = null; st.opts = null; draw(); });
  }
  // Egne kort er vendekort: vis spørgsmålet, vend det, og bedøm selv, om du kunne svaret.
  function drawSelf(c) {
    body.innerHTML = `<div class="card quiz"><div class="qhead"><span class="eyebrow">${S.cards[c.id] ? 'Repetition' : 'Nyt kort'} · eget kort${c.emne ? ' · ' + esc(c.emne) : ''}</span><span class="mut small">${st.i + 1} af ${list.length} · ${st.ok} rigtige</span></div>
      <div class="bar"><i style="width:${st.i / list.length * 100}%"></i></div>
      <p class="qq" style="font-size:22px;font-family:var(--serif)">${c.q}</p>
      ${st.shown ? `<div class="expl flipa"><b>Svar:</b> ${esc(c.a)}${c.x ? `<br><span class="mut">${esc(c.x)}</span>` : ''}</div>${c.m3 && has3d(c.m3) ? '<div class="fig"><div class="v3" id="kv3" style="height:min(50vh,380px)"></div></div>' : ''}${kortBil(c)}
      <div class="selfg"><button class="btn acc" data-g="1">Det kunne jeg</button><button class="btn ghost" data-g="0">Det kunne jeg ikke</button></div>`
      : `<div><button class="btn acc" id="vis">Vis svar</button></div>`}</div>`;
    $('#vis') && ($('#vis').onclick = () => { st.shown = true; drawSelf(c); body.querySelector('[data-g="1"]').focus(); });
    if (st.shown && $('#kv3')) vis3d($('#kv3'), c.m3);
    body.querySelector('.kortbil')?.addEventListener('click', e => openPlate(e.currentTarget.dataset.pl, [e.currentTarget.dataset.pl]));
    body.querySelectorAll('[data-g]').forEach(b => b.onclick = () => {
      const ok = b.dataset.g === '1'; if (ok) st.ok++; grade(c.id, ok); touch(ok ? 10 : 0); st.i++; st.shown = false; draw(); body.querySelector('button')?.focus();
    });
  }
  draw();
}

// ---------- egne kort ----------
const MAX_MINE = 2000;
let mEdit = null, mEmne = '';
const newId = () => 'e:' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
function mine() {
  const body = $('#pBody'), L = S.mine, cur = mEdit && L.find(m => m.id === mEdit);
  const emner = [...new Set(L.map(m => m.e).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'da'));
  const grupper = [...emner, ''].map(e => [e, L.filter(m => (m.e || '') === e)]).filter(([, l]) => l.length);
  body.innerHTML = `<div class="mine">
    <div class="mcol">
      <form class="card mform" id="mF"><h2>${cur ? 'Ret kortet' : 'Nyt kort'}</h2>
        <label><span>Emne <span class="mut">(valgfrit)</span></span><input name="e" list="mEmner" maxlength="60" placeholder="fx Farmakologi" value="${esc(cur ? cur.e || '' : mEmne)}"></label>
        <datalist id="mEmner">${emner.map(e => `<option value="${esc(e)}">`).join('')}</datalist>
        <label>Spørgsmål <textarea name="q" maxlength="500" rows="2">${esc(cur ? cur.q : '')}</textarea></label>
        <label>Svar <textarea name="a" maxlength="500" rows="2">${esc(cur ? cur.a : '')}</textarea></label>
        <label><span>Forklaring <span class="mut">(valgfri, vises efter svaret)</span></span><textarea name="x" maxlength="500" rows="2">${esc(cur ? cur.x || '' : '')}</textarea></label>
        <div class="mrow"><button class="btn acc">${cur ? 'Gem ændringer' : 'Gem kort'}</button>${cur ? '<button class="btn ghost" type="button" id="mCancel">Fortryd</button>' : ''}<span class="mmsg" id="mMsg" role="status"></span></div>
      </form>
      <details class="card mbulk"><summary>Indsæt mange kort på én gang</summary>
        <p class="mut small">Ét kort pr. linje: spørgsmål, semikolon, svar. Fx <i>Normal hvilepuls?; 60–100 slag/min</i>. Lister kopieret fra Excel eller Quizlet (med tabulator) virker også. Kortene får emnet fra feltet ovenfor.</p>
        <textarea id="mBulk" rows="6" aria-label="Kort, ét pr. linje"></textarea>
        <div class="mrow"><button class="btn" type="button" id="mBulkGo">Tilføj kortene</button><span class="mmsg" id="mBulkMsg" role="status"></span></div>
      </details>
    </div>
    <div class="mlist">
      <div class="mhead"><h2>Dine kort <span class="mut">${L.length}</span></h2>${L.length ? '<button class="btn acc" type="button" id="mOev">Øv dine kort</button>' : ''}</div>
      ${L.length ? grupper.map(([e, l]) => `<section class="mgrp"><h3>${e ? esc(e) : 'Uden emne'} <span class="mut">${l.length}</span></h3>
        <ul>${l.map(m => `<li><div><b>${m.t === 'quiz' ? '<span class="ktag">Quiz</span> ' : m.t === '3d' ? '<span class="ktag">Find i 3D</span> ' : ''}${esc(m.q)}</b><span class="mut">${esc(m.a)}</span></div><span class="mact"><button class="pill" data-ed="${m.id}">Ret</button><button class="pill" data-del="${m.id}">Slet</button></span></li>`).join('')}</ul></section>`).join('')
      : '<p class="mut">Du har ingen egne kort endnu. Skriv dit første kort, eller indsæt en hel liste på én gang. Dine kort kommer med i Dagens repetition, og Origo spørger oftere om dem, du glemmer.</p>'}
    </div></div>`;
  const F = $('#mF'), msg = (id, t) => { $(id).textContent = t; };
  F.onsubmit = e => {
    e.preventDefault();
    const d = new FormData(F), q = String(d.get('q')).trim(), a = String(d.get('a')).trim(), x = String(d.get('x')).trim(), em = String(d.get('e')).trim();
    if (!q || !a) return msg('#mMsg', 'Skriv både et spørgsmål og et svar.');
    mEmne = em;
    if (cur) { Object.assign(cur, { q, a, x, e: em }); mEdit = null; save(); mine(); msg('#mMsg', 'Kortet er rettet.'); return; }
    if (L.length >= MAX_MINE) return msg('#mMsg', `Du kan højst have ${MAX_MINE} egne kort.`);
    L.push({ id: newId(), q, a, x, e: em }); save(); mine(); msg('#mMsg', 'Gemt. Skriv det næste.'); $('#mF textarea[name=q]').focus();
  };
  $('#mCancel') && ($('#mCancel').onclick = () => { mEdit = null; mine(); });
  $('#mBulkGo').onclick = () => {
    const em = String(new FormData(F).get('e')).trim(); let n = 0, skip = 0;
    for (const line of $('#mBulk').value.split(/\r?\n/)) {
      if (!line.trim()) continue;
      const i = line.includes('\t') ? line.indexOf('\t') : line.indexOf(';');
      const q = i > 0 ? line.slice(0, i).trim() : '', a = i > 0 ? line.slice(i + 1).trim() : '';
      if (!q || !a || L.length >= MAX_MINE) { skip++; continue; }
      L.push({ id: newId(), q: q.slice(0, 500), a: a.slice(0, 500), x: '', e: em }); n++;
    }
    if (!n) return msg('#mBulkMsg', 'Ingen kort fundet. Husk semikolon mellem spørgsmål og svar.');
    mEmne = em; save(); mine(); msg('#mMsg', `${n} kort tilføjet${skip ? `, ${skip} ${skip === 1 ? 'linje' : 'linjer'} sprunget over` : ''}.`);
  };
  $('#mOev') && ($('#mOev').onclick = () => { S.scope = 'egne'; pmode = 'kort'; save(); practice(); });
  body.querySelector('.mlist').onclick = e => {
    const ed = e.target.closest('[data-ed]'), del = e.target.closest('[data-del]');
    if (ed) { mEdit = ed.dataset.ed; mine(); $('#mF textarea[name=q]').focus(); }
    if (del && confirm('Slet kortet?')) {
      const id = del.dataset.del; S.mine = S.mine.filter(m => m.id !== id); delete S.cards[id]; delete S.stats[id];
      if (!S.mine.length && S.scope === 'egne') S.scope = 'alt';
      save(); mine();
    }
  };
}
async function find3d(kap) {
  const K = KAP[kap], body = $('#pBody');
  body.innerHTML = `<div class="fig"><div class="v3" id="fv"></div><div class="v3bar"><button class="pill" data-v="front">Forfra</button><button class="pill" data-v="back">Bagfra</button><button class="pill" data-v="right">Fra siden</button><button class="pill" id="sup" aria-pressed="false">Skjul de overfladiske muskler</button><button class="pill skr" id="fPeel">Skræl et lag</button><button class="pill" id="fBack" disabled>Læg lag tilbage</button></div><div class="v3sel" id="fSt" hidden></div></div><div class="card quiz" id="fq" style="margin-top:16px"><span class="mut">Henter modellen …</span></div>`;
  const pool = K.r3d.filter(k => OB.MUSKLER[k] && k !== 'subcl');
  const st = { t: null, type: 'name', done: false, ok: 0, all: 0, opts: [] };
  const v = await mount($('#fv'), { both: K.both, vis: K.r3d, fokus: [], frameKeys: K.f3d, view: K.view3d || 'front', name: nameOf, onPick: k => { if (st.type === 'find' && !st.done && k) answer(k === st.t, k); } });
  if (!v) { $('#fq').innerHTML = '<span class="mut">3D-modellen kunne ikke hentes.</span>'; return; }
  v.quiz = true;
  body.querySelector('.v3bar').onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.v) v.view(b.dataset.v);
    if (b.id === 'sup') { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); (OVER[kap] || []).forEach(k => v.toggleHidden(k)); }
    if (b.id === 'fPeel' || b.id === 'fBack') { $('#fSt').hidden = false; skraelInfo(v, b.id === 'fPeel', $('#fSt'), $('#fBack'), true); }
  };
  function next() {
    let t; do { t = pool[Math.random() * pool.length | 0]; } while (t === st.t && pool.length > 1);
    st.t = t; st.done = false; st.type = Math.random() < 0.5 ? 'name' : 'find';
    st.opts = opts4(OB.MUSKLER[t].n, pool.filter(k => k !== t).map(k => OB.MUSKLER[k].n));
    if (st.type === 'name') { v.select(t); v.view((K.front || []).includes(t) ? 'front' : 'back'); } else { v.select(null); v.view(K.view3d || 'front'); }
    draw();
  }
  function answer(ok, k) {
    st.done = true; st.all++; if (ok) st.ok++; touch(ok ? 10 : 0);
    grade(`m:${st.t}:inn`, ok);
    if (st.type === 'find') { v.select(st.t); if (!ok) v.wrong(k); }
    draw(ok, k);
  }
  function draw(ok, k) {
    const m = OB.MUSKLER[st.t];
    $('#fq').innerHTML = `<div class="qhead"><span class="eyebrow">${st.type === 'name' ? 'Hvad hedder den lysegrønne muskel?' : 'Tryk på musklen i modellen'}</span><span class="mut small">${st.ok} af ${st.all} rigtige</span></div>
      ${st.type === 'find' ? `<p class="qq" style="font:500 italic 26px var(--serif)">${esc(m.n)}</p><p class="note" style="margin:0">Drej modellen, og skjul de overfladiske muskler, hvis du skal ind til de dybe.</p>` : `<div class="opts">${st.opts.map(o => `<button class="opt${st.done ? (o === m.n ? ' right' : '') : ''}" data-o="${esc(o)}"${st.done ? ' aria-disabled="true"' : ''}>${esc(o)}</button>`).join('')}</div>`}
      ${st.done ? `<div class="expl${ok ? '' : ' bad'}"><b>${ok ? 'Rigtigt.' : 'Ikke helt.'}</b> ${st.type === 'find' && !ok && k ? `Du trykkede på ${esc(nameOf(k))} (orange). ` : ''}${esc(m.n)}: ${esc(m.f)}</div>` : ''}
      <div><button class="btn ${st.done ? 'acc' : 'ghost'}" id="fn">${st.done ? 'Næste' : 'Spring over'}</button></div>`;
    const o = $('#fq .opts'); if (o) o.onclick = e => { const b = e.target.closest('[data-o]'); if (!b || st.done) return; const ok = b.dataset.o === m.n; b.classList.add(ok ? 'right' : 'wrongo'); answer(ok); };
    $('#fn').onclick = next;
  }
  next();
}

// ---------- anatomi-quiz: tre niveauer (vælg, skriv navnet, beskriv) ----------
let alvl = 1;
const LVL = [[1, '1 · Vælg navnet'], [2, '2 · Skriv navnet'], [3, '3 · Beskriv']];
const lev = (a, b) => { const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]); for (let j = 1; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[a.length][b.length]; };
const anatNavn = k => OB.MUSKLER[k]?.n || OB.KNOGLER[k]?.n || nameOf(k);
const anatNavne = k => k.includes(':') ? [nameOf(k)] : [OB.MUSKLER[k]?.n, OB.KNOGLER[k]?.n, OB.KNOGLER[k]?.da, ...(window.BONE_NAMES?.[k] || [])].filter(Boolean);
function navnOk(svar, k) {
  const t = normNavn(svar); if (t.length < 3) return false;
  return anatNavne(k).map(normNavn).filter(Boolean).some(n => lev(t, n) <= (n.length >= 12 ? 2 : n.length >= 6 ? 1 : 0));
}
const nerveOf = k => k.startsWith('n:') ? Object.entries(OB.NERVER).find(([, n]) => normNavn(n.n) === normNavn(nameOf(k))) : null;
const isNerve = k => k.startsWith('n:'), isKar = k => /^[av]:/.test(k);
async function anatQuiz(kap) {
  const body = $('#pBody'), ks = kap === 'alle' ? KAPS.filter(k => k.r3d && kapSyn(k)) : [KAP[kap]];
  body.innerHTML = `<div class="lvls" role="group" aria-label="Niveau">${LVL.map(([n, t]) => `<button class="pill" data-l="${n}" aria-pressed="${n === alvl}">${t}</button>`).join('')}</div>
    <div class="fig"><div class="v3" id="fv"></div><div class="v3bar"><button class="pill" data-v="front">Forfra</button><button class="pill" data-v="back">Bagfra</button><button class="pill" data-v="right">Fra siden</button></div></div>
    <div class="card quiz" id="fq" style="margin-top:16px"><span class="mut">Henter modellen …</span></div>`;
  $('.lvls').onclick = e => { const b = e.target.closest('[data-l]'); if (b) { alvl = +b.dataset.l; anatQuiz(kap); } };
  let K = null, v = null, pool = [];
  const st = { t: null, ph: 'q', ok: 0, all: 0, opts: [], navnOk: false, svar: '', mine: [] };
  const aktiv = () => !!(app.querySelector('#fq') && $('#fv')?.isConnected);
  async function load(Kn) {
    if (K === Kn) return true;
    v?.dispose?.(); v = null; K = Kn;
    v = await mount($('#fv'), { both: K.both, vis: K.r3d, fokus: [], frameKeys: K.f3d, view: K.view3d || 'front', name: nameOf });
    if (!v) return false;
    v.quiz = true;
    const baser = K.r3d.filter(k => k !== 'subcl' && (OB.MUSKLER[k] || OB.KNOGLER[k] || window.BONE_NAMES?.[k]));
    const lag = v.layerKeys(['n', 'a', 'v']).filter(k => isNerve(k) ? (alvl < 3 || nerveOf(k)) : true);
    const alt = baser.concat(lag);
    pool = alvl === 3 ? alt.filter(k => OB.MUSKLER[k] || OB.KNOGLER[k]?.punkter || nerveOf(k)) : alt;
    return true;
  }
  $('.v3bar').onclick = e => { const b = e.target.closest('[data-v]'); if (b && v) v.view(b.dataset.v); };
  const gr = (k, ok) => {
    const n = nerveOf(k);
    if (n) { if (CARD[`n:${n[0]}`]) grade(`n:${n[0]}`, ok); return; }
    for (const f of ['o', 'i', 'inn']) if (CARD[`m:${k}:${f}`]) grade(`m:${k}:${f}`, ok);
  };
  async function next() {
    if (!aktiv()) return;
    $('#fq').innerHTML = '<span class="mut">Henter modellen …</span>';
    if (!(await load(ks[Math.random() * ks.length | 0]))) { $('#fq').innerHTML = '<span class="mut">3D-modellen kunne ikke hentes.</span>'; return; }
    if (!aktiv() || !pool.length) { if (aktiv()) $('#fq').innerHTML = '<span class="mut">Der er ingen strukturer på dette niveau i det valgte kapitel.</span>'; return; }
    let t; do { t = pool[Math.random() * pool.length | 0]; } while (t === st.t && pool.length > 1);
    st.t = t; st.ph = 'q'; st.navnOk = false; st.svar = ''; st.mine = [];
    const sort = k => isNerve(k) ? 'n' : isKar(k) ? 'k' : OB.MUSKLER[k] ? 'm' : 'b';
    const same = pool.filter(k => k !== t && sort(k) === sort(t));
    st.opts = opts4(anatNavn(t), (same.length >= 3 ? same : pool.filter(k => k !== t)).map(anatNavn));
    v.layer('n', isNerve(t)); v.layer('kar', isKar(t));
    v.select(t, isNerve(t) || isKar(t)); if (!isNerve(t) && !isKar(t)) v.view((K.front || []).includes(t) ? 'front' : 'back');
    draw();
  }
  const plBtn = t => { const id = planteFor(t); return id ? `<button class="btn ghost" data-pl="${id}" type="button">Se planchen</button>` : ''; };
  function facit(t) {
    const m = OB.MUSKLER[t], b = OB.KNOGLER[t], n = nerveOf(t)?.[1];
    if (m) return `<b>${esc(m.n)}</b><br>Udspring: ${esc(m.o)}<br>Hæfte: ${esc(m.i)}<br>Innervation: ${esc(m.inn)} (${esc(m.rod)})<br>Funktion: ${esc(m.f)}`;
    if (n) return `<b>${esc(n.n)}</b><br>Udspring: ${esc(n.fra)} (${esc(n.rod)})<br>Innerverer: ${esc(n.til)}<br>${esc(n.note)}`;
    return `<b>${esc(anatNavn(t))}</b>${b?.da ? ' (' + esc(b.da) + ')' : ''}${b?.punkter ? '<br>Punkter og fremspring: ' + b.punkter.map(esc).join(', ') : ''}`;
  }
  const felter = t => OB.MUSKLER[t] ? ['Udspring', 'Hæfte', 'Innervation', 'Funktion'] : nerveOf(t) ? ['Udspring (plexus eller rod)', 'Hvad innerverer den?'] : ['Fremspring og punkter, du kan nævne'];
  const hvad = t => isNerve(t) ? 'nerve' : isKar(t) ? 'blodkar' : 'struktur';
  function done(ok) { st.all++; if (ok) st.ok++; touch(ok ? 10 : 0); }
  function draw() {
    const t = st.t, m = OB.MUSKLER[t], x = hvad(t), navnQ = alvl === 1 ? `Hvad hedder den markerede ${x}?` : alvl === 2 ? `Skriv, hvad den markerede ${x} hedder` : st.ph === 'q' || st.ph === 'nm' ? `Trin 1: Hvad hedder den markerede ${x}?` : `Trin 2: Beskriv ${esc(anatNavn(t))}`;
    let h = `<div class="qhead"><span class="eyebrow">${navnQ}</span><span class="mut small">${st.ok} af ${st.all} rigtige</span></div>`;
    if (st.ph === 'q' && alvl === 1) h += `<div class="opts">${st.opts.map((o, j) => `<button class="opt" data-o="${j}">${esc(o)}</button>`).join('')}</div><div><button class="btn ghost" id="fn">Spring over</button></div>`;
    else if (st.ph === 'q') h += `<form id="nf" class="anf"><label class="sr" for="ni">Navn</label><input id="ni" class="anin" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Skriv navnet, fx ${isNerve(t) ? 'axillaris' : OB.MUSKLER[t] ? 'supraspinatus' : 'scapula'}"><button class="btn acc" type="submit">Tjek</button><button class="btn ghost" type="button" id="hint">Hint</button><button class="btn ghost" type="button" id="fn">Spring over</button></form><p class="note" id="hnt" style="margin:0" hidden></p>`;
    else if (st.ph === 'nm') {
      const ok = st.navnOk;
      h += `<div class="expl${ok ? '' : ' bad'}"><b>${ok ? 'Rigtigt.' : 'Ikke helt.'}</b> ${ok ? '' : `Du skrev “${esc(st.svar)}”. `}Det er ${esc(anatNavn(t))}.</div>${ok ? '' : '<button class="btn ghost" id="cnt" type="button">Jeg havde ret, bare stavet anderledes</button>'}`;
      if (alvl === 2 || isKar(t)) h += `<div style="display:flex;gap:10px;flex-wrap:wrap">${plBtn(t)}<button class="btn acc" id="fn">Næste</button></div>`;
      else h += `<form id="df" class="anf" style="flex-direction:column;align-items:stretch">${felter(t).map((l, i) => felter(t).length === 1 ? `<label>${l}<textarea class="anin" name="f${i}" rows="3"></textarea></label>` : `<label>${l}<input class="anin" name="f${i}" autocomplete="off"></label>`).join('')}<button class="btn acc" type="submit">Vis facit</button></form>`;
    } else if (st.ph === 'r') {
      const lab = felter(t);
      h += `<div class="expl"><b>Dit svar</b><br>${st.mine.map((y, i) => `${esc(lab[i])}: ${esc(y) || '–'}`).join('<br>')}</div><div class="expl">${facit(t)}</div><p class="note" style="margin:0">Sammenlign dem. Hvor godt sad det?</p><div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn acc" data-g="1">Rigtigt</button><button class="btn ghost" data-g="0.5">Delvist</button><button class="btn ghost" data-g="0">Ikke rigtigt</button>${plBtn(t)}</div>`;
    } else if (st.ph === 'a') {
      const ok = st.navnOk;
      h += `<div class="expl${ok ? '' : ' bad'}"><b>${ok ? 'Rigtigt.' : 'Ikke helt.'}</b> ${esc(anatNavn(t))}${m ? ': ' + esc(m.f) : nerveOf(t) ? ': ' + esc(nerveOf(t)[1].til) : ''}</div><div style="display:flex;gap:10px;flex-wrap:wrap">${plBtn(t)}<button class="btn acc" id="fn">Næste</button></div>`;
    }
    $('#fq').innerHTML = h; wire();
  }
  function wire() {
    const q = $('#fq'), t = st.t;
    q.onclick = e => { const b = e.target.closest('[data-pl]'); if (b) openPlate(b.dataset.pl); };
    const fn = $('#fn'); if (fn) fn.onclick = next;
    q.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { const ok = anatNavn(t) === st.opts[+b.dataset.o]; b.classList.add(ok ? 'right' : 'wrongo'); st.navnOk = ok; done(ok); st.ph = 'a'; draw(); });
    const nf = $('#nf');
    if (nf) {
      $('#ni').focus();
      nf.onsubmit = e => { e.preventDefault(); st.svar = $('#ni').value.trim(); if (!st.svar) return; st.navnOk = navnOk(st.svar, t); if (alvl === 2) done(st.navnOk); else touch(st.navnOk ? 5 : 0); st.ph = 'nm'; draw(); };
      $('#hint').onclick = () => { const n = anatNavn(t), p = $('#hnt'); p.hidden = false; p.textContent = `Starter med “${n.slice(0, Math.min(5, Math.ceil(n.length / 3)))}” og har ${n.split(' ').length} ord.`; };
    }
    const cnt = $('#cnt'); if (cnt) cnt.onclick = () => { st.navnOk = true; if (alvl === 2) { st.ok++; touch(10); } draw(); };
    const df = $('#df'); if (df) { df.querySelector('input,textarea').focus(); df.onsubmit = e => { e.preventDefault(); st.mine = [...df.querySelectorAll('input,textarea')].map(y => y.value.trim()); st.ph = 'r'; draw(); }; }
    q.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { const g = +b.dataset.g, ok = g === 1; st.all++; if (ok) st.ok++; touch(ok ? 10 : g ? 4 : 0); gr(t, ok); next(); });
  }
  next();
}

// ---------- opslag ----------
let lsel = null;
function lookup() {
  app.innerHTML = `<div class="kick">Opslag</div><h1 style="margin-bottom:22px">Slå op</h1>
  <div class="look"><div class="llist"><input type="search" id="lq" placeholder="Søg muskel, nerve, knogle eller funktion" aria-label="Søg"><div class="lres" id="lres"></div></div><div class="ldet" id="ldet"></div></div>`;
  const items = [
    ...Object.entries(OB.MUSKLER).filter(([k]) => kapsOf(k).length).map(([k, m]) => ({ g: 'Muskler', k, t: m.n, s: [m.n, m.o, m.i, m.inn, m.f, m.g].join(' ') })),
    ...Object.entries(OB.NERVER).map(([k, n]) => ({ g: 'Nerver', k: 'n:' + k, t: n.n, s: [n.n, n.til, n.fra, n.note].join(' ') })),
    ...Object.entries(OB.KNOGLER).map(([k, b]) => ({ g: 'Knogler', k, t: b.n, s: [b.n, b.da, ...b.punkter].join(' ') })),
    { g: 'Plancher', k: 'plancher', t: 'Alle plancher', s: 'planche gray billede tegning' }
  ];
  function list(f) {
    f = (f || '').toLowerCase().trim();
    const hit = items.filter(x => !f || x.s.toLowerCase().includes(f));
    $('#lres').innerHTML = hit.length ? ['Muskler', 'Nerver', 'Knogler', 'Plancher'].map(g => { const h = hit.filter(x => x.g === g); return h.length ? `<div class="grp">${g}</div>` + h.map(x => `<button data-k="${x.k}" aria-pressed="${x.k === lsel}">${esc(x.t)}</button>`).join('') : ''; }).join('') : '<p class="mut" style="padding:14px;margin:0">Ingen træf.</p>';
  }
  const gal = ids => `<div class="gal">${ids.map(id => `<button data-pl="${id}"${OB.PLANCHER[id].sv ? ' class="sv"' : ''}><img src="${src(id)}" alt="" loading="lazy"><span>${esc(OB.PLANCHER[id].t)}</span></button>`).join('')}</div>`;
  const galG = () => { const ids = Object.keys(OB.PLANCHER).filter(i => OB.PLANCHER[i].sv), gr = [...new Set(ids.map(i => OB.PLANCHER[i].sv ? OB.PLANCHER[i].g : 'Plancher'))]; return gr.map(g => { const l = ids.filter(i => (OB.PLANCHER[i].sv ? OB.PLANCHER[i].g : 'Plancher') === g); return `<h3 class="galh">${esc(g === 'Plancher' ? 'Plancher' : g === 'Anatomi' ? 'Anatomiske illustrationer' : 'Fysiologi')} <span class="mut">${l.length}</span></h3>${gal(l)}`; }).join(''); };
  async function det(k) {
    lsel = k; list($('#lq').value); const d = $('#ldet');
    if (!k || k === 'plancher') {
      d.innerHTML = `<h2>Plancher fra Gray's Anatomy</h2><p class="mut" style="margin:0">${Object.keys(OB.PLANCHER).filter(i => !OB.PLANCHER[i].sv).length} plancher. Tryk på en for at se den i fuld størrelse.</p>${gal(Object.keys(OB.PLANCHER).filter(i => !OB.PLANCHER[i].sv))}${Object.keys(OB.PLANCHER).some(i => OB.PLANCHER[i].sv) ? `<h2 style="margin-top:34px">Anatomiske illustrationer</h2><p class="mut" style="margin:0">${Object.keys(OB.PLANCHER).filter(i => OB.PLANCHER[i].sv).length} illustrationer. Tryk på en for at se den i fuld størrelse.</p>${galG()}` : ''}`;
      d.onclick = e => { const b = e.target.closest('[data-pl]'); if (b) openPlate(b.dataset.pl); };
      return;
    }
    if (k.startsWith('n:')) { d.innerHTML = ncard(k.slice(2)); return; }
    const pl = Object.entries(OB.PL_M).filter(([id, ms]) => ms.includes(k) && OB.PLANCHER[id]).map(([id]) => id);
    if (OB.MUSKLER[k]) d.innerHTML = mcard(k) + `<div class="fig"><div class="v3" id="lv" style="height:min(56vh,460px)"></div></div>` + (pl.length ? `<h3>Ses på plancherne</h3>${gal(pl)}` : '');
    else { const b = OB.KNOGLER[k]; d.innerHTML = `<div class="card mcard"><div class="eyebrow">Knogle</div><h3>${esc(b.n)} <span class="mut" style="font-style:normal;font-size:16px">· ${esc(b.da)}</span></h3><p style="margin:0;color:var(--ink2)">Knoglepunkter: ${esc(b.punkter.join(', '))}.</p></div><div class="fig"><div class="v3" id="lv" style="height:min(56vh,460px)"></div></div>`; }
    d.querySelector('.gal')?.addEventListener('click', e => { const b = e.target.closest('[data-pl]'); if (b) openPlate(b.dataset.pl); });
    const K = KAP[kapsOf(k).filter(c => KAP[c].r3d && KAP[c].r3d.includes(k)).at(-1)];
    if (!K) { $('#lv')?.closest('.fig')?.remove(); return; }
    const v = await mount($('#lv'), { both: K.both, vis: K.r3d, fokus: [k], view: (K.front || []).includes(k) ? 'front' : 'back', name: nameOf });
    if (v && lsel === k) v.select(k, true);
  }
  list(); $('#lq').oninput = e => list(e.target.value);
  $('#lres').onclick = e => { const b = e.target.closest('[data-k]'); if (b) det(b.dataset.k); };
  det(lsel || 'plancher');
}

// ---------- noter ----------
// Egne noter: frie noter og én note pr. lektion. Gemmes i S.noter ({ id, k: lektion eller '', t, x, u }) og følger med profilen.
const MAX_NOTER = 1000, MAX_NOTE = 8000;
let nEdit = null, flushNote = null, nLek = '';
const nId = () => 'n:' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const lesNote = id => S.noter.find(n => n.k === id && !n.g);
const forel = id => (OB.FOR?.filer || []).find(f => f.id === id);
const fNavn = f => S.fnavn?.[f.id] || f.t;
// k: en Origo-lektion ('skulder-2'), en af holdets forelæsninger ('f:<id>') eller tom.
const lesTitel = id => { if (id?.startsWith('u:')) { const f = filMeta().find(x => x.id === id.slice(2)); return 'Fil · ' + (f ? f.navn : 'slettet fil'); } if (id?.startsWith('f:')) { const f = forel(id.slice(2)); return f ? 'Forelæsning · ' + fNavn(f) : 'Forelæsning'; } const p = parseLesson(id); return p ? `${KAP[p[0]].titel} · ${LES(p[0])[p[1]].nr}. ${LES(p[0])[p[1]].titel}` : ''; };
const kHref = k => k.startsWith('f:') ? '#eks/f-' + k.slice(2) : k.startsWith('u:') ? '#filer/' + k.slice(2) : '#' + k;
const noteTitel = n => n.t || (n.k ? lesTitel(n.k) : '') || n.x.trim().split(/\n/)[0].slice(0, 80) || 'Note uden titel';
const egneLek = () => [...new Set(S.noter.map(n => n.g).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'da'));
const naar = u => { const d = new Date(u), t = dayStr(); const s = dayStr(d); return s === t ? 'i dag' : s === addDays(t, -1) ? 'i går' : d.toLocaleDateString('da-DK', { day: 'numeric', month: 'short' }); };
function setLesNote(id, x) {
  const n = lesNote(id);
  if (!x.trim()) { if (n) S.noter = S.noter.filter(m => m !== n); }
  else if (n) { n.x = x; n.u = Date.now(); }
  else if (S.noter.length < MAX_NOTER) S.noter.push({ id: nId(), k: id, t: '', x, u: Date.now() });
  save();
}
function noteBox(id, hvad = 'lektionen') {
  const n = lesNote(id);
  return `<section class="card lnote" aria-labelledby="lnH"><div class="qhead"><h2 id="lnH">Dine noter</h2><span class="mut small" id="lnS" role="status">${n ? 'Gemt ' + naar(n.u) : 'Gemmes automatisk'}</span></div>
    <textarea id="lnT" rows="4" maxlength="${MAX_NOTE}" aria-labelledby="lnH" placeholder="Skriv eller indsæt dine egne noter til ${hvad}: huskeregler, det underviseren sagde, eller tekst fra dine egne slides.">${esc(n ? n.x : '')}</textarea>
    <span class="mut small">Dine noter kan søges i og samles under <a href="#noter">Noter</a>.</span></section>`;
}
function noteWire(id) {
  const ta = $('#lnT'), st = $('#lnS'); let tm = 0, dirty = false;
  const flush = () => { clearTimeout(tm); if (!dirty) return; dirty = false; setLesNote(id, ta.value); if (st.isConnected) st.textContent = 'Gemt'; };
  ta.oninput = () => { dirty = true; st.textContent = 'Gemmer …'; clearTimeout(tm); tm = setTimeout(flush, 700); };
  ta.onblur = flush; flushNote = flush;
}
function notes() {
  flushNote = null;
  const L = [...S.noter].sort((a, b) => b.u - a.u), cur = nEdit && S.noter.find(n => n.id === nEdit);
  const uf = filMeta(), usel = uf.length ? `<optgroup label="Dine filer">${uf.map(f => `<option value="u:${f.id}"${cur && cur.k === 'u:' + f.id ? ' selected' : ''}>${esc(f.navn)}</option>`).join('')}</optgroup>` : '';
  const fs = OB.FOR?.filer || [], fsel = (fs.length ? `<optgroup label="Holdets forelæsninger">${fs.map(f => `<option value="f:${f.id}"${cur && cur.k === 'f:' + f.id ? ' selected' : ''}>${esc(fNavn(f))}</option>`).join('')}</optgroup>` : '') + usel;
  const gl = egneLek(), grp = n => n.g || (n.k ? lesTitel(n.k) : '') || '';
  const grupper = [...new Set(L.map(grp))].sort((a, b) => !a - !b || a.localeCompare(b, 'da')).map(g => [g, L.filter(n => grp(n) === g)]);
  const opts = KAPS.filter(kapSyn).map(k => `<optgroup label="${esc(k.titel)}">${LES(k.id).map((l, i) => { const v = `${k.id}-${i + 1}`; return `<option value="${v}"${cur && cur.k === v ? ' selected' : ''}>${l.nr}. ${esc(l.titel)}</option>`; }).join('')}</optgroup>`).join('');
  app.innerHTML = `${stofTabs('noter')}<p class="lead" style="margin-bottom:26px">Skriv dine egne noter, eller indsæt tekst fra dine egne slides, bøger og forelæsninger. Noter, du skriver i en lektion, samles også her. Alt kan findes med søgningen øverst.</p>
  <div class="mine"><div class="mcol">
    <form class="card mform" id="nF"><h2>${cur ? 'Ret noten' : 'Ny note'}</h2>
      <label><span>Titel <span class="mut">(valgfri)</span></span><input name="t" maxlength="120" placeholder="fx Rotatormanchetten med egne ord" value="${esc(cur ? cur.t : '')}"></label>
      <label><span>Din egen lektion <span class="mut">(valgfri)</span></span><input name="g" list="nLek" maxlength="80" placeholder="fx Farmakologi uge 3" value="${esc(cur ? cur.g || '' : nLek)}"></label>
      <datalist id="nLek">${gl.map(g => `<option value="${esc(g)}">`).join('')}</datalist>
      <label><span>Knyt til lektion, forelæsning eller fil <span class="mut">(valgfrit)</span></span><select name="k"><option value="">Ingen</option>${fsel}${opts}</select></label>
      <label>Note <textarea name="x" rows="9" maxlength="${MAX_NOTE}" placeholder="Skriv her, eller indsæt tekst med Ctrl+V / ⌘V.">${esc(cur ? cur.x : '')}</textarea></label>
      <div class="mrow"><button class="btn acc">${cur ? 'Gem ændringer' : 'Gem note'}</button>${cur ? '<button class="btn ghost" type="button" id="nCancel">Fortryd</button>' : ''}<span class="mmsg" id="nMsg" role="status"></span></div>
    </form></div>
    <div class="mlist"><div class="mhead"><h2>Dine noter <span class="mut">${L.length}</span></h2></div>
      ${L.length ? grupper.map(([g, l]) => `<section class="mgrp"><h3>${g ? esc(g) : 'Løse noter'} <span class="mut">${l.length}</span>${g && gl.includes(g) ? ` <button class="pill" data-ren="${esc(g)}">Omdøb</button>` : ''}</h3><ul class="nlist">${l.map(n => `<li><div><b>${esc(n.t || (n.g && n.k ? lesTitel(n.k) : '') || n.x.trim().split(/\n/)[0].slice(0, 80))}</b><span class="nprev">${esc(n.x.slice(0, 220))}${n.x.length > 220 ? ' …' : ''}</span><span class="mut small">${n.k ? `<a href="${esc(kHref(n.k))}">${n.k.startsWith('f:') ? 'Åbn forelæsningen' : n.k.startsWith('u:') ? 'Åbn filen' : 'Åbn lektionen'}</a> · ` : ''}${naar(n.u)}</span></div><span class="mact"><button class="pill" data-ed="${n.id}">Ret</button><button class="pill" data-del="${n.id}">Slet</button></span></li>`).join('')}</ul></section>`).join('')
      : '<p class="mut">Du har ingen noter endnu. Skriv den første her, eller skriv direkte under en lektion. Noterne gemmes i browseren og på din profil, hvis du er logget ind.</p>'}
    </div></div>`;
  const F = $('#nF');
  F.onsubmit = e => {
    e.preventDefault();
    const d = new FormData(F), t = String(d.get('t')).trim(), k = String(d.get('k')), g = String(d.get('g')).trim(), x = String(d.get('x')).replace(/\s+$/, '');
    nLek = g;
    if (!x.trim()) { $('#nMsg').textContent = 'Skriv noget i noten først.'; return; }
    const other = k && !g && S.noter.find(n => n.k === k && !n.g && n !== cur);
    if (other) { other.x = other.x.replace(/\s+$/, '') + '\n\n' + (t ? t + '\n' : '') + x; other.u = Date.now(); if (cur) S.noter = S.noter.filter(n => n !== cur); }
    else if (cur) Object.assign(cur, { t, k, g, x, u: Date.now() });
    else { if (S.noter.length >= MAX_NOTER) { $('#nMsg').textContent = `Du kan højst have ${MAX_NOTER} noter.`; return; } S.noter.push({ id: nId(), k, g, t, x, u: Date.now() }); }
    nEdit = null; save(); notes();
    $('#nMsg').textContent = other ? 'Føjet til din note i lektionen.' : cur ? 'Noten er rettet.' : 'Gemt.';
  };
  $('#nCancel') && ($('#nCancel').onclick = () => { nEdit = null; notes(); });
  app.querySelector('.mlist').onclick = e => {
    const ed = e.target.closest('[data-ed]'), del = e.target.closest('[data-del]'), ren = e.target.closest('[data-ren]');
    if (ren) { const old = ren.dataset.ren, nyt = (prompt('Nyt navn til lektionen:', old) || '').trim().slice(0, 80); if (nyt && nyt !== old) { S.noter.forEach(n => { if (n.g === old) n.g = nyt; }); if (nLek === old) nLek = nyt; save(); notes(); } return; }
    if (ed) { nEdit = ed.dataset.ed; notes(); F.scrollIntoView?.({ block: 'start' }); $('#nF textarea').focus(); }
    if (del && confirm('Slet noten?')) { S.noter = S.noter.filter(n => n.id !== del.dataset.del); save(); notes(); }
  };
  if (cur) $('#nF textarea').focus();
}

const stofTabs = a => `<div class="kick">Dit eget materiale</div><h1 style="margin-bottom:4px">Mit stof</h1>
  <div class="modes" role="group" aria-label="Vælg"><a class="mode" href="#noter" aria-pressed="${a === 'noter'}">Noter</a><a class="mode" href="#filer" aria-pressed="${a === 'filer'}">Slides og PDF</a></div>`;
function toast(t) { const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.textContent = t; document.body.append(d); setTimeout(() => d.remove(), 3200); }

// ---------- søg ----------
// Én søgning på tværs af lektioner, muskler, nerver, knogler, figurer, eksamen og brugerens egne noter og kort.
const plain = h => String(h || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const lc = s => s.toLocaleLowerCase('da');
let SIDX = null;
function fastIdx() {
  if (SIDX) return SIDX;
  const a = [];
  for (const k of KAPS.filter(kapSyn)) LES(k.id).forEach((l, i) => a.push({ g: 'Lektioner', t: l.titel, sub: `Kapitel ${k.nr} · ${k.titel}`, b: plain([l.intro, ...l.afsnit.map(x => x.h + '. ' + x.p), l.klinik].join(' ')), go: `#${k.id}-${i + 1}` }));
  for (const [k, m] of Object.entries(OB.MUSKLER)) if (kapsOf(k).length) a.push({ g: 'Muskler', t: m.n, sub: m.g, b: `Udspring: ${m.o}. Hæfte: ${m.i}. Innervation: ${m.inn} (${m.rod}). Funktion: ${m.f}.`, look: k });
  for (const [k, n] of Object.entries(OB.NERVER)) a.push({ g: 'Nerver', t: n.n, sub: n.rod, b: `${n.fra}. Forsyner ${n.til}. ${n.note || ''}`, look: 'n:' + k });
  for (const [k, b] of Object.entries(OB.KNOGLER)) a.push({ g: 'Knogler', t: b.n, sub: b.da, b: b.punkter.join(', '), look: k });
  const synlig = new Set(KAPS.filter(kapSyn).flatMap(k => LES(k.id).flatMap(l => l.plancher || []))), skjult = new Set(KAPS.filter(k => !kapSyn(k)).flatMap(k => LES(k.id).flatMap(l => l.plancher || [])));
  for (const [id, p] of Object.entries(OB.PLANCHER)) if (synlig.has(id) || !skjult.has(id)) a.push({ g: 'Figurer', t: p.t, sub: p.sv ? 'Servier Medical Art' : p.os ? 'OpenStax' : p.src ? 'Diagram' : "Gray's Anatomy", b: p.d || '', plate: id });
  return SIDX = a;
}
let EIDX = null;
function eksIdx() {
  const E = OB.EKS; if (!E) return [];
  return EIDX ||= [
    ...(E.EX || []).filter(x => x.type !== 'Forel' && (semOn(2) || semOn(3))).map(x => ({ g: 'Eksamen', t: x.titel, sub: 'Eksamen · fysiologi · ' + x.emne, b: plain(`${x.q} ${(x.keys || []).join('. ')} ${(x.svar || []).map(v => v[1]).join(' ')}`), go: '#eks/' + x.id })),
    ...(semOn(2) ? (E.REG || []) : []).map(r => ({ g: 'Eksamen', t: r.n, sub: 'Eksamen · region ' + [].concat(r.nr).join(' og '), b: plain(`${r.kort}. ${r.ov || ''}`), go: '#eks/' + r.id })),
    ...(semOn(2) ? (E.GQ || []) : []).map(q => ({ g: 'Eksamen', t: q.t, sub: 'Eksamen · generelt spørgsmål ' + q.nr, b: plain(q.q), go: '#eks/' + q.id }))
  ];
}
function egneIdx() {
  return [
    ...S.noter.map(n => ({ g: 'Dine noter', t: noteTitel(n), sub: [n.g, n.k && lesTitel(n.k)].filter(Boolean).join(' · ') || 'Note', b: n.x, note: n.id })),
    ...filMeta().flatMap(f => [{ g: 'Dine filer', t: f.navn, sub: `${f.typ === 'pdf' ? 'PDF' : f.typ === 'docx' ? 'Word' : 'PowerPoint'} · ${f.antal} ${f.typ === 'pdf' ? 'sider' : f.typ === 'docx' ? 'afsnit' : 'slides'}`, b: f.fil, go: '#filer/' + f.id },
      ...f.s.map(s => ({ g: 'Dine filer', t: s.t || `Slide ${s.nr}`, sub: `${f.navn} · ${f.typ === 'pdf' ? 'side' : f.typ === 'docx' ? 'afsnit' : 'slide'} ${s.nr}`, b: s.x, go: `#filer/${f.id}/${s.nr}` }))]),
    ...S.mine.map(m => ({ g: 'Dine kort', t: m.q, sub: m.e || 'Eget kort', b: `${m.a} ${m.x || ''}`, card: m.id }))
  ];
}
const GRP = ['Dine noter', 'Dine filer', 'Dine kort', 'Lektioner', 'Muskler', 'Nerver', 'Knogler', 'Figurer', 'Eksamen'];
// Danske hverdagsord, der også skal finde de latinske og omvendt.
const SYN = [['rotatormanchet', 'rotatorcuff', 'rotator cuff'], ['skulderblad', 'scapula'], ['kraveben', 'clavicula'], ['overarm', 'humerus', 'brachium'], ['underarm', 'antebrachium'], ['albue', 'cubit'], ['håndled', 'carpus', 'radiocarpal'], ['lårben', 'femur'], ['skinneben', 'tibia'], ['lægben', 'fibula'], ['knæskal', 'patella'], ['hælben', 'calcaneus'], ['bækken', 'pelvis', 'coxae'], ['hofte', 'coxa'], ['ribben', 'costa'], ['brystben', 'sternum'], ['hvirvel', 'vertebra'], ['nakke', 'cervikal', 'cervical'], ['lænd', 'lumbal'], ['korsbånd', 'cruciat'], ['menisk', 'menisc'], ['lyske', 'inguinal'], ['diskus', 'discus'], ['ledbånd', 'ligament'], ['sene', 'tendo'], ['hjerte', 'cardi', 'kardi'], ['blodtryk', 'tryk'], ['lunge', 'pulmo']];
const synOf = w => { const g = SYN.find(x => x.some(y => w.startsWith(y) || (w.length >= 4 && y.startsWith(w)))); return g ? [w, ...g] : [w]; };
function findAll(q) {
  const ws = lc(q).split(/\s+/).filter(Boolean); if (!ws.length) return [];
  const alt = ws.map(synOf);
  const out = [];
  for (const it of [...egneIdx(), ...fastIdx(), ...eksIdx()]) {
    const T = lc(it.t), H = lc(`${it.t} ${it.sub || ''} ${it.b}`);
    if (!alt.every(a => a.some(w => H.includes(w)))) continue;
    let sc = 0; for (const w of alt.flat()) sc += T.startsWith(w) ? 4 : new RegExp('(^|[^\\p{L}])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'u').test(T) ? 3 : T.includes(w) ? 2 : 0;
    out.push({ ...it, sc });
  }
  return out.sort((a, b) => b.sc - a.sc);
}
function mark(txt, ws) {
  let h = esc(txt); if (!ws.length) return h;
  const re = new RegExp('(' + ws.map(w => esc(w).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')', 'giu');
  return h.replace(re, '<mark>$1</mark>');
}
function snippet(b, ws) {
  const L = lc(b), i = Math.min(...ws.map(w => L.indexOf(w)).filter(x => x >= 0));
  if (!isFinite(i)) return b.slice(0, 120) + (b.length > 120 ? ' …' : '');
  const s = Math.max(0, i - 50); let e = Math.min(b.length, i + 110);
  return (s ? '… ' : '') + b.slice(s, e).trim() + (e < b.length ? ' …' : '');
}
function sog() {
  if (!REN && !OB.EKS && !sog.loading) { sog.loading = true; const sc = document.createElement('script'); sc.src = 'data/eksamen.js'; sc.onload = () => { EIDX = null; $('#sQ')?.dispatchEvent(new Event('input')); }; document.head.append(sc); }
  const { d, close } = dialog(`<div class="sogh"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="sQ" type="search" autocomplete="off" spellcheck="false" placeholder="Søg i alt, fx rotatormanchet eller n. ulnaris" aria-label="Søg i Origo" aria-controls="sRes" autofocus><button class="pill" type="button" data-x>Luk</button></div>
    <div id="sRes" class="sres" role="region" aria-live="polite"></div>`, 'sog');
  const inp = $('#sQ'), res = $('#sRes'); let hits = [];
  const tom = () => `<div class="stom"><p>Søg i lektioner, muskler, nerver, knogler, figurer og eksamen, og i dine egne noter, filer og kort.</p>
    <div class="stip">${['skulderblad', 'plexus brachialis', 'rotatormanchet', 'diskusprolaps', 'C5'].map(w => `<button class="pill" type="button" data-w="${w}">${w}</button>`).join('')}</div>
    <p class="mut small">Tip: tryk <kbd>/</kbd> eller <kbd>Ctrl</kbd>+<kbd>K</kbd> for at søge fra alle sider.</p></div>`;
  function draw() {
    const q = inp.value.trim(), ws = lc(q).split(/\s+/).filter(Boolean).flatMap(synOf);
    if (!q) { res.innerHTML = tom(); hits = []; return; }
    hits = findAll(q);
    if (!hits.length) { res.innerHTML = `<p class="stom">Ingen træf for «${esc(q)}». Prøv et kortere ord, eller stav det på latin.</p>`; return; }
    const best = g => Math.max(-1, ...hits.filter(x => x.g === g).map(x => x.sc));
    res.innerHTML = [...GRP].sort((a, b) => best(b) - best(a)).map(g => {
      const h = hits.filter(x => x.g === g); if (!h.length) return '';
      return `<section><h3>${g} <span class="mut">${h.length}</span></h3>${h.slice(0, 6).map(x => `<button class="shit" type="button" data-i="${hits.indexOf(x)}"><b>${mark(x.t, ws)}</b>${x.sub ? `<span class="ssub">${esc(x.sub)}</span>` : ''}${x.b ? `<span class="ssn">${mark(snippet(x.b, ws), ws)}</span>` : ''}</button>`).join('')}${h.length > 6 ? `<p class="mut small" style="margin:4px 12px 0">og ${h.length - 6} mere. Skriv flere ord for at finde det præcise.</p>` : ''}</section>`;
    }).join('');
  }
  function go(x) {
    if (x.plate) { close(); openPlate(x.plate); return; }
    let h = x.go;
    if (x.look) { lsel = x.look; h = '#opslag'; }
    if (x.note) { nEdit = x.note; h = '#noter'; }
    if (x.card) { mEdit = x.card; pmode = 'egne'; h = '#oev'; }
    close(); if (location.hash === h) route(); else location.hash = h;
  }
  inp.oninput = draw;
  inp.onkeydown = e => { if (e.key === 'Enter' && hits.length) { e.preventDefault(); res.querySelector('.shit')?.click(); } if (e.key === 'ArrowDown') { e.preventDefault(); res.querySelector('.shit')?.focus(); } };
  res.onkeydown = e => {
    const b = $$('.shit', res), i = b.indexOf(document.activeElement); if (i < 0) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); b[Math.min(i + 1, b.length - 1)].focus(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); i ? b[i - 1].focus() : inp.focus(); }
  };
  res.onclick = e => { const w = e.target.closest('[data-w]'); if (w) { inp.value = w.dataset.w; draw(); inp.focus(); return; } const b = e.target.closest('[data-i]'); if (b) go(hits[+b.dataset.i]); };
  draw(); inp.focus();
}

// ---------- router ----------
const eksLoad = () => REN || OB.EKS ? Promise.resolve() : (eksLoad.p ||= new Promise(r => { const sc = document.createElement('script'); sc.src = 'data/eksamen.js'; sc.onload = sc.onerror = r; document.head.appendChild(sc); }));
function kreditering() {
  const L = OB.CREDITS.filter(c => c.brugt), kat = [...new Set(L.map(c => c.kat))];
  const lnk = (u, t) => u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>` : esc(t);
  app.innerHTML = `<article class="doc"><a href="#" class="back">‹ Tilbage</a><h1>Billedkreditering og licenser</h1>
  <p class="mut">Her står, hvor billeder og modeller i Origo kommer fra, og under hvilken licens de må bruges. Ændrede modeller og billeder er markeret.</p>
  ${kat.map(k => `<h2>${esc(k)}</h2><ul>${L.filter(c => c.kat === k).map(c => `<li><b>${lnk(c.url, c.kilde)}</b>, ${esc(c.ophav.replace(/\.$/, ""))}. ${lnk(c.licensUrl, c.licens)}.${c.bearbejdet ? ' Bearbejdet af Origo.' : ''}${c.delSamme ? ' Ændringer deles under samme licens.' : ''}${c.tekst ? ' ' + esc(c.tekst) : ''}${c.note ? ' ' + esc(c.note) : ''}</li>`).join('')}</ul>`).join('')}
  <p class="mut">Licensen for et billede dækker ikke nødvendigvis logoer, tekster eller design fra den side, billedet kommer fra.</p></article>`;
}
function route() {
  flushNote?.(); lb.hidden = true; $('#acc')?.remove();
  const h = location.hash.slice(1) || 'hjem';
  const les = parseLesson(h), kap = KAP[h];
  const sec = les || kap ? 'laer' : h.startsWith('eks') || h === 'synopsis' ? 'eksamen' : h.startsWith('filer') ? 'noter' : h.startsWith('tutor') ? 'oev' : h.startsWith('grupper') ? 'hjem' : h === 'overblik' ? 'hjem' : h;
  $$('nav.main a').forEach(a => { if (a.dataset.r === sec) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  if (les) lesson(les[0], les[1]);
  else if (kap) chapter(h);
  else if (REN && (h === 'eksamen' || h.startsWith('eks/') || h === 'synopsis')) location.hash = '#hjem';
  else if (h === 'laer') chapters();
  else if (h === 'oev') practice();
  else if (h === 'opslag') lookup();
  else if (h === 'noter') notes();
  else if (h === 'filer' || h.startsWith('filer/')) { flushNote = null; filer({ app, S, save, route, dialog, noteBox, noteWire, swipe, touch, newId, toast, tabs: stofTabs, findBegreb, has3d, planteFor, src, sky: () => CLOUD.user ? CLOUD.sb : null, login: () => konto('ind') }, h.slice(6)); }
  else if (h === 'privatliv') privatliv();
  else if (h === 'kreditering') kreditering();
  else if (h === 'vilkaar') vilkaar();
  else if (h === 'synopsis') synopsis({ app, S, save, toast });
  else if (h === 'overblik') overblik();
  else if (h === 'grupper' || h.startsWith('grupper/')) grupper(GCTX(), h.slice(8));
  else if (h === 'tutor' || h.startsWith('tutor/')) eksLoad().then(() => location.hash.slice(1) === h && tutor({ start: (p => ({ kap: p[1] || '', q: decodeURIComponent(p[2] || '') }))(h.split('/')), filer: filMeta, eksFor: eksForLekt, app, S, OB, save, $, visKap: kapSyn, noteHref: k => k ? kHref(k) : '#noter', udd: S.udd, fejl: (kap, o) => noteFejl('t:' + o.q.slice(0, 80), { k: kap, q: o.q, a: o.valg.find(v => v.ok).t, d: o.valg.filter(v => !v.ok).map(v => v.t), x: o.x }) }));
  else if (h === 'eksamen' || h.startsWith('eks/')) { eksamen({ app, S, save, src, openPlate, route, noteBox, noteWire }, h.slice(4)); }
  else home();
  window.scrollTo(0, 0);
}
addEventListener('hashchange', route);
$('#chips').addEventListener('click', e => { if (e.target.closest('.fbk')) feedback(); });
$('#sogBtn').onclick = () => sog();
document.addEventListener('keydown', e => {
  const t = e.target, typing = t.closest?.('input, textarea, select, [contenteditable]');
  if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing && !$('#acc'))) { e.preventDefault(); sog(); }
});
// Sprogvælger i bunden af siden.
$('footer .wrap')?.insertAdjacentHTML('afterbegin', `<label class="sprogv"><span>Sprog · Language</span><select id="sprogV" data-no-t>${SPROG.map(([k, n]) => `<option value="${k}"${k === LANG ? ' selected' : ''}>${n}</option>`).join('')}</select></label>`);
$('#sprogV').onchange = e => saetSprog(e.target.value);
chips(); route(); velkomst();
filIndlaes();
}
