window.OAG_DATA = {
  app: 'kidney-explained', adapter: 'kit', fig: 1, min: 75, t: ['Il rene capito davvero', 'Understanding the kidney'],
  goals: [['spiegare con parole tue perché il rene filtra 180 litri per eliminarne uno e mezzo', 'explain in your own words why the kidney filters 180 litres to eliminate one and a half'], ['dire dove va ogni sostanza: dal sangue al tubulo o dal tubulo al sangue', 'say where each substance goes: from blood to tubule or from tubule to blood'], ['distinguere il lavoro di aldosterone e ADH', 'tell the work of aldosterone from that of ADH'], ['leggere diuresi e creatinina, e sapere quando avvisare', 'read urine output and creatinine, and know when to call']],
  before: ['anatomy'], next: [['kidney', ['il simulatore: cambia pressione, ADH e farmaci e guarda che cosa succede', 'the simulator: change pressure, ADH and medicines and see what happens']], ['labs', ['creatinina, potassio e urine nei referti', 'creatinine, potassium and urine in reports']], ['dialysis', ['quando i reni non bastano più', 'when the kidneys are no longer enough']], ['diabetes', ['il glucosio nelle urine e la persona con diabete', 'glucose in the urine and the person with diabetes']]],
  stages: [
    { t: ['L\'idea', 'The idea'], g: ['Butta quasi tutto, poi riprendi.', 'Throw almost all out, then take back.'], les: ['k1', 'k2', 'k3'], pick: q => q.l < 3, n: 6, cases: [] },
    { t: ['Il filtro', 'The filter'], g: ['Grandezza, tre pressioni, due rubinetti.', 'Size, three pressures, two taps.'], les: ['k4', 'k5', 'k6', 'k7'], pick: q => q.l > 2 && q.l < 7, n: 8, cases: ['c1'] },
    { t: ['Il recupero', 'The recovery'], g: ['Una pompa fa muovere tutto.', 'One pump moves everything.'], les: ['k8', 'k9', 'k10'], pick: q => q.l > 6 && q.l < 10, n: 7, cases: ['c3'] },
    { t: ['Le decisioni', 'The decisions'], g: ['Sale per dopo, due manopole, l\'ultima spinta.', 'Salt for later, two dials, the last push.'], les: ['k11', 'k12', 'k13', 'k14'], pick: q => q.l > 9 && q.l < 14, n: 8, cases: [] },
    { t: ['Al letto della persona', 'At the bedside'], g: ['Clearance, emorragia, diuresi e creatinina.', 'Clearance, haemorrhage, urine output and creatinine.'], les: ['k15', 'k16', 'k17', 'k18'], act: [{ s: ['Guarda tutte le 18 figure', 'Look at all 18 pictures'], cmd: 'tab=see;f=1;z=-', id: 'store:ex-see:100' }], pick: q => q.l > 13, n: 8, cases: ['c2'] }
  ]
};
