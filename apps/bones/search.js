/* Ricerca fra ossa e parti, in italiano, inglese e latino insieme. Non contano maiuscole, accenti, apostrofi, trattini, articoli, preposizioni, singolare o plurale e ordine delle parole. */
const STOP = new Set('il lo la i gli le l un uno una di del dello della dell dei degli delle d a al allo alla all ai agli alle in nel nella con per da dal dalla e ed o of the an and for to in os'.split(' '));
/* parole che valgono la stessa cosa in tutte le parti */
const SAME = { apofisi: 'processo', apophysis: 'process', foramen: 'foro', forame: 'foro', forami: 'foro', fori: 'foro', foramina: 'foro', gran: 'grande', sternal: 'sternal', dx: '', sx: '' };
export const words = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').replace(/\b(antero|postero)(?=[a-z])/g, '$1 ').replace(/\bsovra/g, 'sopra').replace(/\bsupra (?=[a-z])/g, 'supra').replace(/\binfra (?=[a-z])/g, 'infra').trim().split(' ').map(w => /^(antero|anterior[ei]?)$/.test(w) ? 'anter' : /^(postero|posterior[ei]?)$/.test(w) ? 'poster' : w in SAME ? SAME[w] : w).filter(Boolean);
const main = l => l.filter(w => !STOP.has(w)), stem = w => w.length > 3 ? w.replace(/(es|s|h?[aeiou]+)$/, '') : w;
/* altri nomi delle ossa */
const BSYN = { frontal: 'fronte, forehead', maxilla: 'mascella, mascellare superiore, upper jaw', mandible: 'mascella inferiore, lower jaw, jawbone', zygomatic: 'zigomo, malare, cheekbone', concha: 'turbinato inferiore, inferior turbinate', atlas: 'C1', axis: 'C2, asse', c7: 'C7, vertebra prominente', thoracic: 'vertebra dorsale', sternum: 'breastbone', rib: 'costola', clavicle: 'collarbone', scapula: 'shoulder blade, paletta della spalla', ulna: 'cubito', triquetrum: 'triquetral', capitate: 'grande osso', mc1: 'pollice, thumb', phalanxh: 'dito, finger', phalanxd: 'dito, finger', hip: 'bacino, osso coxale, osso iliaco, pelvis', femur: 'coscia, thigh bone', patella: 'kneecap', tibia: 'stinco, shinbone', fibula: 'perone', talus: 'talo, anklebone', calcaneus: 'tallone, heel bone', navicular: 'scafoide del piede', hallux: 'alluce, big toe', mt1: 'alluce, big toe', mt5: 'mignolo del piede, little toe' };
/* altri nomi delle parti: «osso|nome italiano» */
const PSYN = {
  'humerus|Grande tuberosità': 'trochite, tubercolo maggiore, grande tubercolo', 'humerus|Piccola tuberosità': 'trochine, tubercolo minore, piccolo tubercolo', 'humerus|Epicondilo mediale dell\'omero': 'epitroclea', 'humerus|Capitello omerale': 'condilo omerale', 'humerus|Solco del nervo radiale': 'doccia di torsione, spiral groove', 'humerus|Solco bicipitale': 'solco intertubercolare, intertubercular sulcus',
  'ulna|Olecrano': 'punta del gomito, elbow tip', 'radius|Tubercolo dorsale': 'tubercolo di Lister, Lister\'s tubercle', 'radius|Tuberosità del radio': 'tuberosità bicipitale, bicipital tuberosity',
  'femur|Grande trocantere': 'trocantere maggiore', 'femur|Piccolo trocantere': 'trocantere minore', 'femur|Faccia rotulea del femore': 'troclea femorale, femoral trochlea', 'femur|Fossa intercondiloidea': 'intercondylar notch', 'femur|Fossetta della testa': 'fovea capitis',
  'tibia|Tuberosità della tibia': 'tuberosità tibiale anteriore', 'tibia|Margine anteriore della tibia': 'cresta tibiale, stinco, shin', 'tibia|Tubercolo del tratto ileotibiale': 'tubercolo di Gerdy, Gerdy\'s tubercle', 'tibia|Malleolo mediale': 'malleolo interno, malleolo tibiale, caviglia, inner ankle', 'tibia|Malleolo posteriore': 'terzo malleolo', 'tibia|Eminenza intercondiloidea': 'spina tibiale, tibial spine',
  'fibula|Malleolo laterale': 'malleolo esterno, malleolo peroneale, malleolo fibulare, caviglia, outer ankle',
  'hip|Spina iliaca antero-superiore': 'SIAS, ASIS', 'hip|Spina iliaca antero-inferiore': 'SIAI, AIIS', 'hip|Spina iliaca postero-superiore': 'SIPS, PSIS', 'hip|Spina iliaca postero-inferiore': 'SIPI, PIIS', 'hip|Acetabolo': 'cotile', 'hip|Margine del forame otturatorio': 'forame otturato', 'hip|Cresta pettinea': 'pecten del pube', 'hip|Tuberosità ischiatica': 'sit bone',
  'scapula|Cavità glenoidea': 'glenoide, glenoid fossa', 'scapula|Processo coracoideo': 'coracoide',
  'temporal|Processo mastoideo': 'mastoide, mastoid', 'temporal|Processo zigomatico': 'arcata zigomatica, zygomatic arch', 'zygomatic|Processo temporale': 'arcata zigomatica, zygomatic arch', 'temporal|Rocca petrosa': 'piramide del temporale, petrous pyramid', 'temporal|Fossa mandibolare': 'cavità glenoidea del temporale',
  'mandible|Angolo': 'gonion', 'mandible|Condilo': 'testa della mandibola, head of mandible', 'mandible|Protuberanza mentale': 'mento, chin', 'mandible|Forame mentoniero': 'foro mentale', 'mandible|Processo coronoideo': 'coronoide',
  'occipital|Protuberanza occipitale esterna': 'inion', 'occipital|Foro magno': 'grande foro occipitale', 'sphenoid|Sella turcica': 'fossa ipofisaria, hypophysial fossa, pituitary fossa', 'frontal|Incisura sopraorbitaria': 'foro sopraorbitario, supraorbital foramen', 'maxilla|Foro infraorbitario': 'foro sottorbitario',
  'sternum|Angolo sternale': 'angolo di Louis, angle of Louis', 'sternum|Incisura giugulare': 'incisura soprasternale, suprasternal notch', 'sternum|Processo xifoideo': 'xifoide, xiphisternum',
  'axis|Dente': 'processo odontoideo, odontoid process, dens', 'calcaneus|Tuberosità calcaneare': 'tallone, heel', 'mt5|Tuberosità': 'processo stiloideo del quinto metatarsale, styloid process of fifth metatarsal'
};
const split = s => (s || '').split(',').map(x => x.trim()).filter(Boolean);
/* due parole diverse per una o due lettere */
const close = (a, b) => { const m = a.length >= 9 ? 2 : 1; if (a.length < 5 || Math.abs(a.length - b.length) > m) return false; let p = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = c; } return p[b.length] <= m; };

export class Finder {
  constructor(BONES, PARTS, label) {
    const v = (t, k, lang) => ({ t, k, lang, all: words(t), w: main(words(t)) });
    this.B = BONES.map((b, i) => ({ id: b.id, i, lv: b.lv, v: [v(b.n[0], 0, 'it'), v(b.n[1], 0, 'en'), v(b.la, 1), ...split(BSYN[b.id]).map(s => v(s, 2))] }));
    this.P = BONES.flatMap((b, i) => { const seen = new Set(); return [...b.s.flatMap(s => s.p), ...(PARTS[b.id] || [])].map(r => label(b, r)).filter(n => !seen.has(n[0]) && seen.add(n[0])).map((n, j) => ({ id: b.id, i, j, lv: b.lv, n, bw: this.B[i].v.flatMap(x => x.w), v: [v(n[0], 0, 'it'), v(n[1], 0, 'en'), ...split(PSYN[b.id + '|' + n[0]]).map(s => v(s, 2))] })); });
  }
  /* quanto una parola cercata somiglia a una del nome; 0 = niente */
  hit(q, w, fz) { if (w === q) return 10; if (w.startsWith(q)) return 5 + 3 * q.length / w.length; if (q.length > 3 && stem(q) === stem(w)) return 8; if ((w === 'anter' || w === 'poster') && q.length > 5 && ('anteriore'.startsWith(q) || 'posteriore'.startsWith(q))) return q[0] === w[0] ? 7 : 0; if (fz && close(q, w)) return 3; return 0; }
  score(q, x, lg, fz) { let best = null; for (const v of x.v) { let s = 0, own = 0; const used = new Set(); for (const t of q) { let h = 0, at = -1; (v.w.length ? v.w : v.all).forEach((w, k) => { const y = this.hit(t, w, fz) - (used.has(k) ? 4 : 0); if (y > h) { h = y; at = k; } }); if (h) { used.add(at); own++; s += h; } else if (x.bw && x.bw.some(w => this.hit(t, w, fz) >= 5)) s += 2; else { s = -1; break; } }
      if (s < 0 || !own) continue; s = s / q.length * 6 + 24 * used.size / Math.max(1, v.w.length) + (v.w.join(' ') === q.join(' ') ? 40 : v.w[0] && v.w[0].startsWith(q[0]) ? 4 : 0) + (v.lang === lg ? 3 : v.k === 2 ? 0 : 1); if (!best || s > best.s) best = { s, v }; } return best; }
  find(text, lg = 'it') {
    let q = words(text), m = main(q); if (!m.length) m = q.slice(-1); if (!m.length) return { bones: [], parts: [], fuzzy: false, boneFirst: true };
    const go = fz => [this.B, this.P].map(l => l.map(x => ({ x, r: this.score(m, x, lg, fz) })).filter(o => o.r).sort((a, b) => b.r.s - a.r.s || a.x.lv - b.x.lv || a.x.i - b.x.i || a.x.j - b.x.j).map(({ x, r }) => ({ id: x.id, n: x.n, s: r.s, via: r.v.k === 2 ? r.v.t : '' })));
    let [bones, parts] = go(false), fuzzy = false; if (!bones.length && !parts.length) { [bones, parts] = go(true); fuzzy = true; }
    return { bones, parts, fuzzy, boneFirst: !!bones.length && (!parts.length || bones[0].s >= parts[0].s) };
  }
}
