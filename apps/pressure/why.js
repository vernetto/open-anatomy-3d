/* Spiegazioni del quiz: una riga per ogni domanda di QUIZ, nello stesso ordine: [indice della lezione da rivedere, italiano, inglese]. */
const WHY = [
  [1, "Da supini e semiseduti il sacro porta gran parte del peso, con poco tessuto sopra l'osso. Secondi i talloni.", "Lying on the back or semi-seated, the sacrum carries much of the weight with little tissue over the bone. Heels come second."],
  [1, "A 90° tutto il fianco poggia su un osso sporgente. A 30° il peso va sul gluteo.", "At 90° the whole side rests on a protruding bone. At 30° the weight goes onto the buttock."],
  [1, "Due ossa piccole reggono quasi tutto il tronco: chi è in poltrona va scaricato spesso.", "Two small bones hold almost the whole trunk: people in a chair need frequent relief."],
  [4, "Se sbianca, il sangue scorre ancora: scaricata la zona, torna normale. Se non sbianca è stadio 1.", "If it blanches, blood is still flowing: once relieved, the area recovers. If it does not blanch it is stage 1."],
  [4, "La vescica sierosa vuol dire danno del derma, a spessore parziale: stadio 2.", "A serum-filled blister means damage to the dermis, partial thickness: stage 2."],
  [4, "Il sangue viene dal profondo: la lesione può peggiorare in poche ore anche se la pelle sembra quasi integra.", "The blood comes from deep down: the injury can worsen within hours even if the skin looks almost intact."],
  [4, "Grasso visibile: stadio 3. Osso, tendine o muscolo visibili: stadio 4.", "Fat visible: stage 3. Bone, tendon or muscle visible: stage 4."],
  [4, "Se non si vede il fondo non si può dire quanto è profonda: sotto c'è uno stadio 3 o 4.", "If you cannot see the base you cannot tell how deep it is: underneath is a stage 3 or 4."],
  [6, "È una medicazione naturale. Si riconsidera se diventa molle, arrossata, fluttuante o secerne.", "It is a natural dressing. Reconsider if it becomes soft, red, fluctuant or starts to drain."],
  [3, "Sei voci: cinque vanno da 1 a 4, frizione e taglio da 1 a 3. Più è bassa, più il rischio è alto.", "Six items: five score 1 to 4, friction and shear 1 to 3. The lower the score, the higher the risk."],
  [3, "10–12 alto, 9 o meno molto alto, 13–14 moderato, 15–18 lieve.", "10–12 high, 9 or less very high, 13–14 moderate, 15–18 mild."],
  [5, "Più in alto, il corpo scivola giù mentre la pelle resta ferma: è il taglio. Eccezioni: pasti e indicazioni cliniche.", "Higher up, the body slides down while the skin stays put: that is shear. Exceptions: meals and clinical needs."],
  [5, "Il tallone deve restare sospeso, con il ginocchio appena flesso. La ciambella sposta la pressione tutto intorno.", "The heel must float, with the knee slightly bent. A ring only moves the pressure around it."],
  [5, "I vasi sono già sofferenti: il massaggio li rompe.", "The vessels are already struggling: massage breaks them."],
  [2, "Le ossa scivolano, la pelle resta attaccata al lenzuolo e i vasi in mezzo si stirano e si chiudono.", "Bones slide, skin sticks to the sheet, and the vessels in between stretch and close."],
  [6, "Assorbono molto e riempiono la cavità. Una pellicola terrebbe il liquido sulla ferita.", "They absorb a lot and fill the cavity. A film would hold fluid on the wound."],
  [6, "L'idrogel cede acqua e ammorbidisce lo slough. L'alginato su una ferita secca la asciugherebbe ancora.", "Hydrogel gives water and softens slough. Alginate on a dry wound would dry it further."],
  [4, "Il tessuto perso non si riforma uguale: resta cicatrice. Lo stadio non si conta all'indietro.", "Lost tissue does not re-form as it was: a scar remains. Stages are not counted backwards."],
  [5, "Maschere, tubi e cannule premono senza che il paziente lo dica. Più spesso ancora se c'è edema.", "Masks, tubes and cannulas press without the patient saying so. More often still if there is oedema."],
  [4, "La mucosa non ha gli strati della cute: si descrive, ma non si dà uno stadio.", "Mucosa does not have the layers of skin: describe it, but do not give it a stage."],
  [6, "Servono mattoni per ricostruire, insieme a 30–35 kcal/kg. Attenzione se c'è malattia renale.", "Building blocks are needed to rebuild, with 30–35 kcal/kg. Take care in kidney disease."],
  [4, "Il rossore può non vedersi: si confronta la zona con la pelle vicina, usando le dita oltre agli occhi.", "Redness may not show: compare the area with nearby skin, using fingers as well as eyes."],
  [0, "La pressione è massima contro l'osso e il muscolo resiste meno della pelle: quello che vedi è la punta.", "Pressure is highest against the bone and muscle is less resistant than skin: what you see is the tip."],
  [2, "La superficie allunga i tempi, non li annulla: l'intervallo giusto lo dice la pelle a ogni ispezione.", "The surface buys time, it does not abolish it: the skin tells you the right interval at each inspection."]
];
QUIZ.forEach((q, i) => { q.l = WHY[i][0]; q.f = [WHY[i][1], WHY[i][2]]; });
