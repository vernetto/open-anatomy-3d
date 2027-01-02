window.OAG_DATA = {
  app: 'cannula', adapter: 'kit', min: 60, t: ['Accesso venoso e infusione', 'Venous access and infusion'],
  goals: [['scegliere vena e calibro per la persona', 'choose vein and gauge for the person'], ['portare la cannula nel lume senza trapassare la vena', 'bring the cannula into the lumen without piercing the vein'], ['riconoscere flebite, infiltrazione e stravaso', 'recognise phlebitis, infiltration and extravasation']],
  before: ['hands'], next: [['circulation', ['le vene del braccio, in 3D', 'the veins of the arm, in 3D']], ['procedures', ['il prelievo di sangue sullo stesso braccio', 'drawing blood from the same arm']], ['dosage', ['gocce e velocità di infusione', 'drops and infusion rates']], ['transfusion', ['la trasfusione, che passa da qui', 'transfusion, which goes through here']]],
  stages: [
    { t: ['Vena e calibro', 'Vein and gauge'], g: ['La più piccola che basta, nella vena migliore.', 'The smallest that will do, in the best vein.'], les: ['c1'], act: [{ s: ['Valuta 10 persone: almeno 80 %', 'Assess 10 people: at least 80%'], cmd: 'tab=vein;vs=who', id: 'store:ex-choose:80' }], pick: q => q.l === 0, n: 7, cases: ['c1'] },
    { t: ['Il gesto', 'The gesture'], g: ['Reflusso, abbassa, avanza, scorri.', 'Flashback, lower, advance, slide.'], les: ['c2'], act: [{ s: ['Inserisci una cannula sul braccio 3D: almeno 80 %', 'Insert a cannula in the 3D arm: at least 80%'], cmd: 'tab=insert;is=3d;c3=reset', id: 'store:ex-insert:80' }, { s: ['Metti in ordine i 13 passi', 'Put the 13 steps in order'], cmd: 'tab=insert;is=order', id: 'store:ex-steps:70' }], pick: q => q.l === 1, n: 8 },
    { t: ['Sorvegliare', 'Watching'], g: ['Vedere il problema quando è ancora piccolo.', 'See the problem while it is still small.'], les: ['c3'], act: [{ s: ['Decidi che cosa fare in 9 siti', 'Decide what to do at 9 sites'], cmd: 'tab=site;cs=drill', id: 'store:ex-site:75' }], pick: q => q.l === 2, n: 7, cases: ['c2', 'c3', 'c4'] }
  ]
};
