window.OAG_DATA = {
  app: 'birth', adapter: 'kit', min: 60, t: ['Parto', 'Childbirth'],
  goals: [['spiegare perché la testa del feto deve flettersi e ruotare', 'explain why the baby\'s head must flex and rotate'], ['collegare posizione della donna e spazio nel bacino', 'link the woman\'s position to space in the pelvis'], ['sapere che cosa controllare in ogni periodo del travaglio', 'know what to check in each stage of labour'], ['riconoscere le tre emergenze e il primo gesto', 'recognise the three emergencies and the first action']],
  before: ['skeleton'], next: [['shoulder-hip', ['il bacino e l\'anca nella vita di tutti i giorni', 'pelvis and hip in everyday life']], ['cranium', ['il cranio del neonato e le fontanelle', 'the newborn skull and fontanelles']], ['procedures', ['accesso venoso: serve in ogni emergenza', 'venous access: needed in every emergency']]],
  stages: [
    { t: ['Il passaggio e il passeggero', 'The passage and the passenger'], g: ['Conoscere i diametri del bacino e della testa fetale.', 'Know the diameters of the pelvis and fetal head.'], les: ['b1', 'b2'], act: [{ s: ['Prova: guarda il bacino dall\'alto e poi dal basso, e confronta i diametri', 'Try: look at the pelvis from above, then below, and compare the diameters'], cmd: 'tab=passage;view=top' }], pick: q => q.l === 0 || q.l === 1, n: 6 },
    { t: ['I tempi del parto', 'The movements of birth'], g: ['Seguire discesa, flessione, rotazione ed estensione.', 'Follow descent, flexion, rotation and extension.'], les: ['b3', 'b4'], pick: q => q.l === 2 || q.l === 3, n: 6, cases: ['c1'] },
    { t: ['Posizioni e assistenza', 'Positions and care'], g: ['Scegliere la posizione e sapere che cosa controllare e quando.', 'Choose a position and know what to check and when.'], les: ['b5', 'b6'], pick: q => q.l === 4 || q.l === 5, n: 6 },
    { t: ['Le emergenze', 'The emergencies'], g: ['Distocia di spalla, prolasso del cordone, emorragia: il primo gesto.', 'Shoulder dystocia, cord prolapse, haemorrhage: the first action.'], les: ['b7'], pick: q => q.l === 6, n: 6, cases: ['c2', 'c3', 'c4'] }
  ]
};
