// Origo · Egne filer: PowerPoint og PDF, som den studerende selv lægger ind.
// Filerne læses i browseren og gemmes kun på denne enhed (IndexedDB). Intet sendes til en server.
// PowerPoint (.pptx): tekst, billeder og underviserens noter pr. slide. PDF: hver side som billede plus teksten.
const PDFJS = new URL('vendor/pdfjs/', document.baseURI).href; // pdf.js 6.5.438 (Apache 2.0), hostet her
const JSZIP = 'vendor/jszip.min.js?v=39'; // JSZip 3.10.2 (MIT), samme fil som fra npm, nu hostet her
const TV = new URL('vendor/tesseract/', document.baseURI).href; // tesseract.js 5.1.1 og sprogdata (Apache 2.0), hostet her
const TESS = TV + 'tesseract.min.js';
const MAX_MB = 150, MAX_SIDER = 400, MAX_BILLEDER = 40;
const BILL_EXT = ['png', 'jpg', 'jpeg', 'webp'];
let X; // kontekst fra app.js
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ---------- lager ----------
function db() {
  return db.p ||= new Promise((ok, fejl) => {
    const r = indexedDB.open('origo-filer', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('filer', { keyPath: 'id' });
    r.onsuccess = () => ok(r.result); r.onerror = () => { db.p = null; fejl(r.error); };
  });
}
async function tx(mode, fn) {
  const d = await db();
  return new Promise((ok, fejl) => { const t = d.transaction('filer', mode), r = fn(t.objectStore('filer')); t.oncomplete = () => ok(r && r.result); t.onerror = t.onabort = () => fejl(t.error); });
}
const hent = id => tx('readonly', s => s.get(id));
const gem = f => tx('readwrite', s => s.put(f));
const fjern = id => tx('readwrite', s => s.delete(id));

// Oversigt uden billeder, til lister og søgning. Opdateres efter hver ændring.
let META = [];
const metaOf = f => ({ fra: f.fra || '', bil: !!f.bil, id: f.id, navn: f.navn, fil: f.fil, typ: f.typ, u: f.u, sky: !!f.sky, kunTekst: !!f.kunTekst, antal: f.slides.length, s: f.slides.map(s => ({ nr: s.nr, t: s.t, x: [s.t, ...s.l, s.n].filter(Boolean).join(' ') })) });
export const filMeta = () => META;
// Til studiegrupper: filens tekst uden billeder, og en tekstkopi fra gruppen.
export async function filTekst(id) { const f = await hent(id); return f && { navn: f.navn, fil: f.fil, typ: f.typ, slides: f.slides.map(s => ({ nr: s.nr, t: s.t || '', l: s.l || [], n: s.n || '' })) }; }
export async function filTilfoej(o) {
  const f = { id: 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), navn: String(o.navn).slice(0, 200), fil: String(o.fil).slice(0, 300), typ: ['pdf', 'pptx', 'docx'].includes(o.typ) ? o.typ : 'pptx', u: Date.now(), kunTekst: true, fra: 'gruppe', slides: (o.slides || []).slice(0, 2000).map((s, i) => ({ nr: s.nr || i + 1, t: String(s.t || '').slice(0, 200), l: (s.l || []).map(x => String(x).slice(0, 2000)), n: String(s.n || '').slice(0, 4000), b: [] })), media: {} };
  await gem(f); await filIndlaes(); return f;
}
export async function filIndlaes() {
  try { META = (await tx('readonly', s => s.getAll())).map(metaOf).sort((a, b) => b.u - a.u); } catch (e) { META = []; }
  return META;
}

// ---------- profilen ----------
// Er man logget ind, gemmes teksten fra hver fil også på profilen (tabellen filer i Supabase), aldrig billederne.
// Så dukker filen op på ens andre enheder som tekst. Højst 25 MB pr. bruger; loftet håndhæves også i databasen.
export const KVOTE = 25 * 1024 * 1024;
let SKY = null, BRUGT = null;
export function filSky(sb, uid) { SKY = sb && uid ? { sb, uid } : null; BRUGT = null; }
const tekstUdgave = f => f.slides.map(s => ({ nr: s.nr, t: s.t, l: s.l, n: s.n }));
async function op(f) {
  if (!SKY) return 'ude';
  const { error } = await SKY.sb.from('filer').upsert({ user_id: SKY.uid, id: f.id, navn: f.navn, fil: f.fil, typ: f.typ, antal: f.slides.length, data: tekstUdgave(f) });
  if (error) return /origo_kvote/.test(error.message) ? 'fuld' : 'fejl';
  if (!f.sky) { f.sky = true; f.uid = SKY.uid; await gem(f); }
  return 'ok';
}
async function brugt() {
  const { data, error } = await SKY.sb.from('filer').select('bytes');
  if (!error) BRUGT = data.reduce((a, r) => a + r.bytes, 0);
}
export async function filSync() {
  if (!SKY || filSync.p) return filSync.p;
  return filSync.p = (async () => {
    try {
      const uid = SKY.uid, { data: rows, error } = await SKY.sb.from('filer').select('id,navn,updated_at');
      if (error) throw error;
      const lokale = await tx('readonly', s => s.getAll()), L = Object.fromEntries(lokale.map(f => [f.id, f])), R = new Map(rows.map(r => [r.id, r]));
      const nye = rows.filter(r => !L[r.id]).map(r => r.id);
      for (let i = 0; i < nye.length; i += 10) {
        const { data: fulde, error: e2 } = await SKY.sb.from('filer').select('id,navn,fil,typ,data,updated_at').in('id', nye.slice(i, i + 10));
        if (e2) throw e2;
        for (const r of fulde) await gem({ id: r.id, navn: r.navn, fil: r.fil, typ: r.typ, u: Date.parse(r.updated_at), slides: r.data.map(x => ({ nr: x.nr, t: x.t || '', l: x.l || [], n: x.n || '', b: [] })), media: {}, sky: true, uid, kunTekst: true });
      }
      for (const f of lokale) {
        const r = R.get(f.id);
        if (f.sky && f.uid === uid && !r) await fjern(f.id); // slettet på en anden enhed
        else if (r && f.navn !== r.navn) { f.navn = r.navn; await gem(f); }
      }
      for (const f of lokale) if (!f.sky && !f.kunTekst && (await op(f)) === 'fuld') break;
      await brugt();
    } catch (e) { /* uden net: filerne på enheden virker stadig */ }
    finally { filSync.p = null; await filIndlaes(); }
  })();
}
// Ved log ud fjernes de filer, der ligger på profilen, fra enheden. De hentes igen ved næste login.
export async function filLogUd() {
  try { for (const f of await tx('readonly', s => s.getAll())) if (f.sky) await fjern(f.id); } catch (e) { }
}

// ---------- indlæsning af filer ----------
const script = src => new Promise((ok, fejl) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => fejl(new Error('net')); document.head.append(s); });
const tekstAf = el => [...el.getElementsByTagNameNS('*', 't')].map(t => t.textContent).join('');
const normSti = (base, mål) => {
  if (mål.startsWith('/')) return mål.slice(1);
  const dele = base.split('/').slice(0, -1);
  for (const d of mål.split('/')) d === '..' ? dele.pop() : d !== '.' && dele.push(d);
  return dele.join('/');
};
const BILLED = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp', bmp: 'image/bmp', svg: 'image/svg+xml' };
// Store billeder skaleres ned, så en hel forelæsning ikke fylder for meget på telefonen.
async function mindre(blob, max = 1600) {
  if (blob.size < 400e3 || blob.type === 'image/svg+xml' || blob.type === 'image/gif') return blob;
  try {
    const bm = await createImageBitmap(blob), k = Math.min(1, max / Math.max(bm.width, bm.height));
    const c = document.createElement('canvas'); c.width = Math.round(bm.width * k); c.height = Math.round(bm.height * k);
    const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(bm, 0, 0, c.width, c.height);
    const ny = await new Promise(ok => c.toBlob(ok, 'image/jpeg', 0.85));
    return ny && ny.size < blob.size ? ny : blob;
  } catch (e) { return blob; }
}

async function laesPptx(buf, vis) {
  if (!window.JSZip) await script(JSZIP);
  const zip = await window.JSZip.loadAsync(buf);
  const xml = async p => { const f = zip.file(p); return f ? new DOMParser().parseFromString(await f.async('string'), 'application/xml') : null; };
  const rels = async p => {
    const i = p.lastIndexOf('/'), d = await xml(`${p.slice(0, i)}/_rels/${p.slice(i + 1)}.rels`), m = {};
    if (d) for (const r of d.getElementsByTagName('Relationship')) if (r.getAttribute('TargetMode') !== 'External') m[r.getAttribute('Id')] = { t: r.getAttribute('Type') || '', til: normSti(p, r.getAttribute('Target')) };
    return m;
  };
  const pres = await xml('ppt/presentation.xml');
  if (!pres) throw new Error('format');
  const pr = await rels('ppt/presentation.xml');
  const stier = [...pres.getElementsByTagNameNS('*', 'sldId')].map(e => pr[e.getAttribute('r:id')]?.til).filter(Boolean);
  const slides = [], brug = {};
  for (const [i, sti] of stier.entries()) {
    vis(`Læser slide ${i + 1} af ${stier.length} …`);
    const d = await xml(sti), r = await rels(sti); if (!d) continue;
    let t = ''; const l = [], iTabel = new Set();
    for (const tbl of d.getElementsByTagNameNS('*', 'tbl')) for (const tr of tbl.getElementsByTagNameNS('*', 'tr')) {
      const celler = [...tr.getElementsByTagNameNS('*', 'tc')].map(tc => { [...tc.getElementsByTagNameNS('*', 'p')].forEach(p => iTabel.add(p)); return [...tc.getElementsByTagNameNS('*', 'p')].map(tekstAf).join(' ').trim(); });
      if (celler.some(Boolean)) l.push(celler.join(' | '));
    }
    const tabelLinjer = l.splice(0);
    for (const sp of d.getElementsByTagNameNS('*', 'sp')) {
      const ph = sp.getElementsByTagNameNS('*', 'ph')[0], typ = ph?.getAttribute('type') || '';
      if (['sldNum', 'dt', 'ftr'].includes(typ)) continue;
      const linjer = [...sp.getElementsByTagNameNS('*', 'p')].filter(p => !iTabel.has(p)).map(p => tekstAf(p).trim()).filter(Boolean);
      if (!linjer.length) continue;
      if (!t && (typ === 'title' || typ === 'ctrTitle')) { t = linjer.join(' '); continue; }
      l.push(...linjer);
    }
    l.push(...tabelLinjer);
    if (!t && l.length) t = l.shift();
    const billeder = [];
    for (const x of Object.values(r)) {
      if (x.t.endsWith('/image')) { const ext = x.til.split('.').pop().toLowerCase(); if (BILLED[ext] && zip.file(x.til) && !billeder.includes(x.til)) billeder.push(x.til); }
    }
    let n = '';
    const ns = Object.values(r).find(x => x.t.endsWith('/notesSlide'));
    if (ns) { const nd = await xml(ns.til); if (nd) n = [...nd.getElementsByTagNameNS('*', 'sp')].filter(sp => sp.getElementsByTagNameNS('*', 'ph')[0]?.getAttribute('type') === 'body').flatMap(sp => [...sp.getElementsByTagNameNS('*', 'p')].map(p => tekstAf(p).trim())).filter(Boolean).join('\n'); }
    billeder.forEach(b => brug[b] = (brug[b] || 0) + 1);
    slides.push({ nr: i + 1, t: t.slice(0, 200), l, n, b: billeder });
  }
  // Et billede på næsten alle slides er et logo eller en baggrund: det springes over.
  const logo = new Set(Object.entries(brug).filter(([, c]) => slides.length >= 4 && c >= slides.length * 0.6).map(([b]) => b));
  const media = {};
  let k = 0; const alleB = Object.keys(brug).filter(b => !logo.has(b));
  for (const b of alleB) {
    vis(`Gemmer billeder ${++k} af ${alleB.length} …`);
    const ext = b.split('.').pop().toLowerCase();
    media[b] = await mindre(new Blob([await zip.file(b).async('uint8array')], { type: BILLED[ext] }));
  }
  slides.forEach(s => s.b = s.b.filter(b => media[b]));
  return { slides, media };
}

// Word (.docx): teksten deles i afsnit ved overskrifter (eller ca. hvert 1200. tegn), hvert afsnit er en 'slide' uden billede.
async function laesDocx(buf, vis) {
  if (!window.JSZip) await script(JSZIP);
  const zip = await window.JSZip.loadAsync(buf), f = zip.file('word/document.xml');
  if (!f) throw new Error('format');
  vis('Læser dokumentet …');
  const d = new DOMParser().parseFromString(await f.async('string'), 'application/xml');
  const linjer = [];
  for (const p of d.getElementsByTagNameNS('*', 'p')) {
    const t = [...p.getElementsByTagNameNS('*', 't')].map(x => x.textContent).join('').replace(/\s+/g, ' ').trim();
    if (!t) continue;
    const st = p.getElementsByTagNameNS('*', 'pStyle')[0]?.getAttribute('w:val') || '';
    linjer.push({ t, h: /^(Heading|Overskrift|Titel|Title)/i.test(st) });
  }
  const slides = []; let cur = null, len = 0;
  const luk = () => { if (cur && (cur.l.length || cur.t)) { cur.nr = slides.length + 1; slides.push(cur); } cur = null; len = 0; };
  for (const x of linjer) {
    if (x.h || (cur && len > 1200)) { luk(); }
    if (!cur) cur = { nr: 0, t: '', l: [], n: '', b: [] };
    if (x.h && !cur.t) { cur.t = x.t.slice(0, 200); continue; }
    if (!cur.t && !cur.l.length) cur.t = x.t.slice(0, 120); else { cur.l.push(x.t); len += x.t.length; }
  }
  luk();
  return { slides: slides.slice(0, 300), media: {} };
}

// Billeder (fotos af tavler, noter eller bøger): hver fil bliver en side. Teksten læses i browseren med Tesseract (dansk og engelsk).
// Første gang hentes sprogdata (ca. 10 MB) fra Origo selv. Intet sendes til tredjepart, og det koster ingen credits.
async function laesBilleder(fs, vis) {
  if (fs.length > MAX_BILLEDER) throw new Error('mange');
  if (!window.Tesseract) await script(TESS);
  vis('Gør OCR-læseren klar. Første gang henter den sprogdata …');
  const w = await window.Tesseract.createWorker('dan+eng', 1, { workerPath: TV + 'worker.min.js', corePath: TV + 'core/', langPath: TV + 'lang/', logger: m => { if (m.status === 'recognizing text') vis(`${m.workerId ? '' : ''}Læser tekst: ${Math.round(m.progress * 100)} %`); else if (/loading|initializ/.test(m.status || '')) vis('Henter sprogdata …'); } });
  const slides = [], media = {};
  try {
    for (const [i, f] of fs.entries()) {
      vis(`Billede ${i + 1} af ${fs.length} …`);
      const blob = await mindre(f, 1800);
      const { data } = await w.recognize(blob);
      const linjer = (data.text || '').split('\n').map(x => x.trim().replace(/\s+/g, ' ')).filter(x => (x.match(/[A-Za-zÆØÅæøå0-9]/g) || []).length >= 3);
      media['s' + (i + 1)] = blob;
      slides.push({ nr: i + 1, t: (linjer[0] || '').slice(0, 200), l: linjer.slice(1), n: '', b: ['s' + (i + 1)], side: true });
    }
  } finally { await w.terminate(); }
  return { slides, media };
}
async function indlaesBilleder(fs, vis) {
  fs = [...fs].sort((a, b) => a.name.localeCompare(b.name, 'da', { numeric: true }));
  if (fs.some(f => f.size > 30e6)) throw new Error('stor');
  const r = await laesBilleder(fs, vis);
  if (!r.slides.some(s => s.t)) throw new Error('ingentekst');
  const nu = new Date(), navn = fs.length === 1 ? fs[0].name.replace(/\.[^.]+$/, '').replace(/[_]+/g, ' ').trim() : `Billeder ${nu.getDate()}.${nu.getMonth() + 1}`;
  const f = { id: 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), navn, fil: fs.length === 1 ? fs[0].name : `${fs.length} billeder`, typ: 'pdf', bil: true, u: Date.now(), ...r };
  vis('Gemmer …'); await gem(f);
  try { navigator.storage?.persist?.(); } catch (e) { }
  return f;
}

async function laesPdf(buf, vis) {
  const pdfjs = await import(PDFJS + 'pdf.min.mjs');
  pdfjs.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.mjs';
  const task = pdfjs.getDocument({ data: new Uint8Array(buf), isEvalSupported: false }), doc = await task.promise;
  const n = Math.min(doc.numPages, MAX_SIDER), slides = [], media = {};
  for (let i = 1; i <= n; i++) {
    vis(`Læser side ${i} af ${n} …`);
    const side = await doc.getPage(i), v1 = side.getViewport({ scale: 1 }), k = Math.min(1600 / Math.max(v1.width, v1.height) * (v1.width > v1.height ? 1 : 1.2), 3);
    const vp = side.getViewport({ scale: k }), c = document.createElement('canvas');
    c.width = Math.ceil(vp.width); c.height = Math.ceil(vp.height);
    await side.render({ canvas: c, viewport: vp }).promise;
    media['s' + i] = await new Promise(ok => c.toBlob(ok, 'image/jpeg', 0.82));
    const tc = await side.getTextContent();
    let linje = '', linjer = [];
    for (const it of tc.items) { linje += it.str; if (it.hasEOL) { if (linje.trim()) linjer.push(linje.trim().replace(/\s+/g, ' ')); linje = ''; } }
    if (linje.trim()) linjer.push(linje.trim().replace(/\s+/g, ' '));
    slides.push({ nr: i, t: (linjer[0] || '').slice(0, 200), l: linjer.slice(1), n: '', b: ['s' + i], side: true });
    side.cleanup();
  }
  await task.destroy();
  return { slides, media };
}

async function indlaes(fil, vis) {
  const navn = fil.name, ext = navn.split('.').pop().toLowerCase();
  if (ext === 'ppt') throw new Error('ppt');
  if (ext === 'key' || ext === 'odp') throw new Error('andet');
  if (ext === 'doc') throw new Error('doc');
  if (ext !== 'pptx' && ext !== 'pdf' && ext !== 'docx') throw new Error('andet');
  if (fil.size > MAX_MB * 1e6) throw new Error('stor');
  const buf = await fil.arrayBuffer();
  const r = ext === 'pdf' ? await laesPdf(buf, vis) : ext === 'docx' ? await laesDocx(buf, vis) : await laesPptx(buf, vis);
  if (!r.slides.length) throw new Error('tom');
  const f = { id: 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), navn: navn.replace(/\.(pptx|pdf|docx)$/i, '').replace(/[_]+/g, ' ').trim(), fil: navn, typ: ext, u: Date.now(), ...r };
  vis('Gemmer …');
  await gem(f);
  try { navigator.storage?.persist?.(); } catch (e) { }
  return f;
}
const FEJL = {
  doc: 'Det gamle Word-format (.doc) kan ikke læses. Åbn filen i Word, vælg Gem som og gem som .docx eller PDF.',
  ppt: 'Det gamle PowerPoint-format (.ppt) kan ikke læses. Åbn filen i PowerPoint, vælg Gem som og gem som .pptx eller PDF.',
  andet: 'Origo kan læse PowerPoint (.pptx), Word (.docx) og PDF. Fra Keynote og Google Slides: vælg Eksportér eller Download som PDF eller PowerPoint.',
  mange: `Højst ${MAX_BILLEDER} billeder ad gangen. Del dem op i flere hold.`,
  ingentekst: 'Jeg kunne ikke læse tekst i billedet. Tag et skarpere foto med god belysning, hvor teksten fylder meget, og prøv igen.',
  stor: `Filen er over ${MAX_MB} MB. Gem den som PDF i mindre kvalitet, eller del den op.`,
  tom: 'Der var ingen slides i filen.',
  format: 'Filen kunne ikke læses som PowerPoint. Prøv at gemme den som PDF.',
  net: 'Læseren kunne ikke hentes. Tjek din internetforbindelse, og prøv igen.',
  plads: 'Der er ikke mere plads til filer i browseren på denne enhed. Slet en fil, du ikke bruger, og prøv igen.'
};
const fejlTekst = e => FEJL[e?.message] || (e?.name === 'QuotaExceededError' ? FEJL.plads : e?.name === 'PasswordException' ? 'PDF’en er beskyttet med adgangskode og kan ikke læses.' : 'Filen kunne ikke læses. Prøv at gemme den som PDF og læg den ind igen.');

// ---------- visninger ----------
let URLS = [];
const ryd = () => { URLS.forEach(u => URL.revokeObjectURL(u)); URLS = []; };
const url = b => { const u = URL.createObjectURL(b); URLS.push(u); return u; };
const naar = u => new Date(u).toLocaleDateString('da-DK', { day: 'numeric', month: 'short', year: 'numeric' });

export async function filer(ctx, sti) {
  X = ctx; ryd();
  const [id, nr] = (sti || '').split('/');
  if (id) return viser(id, +nr || 1);
  await filIndlaes();
  await liste();
  if (SKY) { await filSync(); if (location.hash === '#filer' && $('#drop')) await liste(); }
}
const mb = b => b < 1048576 ? `${Math.max(1, Math.round(b / 1024))} KB` : `${(b / 1048576).toLocaleString('da-DK', { maximumFractionDigits: 1 })} MB`;
async function liste() {
  let plads = '';
  try { const e = await navigator.storage?.estimate?.(); if (e && e.usage > 5e6) plads = `Dine filer fylder ca. ${Math.round(e.usage / 1e6)} MB på denne enhed.`; } catch (e) { }
  const prof = SKY ? (BRUGT === null ? '' : `<div class="fkvote"><span>Din profil: ${BRUGT ? mb(BRUGT) : '0 MB'} af 25 MB brugt</span><span class="bar"><i style="width:${Math.min(100, BRUGT / KVOTE * 100).toFixed(1)}%"></i></span></div>`)
    : '<p class="fkvote mut">Log ind, så kommer teksten fra dine filer med på alle dine enheder.</p>';
  X.app.innerHTML = `${X.tabs('filer')}
  <p class="lead" style="margin-bottom:22px">Læg underviserens PowerPoint eller PDF ind, så kan du bladre i den, søge i den, skrive noter og lave kort ud fra den. Filerne deles aldrig med andre.</p>${prof}
  <label class="drop" id="drop"><input type="file" id="fIn" accept=".pptx,.docx,.pdf,.png,.jpg,.jpeg,.webp,image/png,image/jpeg,image/webp,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/pdf,application/vnd.openxmlformats-officedocument.presentationml.presentation" multiple>
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 16V4m0 0-4.5 4.5M12 4l4.5 4.5M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/></svg>
    <b>Vælg PowerPoint, Word, PDF eller billeder</b><span class="mut">eller træk filerne herind · .pptx, .docx, .pdf og fotos (teksten i billeder læses automatisk)</span></label>
  <p class="mut small" style="margin:-10px 0 14px">Du bekræfter, at du har ret til at bruge det materiale, du lægger ind. <a href="#vilkaar">Vilkår</a></p>
  <p class="fstat" id="fSt" role="status"></p>
  ${META.length ? `<div class="mhead" style="margin-top:26px"><h2>Dine filer <span class="mut">${META.length}</span></h2></div>
  <div class="fgrid">${META.map(f => `<a class="etile efile" href="#filer/${f.id}"><span class="ftyp">${f.bil ? 'Billeder' : f.typ === 'pdf' ? 'PDF' : f.typ === 'docx' ? 'Word' : 'PowerPoint'}</span><span class="et">${esc(f.navn)}</span><span class="es">${f.antal} ${f.typ === 'pdf' ? 'sider' : f.typ === 'docx' ? 'afsnit' : 'slides'} · lagt ind ${naar(f.u)}</span><span class="fsted">${f.fra ? 'Fra studiegruppen · kun tekst' : f.kunTekst ? 'Fra din profil · kun tekst' : f.sky ? 'På denne enhed og din profil' : 'Kun på denne enhed'}</span><span class="em">${esc(f.fil)}</span></a>`).join('')}</div>`
    : '<p class="mut" style="margin-top:22px">Du har ikke lagt nogen filer ind endnu.</p>'}
  <p class="mut small" style="margin-top:22px">${plads ? plads + ' ' : ''}På profilen gemmes kun teksten. Billederne bliver på den enhed, hvor du lagde filen ind. Tip: på iPhone bliver filerne bedst gemt, når Origo er installeret på hjemmeskærmen.</p>`;
  const inp = $('#fIn'), drop = $('#drop'), st = $('#fSt');
  async function tag(fs) {
    let sidst = null, n = 0;
    const bill = fs.filter(f => BILL_EXT.includes(f.name.split('.').pop().toLowerCase())), heic = fs.filter(f => /\.(heic|heif)$/i.test(f.name));
    if (heic.length) { st.innerHTML = '<b>HEIC-billeder kan ikke læses.</b> Vælg dem fra Fotos i stedet, så bliver de lagt ind som JPEG, eller send dem til dig selv som JPEG.'; st.classList.add('fejl'); return; }
    if (bill.length) {
      try { sidst = await indlaesBilleder(bill, t => st.textContent = t); n++; }
      catch (e) { console.error(e); st.innerHTML = `<b>Billeder:</b> ${esc(e?.message === 'ingentekst' || e?.message === 'mange' || e?.message === 'stor' ? fejlTekst(e) : 'Læseren kunne ikke hentes eller billedet kunne ikke læses. Tjek din internetforbindelse, og prøv igen.')}`; st.classList.add('fejl'); return; }
      fs = fs.filter(f => !bill.includes(f));
    }
    for (const f of fs) {
      try { sidst = await indlaes(f, t => st.textContent = `${f.name}: ${t}`); n++; }
      catch (e) { console.error(e); st.innerHTML = `<b>${esc(f.name)}:</b> ${esc(fejlTekst(e))}`; st.classList.add('fejl'); return; }
    }
    let svar = 'ude';
    if (SKY) { st.textContent = 'Gemmer på din profil …'; for (const f of (await tx('readonly', s => s.getAll())).filter(f => !f.sky && !f.kunTekst)) if ((svar = await op(f)) === 'fuld') break; await brugt(); }
    await filIndlaes(); X.touch(0);
    if (svar === 'fuld') X.toast('Pladsen på din profil (25 MB) er brugt. Filen ligger kun på denne enhed.');
    else if (svar === 'fejl') X.toast('Filen er gemt på enheden. Den kommer med på profilen næste gang, du har forbindelse.');
    if (n === 1) location.hash = '#filer/' + sidst.id; else X.route();
  }
  inp.onchange = () => inp.files.length && tag([...inp.files]);
  drop.ondragover = e => { e.preventDefault(); drop.classList.add('over'); };
  drop.ondragleave = () => drop.classList.remove('over');
  drop.ondrop = e => { e.preventDefault(); drop.classList.remove('over'); if (e.dataTransfer.files.length) tag([...e.dataTransfer.files]); };
}

async function viser(id, nr) {
  const f = await hent(id);
  if (!f) { X.app.innerHTML = `${X.tabs('filer')}<p>Filen findes ikke på denne enhed. <a href="#filer">Se dine filer</a>.</p>`; return; }
  const S = f.slides, n = S.length, pdf = f.typ === 'pdf', side = pdf && !f.kunTekst, ord = pdf ? 'Side' : f.typ === 'docx' ? 'Afsnit' : 'Slide';
  let i = Math.min(Math.max(nr, 1), n) - 1;
  const bil = {}; for (const [k, b] of Object.entries(f.media)) bil[k] = url(b);
  X.app.innerHTML = `<div class="ehead"><a class="eback" href="#filer">← Dine filer</a><div class="kick">${f.bil ? 'Billeder' : pdf ? 'PDF' : f.typ === 'docx' ? 'Word' : 'PowerPoint'} · ${n} ${pdf ? 'sider' : f.typ === 'docx' ? 'afsnit' : 'slides'}</div>
    <h1>${esc(f.navn)}</h1><div class="frename"><button class="btn acc sm" id="uAI"><span aria-hidden="true">✦</span> Lav kort med AI</button><button class="pill" id="uRen">Omdøb</button><button class="pill" id="uDel">Slet</button><span class="mut small">${esc(f.fil)}</span></div>${f.kunTekst ? `<p class="mut small" style="margin:6px 0 0">${f.fra ? 'Hentet fra din studiegruppe som tekst. Billeder følger ikke med.' : 'Hentet fra din profil. Billederne ligger kun på den enhed, hvor filen blev lagt ind.'}</p>` : ''}</div>
    <div class="esearch"><input type="search" id="uQ" placeholder="Søg i filen" aria-label="Søg i filen"><span class="note" id="uQn"></span></div>
    <div class="uhits" id="uHits" hidden></div>
    <div class="ustage card"><div class="uvis" id="uVis"></div>
      <div class="ubar"><button class="btn ghost" id="uP" aria-label="Forrige">‹</button><span id="uN" aria-live="polite"></span><button class="btn ghost" id="uF" aria-label="Næste">›</button></div>
      <div class="uthumbs" id="uTh">${S.map((s, j) => side ? `<button data-j="${j}" aria-label="Side ${s.nr}"><img src="${bil[s.b[0]]}" alt="" loading="lazy"></button>` : `<button data-j="${j}" class="utn" aria-label="Slide ${s.nr}: ${esc(s.t)}">${s.nr}</button>`).join('')}</div></div>
    <div style="margin-top:24px">${X.noteBox('u:' + f.id, 'filen')}</div>`;
  X.noteWire('u:' + f.id);
  const vis = $('#uVis');
  function tegn() {
    const s = S[i];
    vis.innerHTML = side ? `<button class="uside" id="uBig" aria-label="Vis side ${s.nr} i fuld størrelse"><img src="${bil[s.b[0]]}" alt="Side ${s.nr}: ${esc(s.t)}"></button>`
      : `<article class="uslide"><span class="esn">${s.nr}</span><div><h2>${esc(s.t || 'Uden titel')}</h2>${s.l.length ? `<ul>${s.l.map(x => x.includes(' | ') ? `<li class="etrow">${x.split(' | ').map(c => `<span>${esc(c)}</span>`).join('')}</li>` : `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
        ${s.b.length ? `<div class="ubil">${s.b.map(b => `<button data-b="${b}"><img src="${bil[b]}" alt="" loading="lazy"></button>`).join('')}</div>` : ''}</div></article>`;
    vis.insertAdjacentHTML('beforeend', `${s.n ? `<details class="enote" open><summary>Underviserens noter</summary><p style="white-space:pre-line">${esc(s.n)}</p></details>` : ''}
      <div class="uact"><button class="pill" id="uKort">Lav et kort ud fra ${pdf ? 'siden' : 'sliden'}</button></div>`);
    $('#uN').textContent = `${ord} ${s.nr} af ${n}`;
    $('#uP').disabled = i === 0; $('#uF').disabled = i === n - 1;
    $$('#uTh button').forEach((b, j) => b.setAttribute('aria-current', j === i));
    $('#uTh').children[i]?.scrollIntoView({ block: 'nearest', inline: 'center' });
    history.replaceState(null, '', `#filer/${f.id}/${s.nr}`);
    $('#uBig') && ($('#uBig').onclick = () => storBil(S.map(x => ({ src: bil[x.b[0]], t: `${ord} ${x.nr} af ${n}` })), i, j => { i = j; tegn(); }));
    $$('[data-b]', vis).forEach((b, k) => b.onclick = () => storBil(s.b.map((x, m) => ({ src: bil[x], t: `${s.t || ord + ' ' + s.nr} · billede ${m + 1} af ${s.b.length}` })), k));
    $('#uKort').onclick = () => kort(f, s);
  }
  const gå = d => { const j = i + d; if (j < 0 || j >= n) return; i = j; tegn(); };
  $('#uP').onclick = () => gå(-1); $('#uF').onclick = () => gå(1);
  $('#uTh').onclick = e => { const b = e.target.closest('[data-j]'); if (b) { i = +b.dataset.j; tegn(); } };
  X.swipe(vis, gå);
  const pil = e => { if (!vis.isConnected) return document.removeEventListener('keydown', pil); if ($('#acc') || !$('#lb').hidden || e.target.closest?.('textarea, select, input:not([type=file])') || e.metaKey || e.ctrlKey || e.altKey) return; if (e.key === 'ArrowLeft') gå(-1); if (e.key === 'ArrowRight') gå(1); };
  document.addEventListener('keydown', pil);
  const q = $('#uQ');
  q.oninput = () => {
    const v = q.value.trim().toLocaleLowerCase('da'), h = $('#uHits');
    if (!v) { h.hidden = true; $('#uQn').textContent = ''; return; }
    const hit = S.filter(s => [s.t, ...s.l, s.n].join(' ').toLocaleLowerCase('da').includes(v));
    $('#uQn').textContent = `${hit.length} ${hit.length === 1 ? ord.toLowerCase() : pdf ? 'sider' : 'slides'}`;
    h.hidden = false; h.innerHTML = hit.slice(0, 40).map(s => `<button data-nr="${s.nr}"><b>${s.nr}</b> ${esc(s.t || 'Uden titel')}</button>`).join('') || '<span class="mut">Ingen træf.</span>';
  };
  $('#uHits').onclick = e => { const b = e.target.closest('[data-nr]'); if (b) { i = +b.dataset.nr - 1; tegn(); $('.ustage').scrollIntoView({ behavior: 'smooth', block: 'start' }); } };
  $('#uAI').onclick = () => aiKort(f);
  $('#uRen').onclick = async () => {
    const nyt = (prompt('Dit eget navn til filen:', f.navn) || '').trim().slice(0, 120); if (!nyt || nyt === f.navn) return;
    f.navn = nyt; await gem(f); if (f.sky) await op(f); await filIndlaes(); $('h1').textContent = nyt;
  };
  $('#uDel').onclick = async () => {
    if (!confirm(f.sky ? `Slet «${f.navn}» fra denne enhed og fra din profil, så den forsvinder på alle dine enheder? Dine noter til filen bliver liggende under Noter.` : `Slet «${f.navn}» fra denne enhed? Dine noter til filen bliver liggende under Noter.`)) return;
    if (f.sky) { if (!SKY) { alert('Log ind for at slette filen fra din profil.'); return; } const { error } = await SKY.sb.from('filer').delete().eq('id', f.id); if (error) { alert('Filen kunne ikke slettes fra profilen lige nu. Prøv igen, når du har forbindelse.'); return; } }
    await fjern(f.id); await filIndlaes(); location.hash = '#filer';
  };
  tegn();
  // Flyt fokus væk fra upload-feltet, så piletasterne går til filen med det samme.
  if (!document.activeElement || document.activeElement === document.body || !document.activeElement.isConnected || document.activeElement.type === 'file') { $('.ustage').tabIndex = -1; $('.ustage').focus({ preventScroll: true }); }
}

// Fuld størrelse: bladr med piletaster, knapper eller swipe. Ved zoom kan man panorere uden at bladre.
function storBil(liste, i, paa) {
  const { d, close } = X.dialog(`<div class="ubig"><img alt=""></div><div class="accr ubnav"><button class="btn" type="button" id="bP" aria-label="Forrige">‹</button><span id="bN" aria-live="polite"></span><button class="btn" type="button" id="bF" aria-label="Næste">›</button><button class="btn" type="button" data-x>Luk</button></div>`, 'ustor');
  const img = d.querySelector('.ubig img'), en = liste.length < 2;
  const vis = () => { img.src = liste[i].src; img.alt = liste[i].t; img.classList.remove('z'); $('#bN', d).textContent = liste[i].t; $('#bP', d).disabled = i === 0; $('#bF', d).disabled = i === liste.length - 1; paa?.(i); };
  const gå = r => { const j = i + r; if (j < 0 || j >= liste.length) return; i = j; vis(); };
  $('#bP', d).hidden = $('#bF', d).hidden = en;
  $('#bP', d).onclick = () => gå(-1); $('#bF', d).onclick = () => gå(1);
  img.onclick = () => img.classList.toggle('z');
  X.swipe(d.querySelector('.ubig'), r => { if (!img.classList.contains('z')) gå(r); });
  const pil = e => { if (!d.isConnected) return document.removeEventListener('keydown', pil, true); if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); e.stopPropagation(); gå(e.key === 'ArrowLeft' ? -1 : 1); } };
  document.addEventListener('keydown', pil, true);
  vis(); $('#bF', d).hidden || en ? d.querySelector('[data-x]').focus() : $('#bF', d).focus();
}

function kort(f, s) {
  const { d, close } = X.dialog(`<form class="mform"><div class="eyebrow">Nyt kort fra ${esc(f.navn)}</div><h2>Lav et kort</h2>
    <label>Spørgsmål<textarea name="q" rows="2" maxlength="500" autofocus>${esc(s.t ? s.t.replace(/[.:]$/, '') + '?' : '')}</textarea></label>
    <label>Svar<textarea name="a" rows="3" maxlength="500">${esc(s.l.slice(0, 4).join('\n'))}</textarea></label>
    <p class="mut small">Kortet kommer med i dine egne kort og i Dagens repetition. Emne: ${esc(f.navn)}.</p>
    <div class="accr"><button class="btn acc">Gem kort</button><button class="btn" type="button" data-x>Annullér</button></div><p class="accm" role="status"></p></form>`);
  const F = d.querySelector('form');
  F.onsubmit = e => {
    e.preventDefault(); const D = new FormData(F), q = String(D.get('q')).trim(), a = String(D.get('a')).trim();
    if (!q || !a) { d.querySelector('.accm').textContent = 'Skriv både et spørgsmål og et svar.'; return; }
    X.S.mine.push({ id: X.newId(), q, a, x: `${f.navn}, ${f.typ === 'pdf' ? 'side' : f.typ === 'docx' ? 'afsnit' : 'slide'} ${s.nr}`, e: f.navn.slice(0, 60) }); X.save(); close();
    X.toast?.('Kortet er gemt under Egne kort.');
  };
}

// ---------- AI-kort ----------
// Teksten fra filen sendes til serverfunktionen Lav-Kort (adressen i Supabase er med store bogstaver), som beder Claude om kortforslag. Billeder sendes aldrig.
// Forslagene kobles til Origos egne plancher og 3D-modeller via begreberne og gemmes først, når brugeren har valgt dem.
function aiKort(f) {
  const sb = X.sky();
  if (!sb) {
    const { d, close } = X.dialog(`<h2>AI-kort kræver en profil</h2><p class="mut">Log ind eller opret en gratis profil, så kan du lave kort med AI ud fra dine forelæsninger. Det tager et øjeblik.</p>
      <div class="accr"><button class="btn acc" type="button" id="aiLog">Log ind</button><button class="btn" type="button" data-x>Annullér</button></div>`);
    $('#aiLog', d).onclick = () => { close(); X.login(); };
    return;
  }
  const { d, close } = X.dialog(`<form class="aiform"><div class="eyebrow">Beta · ${esc(f.navn)}</div><h2>Lav kort med AI</h2>
    <p class="mut">Origo læser teksten i ${f.slides.length} ${f.typ === 'pdf' ? 'sider' : f.typ === 'docx' ? 'afsnit' : 'slides'} og foreslår kort. Du ser alle forslag, før noget bliver gemt.</p>
    <p class="mut small"><b>AI kan tage fejl.</b> Tjek kortene mod din pensumbog og dine undervisere, før du stoler på dem.</p>
    <label class="chk"><input type="checkbox" name="kort" checked> Flashcards <span class="mut">(op til 12)</span></label>
    <label class="chk"><input type="checkbox" name="quiz" checked> Quiz med fire svarmuligheder <span class="mut">(op til 6)</span></label>
    <label class="chk"><input type="checkbox" name="d3" checked> Find i 3D, når en muskel findes i Origos 3D-modeller</label>
    <p class="mut small">Kun teksten sendes til Claude fra Anthropic for at lave forslagene, ikke billederne, og den bruges ikke til andet. I betaen kan du lave AI-kort ud fra 10 forelæsninger om måneden.</p>
    <div class="accr"><button class="btn acc">Lav kort</button><button class="btn" type="button" data-x>Annullér</button></div><p class="accm" role="status"></p></form>`);
  const F = $('form', d), msg = $('.accm', d);
  F.onsubmit = async e => {
    e.preventDefault();
    const v = new FormData(F), kort = v.get('kort') ? 12 : 0, quiz = v.get('quiz') ? 6 : 0, d3 = !!v.get('d3');
    if (!kort && !quiz) { msg.textContent = 'Vælg mindst flashcards eller quiz.'; return; }
    const knap = $('button.acc', F); knap.disabled = true; msg.textContent = 'Origo læser forelæsningen … Det tager typisk 10–30 sekunder.';
    try {
      const { data, error } = await sb.functions.invoke('Lav-Kort', { body: { titel: f.navn, kort, quiz, slides: f.slides.map(s => ({ nr: s.nr, t: s.t, l: s.l, n: s.n })) } });
      if (error) {
        let kode = ''; try { kode = (await error.context.json()).fejl; } catch (x) { }
        throw new Error(kode || 'ai');
      }
      close(); gennemse(f, data.kort || [], d3, data.tilbage);
    } catch (err) {
      knap.disabled = false;
      msg.textContent = { loft: 'Du har brugt dine 10 AI-forelæsninger i denne måned. Du kan lave flere igen den 1.', login: 'Din profil skal logges ind igen. Log ud og ind, og prøv igen.', tom: 'Der er ingen tekst i filen at lave kort ud fra.' }[err.message] || 'AI-kortene kunne ikke laves lige nu. Prøv igen om lidt.';
    }
  };
}

function gennemse(f, raa, d3, tilbage) {
  const OB = window.OB, forslag = [], set3d = new Set();
  for (const k of raa) {
    const quiz = k.type === 'quiz' && Array.isArray(k.forkerte) && k.forkerte.length >= 3;
    const hit = (k.begreber || []).map(X.findBegreb).find(Boolean);
    const pl = hit && X.planteFor(hit.m || 'n:' + hit.n);
    forslag.push({ t: quiz ? 'quiz' : 'kort', q: String(k.sporgsmaal).slice(0, 500), a: String(k.svar).slice(0, 500), d: quiz ? k.forkerte.slice(0, 3).map(x => String(x).slice(0, 300)) : undefined, x: String(k.forklaring || '').slice(0, 500), s: k.slide, pl });
    if (d3) for (const b of k.begreber || []) { const h = X.findBegreb(b); if (h?.m && X.has3d(h.m)) set3d.add(h.m); }
  }
  for (const m of [...set3d].slice(0, 6)) { const M = OB.MUSKLER[m]; forslag.push({ t: '3d', q: M.n, a: `${M.n}. Funktion: ${M.f}`, x: `Udspring: ${M.o}. Hæfte: ${M.i}.`, m3: m, pl: X.planteFor(m) }); }
  if (!forslag.length) { X.toast('AI fandt ikke noget at lave kort ud fra i filen.'); return; }
  const navn = { kort: 'Flashcard', quiz: 'Quiz', '3d': 'Find i 3D' };
  const { d, close } = X.dialog(`<div class="aigen"><div class="eyebrow">${esc(f.navn)}</div><h2>${forslag.length} kortforslag</h2>
    <p class="mut small">AI kan tage fejl: tjek kortene mod din pensumbog og dine undervisere. Ret det, der skal rettes, og fjern fluebenet ved dem, du ikke vil have. ${tilbage != null ? `Du kan lave AI-kort ud fra ${tilbage} forelæsninger mere i denne måned.` : ''}</p>
    <ol class="ailist">${forslag.map((k, i) => `<li class="aik" data-i="${i}">
      <div class="aitop"><label class="chk"><input type="checkbox" checked data-keep> <span class="ktag">${navn[k.t]}</span>${k.s ? ` <span class="mut small">${f.typ === 'pdf' ? 'side' : f.typ === 'docx' ? 'afsnit' : 'slide'} ${k.s}</span>` : ''}</label></div>
      ${k.t === '3d' ? `<p style="margin:4px 0"><b>Hvor sidder <i>${esc(k.q)}</i>?</b></p>` : `<label class="aif">Spørgsmål<textarea rows="2" maxlength="500" data-f="q">${esc(k.q)}</textarea></label>`}
      <label class="aif">${k.t === 'quiz' ? 'Rigtigt svar' : 'Svar'}<textarea rows="2" maxlength="500" data-f="a">${esc(k.a)}</textarea></label>
      ${k.t === 'quiz' ? `<div class="aid">Forkerte svar: ${k.d.map(esc).join(' · ')}</div>` : ''}
      ${k.pl && window.OB.PLANCHER[k.pl] ? `<div class="aipl"><img src="${X.src(k.pl)}" alt="" loading="lazy"><span class="mut small">${esc(window.OB.PLANCHER[k.pl].t)}</span></div>` : ''}
    </li>`).join('')}</ol>
    <div class="accr"><button class="btn acc" type="button" id="aiGem">Gem kort</button><button class="btn" type="button" data-x>Annullér</button></div></div>`, 'ustor');
  const opd = () => { const n = $$('[data-keep]', d).filter(c => c.checked).length; $('#aiGem', d).textContent = `Gem ${n} ${n === 1 ? 'kort' : 'kort'}`; $('#aiGem', d).disabled = !n; };
  d.addEventListener('change', e => { if (e.target.matches('[data-keep]')) { e.target.closest('.aik').classList.toggle('fra', !e.target.checked); opd(); } });
  opd();
  $('#aiGem', d).onclick = () => {
    let n = 0;
    for (const li of $$('.aik', d)) {
      if (!$('[data-keep]', li).checked) continue;
      const k = forslag[+li.dataset.i], q = $('[data-f=q]', li)?.value.trim() ?? k.q, a = $('[data-f=a]', li).value.trim();
      if (!q || !a || X.S.mine.length >= 2000) continue;
      X.S.mine.push({ id: X.newId(), q, a, x: k.x || '', e: f.navn.slice(0, 60), t: k.t, ...(k.d ? { d: k.d } : {}), ...(k.pl ? { pl: k.pl } : {}), ...(k.m3 ? { m3: k.m3 } : {}), src: { f: f.id, s: k.s } }); n++;
    }
    X.save(); close(); X.toast(`${n} kort er gemt under Egne kort og kommer med i Dagens repetition.`);
  };
}
