// Origo · 3D-visning af en kropsregion. Open3DModel (AnatomyTOOL, CC BY-SA 4.0). Ryggens model har desuden sternocleidomastoideus, longus colli/capitis
// og de suboccipitale muskler fra Z-Anatomy (CC BY-SA 4.0, bygget på BodyParts3D, nu CC BY 4.0). Open3DModel er selv bygget på BodyParts3D og Z-Anatomy..
// Bygget videre på 3D-motoren fra det første Origo. Viser kun højre side.
let T, OC, GL, MO, loading = null, PARTS = null;
const CACHE = {};
const BONES = {"b_vertebraethoracicae":["Vertebrae thoracicae","Brysthvirvler"],"b_vertebraecervicales":["Vertebrae cervicales","Halshvirvler"],"b_vertebraelumbales":["Vertebrae lumbales","Lændehvirvler"],"b_clavicula":["Clavicula","Kraveben"],"b_scapula":["Scapula","Skulderblad"],"b_ossacrum":["Os sacrum","Korsben"],"b_oscoxae":["Os coxae","Hofteben"],"b_phalangesfod":["Phalanges (fod)","Tåknogler"],"b_humerus":["Humerus","Overarmsknogle"],"b_radius":["Radius","Spoleben"],"b_ulna":["Ulna","Albueben"],"b_ossacarpi":["Ossa carpi","Håndrodsknogler"],"b_phalangeshnd":["Phalanges (hånd)","Fingerknogler"],"b_ossametacarpi":["Ossa metacarpi","Mellemhåndsknogler"],"b_femur":["Femur","Lårben"],"b_tibia":["Tibia","Skinneben"],"b_fibula":["Fibula","Lægben"],"b_talus":["Talus","Springben"],"b_patella":["Patella","Knæskal"],"b_calcaneus":["Calcaneus","Hælben"],"b_ossametatarsi":["Ossa metatarsi","Mellemfodsknogler"],"b_ossatarsi":["Ossa tarsi","Fodrodsknogler"],"b_cranium":["Cranium","Kraniet"],"b_oshyoideum":["Os hyoideum","Tungeben"],"b_sternum":["Sternum","Brystben"],"b_costae":["Costae","Ribben"],"b_cartilagocostalis":["Cartilago costalis","Ribbensbrusk"]};
window.BONE_NAMES = BONES;

async function lib() {
  if (T) return;
  const [three, oc, gl, mo] = await Promise.all([import('three'), import('three/addons/controls/OrbitControls.js'), import('three/addons/loaders/GLTFLoader.js'), import('three/addons/libs/meshopt_decoder.module.js')]);
  T = three; OC = oc.OrbitControls; GL = gl.GLTFLoader; MO = mo.MeshoptDecoder;
}
// Ny model: Open3DModel (AnatomyTOOL, CC BY-SA 4.0), bygget om til Origo.
function ensureNew(name) {
  return CACHE[name] ||= (async () => {
    await lib();
    const gltf = await new GL().setMeshoptDecoder(MO).loadAsync(`3d/${name}.${name === 'ryg' ? 'glb' : 'json'}`);
    gltf.scene.updateMatrixWorld(true);
    const parts = [];
    gltf.scene.traverse(o => {
      if (!o.isMesh) return;
      let n = o; while (n && !(n.userData && n.userData.t)) n = n.parent;
      const x = n ? n.userData : { t: 'c', l: o.name };
      const g = new T.BufferGeometry(), src = o.geometry;
      for (const a of ['position', 'normal']) {
        const at = src.attributes[a]; if (!at) continue;
        const f = new Float32Array(at.count * 3);
        for (let i = 0; i < at.count; i++) { f[i * 3] = at.getX(i); f[i * 3 + 1] = at.getY(i); f[i * 3 + 2] = at.getZ(i); }
        g.setAttribute(a, new T.BufferAttribute(f, 3));
      }
      if (src.index) g.setIndex(new T.BufferAttribute(src.index.count > 65535 || src.index.array instanceof Uint32Array ? new Uint32Array(src.index.array) : new Uint16Array(src.index.array), 1));
      g.applyMatrix4(o.matrixWorld);
      if (!g.attributes.normal) g.computeVertexNormals();
      g.computeBoundingSphere();
      const key = x.k || `${x.t}:${x.l}`;
      parts.push({ key, kind: x.t, g, mirror: x.r, label: x.l, tendon: x.s, fresh: true });
    });
    // midtlinjen: midten af korsbenet eller brystbenet
    const ax = parts.filter(p => /^b_(ossacrum|sternum|vertebrae)/.test(p.key));
    const box = new T.Box3(); ax.forEach(p => { p.g.computeBoundingBox(); box.union(p.g.boundingBox); });
    const mid = box.isEmpty() ? 0 : box.getCenter(new T.Vector3()).x;
    parts.forEach(p => p.mid = mid);
    return parts;
  })();
}
const ARMK = new Set('trap levsc rhomb serr pecmin subcl delt supra infra tmin subsc tmaj lat pecmaj corb bic brach tri anc brrad prt prq sup fcr pl fcu fds fdp fpl ecrl ecrb ed ecu apl epl epb thenar addp hypo lumb inteross b_humerus b_radius b_ulna b_ossacarpi b_ossametacarpi b_phalangeshnd b_scapula b_clavicula'.split(' '));
const BENK = new Set('gem gmax gmed gmin ilio obtext obtint pir qf tfl addb addl addm bf grac pect rf sart sm st vasti edl ehl fdl fhl gas perb perl pop sol ta tp abddm abdhal fdb intp lumbp b_oscoxae b_femur b_tibia b_fibula b_patella b_talus b_calcaneus b_ossatarsi b_ossametatarsi b_phalangesfod'.split(' '));
const RYGK = new Set('es multi ql rot splen subocc longcol scal scm obe obi ra tabd'.split(' '));
function pickModel(opts) {
  const v = opts.vis || [];
  if (v.some(k => RYGK.has(k))) return 'ryg';
  if (opts.both) return 'skelet';
  if (v.some(k => BENK.has(k))) return 'ben';
  if (v.some(k => ARMK.has(k))) return 'arm';
  return 'skelet';
}

const COL = { bone: 0xe2d8c2, mus: 0x9b4a40, fokus: 0xd8644e, sel: 0xc6f432, wrong: 0xe0603f, tendon: 0xe4dac6, n: 0xf0c04a, a: 0xd2453f, v: 0x4a6fd0, l: 0xd9d0b8, f: 0xcfc4ad, c: 0xb8cfd4 };
const LAYER = { n: 'n', a: 'kar', v: 'kar', l: 'led', f: 'led' };
const VIEWS = { front: [0, 0.05, 1], back: [0, 0.05, -1], right: [-1, 0.05, 0.15], left: [1, 0.05, 0.15], top: [0, 1, 0.25] };

// opts: { vis:[keys], fokus:[keys], skjul:[keys], view, onPick(key), name(key) }
export async function mount(el, opts) {
  el.innerHTML = '<canvas class="v3c" aria-label="3D-model. Træk for at dreje, knib eller scroll for at zoome, tryk på en struktur."></canvas><div class="v3load">Henter 3D-modellen …</div><div class="v3tip" hidden></div>';
  const canvas = el.querySelector('canvas'), load = el.querySelector('.v3load'), tip = el.querySelector('.v3tip');
  const model = opts.model || pickModel(opts);
  let PARTS;
  try { PARTS = await ensureNew(model); } catch (e) { console.error(e); load.textContent = 'Kunne ikke hente 3D-modellen. Prøv at genindlæse siden.'; return null; }
  load.remove();

  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new T.Scene(), camera = new T.PerspectiveCamera(30, 1, 0.01, 20);
  const controls = new OC(camera, canvas);
  controls.enableDamping = true; controls.dampingFactor = 0.08; controls.minDistance = 0.08; controls.maxDistance = 3;
  scene.add(new T.HemisphereLight(0xfff6e8, 0x3a3128, 1.6));
  const k1 = new T.DirectionalLight(0xffffff, 1.6); k1.position.set(-2, 3, 4); scene.add(k1);
  const k2 = new T.DirectionalLight(0xffe2c4, 0.7); k2.position.set(3, 1, -4); scene.add(k2);

  const st = { fokus: new Set(opts.fokus || []), skjul: new Set(opts.skjul || []), sel: null, hov: null, wrong: null, only: false, lag: new Set(), skraellet: [] };
  const vis = new Set(opts.vis), meshes = [], byKey = {};
  const anyMus = [...vis].some(k => !k.startsWith('b_')), anyBone = [...vis].some(k => k.startsWith('b_'));
  for (const p of PARTS) {
    const cOk = p.kind === 'c' && (/costal|^Costal/i.test(p.label) ? vis.has('b_costae') : /annulus|nucleus|art cart/i.test(p.label) ? [...vis].some(k => k.startsWith('b_vertebrae')) : anyBone);
    const ctx = p.fresh && ((p.kind === 'x' && anyMus) || cOk || LAYER[p.kind]);
    if (!vis.has(p.key) && !ctx) continue;
    const geos = [p.g];
    if (opts.both && p.mirror) {
      if (!p.gm) {
        const gm = p.g.clone(), a = gm.attributes.position.array, MID = p.mid;
        for (let i = 0; i < a.length; i += 3) a[i] = 2 * MID - a[i];
        const ix = gm.index.array; for (let i = 0; i < ix.length; i += 3) { const t = ix[i]; ix[i] = ix[i + 1]; ix[i + 1] = t; }
        gm.computeVertexNormals(); gm.computeBoundingSphere(); p.gm = gm;
      }
      geos.push(p.gm);
    }
    for (const g of geos) {
      const m = new T.Mesh(g, new T.MeshStandardMaterial({ color: COL.bone, roughness: p.kind === 'b' ? 0.75 : p.kind === 'n' ? 0.4 : 0.55, side: p.fresh ? T.DoubleSide : T.FrontSide }));
      m.userData = { key: p.key, kind: p.kind, tendon: p.tendon, layer: LAYER[p.kind] || null, label: p.label };
      scene.add(m); meshes.push(m); (byKey[p.key] ||= []).push(m);
    }
  }
  const isBone = k => k.startsWith('b_') || k.startsWith('c:');
  const labelOf = k => k && k.includes(':') ? k.slice(k.indexOf(':') + 1) : (opts.name ? opts.name(k) : k);

  function paint() {
    const any = st.sel || st.fokus.size;
    for (const m of meshes) {
      const { key: k, kind, layer, tendon } = m.userData, bone = isBone(k);
      const sel = k === st.sel, wrong = k === st.wrong, fok = st.fokus.has(k);
      const lagOn = !layer || st.lag.has(layer);
      m.visible = lagOn && !st.skjul.has(k) && !m.userData.skraellet && (!st.only || bone || sel || wrong || (layer && st.lag.has(layer)));
      let base = layer ? COL[kind] : kind === 'c' ? COL.c : bone ? COL.bone : tendon ? COL.tendon : COL.mus;
      let c = sel ? COL.sel : wrong ? COL.wrong : fok && !bone && !layer ? (tendon ? 0xf0d2c4 : COL.fokus) : base;
      if (bone && st.fokus.has(k) && !st.sel) c = 0xf6ecd2;
      const mat = m.material; mat.color.setHex(c);
      if (k === st.hov && !sel) mat.color.lerp(new T.Color(0xffffff), 0.3);
      mat.emissive.setHex(sel ? 0x2a3a00 : wrong ? 0x3a0f05 : layer === 'n' ? 0x2a1d00 : 0);
      const dim = opts.dim !== false && !bone && !layer && any && !sel && !wrong && !(fok && !st.sel);
      const op = kind === 'f' ? 0.35 : dim ? 0.28 : 1;
      if (mat.transparent !== (op < 1)) { mat.transparent = op < 1; mat.needsUpdate = true; }
      mat.opacity = op; mat.depthWrite = op === 1;
    }
  }
  function frame(keys, dir) {
    const box = new T.Box3();
    (keys && keys.length ? keys.flatMap(k => byKey[k] || []) : meshes.filter(m => !m.userData.layer)).filter(m => m.visible || keys).forEach(m => box.expandByObject(m));
    if (box.isEmpty()) meshes.forEach(m => box.expandByObject(m));
    const c = box.getCenter(new T.Vector3()), s = box.getSize(new T.Vector3());
    const h = Math.max(s.y, s.x / camera.aspect, s.z / camera.aspect, 0.12);
    const dist = h / 2 / Math.tan(T.MathUtils.degToRad(camera.fov / 2)) * 1.35;
    const d = dir ? new T.Vector3(...VIEWS[dir]).normalize() : camera.position.clone().sub(controls.target).normalize();
    camera.position.copy(c).addScaledVector(d, dist); controls.target.copy(c); controls.update();
  }
  function resize() {
    const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(resize); ro.observe(el); resize();
  frame(opts.frameKeys || opts.fokus, opts.view || 'front'); paint();

  function pick(e) {
    const r = canvas.getBoundingClientRect(), rc = new T.Raycaster();
    rc.setFromCamera(new T.Vector2((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1), camera);
    const hit = rc.intersectObjects(meshes.filter(m => m.visible && m.material.opacity === 1), false)[0];
    return hit ? hit.object.userData.key : null;
  }
  let down = null;
  canvas.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; });
  canvas.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || e.buttons) return;
    const k = pick(e); if (k !== st.hov) { st.hov = k; paint(); }
    canvas.style.cursor = k ? 'pointer' : 'grab';
    if (k && !api.quiz) { const r = el.getBoundingClientRect(); tip.textContent = labelOf(k); tip.hidden = false; tip.style.left = (e.clientX - r.left) + 'px'; tip.style.top = (e.clientY - r.top) + 'px'; }
    else tip.hidden = true;
  });
  canvas.addEventListener('pointerleave', () => { st.hov = null; tip.hidden = true; paint(); });
  canvas.addEventListener('pointerup', e => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return;
    const k = pick(e); opts.onPick && opts.onPick(k);
  });

  let alive = true;

  // Skræl et lag: tegn scenen én gang i et lille, usynligt billede, hvor hver struktur har sin egen farvekode,
  // og fjern de muskler, der kan ses fra den nuværende vinkel. Knogler, brusk og lag (nerver, kar, ledbånd) bliver.
  const kanSkraelles = m => { const { key: k, kind, layer } = m.userData; return !layer && !isBone(k) && kind !== 'c' && kind !== 'b'; };
  // tegner de viste strukturer med farvekoder og tæller pixels pr. struktur (alene = kun den ene struktur tegnes)
  function taeller(alene) {
    const W = 200, H = Math.max(48, Math.round(W / camera.aspect)), rt = new T.WebGLRenderTarget(W, H);
    const gemt = meshes.map(m => [m, m.material, m.visible]), byId = [null];
    for (const m of meshes) {
      if (!m.visible || m.userData.layer || m.userData.kind === 'f' || (alene && m !== alene)) { m.visible = false; continue; }
      const id = byId.push(m) - 1;
      m.material = new T.MeshBasicMaterial({ side: T.DoubleSide });
      m.material.color.setRGB((id & 255) / 255, ((id >> 8) & 255) / 255, 0, T.LinearSRGBColorSpace);
    }
    renderer.setRenderTarget(rt); renderer.setClearColor(0x000000, 0); renderer.clear(); renderer.render(scene, camera);
    const px = new Uint8Array(W * H * 4); renderer.readRenderTargetPixels(rt, 0, 0, W, H, px);
    renderer.setRenderTarget(null); rt.dispose();
    for (const [m, mat, v] of gemt) { if (m.material !== mat) m.material.dispose(); m.material = mat; m.visible = v; }
    const n = new Map();
    for (let i = 0; i < px.length; i += 4) { if (!px[i + 3]) continue; const m = byId[px[i] | (px[i + 1] << 8)]; if (m) n.set(m, (n.get(m) || 0) + 1); }
    return [n, W * H];
  }
  // det øverste lag: muskler, hvor mindst 40 % af det, man ville se af dem, faktisk ligger øverst
  function synlige() {
    const [n, tot] = taeller(), kand = [...n].filter(([m, c]) => kanSkraelles(m) && c >= Math.max(6, tot * 0.001));
    const frac = kand.map(([m, c]) => [m, c / Math.max(c, taeller(m)[0].get(m) || 1)]);
    const lag = frac.filter(([, f]) => f >= 0.4).map(([m]) => m);
    return lag.length ? lag : frac.length ? [frac.sort((a, b) => b[1] - a[1])[0][0]] : [];
  }

  const api = {
    quiz: false,
    select(k, zoom) { st.sel = k; st.wrong = null; paint(); if (k && zoom) frame([k]); },
    wrong(k) { st.wrong = k; paint(); },
    setFokus(keys) { st.fokus = new Set(keys); paint(); },
    toggleHidden(k) { st.skjul.has(k) ? st.skjul.delete(k) : st.skjul.add(k); paint(); return !st.skjul.has(k); },
    only(v) { st.only = v; paint(); },
    view(v) { frame(st.sel ? [st.sel] : (opts.frameKeys || opts.fokus), v); },
    reset() { st.sel = null; st.wrong = null; st.skraellet.flat().forEach(m => m.userData.skraellet = false); st.skraellet = []; paint(); frame(opts.frameKeys || opts.fokus, opts.view || 'front'); },
    // returnerer navnene på de muskler, der blev fjernet (tom liste: intet mere at skrælle fra denne vinkel)
    skrael() {
      const lag = synlige(); if (!lag.length) return [];
      lag.forEach(m => m.userData.skraellet = true); st.skraellet.push(lag);
      if (st.sel && lag.some(m => m.userData.key === st.sel)) st.sel = null;
      paint(); return [...new Set(lag.map(m => labelOf(m.userData.key)))];
    },
    laegTilbage() { const lag = st.skraellet.pop(); if (lag) { lag.forEach(m => m.userData.skraellet = false); paint(); } return st.skraellet.length; },
    antalLag() { return st.skraellet.length; },
    keys() { return Object.keys(byKey).filter(k => !k.includes(':')); },
    layerKeys(kinds) { return Object.keys(byKey).filter(k => k.includes(':') && byKey[k].some(m => kinds.includes(m.userData.kind))); },
    layer(name, on) { on ? st.lag.add(name) : st.lag.delete(name); paint(); return on; },
    layers() { return [...new Set(meshes.map(m => m.userData.layer).filter(Boolean))]; },
    model,
    dispose() { alive = false; ro.disconnect(); renderer.dispose(); }
  };
  (function loop() { if (!alive) return; requestAnimationFrame(loop); if (!el.isConnected) { api.dispose(); return; } if (!el.offsetParent) return; controls.update(); renderer.render(scene, camera); })();
  return api;
}
