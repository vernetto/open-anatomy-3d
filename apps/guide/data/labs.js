window.OAG_DATA = {
  app: 'labs', adapter: 'kit', min: 90, t: ['Esami del sangue e delle urine', 'Blood and urine tests'],
  goals: [['leggere un referto con ordine, partendo dal valore che non può aspettare', 'read a report in order, starting with the value that cannot wait'], ['riconoscere un esame falsato dal prelievo', 'recognise a test spoiled by the sampling'], ['interpretare un\'emogas in quattro mosse', 'interpret a blood gas in four moves'], ['scegliere le provette giuste, nell\'ordine giusto', 'choose the right tubes in the right order']],
  before: ['kidney'], next: [['anticoagulants', ['INR, aPTT e piastrine accanto al farmaco', 'INR, aPTT and platelets beside the drug']], ['kidney', ['perché creatinina e potassio si muovono', 'why creatinine and potassium move']], ['lung', ['da dove vengono i numeri dell\'emogas', 'where blood gas numbers come from']], ['patient', ['chiedere gli esami giusti a un paziente vero… o quasi', 'order the right tests for a (nearly) real patient']]],
  stages: [
    { t: ['Leggere con metodo', 'Reading with a method'], g: ['Emocromo, sodio, coagulazione: che cosa guardare per primo.', 'Blood count, sodium, clotting: what to look at first.'], les: ['l1'], act: [{ s: ['Prova con un referto di livello base', 'Try a basic-level report'], cmd: 'tab=panels' }], pick: q => q.l === 0, n: 6 },
    { t: ['Prelevare bene', 'Sampling well'], g: ['Provette, ordine e identità del paziente.', 'Tubes, order and patient identity.'], les: ['l6'], pick: q => q.l === 5, n: 6 },
    { t: ['Potassio ed emogas', 'Potassium and blood gas'], g: ['Distinguere un\'urgenza da un prelievo emolizzato, e leggere l\'equilibrio acido-base.', 'Tell an emergency from a haemolysed sample, and read acid-base balance.'], les: ['l2', 'l3'], pick: q => q.l === 1 || q.l === 2, n: 7, cases: ['c1', 'c3'] },
    { t: ['Esami nel tempo', 'Tests over time'], g: ['Troponina, PCR, creatinina: conta l\'andamento.', 'Troponin, CRP, creatinine: the trend is what counts.'], les: ['l4', 'l5'], pick: q => q.l === 3 || q.l === 4, n: 7, cases: ['c2', 'c5'] },
    { t: ['Fegato e urine', 'Liver and urine'], g: ['Epatite o ostruzione? Infezione o contaminazione?', 'Hepatitis or obstruction? Infection or contamination?'], les: ['l7', 'l8'], pick: q => q.l === 6 || q.l === 7, n: 7, cases: ['c4'] }
  ]
};
