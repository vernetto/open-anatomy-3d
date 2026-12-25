/* Spiegazioni del quiz: una riga per ogni domanda di QUIZ, nello stesso ordine: [indice della lezione da rivedere, italiano, inglese]. */
const WHY = [
  [0, "È l'ultimo disco mobile: porta tutto ciò che sta sopra ed è il fulcro quando ci si piega.", "It is the last mobile disc: it carries everything above and is the pivot when you bend."],
  [0, "I muscoli tirano a circa 5 cm dal disco, il carico sta a 50: servono dieci chili di muscolo per ogni chilo.", "The muscles pull about 5 cm from the disc, the load is at 50: ten kilos of muscle for every kilo."],
  [0, "Oltre 3400 N il rischio per il disco cresce; 6400 N è il massimo. Nel laboratorio il numero cambia colore.", "Above 3400 N the risk to the disc rises; 6400 N is the maximum. In the lab the number changes colour."],
  [1, "Il carico conta quanto il suo braccio: allontanarlo dal corpo raddoppia lo sforzo senza aggiungere un chilo.", "The load counts as much as its lever arm: moving it away doubles the effort without adding a kilo."],
  [0, "Il disco si schiaccia davanti e il nucleo scappa dietro, dove l'anello è più sottile.", "The disc is squeezed at the front and the nucleus escapes backwards, where the ring is thinnest."],
  [2, "Così il tronco resta quasi verticale. Finito il lavoro il letto si riabbassa, per la sicurezza del paziente.", "This keeps the trunk almost upright. When you finish, lower the bed again for the patient's safety."],
  [2, "Riduce l'attrito: la forza per operatore scende da circa 25 a circa 5 chili.", "It cuts friction: the force for each carer drops from about 25 to about 5 kilos."],
  [3, "Torsione e carico insieme sono la combinazione peggiore per l'anello del disco.", "Twisting and load together are the worst combination for the disc's ring."],
  [3, "Da terra il carico è pieno e lontano: nemmeno in due si resta sotto i limiti. Prima però si valuta il paziente.", "From the floor the load is full and far away: even two people exceed the limits. Assess the patient first, though."],
  [1, "Il peso si sposta dal piede dietro a quello davanti: lavorano le gambe, non la schiena.", "Weight shifts from the back foot to the front one: the legs do the work, not the back."],
  [3, "La spalla paretica non ha muscoli che la tengano: tirandola si sublussa e diventa dolorosa.", "A paretic shoulder has no muscles holding it: pulling it causes subluxation and pain."],
  [3, "Il datore di lavoro valuta il rischio e fornisce ausili e formazione; chi lavora è tenuto a usarli.", "The employer assesses the risk and provides aids and training; workers are required to use them."],
  [3, "MAPO guarda pazienti non collaboranti, personale, sollevatori, ausili, ambienti e formazione.", "MAPO looks at dependent patients, staffing, hoists, aids, environment and training."],
  [2, "È il creep: i tessuti si allungano lentamente e proteggono meno, anche dopo che ti sei rialzato.", "This is creep: tissues slowly stretch and protect less, even after you stand up."],
  [3, "In rotazione solo metà delle fibre dell'anello lavora: l'altra metà è allentata.", "In rotation only half the fibres of the ring work: the other half are slack."],
  [3, "Un minuto di valutazione sceglie l'ausilio giusto e il numero di operatori.", "One minute of assessment picks the right aid and the number of staff."]
];
QUIZ.forEach((q, i) => { q.l = WHY[i][0]; q.f = [WHY[i][1], WHY[i][2]]; });
