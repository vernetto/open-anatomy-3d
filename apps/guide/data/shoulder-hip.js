window.OAG_DATA = {
  app: 'shoulder-hip', adapter: 'shoulder', hello: true, side: 'left', min: 110, t: ['Spalla e anca 3D', 'Shoulder and hip 3D'],
  goals: [['spiegare perché la spalla si lussa e l\'anca si frattura', 'explain why shoulders dislocate and hips break'], ['riconoscere a colpo d\'occhio una frattura di femore', 'recognise a hip fracture at a glance'], ['collegare ogni protesi alle sue precauzioni', 'match each replacement to its precautions'], ['assistere una persona anziana dopo la frattura', 'care for an older person after the fracture']],
  before: ['skeleton'], next: [['joints', ['tutte le articolazioni: tipi e movimenti', 'all the joints: types and movements']], ['flatfoot', ['i glutei al lavoro: controllo della gamba dal piede in su', 'glutes at work: leg control from the foot up']], ['handling', ['trasferire senza tirare la spalla', 'transferring without pulling the shoulder']], ['knee', ['l\'articolazione accanto', 'the next joint down']], ['pressure', ['chi sta a letto dopo una frattura', 'people in bed after a fracture']]],
  stages: [
    { t: ['Spalla: come è fatta e come si muove', 'Shoulder: how it is built and moves'], g: ['Conoscere cuffia, scapola e il loro ritmo.', 'Know the cuff, the scapula and their rhythm.'], les: ['s1', 's2', 's3'], pick: q => q.l <= 2, n: 3 },
    { t: ['Spalla: quando si fa male', 'Shoulder: when it is injured'], g: ['Lussazione, cuffia e fratture: segni e controlli.', 'Dislocation, cuff and fractures: signs and checks.'], les: ['s4', 's5', 's6'], pick: q => q.l >= 3 && q.l <= 5, n: 7, cases: ['c2'] },
    { t: ['Spalla: la protesi', 'Shoulder: the replacement'], g: ['Capire l\'inversa e le sue precauzioni.', 'Understand the reverse type and its precautions.'], les: ['s7'], pick: q => q.l === 6, n: 3 },
    { t: ['Anca: ossa e sangue', 'Hip: bones and blood supply'], g: ['Vedere perché una frattura del collo può far morire la testa.', 'See why a neck fracture can kill the femoral head.'], les: ['h1', 'h2'], pick: q => q.l === 7 || q.l === 8, n: 5 },
    { t: ['Anca: la frattura', 'Hip: the fracture'], g: ['Riconoscerla, classificarla e capire la scelta del chirurgo.', 'Recognise it, classify it and understand the surgeon\'s choice.'], les: ['h3', 'h4', 'h5', 'h9'], pick: q => [9, 10, 11, 15].includes(q.l), n: 7 },
    { t: ['Anca: protesi e assistenza', 'Hip: replacement and care'], g: ['Precauzioni, delirium, trombosi e ritorno a casa.', 'Precautions, delirium, thrombosis and going home.'], les: ['h6', 'h7', 'h8'], pick: q => q.l >= 12 && q.l <= 14, n: 7, cases: ['c1', 'c3'] }
  ]
};
