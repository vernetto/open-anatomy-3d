/* Virtual Catheter Trainer – English version of the teaching content in data.js.
   Same structure as VCT.data: arrays are merged by position, objects by key.
   Only the texts are here; ids, correct answers and physics come from data.js. */
window.VCT = window.VCT || {};

VCT.dataEn = {
  scenarios: [
    { title: 'Man, 64 – post-operative urinary retention',
      text: 'Mr Marco, 64, had an inguinal hernia repair yesterday. Distended bladder, no urine for 9 hours. ' +
            'An indwelling catheter is prescribed for about 3 days. No known allergies. No known prostate disease.' },
    { title: 'Man, 79 – benign prostatic hyperplasia',
      text: 'Mr Giuseppe, 79, known prostatic hyperplasia, acute retention. A previous attempt with a straight catheter ' +
            'failed. The ward protocol allows a curved-tip catheter, inserted by an experienced nurse. Expected ' +
            'duration: a few weeks, until the urology appointment.' },
    { title: 'Woman, 45 – urine output monitoring',
      text: 'Mrs Laura, 45, is scheduled for major abdominal surgery: hourly urine output must be monitored ' +
            'for 48 hours. No known allergies.' },
    { title: 'Woman, 83 – latex allergy, long term',
      text: 'Mrs Rosa, 83, chronic urinary retention, long-term indwelling catheter prescribed. Latex allergy ' +
            'documented in the chart.' }
  ],
  catheterTypes: [
    { label: 'Two-way Foley (indwelling, with balloon)' },
    { label: 'Three-way Foley (for continuous bladder irrigation)' },
    { label: 'Nelaton (intermittent, no balloon)' },
    { label: 'Curved-tip Foley, Tiemann (coudé)' }
  ],
  catheterMaterials: [
    { label: 'Siliconised latex (short term, ≤ 7–14 days)' },
    { label: 'Hydrogel-coated latex' },
    { label: '100% silicone (long term, latex-free)' },
    { label: 'PVC (intermittent only)' }
  ],
  catheterLengths: [
    { label: 'Female, about 20–26 cm' },
    { label: 'Standard or male, about 40–45 cm' }
  ],
  materials: [
    { label: 'Non-sterile disposable gloves', why: 'Needed for perineal hygiene before the procedure.' },
    { label: 'Perineal hygiene kit (water, cleanser, towel)', why: 'Perineal hygiene always comes before antisepsis.' },
    { label: 'Disposable waterproof pad', why: 'Protects the bed.' },
    { label: 'Sterile catheterisation pack (fenestrated drape, gauze, forceps, tray)', why: 'Used to set up the sterile field.' },
    { label: 'Sterile gloves', why: 'Catheterisation is an aseptic procedure.' },
    { label: 'Suitable sterile catheter (plus a spare)', why: 'The spare is needed if the first one is contaminated.' },
    { label: 'Mucosal antiseptic (e.g. aqueous chlorhexidine)', why: 'Suitable for mucous membranes, alcohol-free.' },
    { label: 'Sterile single-use lubricant with anaesthetic (e.g. lidocaine gel)', why: 'Reduces friction, trauma and pain.' },
    { label: '10 ml syringe with sterile water', why: 'Inflates the balloon with the volume printed on the catheter.' },
    { label: 'Sterile closed drainage bag', why: 'A closed system lowers the risk of infection (CAUTI).' },
    { label: 'Catheter securement device', why: 'Prevents traction on the bladder neck and urethra.' },
    { label: 'Clinical waste bin', why: 'For correct disposal.' },
    { label: 'Alcohol-based skin antiseptic', why: 'Alcohol irritates mucous membranes: never use it on the meatus.' },
    { label: 'Petroleum jelly or non-sterile lubricant', why: 'The lubricant must be sterile and single-use.' },
    { label: 'Open drainage bag', why: 'Raises the infection risk: use a closed system.' },
    { label: 'Syringe with air for the balloon', why: 'An air-filled balloon floats and deflates: use sterile water.' },
    { label: 'Syringe with saline for the balloon', why: 'Sterile water (or the fluid stated by the manufacturer) is recommended: salt can block the balloon channel.' },
    { label: 'Razor for shaving', why: 'Shaving is not indicated.' },
    { label: 'Tourniquet', why: 'Not needed for this procedure.' }
  ],
  patientPrep: [
    'Check the prescription and identify the patient',
    'Explain the procedure and obtain consent',
    'Ensure privacy (screen, closed door)',
    'Hand hygiene',
    'Position the patient and the pad',
    'Perform perineal hygiene with non-sterile gloves',
    'Remove gloves and perform hand hygiene'
  ],
  positions: {
    female: [
      { label: 'Supine, knees bent and apart' },
      { label: 'Sims lateral position (alternative if supine is not possible)' },
      { label: 'Prone' },
      { label: 'Trendelenburg' }
    ],
    male: [
      { label: 'Supine, legs slightly apart' },
      { label: 'Sitting on the edge of the bed' },
      { label: 'Prone' },
      { label: 'Trendelenburg' }
    ]
  },
  asepsis: {
    female: [
      'Open the sterile pack and set up the sterile field',
      'Place the sterile items in the field (catheter, syringe, lubricant)',
      'Put on sterile gloves',
      'Place the fenestrated drape',
      'Separate the labia minora with the non-dominant hand',
      'Clean from front to back, one gauze per stroke',
      'Lubricate the catheter tip'
    ],
    male: [
      'Open the sterile pack and set up the sterile field',
      'Place the sterile items in the field (catheter, syringe, lubricant)',
      'Put on sterile gloves',
      'Place the fenestrated drape',
      'Retract the foreskin with the non-dominant hand',
      'Clean the glans from the meatus outwards in a circular motion',
      'Instil the anaesthetic lubricant gel into the urethra and wait for it to work'
    ]
  },
  closing: {
    female: [
      'Connect the closed drainage bag',
      'Secure the catheter to the thigh',
      'Hang the bag below bladder level, off the floor',
      'Dispose of waste, remove gloves, hand hygiene',
      'Document: date, type, size, balloon volume, urine output, any difficulties'
    ],
    male: [
      'Replace the foreskin over the glans',
      'Connect the closed drainage bag',
      'Secure the catheter to the abdomen or thigh',
      'Hang the bag below bladder level, off the floor',
      'Dispose of waste, remove gloves, hand hygiene',
      'Document: date, type, size, balloon volume, urine output, any difficulties'
    ]
  },
  anatomy: {
    male: {
      landmarks: [
        { label: 'External urethral meatus', info: 'The narrowest point of the urethra: the first resistance you meet.' },
        { label: 'Navicular fossa', info: 'A widening of the urethra inside the glans.' },
        { label: 'Penile (spongy) urethra', info: 'About 15 cm. Holding the penis at about 90° to the abdomen straightens the penoscrotal curve.' },
        { label: 'Penoscrotal angle', info: 'The first curve. With the penis lowered it forms a sharp angle that resists the catheter.' },
        { label: 'Bulbar urethra', info: 'Curve under the pubic symphysis. Lowering the penis towards the legs helps to pass it.' },
        { label: 'Membranous urethra and external sphincter', info: 'Narrow segment surrounded by the voluntary sphincter. A deep breath relaxes it. Never force.' },
        { label: 'Prostatic urethra', info: 'About 3 cm, through the prostate. With prostatic hyperplasia the resistance here is high.' },
        { label: 'Bladder neck (internal sphincter)', info: 'Entry into the bladder: urine starts to flow.' },
        { label: 'Bladder', info: 'Before inflating the balloon, advance up to the catheter bifurcation.' }
      ]
    },
    female: {
      landmarks: [
        { label: 'External urethral meatus', info: 'Between the clitoris and the vaginal opening. Separating the labia minora helps to see it.' },
        { label: 'Urethra (3–5 cm)', info: 'Short and almost straight, it runs in front of the vagina, upwards and backwards.' },
        { label: 'Urethral sphincter', info: 'Slight resistance. A deep breath helps it relax.' },
        { label: 'Bladder neck', info: 'Entry into the bladder: urine starts to flow.' },
        { label: 'Bladder', info: 'Once urine flows, advance another 2–3 cm before inflating the balloon.' }
      ],
      external: [
        { label: 'Clitoris' }, { label: 'Urethral meatus' }, { label: 'Vaginal opening' },
        { label: 'Labia majora' }, { label: 'Labia minora' }, { label: 'Anus' }
      ]
    }
  }
};
