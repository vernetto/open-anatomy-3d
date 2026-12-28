/* Come si attacca e come si muove ogni pezzo di muscolo.
   PIECES: 'numero nel Corpo umano 3D' : [modo, ossa d'origine, ossa d'inserzione, catena]
   modo  line = muscolo a fuso: segue una linea che passa per la catena; il ventre si accorcia, i tendini no
         fan  = muscolo largo: ogni fibra va dalla sua origine alla sua inserzione
         skin = tendini lunghi o strati sulla colonna: ogni punto segue l'osso più vicino fra quelli della catena
   catena line: nodi da un capo all'altro; «hum:.2-.6» = legato all'omero fra il 20 e il 60 % della lunghezza.
   Quinto dato: spostamento (m) del capo d'inserzione, dove il modello si ferma prima della base della falange.
   Ossa: sigle di apps/joints/bones.js. «*» alla fine del numero = serve anche il lato sinistro (collo e tronco). */
const CV = 'C1 C2 C3 C4 C5 C6 C7', TV = 'T1 T2 T3 T4 T5 T6 T7 T8 T9 T10 T11 T12', LV = 'L1 L2 L3 L4 L5', RB = 'r1 r2 r3 r4 r5 r6 r7 r8 r9 r10 r11 r12', R = (a, b, p = 'r') => Array.from({ length: b - a + 1 }, (_, i) => p + (a + i)).join(' ');
const SK = 'occ tem par sph', FL = 'm2 m3 m4 m5 p2 p3 p4 p5 i2 i3 i4 i5 d2 d3 d4 d5', CA = 'sch lun tqt psf tzm tzd cap ham', TA = 'nav cub cu1 cu2 cu3';
export const PIECES = {
  /* collo */
  '360*': ['line', 'mnb cla', SK, 'st skull'], '408*': ['skin', 'C3 C4 C5 C6', 'r1'], '406*': ['skin', CV, 'r1'], '407*': ['skin', 'C4 C5 C6 C7', 'r2'],
  '409*': ['skin', 'C3 C4 C5 C6', 'occ'], '410*': ['skin', 'C5 C6 C7 T1 T2 T3', 'C1 C2 C3 C4'], '411*': ['skin', 'C1', 'occ'], '412*': ['skin', 'C1', 'occ'],
  '447*': ['skin', 'C7 T1 T2 T3 T4', SK, 'C4 C5 C6'], '448*': ['skin', 'T3 T4 T5 T6', 'C1 C2 C3', 'T1 T2 C7 C6 C5 C4'], '457*': ['skin', R(6, 12, 'T'), 'C6 C7 T1 T2 T3 T4'], '458*': ['skin', R(1, 6, 'T'), 'C2 C3 C4 C5', 'C6 C7'],
  '423*': ['skin', 'C2', 'occ'], '424*': ['skin', 'C1', 'occ'], '422*': ['skin', 'C1', 'occ'], '421*': ['skin', 'C2', 'C1'],
  /* dorso */
  '429*': ['skin', 'sac hip', R(5, 12), LV + ' ' + R(6, 12, 'T')], '430*': ['skin', R(7, 12), R(1, 6)], '431*': ['skin', R(3, 6), 'C4 C5 C6 C7', 'T1 T2 T3'], '435*': ['skin', 'sac hip L1 L2 L3 L4 L5', R(2, 12) + ' ' + R(1, 11, 'T'), 'T12'], '437*': ['skin', 'C4 C5 C6 C7 T1 T2 T3 T4', 'tem occ', 'C2 C3'], '438*': ['skin', 'T1 T2 T3 T4 T5', 'C2 C3 C4 C5 C6', 'C7'],
  '443*': ['skin', 'T10 T11 T12 L1 L2 L3', R(1, 9, 'T')], '442*': ['skin', 'C5 C6 C7 T1 T2', 'C2 C3 C4'], '441*': ['skin', 'C5 C6 C7 T1 T2 T3', 'occ', 'C2 C3 C4'], '453*': ['skin', 'sac hip L3 L4 L5', 'T11 T12 L1 L2'], '452*': ['skin', R(6, 12, 'T') + ' L1', R(1, 9, 'T') + ' @high'], '451*': ['skin', 'C5 C6 C7 T1', 'C2 C3 C4'], '528*': ['skin', 'hip', 'r12 L1 L2 L3 L4'],
  '516*': ['belly', 'hip', 'k5 k6 k7 xip'], '520*': ['belly', R(5, 12), 'hip'], '522*': ['belly', 'hip sac', R(9, 12) + ' k7'], '524*': ['belly', 'hip', R(7, 12)],
  /* scapola */
  /* 469 è la parte alta (discendente), 470 la bassa (ascendente): in Z-Anatomy i nomi sono scambiati, corretti in corpo.json il 28/12/2026 */ '469*': ['fan', '@mid occ C1 C2 C3 C4 C5 C6 C7', 'cla sca'], '471': ['fan', '@mid C7 T1 T2 T3 T4', 'sca'], '470': ['fan', '@mid ' + R(3, 12, 'T'), 'sca'], '479': ['fan', 'C1 C2 C3 C4', 'sca'], '480': ['fan', 'T1 T2 T3 T4 T5', 'sca'], '481': ['fan', 'C6 C7 T1', 'sca'], '504': ['fan', '@far ' + R(1, 10), 'sca'], '501': ['fan', 'r3 r4 r5 r2', 'sca'], '506': ['fan', 'r1 k1', 'cla'],
  /* spalla */
  '539': ['fan', 'sca', 'hum'], '540': ['fan', 'cla', 'hum'], '541': ['fan', 'sca', 'hum'], '545': ['fan', 'sca', 'hum'], '546': ['fan', 'sca', 'hum'], '547': ['fan', 'sca', 'hum'], '548': ['fan', 'sca', 'hum'], '553': ['fan', 'sca', 'hum'], '482': ['fan', R(6, 12, 'T') + ' ' + LV + ' sac hip r9 r10 r11 r12', 'hum'], '491': ['fan', 'cla', 'hum'], '492': ['fan', 'mnb stb k1 k2 k3 k4 k5 k6', 'hum'], '493': ['fan', 'k5 k6 k7 xip', 'hum'], '560': ['line', 'sca', 'hum', 'sca hum'],
  /* gomito e avambraccio */
  '555': ['line', 'sca', 'rad', 'sca hum:.1-.6 rad'], '556': ['line', 'sca', 'rad @low', 'sca hum:.42-.6 rad'], '559': ['line', 'hum', 'uln', 'hum:0-.66 uln'], '565': ['line', 'sca', 'uln', 'sca hum:.4-.8 uln'], '564': ['line', 'hum', 'uln', 'hum:0-.78 uln'], '563': ['line', 'hum', 'uln', 'hum:0-.78 uln'], '600': ['fan', 'hum', 'uln'],
  '597': ['line', 'hum', 'rad', 'hum:0-.12 rad:.55-1'], '569': ['fan', 'hum', 'rad'], '570': ['fan', 'uln', 'rad'], '586': ['fan', 'uln', 'rad'], '607': ['fan', 'hum uln', 'rad'],
  /* polso */
  '579': ['skin', 'hum', 'm2', 'rad sch tzm'], '573': ['skin', 'hum', 'psf ham m5', 'uln'], '574': ['skin', 'uln', 'psf ham m5 @low'], '580': ['skin', 'hum', 'm3 m2 m4', 'rad uln cap'], '598': ['skin', 'hum', 'm2', 'rad sch tzd'], '599': ['skin', 'hum', 'm3', 'rad cap'], '594': ['skin', 'hum', 'm5', 'uln tqt ham'], '593': ['skin', 'uln', 'm5', 'tqt ham'],
  /* dita */
  '577': ['skin', 'hum uln', 'i2 i3 i4 i5', 'rad cap lun ham m2 m3 m4 m5 p2 p3 p4 p5'], '583': ['skin', 'rad', 'uln @low'], '584': ['skin', 'uln', 'd2 d3 d4 d5', 'rad cap lun ham m2 m3 m4 m5 p2 p3 p4 p5 i2 i3 i4 i5'], '591': ['skin', 'hum', 'd2 d3 d4 d5 i2 i3 i4 i5', 'rad uln cap lun m2 m3 m4 m5 p2 p3 p4 p5'], '601': ['skin', 'hum', 'p5 i5 d5', 'uln tqt ham m5', [0, 0, -.003]], '610': ['skin', 'uln', 'p2 i2 d2', 'rad cap m2', [0, 0, -.005]],
  '630': ['skin', 'm2 m3 m4 m5', 'p2 p3 p4 p5'], '631': ['skin', 'm1 m2 m3 m4 m5', 'p2 p3 p4'], '632': ['skin', 'm2 m4 m5', 'p2 p4 p5'], '627': ['fan', 'psf', 'p5'], '628': ['fan', 'ham', 'p5'], '629': ['fan', 'ham', 'm5'],
  '585': ['skin', 'rad', 'd1', 'tzm m1 p1 sch'], '612': ['skin', 'uln', 'd1', 'rad sch tzm m1 p1'], '611': ['skin', 'rad', 'p1', 'uln sch tzm m1'], '609': ['skin', 'uln rad', 'm1', 'tzm sch'], '617': ['fan', 'tzm', 'p1'], '618': ['fan', 'tzd cap', 'p1'], '625': ['fan', 'sch tzm', 'p1'], '626': ['fan', 'tzm', 'm1'], '621': ['fan', 'cap tzd m2 m3', 'p1'], '622': ['fan', 'm3', 'p1'],
  /* anca */
  '641': ['line', 'hip', 'fem', 'root:0-.62 fem'], '642': ['line', 'T12 L1 L2 L3 L4 L5', 'fem', 'L1 L3:.25 root:.55-.72 fem'], '646': ['fan', 'hip sac coc', 'fem'], '645': ['fan', 'hip', 'fem'], '647': ['fan', 'hip', 'fem'], '651': ['fan', 'sac', 'fem'], '654': ['skin', 'hip', 'fem'], '655': ['fan', 'hip', 'fem'], '653': ['fan', 'hip', 'fem'], '677': ['fan', 'hip', 'fem'], '652': ['fan', 'hip', 'fem'], '673': ['fan', 'hip', 'fem'], '672': ['fan', 'hip', 'fem'], '674': ['fan', 'hip', 'fem'], '671': ['fan', 'hip', 'fem'], '675': ['fan', 'hip', 'fem'],
  '676': ['line', 'hip', 'tib', 'root fem:.62-.82 tib'], '669': ['line', 'hip', 'tib', 'root fem:.4-.82 tib'],
  /* ginocchio */
  '661': ['line', 'hip', 'tib', 'root fem:.4-.8 pat:.9 tib'], '662': ['line', 'fem', 'pat @low', 'fem:0-.8 pat:.92 tib'], '663': ['line', 'fem', 'pat @low', 'fem:0-.8 pat:.92 tib'], '664': ['line', 'fem', 'pat', 'fem:0-.86 pat'], '685': ['line', 'hip', 'fib', 'root fem:.5-.72 tib'], '686': ['line', 'fem', 'fib', 'fem:0-.6 tib'], '690': ['line', 'hip', 'tib', 'root fem:.5-.72 tib'], '689': ['line', 'hip', 'tib', 'root fem:.5-.74 tib'], '718': ['fan', 'fem', 'tib'],
  /* gamba */
  '697': ['skin', 'tib', 'cu1 t1', 'tal nav'], '707': ['line', 'fem', 'cal @low', 'fem tib:.22-.55 ach'], '708': ['line', 'fem', 'cal @low', 'fem tib:.22-.55 ach'], '709': ['line', '@high', 'cal', 'ach:0-.7 cal'], '713': ['line', 'tib fib', 'cal @low', 'tib:0-.45 ach'], '715': ['line', 'fem', 'cal', 'fem tib:.15-.6 cal'], '719': ['skin', 'tib fib', 'nav cu1 cu2 cu3 t2 t3 t4', 'tal cal'], '703': ['skin', 'fib', 't1 cu1', 'cal cub'], '704': ['skin', 'fib', 't5', 'cal'], '698': ['skin', 'fib', 't5 t4', 'tal cub'],
  '693': ['skin', 'tib fib', 't2 t3 t4 t5 @low', 'tal nav cu3 cub'], '694': ['skin', 'tib fib', 'l2 l3 l4 l5 j2 j3 j4 j5', 'tal nav cu3 cub t2 t3 t4 t5 f2 f3 f4 f5'], '699': ['skin', 'fib tib', 'l1', 'tal nav cu1 t1 f1'], '717': ['skin', 'tib', 'l2 l3 l4 l5', 'tal cal nav cu1 cu3 cub t2 t3 t4 t5 f2 f3 f4 f5 j2 j3 j4 j5'], '720': ['skin', 'fib', 'l1', 'tib tal cal nav cu1 t1 f1'],
  /* piede */
  '736': ['skin', 'cal', 'f2 f3 f4 j2 j3 j4', 'cub cu3 t2 t3 t4'], '737': ['skin', 'cal', 'f1', 'nav cu3 cu2 cu1 t1 t2'], '739': ['skin', 'cal', 'j2 j3 j4 j5', 'cub nav cu3 t2 t3 t4 t5 f2 f3 f4 f5'], '744': ['skin', 'cal', 'nav cub cu3'], '725': ['fan', 'cub cu3 cu1', 'f1'], '726': ['fan', 'cub cu3 cu1', 'f1'], '735': ['fan', 'cal', 'f1'], '729': ['fan', 't2 t3 t4 cub cu3', 'f1', '', [0, 0, .011]], '730': ['fan', 't3 t4 t5', 'f1', '', [0, 0, .011]], '733': ['fan', 'cal', 'f5', '', [-.003, 0, .009]], '740': ['fan', 't5 cub', 'f5'], '741': ['skin', 't2 t3 t4 t5 cub cu3', 'f2 f3 f4 f5'], '738': ['skin', 't1 t2 t3 t4 t5', 'f2 f3 f4'], '743': ['skin', 't3 t4 t5', 'f3 f4 f5'],
};
