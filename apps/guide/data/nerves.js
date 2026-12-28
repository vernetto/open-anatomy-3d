window.OAG_DATA = {
  app: 'nerves', adapter: 'kit', min: 60, t: ['Nervi e midollo', 'Nerves and spinal cord'],
  goals: [['trovare il livello di una lesione toccando la pelle e provando la forza', 'find the level of a lesion by touching the skin and testing strength'], ['distinguere nervo, radice, midollo e cervello', 'tell nerve, root, cord and brain apart'], ['riconoscere le urgenze: cauda equina, disreflessia, ictus', 'recognise the emergencies: cauda equina, dysreflexia, stroke']],
  before: ['cns'], next: [['muscles', ['tutti i muscoli, uno per uno in azione', 'all the muscles, one by one in action']], ['cns', ['da dove partono le vie che hai studiato', 'where the pathways you studied begin']], ['handling', ['proteggere i dischi mentre lavori', 'protecting your discs while you work']], ['patient', ['ictus e mielopatia al letto del paziente', 'stroke and other emergencies at the bedside']]],
  stages: [
    { t: ['La mappa della pelle', 'The map of the skin'], g: ['Associare dermatomi e movimenti ai livelli del midollo.', 'Match dermatomes and movements to cord levels.'], les: ['n1'], act: [{ s: ['Tocca tu la mappa: trova T4, T10 e L5', 'Touch the map yourself: find T4, T10 and L5'], cmd: 'tab=map' }], pick: q => q.l === 0, n: 5 },
    { t: ['Una lesione del midollo', 'A cord injury'], g: ['Prevedere che cosa si perde sotto un livello, e quali urgenze aspettarsi.', 'Predict what is lost below a level and which emergencies to expect.'], les: ['n2'], pick: q => q.l === 1, n: 5, cases: ['k1'] },
    { t: ['Nervi e riflessi', 'Nerves and reflexes'], g: ['Riconoscere mano e piede cadente e leggere i riflessi.', 'Recognise wrist and foot drop, and read the reflexes.'], les: ['n3', 'n4'], pick: q => q.l === 2 || q.l === 3, n: 6, cases: ['k2'] },
    { t: ['Il disco che preme', 'The disc that presses'], g: ['Dalla sciatica capire la radice, e sapere quando è un\'urgenza.', 'Work out the root from the sciatica and know when it is an emergency.'], les: ['n5'], pick: q => q.l === 4, n: 3, cases: ['k3'] },
    { t: ['L\'ictus', 'Stroke'], g: ['Collegare i deficit all\'arteria e proteggere il paziente nelle prime ore.', 'Link the deficits to the artery and protect the patient in the first hours.'], les: ['n6'], pick: q => q.l === 5, n: 6, cases: ['k4'] }
  ]
};
