/* k = indice della domanda in QUIZ (l'ordine di QUIZ non va cambiato: si aggiunge in fondo) */
window.OAG_DATA = (() => { const r = (...a) => (q, i) => a.some(([x, y]) => i >= x && i <= y); return {
  app: 'imaging', adapter: 'kit', min: 100, t: ['Diagnostica per immagini', 'Diagnostic imaging'],
  goals: [['orientarsi in una sezione: destra, sinistra, avanti, dietro', 'find your way in a slice: right, left, front, back'], ['dire quale esame usa radiazioni e quale no', 'say which tests use radiation and which do not'], ['preparare un paziente a TC con contrasto e risonanza', 'prepare a patient for contrast CT and MRI'], ['riconoscere le immagini più comuni in reparto', 'recognise the images most common on the ward']],
  before: ['anatomy'], next: [['machines', ['come sono fatte e come funzionano le macchine', 'how the machines are built and how they work']], ['radiation', ['proteggersi dalle radiazioni e assistere chi le riceve', 'protection from radiation and care for those who receive it']], ['cns', ['l\'encefalo su foto reali', 'the brain on real photographs']], ['lung', ['ascoltare quello che hai visto in radiografia', 'hear what you saw on the X-ray']], ['patient', ['chiedere l\'esame giusto al momento giusto', 'order the right test at the right time']]],
  stages: [
    { t: ['Orientarsi', 'Finding your way'], g: ['Destra e sinistra, bianco e nero: leggere senza farsi ingannare.', 'Right and left, black and white: read without being fooled.'], les: ['l1'], pick: r([0, 1], [3, 4], [16, 17]), n: 5 },
    { t: ['La radiografia', 'The X-ray'], g: ['Torace, sondini, drenaggi: gli esami di ogni giorno.', 'Chest, tubes, drains: the everyday tests.'], les: ['l4'], pick: r([16, 20], [79, 81]), n: 5 },
    { t: ['TC e contrasto', 'CT and contrast'], g: ['Finestre, emorragia, preparazione del paziente.', 'Windows, bleeding, preparing the patient.'], les: ['l2'], pick: r([0, 5], [12, 15], [87, 87]), n: 6, cases: ['c2'] },
    { t: ['Ecografia e Doppler', 'Ultrasound and Doppler'], g: ['Liquidi, vescica, trombosi: l\'esame al letto.', 'Fluid, bladder, thrombosis: the bedside test.'], les: ['l5'], pick: r([21, 30], [84, 85]), n: 6, cases: ['c6'] },
    { t: ['La risonanza', 'MRI'], g: ['Sequenze, ictus e sicurezza nella sala del magnete.', 'Sequences, stroke and safety in the magnet room.'], les: ['l3'], pick: r([6, 11], [76, 76], [86, 86]), n: 6, cases: ['c1', 'c3'] },
    { t: ['Medicina nucleare', 'Nuclear medicine'], g: ['PET e scintigrafia: la funzione, non la forma.', 'PET and scintigraphy: function, not shape.'], les: ['l6'], pick: r([31, 38], [55, 58], [78, 78], [82, 83]), n: 6, cases: ['c4'] },
    { t: ['Dose e protezione', 'Dose and protection'], g: ['Spiegare la dose al paziente e proteggere te stesso.', 'Explain the dose to the patient and protect yourself.'], les: ['l7'], pick: r([47, 51], [70, 77]), n: 6, cases: ['c5'] },
    { t: ['Gli altri esami', 'The other tests'], g: ['Mammografia, densitometria, endoscopia: preparare e assistere.', 'Mammography, bone density, endoscopy: prepare and assist.'], les: ['l8'], pick: r([39, 46], [52, 54], [59, 69]), n: 7 }
  ] };
})();
