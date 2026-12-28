window.OAG_DATA = {
  app: 'skull', adapter: 'page', open: true, actMin: true, width: 340, side: 'left', min: 30, t: ['Rimonta il cranio', 'Rebuild the skull'],
  goals: [['nominare le ossa del cranio e della faccia', 'name the bones of the skull and face'], ['sapere quali sono pari e quali impari', 'know which are paired and which are single'], ['riconoscere le quattro suture principali', 'recognise the four main sutures']],
  before: ['anatomy'], next: [['joints', ['tutte le articolazioni: tipi e movimenti', 'all the joints: types and movements']], ['cranium', ['aprire il cranio e scoprire fosse, fori e nervi', 'open the skull and find fossae, openings and nerves']], ['skeleton', ['il resto dello scheletro', 'the rest of the skeleton']]],
  stages: [
    { t: ['Prima di giocare', 'Before you play'], g: ['Contare le ossa e capire a che cosa servono.', 'Count the bones and see what they are for.'],
      read: [
        [['Otto per il cervello', 'Eight for the brain'], ['*Impari* (una sola): frontale, occipitale, sfenoide, etmoide. *Pari* (due): parietali e temporali. Insieme fanno la scatola che protegge l\'encefalo.', '*Single*: frontal, occipital, sphenoid, ethmoid. *Paired*: parietals and temporals. Together they form the box protecting the brain.']],
        [['Quattordici per la faccia', 'Fourteen for the face'], ['*Impari*: mandibola e vomere. *Pari*: mascellari, zigomatici, nasali, lacrimali, palatini, cornetti inferiori. Solo la *mandibola* si muove.', '*Single*: mandible and vomer. *Paired*: maxillae, zygomatics, nasals, lacrimals, palatines, inferior conchae. Only the *mandible* moves.']],
        [['Come incastrarle', 'How to fit them'], ['Parti dalla scatola: frontale davanti, parietale sopra, occipitale dietro, temporale intorno all\'orecchio. Poi la faccia.', 'Start with the box: frontal in front, parietal above, occipital behind, temporal around the ear. Then the face.']]
      ],
      q: [
        [['Quale osso contiene l\'orecchio medio e interno?', 'Which bone holds the middle and inner ear?'], [['Il temporale', 'The temporal'], ['Il parietale', 'The parietal'], ['L\'occipitale', 'The occipital']], ['Nella sua parte più dura, la rocca petrosa.', 'In its hardest part, the petrous ridge.']],
        [['Quale osso del cranio si muove?', 'Which skull bone moves?'], [['La mandibola', 'The mandible'], ['Il mascellare', 'The maxilla'], ['Lo zigomatico', 'The zygomatic']], ['Si articola con il temporale, davanti all\'orecchio.', 'It joins the temporal bone, in front of the ear.']],
        [['Il grande foro da cui passa il midollo sta…', 'The large opening for the spinal cord is…'], [['nell\'occipitale', 'in the occipital'], ['nello sfenoide', 'in the sphenoid'], ['nel frontale', 'in the frontal']], ['È il foro magno.', 'It is the foramen magnum.']]
      ] },
    { t: ['Rimonta di lato', 'Rebuild from the side'], g: ['Mettere ogni osso al suo posto nella vista laterale.', 'Put every bone in place in the side view.'], act: [{ s: ['Rimonta il cranio di lato. Se ti blocchi usa «Aiuto»', 'Rebuild the skull from the side. If stuck, use Hint'], cmd: '#vLat' }, { s: ['A cranio completo premi «Suture» e trova coronale, lambdoidea e squamosa', 'When complete press Sutures and find coronal, lambdoid and squamous'] }],
      q: [
        [['Quale sutura unisce il frontale ai due parietali?', 'Which suture joins the frontal to the two parietals?'], [['La coronale', 'The coronal'], ['La sagittale', 'The sagittal'], ['La lambdoidea', 'The lambdoid']], ['La sagittale unisce i due parietali, la lambdoidea li unisce all\'occipitale.', 'The sagittal joins the two parietals, the lambdoid joins them to the occipital.']],
        [['Perché un colpo alla tempia è pericoloso?', 'Why is a blow to the temple dangerous?'], [['L\'osso è sottile e dietro corre un\'arteria', 'The bone is thin and an artery runs behind it'], ['È il punto dove passa il midollo spinale', 'It is where the spinal cord passes'], ['Lì si trovano i centri del respiro', 'The breathing centres are located there']], ['Nello pterion: se si rompe l\'arteria meningea media si forma un ematoma epidurale.', 'At the pterion: if the middle meningeal artery tears an epidural haematoma forms.']]
      ] },
    { t: ['Rimonta di fronte e quiz', 'Rebuild from the front, then quiz'], g: ['Ripetere da un altro lato e verificare tutto.', 'Repeat from another side and check everything.'], act: [{ s: ['Rimonta il cranio di fronte, senza «Nomi»', 'Rebuild the skull from the front, with Names off'], cmd: '#vFro' }, { s: ['Fai il quiz finale: 8 domande sulle ossa', 'Take the final quiz: 8 questions on the bones'] }] }
  ]
};
