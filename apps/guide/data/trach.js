window.OAG_DATA = {
  app: 'trach', adapter: 'kit', min: 60, t: ['Tracheostomia e aspirazione', 'Tracheostomy and suctioning'],
  goals: [['capire dove passa l\'aria con cuffia e valvola', 'understand where air goes with cuff and valve'], ['aspirare in modo breve ed efficace', 'suction briefly and effectively'], ['agire in ordine se la cannula si ostruisce', 'act in order if the tube blocks']],
  before: ['lung'], next: [['nasogastric', ['un\'altra sonda nello stesso collo', 'another tube in the same neck']], ['bls', ['se non ci sono segni di vita', 'if there are no signs of life']]],
  stages: [
    { t: ['La cannula', 'The tube'], g: ['Prima si sgonfia, poi si parla.', 'First deflate, then talk.'], les: ['r1'], act: [{ s: ['Risolvi 10 situazioni: almeno 80 %', 'Solve 10 situations: at least 80%'], cmd: 'tab=air;as=drill', id: 'store:ex-care:80' }], pick: q => q.l === 0, n: 7, cases: ['c1', 'c4'] },
    { t: ['Aspirare', 'Suctioning'], g: ['Giù senza aspirare, su aspirando, 15 secondi.', 'Down without suction, up with it, 15 seconds.'], les: ['r2'], act: [{ s: ['Libera la cannula: almeno 80 %', 'Clear the tube: at least 80%'], cmd: 'tab=suck;ss=sim;sd=0', id: 'store:ex-suction:80' }, { s: ['Metti in ordine i 10 passi', 'Put the 10 steps in order'], cmd: 'tab=suck;ss=order', id: 'store:ex-steps:70' }, { s: ['Scegli 6 sondini', 'Choose 6 catheters'], cmd: 'tab=suck;ss=size', id: 'store:ex-size:80' }], pick: q => q.l === 1, n: 7, cases: ['c2'] },
    { t: ['Ostruita', 'Blocked'], g: ['Una cannula chiusa non è una via aerea.', 'A blocked tube is not an airway.'], les: ['r3'], act: [{ s: ['Porta Anna a respirare: almeno 75 %', 'Get Anna breathing: at least 75%'], cmd: 'tab=block;es=run', id: 'store:ex-block:75' }], pick: q => q.l === 2, n: 6, cases: ['c3'] }
  ]
};
