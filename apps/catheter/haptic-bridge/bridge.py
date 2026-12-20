#!/usr/bin/env python3
"""Virtual Catheter Trainer - bridge aptico (fase 2).

Collega un 3D Systems Touch / Geomagic Touch / Phantom Omni al simulatore nel browser
tramite WebSocket (ws://localhost:8765).

  Browser (60 Hz)  --render{tip, R, k, maxForce, locked}-->  bridge
  bridge (~100 Hz) --state{hand, force, button}----------->  browser
  bridge  servo loop 1 kHz (OpenHaptics) : legge lo stilo, calcola e applica la forza

Modello di forza (identico a js/sim.js): molla mano-catetere F = k*(hand - tip),
limitata alla resistenza locale R mentre il catetere scorre. Il catetere è vincolato
all'asse di inserzione da una "guida" laterale morbida.

Corsa limitata dello stilo -> "presa" (clutch): finché il pulsante 1 è premuto la mano
afferra il catetere; rilasciando si può riposizionare lo stilo senza muovere il catetere,
come quando si riafferra il catetere durante la manovra reale.

SICUREZZA: forza limitata (FORCE_LIMIT), rampa di avvio, watchdog (forza a zero se il
browser non aggiorna per WATCHDOG_S), arresto della forza all'uscita.

Uso:
  python bridge.py --simulate         # nessun dispositivo: stilo simulato per provare il protocollo
  python bridge.py                     # dispositivo reale (richiede driver OpenHaptics + pyOpenHaptics)

ATTENZIONE: il backend OpenHaptics è scritto sulla API di pyOpenHaptics ma NON è ancora
stato provato con il dispositivo: verificarlo con forze basse (--force-limit 1.0).
"""
import argparse, asyncio, json, math, threading, time

FORCE_LIMIT = 2.0      # N erogati: il Touch ha picco nominale ~3,3 N e forza continua ~0,9 N
FORCE_SCALE = 0.5      # N erogati per N simulato (le resistenze del simulatore arrivano a 4,5 N simulati)
WATCHDOG_S = 0.2
RAMP_S = 1.0
MM_PER_CM = 10.0       # 1 cm di inserzione = 10 mm di movimento dello stilo
AXIS = (0.0, 0.0, -1.0)  # spinta = allontanare lo stilo dall'utente (asse -z del Touch)
GUIDE_K = 0.15         # N/mm, guida laterale verso l'asse


class Shared:
    """Stato condiviso tra servo loop (1 kHz) e server WebSocket."""
    def __init__(self, force_limit):
        self.lock = threading.Lock()
        self.tip = -1.5; self.R = 0.1; self.k = 2.0; self.max_force = 4.5; self.locked = False
        self.last_render = 0.0; self.t_connect = None
        self.hand = -1.5; self.force = 0.0; self.button = False
        self.force_limit = force_limit; self.force_scale = FORCE_SCALE
        self.grip_pos = None; self.grip_hand = None; self.guide_origin = None


def dot(a, b): return sum(x * y for x, y in zip(a, b))


def servo_step(sh, pos, button):
    """Calcola la forza (vettore N) per una posizione dello stilo in mm. Chiamata a ~1 kHz."""
    now = time.monotonic()
    with sh.lock:
        alive = sh.t_connect is not None and (now - sh.last_render) < WATCHDOG_S
        tip, R, k, locked = sh.tip, sh.R, sh.k, sh.locked
        if sh.guide_origin is None: sh.guide_origin = pos
        along = dot(pos, AXIS)
        if button and sh.grip_pos is None:          # nuova presa: la mano parte dalla punta attuale
            sh.grip_pos, sh.grip_hand = along, tip
        if not button: sh.grip_pos = None
        if sh.grip_pos is not None:
            hand = sh.grip_hand + (along - sh.grip_pos) / MM_PER_CM
        else:
            hand = tip                               # mano staccata: nessuna forza lungo l'asse
        # forza lungo l'asse (positiva = resistenza alla spinta)
        f = k * (hand - tip)
        if f > 0 and not locked: f = min(f, R)     # mentre scorre il catetere "cede" alla resistenza R
        f = max(-sh.max_force, min(sh.max_force, f))
        sh.hand, sh.button = hand, button
        sh.force = f
        # guida laterale verso l'asse di inserzione
        o = sh.guide_origin
        rel = [p - q for p, q in zip(pos, o)]
        a = dot(rel, AXIS)
        lateral = [r - a * x for r, x in zip(rel, AXIS)]
        vec = [-x * f * sh.force_scale for x in AXIS]  # la resistenza spinge indietro lungo l'asse
        vec = [v - GUIDE_K * l for v, l in zip(vec, lateral)]
        # sicurezza: watchdog, rampa, limite di modulo
        gain = 0.0
        if alive: gain = min(1.0, (now - sh.t_connect) / RAMP_S)
        n = math.sqrt(dot(vec, vec))
        if n > sh.force_limit: vec = [v * sh.force_limit / n for v in vec]
        return [v * gain for v in vec]


class SimulatedDevice:
    """Stilo simulato: afferra, spinge 4 cm, rilascia, torna indietro, ripete."""
    def __init__(self, sh): self.sh = sh; self.running = True
    def start(self): threading.Thread(target=self.loop, daemon=True).start()
    def loop(self):
        t0 = time.monotonic(); z = 0.0
        while self.running:
            t = time.monotonic() - t0
            phase = t % 4.0
            button = phase < 3.0
            z = -(phase / 3.0) * 40.0 if button else -40.0 + (phase - 3.0) * 40.0   # mm
            servo_step(self.sh, [0.0, 0.0, z], button)
            time.sleep(0.001)
    def stop(self): self.running = False


class OpenHapticsDevice:
    """Backend reale tramite pyOpenHaptics (pip install pyOpenHaptics) e driver OpenHaptics."""
    def __init__(self, sh): self.sh = sh; self.device = None
    def start(self):
        import pyOpenHaptics.hd as hd
        from pyOpenHaptics.hd_device import HapticDevice
        from pyOpenHaptics.hd_callback import hd_callback
        sh = self.sh

        @hd_callback
        def servo():
            tr = hd.get_transform()
            pos = [tr[3][0], tr[3][1], tr[3][2]]       # mm, sistema di riferimento del dispositivo
            button = bool(hd.get_buttons() & 1)
            hd.set_force(servo_step(sh, pos, button))

        self.device = HapticDevice(device_name="Default Device", callback=servo)
    def stop(self):
        if self.device:
            try:
                import pyOpenHaptics.hd as hd
                hd.set_force([0.0, 0.0, 0.0])
            finally:
                self.device.close()


async def serve(sh, host, port):
    import websockets

    async def handler(ws):
        print('browser connesso')
        with sh.lock: sh.t_connect = time.monotonic(); sh.last_render = time.monotonic()
        async def sender():
            while True:
                with sh.lock: msg = {'type': 'state', 'hand': sh.hand, 'force': sh.force, 'button': sh.button}
                await ws.send(json.dumps(msg)); await asyncio.sleep(0.01)
        task = asyncio.create_task(sender())
        try:
            async for raw in ws:
                m = json.loads(raw)
                if m.get('type') == 'render':
                    with sh.lock:
                        sh.tip = float(m['tip']); sh.R = float(m['R']); sh.k = float(m['k'])
                        sh.max_force = float(m['maxForce']); sh.locked = bool(m.get('locked'))
                        sh.last_render = time.monotonic()
                elif m.get('type') == 'hello':
                    await ws.send(json.dumps({'type': 'status', 'text': 'bridge pronto (premi il pulsante dello stilo per afferrare il catetere)'}))
                elif m.get('type') == 'stop':
                    break
        except websockets.exceptions.ConnectionClosed:
            pass
        finally:
            task.cancel()
            with sh.lock: sh.t_connect = None
            print('browser disconnesso: forza a zero')

    async with websockets.serve(handler, host, port):
        print(f'bridge in ascolto su ws://{host}:{port}')
        await asyncio.Future()


def main():
    ap = argparse.ArgumentParser(description='Bridge aptico per Virtual Catheter Trainer')
    ap.add_argument('--simulate', action='store_true', help='usa uno stilo simulato')
    ap.add_argument('--host', default='localhost'); ap.add_argument('--port', type=int, default=8765)
    ap.add_argument('--force-limit', type=float, default=FORCE_LIMIT, help='forza massima erogata (N)')
    ap.add_argument('--force-scale', type=float, default=FORCE_SCALE, help='N erogati per N simulato')
    a = ap.parse_args()
    sh = Shared(a.force_limit); sh.force_scale = a.force_scale
    dev = SimulatedDevice(sh) if a.simulate else OpenHapticsDevice(sh)
    dev.start()
    try: asyncio.run(serve(sh, a.host, a.port))
    except KeyboardInterrupt: pass
    finally: dev.stop(); print('forza azzerata, bridge chiuso')


if __name__ == '__main__':
    main()
