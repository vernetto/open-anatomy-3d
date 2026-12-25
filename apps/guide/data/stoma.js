/* Percorso guidato di Stomie: la cura pratica. */
window.OAG_DATA = {
  app: 'stoma', adapter: 'kit', min: 90,
  t: ['Impara a curare una stomia', 'Learn to care for a stoma'],
  goals: [
    ['Leggere la stomia e la pelle attorno, e capire quando chiamare', 'Read the stoma and the skin around it, and know when to call'],
    ['Cambiare la sacca spiegando il perché di ogni passo, e scegliere la placca', 'Change the pouch explaining the reason for each step, and choose the plate'],
    ['Affrontare alto flusso, blocco e perdite, e insegnare l\'autocura', 'Deal with high output, blockage and leaks, and teach self-care']],
  before: ['digestion'],
  next: [['pressure', ['Quando la pelle si rompe per la pressione: valutare e medicare', 'When skin breaks down from pressure: assess and dress']], ['kidney', ['Disidratazione, sodio e rene: che cosa succede nell\'alto flusso', 'Dehydration, sodium and kidneys: what happens in high output']], ['surgery', ['Prima e dopo l\'intervento: preparare e sorvegliare', 'Before and after surgery: prepare and monitor']]],
  stages: [
    { t: ['Che cosa esce, e da dove', 'What comes out, and where from'], g: ['Collegare la sede della stomia alla pelle da proteggere e segnare un sito valido', 'Link the stoma site to the skin to protect, and mark a valid site'], les: ['s1'],
      act: [{ s: ['Segna il sito a tre persone, provandole distese, sedute e in piedi', 'Mark the site on three people, checking them lying, sitting and standing'], cmd: 'tab=why;ws=mark;mk=a', id: 'store:ex-mark:100' }], pick: q => q.l === 0, n: 8 },
    { t: ['Normale o no?', 'Normal or not?'], g: ['Decidere in pochi secondi se aspettare, trattare o chiamare', 'Decide in seconds whether to carry on, treat or call'], les: ['s2'],
      act: [{ s: ['Guarda dieci stomie e decidi: almeno 80 %', 'Look at ten stomas and decide: at least 80 %'], cmd: 'tab=why;ws=quiz', id: 'store:ex-look:80' }], pick: q => q.l === 1, n: 7, cases: ['c2'] },
    { t: ['Cambiare la sacca', 'Changing the pouch'], g: ['Dodici passi nell\'ordine giusto e il dispositivo adatto', 'Twelve steps in the right order and the right device'], les: ['s3'],
      act: [{ s: ['Metti in ordine il cambio: almeno 80 %', 'Put the change in order: at least 80 %'], cmd: 'tab=bag;bs=steps', id: 'store:ex-change:80' }, { s: ['Scegli la sacca per otto persone: almeno 75 %', 'Choose the pouch for eight people: at least 75 %'], cmd: 'tab=bag;bs=kit', id: 'store:ex-kit:75' }, { s: ['Misure e conti: almeno 75 %', 'Measures and sums: at least 75 %'], cmd: 'tab=bag;bs=num', id: 'store:ex-num:75' }], pick: q => q.l === 2, n: 9, cases: ['c1'] },
    { t: ['La pelle attorno', 'The skin around it'], g: ['Riconoscere la causa dalla forma e misurare la gravità', 'Recognise the cause from the shape and measure severity'], les: ['s4'],
      act: [{ s: ['Riconosci nove quadri della pelle: almeno 75 %', 'Recognise nine skin pictures: at least 75 %'], cmd: 'tab=skin;ks=les', id: 'store:ex-les:75' }, { s: ['Calcola sei punteggi DET: almeno 80 %', 'Work out six DET scores: at least 80 %'], cmd: 'tab=skin;ks=detq', id: 'store:ex-det:80' }], pick: q => q.l === 3, n: 8 },
    { t: ['Dal vivo', 'Live'], g: ['Agire nell\'ordine giusto quando qualcosa non va, e accompagnare la persona', 'Act in the right order when something goes wrong, and support the person'], les: ['s5'],
      act: [{ s: ['Assisti sei persone, tutte con almeno 70 %', 'Care for six people, each with at least 70 %'], cmd: 'tab=live;ls=sim;sc=a', id: 'store:ex-sim:100' }, { s: ['Rispondi a dieci telefonate: almeno 80 %', 'Answer ten calls: at least 80 %'], cmd: 'tab=live;ls=now', id: 'store:ex-now:80' }, { s: ['Bere, cibo e farmaci: almeno 80 %', 'Drinks, food and medicines: at least 80 %'], cmd: 'tab=live;ls=food', id: 'store:ex-food:80' }], pick: q => q.l === 4, n: 8, cases: ['c3', 'c4', 'c5'] }
  ]
};
