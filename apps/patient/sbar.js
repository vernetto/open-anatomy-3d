/* Consegna SBAR a fine caso: ogni frase, costruita con i dati del paziente appena curato, va messa in S, B, A, R oppure lasciata fuori.
   Legge il gioco da window.PM. Miglior risultato in localStorage «pm-sbar». */
window.SBAR = (() => {
  'use strict';
  const { DZI, TXI, Q0, LL, tr, G, esc, vit, durTxt, speak, debrief } = PM, $ = x => document.querySelector(x);
  const lang = () => PM.lang;
  let st, D;   /* paziente del momento, letti a ogni apertura */
  const COL = { S: ['Situazione', 'Situation', 'chi sei, chi è, perché chiami', 'who you are, who it is, why you call'], B: ['Background', 'Background', 'che cosa è successo prima', 'what happened before'], A: ['Accertamento', 'Assessment', 'che cosa trovi adesso e che cosa pensi', 'what you find now and what you think'], R: ['Raccomandazione', 'Recommendation', 'che cosa chiedi', 'what you ask for'], X: ['Da non dire', 'Leave out', 'non aiuta a decidere', 'does not help decide'] };
  let F = [], ans = {}, done = null;
  function facts() {
    st = PM.st; D = PM.D; const v = vit(), dxId = st.dx || D.id, given = Object.keys(st.given).filter(k => TXI[k]).map(k => tr(TXI[k].n).replace(/^Chiama (il |l')|^Call the /, lang() === 'it' ? 'chiamato: ' : 'called: ')), hist = G(typeof (D.rel && D.rel.storia || D.ans && D.ans.storia || Q0.storia) === 'function' ? Q0.storia : (D.rel && D.rel.storia || D.ans && D.ans.storia || Q0.storia)), better = st.sev < .15;
    const L = [
      ['S', LL(`Sono l'infermiere del pronto soccorso. Chiamo per ${st.name}, ${st.age} anni.`, `I am the emergency department nurse. I am calling about ${st.name}, aged ${st.age}.`), LL('Prima chi sei e di chi parli.', 'First who you are and who you are talking about.')],
      ['S', LL('Motivo: ', 'Reason: ') + G(D.tri), LL('Il problema, in una frase.', 'The problem, in one sentence.')],
      ['B', LL('Dalla storia: ', 'From the history: ') + `«${hist}»`, LL('La storia che serve a capire, non tutta la cartella.', 'The history needed to understand, not the whole record.')],
      ['B', LL(`In cura da ${durTxt(st.t)}. `, `In our care for ${durTxt(st.t)}. `) + (given.length ? LL('Già fatto: ', 'Already done: ') + given.slice(0, 5).join(', ') + '.' : LL('Finora nessuna terapia.', 'No treatment so far.')), LL('Ciò che è già stato fatto.', 'What has already been done.')],
      ['A', LL(`Adesso: FC ${v.hr}, PA ${v.sbp}/${v.dbp}, FR ${v.rr}, SpO₂ ${v.spo2} %, ${v.temp.toFixed(1).replace('.', ',')} °C, Glasgow ${v.gcs}, dolore ${v.pain}.`, `Now: HR ${v.hr}, BP ${v.sbp}/${v.dbp}, RR ${v.rr}, SpO₂ ${v.spo2}%, ${v.temp.toFixed(1)} °C, Glasgow ${v.gcs}, pain ${v.pain}.`), LL('I numeri di adesso, tutti insieme.', 'The current numbers, all together.')],
      ['A', LL('Penso a: ', 'I think it is: ') + tr(DZI[dxId].name) + '. ' + (better ? LL('Sta migliorando.', 'Improving.') : LL('Non è ancora stabile.', 'Not stable yet.')), LL('Dire che cosa temi aiuta chi ascolta, anche se non sei sicuro.', 'Saying what you fear helps the listener, even if you are not sure.')],
      ['R', better ? LL('Le chiedo di rivedere il paziente prima del trasferimento in reparto.', 'Please review before the transfer to the ward.') : LL('Le chiedo di venire a visitare il paziente adesso.', 'Please come and see the patient now.'), LL('Una richiesta chiara, con un tempo.', 'A clear request, with a time.')],
      ['R', LL('Ogni quanto ricontrollo i parametri, e per quale valore la richiamo?', 'How often should I recheck vital signs, and at what value do I call you back?'), LL('Così sai quando richiamare.', 'So you know when to call back.')],
      ['X', LL('Stasera siamo in pochi e la sala d\'attesa è piena.', 'We are short-staffed tonight and the waiting room is full.'), LL('Vero, ma non aiuta a decidere per questo paziente.', 'True, but it does not help decide about this patient.')],
      ['X', LL('Scusi il disturbo, forse non è niente.', 'Sorry to disturb you, it is probably nothing.'), LL('Minimizzare ritarda l\'aiuto.', 'Playing it down delays help.')]
    ];
    return L.sort(() => Math.random() - .5);
  }
  const bt = 'border:1px solid var(--line);border-radius:9px;min-width:36px;min-height:34px;font-weight:800;cursor:pointer;';
  function draw() {
    const n = F.length, all = F.every((_, i) => ans[i]);
    let h = `<h2>📞 ${LL('Consegna SBAR', 'SBAR handover')}</h2><p>${LL('Il medico risponde al telefono. Metti ogni frase al suo posto.', 'The doctor picks up the phone. Put each sentence in its place.')}</p>
    <p style="display:flex;flex-wrap:wrap;gap:4px 16px;font-size:14px">${Object.keys(COL).map(k => `<span><b>${k === 'X' ? '✕' : k}</b> ${LL(COL[k][0], COL[k][1])}: ${LL(COL[k][2], COL[k][3])}</span>`).join('')}</p>`;
    if (done == null) h += F.map((f, i) => `<div class="sbr" style="display:grid;grid-template-columns:1fr auto;gap:10px;align-items:center;padding:7px 0;border-bottom:1px dashed var(--line)"><span>${esc(f[1])}</span><span style="display:flex;gap:4px">${Object.keys(COL).map(k => `<button data-sb="${i}:${k}" aria-label="${LL(COL[k][0], COL[k][1])}" style="${bt}${ans[i] === k ? 'background:var(--teal);color:#fff' : 'background:var(--card)'}">${k === 'X' ? '✕' : k}</button>`).join('')}</span></div>`).join('') + `<div class="quick" style="margin-top:14px"><button class="qb pri" id="sbOk" ${all ? '' : 'disabled style="opacity:.5"'}>${LL('Consegna', 'Hand over')}</button><button class="qb" id="sbBack">${LL('Torna al risultato', 'Back to the result')}</button></div>`;
    else h += `<div class="grade"><div class="sc">${done}<span style="font-size:28px"> %</span></div><div><b>${done >= 80 ? LL('Consegna chiara.', 'Clear handover.') : LL('Rivedi le frasi segnate e riprova.', 'Review the marked sentences and try again.')}</b><br>${LL('Ripeti ad alta voce la prescrizione e fattela confermare: così gli errori si fermano al telefono.', 'Read the order back aloud and have it confirmed: that way errors stop on the phone.')}</div></div>
      ${['S', 'B', 'A', 'R', 'X'].map(k => `<h3>${k === 'X' ? '✕' : k} · ${LL(COL[k][0], COL[k][1])}</h3><ul class="dl">${F.map((f, i) => f[0] !== k ? '' : `<li class="${ans[i] === k ? 'y' : 'no'}">${esc(f[1])}<br><small>${ans[i] === k ? '' : LL('Avevi scelto ', 'You chose ') + (ans[i] === 'X' ? '✕' : ans[i]) + '. '}${esc(f[2])}</small></li>`).join('')}</ul>`).join('')}
      <div class="quick"><button class="qb pri" id="sbSay">🔊 ${LL('Ascolta la telefonata', 'Hear the call')}</button><button class="qb" id="sbAgain">↺ ${LL('Riprova', 'Try again')}</button><button class="qb" id="sbBack">${LL('Torna al risultato', 'Back to the result')}</button></div>`;
    $('#endBox').innerHTML = h; const on = (i, f) => { const e = $('#' + i); if (e) e.onclick = f; };
    document.querySelectorAll('[data-sb]').forEach(b => b.onclick = () => { const [i, k] = b.dataset.sb.split(':'); ans[i] = k; draw(); });
    on('sbBack', () => debrief()); on('sbAgain', open);
    on('sbOk', () => { done = Math.round(F.filter((f, i) => ans[i] === f[0]).length / n * 100); try { if (done > +(localStorage.getItem('pm-sbar') || 0)) localStorage.setItem('pm-sbar', done); } catch (e) { } draw(); $('#endBox').scrollTop = $('#ovEnd').scrollTop = 0; });
    on('sbSay', () => speak(['S', 'B', 'A', 'R'].flatMap(k => F.filter(f => f[0] === k).map(f => f[1])).join(' '), 'r'));
  }
  function open() { F = facts(); ans = {}; done = null; draw(); $('#endBox').scrollTop = $('#ovEnd').scrollTop = 0; }
  return { open, get facts() { return F; }, get done() { return done; } };
})();
