/* Inquadrature della scena. d = direzione bersaglio→camera, z = distanza (mm), t = bersaglio fisso (se manca: la struttura scelta o il centro),
   cut 1 = calotta sollevata, cut 2 = solo la calotta vista da sotto, sec = piano di sezione {n: lato tenuto, p: punto}, hide/iso = ossa tolte/isolate. */
const JAW = ['mandible', 'hyoid', 'TEETHL'], C0 = [-.7, -92, 1546];
const MED = { n: [-1, 0, 0], p: [-.2, 0, 0] };
const VIEW = {
  front: { d: [-.22, -1, .06], z: 520, t: [-.7, -120, 1540] }, lat: { d: [-1, -.1, .06], z: 500, t: C0 }, latb: { d: [-1, .45, .25], z: 520, t: C0 }, back: { d: [-.12, 1, .12], z: 500, t: C0 }, backt: { d: [-.15, .85, .75], z: 500, t: C0 },
  top: { d: [0, .06, 1], z: 500, t: C0 }, topf: { d: [-.25, -.85, .75], z: 520, t: C0 }, quarter: { d: [-.75, -1, .32], z: 540, t: C0 },
  base: { d: [-.02, -.12, -1], z: 440, t: [-.7, -90, 1505], hide: JAW }, baseMid: { d: [0, -.1, -1], z: 210, hide: JAW }, basePet: { d: [-.12, -.12, -1], z: 190, hide: JAW }, baseLat: { d: [-.5, .28, -1], z: 220, hide: JAW }, baseSty: { d: [-.35, .55, -1], z: 170, hide: JAW }, baseHyp: { d: [-.42, -.44, -.8], z: 170, hide: ['mandible', 'hyoid', 'tooth', 'maxilla', 'palatine', 'vomer'] }, baseChoana: { d: [-.12, .62, -.62], z: 170, hide: JAW }, pteryCan: { d: [.31, .69, -.65], z: 160, hide: [...JAW, 'occipital'] },
  nuch: { d: [-.15, .72, -.62], z: 380, t: [-.7, -35, 1520], hide: JAW }, palate: { d: [0, -.1, -1], z: 190, hide: JAW },
  int: { d: [0, .25, 1], z: 400, t: [-.7, -98, 1530], cut: 1, hide: JAW }, intant: { d: [0, .55, 1], z: 260, t: [-.7, -140, 1540], cut: 1, hide: JAW }, intpost: { d: [.62, .4, .85], z: 230, cut: 1, hide: JAW }, intocc: { d: [0, -.8, 1], z: 300, t: [-.7, -45, 1520], cut: 1, hide: JAW }, sella: { d: [-.22, .42, .9], z: 170, cut: 1, hide: JAW }, cribr: { d: [0, .32, 1], z: 170, cut: 1, hide: JAW }, rot: { d: [-.12, 1, .42], z: 150, cut: 1, hide: ['occipital', 'temporal', ...JAW] },
  vaultIn: { d: [0, .06, -1], z: 430, t: [-.7, -90, 1590], cut: 2 },
  median: { d: [1, 0, .03], z: 440, t: [-.7, -98, 1535], sec: { n: [-1, 0, 0], p: [.9, 0, 0] } }, medianIn: { d: [1, .15, .12], z: 440, t: [-.7, -92, 1560], sec: MED }, latwall: { d: [1, -.12, .04], z: 190, sec: { n: [-1, 0, 0], p: [-2.6, 0, 0] }, hide: ['vomer'] },
  orbit: { d: [-.12, -1, .04], z: 190 }, orbitSof: { d: [-.16, -1, -.02], z: 160 }, orbitLat: { d: [.23, -1, .13], z: 170 }, orbitMed: { d: [-.85, -1, .12], z: 160, hide: ['FMA52892'] }, orbitFloor: { d: [-.1, -.8, .85], z: 190, hide: ['frontal'] },
  faceMax: { d: [-.45, -1, .02], z: 220 }, corMax: { d: [-.1, -1, .15], z: 260, sec: { n: [0, 1, 0], p: [0, -155, 0] } }, sphenoF: { d: [-.12, -1, -.12], z: 200, iso: ['FMA52736'] },
  zygo: { d: [-1, -.75, .1], z: 260 }, zygoBack: { d: [-.39, .92, .1], z: 190, hide: ['temporal', 'mandible'] }, pter: { d: [-1, -.3, .1], z: 260 }, tmj: { d: [-1, -.35, -.05], z: 190 },
  infratemp: { d: [-1, -.1, -.12], z: 230, hide: ['zygomatic', 'mandible', 'hyoid'] }, infraPtp: { d: [-1, -.32, -.02], z: 150, hide: ['zygomatic', 'mandible', 'hyoid'] },
  spheno: { d: [-.35, -1, .45], z: 330, t: [-.7, -118, 1525], iso: ['FMA52736'] }, ethmo: { d: [-.7, -1, .5], z: 200, t: [-.7, -148, 1522], iso: ['FMA52740'] }, ossic: { d: [-1, -.5, .2], z: 60, iso: ['ZA_MALLEUS_R', 'ZA_INCUS_R', 'ZA_STAPES_R'] },
  mandOut: { d: [-.9, -.75, .22], z: 330, t: [-.7, -130, 1468], iso: ['FMA52748', 'TEETHL'] }, mandIn: { d: [.9, .75, .4], z: 210, iso: ['FMA52748'] }, mandBackM: { d: [.1, 1, .35], z: 170, iso: ['FMA52748'] }, hyo: { d: [-.6, -1, .55], z: 170, iso: ['FMA52749'] },
  latCut: { d: [-1, -.35, .25], z: 380, t: [-15, -125, 1515], ghost: .22 }, facN: { d: [-1, -.2, .28], z: 260, t: [-38, -105, 1510], ghost: .22 }, neckIn: { d: [-.75, .75, .3], z: 300, t: [-15, -90, 1505], ghost: .22 },
  olf: { d: [1, -.12, .22], z: 135, t: [-4, -150, 1531], sec: MED, ghost: .3 },
  nervOrb: { d: [-.55, .5, 1], z: 230, t: [-15, -122, 1534], cut: 1, hide: ['frontal', ...JAW] },
  explode: { d: [-.8, -1, .3], z: 860, t: [-.7, -100, 1545], explode: 1 }
};
/* i pulsanti di vista */
const VBTN = [['front', ['Davanti', 'Front']], ['lat', ['Di lato', 'Side']], ['back', ['Dietro', 'Back']], ['top', ['Dall\'alto', 'Above']], ['base', ['Da sotto', 'Below']], ['int', ['Aperto', 'Open']], ['vaultIn', ['Volta da dentro', 'Vault inside']], ['median', ['Sezione mediana', 'Median section']], ['explode', ['Esploso', 'Exploded']]];
