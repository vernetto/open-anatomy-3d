window.OAG_DATA = {
  app: 'meds', adapter: 'kit', min: 65, t: ['Somministrare i farmaci', 'Giving medicines'],
  goals: [['trovare un errore prima di somministrare', 'find an error before giving a drug'], ['seguire sempre lo stesso percorso sicuro', 'always follow the same safe path'], ['scegliere angolo, ago e profondità', 'choose angle, needle and depth'], ['scegliere la sede giusta', 'choose the right site']],
  before: ['dosage'], next: [['muscles', ['i muscoli delle iniezioni, in 3D', 'the injection muscles, in 3D']], ['diabetes', ['i farmaci del diabete, uno per uno', 'diabetes medicines, one by one']], ['anticoagulants', ['farmaci ad alto rischio, uno per uno', 'high-risk drugs, one by one']], ['procedures', ['l\'intramuscolare ventrogluteale in 3D', 'the ventrogluteal injection in 3D']], ['cannula', ['la via endovenosa', 'the intravenous route']]],
  stages: [
    { t: ['Trova l\'errore', 'Find the error'], g: ['Confrontare tre documenti, sempre.', 'Always compare three documents.'], les: ['m1'], act: [{ s: ['Controlla 10 situazioni: almeno 80 %', 'Check 10 situations: at least 80%'], cmd: 'tab=check;demo=', id: 'store:ex-errors:80' }], pick: q => q.l === 0, n: 7, cases: ['c1', 'c3'] },
    { t: ['Il percorso sicuro', 'The safe path'], g: ['Dalla prescrizione alla verifica, senza scorciatoie.', 'From prescription to follow-up, no shortcuts.'], les: ['m2'], act: [{ s: ['Metti in ordine i 10 passi', 'Put the 10 steps in order'], cmd: 'tab=path', id: 'store:ex-path:70' }], pick: q => q.l === 1, n: 8, cases: ['c4'] },
    { t: ['Ago e vie', 'Needle and routes'], g: ['Arrivare nello strato giusto.', 'Reach the right layer.'], les: ['m3'], act: [{ s: ['Porta la punta nello strato giusto per le *3 vie*', 'Bring the tip to the right layer for the *3 routes*'], cmd: 'tab=route;rs=needle', id: 'store:ex-needle:100' }], pick: q => q.l === 2, n: 6, cases: ['c2'] },
    { t: ['Le sedi', 'The sites'], g: ['Muscoli grandi, nervi lontani.', 'Large muscles, distant nerves.'], les: ['m4'], act: [{ s: ['Scegli la sede in 8 situazioni', 'Choose the site in 8 situations'], cmd: 'tab=sites;sq=1', id: 'store:ex-sites:75' }], pick: q => q.l === 3, n: 5 }
  ]
};
