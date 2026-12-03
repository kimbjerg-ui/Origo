// Bygger 3d/ryg.glb til Origo: ryg, bug, thorax og hals fra Open3DModel (CC BY-SA 4.0)
// + sternocleidomastoideus, longus colli/capitis og suboccipitale muskler fra Z-Anatomy (CC BY-SA 4.0).
import { NodeIO, getBounds } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { prune, dedup, weld, meshopt, mergeDocuments, flatten, simplify } from '@gltf-transform/functions';
import draco3d from 'draco3dgltf';
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
await MeshoptDecoder.ready; await MeshoptEncoder.ready; await MeshoptSimplifier.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({
  'draco3d.decoder': await draco3d.createDecoderModule(), 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
// Kilder: Open3DModels .glb-filer (AnatomyTOOL; her fra en kopi i github.com/yasameenmsa/open3dmodel-app) og
// muscles.glb fra github.com/lucgrn3/anatomy-models. Kør: node tools/ryg.mjs <open3dmodel-mappe> <muscles.glb>
const O = (process.argv[2] || './open3d') + '/';
const Z = process.argv[3] || './muscles.glb';

const clean = n => n.replace(/\.r\.?\s*$/, '').replace(/\s+$/, '').replace(/\s{2,}/g, ' ');
const M = [ // [regex, key] — Origos nøgler
  [/^(Iliocostalis|Longissimus|Spinalis)/, 'es'], [/^Multifidus/, 'multi'], [/^Rotatores/, 'rot'], [/^Quadratus lumborum/, 'ql'],
  [/^Rectus abdominal muscle$/, 'ra'], [/^External abdominal oblique/, 'obe'], [/^Internal abdominal oblique/, 'obi'], [/^Transverse abdominal muscle/, 'tabd'],
  [/^Splenius/, 'splen'], [/^Trapezius muscle$/, 'trap'], [/^Latissimus dorsi/, 'lat'], [/^Levator scapulae/, 'levsc'], [/^Rhomboid/, 'rhomb'],
  [/^Scalenus/, 'scal'],
];
const CTX = /^(Diaphragm|External intercostal|Internal intercostal|Innermost intercostal|Levatores costarum|Pectoralis (major|minor)$|Serratus anterior|Subclavius|Subcostales|Transversus thoracis|Iliacus|Psoas|Pyramidalis|Semispinalis|Serratus posterior|Interspinales|Intertransversarii|Anterior cervical intertransversarii|Intertransverse lig)/;
const LAT = {"Diaphragm": "Diaphragma", "External intercostal muscles": "Mm. intercostales externi", "Internal intercostal muscles": "Mm. intercostales interni", "Innermost intercostal muscles": "Mm. intercostales intimi", "Levatores costarum breves": "Mm. levatores costarum breves", "Levatores costarum longi": "Mm. levatores costarum longi", "Pectoralis major": "M. pectoralis major", "Pectoralis minor": "M. pectoralis minor", "Serratus anterior muscle": "M. serratus anterior", "Subclavius muscle": "M. subclavius", "Subcostales": "Mm. subcostales", "Transversus thoracis muscle": "M. transversus thoracis", "Iliacus muscle": "M. iliacus", "Psoas major": "M. psoas major", "Psoas minor": "M. psoas minor", "Pyramidalis muscle": "M. pyramidalis", "Semispinalis cervicis muscle": "M. semispinalis cervicis", "Semispinalis thoracis muscle": "M. semispinalis thoracis", "Serratus posterior inferior muscle": "M. serratus posterior inferior", "Serratus posterior superior muscle": "M. serratus posterior superior", "Interspinales cervicis muscles": "Mm. interspinales cervicis", "Interspinales lumborum muscles": "Mm. interspinales lumborum", "Interspinales thoracis muscles": "Mm. interspinales thoracis", "Intertransversarii laterales lumborum": "Mm. intertransversarii laterales lumborum", "Anterior cervical intertransversarii": "Mm. intertransversarii anteriores cervicis", "Intertransverse lig. / Posterior cervical intertransversarii": "Mm. intertransversarii posteriores cervicis"};
const BONE = [[/^(Atlas|Axis|Cervical vertebra)/, 'b_vertebraecervicales'], [/^Thoracic vertebra/, 'b_vertebraethoracicae'], [/^Lumbar vertebra/, 'b_vertebraelumbales'],
  [/^(Sacrum|Coccyx)/, 'b_ossacrum'], [/^Hip bone/, 'b_oscoxae'], [/^Rib /, 'b_costae'], [/^(Body of sternum|Manubrium of sternum|Xiphoid process)/, 'b_sternum'],
  [/^Clavicle/, 'b_clavicula'], [/^Scapula/, 'b_scapula']];
const SKULL = /^(Frontal|Parietal|Occipital|Temporal|Sphenoid|Ethmoid|Nasal bone|Maxilla|Zygomatic|Lacrimal|Palatine|Vomer|Inferior nasal concha|Mandible|.*(incisor|canine|premolar|molar))/i;

function tagThorax(node, group) {
  const raw = node.getName(), n = clean(raw);
  if (/overlay/i.test(raw)) return null;
  if (group === 'Muscles of upper limb' || /^Humerus/.test(n)) return null;
  if (group === 'Bones') { const b = BONE.find(([re]) => re.test(n)); return b ? { k: b[1], t: 'b', l: n } : null; }
  if (group === 'Fascia' || n === 'Linea alba') return { k: '', t: 'f', l: n };
  if (group === 'Articular system') {
    if (/^Xiphoid/.test(n)) return { k: 'b_sternum', t: 'b', l: n };
    if (/^Costal cartilage/.test(n)) return { k: 'b_cartilagocostalis', t: 'c', l: n };
    if (/cartilage|Anulus|Nucleus|disc|Fibrocartilage|Symphysis|art cart/i.test(n)) return { k: '', t: 'c', l: n };
    return { k: '', t: 'l', l: n };
  }
  const m = M.find(([re]) => re.test(n)); if (m) return { k: m[1], t: 'm', l: n };
  if (CTX.test(n)) return { k: '', t: 'x', l: LAT[n] || n };
  return null;
}
const ZMAP = { 'ta2-2156.r': ['scm', 'Sternocleidomastoid muscle'], 'ta2-2148.r': ['longcol', 'Longus colli'], 'ta2-2149.r': ['longcol', 'Longus capitis'],
  'ta2-2249.r': ['subocc', 'Rectus capitis posterior major'], 'ta2-2250.r': ['subocc', 'Rectus capitis posterior minor'],
  'ta2-2251.r': ['subocc', 'Obliquus capitis superior'], 'ta2-2252.r': ['subocc', 'Obliquus capitis inferior'] };

async function prep(file, tag) {
  const doc = await io.read(file);
  const root = doc.getRoot(); const group = new Map();
  for (const n of root.listNodes()) for (const c of n.listChildren()) group.set(c, n.getName());
  await doc.transform(flatten());
  let kept = 0;
  for (const n of root.listNodes()) {
    if (!n.getMesh()) { continue; }
    const x = tag(n, group.get(n) || '');
    if (!x) { n.dispose(); continue; }
    const b = getBounds(n); x.r = b.max[0] < 0.004 ? 1 : 0; x.s = 0;
    n.setExtras(x); n.setName((x.r ? x.l + '.r' : x.l)); kept++;
  }
  for (const n of root.listNodes()) if (!n.getMesh()) n.dispose();
  for (const p of root.listMeshes().flatMap(m => m.listPrimitives())) { p.setMaterial(null); for (const s of p.listSemantics()) if (!['POSITION', 'NORMAL'].includes(s)) p.setAttribute(s, null); }
  root.listMaterials().forEach(m => m.dispose()); root.listTextures().forEach(t => t.dispose());
  await doc.transform(prune());
  console.log(file.split('/').pop(), 'beholdt', kept);
  return doc;
}
const main = await prep(O + 'muscles-thorax-abdomen.glb', tagThorax);
const scal = await prep(O + 'brachial-plexus-and-branches.glb', n => /^Scalenus/.test(clean(n.getName())) ? { k: 'scal', t: 'm', l: clean(n.getName()) } : null);
const skull = await prep(O + 'overview-skeleton.glb', n => SKULL.test(clean(n.getName())) ? { k: 'b_cranium', t: 'b', l: clean(n.getName()) } : null);
const neck = await prep(Z, n => ZMAP[n.getName()] ? { k: ZMAP[n.getName()][0], t: 'm', l: ZMAP[n.getName()][1] } : null);
for (const d of [scal, skull, neck]) mergeDocuments(main, d);
// saml alle noder i én scene
const R = main.getRoot(), [scene, ...rest] = R.listScenes();
for (const s of rest) { for (const n of s.listChildren()) scene.addChild(n); s.dispose(); }
R.setDefaultScene(scene);
R.listBuffers().slice(1).forEach(b => b.dispose());
for (const a of R.listAccessors()) a.setBuffer(R.listBuffers()[0]);
main.getRoot().listExtensionsUsed().filter(e => !/meshopt|quantiz/i.test(e.extensionName)).forEach(e => e.dispose());
let tri0 = 0; for (const p of R.listMeshes().flatMap(m => m.listPrimitives())) tri0 += p.getIndices().getCount() / 3;
await main.transform(weld(), simplify({ simplifier: MeshoptSimplifier, ratio: 0.5, error: 0.0004 }), dedup(), prune());
let tri1 = 0; for (const p of R.listMeshes().flatMap(m => m.listPrimitives())) tri1 += p.getIndices().getCount() / 3;
console.log('trekanter', tri0, '->', tri1);
await main.transform(meshopt({ encoder: MeshoptEncoder, level: 'high' }));
await io.write(new URL('../3d/ryg.glb', import.meta.url).pathname, main);
const sum = {}; for (const n of R.listNodes()) { const x = n.getExtras(); sum[x.t + ':' + (x.k || '-')] = (sum[x.t + ':' + (x.k || '-')] || 0) + 1; }
console.log(sum);
