/* Accessi e procedure – tutor vocale: una «infermiera tutor» che parla con la voce del browser (Web Speech API)
   e scrive quello che dice in un fumetto (sottotitoli). Introduce ogni fase, spiega, corregge gli errori e,
   in allenamento, se lo studente resta fermo suggerisce la mossa successiva.
   API: VAP.tutor.say(testo, { prio: 'low'|'high', key }) · stop() · setHint(fn) · react(testo, tipo) */
window.VAP = window.VAP || {};
(function () {
  const t = VAP.t, L = VAP.L;
  const synth = window.speechSynthesis || null;
  let on = true, rate = 1, voiceName = '';
  try { const c = JSON.parse(localStorage.getItem('vap-tutor') || '{}'); if (c.on === false) on = false; if (c.rate) rate = c.rate; if (c.voice) voiceName = c.voice; } catch (e) {}
  const save = () => { try { localStorage.setItem('vap-tutor', JSON.stringify({ on, rate, voice: voiceName })); } catch (e) {} };

  const NAME = L('Giulia, la tua tutor', 'Giulia, your clinical tutor');

  /* ---------- pronuncia: cambia solo l'audio, il testo scritto resta com'è ---------- */
  const PRON = {
    it: [[/SpO₂/g, 'saturazione'], [/PaO₂/g, 'pi a o due'], [/PaCO₂/g, 'pi a ci o due'], [/FiO₂/g, 'effe i o due'], [/O₂/g, 'ossigeno'],
      [/(\d+)\s*[–-]\s*(\d+)\s*°/g, 'da $1 a $2 gradi'], [/(\d+)\s*°/g, '$1 gradi'], [/(\d+)\s*[–-]\s*(\d+)\s*(mm|cm|ml|s|G|Ch)\b/g, 'da $1 a $2 $3'],
      [/(\d+)\s*mm\b/g, '$1 millimetri'], [/(\d+)\s*cm\b/g, '$1 centimetri'], [/(\d+)\s*ml\b/g, '$1 millilitri'], [/(\d+)\s*s\b/g, '$1 secondi'],
      [/(\d+)\s*G\b/g, '$1 gauge'], [/(\d+)\s*Ch\b/g, '$1 Charrière'], [/(\d+)\s*Fr\b/g, '$1 french'], [/(\d+)\s*N\b/g, '$1 newton'],
      [/≤/g, ' minore o uguale a '], [/≥/g, ' maggiore o uguale a '], [/→/g, ', poi '], [/\bpH\b/g, 'pi acca'],
      [/\bEGA\b/g, 'emogas'], [/\bNEX\b/g, 'nex'], [/\bIM\b/g, 'intramuscolare'], [/\bPT\/INR\b/g, 'pi ti, i enne erre'], [/\bBPCO\b/g, 'bi pi ci o'],
      [/\bCE\b/g, 'ci e'], [/\bNPSA\b/g, 'enne pi esse a'], [/(\d),(\d)/g, '$1 virgola $2'], [/\bSig\.ra\b/g, 'Signora'], [/\bSig\./g, 'Signor']],
    en: [[/SpO₂/g, 'oxygen saturation'], [/PaO₂/g, 'P A O 2'], [/PaCO₂/g, 'P A C O 2'], [/FiO₂/g, 'F I O 2'], [/O₂/g, 'oxygen'],
      [/(\d+)\s*[–-]\s*(\d+)\s*°/g, '$1 to $2 degrees'], [/(\d+)\s*°/g, '$1 degrees'], [/(\d+)\s*[–-]\s*(\d+)\s*(mm|cm|ml|s|G|Ch)\b/g, '$1 to $2 $3'],
      [/(\d+)\s*mm\b/g, '$1 millimetres'], [/(\d+)\s*cm\b/g, '$1 centimetres'], [/(\d+)\s*ml\b/g, '$1 millilitres'], [/(\d+)\s*s\b/g, '$1 seconds'],
      [/(\d+)\s*G\b/g, '$1 gauge'], [/(\d+)\s*Ch\b/g, '$1 French'], [/(\d+)\s*Fr\b/g, '$1 French'], [/(\d+)\s*N\b/g, '$1 newtons'],
      [/≤/g, ' less than or equal to '], [/≥/g, ' at least '], [/→/g, ', then '], [/\bpH\b/g, 'P H'], [/\bNEX\b/g, 'nex'], [/\bIM\b/g, 'intramuscular'],
      [/\bPT\/INR\b/g, 'P T, I N R'], [/\bCOPD\b/g, 'C O P D'], [/\bCE\b/g, 'C E'], [/\bNPSA\b/g, 'N P S A'], [/\bMrs\b/g, 'Missis']],
  };
  function forSpeech(s) {
    s = String(s).replace(/<[^>]+>/g, '').replace(/[⚡✓✗●▲▼«»“”]/g, ' ').replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/gu, ' ');
    (PRON[VAP.lang] || []).forEach(([a, b]) => s = s.replace(a, b));
    return s.replace(/\s+/g, ' ').trim();
  }
  const plain = s => String(s).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

  /* ---------- voce ---------- */
  function voices() { return synth ? synth.getVoices().filter(v => v.lang && v.lang.toLowerCase().startsWith(VAP.lang)) : []; }
  function pickVoice() {
    const vs = voices(); if (!vs.length) return null;
    const named = vs.find(v => v.name === voiceName); if (named) return named;
    const score = v => (/natural|online|neural/i.test(v.name) ? 8 : 0) + (/google/i.test(v.name) ? 4 : 0) + (/premium|enhanced/i.test(v.name) ? 5 : 0)
      + (/isabella|elsa|alice|federica|paola|giulia|sonia|aria|jenny|libby|sonia|serena|emma|samantha|karen/i.test(v.name) ? 2 : 0) + (v.localService ? 0 : 1);
    return vs.slice().sort((a, b) => score(b) - score(a))[0];
  }

  /* ---------- interfaccia: avatar + fumetto ---------- */
  const box = document.createElement('div'); box.id = 'tutor'; box.className = on ? '' : 'muted';
  box.innerHTML = `<div class="tu-bubble" id="tuBubble"><div class="tu-name" id="tuName"></div><div class="tu-text" id="tuText"></div>
      <div class="tu-ctl"><button type="button" id="tuOn"></button><button type="button" id="tuRep"></button><button type="button" id="tuStop"></button><button type="button" id="tuSet">⚙</button><button type="button" id="tuHide" title="–">–</button></div>
      <div class="tu-set" id="tuSetBox" hidden><label><span id="tuVoiceL"></span> <select id="tuVoice"></select></label><label><span id="tuRateL"></span> <input type="range" id="tuRate" min="0.7" max="1.4" step="0.05"></label></div></div>
    <button type="button" class="tu-av" id="tuAv"><span class="tu-face">👩‍⚕️</span><span class="tu-mute" id="tuMute"></span></button>`;
  document.body.appendChild(box);
  const $ = id => document.getElementById(id);
  let last = '', queue = [], speaking = false, collapsed = false, lastSaid = {}, hintFn = null, idleSince = Date.now(), hintCount = {}, current = null;

  function labels() {
    $('tuName').textContent = t(NAME);
    $('tuRep').textContent = '↻ ' + t(L('Ripeti', 'Repeat'));
    $('tuStop').textContent = '■ ' + t(L('Basta così', 'Stop'));
    $('tuSet').title = t(L('Voce e velocità', 'Voice and speed'));
    $('tuVoiceL').textContent = t(L('Voce', 'Voice')); $('tuRateL').textContent = t(L('Velocità', 'Speed'));
    $('tuAv').title = t(L('La tua tutor: clicca per vedere o nascondere che cosa ha detto', 'Your tutor: click to show or hide what she said'));
    $('tuMute').textContent = on ? '🔊' : '🔇';
    $('tuOn').textContent = on ? '🔇 ' + t(L('Silenzia', 'Mute')) : '🔊 ' + t(L('Attiva la voce', 'Turn voice on'));
    $('tuRate').value = rate;
    const sel = $('tuVoice'), vs = voices(), cur = pickVoice();
    sel.innerHTML = vs.length ? vs.map(v => `<option ${cur && v.name === cur.name ? 'selected' : ''}>${v.name.replace(/[<&]/g, '')}</option>`).join('') : `<option>${t(L('nessuna voce disponibile', 'no voice available'))}</option>`;
    if (!synth) $('tuSet').hidden = true;
  }
  if (synth) synth.onvoiceschanged = labels;
  let hideTimer = 0;
  function show(text) {
    $('tuText').textContent = text; box.classList.add('talk'); clearTimeout(hideTimer);
    if (!collapsed) box.classList.add('open');
  }
  function idleHide() { clearTimeout(hideTimer); hideTimer = setTimeout(() => { if (!speaking && !box.matches(':hover') && $('tuSetBox').hidden) box.classList.remove('open'); }, 9000); }
  function speakNext() {
    if (!queue.length) { speaking = false; box.classList.remove('talk'); current = null; idleHide(); return; }
    const item = queue.shift(); current = item;
    show(item.text);
    if (!on || !synth) { speaking = true; setTimeout(() => { if (current === item) speakNext(); }, Math.min(9000, 1500 + item.text.length * 45)); return; }
    const parts = forSpeech(item.text).match(/[^.!?;:]+[.!?;:]*/g) || [];   // frasi brevi: Chrome tronca le frasi lunghe
    speaking = true; let i = 0;
    const one = () => {
      if (current !== item) return;
      if (i >= parts.length) return speakNext();
      const u = new SpeechSynthesisUtterance(parts[i++].trim()); const v = pickVoice();
      if (v) u.voice = v; u.lang = v ? v.lang : (VAP.lang === 'it' ? 'it-IT' : 'en-GB'); u.rate = rate;
      u.onend = one; u.onerror = one; synth.speak(u);
    };
    one();
  }
  /* prio 'high' interrompe e passa avanti; 'low' si mette in coda (e si scarta se la coda è lunga) */
  function say(text, o = {}) {
    text = plain(t(text)); if (!text) return;
    const key = o.key || text, now = Date.now();
    if (lastSaid[key] && now - lastSaid[key] < (o.repeatMs ?? 9000)) return;
    lastSaid[key] = now; last = text;
    if (o.prio === 'high') { queue = [{ text }]; current = null; if (synth) synth.cancel(); speakNext(); return; }
    if (o.prio === 'replace') { queue = [{ text }]; current = null; if (synth) synth.cancel(); speakNext(); return; }
    if (queue.length > 2) queue.splice(0, queue.length - 2);
    queue.push({ text }); if (!speaking) speakNext();
  }
  function stop() { queue = []; current = null; speaking = false; if (synth) synth.cancel(); box.classList.remove('talk'); idleHide(); }
  /* messaggi della simulazione: errori subito, conferme in coda, informazioni minori solo se la tutor tace */
  let lastEvent = 0;
  function react(text, kind = 'info', source = 'say') {
    if (source === 'event') lastEvent = Date.now();
    else if ((kind === 'bad' || kind === 'warn') && Date.now() - lastEvent < 900) return;   // stesso errore già detto dall'evento
    if (kind === 'bad') say(text, { prio: 'high' });
    else if (kind === 'warn') say(text, { prio: 'high', repeatMs: 12000 });
    else if (kind === 'ok') say(text, { repeatMs: 6000 });
    else if (!speaking) say(text, { repeatMs: 15000 });
  }
  function praise() { const P = [L('Bene.', 'Good.'), L('Ottimo.', 'Great.'), L('Perfetto.', 'Perfect.'), L('Così va bene.', 'Well done.'), L('Esatto.', 'Exactly.')]; return t(P[Math.floor(Math.random() * P.length)]); }

  /* ---------- suggerimenti quando lo studente resta fermo ---------- */
  ['pointerdown', 'keydown', 'wheel'].forEach(e => document.addEventListener(e, ev => { if (!box.contains(ev.target)) idleSince = Date.now(); }, true));
  setInterval(() => {
    if (!hintFn || speaking) return;
    const idle = Date.now() - idleSince; if (idle < 16000) return;
    const h = hintFn(); if (!h) return;
    const k = plain(t(h)), n = hintCount[k] || 0;
    if (n >= 3 || idle < 16000 * (n + 1)) return;
    hintCount[k] = n + 1; idleSince = Date.now() - (n * 16000);
    say(h, { key: 'hint:' + k, repeatMs: 0 });
  }, 2000);
  function setHint(fn) { hintFn = fn; hintCount = {}; idleSince = Date.now(); }

  /* ---------- pulsanti ---------- */
  $('tuAv').onclick = () => {
    if (!box.classList.contains('open')) { collapsed = false; if (!$('tuText').textContent) $('tuText').textContent = t(L('Ciao! Sono qui per guidarti: ti spiego che cosa fare, perché, e ti correggo se sbagli.', 'Hi! I am here to guide you: I explain what to do and why, and correct you if you go wrong.')); box.classList.add('open'); idleHide(); return; }
    collapsed = true; box.classList.remove('open');
  };
  $('tuOn').onclick = () => {
    on = !on; save(); box.classList.toggle('muted', !on); if (!on) { if (synth) synth.cancel(); queue = []; speaking = false; box.classList.remove('talk'); }
    else say(L('Eccomi. Ti guido io: ti spiego che cosa fare e ti correggo se sbagli.', 'Here I am. I will guide you: I will explain what to do and correct you if you go wrong.'), { prio: 'replace', repeatMs: 0 });
    labels();
  };
  $('tuRep').onclick = () => { if (last) { const l = last; lastSaid = {}; say(l, { prio: 'replace' }); } };
  $('tuStop').onclick = stop;
  $('tuHide').onclick = () => { collapsed = true; box.classList.remove('open'); };
  $('tuSet').onclick = () => { $('tuSetBox').hidden = !$('tuSetBox').hidden; labels(); };
  $('tuVoice').onchange = e => { voiceName = e.target.value; save(); const l = last; if (l) say(l, { prio: 'replace', repeatMs: 0 }); };
  $('tuRate').oninput = e => { rate = +e.target.value; save(); };
  labels();

  VAP.tutor = { say, stop, react, setHint, praise, labels, forSpeech, get on() { return on; }, get speaking() { return speaking; } };
})();
