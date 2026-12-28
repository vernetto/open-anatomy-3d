window.OAG_DATA = {
  app: 'vertebrae', adapter: 'page', open: true, actMin: true, width: 340, side: 'left', min: 30, t: ['Riconosci la vertebra', 'Name that vertebra'],
  goals: [['riconoscere la regione di una vertebra con tre indizi', 'recognise a vertebra\'s region from three clues'], ['trovare atlante, epistrofeo e C7 al primo sguardo', 'spot atlas, axis and C7 at first glance'], ['collegare la forma al movimento e alle fratture', 'link shape to movement and fractures']],
  before: ['skeleton'], next: [['joints', ['tutte le articolazioni: tipi e movimenti', 'all the joints: types and movements']], ['skeleton', ['la colonna intera, con le lezioni', 'the whole spine, with lessons']], ['nerves', ['che cosa esce fra una vertebra e l\'altra', 'what comes out between the vertebrae']], ['handling', ['proteggere L5–S1 al lavoro', 'protecting L5–S1 at work']]],
  stages: [
    { t: ['Tre indizi per regione', 'Three clues per region'], g: ['Imparare che cosa guardare prima di giocare.', 'Learn what to look at before you play.'],
      read: [
        [['Cervicali: cerca i buchi laterali', 'Cervical: look for the side holes'], ['1. Un *foro in ogni processo trasverso*, per l\'arteria vertebrale. 2. Corpo piccolo. 3. Processo spinoso corto, spesso diviso in due.', '1. A *hole in each transverse process*, for the vertebral artery. 2. A small body. 3. A short spinous process, often split in two.']],
        [['Toraciche: cerca le faccette per le coste', 'Thoracic: look for the rib facets'], ['1. *Faccette lisce sui lati del corpo*, dove si appoggiano le coste. 2. Corpo a forma di cuore. 3. Processo spinoso lungo, inclinato in basso.', '1. *Smooth facets on the sides of the body*, where the ribs rest. 2. A heart-shaped body. 3. A long spinous process, sloping down.']],
        [['Lombari: cerca la mole', 'Lumbar: look for size'], ['1. *Corpo grande, a fagiolo*. 2. Processo spinoso largo e quadrato, come un\'ascia. 3. Né fori laterali né faccette per le coste.', '1. *A large, kidney-shaped body*. 2. A broad, square spinous process, like an axe. 3. No side holes and no rib facets.']]
      ],
      act: [{ s: ['Esplora: apri una vertebra per regione e trova i tre indizi', 'Explore: open one vertebra per region and find the three clues'], cmd: '#bExplore' }],
      q: [
        [['Vedi un foro in ciascun processo trasverso. Che vertebra è?', 'You see a hole in each transverse process. What is it?'], [['Cervicale', 'Cervical'], ['Toracica', 'Thoracic'], ['Lombare', 'Lumbar']], ['Solo le cervicali hanno i fori trasversari.', 'Only cervical vertebrae have transverse foramina.']],
        [['Quale indizio basta per dire «toracica»?', 'Which clue is enough to say "thoracic"?'], [['Le faccette per le coste sul corpo', 'Rib facets on the body'], ['Il corpo più grande di tutti', 'The biggest body of all'], ['Il processo spinoso diviso in due', 'A spinous process split in two']], ['Solo qui si appoggiano le coste.', 'Only here do ribs rest.']],
        [['Perché i corpi lombari sono così grandi?', 'Why are lumbar bodies so large?'], [['Portano il peso di tutto ciò che sta sopra', 'They carry the weight of everything above'], ['Proteggono la parte più spessa del midollo', 'They protect the thickest part of the cord'], ['Devono ruotare più delle altre vertebre', 'They must rotate more than other vertebrae']], ['Il midollo a L1–L2 è già finito: sotto ci sono solo radici.', 'The cord has already ended at L1–L2: below there are only roots.']]
      ] },
    { t: ['Le vertebre speciali', 'The special ones'], g: ['Atlante, epistrofeo, C7, sacro.', 'Atlas, axis, C7, sacrum.'],
      read: [
        [['C1, l\'atlante', 'C1, the atlas'], ['È un *anello*: non ha corpo né processo spinoso. Regge il cranio e permette il «sì».', 'It is a *ring*: no body and no spinous process. It holds the skull and allows the "yes" movement.']],
        [['C2, l\'epistrofeo', 'C2, the axis'], ['Ha il *dente*, un perno che sale nell\'atlante e permette il «no». Una frattura del dente mette a rischio il midollo.', 'It has the *dens*, a peg rising into the atlas that allows the "no" movement. A dens fracture puts the cord at risk.']],
        [['C7, la prominente', 'C7, the prominent one'], ['Processo spinoso lungo e non diviso: è la sporgenza che senti alla base del collo. Da lì si *contano* le altre.', 'A long, undivided spinous process: the bump you feel at the base of the neck. You *count* the others from there.']],
        [['Il sacro', 'The sacrum'], ['Cinque vertebre fuse, un triangolo con quattro paia di fori. È il primo punto da controllare per le lesioni da pressione.', 'Five fused vertebrae, a triangle with four pairs of holes. It is the first place to check for pressure injuries.']]
      ],
      q: [
        [['Quale vertebra non ha il corpo?', 'Which vertebra has no body?'], [['L\'atlante', 'The atlas'], ['L\'epistrofeo', 'The axis'], ['La settima cervicale', 'The seventh cervical']], ['Il suo corpo è diventato il dente dell\'epistrofeo.', 'Its body became the dens of the axis.']],
        [['Da quale sporgenza si parte per contare le vertebre sulla schiena?', 'From which bump do you start counting the vertebrae on the back?'], [['C7, alla base del collo', 'C7, at the base of the neck'], ['T7, fra le scapole', 'T7, between the shoulder blades'], ['L2, sopra il bacino', 'L2, above the pelvis']], ['A volte sporge di più T1: C7 si muove quando il collo si estende, T1 no.', 'Sometimes T1 sticks out more: C7 moves when the neck extends, T1 does not.']],
        [['Sospetta frattura cervicale: che cosa fai prima di tutto?', 'Suspected cervical fracture: what do you do first?'], [['Tengo il collo fermo e allineato', 'Keep the neck still and aligned'], ['Faccio ruotare piano la testa', 'Turn the head gently'], ['Metto un cuscino alto sotto la nuca', 'Put a high pillow under the head']], ['Un movimento può spostare un frammento contro il midollo.', 'A movement may push a fragment against the cord.']]
      ] },
    { t: ['Adesso gioca', 'Now play'], g: ['Dieci vertebre, usando i tre indizi.', 'Ten vertebrae, using the three clues.'], act: [{ s: ['Gioca 10 round. Prima di rispondere, di\' ad alta voce i tre indizi', 'Play 10 rounds. Before answering, say the three clues aloud'], cmd: '#bPlay' }] }
  ]
};
