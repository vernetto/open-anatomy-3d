window.OAG_DATA = {
  app: 'cns', adapter: 'kit', labs: [['glasgow', ['Glasgow e pupille', 'Glasgow and pupils']]], min: 150, t: ['Il sistema nervoso centrale', 'The central nervous system'],
  goals: [['orientarsi su foto reali di encefalo e midollo', 'find your way on real photographs of brain and cord'], ['collegare una zona alla funzione che si perde', 'link an area to the function that is lost'], ['seguire le vie della forza, del tatto e del dolore', 'follow the pathways for strength, touch and pain'], ['spiegare liquor, meningi e circolazione al letto del paziente', 'explain CSF, meninges and blood supply at the bedside']],
  before: ['anatomy'], next: [['peripheral-nerves', ['i nervi, dal cranio fino al piede', 'the nerves, from the skull to the foot']], ['nerves', ['che cosa succede fuori dal midollo', 'what happens outside the cord']], ['cranium', ['la scatola che lo contiene', 'the box that holds it']], ['imaging', ['vederlo in TC e risonanza', 'see it on CT and MRI']]],
  stages: [
    { t: ['Il quadro generale', 'The big picture'], g: ['Dare un nome alle parti e capire come si sono formate.', 'Name the parts and see how they formed.'], les: ['l1'], pick: q => q.k === 'gen', n: 5 },
    { t: ['La corteccia', 'The cortex'], g: ['Trovare lobi, solchi e aree, e i deficit di ciascuna.', 'Find lobes, sulci and areas, and the deficit of each.'], les: ['l2', 'l3'], pick: q => q.k === 'cx', n: 7, cases: ['c1'] },
    { t: ['Dentro e in mezzo', 'Inside and between'], g: ['Nuclei della base, sostanza bianca, talamo e ipotalamo.', 'Basal nuclei, white matter, thalamus and hypothalamus.'], les: ['l4', 'l5'], pick: q => q.k === 'deep', n: 6, cases: ['c7'] },
    { t: ['Tronco e cervelletto', 'Brainstem and cerebellum'], g: ['Capire perché pochi millimetri qui cambiano tutto.', 'See why a few millimetres matter so much here.'], les: ['l6', 'l7'], pick: q => q.k === 'bs' || q.k === 'cb', n: 8, cases: ['c4'] },
    { t: ['Il midollo spinale', 'The spinal cord'], g: ['Seguire le vie e prevedere una lesione.', 'Follow the pathways and predict a lesion.'], les: ['l8'], pick: q => q.k === 'sc', n: 6, cases: ['c5'] },
    { t: ['Meningi, liquor e sangue', 'Meninges, CSF and blood'], g: ['Capire ematomi, idrocefalo, rachicentesi e ictus.', 'Understand haematomas, hydrocephalus, lumbar puncture and stroke.'], les: ['l9', 'l10'], pick: q => q.k === 'men', n: 6, cases: ['c2', 'c3', 'c6'] },
    { t: ['In reparto', 'On the ward'], g: ['Riconoscere il danno e ripassare tutto sulle foto.', 'Recognise damage and review everything on the photos.'], les: ['l11', 'l12'], pick: q => q.k === 'cl', n: 8, cases: ['c8'] },
    { t: ['Glasgow e pupille', 'Glasgow and pupils'], g: ['Esaminare, dare un punteggio e accorgersi se cambia.', 'Examine, score and notice change.'],
      act: [{ s: ['Valuta 6 persone: almeno *80 %*', 'Assess 6 people: at least *80%*'], lab: 'glasgow', id: 'ls:glasgow-ex-gcs:80' }, { s: ['Riconosci i movimenti: almeno *80 %*', 'Recognise the movements: at least *80%*'], lab: 'glasgow', id: 'ls:glasgow-ex-motor:80' }] }
  ]
};
