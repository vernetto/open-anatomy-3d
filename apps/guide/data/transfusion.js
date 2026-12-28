window.OAG_DATA = {
  app: 'transfusion', adapter: 'kit', min: 60, t: ['Trasfusione sicura', 'Safe transfusion'],
  goals: [['prevedere se due gruppi sono compatibili', 'predict whether two groups are compatible'], ['trovare un errore di identità prima di iniziare', 'find an identity error before starting'], ['riconoscere una reazione e fermarla subito', 'recognise a reaction and stop it at once']],
  before: ['cannula'], next: [['anticoagulants', ['quando a far sanguinare è un farmaco', 'when a drug causes the bleeding']], ['labs', ['emocromo e coagulazione', 'blood count and clotting']], ['vitals', ['i parametri che svelano la reazione', 'the observations that reveal a reaction']]],
  stages: [
    { t: ['Compatibilità', 'Compatibility'], g: ['Antigeni sui globuli, anticorpi nel plasma.', 'Antigens on cells, antibodies in plasma.'], les: ['t1'], act: [{ s: ['Scegli l\'unità giusta in 10 situazioni: almeno 80 %', 'Choose the right unit in 10 situations: at least 80%'], cmd: 'tab=group;gs=drill', id: 'store:ex-group:80' }], pick: q => q.l === 0, n: 7 },
    { t: ['Al letto', 'At the bedside'], g: ['Due persone, tre documenti, una domanda aperta.', 'Two people, three documents, one open question.'], les: ['t2'], act: [{ s: ['Controlla 10 sacche: almeno 80 %', 'Check 10 bags: at least 80%'], cmd: 'tab=bed;bs=chk;demo=', id: 'store:ex-bed:80' }, { s: ['Metti in ordine gli 11 passi', 'Put the 11 steps in order'], cmd: 'tab=bed;bs=order', id: 'store:ex-steps:70' }], pick: q => q.l === 1, n: 8, cases: ['c1', 'c2'] },
    { t: ['Reazioni', 'Reactions'], g: ['Prima fermare, poi capire.', 'First stop, then understand.'], les: ['t3'], act: [{ s: ['Riconosci 7 reazioni dai parametri', 'Recognise 7 reactions from the observations'], cmd: 'tab=react;rs=drill', id: 'store:ex-react:70' }, { s: ['Ordina le 7 cose da fare', 'Order the 7 things to do'], cmd: 'tab=react;rs=first', id: 'store:ex-first:70' }], pick: q => q.l === 2, n: 7, cases: ['c3', 'c4'] }
  ]
};
