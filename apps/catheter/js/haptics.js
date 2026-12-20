/* Virtual Catheter Trainer – astrazione dei dispositivi di input / forza.
   Ogni dispositivo implementa:
     name, connect(), disconnect(), isConnected()
     readHand(st, dt)  -> profondità voluta dalla mano (cm)
     render(st)        -> invia lo stato di forza al dispositivo (no-op per il mouse)
   Fase 1: MouseDevice (mouse, rotella, tastiera) + indicatore grafico di resistenza.
   Fase 2: WebSocketHapticDevice -> bridge nativo (haptic-bridge/) per 3D Systems Touch / Phantom Omni. */
window.VCT = window.VCT || {};

(function () {
  class MouseDevice {
    constructor(el) {
      this.name = 'Mouse';
      this.el = el; this.delta = 0; this.active = false; this.keys = {};
      this.sensitivity = 0.035; // cm per pixel
      this._down = e => { if (e.button !== 0) return; this.active = true; this.lastY = e.clientY; el.setPointerCapture(e.pointerId); };
      this._move = e => { if (!this.active) return; this.delta += -(e.clientY - this.lastY) * this.sensitivity; this.lastY = e.clientY; };
      this._up = () => { this.active = false; };
      this._wheel = e => { if (e.ctrlKey || e.metaKey) return; e.preventDefault();   // Ctrl + rotella = zoom della vista
      this.delta += -e.deltaY * 0.004; this.wheelT = 0.25; };
      this._kd = e => { if (['ArrowUp', 'ArrowDown', 'w', 's', 'W', 'S'].includes(e.key)) { this.keys[e.key.toLowerCase()] = true; e.preventDefault(); } };
      this._ku = e => { this.keys[e.key.toLowerCase()] = false; };
    }
    connect() {
      const el = this.el;
      el.addEventListener('pointerdown', this._down); el.addEventListener('pointermove', this._move);
      el.addEventListener('pointerup', this._up); el.addEventListener('pointercancel', this._up);
      el.addEventListener('wheel', this._wheel, { passive: false });
      window.addEventListener('keydown', this._kd); window.addEventListener('keyup', this._ku);
      return Promise.resolve(true);
    }
    disconnect() {
      const el = this.el;
      el.removeEventListener('pointerdown', this._down); el.removeEventListener('pointermove', this._move);
      el.removeEventListener('pointerup', this._up); el.removeEventListener('pointercancel', this._up);
      el.removeEventListener('wheel', this._wheel);
      window.removeEventListener('keydown', this._kd); window.removeEventListener('keyup', this._ku);
    }
    isConnected() { return true; }
    readHand(st, dt) {
      const k = this.keys;
      if (k.arrowup || k.w) this.delta += 2.5 * dt;
      if (k.arrowdown || k.s) this.delta -= 2.5 * dt;
      if (this.wheelT > 0) this.wheelT -= dt;
      const pushing = this.active || k.arrowup || k.w || k.arrowdown || k.s || this.wheelT > 0;
      let hand = st.hand + this.delta; this.delta = 0;
      // mano rilasciata: la "molla" si scarica e la mano torna sulla punta
      if (!pushing) hand += (st.tip - hand) * Math.min(1, dt * 6);
      return hand;
    }
    render() { /* nessuna forza fisica: l'indicatore grafico mostra la resistenza */ }
  }

  /* Fase 2 – dispositivo aptico tramite bridge locale (vedi haptic-bridge/README.md).
     Il bridge legge lo stilo a 1 kHz, proietta la posizione sull'asse di inserzione e
     calcola la forza localmente con lo stesso modello molla/resistenza (stabile anche se
     il browser aggiorna solo a 60 Hz). Il browser invia punta, resistenza locale e limiti. */
  class WebSocketHapticDevice {
    constructor(url) {
      this.name = 'Haptic (WebSocket)'; this.url = url || 'ws://localhost:8765';
      this.ws = null; this.connected = false; this.handCm = null; this.button = false; this.onStatus = () => {};
    }
    connect() {
      return new Promise(resolve => {
        try { this.ws = new WebSocket(this.url); } catch (e) { this.onStatus('errore: ' + e.message); return resolve(false); }
        const t = setTimeout(() => { this.onStatus('bridge non raggiungibile'); resolve(false); }, 2500);
        this.ws.onopen = () => {
          clearTimeout(t); this.connected = true; this.onStatus('connesso');
          this.ws.send(JSON.stringify({ type: 'hello', protocol: 1, physics: VCT.data.physics }));
          resolve(true);
        };
        this.ws.onmessage = ev => {
          try {
            const m = JSON.parse(ev.data);
            if (m.type === 'state') { this.handCm = m.hand; this.button = !!m.button; this.deviceForce = m.force; }
            if (m.type === 'status') this.onStatus(m.text);
          } catch (e) { /* messaggio non valido: ignorato */ }
        };
        this.ws.onclose = () => { this.connected = false; this.onStatus('disconnesso'); };
        this.ws.onerror = () => { this.onStatus('errore di connessione'); };
      });
    }
    disconnect() { if (this.ws) { try { this.ws.send(JSON.stringify({ type: 'stop' })); } catch (e) {} this.ws.close(); } this.connected = false; }
    isConnected() { return this.connected; }
    readHand(st) { return this.handCm == null ? st.tip : this.handCm; }
    render(st) {
      if (!this.connected || this.ws.readyState !== 1) return;
      const P = VCT.data.physics;
      this.ws.send(JSON.stringify({
        type: 'render', tip: st.tip, R: st.R, k: P.stiffness, maxForce: P.max,
        locked: !!(st.balloon && !st.balloonInUrethra), t: performance.now()
      }));
    }
    sendProfile(st) {
      if (this.connected) this.ws.send(JSON.stringify({ type: 'profile', ...VCT.sim.profile(st, 0.1) }));
    }
  }

  VCT.haptics = { MouseDevice, WebSocketHapticDevice };
})();
