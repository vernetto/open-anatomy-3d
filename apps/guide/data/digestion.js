window.OAG_DATA = {
  app: 'digestion', adapter: 'kit', min: 60, t: ['Digerente', 'Digestion'],
  goals: [['seguire un boccone e dire che cosa gli succede in ogni tratto', 'follow a mouthful and say what happens to it in each part'], ['spiegare perché vomito, diarrea e stomie disidratano', 'explain why vomiting, diarrhoea and stomas dehydrate'], ['curare una stomia e riconoscere quando avvisare', 'care for a stoma and know when to call']],
  before: ['anatomy'], next: [['stoma', ['la cura pratica della stomia, dalla sacca alla pelle', 'practical stoma care, from pouch to skin']], ['krebs', ['dove finiscono i nutrienti assorbiti', 'where the absorbed nutrients end up']], ['kidney', ['l\'altra metà del bilancio dei liquidi', 'the other half of fluid balance']], ['labs', ['fegato e pancreas negli esami', 'liver and pancreas in the tests']]],
  stages: [
    { t: ['Il viaggio', 'The journey'], g: ['Vedere tempi e compiti di ogni tratto.', 'See the time and job of each part.'], les: ['d1'], act: [{ s: ['Prova: scegli un pasto grasso e guarda quanto resta nello stomaco', 'Try: choose a fatty meal and see how long it stays in the stomach'] }], pick: q => q.l === 0, n: 3 },
    { t: ['Inghiottire e spingere', 'Swallowing and pushing'], g: ['Capire la deglutizione sicura, la peristalsi e la stipsi.', 'Understand safe swallowing, peristalsis and constipation.'], les: ['d2'], pick: q => q.l === 1, n: 5, cases: ['c3'] },
    { t: ['Smontare il cibo', 'Taking food apart'], g: ['Sapere quale enzima lavora dove, e che cosa succede se manca.', 'Know which enzyme works where, and what happens without it.'], les: ['d3'], pick: q => q.l === 2, n: 5, cases: ['c4'] },
    { t: ['Assorbire acqua e nutrienti', 'Absorbing water and nutrients'], g: ['Spiegare i 9 litri al giorno e dove entra ogni nutriente.', 'Explain the 9 litres a day and where each nutrient enters.'], les: ['d4'], pick: q => q.l === 3, n: 5 },
    { t: ['La persona con una stomia', 'The person with a stoma'], g: ['Scegliere la sacca, curare la cute, riconoscere i segnali d\'allarme.', 'Choose the pouch, look after the skin, recognise warning signs.'], les: ['d5', 'd6'], pick: q => q.l === 4 || q.l === 5, n: 7, cases: ['c1', 'c2'] }
  ]
};
