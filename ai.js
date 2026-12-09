// Origo · fælles AI-service.
// Én tutor, flere motorer. Alle motorer får de samme kilder og svarer kun ud fra dem.
// Motoren "kilde" bruger ingen AI-model: den finder og citerer passager fra Origos eget indhold og brugerens noter.
// Senere motorer (WebLLM i browseren, cloud via server) registreres i ENGINES med samme grænseflade.

const STOP = new Set(('og i at er det en et til af på med for som den de der om hvad hvordan hvorfor hvilke hvilken hvilket forklar forklare fortæl kan du mig jeg ikke har fra ved skal vil så men eller sig man også når hvor være bliver blive redegør gennemgå beskriv mellem hos over under efter før mod lidt meget alle andre nogle denne dette disse hvis sin sit deres udspring udspringet hæfte hæfter hæftet funktion funktionen innervation innervationen betydning rolle formål definition forskel forskellen forskelle sammenhæng sammenhængen sammenlign eksempel eksempler nævn virker virke virkning bruges bruger betyder hedder ligger findes giver sker hænger vores dig os jer var blev været bliver the a an of to and is are what how why explain describe tell me about in on for with').split(' '));
const SUF = ['ernes', 'erne', 'ende', 'ets', 'ens', 'ers', 'er', 'en', 'et', 'es', 'e', 's'];
export const stam = w => { if (/^fibre(ne)?$/.test(w)) return 'fiber'; for (let n = 0; n < 2; n++) { const s = SUF.find(x => w.length - x.length >= 3 && w.endsWith(x)); if (!s) break; w = w.slice(0, -s.length); } return w; };
export const ord = t => (String(t).toLowerCase().match(/[a-zæøåäöüé0-9]+/g) || []).filter(w => w.length > 1 && !STOP.has(w)).map(stam);

const div = typeof document !== 'undefined' ? document.createElement('div') : null;
export const rens = h => {
  const s = String(h ?? '').replace(/<\/(p|li|h\d|tr)>|<br\s*\/?>/gi, '$& ').replace(/<li>/gi, ' • ');
  if (div) { div.innerHTML = s; return div.textContent.replace(/\s+/g, ' ').trim(); }
  return s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
};
export const saetninger = t => rens(t).split(/(?<=[.!?:])\s+(?=[A-ZÆØÅ0-9•(])/).map(s => s.trim()).filter(s => s.length > 12);

// ---------- indeks ----------
// En passage: { id, kilde ('lek' | 'eks' | 'note'), kap, titel, sted, href, tekst, quiz[] }
const nyQuiz = (q, rigtig, forkerte, x) => ({ q, rigtig, forkerte, x });
export function byggIndeks({ OB, S, visKap = () => true, medForel = false, noteHref = k => '#noter', filer = [] }) {
  const P = [];
  const add = p => { p.tekst = rens(p.tekst); if (p.tekst.length > 20) { p.id = P.length; p.ord = ord(p.titel + ' ' + p.tekst); p.tf = new Map(); p.ord.forEach(w => p.tf.set(w, (p.tf.get(w) || 0) + 1)); p.titelOrd = new Set(ord(p.titel)); P.push(p); } };
  for (const k of OB.KAPITLER || []) {
    const L = OB.LEKTIONER?.[k.id]; if (!L || !k.klar || !visKap(k)) continue;
    L.forEach((l, i) => {
      const href = `#${k.id}-${i + 1}`, quiz = (l.quiz || []).map(z => nyQuiz(z.q, z.a[z.r], z.a.filter((_, j) => j !== z.r), z.x));
      const base = { kilde: 'lek', kap: k.id, sted: `${k.titel} · ${l.titel}`, href, quiz };
      add({ ...base, titel: l.titel, tekst: l.intro || '' });
      (l.afsnit || []).forEach(a => add({ ...base, titel: `${l.titel} · ${a.h}`, tekst: a.p }));
      if (l.klinik) add({ ...base, titel: `${l.titel} · Klinik`, tekst: l.klinik });
    });
  }
  for (const it of OB.EKS?.EX || []) {
    if (it.type === 'Forel' && !medForel) continue;
    const href = '#eks/' + it.id, quiz = (it.quiz || []).map(z => nyQuiz(z[0], z[1], z[2], z[3]));
    const base = { kilde: 'eks', kap: 'eksamen', sted: `Eksamen · ${it.titel}`, href, quiz, spm: it };
    (it.svar || []).forEach(([h, p]) => add({ ...base, titel: `${it.titel} · ${h}`, tekst: p }));
    if (it.praksis) add({ ...base, titel: `${it.titel} · I praksis`, tekst: it.praksis });
  }
  for (const n of (S.noter || [])) if (n.t || n.x) add({ kilde: 'note', kap: 'noter', titel: n.t || 'Note', sted: 'Mine noter · ' + (n.t || 'Note'), href: noteHref(n.k || ''), tekst: n.x || '', quiz: [] });
  for (const f of filer) for (const s of f.s) add({ kilde: 'fil', kap: 'filer', titel: `${f.navn} · ${s.t || (f.typ === 'pdf' ? 'Side ' : f.typ === 'docx' ? 'Afsnit ' : 'Slide ') + s.nr}`, sted: `${f.navn} · ${f.typ === 'pdf' ? 'side' : f.typ === 'docx' ? 'afsnit' : 'slide'} ${s.nr}`, href: `#filer/${f.id}/${s.nr}`, tekst: s.x || '', quiz: [] });
  const N = P.length, df = new Map(), vocab = new Set();
  P.forEach(p => new Set(p.ord).forEach(w => { df.set(w, (df.get(w) || 0) + 1); vocab.add(w); }));
  const gns = P.reduce((a, p) => a + p.ord.length, 0) / (N || 1);
  return { P, N, df, gns, vocab: [...vocab] };
}

// BM25 med delvis match på sammensatte ord (fx "hjerte" i "hjertemuskulatur").
export function soeg(ix, spm, { kap = 'alt', max = 5 } = {}) {
  const q = [...new Set(ord(spm))]; if (!q.length) return { q, hits: [] };
  const k1 = 1.4, b = .75, hits = [];
  for (const p of ix.P) {
    if (kap !== 'alt' && p.kap !== kap) continue;
    let s = 0, dækket = 0;
    for (const w of q) {
      let tf = p.tf.get(w) || 0, df = ix.df.get(w) || 0;
      if (!tf && w.length >= 5) { for (const [t, c] of p.tf) if (t.includes(w) || (t.length >= 7 && w.includes(t))) tf += c * .5; df = df || 1; }
      if (!tf) continue; dækket++;
      const idf = Math.log(1 + (ix.N - df + .5) / (df + .5));
      s += idf * tf * (k1 + 1) / (tf + k1 * (1 - b + b * p.ord.length / ix.gns));
      if (p.titelOrd.has(w)) s += idf * .8; else if (w.length >= 4 && [...p.titelOrd].some(t => t.includes(w))) s += idf * .5;
    }
    if (s > 0) hits.push({ p, s: s * (.6 + .4 * dækket / q.length), dækket });
  }
  hits.sort((a, b) => b.s - a.s);
  const mangler = q.filter(w => !ix.df.has(w) && !(w.length >= 4 && ix.vocab.some(t => t.includes(w) || (t.length >= 7 && w.includes(t)))));
  return { q, mangler, hits: hits.slice(0, max) };
}

// Hvor sikre er vi på, at kilderne handler om spørgsmålet? 'ingen' | 'svag' | 'god'
export const sikkerhed = ({ q, hits, mangler = [] }) => {
  if (!hits.length || mangler.some(w => w.length >= 6)) return 'ingen';
  const h = hits[0];
  if (h.dækket / q.length < .5 || h.s < 2.2) return h.dækket >= 1 && h.s >= 1.2 ? 'svag' : 'ingen';
  return 'god';
};

// ---------- motorer ----------
const bedste = (p, q, n) => saetninger(p.tekst)
  .map((t, i) => { const o = new Set(ord(t)); let m = 0; for (const w of q) { if (o.has(w)) m += 1; else if (w.length >= 5 && [...o].some(x => x.includes(w))) m += .5; } return { t, i, m: m + (i === 0 ? .4 : 0) }; })
  .sort((a, b) => b.m - a.m).slice(0, n).sort((a, b) => a.i - b.i);

// Motoren uden AI-model. Svarer kun med sætninger fra kilderne og angiver hvilken.
const kilde = {
  id: 'kilde', navn: 'Kilder (uden AI-model)', gratis: true,
  tilgaengelig: () => true,
  async svar({ res, niveau }) {
    const { q, hits } = res, blokke = [], brugt = [];
    const antalP = niveau === 'kort' ? 1 : niveau === 'grundigt' ? 3 : 4, perP = niveau === 'kort' ? 2 : 3;
    // undgå flere passager fra samme side
    const set = new Set();
    const top = hits[0]?.s || 0;
    for (const h of hits) { if (brugt.length >= antalP || h.s < .6 * top) break; if (brugt.length && h.dækket < Math.ceil(q.length * .5)) continue; const k = h.p.href + h.p.kilde; if (niveau !== 'kort' && set.has(k) && brugt.length >= 2) continue; set.add(k); brugt.push(h.p); }
    brugt.forEach((p, i) => { const s = bedste(p, q, perP); if (s.length) blokke.push({ n: i + 1, titel: p.titel, tekst: s.map(x => x.t).join(' ') }); });
    let disposition = null;
    if (niveau === 'eksamen') { const e = brugt.find(p => p.spm); if (e) disposition = { titel: e.spm.titel, q: e.spm.q, punkter: e.spm.keys || [] }; }
    return { blokke, kilder: brugt, disposition };
  }
};
export const ENGINES = { kilde };

// Streng instruktion til motorer med sprogmodel (WebLLM / cloud). Kilderne er det eneste faglige grundlag.
export function byggPrompt({ spm, kilder, niveau, sprog = 'da' }) {
  const niv = { kort: 'Svar kort, højst fire sætninger.', grundigt: 'Forklar grundigt og i en logisk rækkefølge.', eksamen: 'Svar på eksamensniveau med en tydelig disposition og korrekt fagsprog.' }[niveau] || '';
  const sys = [
    sprog === 'en' ? 'You are the Origo study tutor for health-care students. Answer in English.' : 'Du er Origos studiehjælper for sundhedsstuderende. Svar på dansk.',
    'Brug UDELUKKENDE de nummererede kilder nedenfor. Brug ikke din egen viden, og tilføj ingen fakta, der ikke står i kilderne.',
    'Angiv kilden efter hver påstand, fx [1]. Står svaret ikke i kilderne, skal du svare præcis: "Det står ikke i dit materiale."',
    'Er du usikker, så sig det. Stil til sidst ét opfølgende spørgsmål til den studerende.', niv
  ].join('\n');
  const ctx = kilder.map((p, i) => `[${i + 1}] ${p.sted}\n${p.tekst}`).join('\n\n');
  return [{ role: 'system', content: sys }, { role: 'user', content: `Kilder:\n${ctx}\n\nSpørgsmål: ${spm}` }];
}

// Tjekker, at et modelsvar kun citerer kilder, der findes.
export const tjekCitater = (tekst, antal) => { const n = [...String(tekst).matchAll(/\[(\d+)\]/g)].map(m => +m[1]); return n.length > 0 && n.every(x => x >= 1 && x <= antal); };

export async function spoerg({ ix, spm, kap, niveau, motor = 'kilde' }) {
  const res = soeg(ix, spm, { kap, max: 6 }), sik = sikkerhed(res);
  if (sik === 'ingen') return { sik, naerme: res.hits.slice(0, 3).map(h => h.p), blokke: [], kilder: [] };
  const m = ENGINES[motor] || ENGINES.kilde;
  const svar = await m.svar({ res, niveau, spm });
  return { sik, motor: m.id, ...svar };
}

// Et opfølgende spørgsmål fra kilderne (kvalitetssikret quiz), blandet i tilfældig rækkefølge.
export function opfoelgning(kilder, brugt = new Set()) {
  for (const p of kilder) for (const z of p.quiz || []) {
    if (brugt.has(z.q)) continue;
    const alle = [z.rigtig, ...z.forkerte].map((t, i) => ({ t, ok: i === 0 })).sort(() => Math.random() - .5);
    return { q: z.q, valg: alle, x: z.x, kilde: p };
  }
  return null;
}
