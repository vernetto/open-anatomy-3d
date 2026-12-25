window.OAG_DATA = {
  app: 'pressure', adapter: 'kit', min: 70, t: ['Lesioni da pressione', 'Pressure injuries'],
  goals: [['indicare i punti a rischio in ogni postura', 'point out the risk areas in each position'], ['riconoscere gli stadi da 1 a 4 e le lesioni non stadiabili', 'recognise stages 1 to 4 and unstageable injuries'], ['pianificare i cambi di posizione e le superfici', 'plan repositioning and support surfaces'], ['scegliere la medicazione guardando il fondo e l\'essudato', 'choose the dressing from the wound bed and exudate']],
  before: ['histology'], next: [['handling', ['spostare senza strappare la pelle', 'moving without tearing the skin']], ['foot', ['il tallone e il piede', 'the heel and the foot']], ['histology', ['gli strati della pelle al microscopio', 'the layers of the skin under the microscope']]],
  stages: [
    { t: ['Pressione, taglio e punti deboli', 'Pressure, shear and weak spots'], g: ['Sapere dove guardare prima ancora di scoprire il paziente.', 'Know where to look before you even uncover the patient.'], les: ['l1', 'l2'], act: [{ s: ['Prova: cambia postura e trova i punti più caldi', 'Try: change position and find the hottest spots'], cmd: 'tab=pose' }], pick: q => q.l === 0 || q.l === 1, n: 4 },
    { t: ['Il tempo e il rischio', 'Time and risk'], g: ['Capire quanto poco basta e chi rischia di più.', 'See how little it takes and who is most at risk.'], les: ['l3', 'l4'], pick: q => q.l === 2 || q.l === 3, n: 4 },
    { t: ['Riconoscere gli stadi', 'Recognising the stages'], g: ['Classificare una lesione senza confondere spessore e gravità.', 'Classify an injury without mixing up depth and severity.'], les: ['l5'], pick: q => q.l === 4, n: 6, cases: ['c2'] },
    { t: ['Prevenire', 'Prevention'], g: ['Usare il pacchetto SSKIN nel turno.', 'Use the SSKIN bundle during a shift.'], les: ['l6'], pick: q => q.l === 5, n: 4, cases: ['c1', 'c4'] },
    { t: ['Curare', 'Treatment'], g: ['Scegliere la medicazione e il nutrimento.', 'Choose the dressing and nutrition.'], les: ['l7'], pick: q => q.l === 6, n: 4, cases: ['c3'] },
    { t: ['La prova del turno', 'The shift test'], g: ['Un turno di 24 ore con una pelle da proteggere: obiettivo 75 punti.', 'A 24-hour shift with skin to protect: aim for 75 points.'], act: [{ s: ['Gioca il turno di 24 ore e arriva almeno a *75 punti*', 'Play the 24-hour shift and reach at least *75 points*'], cmd: 'tab=prev', id: 'store:simBest:75' }] }
  ]
};
