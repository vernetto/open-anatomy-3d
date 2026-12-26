/* Costruisce apps/bones/parts.js: i nomi delle parti di ogni osso, con la posizione sulla superficie.
   python3 build.py bones && python3 -m http.server 8841 -d dist &  ;  node apps/bones/model/build_parts.mjs
   Fonti dei punti: 1) FEATS = nomi di Z-Anatomy (apps/skeleton/feats.json) controllati a vista; 2) i punti di repere di apps/cranium (skull.json, struct.js);
   3) MAN = posizioni lette sulla griglia («>vista,a,b» o «@x,y,z», vedi bones.js) e «&osso» = la faccia che tocca l'osso vicino. */
import { createRequire } from 'node:module'; import { homedir } from 'node:os'; import { readdirSync, readFileSync, writeFileSync } from 'node:fs'; import vm from 'node:vm';
const { chromium } = createRequire(process.env.PW || '/mnt/d/pierre/github/zaczac/node_modules/')('playwright-core');
const A = new URL('../../', import.meta.url).pathname, BASE = process.env.BASE || 'http://localhost:8841';
/* ossa con i punti di Z-Anatomy buoni: qui i nomi da NON prendere (posizione sbagliata, doppioni, nomi dell'osso intero) */
const FEATS = {
  scapula: 'Acromion|Spina della scapola|Fossa sovraspinata|Fossa glenoidea|Processo coracoideo|Angolo inferiore della scapola|Tubercolo deltoide|Collo della scapola|Processo glenoideo|Faccia costale|Faccia posteriore',
  humerus: 'Testa dell|Grande tuberosità|Piccola tuberosità|Epicondilo mediale|Capitello|Fossa olecranica|Solco del nervo|Solco bicipitale|Cresta sopra|Condilo',
  radius: 'Testa del radio|Tubercolo bicipitale|Processo stiloideo|Tubercolo dorsale|Solchi|Circonferenza|Faccia posteriore', ulna: 'Olecrano|Incisura|Processo coronoideo|Circonferenza',
  hip: 'Acetabolo|Fossa dell|Incisura dell|Ala iliaca|Spina iliaca antero-superiore|Tubercolo otturatorio|Faccia auricolare|Grande|Piccol|Tubercolo iliaco|Tuberosità|Labbro interno|Linea intermedia|Ischio|Faccia semilunare|Ilio|Pube|Faccia sinfisaria|Cresta iliaca|Ramo ischiopubico|Cresta otturatoria|Linea glutea|Fossa iliaca|Forame',
  femur: 'Testa del|Collo|Grande troc|Piccolo troc|Condilo mediale|Faccia rotulea|Linea aspra|Fossa intercondiloidea|Fossa trocanterica|Linea sovracondiloidea|Corpo',
  tibia: 'Piatto|Tuberosità della|Margine anteriore|Malleolo|Faccia mediale|Corpo|Facce articolari|Area intercondiloidea$|Margine interosseo|Tubercolo del tratto|Faccia laterale|Faccia posteriore|Eminenza', fibula: 'Testa del|Malleolo esterno|Fossa|Collo|Faccia articolare della testa|Faccia anteromediale|Faccia posteromediale|Corpo|Margine mediale',
  sacrum: 'Forami|Promontorio|Cresta sacrale mediana|Faccia auricolare|Iato|Apice|Tuberosità|Canale|Base|Faccia dorsale'
};
/* reperi del cranio già presenti nelle schede, o spazi fra più ossa */
const NOSKULL = 'glabella supArch supraorbital temporalLine parietalTuber mmaGroove inion supNuchal condyle foramenMagnum mastoid styloid temporalSquama sella ovale opticCanal lesserWing mandCondyle coronoid mandAngle mandBody mentalForamen hyoidBody hyoidGreater cristaGalli perpPalatine supTempLine cerebellarFossa cerebralFossa lacrimalSac sphenopalatine perpPlate hyoidLesser frontalProcMax frontalProcZyg alveolarMax orbit piriform choana nasalCavity supMeatus midMeatus infMeatus infratemporalFossa temporalFossa tmj pterygomaxillary pterygopalatine nasalSeptum iof infConcha pterion asterion bregma lambda nasion'.split(' ');
const M = {}; const m = (id, t) => M[id] = t.trim().split('\n').map(l => { const [r, n] = l.trim().split('='); return [r, ...n.split('|')]; });
m('parietal', `>right,.92,.4=Margine frontale|Frontal border
>right,.15,.77=Margine occipitale|Occipital border
>right,.86,.08=Angolo frontale|Frontal angle
>right,.05,.6=Angolo occipitale|Occipital angle
>right,.32,.96=Angolo mastoideo|Mastoid angle`);
m('occipital', `>front,.3,.3=Fossa cerebrale|Cerebral fossa
>top,.32,.38=Fossa cerebellare|Cerebellar fossa`);
m('ethmoid', `>front,.505,.45=Lamina perpendicolare|Perpendicular plate`);
m('hyoid', `>front,.17,.36=Piccolo corno|Lesser horn`);
m('nasal', `>front,.5,.4=Faccia esterna|External surface
@0,1,0=Estremità per il frontale|Frontal end
@0,-1,0=Margine inferiore|Inferior border`);
m('lacrimal', `>right,.77,.55=Fossa del sacco lacrimale|Fossa for lacrimal sac
>right,.5,.62=Cresta lacrimale posteriore|Posterior lacrimal crest
>right,.3,.4=Faccia orbitaria|Orbital surface`);
m('palatine', `>front,.64,.33=Incisura sfenopalatina|Sphenopalatine notch
@0,1,0=Processo orbitario|Orbital process
>back,.2,.2=Processo sfenoidale|Sphenoidal process
>back,.8,.9=Processo piramidale|Pyramidal process`);
m('concha', `>right,.45,.47=Processo mascellare|Maxillary process
>right,.5,.82=Margine inferiore libero|Free inferior border
@0,-0.3,1=Estremità anteriore|Anterior end
@0,-0.3,-1=Estremità posteriore|Posterior end`);
m('vomer', `>right,.45,.45=Faccia laterale|Lateral surface
>right,.5,.88=Margine inferiore|Inferior border
@0,0,1=Estremità anteriore|Anterior end`);
m('malleus', `>front,.4,.52=Collo|Neck
>front,.08,.61=Processo laterale|Lateral process
&ZA_INCUS_R=Faccia per l'incudine|Surface for the incus`);
m('incus', `>right,.7,.2=Corpo|Body
>right,.1,.48=Ramo breve|Short limb
>right,.94,.94=Processo lenticolare|Lenticular process
&ZA_MALLEUS_R=Faccia per il martello|Surface for the malleus`);
m('stapes', `>top,.06,.33=Testa|Head
>top,.5,.12=Arco posteriore|Posterior limb
>top,.5,.72=Arco anteriore|Anterior limb
>top,.93,.5=Base|Footplate`);
m('atlas', `>top,.5,.16=Foro vertebrale|Vertebral foramen
>front,.5,.62=Tubercolo anteriore|Anterior tubercle
@0,0,-1=Tubercolo posteriore|Posterior tubercle
@-1,0,0=Processo trasverso|Transverse process
>top,.15,.76=Forame trasverso|Transverse foramen
>top,.24,.38=Solco dell'arteria vertebrale|Groove for vertebral artery
>bottom,.3,.36=Faccetta articolare inferiore|Inferior articular facet`);
m('axis', `>top,.5,.34=Foro vertebrale|Vertebral foramen
>front,.25,.4=Faccetta articolare superiore|Superior articular facet
>front,.5,.65=Corpo vertebrale|Vertebral body
>back,.45,.92=Processo spinoso|Spinous process
>back,.32,.7=Lamina|Lamina
@-1,0,0=Processo trasverso|Transverse process
>right,.8,.56=Forame trasverso|Transverse foramen
>front,.15,.8=Faccetta articolare inferiore|Inferior articular facet
>back,.5,.12=Faccia posteriore del dente|Posterior surface of the dens`);
m('cervical', `>front,.5,.6=Corpo vertebrale|Vertebral body
>top,.4,.4=Lamina|Lamina
>top,.17,.6=Faccetta articolare superiore|Superior articular facet
@-1,0,0=Processo trasverso|Transverse process
>top,.5,.33=Foro vertebrale|Vertebral foramen`);
m('c7', `>top,.5,.88=Corpo vertebrale|Vertebral body
>top,.38,.5=Lamina|Lamina
>top,.5,.54=Foro vertebrale|Vertebral foramen
@-1,0,0=Processo trasverso|Transverse process
>top,.2,.7=Faccetta articolare superiore|Superior articular facet
>top,.27,.8=Forame trasverso|Transverse foramen`);
m('thoracic', `>top,.5,.28=Foro vertebrale|Vertebral foramen
>front,.5,.4=Corpo vertebrale|Vertebral body
@-1,0.1,-0.2=Processo trasverso|Transverse process
@-0.2,1,0=Processo articolare superiore|Superior articular process
>right,.53,.52=Faccetta costale inferiore|Inferior costal facet
>right,.48,.27=Peduncolo|Pedicle
>back,.42,.42=Lamina|Lamina
>right,.42,.35=Incisura vertebrale inferiore|Inferior vertebral notch`);
m('lumbar', `>top,.5,.36=Foro vertebrale|Vertebral foramen
>back,.7,.13=Processo articolare superiore|Superior articular process
>right,.5,.35=Peduncolo|Pedicle
>back,.42,.5=Lamina|Lamina
>back,.3,.88=Processo articolare inferiore|Inferior articular process
>right,.52,.48=Incisura vertebrale inferiore|Inferior vertebral notch
>top,.5,.75=Faccia intervertebrale|Intervertebral surface
>right,.3,.18=Processo mammillare|Mammillary process
>right,.8,.45=Faccia laterale del corpo|Side of the body`);
m('sacrum', `>top,.5,.6=Canale sacrale|Sacral canal
>front,.5,.76=Apice|Apex
>back,.3,.37=Forami sacrali posteriori|Posterior sacral foramina
>back,.1,.17=Tuberosità sacrale|Sacral tuberosity
>front,.5,.165=Base|Base
>front,.5,.94=Coccige unito al sacro|Coccyx fused to the sacrum`);
m('coccyx', `>front,.5,.06=Base|Base
>front,.06,.3=Processo trasverso|Transverse process
>back,.24,.12=Corno coccigeo|Coccygeal cornu`);
m('sternum', `>right,.17,.095=Incisura clavicolare|Clavicular notch
>right,.55,.27=Incisura per la seconda costa|Notch for the second rib`);
m('rib1', `>top,.96,.15=Testa|Head
>top,.82,.12=Collo|Neck
>top,.66,.05=Tubercolo|Tubercle
>top,.345,.53=Tubercolo dello scaleno anteriore|Scalene tubercle
>top,.24,.42=Solco dell'arteria succlavia|Groove for subclavian artery
>top,.27,.7=Solco della vena succlavia|Groove for subclavian vein
>top,.4,.94=Estremità sternale|Sternal end`);
m('rib', `>right,.5,.54=Corpo|Shaft
>right,.97,.92=Estremità anteriore|Anterior end`);
m('rib12', `>back,.06,.08=Testa|Head
>back,.5,.43=Corpo|Shaft`);
m('clavicle', `>front,.5,.4=Corpo|Shaft
>bottom,.2,.83=Linea trapezoidea|Trapezoid line
>bottom,.5,.38=Solco del muscolo succlavio|Subclavian groove
>bottom,.88,.12=Impressione del legamento costoclavicolare|Impression for costoclavicular ligament
>left,.12,.6=Faccia articolare sternale|Sternal articular surface
@-1,0,0=Faccia articolare acromiale|Acromial articular surface`);
m('scapula', `>front,.34,.28=Collo della scapola|Neck of scapula`);
m('humerus', `>front,.645,.09=Solco bicipitale|Bicipital groove
>back,.47,.94=Solco del nervo ulnare|Groove for ulnar nerve
>right,.05,.85=Cresta sopracondiloidea laterale|Lateral supracondylar ridge`);
m('radius', `>back,.72,.94=Tubercolo dorsale|Dorsal tubercle
>back,.58,.94=Solchi dei tendini estensori|Grooves for extensor tendons
>back,.45,.5=Faccia posteriore|Posterior surface`);
m('ulna', `>right,.96,.94=Circonferenza articolare della testa|Articular circumference of the head`);
const F = (n, i, e) => `&${n}=Faccia per ${i}|Surface for the ${e}`;
m('scaphoid', `>front,.42,.4=Parte media (vita)|Waist
>front,.92,.3=Polo prossimale|Proximal pole
${F('FMA23464', 'il radio', 'radius')}
${F('FMA24437', 'il semilunare', 'lunate')}
${F('FMA24446', 'il capitato', 'capitate')}
${F('FMA24443', 'il trapezio', 'trapezium')}
${F('FMA23725', 'il trapezoide', 'trapezoid')}`);
m('lunate', `>front,.4,.7=Corno anteriore|Anterior horn
@0,-1,-1=Corno posteriore|Posterior horn
${F('FMA23464', 'il radio', 'radius')}
${F('FMA24435', 'lo scafoide', 'scaphoid')}
>bottom,.35,.5=Faccia per il capitato|Surface for the capitate
${F('FMA24439', 'il piramidale', 'triquetrum')}`);
m('triquetrum', `${F('FMA24441', 'il pisiforme', 'pisiform')}
${F('FMA24437', 'il semilunare', 'lunate')}
${F('FMA24448', 'l\'uncinato', 'hamate')}`);
m('pisiform', `>front,.5,.5=Faccia palmare|Palmar surface
${F('FMA24439', 'il piramidale', 'triquetrum')}`);
m('trapezium', `>bottom,.71,.25=Solco del flessore radiale del carpo|Groove for flexor carpi radialis
${F('FMA24464', 'il primo metacarpale', 'first metacarpal')}
${F('FMA24435', 'lo scafoide', 'scaphoid')}
${F('FMA23725', 'il trapezoide', 'trapezoid')}`);
m('trapezoid', `>back,.6,.5=Faccia dorsale|Dorsal surface
${F('MC2', 'il secondo metacarpale', 'second metacarpal')}
${F('FMA24435', 'lo scafoide', 'scaphoid')}
${F('FMA24443', 'il trapezio', 'trapezium')}
${F('FMA24446', 'il capitato', 'capitate')}`);
m('capitate', `>front,.4,.6=Corpo|Body
>back,.5,.65=Faccia dorsale|Dorsal surface
${F('FMA24468', 'il terzo metacarpale', 'third metacarpal')}
${F('FMA24448', 'l\'uncinato', 'hamate')}
${F('FMA24435', 'lo scafoide', 'scaphoid')}
${F('FMA24437', 'il semilunare', 'lunate')}
${F('FMA23725', 'il trapezoide', 'trapezoid')}`);
m('hamate', `>back,.5,.6=Faccia dorsale|Dorsal surface
${F('MC4', 'il quarto metacarpale', 'fourth metacarpal')}
${F('MC5', 'il quinto metacarpale', 'fifth metacarpal')}
${F('FMA24446', 'il capitato', 'capitate')}
${F('FMA24439', 'il piramidale', 'triquetrum')}`);
m('mc1', `>front,.5,.4=Corpo|Shaft
>front,.15,.78=Testa|Head
${F('FMA24443', 'il trapezio', 'trapezium')}`);
m('mc3', `>front,.5,.5=Corpo|Shaft
@0,1,0=Processo stiloideo|Styloid process
${F('FMA24446', 'il capitato', 'capitate')}
${F('MC2', 'il secondo metacarpale', 'second metacarpal')}
${F('MC4', 'il quarto metacarpale', 'fourth metacarpal')}`);
m('phalanxh', `>front,.45,.5=Corpo|Shaft
${F('FMA24468', 'il metacarpale', 'metacarpal')}
@-0.2,-1,0=Troclea|Trochlea`);
m('phalanxd', `>front,.5,.2=Base|Base
>front,.43,.5=Corpo|Shaft`);
m('hip', `>front,.35,.3=Fossa iliaca|Iliac fossa
>right,.6,.69=Fossa dell'acetabolo|Acetabular fossa
>right,.45,.7=Faccia semilunare|Lunate surface
>right,.56,.745=Incisura dell'acetabolo|Acetabular notch
>left,.72,.2=Tuberosità iliaca|Iliac tuberosity
>left,.62,.36=Faccia auricolare|Auricular surface
>left,.72,.72=Piccola incisura ischiatica|Lesser sciatic notch
>right,.55,.91=Margine del forame otturatorio|Edge of the obturator foramen
>right,.65,.945=Ramo ischiopubico|Ischiopubic ramus`);
m('femur', `>back,.72,.1=Fossa trocanterica|Trochanteric fossa
>back,.2,.86=Linea sovracondiloidea mediale|Medial supracondylar line
>back,.6,.86=Linea sovracondiloidea laterale|Lateral supracondylar line
>front,.45,.5=Corpo|Shaft`);
m('patella', `@0,1,0=Base|Base
>front,.5,.4=Faccia anteriore|Anterior surface
>back,.75,.4=Faccetta laterale per il femore|Lateral facet for the femur
>back,.18,.45=Faccetta mediale per il femore|Medial facet for the femur
>back,.37,.35=Cresta verticale|Vertical ridge
>back,.55,.88=Superficie per il legamento rotuleo|Area for the patellar ligament`);
m('tibia', `>top,.57,.42=Eminenza intercondiloidea|Intercondylar eminence
>front,.22,.07=Tubercolo del tratto ileotibiale|Tubercle of iliotibial tract
>back,.66,.5=Margine interosseo|Interosseous border
>back,.5,.5=Faccia posteriore|Posterior surface
>right,.62,.4=Faccia laterale|Lateral surface
>back,.6,.955=Malleolo posteriore|Posterior malleolus`);
m('fibula', `>left,.4,.05=Faccia articolare della testa|Articular facet of the head
>right,.45,.5=Corpo|Shaft`);
m('talus', `>right,.38,.93=Processo laterale|Lateral process
>left,.95,.68=Processo posteriore|Posterior process
>right,.38,.5=Faccia per il malleolo laterale|Lateral malleolar surface
>left,.45,.35=Faccia per il malleolo mediale|Medial malleolar surface
>bottom,.35,.7=Faccia posteriore per il calcagno|Posterior calcaneal facet
>bottom,.7,.38=Faccia media per il calcagno|Middle calcaneal facet
>bottom,.68,.58=Solco dell'astragalo|Sulcus tali
${F('FMA24500', 'il navicolare', 'navicular')}`);
m('calcaneus', `>top,.5,.45=Faccia posteriore per l'astragalo|Posterior talar facet
>top,.78,.78=Faccia media per l'astragalo|Middle talar facet
>top,.55,.655=Solco calcaneare|Calcaneal sulcus
>top,.35,.93=Processo anteriore|Anterior process
>bottom,.75,.7=Processo mediale della tuberosità|Medial process of the tuberosity
>bottom,.4,.77=Processo laterale della tuberosità|Lateral process of the tuberosity
>left,.3,.27=Solco del flessore lungo dell'alluce|Groove for flexor hallucis longus
>right,.3,.5=Faccia laterale|Lateral surface`);
m('navicular', `>top,.5,.6=Faccia dorsale|Dorsal surface
${F('FMA24482', 'l\'astragalo', 'talus')}
${F('FMA24521', 'il cuneiforme mediale', 'medial cuneiform')}
${F('FMA24523', 'il cuneiforme intermedio', 'intermediate cuneiform')}
${F('FMA24525', 'il cuneiforme laterale', 'lateral cuneiform')}`);
m('cuboid', `>bottom,.52,.5=Tuberosità|Tuberosity
${F('FMA24497', 'il calcagno', 'calcaneus')}
>front,.38,.6=Faccia per il quarto metatarsale|Surface for the fourth metatarsal
>front,.13,.65=Faccia per il quinto metatarsale|Surface for the fifth metatarsal
>left,.6,.3=Faccia per il cuneiforme laterale|Surface for the lateral cuneiform`);
m('cun1', `>left,.5,.4=Faccia mediale|Medial surface
${F('FMA24500', 'il navicolare', 'navicular')}
${F('FMA24507', 'il primo metatarsale', 'first metatarsal')}
${F('MT2', 'il secondo metatarsale', 'second metatarsal')}
${F('FMA24523', 'il cuneiforme intermedio', 'intermediate cuneiform')}`);
m('cun2', `>top,.4,.5=Faccia dorsale|Dorsal surface
${F('FMA24500', 'il navicolare', 'navicular')}
${F('MT2', 'il secondo metatarsale', 'second metatarsal')}
${F('FMA24521', 'il cuneiforme mediale', 'medial cuneiform')}
>right,.27,.45=Faccia per il cuneiforme laterale|Surface for the lateral cuneiform`);
m('cun3', `>top,.5,.5=Faccia dorsale|Dorsal surface
${F('FMA24500', 'il navicolare', 'navicular')}
${F('MT3', 'il terzo metatarsale', 'third metatarsal')}
${F('FMA24523', 'il cuneiforme intermedio', 'intermediate cuneiform')}
>right,.17,.55=Faccia per il cuboide|Surface for the cuboid`);
m('mt1', `>top,.55,.45=Corpo|Shaft
>top,.5,.2=Base|Base
>bottom,.3,.2=Solco per il sesamoide laterale|Groove for the lateral sesamoid
>bottom,.72,.2=Solco per il sesamoide mediale|Groove for the medial sesamoid
>bottom,.15,.93=Tuberosità|Tuberosity
${F('FMA24521', 'il cuneiforme mediale', 'medial cuneiform')}`);
m('mt5', `>top,.5,.5=Corpo|Shaft
>top,.2,.9=Testa|Head
>top,.65,.2=Base|Base
${F('FMA24528', 'il cuboide', 'cuboid')}
${F('MT4', 'il quarto metatarsale', 'fourth metatarsal')}`);
m('hallux', `>top,.6,.2=Base|Base
>top,.5,.5=Corpo|Shaft
${F('FMA24507', 'il primo metatarsale', 'first metatarsal')}
>bottom,.45,.55=Faccia plantare|Plantar surface`);

const R = JSON.parse(readFileSync(A + 'skeleton/rig.json')), nameId = it => Object.keys(R.names).find(k => R.names[k].it === it), AL = { MC2: ['Metacarp', 'II'], MC4: ['Metacarp', 'IV'], MC5: ['Metacarp', 'V'], MT2: ['Metatars', 'II'], MT3: ['Metatars', 'III'], MT4: ['Metatars', 'IV'] };
for (const k in AL) { const [t, n] = AL[k], c = Object.keys(R.names).filter(i => R.names[i].it.toLowerCase().includes(t.toLowerCase()) && new RegExp(`(^|\\s)${n}(\\s|$)`).test(R.names[i].it) && /destro/.test(R.names[i].it)); if (c.length !== 1) throw new Error(k + ' ' + c.map(i => R.names[i].it)); AL[k] = c[0]; }
const J = JSON.parse(readFileSync(A + 'cranium/skull.json')), ctx = {}; vm.createContext(ctx); vm.runInContext(readFileSync(A + 'cranium/struct.js', 'utf8') + ';this.S=STRUCT', ctx); const nm = Object.fromEntries(ctx.S.map(x => [x.id, x]));
const OFF = [.00042, .00003, -.11002]; /* dal sistema di skull.json (mm) allo Scheletro (m), misurato: scarto medio 0,5 mm */
const L = Object.entries(J.lm).filter(([id]) => nm[id] && !NOSKULL.includes(id) && nm[id].n[0] !== 'Dorso osseo del naso').flatMap(([id, l]) => l.p.map((q, i) => ({ id, n: nm[id].n, k: (l.k || [])[i] || (l.k || [])[0], q: [q[0] / 1000 + OFF[0], q[2] / 1000 + OFF[1], -q[1] / 1000 + OFF[2]] })));
const ms = homedir() + '/.cache/ms-playwright/', dir = readdirSync(ms).filter(x => x.startsWith('chromium_headless_shell')).sort().pop();
const b = await chromium.launch({ executablePath: ms + dir + '/' + readdirSync(ms + dir).find(x => x.startsWith('chrome')) + '/chrome-headless-shell', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=gl', '--ignore-gpu-blocklist'], env: { ...process.env, GALLIUM_DRIVER: 'd3d12' } });
const p = await b.newPage(); await p.goto(BASE + '/bones/?lang=it'); await p.waitForFunction(() => window.bones, null, { timeout: 40000 });
const out = await p.evaluate(({ M, L, FEATS, AL }) => { const S = bones.S, D = S.D, V = S.c.constructor, r4 = v => [v.x, v.y, v.z].map(x => +x.toFixed(4)), O = {}, bad = [];
  const near = (q, k) => { const P = D.geo[k].attributes.position, v = new V(); let e = 1e9, b = null; for (let i = 0; i < P.count; i++) { const d = v.fromBufferAttribute(P, i).distanceToSquared(q); if (d < e) { e = d; b = v.clone(); } } return [b, Math.sqrt(e)]; };
  /* centro della zona dell'osso a contatto con il vicino */
  const facet = (k, n) => { const P = D.geo[k].attributes.position, Q = D.geo[n].attributes.position, st = Math.max(1, Math.floor(Q.count / 1500)), qs = []; for (let i = 0; i < Q.count; i += st) qs.push([Q.getX(i), Q.getY(i), Q.getZ(i)]); const s2 = Math.max(1, Math.floor(P.count / 6000)), ds = []; let mn = 1e9; for (let i = 0; i < P.count; i += s2) { let e = 1e9; const x = P.getX(i), y = P.getY(i), z = P.getZ(i); for (const q of qs) { const d = (x - q[0]) ** 2 + (y - q[1]) ** 2 + (z - q[2]) ** 2; if (d < e) e = d; } e = Math.sqrt(e); ds.push([e, x, y, z]); mn = Math.min(mn, e); } const c = new V(); let w = 0; for (const [e, x, y, z] of ds) if (e < mn + .0015) { c.x += x; c.y += y; c.z += z; w++; } c.multiplyScalar(1 / w); return [near(c, k)[0], mn]; };
  for (const B of bones.BONES) { S.show(B); const l = O[B.id] = [];
    if (FEATS[B.id]) { const no = new RegExp('^(' + FEATS[B.id] + ')'); for (const f of D.feats.filter(f => B.m.includes(f.f) && !no.test(f.it))) { const [v, d] = near(new V(...f.p), f.f); if (d < .0052) l.push([r4(v), f.it, f.en]); else bad.push(B.id + ' escluso ' + f.it + ' ' + (d * 1000).toFixed(1)); } }
    for (const q of L.filter(q => B.m.includes(q.k) && q.q[0] <= .0015)) { if (l.some(x => x[1] === q.n[0])) continue; const [v, d] = near(new V(...q.q), q.k); if (d < .0045) l.push([r4(v), ...q.n]); else bad.push(B.id + ' escluso ' + q.id + ' ' + (d * 1000).toFixed(1)); }
    for (const [r, it, en] of M[B.id] || []) { try { let v; if (r[0] === '&') { const n = AL[r.slice(1)] || r.slice(1), [f, d] = facet(B.m[0], n); v = f; if (d > .004) bad.push(`${B.id} ${it}: ${(d * 1000).toFixed(1)} mm dal vicino`); } else v = S.point(r).vx; l.push([r4(v), it, en]); } catch (e) { bad.push(B.id + ' ' + it + ': ' + e.message); } } }
  return { O, bad }; }, { M, L, FEATS, AL }); await b.close();
out.bad.forEach(x => console.log(x));
const TI = / (della scapola|dell'omero|del radio|dell'ulna|del femore|della tibia|del perone|del sacro|dell'ileo|dell'osso [a-z]+|del frontale|dello zigomatico|della mandibola|dello? sfenoide|dell'etmoide|del temporale|dell'occipitale|del mascellare|del palatino|dell'osso zigomatico)$/, TE = / (of|of the) (scapula|humerus|radius|ulna|femur|tibia|fibula|sacrum|ilium|mandible|sphenoid|ethmoid|temporal|occipital|maxilla|palatine|frontal bone|parietal|zygomatic bone|hyoid( bone)?)$/;
const cap = s => s[0].toUpperCase() + s.slice(1), FIX = { 'Area intercondilaroidea posteriore': 'Area intercondiloidea posteriore' }; let n = 0;
/* nomi che da soli non si capiscono */
const FULL = { 'frontal Seno frontale': 'Seno frontale (dentro l\'osso)|Frontal sinus (inside the bone)', 'sphenoid Seno sfenoidale': 'Seno sfenoidale (dentro l\'osso)|Sphenoidal sinus (inside the bone)', 'sphenoid Spina': 'Spina dello sfenoide|Spine of sphenoid', 'maxilla Tuber': 'Tuber mascellare|Maxillary tuberosity', 'hip Corpo': 'Corpo dell\'ileo|Body of ilium', 'humerus Corpo': 'Corpo|Shaft', 'ulna Tuberosità ulnare': 'Tuberosità dell\'ulna|Tuberosity of ulna', 'frontal Processo zigomatico': 'Processo zigomatico|Zygomatic process', 'zygomatic Processo temporale': 'Processo temporale|Temporal process' };
const js = Object.entries(out.O).filter(([, l]) => l.length).map(([id, l]) => { n += l.length; return `  ${JSON.stringify(id)}: [\n${l.map(([v, it, en]) => { const a = cap((FIX[it] || it).replace(TI, '')); return `    ${JSON.stringify('!' + v.join(',') + '=' + (FULL[id + ' ' + a] || a + '|' + cap(en.replace(TE, ''))))}`; }).join(',\n')}\n  ]`; }).join(',\n');
writeFileSync(A + 'bones/parts.js', `/* Generato da model/build_parts.mjs: altre parti di ogni osso. «!x,y,z=italiano|inglese», metri nel sistema dello Scheletro, osso destro. */\nconst PARTS = {\n${js}\n};\n`); console.log(n, 'nomi');
