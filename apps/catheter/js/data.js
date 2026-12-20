/* Virtual Catheter Trainer – contenuti didattici e parametri.
   Tutti i valori di forza sono "N simulati": vanno calibrati e validati
   con professionisti esperti prima dell'uso didattico clinico. */
window.VCT = window.VCT || {};

VCT.data = {
  scenarios: [
    {
      id: 'M1', sex: 'male', title: 'Uomo, 64 anni – ritenzione urinaria post-operatoria',
      text: 'Signor Marco, 64 anni, operato ieri di ernia inguinale. Globo vescicale, non urina da 9 ore. ' +
            'Prescritto cateterismo a permanenza per circa 3 giorni. Nessuna allergia nota. Nessuna patologia prostatica nota.',
      allergyLatex: false, prostate: false, longTerm: false,
      correct: { type: 'foley2', ch: [14, 16], length: 'male', material: ['latex_sil', 'silicone', 'hydrogel'] }
    },
    {
      id: 'M2', sex: 'male', title: 'Uomo, 79 anni – ipertrofia prostatica benigna',
      text: 'Signor Giuseppe, 79 anni, ipertrofia prostatica nota, ritenzione acuta. In passato un cateterismo ' +
            'con catetere dritto non è riuscito. Il protocollo di reparto prevede il catetere a punta curva per ' +
            'operatore esperto. Permanenza prevista: alcune settimane, in attesa di visita urologica.',
      allergyLatex: false, prostate: true, longTerm: true,
      correct: { type: 'tiemann', ch: [14, 16], length: 'male', material: ['silicone', 'hydrogel'] }
    },
    {
      id: 'F1', sex: 'female', title: 'Donna, 45 anni – monitoraggio della diuresi',
      text: 'Signora Laura, 45 anni, intervento addominale maggiore in programma: serve il monitoraggio orario ' +
            'della diuresi per 48 ore. Nessuna allergia nota.',
      allergyLatex: false, prostate: false, longTerm: false,
      correct: { type: 'foley2', ch: [12, 14], length: ['female', 'male'], material: ['latex_sil', 'silicone', 'hydrogel'] }
    },
    {
      id: 'F2', sex: 'female', title: 'Donna, 83 anni – allergia al lattice, lungo termine',
      text: 'Signora Rosa, 83 anni, ritenzione urinaria cronica con prescrizione di catetere a permanenza a lungo ' +
            'termine. Allergia al lattice documentata in cartella.',
      allergyLatex: true, prostate: false, longTerm: true,
      correct: { type: 'foley2', ch: [12, 14], length: ['female', 'male'], material: ['silicone'] }
    }
  ],

  catheterTypes: [
    { id: 'foley2', label: 'Foley a 2 vie (a permanenza, con palloncino)' },
    { id: 'foley3', label: 'Foley a 3 vie (per lavaggio vescicale continuo)' },
    { id: 'nelaton', label: 'Nelaton (intermittente, senza palloncino)' },
    { id: 'tiemann', label: 'Foley a punta curva tipo Tiemann (coudé)' }
  ],
  catheterMaterials: [
    { id: 'latex_sil', label: 'Lattice siliconato (breve termine, ≤ 7–14 giorni)', latex: true },
    { id: 'hydrogel', label: 'Lattice rivestito di idrogel', latex: true },
    { id: 'silicone', label: 'Silicone 100% (lungo termine, senza lattice)', latex: false },
    { id: 'pvc', label: 'PVC (solo intermittente)', latex: false }
  ],
  catheterLengths: [
    { id: 'female', label: 'Femminile, circa 20–26 cm', cm: 22 },
    { id: 'male', label: 'Standard o maschile, circa 40–45 cm', cm: 41 }
  ],
  chSizes: [8, 10, 12, 14, 16, 18, 20, 22],

  materials: [
    { id: 'gloves_ns', label: 'Guanti monouso non sterili', ok: true, why: 'Servono per l\'igiene intima prima della procedura.' },
    { id: 'hygiene', label: 'Occorrente per igiene intima (acqua, detergente, telino)', ok: true, why: 'L\'igiene intima precede sempre la disinfezione.' },
    { id: 'pad', label: 'Traversa impermeabile monouso', ok: true, why: 'Protegge il letto.' },
    { id: 'kit', label: 'Set sterile per cateterismo (telino fenestrato, garze, pinza, arcella)', ok: true, why: 'Serve a creare il campo sterile.' },
    { id: 'gloves_s', label: 'Guanti sterili', ok: true, why: 'Il cateterismo si esegue con tecnica asettica.' },
    { id: 'catheter', label: 'Catetere sterile adeguato (più un secondo di riserva)', ok: true, why: 'Il catetere di riserva serve in caso di contaminazione.' },
    { id: 'antiseptic', label: 'Antisettico per mucose (es. clorexidina in soluzione acquosa)', ok: true, why: 'Va bene per le mucose, non contiene alcol.' },
    { id: 'lube', label: 'Lubrificante sterile monouso con anestetico (es. lidocaina gel)', ok: true, why: 'Riduce l\'attrito, il trauma e il dolore.' },
    { id: 'syringe_w', label: 'Siringa da 10 ml con acqua sterile', ok: true, why: 'Serve a gonfiare il palloncino con il volume indicato sul catetere.' },
    { id: 'bag', label: 'Sacca di raccolta sterile a circuito chiuso', ok: true, why: 'Il circuito chiuso riduce il rischio di infezioni (CAUTI).' },
    { id: 'fix', label: 'Sistema di fissaggio del catetere', ok: true, why: 'Evita trazioni sul collo vescicale e sull\'uretra.' },
    { id: 'waste', label: 'Contenitore per rifiuti sanitari', ok: true, why: 'Serve per lo smaltimento corretto.' },
    { id: 'alcohol', label: 'Disinfettante cutaneo a base alcolica', ok: false, why: 'L\'alcol irrita le mucose: non va usato sul meato.' },
    { id: 'vaseline', label: 'Vaselina o lubrificante non sterile', ok: false, why: 'Il lubrificante deve essere sterile e monouso.' },
    { id: 'openbag', label: 'Sacca a circuito aperto', ok: false, why: 'Aumenta il rischio di infezione: si usa il circuito chiuso.' },
    { id: 'syringe_air', label: 'Siringa con aria per il palloncino', ok: false, why: 'Il palloncino gonfiato con aria galleggia e si sgonfia: si usa acqua sterile.' },
    { id: 'saline', label: 'Siringa con soluzione fisiologica per il palloncino', ok: false, why: 'Si raccomanda acqua sterile (o il liquido indicato dal produttore): i sali possono ostruire il canale del palloncino.' },
    { id: 'razor', label: 'Rasoio per tricotomia', ok: false, why: 'La tricotomia non è indicata.' },
    { id: 'tourniquet', label: 'Laccio emostatico', ok: false, why: 'Non serve per questa procedura.' }
  ],

  patientPrep: [
    'Verificare la prescrizione e identificare la persona',
    'Informare la persona e ottenere il consenso',
    'Garantire la privacy (paravento, porta chiusa)',
    'Igiene delle mani',
    'Posizionare la persona e la traversa',
    'Eseguire l\'igiene intima con guanti non sterili',
    'Rimuovere i guanti ed eseguire l\'igiene delle mani'
  ],
  positions: {
    female: [
      { id: 'dorsal', label: 'Supina, ginocchia flesse e divaricate', ok: true },
      { id: 'sims', label: 'Laterale di Sims (alternativa se la supina non è possibile)', ok: 'partial' },
      { id: 'prone', label: 'Prona', ok: false },
      { id: 'trend', label: 'Trendelenburg', ok: false }
    ],
    male: [
      { id: 'supine', label: 'Supina, gambe leggermente divaricate', ok: true },
      { id: 'sitting', label: 'Seduta sul bordo del letto', ok: false },
      { id: 'prone', label: 'Prona', ok: false },
      { id: 'trend', label: 'Trendelenburg', ok: false }
    ]
  },
  asepsis: {
    female: [
      'Aprire il set sterile e creare il campo sterile',
      'Depositare nel campo il materiale sterile (catetere, siringa, lubrificante)',
      'Indossare i guanti sterili',
      'Posizionare il telino fenestrato',
      'Divaricare le piccole labbra con la mano non dominante',
      'Disinfettare dall\'alto verso il basso (antero-posteriore), una garza per ogni passaggio',
      'Lubrificare la punta del catetere'
    ],
    male: [
      'Aprire il set sterile e creare il campo sterile',
      'Depositare nel campo il materiale sterile (catetere, siringa, lubrificante)',
      'Indossare i guanti sterili',
      'Posizionare il telino fenestrato',
      'Retrarre il prepuzio con la mano non dominante',
      'Disinfettare il glande dal meato verso l\'esterno con movimento circolare',
      'Instillare il gel lubrificante-anestetico in uretra e attendere l\'effetto'
    ]
  },
  closing: {
    female: [
      'Collegare la sacca a circuito chiuso',
      'Fissare il catetere alla coscia',
      'Posizionare la sacca sotto il livello della vescica, senza toccare terra',
      'Smaltire i rifiuti, togliere i guanti, igiene delle mani',
      'Documentare: data, tipo, calibro, volume del palloncino, diuresi, eventuali difficoltà'
    ],
    male: [
      'Riposizionare il prepuzio sul glande',
      'Collegare la sacca a circuito chiuso',
      'Fissare il catetere all\'addome o alla coscia',
      'Posizionare la sacca sotto il livello della vescica, senza toccare terra',
      'Smaltire i rifiuti, togliere i guanti, igiene delle mani',
      'Documentare: data, tipo, calibro, volume del palloncino, diuresi, eventuali difficoltà'
    ]
  },

  /* Anatomia: lunghezze (cm dal meato) e resistenze di base (N simulati). */
  anatomy: {
    male: {
      urethraCm: 20, bladderCm: 20, bladderDepthCm: 25,
      landmarks: [
        { id: 'meato', cm: 0, label: 'Meato uretrale esterno', info: 'È il punto più stretto dell\'uretra: la prima resistenza che si incontra.' },
        { id: 'navicolare', cm: 1.5, label: 'Fossa navicolare', info: 'Dilatazione dell\'uretra all\'interno del glande.' },
        { id: 'peniena', cm: 7, label: 'Uretra peniena (spongiosa)', info: 'Circa 15 cm. Sollevando il pene a circa 90° rispetto all\'addome si raddrizza la curva penoscrotale.' },
        { id: 'penoscrotale', cm: 12, label: 'Angolo penoscrotale', info: 'Prima curva. Con il pene abbassato forma un angolo acuto che fa resistenza.' },
        { id: 'bulbare', cm: 14.5, label: 'Uretra bulbare', info: 'Curva sotto la sinfisi pubica. Abbassare il pene verso le gambe aiuta a superarla.' },
        { id: 'membranosa', cm: 16.5, label: 'Uretra membranosa e sfintere esterno', info: 'Tratto stretto circondato dallo sfintere volontario. Respirare profondamente lo rilassa. Non forzare mai.' },
        { id: 'prostatica', cm: 18.5, label: 'Uretra prostatica', info: 'Circa 3 cm, attraversa la prostata. Con l\'ipertrofia prostatica qui la resistenza è alta.' },
        { id: 'collo', cm: 20, label: 'Collo vescicale (sfintere interno)', info: 'Ingresso in vescica: l\'urina comincia a defluire.' },
        { id: 'vescica', cm: 22.5, label: 'Vescica', info: 'Prima di gonfiare il palloncino si avanza fino alla biforcazione del catetere.' }
      ]
    },
    female: {
      urethraCm: 4, bladderCm: 4, bladderDepthCm: 9,
      landmarks: [
        { id: 'meato', cm: 0, label: 'Meato uretrale esterno', info: 'Si trova tra il clitoride e l\'orifizio vaginale. Separare le piccole labbra aiuta a vederlo.' },
        { id: 'uretra', cm: 2, label: 'Uretra (3–5 cm)', info: 'Corta e quasi rettilinea, decorre davanti alla vagina, verso l\'alto e indietro.' },
        { id: 'sfintere', cm: 3, label: 'Sfintere uretrale', info: 'Leggera resistenza. Respirare profondamente aiuta a rilassarlo.' },
        { id: 'collo', cm: 4, label: 'Collo vescicale', info: 'Ingresso in vescica: l\'urina comincia a defluire.' },
        { id: 'vescica', cm: 6, label: 'Vescica', info: 'Dopo il deflusso dell\'urina si avanza ancora di 2–3 cm prima di gonfiare il palloncino.' }
      ],
      external: [
        { id: 'clitoride', label: 'Clitoride' },
        { id: 'meato', label: 'Meato uretrale' },
        { id: 'vagina', label: 'Orifizio vaginale' },
        { id: 'grandi', label: 'Grandi labbra' },
        { id: 'piccole', label: 'Piccole labbra' },
        { id: 'ano', label: 'Ano' }
      ]
    }
  },

  physics: {
    stiffness: 2.0,          // N/cm: rigidezza della molla mano-catetere
    warn: 2.2,               // N: zona gialla
    danger: 3.2,             // N: oltre questa forza si registra un trauma
    max: 4.5,                // N: forza massima erogabile (limite di sicurezza)
    breathSeconds: 6
  }
};
