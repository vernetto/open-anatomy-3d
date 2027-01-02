window.OAG_DATA = {
  app: 'bls', adapter: 'kit', min: 50, t: ['BLSD: rianimazione e defibrillatore', 'BLS and AED'],
  goals: [['riconoscere un arresto in pochi secondi', 'recognise an arrest within seconds'], ['tenere il ritmo delle compressioni senza pause', 'keep the compression rhythm without pauses'], ['usare un DAE in sicurezza', 'use an AED safely']],
  before: ['vitals'], next: [['pulses', ['quanto è difficile sentire un polso', 'how hard it is to feel a pulse']], ['heart', ['i ritmi che il DAE riconosce', 'the rhythms an AED recognises']], ['vitals', ['accorgersi prima che il cuore si fermi', 'noticing before the heart stops']]],
  stages: [
    { t: ['Riconoscere', 'Recognise'], g: ['Non risponde, non respira bene: comprimi.', 'Unresponsive, not breathing well: compress.'], les: ['b1'], act: [{ s: ['Valuta 10 persone: almeno 80 %', 'Assess 10 people: at least 80%'], cmd: 'tab=act;rs=rec', id: 'store:ex-recog:80' }, { s: ['Metti in ordine gli 11 passi', 'Put the 11 steps in order'], cmd: 'tab=act;rs=order', id: 'store:ex-chain:70' }], pick: q => q.l === 0, n: 7, cases: ['c1'] },
    { t: ['Comprimere', 'Compress'], g: ['100–120, fino in fondo e fino in cima.', '100–120, all the way down and all the way up.'], les: ['b2'], act: [{ s: ['60 compressioni a ritmo: almeno 80 %', '60 compressions in rhythm: at least 80%'], cmd: 'tab=comp;cs=play', id: 'store:ex-cpr:80' }], pick: q => q.l === 1, n: 7, cases: ['c2'] },
    { t: ['Il DAE', 'The AED'], g: ['Elettrodi giusti, nessuno tocca, si riparte.', 'Right pads, nobody touching, start again.'], les: ['b3'], act: [{ s: ['Usa il DAE dall\'inizio alla fine', 'Use the AED from start to finish'], cmd: 'tab=aed;as=pads;aed=-1', id: 'store:ex-aed:70' }, { s: ['Affronta 8 imprevisti', 'Handle 8 surprises'], cmd: 'tab=aed;as=drill', id: 'store:ex-aedx:75' }], pick: q => q.l === 2, n: 7, cases: ['c3', 'c4'] }
  ]
};
