window.OAG_DATA = {
  app: 'cranium', adapter: 'kit', min: 160, t: ['Dentro il cranio', 'Inside the skull'],
  goals: [['nominare le ossa e le suture', 'name the bones and sutures'], ['orientarsi nelle tre fosse e sapere che cosa passa in ogni foro', 'find your way round the three fossae and know what passes through each opening'], ['controllare i dodici nervi cranici', 'check the twelve cranial nerves'], ['collegare un trauma ai segni da cercare', 'link an injury to the signs to look for']],
  before: ['skull'], next: [['peripheral-nerves', ['i dodici nervi cranici al lavoro', 'the twelve cranial nerves at work']], ['joints', ['tutte le articolazioni: tipi e movimenti', 'all the joints: types and movements']], ['foramina', ['ripassare i fori con un film', 'review the openings with a film']], ['cns', ['che cosa c\'è dentro', 'what is inside']], ['imaging', ['le stesse strutture in TC', 'the same structures on CT']]],
  stages: [
    { t: ['Le ossa e le suture', 'Bones and sutures'], g: ['Prima il quadro, poi le otto ossa, la faccia e le giunture.', 'First the picture, then the eight bones, the face and the joints.'], les: ['general', 'neuro', 'faceb', 'sutures'], pick: q => q.g === 'bones' || q.g === 'sut', n: 8 },
    { t: ['Dentro: le tre fosse', 'Inside: the three fossae'], g: ['Sollevare la volta e scendere i tre gradini.', 'Lift the vault and go down the three steps.'], les: ['open', 'ant', 'sella', 'mid', 'post'], pick: q => q.g === 'foss' || q.g === 'holes', n: 8, cases: ['pit', 'lucid'] },
    { t: ['I dodici nervi', 'The twelve nerves'], g: ['Per ogni nervo: dove esce, che cosa fa, come si controlla.', 'For each nerve: where it leaves, what it does, how to check it.'], les: ['nerves'], pick: q => q.g === 'cn', n: 6, cases: ['bulb'] },
    { t: ['Sotto e davanti', 'Below and in front'], g: ['Base esterna, orbita, naso e mandibola.', 'Outer base, orbit, nose and mandible.'], les: ['base', 'orbit', 'nose', 'jaw'], pick: q => q.g === 'face' || q.g === 'base', n: 7 },
    { t: ['Il neonato e il reparto', 'The newborn and the ward'], g: ['Fontanelle, fratture della base e segni da non perdere.', 'Fontanelles, base fractures and signs not to miss.'], les: ['baby', 'clinic'], pick: q => q.g === 'baby' || q.g === 'clin', n: 7, cases: ['fall', 'ear', 'baby'] }
  ]
};
