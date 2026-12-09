// Origo · Eksamen. Regioner, generelle spørgsmål, fysiologi, prøveeksamen og mundtlig træning.
// Bygges til eksamen.js sammen med figur-hjælperne (se build).
let X; // kontekst fra app.js
// Brugerens eget navn til en forelæsning (fx «Skulder uge 4» i stedet for filnavnet).
const fN = f => X.S.fnavn?.[f.id] || f.t;
const OB = window.OB;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const KP = () => window.OVB_CONFIG?.kpMateriale !== false; // false i salgsversionen: holdets forelæsningsmateriale er helt slået fra
let PRIVAT = false; // slås til, når holdkoden har låst forelæsningsmaterialet op

const C={red:"var(--oxy)",blue:"var(--deoxy)",acc:"var(--accent)",gold:"var(--nerve)",green:"var(--ok)",teal:"var(--n-med)",purple:"var(--n-uln)",orange:"var(--n-rad)",mut:"var(--muted)",ink:"var(--ink)",line:"var(--line)"};
const fn=(f,a,b,n=80)=>Array.from({length:n+1},(_,i)=>{const x=a+(b-a)*i/n;return [x,f(x)]});
function ch(o){const W=o.w||560,H=o.h||300,m=Object.assign({l:52,r:30,t:14,b:46},o.m||{});
  const lx=o.logx,ly=o.logy,tx=v=>lx?Math.log10(v):v,ty=v=>ly?Math.log10(v):v;
  const X=v=>m.l+(tx(v)-tx(o.x[0]))/(tx(o.x[1])-tx(o.x[0]))*(W-m.l-m.r),Y=v=>H-m.b-(ty(v)-ty(o.y[0]))/(ty(o.y[1])-ty(o.y[0]))*(H-m.t-m.b);
  let s=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.aria||"Diagram")}" class="exfig">`;
  (o.bands||[]).forEach(b=>{s+=`<rect x="${X(b.x0)}" y="${m.t}" width="${X(b.x1)-X(b.x0)}" height="${H-m.t-m.b}" fill="${b.c}" opacity="${b.op??.12}"/>`;if(b.t)s+=`<text class="svgs" x="${(X(b.x0)+X(b.x1))/2}" y="${m.t+12}" text-anchor="middle">${b.t}</text>`});
  (o.yt||[]).forEach(v=>{s+=`<line x1="${m.l}" x2="${W-m.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)" stroke-width="1"/><text class="svgs" x="${m.l-6}" y="${Y(v)+4}" text-anchor="end">${o.yf?o.yf(v):v}</text>`});
  (o.xt||[]).forEach(v=>{const lab=Array.isArray(v)?v[1]:(o.xf?o.xf(v):v);const xv=Array.isArray(v)?v[0]:v;s+=`<line x1="${X(xv)}" x2="${X(xv)}" y1="${H-m.b}" y2="${H-m.b+4}" stroke="var(--muted)"/><text class="svgs" x="${X(xv)}" y="${H-m.b+16}" text-anchor="middle">${lab}</text>`});
  s+=`<line x1="${m.l}" x2="${W-m.r}" y1="${H-m.b}" y2="${H-m.b}" stroke="var(--muted)"/><line x1="${m.l}" x2="${m.l}" y1="${m.t}" y2="${H-m.b}" stroke="var(--muted)"/>`;
  if(o.xl)s+=`<text class="svgs" x="${(m.l+W-m.r)/2}" y="${H-8}" text-anchor="middle">${o.xl}</text>`;
  if(o.yl)s+=`<text class="svgs" transform="translate(13 ${(m.t+H-m.b)/2}) rotate(-90)" text-anchor="middle">${o.yl}</text>`;
  (o.areas||[]).forEach(a=>{const top=a.p.map(([x,y])=>`${X(x).toFixed(1)},${Y(y).toFixed(1)}`);const bot=(a.q||a.p.map(([x])=>[x,a.base??o.y[0]])).slice().reverse().map(([x,y])=>`${X(x).toFixed(1)},${Y(y).toFixed(1)}`);s+=`<polygon points="${top.concat(bot).join(" ")}" fill="${a.c}" opacity="${a.op||.25}"/>`});
  (o.s||[]).forEach(se=>{s+=`<polyline points="${se.p.map(([x,y])=>`${X(x).toFixed(1)},${Y(y).toFixed(1)}`).join(" ")}" fill="none" stroke="${se.c}" stroke-width="${se.w||2.5}" ${se.d?`stroke-dasharray="${se.d}"`:""} stroke-linejoin="round" stroke-linecap="round"/>`;
    if(se.l){const [lx_,ly_]=se.lp||se.p[se.p.length-1];s+=`<text class="svgt" x="${X(lx_)+(se.dx||4)}" y="${Y(ly_)+(se.dy||-6)}" fill="${se.c}" style="fill:${se.c}" text-anchor="${se.a||"start"}">${se.l}</text>`}});
  (o.pts||[]).forEach(p=>{s+=`<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="${p.r||5}" fill="${p.c||C.acc}" stroke="var(--surface)" stroke-width="2"/>`;if(p.t)s+=`<text class="svgt" x="${X(p.x)+(p.dx??8)}" y="${Y(p.y)+(p.dy??4)}" text-anchor="${p.a||"start"}">${p.t}</text>`});
  (o.tx||[]).forEach(t=>{s+=`<text class="${t.cls||"svgs"}" x="${X(t.x)}" y="${Y(t.y)}" text-anchor="${t.a||"middle"}" ${t.c?`style="fill:${t.c}"`:""}>${t.t}</text>`});
  if(o.extra)s+=o.extra(X,Y);
  return s+`</svg>`}
const leg=items=>`<div class="legend">${items.map(([c,t,d])=>`<span><i style="background:${c};${d?"height:3px;border-radius:0":""}"></i>${t}</span>`).join("")}</div>`;

function starInit(){const el=$("#starSvg");if(!el)return;const P={norm:[35,15,25],stand:[48,35,25],prot:[35,15,14],hjerte:[42,28,25]};
  const draw=()=>{const pa=+$("#stPa").value,pv=+$("#stPv").value,cop=+$("#stCop").value;$("#sPa").textContent=pa+" mmHg";$("#sPv").textContent=pv+" mmHg";$("#sCop").textContent=cop+" mmHg";
    const pc=fn(x=>pa+(pv-pa)*x,0,1,60);const filt=[],reab=[];let net=0;pc.forEach(([x,p])=>{net+=(p-cop)/60});
    const above=pc.map(([x,p])=>[x,Math.max(p,cop)]),below=pc.map(([x,p])=>[x,Math.min(p,cop)]);
    el.innerHTML=ch({w:600,h:260,x:[0,1],y:[0,60],yt:[0,10,20,30,40,50,60],xt:[[0,"arteriel ende"],[.5,"midt"],[1,"venøs ende"]],yl:"Tryk (mmHg)",
      areas:[{p:above,q:pc.map(([x])=>[x,cop]),c:C.red,op:.3},{p:pc.map(([x])=>[x,cop]),q:below,c:C.blue,op:.3}],
      s:[{p:pc,c:C.red,w:3,l:"hydrostatisk tryk i kapillæren",lp:[.02,pa],dy:-8},{p:[[0,cop],[1,cop]],c:C.blue,w:3,d:"6 4",l:"kolloidosmotisk tryk",lp:[.62,cop],dy:16}]});
    const lymph=Math.max(0,net);const st=lymph<3.5?["Lymfen kan følge med",C.green]:lymph<7?["Øget lymfeflow – lymfen arbejder hårdt",C.gold]:["Lymfen kan ikke følge med → ødem",C.acc];
    $("#stKV").innerHTML=`<b>Netto-filtration</b><span class="mono">${net>=0?"+":""}${net.toFixed(1)} mmHg i gennemsnit</span><b>Vurdering</b><span style="color:${st[1]};font-weight:700">${st[0]}</span>`};
  ["#stPa","#stPv","#stCop"].forEach(s=>$(s).oninput=draw);document.querySelectorAll("[data-st]").forEach(b=>b.onclick=()=>{const v=P[b.dataset.st];$("#stPa").value=v[0];$("#stPv").value=v[1];$("#stCop").value=v[2];draw()});draw()}
function odcInit(){const el=$("#odcSvg");if(!el)return;const draw=()=>{const k=+$("#odR").value/100,P50=3.5+1.1*k,n=2.7,S=p=>p**n/(p**n+P50**n),Ct=p=>20*S(p)+.0225*p;
  const base=p=>p**n/(p**n+3.5**n);const pv=5.3-2.6*k;
  el.innerHTML=ch({w:600,h:300,x:[0,14],y:[0,100],yt:[0,25,50,75,100],xt:[0,2,4,6,8,10,12,14].map(v=>[v,v]),xl:"Ilttryk i plasma, PO₂ (kPa)",yl:"Hb-mætning (%)",
    s:[{p:fn(p=>base(p)*100,0,14),c:C.mut,d:"5 4"},{p:fn(p=>S(p)*100,0,14),c:C.red,w:3.5}],
    pts:[{x:13.3,y:S(13.3)*100,c:C.red,t:"arterielt",a:"end",dx:-10,dy:20},{x:pv,y:S(pv)*100,c:C.blue,t:k>.5?"venøst, hårdt arbejde":"venøst, hvile",dx:10,dy:16},{x:P50,y:50,c:C.gold,t:"P50",dx:10,dy:4,r:4}]});
  const art=Ct(13.3),ven=Ct(pv);$("#odLab").textContent=k<.05?"hvile":k>.95?"hårdt arbejde":"";
  $("#odKV").innerHTML=`<b>Arterielt indhold</b><span class="mono">${art.toFixed(1).replace(".",",")} ml O₂/100 ml (mætning ${Math.round(S(13.3)*100)} %)</span><b>Venøst indhold</b><span class="mono">${ven.toFixed(1).replace(".",",")} ml O₂/100 ml ved PO₂ ${pv.toFixed(1).replace(".",",")} kPa</span><b>a-v O₂-diff</b><span class="mono" style="font-weight:700">${(art-ven).toFixed(1).replace(".",",")} ml O₂/100 ml</span>`};
  $("#odR").oninput=draw;document.querySelectorAll("[data-od]").forEach(b=>b.onclick=()=>{$("#odR").value=b.dataset.od;draw()});draw()}
function palInit(){if(!$("#pkW"))return;const PAL=[[1.2,"sengeliggende"],[1.5,"stillesiddende arbejde, lidt fritidsaktivitet"],[1.7,"stillesiddende arbejde, noget fritidsaktivitet"],[1.9,"stående/gående arbejde"],[2.2,"hårdt fysisk arbejde eller meget aktiv"]];
  const draw=()=>{const w=+$("#pkW").value,p=PAL[+$("#pkP").value];const ree=w*.1;$("#pkLab").textContent=w+" kg";$("#ppLab").textContent=String(p[0]).replace(".",",");
    $("#pkKV").innerHTML=`<b>Hvilestofskifte</b><span class="mono">ca. ${ree.toFixed(1).replace(".",",")} MJ/døgn</span><b>Aktivitet</b><span>${p[1]}</span><b>Energibehov</b><span class="mono" style="font-weight:700">ca. ${(ree*p[0]).toFixed(1).replace(".",",")} MJ/døgn (${Math.round(ree*p[0]*239)} kcal)</span>`};
  $("#pkW").oninput=draw;$("#pkP").oninput=draw;draw()}
const FIGINIT_bmr=()=>{const u=()=>{const w=+$("#fbW").value||0,p=+$("#fbP").value,b=100*w;$("#fbOut").innerHTML=`BMR ≈ ${b.toLocaleString("da-DK")} kJ · REE ≈ ${Math.round(b*1.05).toLocaleString("da-DK")} kJ · Energibehov ≈ <b>${Math.round(b*p).toLocaleString("da-DK")} kJ/døgn</b> (≈ ${Math.round(b*p/4.184).toLocaleString("da-DK")} kcal)`};["#fbW","#fbP"].forEach(s=>$(s).addEventListener("input",u));u()};
const FIGINIT = { starling: starInit, odc: odcInit, palcalc: palInit, bmrcalc: FIGINIT_bmr };

let loading = null;
const script = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
function load() {
  return loading ||= Promise.all([OB.EKS ? 0 : script('data/eksamen.js')]);
}
// Holdets forelæsningsmateriale ligger krypteret i data/privat.bin (AES-GCM). Formatet OVB2 tillader flere holdkoder:
// materialet er låst med én tilfældig nøgle, og den nøgle ligger låst én gang pr. holdkode (PBKDF2 → AES-GCM).
// Opbygning: 'OVB2' · antal koder (1 byte) · pr. kode [salt 16 · iv 12 · låst nøgle 48] · iv 12 · materialet.
let BIN = null;
async function unlock(code) {
  code = String(code || '').trim().toLowerCase(); if (!code || !KP()) return false;
  const buf = new Uint8Array(BIN ||= await (await fetch('data/privat.bin?v=3', { cache: 'force-cache' })).arrayBuffer());
  const sub = crypto.subtle, base = await sub.importKey('raw', new TextEncoder().encode(code), 'PBKDF2', false, ['deriveKey']);
  const afled = salt => sub.deriveKey({ name: 'PBKDF2', salt, iterations: 250000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
  let gz = null;
  if (String.fromCharCode(...buf.slice(0, 4)) === 'OVB2') {
    const n = buf[4], start = 5 + n * 76, iv = buf.slice(start, start + 12), ct = buf.slice(start + 12);
    for (let i = 0; i < n && !gz; i++) {
      const o = 5 + i * 76, salt = buf.slice(o, o + 16), wiv = buf.slice(o + 16, o + 28), wrap = buf.slice(o + 28, o + 76);
      try {
        const raw = await sub.decrypt({ name: 'AES-GCM', iv: wiv }, await afled(salt), wrap);
        const key = await sub.importKey('raw', raw, 'AES-GCM', false, ['decrypt']);
        gz = await sub.decrypt({ name: 'AES-GCM', iv }, key, ct);
      } catch (e) { }
    }
  } else {
    try { gz = await sub.decrypt({ name: 'AES-GCM', iv: buf.slice(20, 32) }, await afled(buf.slice(4, 20)), buf.slice(32)); } catch (e) { }
  }
  if (!gz) return false;
  const txt = await new Response(new Blob([gz]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
  const P = JSON.parse(txt);
  OB.FOR = P.FOR;
  for (const [id, full] of Object.entries(P.EXP)) { const i = OB.EKS.EX.findIndex(x => x.id === id); i >= 0 ? (OB.EKS.EX[i] = full) : OB.EKS.EX.push(full); }
  PRIVAT = true; return true;
}
function lockBox() {
  if (!KP()) return '';
  return `<section class="eblock elock card"><div><span class="eyebrow">Kun for holdet</span><h2>Forelæsninger og ordbog</h2>
    <p class="mut">Slides fra holdets forelæsninger, søgbare slide for slide, en anatomisk ordbog og ekstra noter i modelbesvarelserne. Skriv holdkoden, du har fået af din underviser eller holdkammerat. Koden huskes på din profil.</p></div>
    <form class="elockf" id="eLock"><input id="eLockI" autocomplete="off" spellcheck="false" placeholder="Holdkode" aria-label="Holdkode"><button class="btn acc">Lås op</button><span class="elockm" id="eLockM" role="status"></span></form></section>`;
}
function lockWire() {
  const f = document.getElementById('eLock'); if (!f) return;
  f.onsubmit = async ev => {
    ev.preventDefault(); const m = document.getElementById('eLockM'), v = document.getElementById('eLockI').value;
    m.textContent = 'Låser op …';
    let ok = false; try { ok = await unlock(v); } catch (e) {}
    if (!ok) { m.textContent = 'Koden passer ikke. Tjek stavningen.'; return; }
    X.S.holdkode = v.trim().toLowerCase(); X.save(); X.E = OB.EKS; hub();
  };
}
const FOR = () => (PRIVAT && OB.FOR) || null;
const forOf = (key, id) => (FOR()?.filer || []).filter(f => f[key].includes(id));
const forLinks = fs => fs.length ? `<div class="eforl"><span class="eyebrow">Fra dine forelæsninger</span>${fs.map(f => `<a href="#eks/f-${f.id}">${esc(fN(f))} <span>${f.antal} slides</span></a>`).join('')}</div>` : '';

// ---------- tilstand ----------
const st = () => { const S = X.S; S.ek ||= {}; S.ek.k ||= {}; S.ek.q ||= {}; S.ek.oral ||= {}; S.ek.demo ||= {}; S.ek.mock ||= {}; return S.ek; };
const keysOf = it => it.led ? X.E.AQS : it.keys;
function prog(it) {
  const e = st();
  if (it.led) { const q = e.q[it.id] || []; return X.E.AQS.reduce((a, _, i) => a + (q[i] === 2 ? 1 : q[i] === 1 ? 0.5 : 0), 0) / X.E.AQS.length; }
  const k = e.k[it.id] || []; return it.keys.length ? it.keys.filter((_, i) => k[i]).length / it.keys.length : 0;
}
const pct = v => Math.round(v * 100);
const ring = (v, size = 54) => { const r = size / 2 - 5, c = 2 * Math.PI * r; return `<svg class="ering" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="bg"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="fg" stroke-dasharray="${(c * v).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 ${size / 2} ${size / 2})"/><text x="50%" y="50%" dy=".35em" text-anchor="middle">${pct(v)}</text></svg>`; };
const nrTxt = r => r.nr.length > 1 ? `${r.nr[0]}–${r.nr[r.nr.length - 1]}` : r.nr[0];
const item = id => X.E.REG.find(r => r.id === id) || X.E.GQ.find(g => g.id === id) || X.E.EX.find(x => x.id === id);
const fig = k => X.E.FIG[k] ? `<div class="efig">${X.E.FIG[k]}</div>` : '';
const initFigs = ks => ks.forEach(k => { try { FIGINIT[k] && FIGINIT[k](); } catch (e) { } });
// Lektioner i Lær, der dækker hvert fysiologispørgsmål (kapitel, lektionsnummer, titel).
const LEKT = {
  hjerte: [['kredslob', 2, 'Hjertets pumpe og el-system']], kar: [['kredslob', 3, 'Kar, blodtryk og lymfe']], bt: [['kredslob', 5, 'Blodtryksregulering og ortostase'], ['kredslob', 3, 'Kar, blodtryk og lymfe'], ['kredslob', 2, 'Hjertets pumpe og el-system']],
  odem: [['kredslob', 3, 'Kar, blodtryk og lymfe']], kreds: [['fysiologi', 4, 'Kredsløb, vejrtrækning og varme under arbejde']], mv: [['kredslob', 2, 'Hjertets pumpe og el-system'], ['fysiologi', 4, 'Kredsløb, vejrtrækning og varme under arbejde']],
  statisk: [['fysiologi', 5, 'Statisk arbejde'], ['fysiologi', 4, 'Kredsløb, vejrtrækning og varme under arbejde']], o2co2: [['kredslob', 6, 'Gastransport'], ['kredslob', 4, 'Lungerne og vejrtrækningen']], andreg: [['kredslob', 6, 'Gastransport og regulering'], ['kredslob', 4, 'Lungerne og vejrtrækningen'], ['fysiologi', 4, 'Kredsløb, vejrtrækning og varme under arbejde']], blod: [['kredslob', 3, 'Kar, blodtryk og lymfe']],
  lungevol: [['kredslob', 4, 'Lungerne og vejrtrækningen']], insp: [['kredslob', 4, 'Lungerne og vejrtrækningen']],
  fiber: [['fysiologi', 2, 'Fibertyper og muskelarbejde']], maks: [['fysiologi', 1, 'Sådan trækker en muskel sammen'], ['fysiologi', 2, 'Fibertyper og muskelarbejde']], opbyg: [['fysiologi', 1, 'Sådan trækker en muskel sig sammen']],
  styrke: [['fysiologi', 2, 'Fibertyper og muskelarbejde']], kondi: [['fysiologi', 4, 'Kredsløb, vejrtrækning og varme under arbejde']], energi: [['fysiologi', 3, 'Energisystemerne'], ['fordoejelse', 3, 'Energi og energibehov']],
  kulh: [['fordoejelse', 2, 'Fra mad til næringsstof'], ['fordoejelse', 6, 'Blodsukker og insulin']], kost: [['fordoejelse', 4, 'Kostråd og næringsstoffer'], ['fordoejelse', 3, 'Energi og energibehov']]
};
export const eksForLekt = (kap, n) => (OB.EKS?.EX || []).filter(it => (LEKT[it.id] || []).some(([k, m]) => k === kap && m === n)).map(it => ({ id: it.id, titel: it.titel }));
const lektBox = it => { const L = (LEKT[it.id] || []).filter(([k, n]) => OB.LEKTIONER[k] && OB.LEKTIONER[k][n - 1]); return `<section class="esec"><h2>Læs op og øv</h2><ul class="plain" style="display:grid;gap:8px">${L.map(([k, n]) => `<li><a href="#${k}-${n}">${esc(OB.LEKTIONER[k][n - 1].titel)}</a></li>`).join('')}<li><a href="#tutor/eksamen/${encodeURIComponent(it.titel)}">Spørg tutoren om «${esc(it.titel)}»</a></li></ul></section>`; };
const TYPE = { Kendt: 'Kendt spørgsmål', Ekstra: 'Ekstra', 'Øvelse': 'Øvelse', Forel: 'Fra forelæsning' };
const plRow = pl => (pl && pl.length) ? `<section class="esec"><h2>Plancher</h2><div class="ethumbs">${pl.filter(p => OB.PLANCHER[p]).map(p => `<button data-pl="${p}" title="${esc(OB.PLANCHER[p].t)}"><img loading="lazy" src="${X.src(p)}" alt="${esc(OB.PLANCHER[p].t)}"><span>${esc(OB.PLANCHER[p].t)}</span></button>`).join('')}</div></section>` : '';
const bindPl = root => $$('[data-pl]', root).forEach(b => b.onclick = () => X.openPlate(b.dataset.pl));

// muskel → lektion i Origo (hvis den findes)
let MLES = null;
function lessonOf(name) {
  if (!MLES) { MLES = {}; for (const [kap, L] of Object.entries(OB.LEKTIONER)) L.forEach((l, i) => (l.strukturer || []).forEach(k => { const m = OB.MUSKLER[k]; if (m) MLES[m.n.toLowerCase()] = `${kap}-${i + 1}`; })); }
  return MLES[(name || '').toLowerCase()];
}

// ---------- fysiologi-hub ----------
function fysHub() {
  const E = X.E, L = E.EX.filter(x => PRIVAT || x.type !== 'Forel'), tot = L.reduce((a, it) => a + prog(it), 0) / L.length, e = st();
  const tile = it => { const p = prog(it), o = e.oral[it.id]; return `<a class="etile" href="#eks/${it.id}"><span class="et">${esc(it.titel)}</span><span class="es">${TYPE[it.type] || ''}</span><span class="ebar"><i style="width:${pct(p)}%"></i></span><span class="em">${pct(p)} % klar${o ? ` · mundtligt ${o.p} %` : ''}</span></a>`; };
  const emner = [...new Set(L.map(x => x.emne))];
  X.app.innerHTML = `<div class="eks">
  <a class="eback" href="#eksamen">← Eksamen</a>
  <div class="ehero"><div><div class="kick">Eksamen · 3. semester · humanfysiologi og ernæringslære</div><h1>Fysiologi-<i style="font-weight:500">eksamen</i></h1>
  <p class="lead">Til prøven trækker du et kendt eksamensspørgsmål sammen med en ukendt case. Du har 40 minutters forberedelse og 15 minutter til fysiologi. Her kan du øve dem ét ad gangen.</p></div>
  <div class="estat">${ring(tot, 92)}<span>samlet klar<br>${L.length} spørgsmål</span></div></div>
  <div class="edraw card" id="fDraw"><div><span class="eyebrow">Generalprøve</span><h2>Træk et fysiologispørgsmål</h2><p class="mut" style="margin:6px 0 0">Forbered dig, og forklar det højt, før du åbner svarene.</p></div><button class="btn acc" id="fDrawB">Træk et spørgsmål</button><div id="fDrawOut" class="edres" hidden></div></div>
  <section class="eblock"><div class="ebh"><h2>Det skal du også kunne inddrage</h2><p class="mut">Ud over selve spørgsmålet forholder du dig til tre refleksionsspørgsmål.</p></div>
    <div class="egrid"><div class="etile" style="cursor:default"><span class="enr">1</span><span class="et">En skriftlig studieopgave</span><span class="es">En opgave fra faget Humanfysiologi og ernæringslære.</span></div><div class="etile" style="cursor:default"><span class="enr">2</span><span class="et">En fysiologisk test</span><span class="es">En test, I har mødt i uddannelsen, og hvad den viser.</span></div><div class="etile" style="cursor:default"><span class="enr">3</span><span class="et">Mindst to målgrupper</span><span class="es">Fx børn, unge, ældre inaktive, undervægtige, overvægtige, diabetes eller KOL.</span></div></div></section>
  <section class="eblock"><div class="ebh"><h2>Spørgsmålene</h2><p class="mut">Stikord, modelbesvarelse, figurer og quiz til hvert spørgsmål.</p></div>
    ${emner.map(em => `<h3 class="eh3">${esc(em)}</h3><div class="egrid">${L.filter(x => x.emne === em).map(tile).join('')}</div>`).join('')}</section></div>`;
  $('#fDrawB').onclick = () => {
    const pool = L.filter(x => x.type === 'Kendt'), q = pool[Math.random() * pool.length | 0], o = $('#fDrawOut');
    o.hidden = false; o.classList.remove('in'); void o.offsetWidth; o.classList.add('in');
    o.innerHTML = `<a class="edcard" href="#eks/${q.id}"><span class="eyebrow">${esc(q.emne)}</span><b>${esc(q.titel)}</b><span class="mut">${esc(q.q)}</span></a>
      <div class="edact"><button class="btn acc" id="fOral">Øv mundtligt</button><span class="note">Tænk også på en studieopgave, en test og to målgrupper.</span></div>`;
    $('#fOral').onclick = () => oral([q]);
  };
}

// ---------- hub ----------
function hub() {
  const E = X.E, e = st();
  const all = [...E.REG, ...E.GQ, ...E.EX], tot = all.reduce((a, it) => a + prog(it), 0) / all.length;
  const days = X.S.eksamen ? Math.ceil((new Date(X.S.eksamen + 'T12:00:00') - new Date(new Date().toISOString().slice(0, 10) + 'T12:00:00')) / 864e5) : null;
  const tile = (it, href, nr, t, sub) => { const p = prog(it), o = e.oral[it.id]; return `<a class="etile" href="#eks/${href}"><span class="enr">${nr}</span><span class="et">${esc(t)}</span>${sub ? `<span class="es">${esc(sub)}</span>` : ''}<span class="ebar"><i style="width:${pct(p)}%"></i></span><span class="em">${pct(p)} % klar${o ? ` · mundtligt ${o.p} %` : ''}</span></a>`; };
  const emner = [...new Set(E.EX.map(x => x.emne))];
  X.app.innerHTML = `<div class="eks">
  <div class="ehero">
    <div><div class="kick">Eksamen · 2. semester</div><h1>Bliv klar til <i style="font-weight:500">eksamen</i></h1>
    <p class="lead">Til den mundtlige anatomieksamen trækker du én region og ét generelt spørgsmål. Her har du modelbesvarelser, stikord, figurer og en timer, så du kan øve dig i at sige det højt.</p></div>
    <div class="estat">${ring(tot, 92)}<span>samlet klar<br>${days !== null && days >= 0 ? `<b>${days}</b> dage til eksamen` : '<a href="#hjem">Sæt eksamensdato</a>'}</span></div>
  </div>
  <a class="card efysb" href="#eks/fys"><span><span class="eyebrow">Eksamen · 3. semester</span><b>Fysiologi-eksamen</b><span class="mut">De kendte eksamensspørgsmål om kredsløb, åndedræt, muskler, træning og stofskifte.</span></span><span class="btn acc">Åbn</span></a>
  <div class="edraw card" id="eDraw">
    <div><span class="eyebrow">Generalprøve</span><h2>Træk dit spørgsmål</h2><p class="mut" style="margin:6px 0 0">Som til eksamen: en tilfældig region og et tilfældigt generelt spørgsmål. Forbered dig, og forklar det højt.</p></div>
    <button class="btn acc" id="eDrawB"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="8.5" cy="8.5" r="1.6" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/></svg>Træk</button>
    <div id="eDrawOut" class="edres" hidden></div>
  </div>
  <section class="eblock"><div class="ebh"><h2>Anatomi · regioner</h2><p class="mut">Hver region har fem punkter: bevægelser, led, muskler, bindevæv og nerver. Du skal både forklare og vise på skelet og model.</p></div>
    <div class="egrid">${E.REG.map(r => tile(r, r.id, nrTxt(r), r.n, r.kort)).join('')}</div></section>
  <section class="eblock"><div class="ebh"><h2>Generelle spørgsmål</h2><p class="mut">Spørgsmål 6–17. Du trækker ét af dem sammen med din region.</p></div>
    <div class="egrid">${E.GQ.map(g => tile(g, g.id, g.nr, g.t, '')).join('')}</div></section>
  ${FOR() ? `<section class="eblock"><div class="ebh"><h2>Holdets forelæsninger</h2><span class="echip">Holdet</span><p class="mut">${FOR().filer.length} filer og ${FOR().filer.reduce((a, f) => a + f.antal, 0)} slides fra holdets forelæsninger, søgbare slide for slide. Låst op med holdkoden: del ikke koden uden for holdet.</p></div>
    <a class="etile eordt" href="#eks/ordbog"><span class="enr">Aa</span><span class="et">Anatomisk ordbog</span><span class="es">${FOR().ORD.length} latinske og græske ord forklaret. Ordene er også understreget i forelæsningerne, så du kan trykke på dem.</span></a>
    ${FOR().GR.map(ty => `<h3 class="eh3">${ty}</h3><div class="egrid">${FOR().filer.filter(f => f.g === ty).map(f => `<a class="etile efile" href="#eks/f-${f.id}"><span class="et">${esc(fN(f))}</span><span class="es">${f.antal} slides${f.reg.length ? ' · region ' + f.reg.map(r => nrTxt(item(r))).join(', ') : ''}</span><span class="em">${esc(f.fil)}</span></a>`).join('')}</div>`).join('')}</section>` : lockBox()}
  <section class="eblock eduo">
    <a class="card eprove" href="#eks/prove"><span class="eyebrow">Prøveeksamen</span><h2>Test dig selv på tid</h2><p class="mut">${E.MOCK.mc.length} multiple choice, ${E.MOCK.kort.length} korte og ${E.MOCK.lang.length} lange spørgsmål med modelsvar.${e.mock.best != null ? ` Din bedste score: <b>${e.mock.best} af ${E.MOCK.mc.length}</b>.` : ''}</p><span class="btn line" style="align-self:flex-start">Start prøveeksamen</span></a>
    <details class="card eguide"><summary><span class="eyebrow">Sådan bygger du dit svar</span><h2>Samme rækkefølge hver gang</h2></summary>
      <ol class="esteps"><li><b>Find regionen frem</b> på skelet og model, så du har noget at pege på.</li><li><b>Funktionel anatomi:</b> ét led ad gangen: bevægelse → akse og plan → udslag → muskler. Giv et eksempel på koncentrisk, excentrisk og statisk arbejde.</li><li><b>Leddene:</b> ledtype → ledflader → frihedsgrader → kapsel → ligamenter (og hvad de hindrer) → fibrobrusk.</li><li><b>Musklerne:</b> gruppér dem efter funktion eller loge, og nævn udspring, hæfte, funktion og nerve for de vigtigste.</li><li><b>Bindevæv:</b> fascier, retinakler, seneskeder, bursae, aponeuroser og tunneler.</li><li><b>Nerverne:</b> plexus og segmenter → forløb → innervation → en typisk skade.</li></ol></details>
  </section></div>`;
  lockWire();
  $('#eDrawB').onclick = () => {
    const r = E.REG[Math.random() * E.REG.length | 0], nr = r.nr[Math.random() * r.nr.length | 0], g = E.GQ[Math.random() * E.GQ.length | 0];
    const o = $('#eDrawOut'); o.hidden = false; o.classList.remove('in'); void o.offsetWidth; o.classList.add('in');
    o.innerHTML = `<a class="edcard" href="#eks/${r.id}"><span class="eyebrow">Region ${nr}</span><b>${esc(r.n)}</b><span class="mut">${esc(r.kort)}</span></a><span class="eplus">+</span><a class="edcard" href="#eks/${g.id}"><span class="eyebrow">Generelt spørgsmål ${g.nr}</span><b>${esc(g.t)}</b><span class="mut">${esc(g.q)}</span></a>
      <div class="edact"><button class="btn acc" id="eDrawOral">Øv mundtligt: region + spørgsmål</button><span class="note">Forbered dig i et par minutter, og forklar det højt, før du åbner svarene.</span></div>`;
    $('#eDrawOral').onclick = () => oral([r, g]);
  };
}

// ---------- fælles: header, status, stikord ----------
function header(kick, title, lead, it, extra = '') {
  const o = st().oral[it.id], fy = X.E.EX.includes(it);
  return `<div class="ehead"><a class="eback" href="${fy ? '#eks/fys' : '#eksamen'}">← ${fy ? 'Fysiologi-eksamen' : 'Eksamen'}</a><div class="kick">${kick}</div><h1>${esc(title)}</h1>${lead ? `<p class="lead">${lead}</p>` : ''}
  <div class="eacts"><button class="btn acc" data-oral>${ico('mic')}Øv mundtligt</button>${extra}<span class="eprog">${ring(prog(it), 44)}<span>${o ? `Sidste mundtlige: <b>${o.p} %</b><br>${o.d}` : 'Ikke øvet<br>mundtligt endnu'}</span></span></div></div>`;
}
const ico = n => ({ mic: '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' }[n]);
function keyList(it) {
  const k = st().k[it.id] || [];
  return `<section class="esec ekeys"><h2>Stikord du skal nå</h2><p class="mut" style="margin:0 0 10px">Sæt flueben, når du kan forklare punktet uden at kigge.</p><ul class="echeck">${it.keys.map((t, i) => `<li><label><input type="checkbox" data-k="${i}"${k[i] ? ' checked' : ''}><span>${esc(t)}</span></label></li>`).join('')}</ul></section>`;
}
function bindKeys(it, root) {
  $$('[data-k]', root).forEach(c => c.onchange = () => { const e = st(); (e.k[it.id] ||= [])[+c.dataset.k] = c.checked; X.save(); refreshProg(it); });
  $$('[data-oral]', root).forEach(b => b.onclick = () => oral([it]));
}
function refreshProg(it) { const p = $('.eprog .ering'); if (p) p.outerHTML = ring(prog(it), 44); }
const answer = (svar) => svar.filter(s => PRIVAT || !s[2]).map(([h, html, priv], i) => `<details class="eans"${i === 0 ? ' open' : ''}><summary><span class="ai">${i + 1}</span><span>${esc(h)}</span>${priv ? '<span class="echip">Forelæsningsnote</span>' : ''}</summary><div class="eansb">${html}</div></details>`).join('');

// ---------- region ----------
function region(r) {
  const E = X.E, e = st(), q = e.q[r.id] || [];
  const stat = i => `<div class="estatus" role="group" aria-label="Hvor godt sidder det?">${['Ikke endnu', 'Næsten', 'Sidder'].map((t, v) => `<button data-q="${i}" data-v="${v}" aria-pressed="${(q[i] ?? -1) === v}">${t}</button>`).join('')}</div>`;
  const sec = (i, body) => `<section class="esec" id="s${i}"><div class="esh"><span class="ai">${i + 1}</span><div><h2>${E.AQS[i]}</h2><p class="mut">${esc(E.AQ[i])}</p></div>${stat(i)}</div>${body}</section>`;
  const mus = r.mus.map(id => { const m = E.MREF[id]; if (!m) return ''; const les = lessonOf(m.n); return `<div class="emus"><b>${esc(m.n)}</b>${m.r ? `<span class="eyebrow">${esc(m.r)}</span>` : ''}<dl><dt>Udspring</dt><dd>${esc(m.o)}</dd><dt>Hæfte</dt><dd>${esc(m.i)}</dd><dt>Funktion</dt><dd>${esc(m.f)}</dd><dt>Nerve</dt><dd>${esc(m.inn)} ${m.rod ? `<span class="rod">${esc(m.rod)}</span>` : ''}</dd></dl>${les ? `<a href="#${les}" class="elink">Se i lektionen →</a>` : ''}</div>`; }).join('');
  const demo = e.demo[r.id] || [];
  X.app.innerHTML = `<div class="eks"><div class="lesson">
  <aside class="lside eside"><a href="#eksamen" class="eyebrow" style="text-decoration:none">Eksamen · region ${nrTxt(r)}</a>
    <ol>${['Overblik', ...E.AQS, ...(FOR()?.UND[r.id] ? ['Fra forelæsningen'] : []), 'Demonstrér', 'Plancher'].map((t, i, A) => `<li><a href="#" data-go="${i === 0 ? 'top' : i <= 5 ? 's' + (i - 1) : t === 'Fra forelæsningen' ? 'su' : t === 'Demonstrér' ? 'sd' : 'sp'}"><span class="nr">${i >= 1 && i <= 5 ? i : ''}</span>${t}${i >= 1 && i <= 5 && q[i - 1] === 2 ? '<span class="ok">✓</span>' : ''}</a></li>`).join('')}</ol>
    <div class="note">Andre regioner</div><div class="erel">${E.REG.map(x => `<a href="#eks/${x.id}"${x.id === r.id ? ' aria-current="page"' : ''}>${nrTxt(x)}</a>`).join('')}</div></aside>
  <article class="lart" id="top">
  ${header(`Region ${nrTxt(r)} · ${esc(r.kort)}`, r.n, esc(r.ov), r)}
  ${forLinks(forOf('reg', r.id))}
  ${sec(0, `<div class="etw"><table class="etab"><thead><tr><th>Led</th><th>Bevægelse</th><th>Akse og plan</th><th>Udslag</th><th>Muskler</th></tr></thead><tbody>${r.bev.map(b => `<tr${b[0] ? ' class="grp"' : ''}><td data-l="Led"><b>${esc(b[0])}</b></td><td data-l="Bevægelse"><b>${esc(b[1])}</b></td><td data-l="Akse og plan">${esc(b[2])}</td><td data-l="Udslag" class="num">${esc(b[3])}</td><td data-l="Muskler">${esc(b[4])}</td></tr>`).join('')}</tbody></table></div>
    <p class="note">Udslag er omtrentlige normalværdier. Bøgerne angiver lidt forskellige tal.</p>
    <h3>Muskelarbejde: eksempler du kan bruge</h3><ul class="elist">${r.arb.map(a => `<li>${a}</li>`).join('')}</ul>
    <div class="ebox"><b>Husk typerne.</b> <b>Koncentrisk</b>: musklen forkortes og accelererer. <b>Excentrisk</b>: musklen forlænges under spænding og bremser. <b>Statisk</b>: spænding uden længdeændring.</div>`)}
  ${sec(1, `<div class="eleds">${r.led.map(l => `<div class="eled"><h3>${esc(l.n)}</h3><dl><dt>Ledtype</dt><dd>${esc(l.type)}</dd>${l.fl ? `<dt>Ledflader</dt><dd>${esc(l.fl)}</dd>` : ''}${l.fr ? `<dt>Frihedsgrader</dt><dd>${esc(l.fr)}</dd>` : ''}${l.ka ? `<dt>Kapsel</dt><dd>${esc(l.ka)}</dd>` : ''}${l.lig && l.lig.length ? `<dt>Ligamenter</dt><dd><ul>${l.lig.map(([n, d]) => `<li><b>${esc(n)}</b>: ${esc(d)}</li>`).join('')}</ul></dd>` : ''}${l.fi ? `<dt>Fibrobrusk</dt><dd>${esc(l.fi)}</dd>` : ''}${l.an ? `<dt>Husk</dt><dd>${esc(l.an)}</dd>` : ''}</dl></div>`).join('')}</div>`)}
  ${sec(2, `<div class="emgrid">${mus}</div>`)}
  ${sec(3, `<div class="ebind">${r.bind.map(([n, d]) => `<div><b>${esc(n)}</b><p>${esc(d)}</p></div>`).join('')}</div>`)}
  ${sec(4, `<div class="enerv">${r.nerv.map(n => `<div class="env"><div class="envh"><b>${esc(n[0])}</b><span class="rod">${esc(n[1])}</span></div><dl><dt>Forløb</dt><dd>${esc(n[2])}</dd><dt>Forsyner</dt><dd>${esc(n[3])}</dd>${n[4] ? `<dt>Klinik</dt><dd>${esc(n[4])}</dd>` : ''}</dl></div>`).join('')}</div>`)}
  ${undSec(r)}
  <section class="esec" id="sd"><h2>Det skal du kunne demonstrere</h2><ul class="echeck">${r.demo.map((d, i) => `<li><label><input type="checkbox" data-d="${i}"${demo[i] ? ' checked' : ''}><span>${esc(d)}</span></label></li>`).join('')}</ul></section>
  <div id="sp">${plRow(r.pl)}</div>
  <section class="esec"><h2>Sammen med regionen trækker du</h2><div class="echips">${E.GQ.map(g => `<a class="echip2" href="#eks/${g.id}">${g.nr}. ${esc(g.t)}</a>`).join('')}</div></section>
  </article></div></div>`;
  const root = X.app;
  $$('[data-q]', root).forEach(b => b.onclick = () => { const e = st(); (e.q[r.id] ||= [])[+b.dataset.q] = +b.dataset.v; X.save(); $$(`[data-q="${b.dataset.q}"]`, root).forEach(x => x.setAttribute('aria-pressed', x === b)); refreshProg(r); });
  $$('[data-d]', root).forEach(c => c.onchange = () => { const e = st(); (e.demo[r.id] ||= [])[+c.dataset.d] = c.checked; X.save(); });
  $$('[data-go]', root).forEach(a => a.onclick = ev => { ev.preventDefault(); const t = document.getElementById(a.dataset.go); t && t.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  $$('[data-oral]', root).forEach(b => b.onclick = () => oral([r]));
  bindPl(root);
}

function undSec(r) {
  const U = FOR()?.UND[r.id]; if (!U) return '';
  const MN = OB.FOR.MN || {};
  const led = (U.led || []).map(l => `<div class="eled"><h3>${esc(l.n)}</h3><dl>${[['kl', 'Klassifikation'], ['hoved', 'Ledhoved'], ['skaal', 'Ledskål'], ['kapsel', 'Kapsel'], ['intra', 'Intraartikulært'], ['ekstra', 'Ekstraartikulært'], ['bev', 'Bevægelser']].filter(([k]) => l[k]).map(([k, t]) => `<dt>${t}</dt><dd>${esc(l[k])}</dd>`).join('')}</dl></div>`).join('');
  return `<section class="esec eund" id="su"><div class="esh"><span class="ai" style="background:var(--s2);color:var(--ink)">F</span><div><h2>Fra forelæsningen</h2><p class="mut">${esc(U.src)}. Undervisningens egen opdeling og ordvalg. <span class="echip" style="margin:0">Holdet</span></p></div></div>
    ${led ? `<h3>Leddene, som underviseren gennemgik dem</h3><div class="eleds">${led}</div>` : ''}
    ${(U.grp || []).length ? `<h3>Musklerne i grupper</h3><div class="egrp">${U.grp.map(([t, ids]) => `<div><b>${esc(t)}</b><span>${ids.map(i => esc(MN[i] || i)).join(', ')}</span></div>`).join('')}</div>` : ''}
    ${(U.bones || []).length ? `<h3>Knoglepunkter</h3><ul class="elist">${U.bones.map(b => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}
    ${(U.extra || []).length ? `<div class="ebind">${U.extra.map(([n, d]) => `<div><b>${esc(n)}</b><p>${esc(d)}</p></div>`).join('')}</div>` : ''}
    ${(U.huske || []).length ? `<div class="ebox"><b>Huskeregler.</b> ${U.huske.map(esc).join(' ')}</div>` : ''}
    ${(U.klinik || []).length ? `<h3>Klinik fra forelæsningen</h3><ul class="elist">${U.klinik.map(k => `<li>${esc(k)}</li>`).join('')}</ul>` : ''}
    ${(U.summe || []).length ? `<h3>Kan du svare på det?</h3><ol class="esumme">${U.summe.map(q => `<li>${esc(q)}</li>`).join('')}</ol>` : ''}
  </section>`;
}

// ---------- generelt spørgsmål / fysiologi ----------
function question(it) {
  const isG = !!X.E.GQ.includes(it), figs = isG ? [...(it.af || []).map(f => 'A_' + f), ...(it.figs || [])] : (it.figs || []);
  const quiz = (it.quiz || []).map(([q, r, f, x], i) => { const opts = shuffle([r, ...f]); return `<div class="eq" data-i="${i}"><p><b>${i + 1}.</b> ${esc(q)}</p><div class="eqo">${opts.map(o => `<button data-ok="${o === r}">${esc(o)}</button>`).join('')}</div><p class="eqx" hidden>${esc(x)}</p></div>`; }).join('');
  X.app.innerHTML = `<div class="eks"><div class="esingle">
  ${header(isG ? `Generelt spørgsmål ${it.nr}` : `Fysiologi · ${esc(it.emne)}${TYPE[it.type] ? ' · ' + TYPE[it.type] : ''}`, isG ? it.t : it.titel, esc(it.q), it, isG && it.link ? '' : '')}
  ${forLinks(forOf(isG ? 'gq' : 'ex', it.id))}
  ${keyList(it)}
  ${isG ? '' : lektBox(it)}
  ${figs.length ? `<section class="esec"><h2>Figurer</h2><div class="efigs">${figs.map(fig).join('')}</div></section>` : ''}
  <section class="esec"><h2>Modelbesvarelse</h2><p class="mut" style="margin:0 0 12px">Prøv at svare selv først. Åbn så ét afsnit ad gangen.</p>${answer(it.svar)}</section>
  ${it.formler && it.formler.length ? `<section class="esec"><h2>Formler</h2><div class="eform">${it.formler.map(([n, f]) => `<div><span>${esc(n)}</span><b>${esc(f)}</b></div>`).join('')}</div></section>` : ''}
  ${it.praksis ? `<section class="esec ebox2"><h2>I praksis</h2>${it.praksis}</section>` : ''}
  ${quiz ? `<section class="esec"><h2>Quiz <span class="mut" id="eqs" style="font:500 15px var(--sans)"></span></h2><div class="eqs">${quiz}</div></section>` : ''}
  ${plRow(it.pl)}
  </div></div>`;
  const root = X.app; bindKeys(it, root); bindPl(root); initFigs(figs);
  let right = 0, done = 0;
  $$('.eq', root).forEach(q => q.onclick = ev => {
    const b = ev.target.closest('button'); if (!b || q.dataset.done) return; q.dataset.done = 1; done++;
    const ok = b.dataset.ok === 'true'; if (ok) right++;
    $$('button', q).forEach(x => { x.disabled = true; if (x.dataset.ok === 'true') x.classList.add('r'); }); if (!ok) b.classList.add('w');
    $('.eqx', q).hidden = false; $('#eqs').textContent = `${right} af ${done} rigtige`;
  });
}
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

// ---------- ordbog ----------
let ORDRE = null, ORDM = null;
function ordify(html) {
  const O = FOR()?.ORD; if (!O) return html;
  if (!ORDRE) { ORDM = {}; O.forEach(o => ORDM[o[0].toLowerCase()] = o); const w = O.map(o => o[0]).filter(t => t.length >= 4 && !/\s/.test(t)).sort((a, b) => b.length - a.length).map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')); ORDRE = new RegExp(`(?<![\\p{L}])(${w.join('|')})(?![\\p{L}])`, 'giu'); }
  return html.replace(/(<[^>]*>)|([^<]+)/g, (m, tag, txt) => tag || txt.replace(ORDRE, x => { const o = ORDM[x.toLowerCase()]; return o ? `<button class="eord" data-o="${esc(o[0])}">${x}</button>` : x; }));
}
function ordTip(root) {
  root.addEventListener('click', e => {
    const b = e.target.closest('.eord'); const old = $('.eordtip'); if (old) old.remove(); if (!b) return;
    const o = ORDM[b.dataset.o.toLowerCase()], r = b.getBoundingClientRect(), t = document.createElement('div'); t.className = 'eordtip';
    t.innerHTML = `<b>${esc(o[0])}</b> <span>${esc(o[1])}</span><p>${esc(o[2])}</p>`; document.body.appendChild(t);
    t.style.left = Math.max(8, Math.min(innerWidth - t.offsetWidth - 8, r.left + scrollX)) + 'px'; t.style.top = (r.bottom + scrollY + 6) + 'px';
  });
}
function ordbog() {
  const O = FOR().ORD, letters = [...new Set(O.map(o => o[0][0].toUpperCase()))];
  X.app.innerHTML = `<div class="eks"><div class="esingle">
  <div class="ehead"><a class="eback" href="#eksamen">← Eksamen</a><div class="kick">Holdets forelæsninger · <span class="echip" style="margin:0">Holdet</span></div><h1>Anatomisk ordbog</h1>
  <p class="lead">Hvad betyder de latinske og græske ord egentlig? Når du kender ordet, er navnet lettere at huske: <i>clavicula</i> betyder "lille nøgle". Fra jeres underviser i anatomi.</p></div>
  <div class="esearch"><input type="search" id="oq" placeholder="Søg, fx brevis eller kraveben" aria-label="Søg i ordbogen"><span class="note" id="oqn">${O.length} ord</span></div>
  <div class="eletters">${letters.map(l => `<a href="#" data-l="${l}">${l}</a>`).join('')}</div>
  <div class="eords">${O.map(o => `<div class="eo" id="o-${esc(o[0][0].toUpperCase())}" data-q="${esc((o[0] + ' ' + o[2]).toLowerCase())}"><b>${esc(o[0])}</b><span class="mut">${esc(o[1])}</span><p>${esc(o[2])}</p></div>`).join('')}</div></div></div>`;
  const q = $('#oq'), all = $$('.eo');
  q.oninput = () => { const v = q.value.trim().toLowerCase(); let n = 0; all.forEach(a => { const ok = !v || a.dataset.q.includes(v); a.hidden = !ok; if (ok) n++; }); $('#oqn').textContent = `${n} ord`; };
  $$('[data-l]').forEach(a => a.onclick = e => { e.preventDefault(); q.value = ''; q.oninput(); const t = $('#o-' + a.dataset.l); t && t.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
}

// ---------- en forelæsning ----------
function lecture(f) {
  const rel = [...f.reg.map(r => item(r)), ...f.gq.map(g => item(g)), ...f.ex.map(x => item(x))].filter(Boolean);
  const line = l => l.includes(' | ') ? `<div class="etrow">${l.split(' | ').map(c => `<span>${esc(c)}</span>`).join('')}</div>` : `<li>${esc(l)}</li>`;
  const card = sl => `<article class="eslide" data-q="${esc((sl.l.join(' ') + ' ' + sl.n).toLowerCase())}"><span class="esn">${sl.nr}</span><div><h3>${esc(sl.l[0] || 'Uden titel')}</h3>${sl.l.length > 1 ? `<ul>${sl.l.slice(1).map(line).join('')}</ul>` : ''}${sl.n ? `<details class="enote"><summary>Underviserens noter</summary><p>${esc(sl.n)}</p></details>` : ''}</div></article>`;
  X.app.innerHTML = `<div class="eks"><div class="esingle">
  <div class="ehead"><a class="eback" href="#eksamen">← Eksamen</a><div class="kick">Holdets forelæsninger · ${esc(f.typ)} · <span class="echip" style="margin:0">Holdet</span></div><h1 id="fTitel">${esc(fN(f))}</h1><div class="frename"><button class="pill" id="fRen">Giv den dit eget navn</button>${X.S.fnavn?.[f.id] ? `<span class="mut small">Holdets navn: ${esc(f.t)}</span>` : ''}</div>
  <p class="lead">${f.antal} slides fra <i>${esc(f.fil)}</i>. Kun teksten er med. Billederne finder du i selve filen, slide-numrene passer.</p>
  ${rel.length ? `<div class="echips">${rel.map(it => `<a class="echip2" href="#eks/${it.id}">${it.led ? 'Region ' + nrTxt(it) + ': ' + esc(it.n) : it.nr ? esc(it.nr + '. ' + it.t) : esc(it.titel)}</a>`).join('')}</div>` : ''}</div>
  <div class="esearch"><input type="search" id="fq" placeholder="Søg i forelæsningen, fx menisk eller n. femoralis" aria-label="Søg i forelæsningen"><span class="note" id="fqn">${f.s.length} slides med tekst</span></div>
  <div class="eslides">${ordify(f.s.map(card).join(''))}</div>
  <div style="margin-top:28px">${X.noteBox('f:' + f.id, 'forelæsningen')}</div></div></div>`;
  ordTip(X.app);
  X.noteWire('f:' + f.id);
  $('#fRen').onclick = () => {
    const nyt = prompt('Dit eget navn til forelæsningen (tomt = holdets navn):', fN(f)); if (nyt === null) return;
    const v = nyt.trim().slice(0, 80); if (!X.S.fnavn) X.S.fnavn = {};
    if (!v || v === f.t) delete X.S.fnavn[f.id]; else X.S.fnavn[f.id] = v;
    X.save(); lecture(f);
  };
  const q = $('#fq'), all = $$('.eslide');
  q.oninput = () => { const v = q.value.trim().toLowerCase(); let n = 0; all.forEach(a => { const ok = !v || a.dataset.q.includes(v); a.hidden = !ok; if (ok) n++; }); $('#fqn').textContent = v ? `${n} slides matcher` : `${f.s.length} slides med tekst`; };
}

// ---------- prøveeksamen ----------
function mock() {
  const M = X.E.MOCK, e = st();
  X.app.innerHTML = `<div class="eks"><div class="esingle">
  <div class="ehead"><a class="eback" href="#eksamen">← Eksamen</a><div class="kick">Prøveeksamen</div><h1>Test dig selv</h1><p class="lead">Del 1 er multiple choice. Del 2 og 3 er korte og lange skriftlige spørgsmål: skriv eller sig dit svar, før du åbner modelsvaret.</p>
  <div class="eacts"><button class="btn acc" id="mStart">Start uret · 45 min</button><span class="etimer" id="mT">45:00</span>${e.mock.best != null ? `<span class="note">Bedste score i del 1: ${e.mock.best} af ${M.mc.length}</span>` : ''}</div></div>
  <section class="esec"><h2>Del 1 · Multiple choice</h2><div class="eqs">${M.mc.map(([q, a, r, x], i) => `<div class="eq" data-r="${r}"><p><b>${i + 1}.</b> ${esc(q)}</p><div class="eqo">${a.map((o, j) => `<button data-j="${j}">${esc(o)}</button>`).join('')}</div><p class="eqx" hidden>${esc(x)}</p></div>`).join('')}</div>
  <div class="eresult" id="mRes" hidden></div></section>
  <section class="esec"><h2>Del 2 · Korte spørgsmål</h2>${M.kort.map(([q, a], i) => `<div class="eopen"><p><b>${i + 1}.</b> ${esc(q)}</p><textarea rows="3" placeholder="Skriv dit svar her"></textarea><details class="eans"><summary><span>Vis modelsvar</span></summary><div class="eansb">${a}</div></details></div>`).join('')}</section>
  <section class="esec"><h2>Del 3 · Lange spørgsmål</h2>${M.lang.map(([q, a], i) => `<div class="eopen"><p><b>${i + 1}.</b> ${esc(q)}</p><textarea rows="6" placeholder="Skriv dit svar her"></textarea><details class="eans"><summary><span>Vis modelsvar</span></summary><div class="eansb">${a}</div></details></div>`).join('')}</section>
  </div></div>`;
  let right = 0, done = 0, tm = null;
  $$('.eq').forEach(q => q.onclick = ev => {
    const b = ev.target.closest('button'); if (!b || q.dataset.done) return; q.dataset.done = 1; done++;
    const ok = +b.dataset.j === +q.dataset.r; if (ok) right++;
    $$('button', q).forEach(x => { x.disabled = true; if (+x.dataset.j === +q.dataset.r) x.classList.add('r'); }); if (!ok) b.classList.add('w');
    $('.eqx', q).hidden = false;
    if (done === M.mc.length) { const e = st(); e.mock.best = Math.max(e.mock.best ?? 0, right); X.save(); const r = $('#mRes'); r.hidden = false; r.innerHTML = `${ring(right / M.mc.length, 64)}<div><b>${right} af ${M.mc.length} rigtige</b><br><span class="mut">${right / M.mc.length >= 0.8 ? 'Flot. Du er godt med.' : right / M.mc.length >= 0.5 ? 'Godt på vej. Kig på forklaringerne ved dem, du missede.' : 'Brug forklaringerne og regionerne til at få styr på hullerne.'}</span></div>`; }
  });
  $('#mStart').onclick = () => {
    let s = 45 * 60; clearInterval(tm); const t = $('#mT'); t.classList.add('on');
    tm = setInterval(() => { if (!t.isConnected) return clearInterval(tm); s--; t.textContent = `${String(s / 60 | 0).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; if (s <= 0) { clearInterval(tm); t.textContent = 'Tiden er gået'; } }, 1000);
  };
}

// ---------- mundtlig træning ----------
function oral(items) {
  const dlg = document.createElement('div'); dlg.className = 'eoral'; dlg.setAttribute('role', 'dialog'); dlg.setAttribute('aria-modal', 'true'); dlg.setAttribute('aria-label', 'Mundtlig træning');
  const list = items.flatMap(it => (it.led ? X.E.AQS.map((k, i) => ({ it, i, t: `${k}`, s: X.E.AQ[i] })) : it.keys.map((k, i) => ({ it, i, t: k }))));
  const titles = items.map(it => it.led ? `Region ${nrTxt(it)}: ${it.n}` : it.nr ? `Spørgsmål ${it.nr}: ${it.t}` : it.titel);
  let mins = items.some(i => i.led) ? (items.length > 1 ? 15 : 10) : 7, left = 0, tm = null, phase = 'prep';
  const close = () => { clearInterval(tm); dlg.remove(); document.removeEventListener('keydown', esc_); };
  const esc_ = e => { if (e.key === 'Escape') close(); };
  function render() {
    dlg.innerHTML = `<div class="eoin"><button class="eox" aria-label="Luk">×</button>
    ${phase === 'prep' ? `<span class="eyebrow">Mundtlig træning</span><h2>${titles.map(esc).join('<br><span class="mut">+</span> ')}</h2>
      <p class="mut">${items.map(it => esc(it.q || it.ov || '')).filter(Boolean).slice(0, 2).join(' ')}</p>
      <p>Stil dig, så du kan pege på skelet eller model. Sig svaret højt, som om censor sidder foran dig. Stikordene er skjult, til du er færdig.</p>
      <div class="eomins">${[5, 7, 10, 15, 20].map(m => `<button data-m="${m}" aria-pressed="${m === mins}">${m} min</button>`).join('')}</div>
      <button class="btn acc big" id="oGo">Start uret</button>`
    : phase === 'run' ? `<span class="eyebrow">Du har ordet</span><h2 style="font-size:22px">${titles.map(esc).join(' + ')}</h2>
      <div class="eoclock" id="oC"></div><div class="ebar big"><i id="oB"></i></div>
      ${items.some(i => i.led) ? `<ol class="eohint">${X.E.AQS.map(a => `<li>${a}</li>`).join('')}</ol>` : ''}
      <button class="btn acc big" id="oDone">Jeg er færdig</button>`
    : `<span class="eyebrow">Tjek dig selv</span><h2>Hvad fik du med?</h2><p class="mut">Tryk på det, du nåede at forklare ordentligt.</p>
      <ul class="eotick">${list.map((l, j) => `<li><button data-t="${j}" aria-pressed="false"><span class="box"></span><span><b>${esc(l.t)}</b>${l.s ? `<small>${esc(l.s)}</small>` : ''}</span></button></li>`).join('')}</ul>
      <div class="eores" id="oR"></div><button class="btn acc big" id="oSave">Gem resultat</button>`}
    </div>`;
    $('.eox', dlg).onclick = close;
    if (phase === 'prep') { $$('[data-m]', dlg).forEach(b => b.onclick = () => { mins = +b.dataset.m; render(); }); $('#oGo', dlg).onclick = () => { phase = 'run'; left = mins * 60; render(); tick(); tm = setInterval(tick, 1000); }; }
    if (phase === 'run') $('#oDone', dlg).onclick = () => { clearInterval(tm); phase = 'check'; render(); };
    if (phase === 'check') {
      const upd = () => { const n = $$('[aria-pressed=true]', dlg).length; $('#oR', dlg).innerHTML = `${ring(n / list.length, 56)}<span><b>${n} af ${list.length}</b> punkter</span>`; };
      $$('[data-t]', dlg).forEach(b => b.onclick = () => { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); upd(); }); upd();
      $('#oSave', dlg).onclick = () => {
        const e = st(), d = new Date().toLocaleDateString('da-DK', { day: 'numeric', month: 'short' });
        items.forEach(it => {
          const mine = list.map((l, j) => [l, $$('[data-t]', dlg)[j].getAttribute('aria-pressed') === 'true']).filter(([l]) => l.it === it);
          const p = Math.round(mine.filter(x => x[1]).length / mine.length * 100); e.oral[it.id] = { p, d };
          if (it.led) { const q = (e.q[it.id] ||= []); mine.forEach(([l, ok]) => { if (ok && (q[l.i] ?? 0) < 1) q[l.i] = 1; }); }
          else { const k = (e.k[it.id] ||= []); mine.forEach(([l, ok]) => { if (ok) k[l.i] = true; }); }
        });
        X.save(); close(); X.route();
      };
    }
    const f = $('button.big', dlg) || $('.eox', dlg); f && f.focus();
  }
  function tick() {
    const c = $('#oC', dlg); if (!c) return; left--;
    const m = Math.max(0, left); c.textContent = `${String(m / 60 | 0).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
    $('#oB', dlg).style.width = `${100 - m / (mins * 60) * 100}%`; c.classList.toggle('low', m <= 60);
    if (left <= 0) { clearInterval(tm); c.textContent = 'Tiden er gået'; }
  }
  document.body.appendChild(dlg); document.addEventListener('keydown', esc_); render();
}

// ---------- indgang ----------
export async function eksamen(ctx, path) {
  await eksamenInd(ctx, path);
  if ((!path || !['prove', 'fys', 'ordbog'].includes(path) && !path.startsWith('f-') && !item(path)) && ctx.S.udd && ctx.S.udd !== 'fys') ctx.app.insertAdjacentHTML('afterbegin', '<p class="card" style="padding:12px 16px;margin-bottom:16px"><b>Forløbet er skrevet til fysioterapi.</b> Men du kan indsætte dine egne slides, PowerPoints, Word-filer, PDF&#39;er og billeder under <a href="#filer">Mit stof</a> og bruge dem sammen med tutoren, søgningen og kortene.</p>');
}
async function eksamenInd(ctx, path) {
  X = ctx;
  X.app.innerHTML = '<div class="eks eload"><span class="eyebrow">Henter eksamensstof …</span></div>';
  try { await load(); } catch (e) { X.app.innerHTML = '<p>Eksamensstoffet kunne ikke hentes. Prøv at genindlæse siden.</p>'; return; }
  if (KP() && !PRIVAT && X.S.holdkode) { try { await unlock(X.S.holdkode); } catch (e) {} }
  X.E = OB.EKS;
  if (!path) return hub();
  if (path === 'prove') return mock();
  if (path === 'fys') return fysHub();
  if (path === 'ordbog' && FOR()) return ordbog();
  if (path.startsWith('f-')) { const f = FOR()?.filer.find(x => x.id === path.slice(2)); if (f) return lecture(f); }
  const it = item(path); if (!it) return hub();
  it.led ? region(it) : question(it);
}
