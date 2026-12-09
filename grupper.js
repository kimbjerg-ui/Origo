// Origo · Studiegrupper. Invitationskode, fælles kort og noter, fremgang, quiz-udfordringer og fælles filer (kun tekst).
// Alt ligger i Supabase bag regler, så kun gruppens medlemmer kan se det (supabase/grupper.sql).
// Der deles aldrig fejl, svar, noter eller filer, medmindre den studerende selv trykker «Del».
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const FEJL = { gruppe_ukendt: 'Koden findes ikke. Tjek den, og prøv igen.', gruppe_fuld: 'Gruppen har 12 medlemmer og er fuld.', gruppe_for_mange: 'Du kan højst eje 5 grupper.', gruppe_loft: 'Gruppen har nået sit loft for det her. Slet noget, der ikke bruges.', ai_login: 'Log ind først.', gruppe_ikke_ejer: 'Det kan kun gruppens ejer.' };
const egen = m => Object.assign(new Error(m), { egen: true });
const fejl = e => { if (e?.egen) return e.message; const m = String(e?.message || e || ''); for (const k in FEJL) if (m.includes(k)) return FEJL[k]; return 'Det lykkedes ikke. Tjek din forbindelse, og prøv igen.'; };
const dato = s => new Date(s).toLocaleDateString('da-DK', { day: 'numeric', month: 'short' });
const blan = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
let X, tab = 'oversigt', navne = {};
const FANER = [['oversigt', 'Oversigt'], ['kort', 'Kort og noter'], ['udf', 'Udfordringer'], ['filer', 'Filer']];

// Mine tal: kun disse deles med gruppen
function mitTal() {
  const S = X.S, kap = {};
  X.KAPS.forEach(k => { const n = (X.OB.LEKTIONER[k.id] || []).filter((_, i) => S.done[`${k.id}-${i + 1}`]).length; if (n) kap[k.id] = n; });
  return { streak: X.streak(), xp: S.xp | 0, lektioner: Object.values(S.done || {}).filter(Boolean).length, kort_sat: Object.values(S.cards || {}).filter(c => c.box >= 3).length, kapitler: kap };
}
let sidstSync = 0;
export async function gruppeSync(ctx, tvang) {
  X = ctx; const sb = X.sb(), u = X.user(), ids = X.S.grupper;
  if (!sb || !u || !Array.isArray(ids) || !ids.length || (!tvang && Date.now() - sidstSync < 3 * 60e3)) return;
  sidstSync = Date.now();
  try { const t = mitTal(); for (const id of ids) await sb.from('gruppe_fremgang').upsert({ gruppe_id: id, user_id: u.id, ...t, opdateret: new Date().toISOString() }); } catch (e) { }
}

export async function grupper(ctx, path) {
  X = ctx;
  const sb = X.sb(), u = X.user();
  if (!sb) { X.app.innerHTML = `<div class="grp"><div class="kick">Studiegrupper</div><h1>Studiegrupper</h1><p class="lead">Profiler er ikke slået til endnu, så grupper er ikke tilgængelige.</p></div>`; return; }
  if (!u) {
    X.app.innerHTML = `<div class="grp"><div class="kick">Studiegrupper</div><h1>Studiegrupper</h1><p class="lead">Arbejd sammen med dem, du læser med. I deler kort, noter, filer og quiz-udfordringer og kan se hinandens fremgang.</p><div class="card" style="padding:20px"><p>Du skal være logget ind for at bruge grupper, så gruppen ved, hvem der er hvem.</p><button class="btn acc" id="gLog">Log ind eller opret profil</button></div></div>`;
    X.app.querySelector('#gLog').onclick = () => X.login(); return;
  }
  const id = path.split('/')[0];
  return id ? gruppe(id) : liste();
}

const nytNavn = () => X.S.kaldenavn || (X.user().email || '').split('@')[0].slice(0, 20);

async function liste() {
  X.app.innerHTML = '<div class="grp"><span class="eyebrow">Henter dine grupper …</span></div>';
  const sb = X.sb(), me = X.user().id;
  const { data, error } = await sb.from('gruppe_medlemmer').select('gruppe_id,user_id,kaldenavn,grupper(navn)');
  if (error) { X.app.innerHTML = `<div class="grp"><p>${esc(fejl(error))} Har du kørt filen <code>supabase/grupper.sql</code>?</p></div>`; return; }
  const mine = (data || []).filter(r => r.user_id === me), antal = {};
  (data || []).forEach(r => antal[r.gruppe_id] = (antal[r.gruppe_id] || 0) + 1);
  X.S.grupper = mine.map(r => r.gruppe_id); X.save();
  X.app.innerHTML = `<div class="grp"><div class="kick">Studiegrupper</div><h1>Studiegrupper</h1>
    <p class="lead">Lav en gruppe og del koden med dem, du læser med. I kan lave fælles kort og noter, dele filer som tekst, se hinandens fremgang og udfordre hinanden i quiz.</p>
    <div class="grow"><button class="btn acc" id="gNy">Opret gruppe</button><button class="btn" id="gJoin">Deltag med kode</button></div>
    ${mine.length ? `<div class="ggrid">${mine.map(r => `<a class="card gtile" href="#grupper/${r.gruppe_id}"><b>${esc(r.grupper?.navn || 'Gruppe')}</b><span class="mut">${antal[r.gruppe_id]} ${antal[r.gruppe_id] === 1 ? 'medlem' : 'medlemmer'} · du hedder ${esc(r.kaldenavn || '')}</span></a>`).join('')}</div>` : '<p class="mut" style="margin-top:22px">Du er ikke med i nogen gruppe endnu.</p>'}
    <p class="mut small" style="margin-top:22px">Gruppen ser dit kaldenavn, din streak, dine point og hvor mange lektioner og kort du har klaret. Den ser aldrig dine fejl, svar eller noter, med mindre du selv deler dem. Du kan forlade en gruppe når som helst, så fjernes din fremgang fra den.</p></div>`;
  X.app.querySelector('#gNy').onclick = () => form('Opret gruppe', [['navn', 'Gruppens navn', 'Fx Hold 2 anatomi', 60], ['kald', 'Dit kaldenavn i gruppen', '', 30]], 'Opret', async v => {
    const { data: g, error: e } = await sb.rpc('opret_gruppe', { p_navn: v.navn, p_kaldenavn: v.kald }); if (e) throw e; X.S.kaldenavn = v.kald; X.save(); location.hash = '#grupper/' + g;
  });
  X.app.querySelector('#gJoin').onclick = () => form('Deltag med kode', [['kode', 'Gruppens kode (6 tegn)', 'Fx K7P3XQ', 6], ['kald', 'Dit kaldenavn i gruppen', '', 30]], 'Deltag', async v => {
    const { data: g, error: e } = await sb.rpc('join_gruppe', { p_kode: v.kode, p_kaldenavn: v.kald }); if (e) throw e; X.S.kaldenavn = v.kald; X.save(); location.hash = '#grupper/' + g;
  });
}

// Lille formular i en dialog. felter: [navn, label, placeholder, maxlængde]
function form(titel, felter, knap, send, ekstra = '') {
  const { d, close } = X.dialog(`<form class="mform"><h2>${esc(titel)}</h2>${felter.map(([n, l, p, m, v]) => `<label>${esc(l)}<input name="${n}" maxlength="${m}" placeholder="${esc(p)}" value="${esc(v ?? (n === 'kald' ? nytNavn() : ''))}"${/valgfrit/.test(l) ? '' : ' required'}></label>`).join('')}${ekstra}<div class="accr"><button class="btn acc">${esc(knap)}</button><button class="btn" type="button" data-x>Annullér</button></div><p class="accm" role="status"></p></form>`);
  const F = d.querySelector('form');
  F.onsubmit = async e => {
    e.preventDefault(); const v = Object.fromEntries(new FormData(F)); Object.keys(v).forEach(k => v[k] = String(v[k]).trim());
    const b = F.querySelector('.btn.acc'); b.disabled = true;
    try { await send(v); close(); } catch (er) { console.error(er); d.querySelector('.accm').textContent = fejl(er); b.disabled = false; }
  };
}

async function gruppe(id) {
  const sb = X.sb(), me = X.user().id;
  X.app.innerHTML = '<div class="grp"><span class="eyebrow">Henter gruppen …</span></div>';
  const [g, m] = await Promise.all([sb.from('grupper').select('id,navn,kode,ejer').eq('id', id).maybeSingle(), sb.from('gruppe_medlemmer').select('user_id,kaldenavn,tilsluttet').eq('gruppe_id', id).order('tilsluttet')]);
  if (g.error || !g.data) { X.app.innerHTML = `<div class="grp"><p>Gruppen findes ikke, eller du er ikke med i den. <a href="#grupper">Se dine grupper</a>.</p></div>`; return; }
  const G = g.data, M = m.data || [], ejer = G.ejer === me; navne = Object.fromEntries(M.map(x => [x.user_id, x.kaldenavn]));
  if (!Array.isArray(X.S.grupper) || !X.S.grupper.includes(id)) { X.S.grupper = (X.S.grupper || []).concat(id); X.save(); }
  gruppeSync(X, true);
  X.app.innerHTML = `<div class="grp"><a class="eback" href="#grupper">← Dine grupper</a><div class="kick">Studiegruppe · ${M.length} ${M.length === 1 ? 'medlem' : 'medlemmer'}</div><h1>${esc(G.navn)}</h1>
    <div class="gkode"><span class="mut">Invitationskode</span> <b class="kode">${esc(G.kode)}</b> <button class="pill" id="gKop">Kopiér</button>${ejer ? '<button class="pill" id="gNyK">Lav ny kode</button>' : ''}<span class="mut small">Giv koden til dem, der skal med. Bruges til at deltage under Studiegrupper.</span></div>
    <div class="modes" role="tablist" aria-label="Gruppen">${FANER.map(([k, t]) => `<button class="mode" role="tab" data-f="${k}" aria-pressed="${tab === k}">${t}</button>`).join('')}</div>
    <div id="gBody"></div></div>`;
  X.app.querySelector('#gKop').onclick = async () => { try { await navigator.clipboard.writeText(G.kode); X.toast('Koden er kopieret.'); } catch (e) { X.toast('Kunne ikke kopiere. Skriv koden af.'); } };
  const nk = X.app.querySelector('#gNyK'); if (nk) nk.onclick = async () => { if (!confirm('Den gamle kode holder op med at virke. Medlemmer er stadig med. Lav en ny kode?')) return; const { error } = await sb.rpc('ny_kode', { p_gruppe: id }); if (error) X.toast(fejl(error)); else X.route(); };
  X.app.querySelector('.modes').onclick = e => { const b = e.target.closest('[data-f]'); if (!b) return; tab = b.dataset.f; X.app.querySelectorAll('[data-f]').forEach(x => x.setAttribute('aria-pressed', x === b)); vis(); };
  const body = X.app.querySelector('#gBody');
  const ctx = { G, M, ejer, me, id, sb, body };
  const vis = () => ({ oversigt, kort, udf, filer })[tab](ctx).catch(e => { console.error(e); body.innerHTML = `<p>${esc(fejl(e))}</p>`; });
  vis();
}

// ---------- oversigt ----------
async function oversigt({ G, M, ejer, me, id, sb, body }) {
  const { data } = await sb.from('gruppe_fremgang').select('*').eq('gruppe_id', id);
  const F = Object.fromEntries((data || []).map(x => [x.user_id, x]));
  const alle = X.KAPS.reduce((s, k) => s + (X.OB.LEKTIONER[k.id] || []).length, 0) || 1;
  const rows = M.map(x => ({ x, f: F[x.user_id] || { streak: 0, xp: 0, lektioner: 0, kort_sat: 0, kapitler: {} } })).sort((a, b) => b.f.xp - a.f.xp);
  const sum = rows.reduce((s, r) => ({ l: s.l + r.f.lektioner, xp: s.xp + r.f.xp, k: s.k + r.f.kort_sat }), { l: 0, xp: 0, k: 0 });
  body.innerHTML = `<div class="ovtal"><div class="stat"><b>${sum.l}</b><span>lektioner i alt</span></div><div class="stat"><b>${sum.k}</b><span>kort, der sidder</span></div><div class="stat"><b>${sum.xp}</b><span>point i alt</span></div></div>
    <h2>Medlemmer</h2><div class="gmed">${rows.map(({ x, f }) => `<div class="card gm"><div class="gmh"><b>${esc(x.kaldenavn)}${x.user_id === me ? ' <span class="mut">(dig)</span>' : ''}</b><span class="mut small">${f.streak} ${f.streak === 1 ? 'dag' : 'dage'} i træk · ${f.xp} point</span></div>
      <span class="ebar"><i style="width:${Math.min(100, Math.round(f.lektioner / alle * 100))}%"></i></span>
      <span class="mut small">${f.lektioner} af ${alle} lektioner · ${f.kort_sat} kort sidder${Object.keys(f.kapitler || {}).length ? ' · ' + Object.entries(f.kapitler).map(([k, n]) => `${esc(X.KAP[k]?.titel || k)} ${n}`).join(', ') : ''}</span>
      ${ejer && x.user_id !== me ? `<button class="pill" data-fjern="${x.user_id}">Fjern fra gruppen</button>` : ''}</div>`).join('')}</div>
    <div class="grow" style="margin-top:18px"><button class="pill" id="gNavn">Skift mit kaldenavn</button><button class="pill" id="gForlad">Forlad gruppen</button></div>
    <p class="mut small">Gruppen ser kun kaldenavn, streak, point, antal lektioner og kort. Ikke dine fejl, svar eller noter.</p>`;
  body.querySelector('#gNavn').onclick = () => form('Dit kaldenavn', [['kald', 'Kaldenavn', '', 30]], 'Gem', async v => { const { error } = await sb.from('gruppe_medlemmer').update({ kaldenavn: v.kald }).eq('gruppe_id', id).eq('user_id', me); if (error) throw error; X.S.kaldenavn = v.kald; X.save(); X.route(); });
  body.querySelector('#gForlad').onclick = async () => { if (!confirm('Din fremgang og dine udfordringssvar fjernes fra gruppen. Kort, noter og filer, du har delt, bliver. Forlad gruppen?')) return; const { error } = await sb.rpc('forlad_gruppe', { p_gruppe: id }); if (error) { X.toast(fejl(error)); return; } X.S.grupper = (X.S.grupper || []).filter(x => x !== id); X.save(); location.hash = '#grupper'; };
  body.querySelectorAll('[data-fjern]').forEach(b => b.onclick = async () => { if (!confirm('Fjern medlemmet fra gruppen?')) return; const { error } = await sb.from('gruppe_medlemmer').delete().eq('gruppe_id', id).eq('user_id', b.dataset.fjern); if (error) X.toast(fejl(error)); else X.route(); });
}

// ---------- kort og noter ----------
async function kort({ G, M, ejer, me, id, sb, body }) {
  const { data, error } = await sb.from('gruppe_kort').select('id,forfatter,type,q,a,emne,oprettet').eq('gruppe_id', id).order('oprettet', { ascending: false }).limit(400);
  if (error) throw error;
  const S = X.S; S.gtaget ||= {};
  const L = data || [], nye = L.filter(k => !S.gtaget[k.id]);
  const tag = k => {
    if (k.type === 'kort') S.mine.push({ id: X.newId(), q: k.q, a: k.a, x: 'Fra gruppen ' + G.navn, e: (k.emne || G.navn).slice(0, 60) });
    else if (S.noter.length < 1000) S.noter.push({ id: X.nId(), k: '', g: '', t: k.q, x: k.a, u: Date.now() }); else return false;
    S.gtaget[k.id] = 1; return true;
  };
  body.innerHTML = `<div class="grow"><button class="btn acc" id="kNy">Nyt kort eller note</button><button class="btn" id="kDel">Del fra mine egne</button>${nye.length ? `<button class="btn" id="kAlle">Tilføj alle nye (${nye.length}) til mine</button>` : ''}</div>
    <p class="mut small">Kort, du tilføjer, kommer i din repetition. Noter kommer i dine noter, så tutoren også kan finde dem.</p>
    ${L.length ? `<div class="gliste">${L.map(k => `<div class="card gk"><div class="gkh"><span class="chip">${k.type === 'kort' ? 'Kort' : 'Note'}</span><span class="mut small">${esc(navne[k.forfatter] || 'Tidligere medlem')} · ${dato(k.oprettet)}${k.emne ? ' · ' + esc(k.emne) : ''}</span></div><b>${esc(k.q)}</b><p>${esc(k.a.length > 400 ? k.a.slice(0, 400) + ' …' : k.a)}</p>
      <div class="grow">${S.gtaget[k.id] ? '<span class="mut small">Tilføjet til dine</span>' : `<button class="pill" data-tag="${k.id}">Tilføj til mine</button>`}${k.forfatter === me || ejer ? `<button class="pill" data-slet="${k.id}">Slet</button>` : ''}</div></div>`).join('')}</div>` : '<p class="mut" style="margin-top:18px">Ingen kort eller noter endnu. Lav det første, eller del nogle af dine egne.</p>'}`;
  const ind = async (rows) => { const { error: e } = await sb.from('gruppe_kort').insert(rows.map(r => ({ gruppe_id: id, ...r }))); if (e) throw e; X.route(); };
  body.querySelector('#kNy').onclick = () => form('Nyt kort eller note', [['q', 'Spørgsmål (kort) eller titel (note)', '', 500], ['a', 'Svar eller tekst', '', 4000], ['emne', 'Emne (valgfrit)', 'Fx Kredsløb', 60, '']], 'Del med gruppen', v => ind([{ type: v.type === 'note' ? 'note' : 'kort', q: v.q, a: v.a, emne: v.emne }]),
    `<label>Type<select name="type"><option value="kort">Kort (spørgsmål og svar)</option><option value="note">Note</option></select></label>`);
  body.querySelector('#kDel').onclick = () => {
    const mine = (S.mine || []).filter(m => m.t !== 'quiz' && m.t !== '3d' && m.q && m.a), noter = (S.noter || []).filter(n => n.x);
    if (!mine.length && !noter.length) { X.toast('Du har ingen egne kort eller noter at dele endnu.'); return; }
    const { d, close } = X.dialog(`<form class="mform"><h2>Del fra dine egne</h2><p class="mut small">Kun det, du vælger her, deles med gruppen.</p><div class="gvalg">${mine.slice(0, 60).map((m, i) => `<label class="chk"><input type="checkbox" name="k" value="${i}"> <span><b>Kort:</b> ${esc(m.q.slice(0, 80))}</span></label>`).join('')}${noter.slice(0, 60).map((n, i) => `<label class="chk"><input type="checkbox" name="n" value="${i}"> <span><b>Note:</b> ${esc((n.t || n.x).slice(0, 80))}</span></label>`).join('')}</div><div class="accr"><button class="btn acc">Del de valgte</button><button class="btn" type="button" data-x>Annullér</button></div><p class="accm" role="status"></p></form>`);
    const F = d.querySelector('form'); F.onsubmit = async e => {
      e.preventDefault(); const D = new FormData(F);
      const rows = [...D.getAll('k').map(i => ({ type: 'kort', q: mine[+i].q.slice(0, 500), a: String(mine[+i].a).slice(0, 4000), emne: (mine[+i].e || '').slice(0, 60) })), ...D.getAll('n').map(i => ({ type: 'note', q: (noter[+i].t || 'Note').slice(0, 500), a: noter[+i].x.slice(0, 4000), emne: '' }))];
      if (!rows.length) { d.querySelector('.accm').textContent = 'Vælg mindst ét.'; return; }
      try { await ind(rows); close(); } catch (er) { d.querySelector('.accm').textContent = fejl(er); }
    };
  };
  const al = body.querySelector('#kAlle'); if (al) al.onclick = () => { let n = 0; nye.forEach(k => { if (tag(k)) n++; }); X.save(); X.toast(`${n} tilføjet til dine kort og noter.`); X.route(); };
  body.querySelectorAll('[data-tag]').forEach(b => b.onclick = () => { const k = L.find(x => x.id === b.dataset.tag); if (k && tag(k)) { X.save(); X.toast('Tilføjet.'); X.route(); } else X.toast('Du har nået loftet for noter.'); });
  body.querySelectorAll('[data-slet]').forEach(b => b.onclick = async () => { if (!confirm('Slet fra gruppen? Kopier hos medlemmer bliver.')) return; const { error: e } = await sb.from('gruppe_kort').delete().eq('id', b.dataset.slet); if (e) X.toast(fejl(e)); else X.route(); });
}

// ---------- udfordringer ----------
async function udf({ G, M, ejer, me, id, sb, body }) {
  const [u, s] = await Promise.all([sb.from('gruppe_udfordringer').select('id,af,titel,spm,oprettet').eq('gruppe_id', id).order('oprettet', { ascending: false }).limit(30), sb.from('gruppe_svar').select('udfordring_id,user_id,point,antal').eq('gruppe_id', id)]);
  if (u.error) throw u.error;
  const U = u.data || [], Sv = s.data || [];
  body.innerHTML = `<div class="grow"><button class="btn acc" id="uNy">Ny udfordring</button></div><p class="mut small">Alle i gruppen svarer på de samme spørgsmål, fra Origos egne lektionsquizzer. Hver kan svare én gang.</p>
    ${U.length ? U.map(x => { const r = Sv.filter(y => y.udfordring_id === x.id).sort((a, b) => b.point - a.point), mit = r.find(y => y.user_id === me);
      return `<div class="card gk"><div class="gkh"><span class="chip">${x.spm.length} spørgsmål</span><span class="mut small">${esc(navne[x.af] || 'Tidligere medlem')} · ${dato(x.oprettet)}</span></div><b>${esc(x.titel)}</b>
      ${r.length ? `<ol class="gtop">${r.map(y => `<li>${esc(navne[y.user_id] || 'Tidligere medlem')}${y.user_id === me ? ' (dig)' : ''}: <b>${y.point}</b> af ${y.antal}</li>`).join('')}</ol>` : '<p class="mut small">Ingen har svaret endnu.</p>'}
      <div class="grow">${mit ? '<span class="mut small">Du har svaret.</span>' : `<button class="btn acc sm" data-tag="${x.id}">Tag udfordringen</button>`}${x.af === me || ejer ? `<button class="pill" data-slet="${x.id}">Slet</button>` : ''}</div></div>`; }).join('') : '<p class="mut" style="margin-top:18px">Ingen udfordringer endnu.</p>'}`;
  body.querySelector('#uNy').onclick = () => {
    const kaps = X.KAPS.filter(k => X.kapSyn(k) && (X.OB.LEKTIONER[k.id] || []).some(l => (l.quiz || []).length));
    form('Ny udfordring', [], 'Lav udfordringen', async v => {
      const valgt = v.kap === 'alt' ? kaps : kaps.filter(k => k.id === v.kap), pool = valgt.flatMap(k => X.OB.LEKTIONER[k.id].flatMap(l => (l.quiz || []).map(z => ({ q: z.q, a: z.a, r: z.r, x: z.x || '' }))));
      const sp = blan(pool).slice(0, +v.n); if (!sp.length) throw egen('Der er ingen quizspørgsmål i det emne.');
      const titel = (v.kap === 'alt' ? 'Blandet' : valgt[0].titel) + ' · ' + sp.length + ' spørgsmål';
      const { error } = await sb.from('gruppe_udfordringer').insert({ gruppe_id: id, titel, spm: sp.map(z => ({ q: String(z.q).slice(0, 300), a: z.a.map(t => String(t).slice(0, 200)), r: z.r, x: String(z.x).slice(0, 300) })) }); if (error) throw error; X.route();
    }, `<label>Emne<select name="kap"><option value="alt">Alle emner</option>${kaps.map(k => `<option value="${esc(k.id)}">${esc(k.titel)}</option>`).join('')}</select></label><label>Antal spørgsmål<select name="n"><option>5</option><option selected>8</option><option>10</option><option>15</option></select></label>`);
  };
  body.querySelectorAll('[data-tag]').forEach(b => b.onclick = () => tagUdf(U.find(x => x.id === b.dataset.tag), sb, id));
  body.querySelectorAll('[data-slet]').forEach(b => b.onclick = async () => { if (!confirm('Slet udfordringen og dens resultater?')) return; const { error } = await sb.from('gruppe_udfordringer').delete().eq('id', b.dataset.slet); if (error) X.toast(fejl(error)); else X.route(); });
}
function tagUdf(u, sb, gid) {
  if (!u) return;
  const sp = u.spm.map(z => ({ ...z, v: blan(z.a.map((t, i) => ({ t, ok: i === z.r }))) }));
  let i = 0, ok = 0;
  const { d, close } = X.dialog('<div class="mform gq"></div>');
  const W = d.querySelector('.gq'), tegn = () => {
    const z = sp[i];
    W.innerHTML = `<div class="eyebrow">Spørgsmål ${i + 1} af ${sp.length}</div><h2>${esc(z.q)}</h2><div class="topt">${z.v.map((v, j) => `<button class="mode" data-j="${j}">${esc(v.t)}</button>`).join('')}</div><div class="tfb"></div>`;
    W.onclick = e => {
      const b = e.target.closest('[data-j]'); if (!b || W.dataset.d == i) return; W.dataset.d = i;
      const v = z.v[+b.dataset.j]; if (v.ok) ok++; b.classList.add(v.ok ? 'ok' : 'bad'); W.querySelectorAll('[data-j]').forEach((x, j) => { if (z.v[j].ok) x.classList.add('ok'); x.disabled = true; });
      W.querySelector('.tfb').innerHTML = `<p><b>${v.ok ? 'Rigtigt.' : 'Ikke helt.'}</b> ${esc(z.x)}</p><button class="btn acc" id="gN">${i + 1 < sp.length ? 'Næste' : 'Se resultat'}</button>`;
      W.querySelector('#gN').onclick = async () => {
        if (++i < sp.length) { tegn(); return; }
        W.innerHTML = '<p>Gemmer dit resultat …</p>';
        const { error } = await sb.from('gruppe_svar').insert({ udfordring_id: u.id, gruppe_id: gid, point: ok, antal: sp.length });
        X.touch(ok * 2); close(); X.toast(error ? fejl(error) : `Du fik ${ok} af ${sp.length} rigtige.`); X.route();
      };
    };
  };
  tegn();
}

// ---------- filer ----------
async function filer({ G, M, ejer, me, id, sb, body }) {
  const { data, error } = await sb.from('gruppe_filer').select('id,delt_af,navn,fil,antal,oprettet').eq('gruppe_id', id).order('oprettet', { ascending: false });
  if (error) throw error;
  const L = data || [];
  body.innerHTML = `<div class="grow"><button class="btn acc" id="fDel">Del en af mine filer</button></div>
    <p class="mut small"><b>Kun teksten deles</b>, aldrig billederne. Del kun materiale, du har lov til at dele. Underviserens slides og bøger er ofte beskyttet af ophavsret, så tjek med din uddannelse, før du deler dem.</p>
    ${L.length ? `<div class="gliste">${L.map(f => `<div class="card gk"><div class="gkh"><span class="chip">${f.antal} sider</span><span class="mut small">${esc(navne[f.delt_af] || 'Tidligere medlem')} · ${dato(f.oprettet)}</span></div><b>${esc(f.navn)}</b><span class="mut small">${esc(f.fil)}</span>
      <div class="grow"><button class="pill" data-se="${f.id}">Se teksten</button><button class="pill" data-hent="${f.id}">Tilføj til mine filer</button>${f.delt_af === me || ejer ? `<button class="pill" data-slet="${f.id}">Fjern</button>` : ''}</div></div>`).join('')}</div>` : '<p class="mut" style="margin-top:18px">Ingen delte filer endnu.</p>'}`;
  const hentF = async fid => { const { data: r, error: e } = await sb.from('gruppe_filer').select('navn,fil,data').eq('id', fid).single(); if (e) throw e; return r; };
  body.querySelector('#fDel').onclick = () => {
    const mine = X.filMeta().filter(f => !f.bil);
    if (!mine.length) { X.toast('Du har ingen filer at dele. Læg en PowerPoint, Word eller PDF ind under Mit stof først.'); return; }
    form('Del en fil med gruppen', [], 'Del teksten', async v => {
      if (!v.ok) throw egen('Sæt kryds ved, at du må dele filen.');
      const f = await X.filTekst(v.fil); if (!f) throw egen('Filen blev ikke fundet.');
      const data = { typ: f.typ, slides: f.slides.map(s => ({ nr: s.nr, t: s.t, l: s.l, n: s.n })) };
      if (JSON.stringify(data).length > 2.5e6) throw egen('Filen er for stor til at dele som tekst.');
      const { error: e } = await sb.from('gruppe_filer').insert({ gruppe_id: id, navn: f.navn, fil: f.fil, antal: data.slides.length, data }); if (e) throw e; X.route();
    }, `<label>Fil<select name="fil">${mine.map(f => `<option value="${esc(f.id)}">${esc(f.navn)}</option>`).join('')}</select></label><label class="chk"><input type="checkbox" name="ok" value="1"> <span>Jeg må dele denne fil med gruppen, og jeg ved, at kun teksten deles.</span></label>`);
  };
  body.querySelectorAll('[data-se]').forEach(b => b.onclick = async () => {
    try { const r = await hentF(b.dataset.se), sl = r.data.slides || [];
      X.dialog(`<div class="mform"><h2>${esc(r.navn)}</h2><div class="gtxt">${sl.map(s => `<details><summary>${s.nr}. ${esc(s.t || 'Uden titel')}</summary>${(s.l || []).map(x => `<p>${esc(x)}</p>`).join('')}${s.n ? `<p class="mut">${esc(s.n)}</p>` : ''}</details>`).join('')}</div><div class="accr"><button class="btn" data-x>Luk</button></div></div>`); } catch (e) { X.toast(fejl(e)); }
  });
  body.querySelectorAll('[data-hent]').forEach(b => b.onclick = async () => {
    try { const r = await hentF(b.dataset.hent); await X.filTilfoej({ navn: r.navn, fil: r.fil, typ: r.data.typ || 'pptx', slides: r.data.slides || [] }); X.toast('Filen ligger nu under Mit stof, kun som tekst.'); } catch (e) { X.toast(fejl(e)); }
  });
  body.querySelectorAll('[data-slet]').forEach(b => b.onclick = async () => { if (!confirm('Fjern filen fra gruppen? Kopier hos medlemmer bliver.')) return; const { error: e } = await sb.from('gruppe_filer').delete().eq('id', b.dataset.slet); if (e) X.toast(fejl(e)); else X.route(); });
}
