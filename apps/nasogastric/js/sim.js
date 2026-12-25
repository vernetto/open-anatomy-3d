/* Sondino nasogastrico – fisica semplificata dell'inserimento (senza grafica: si prova anche in node).
   s = millimetri sul percorso del modello; i centimetri mostrati sono del paziente: cm = s·k/10, con k tale che la NEX cada nello stomaco. */
(function () {
  const S = NG.route.S, MARK = 525;
  NG.Sim = function (c, o = {}) {
    const k = c.nex * 10 / MARK, st = { s: 0, branch: 'main', head: 'neutral', aim: 25, nostril: o.nostril || 'sx', sw: 0, swT: 0, gag: 0, spo2: 97, cough: 0, breath: 0, stun: 0, log: [], seen: new Set(), attempts: 1, force: 0, air: 0, maxS: 0, flex: 0 };
    const api = { st, k, c, msg: null };
    const ev = (id, kind, once = true) => { if (once && st.seen.has(id)) { api.msg && api.msg(id, kind, true); return; } st.seen.add(id); st.log.push([id, kind]); api.msg && api.msg(id, kind, false); };
    api.cm = () => st.s * k / 10; api.toS = cm => cm * 10 / k;
    api.where = () => { const s = st.s; if (s < 2) return 'out'; if (st.branch === 'up') return 'turb'; if (st.branch === 'coil') return 'mouth'; if (st.branch === 'air') return s < S.J + 30 ? 'larynx' : s < S.J + 150 ? 'trachea' : 'bronchus'; return s < S.naso ? 'nose' : s < S.J + 8 ? 'pharynx' : s < S.card + 18 ? 'oeso' : 'stomach'; };
    const bell = (x, m, w) => Math.exp(-(((x - m) / w) ** 2));
    api.res = () => { const s = st.s; let r = s < 1 ? 0 : .08 + .1 * bell(s, 4, 8) + .32 * bell(s, S.naso, 9) * (st.head === 'back' ? 1.3 : 1);
      if (st.nostril === c.blocked) r += .75 * bell(s, 40, 12); if (st.branch === 'up') r += .3 + .05 * (s - S.up); if (st.branch === 'main') r += (st.sw > .4 ? .06 : .5) * bell(s, S.UES, 8) + .1 * bell(s, S.card, 10); if (st.branch === 'coil') r += .2 + (s - S.J) * .004; if (!o.lube) r *= 1.5; return r; };
    api.push = mm => {
      if (st.stun > 0 && mm > 0) return; const p = st.s; let s = p + mm;
      if (mm > 0) {
        if (p < S.up && s >= S.up && st.branch === 'main' && st.aim > 15) { st.branch = 'up'; ev('up', 'warn', false); }
        if (st.branch === 'up' && s > S.endOf('up') - 4) { s = S.endOf('up') - 4; if (++st.force === 12) ev('blood', 'bad'); }
        if (st.nostril === c.blocked && s > 36 && p <= 36) { s = 36; ev('blocked', 'warn'); if (++st.force === 14) ev('blood', 'bad'); }
        if (p < S.naso - 6 && s >= S.naso - 6) ev('naso', 'info');
        if (p < S.J && s >= S.J && st.branch === 'main') {
          if (st.head === 'back') { st.branch = 'air'; ev(c.mute ? 'airmute' : 'air', 'bad', false); }
          else if (st.sw > .35) ev('good', 'ok'); else if (st.head === 'chin') { st.branch = 'coil'; ev('coil', 'warn', false); } else { st.branch = 'air'; ev(c.mute ? 'airmute' : 'air', 'bad', false); }
        }
        if (s > S.naso - 8 && s < S.UES + 30 && st.sw < .2) { st.gag += mm * .012 * (c.gag || 1); if (st.gag > 1) { st.gag = 1; st.stun = 2.2; ev('gag', 'warn', false); } }
      }
      const end = st.branch === 'air' ? S.endOf('air') : st.branch === 'main' ? S.end - 2 : S.endOf(st.branch);
      st.s = NG.clamp(s, 0, end); st.maxS = Math.max(st.maxS, st.s);
      if (st.branch === 'up' && st.s < S.up - 2) { st.branch = 'main'; st.force = 0; } if ((st.branch === 'air' || st.branch === 'coil') && st.s < S.J - 6) st.branch = 'main';
      if (mm > 0 && p < S.card + 18 && st.s >= S.card + 18 && st.branch === 'main') ev('stomach', 'info');
    };
    api.swallow = () => { if (st.swT > 0) return; st.swT = 2.4; };
    api.breathe = () => { st.breath = 2.5; };
    api.out = () => { if (st.s > 2) st.attempts++; st.s = 0; st.branch = 'main'; st.force = 0; };
    api.tick = dt => {
      if (st.swT > 0) { st.swT = Math.max(0, st.swT - dt); const u = 2.4 - st.swT; st.sw = u < .35 ? u / .35 : u > 2 ? Math.max(0, (2.4 - u) / .4) : 1; }
      st.breath = Math.max(0, st.breath - dt); st.stun = Math.max(0, st.stun - dt); st.gag = Math.max(0, st.gag - dt * (st.breath ? .45 : .05));
      const f = { neutral: 0, chin: 22, back: -16 }[st.head]; st.flex += (f - st.flex) * Math.min(1, dt * 6);
      const w = api.where(), a = w === 'larynx' || w === 'trachea' || w === 'bronchus'; if (a) { st.air += dt; st.spo2 = Math.max(78, st.spo2 - dt * (c.mute ? .5 : 1.6)); st.cough = c.mute ? .15 : 1; if (st.air > 8) ev('airlong', 'bad'); } else { st.spo2 = Math.min(97, st.spo2 + dt * 2); st.cough = 0; }
    };
    return api;
  };
  NG.SIMCONST = { MARK };
})();
