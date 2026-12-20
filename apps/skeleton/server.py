#!/usr/bin/env python3
"""
Scheletro 3D - server del sito e telecomando (API remota).

Serve i file del sito e inoltra gli script inviati da terminale alle pagine
collegate a un canale. Solo libreria standard di Python 3.8+.

  python3 server.py                      # sito in ./ , porta 8080
  python3 server.py --cartella sito --porta 8080 --origine https://miosito.org

La chiave API si legge da SCHELETRO_API_KEY oppure dal file indicato con
--file-chiave (predefinito ~/.scheletro_api_key); se manca viene generata.
Mettilo dietro un proxy HTTPS (Caddy, nginx): la chiave non deve viaggiare in chiaro.

Con Cloudflare Access (--cf-team, --cf-aud) ogni richiesta deve portare il token
firmato da Cloudflare (Cf-Access-Jwt-Assertion): il server ne verifica la firma.
Le persone e i token di servizio elencati in --cf-autorizzati possono inviare script
senza chiave API; chi è solo collegato al sito può soltanto ricevere gli script.
"""
import argparse, base64, hashlib, hmac, json, os, queue, re, secrets, sys, threading, time, urllib.request, uuid
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from urllib.parse import urlparse, parse_qs

CH_RE = re.compile(r'^[a-z0-9_-]{1,40}$')
MAX_BODY = 64 * 1024
MAX_SUBS = 50          # pagine per canale
MAX_WAIT = 3600        # secondi massimi di attesa dell'esito

class Hub:
    def __init__(self):
        self.lock = threading.Lock()
        self.subs = {}          # canale -> set di code
        self.pending = {}       # id -> [Event, esito, canale]
    def subscribe(self, ch):
        q = queue.Queue(maxsize=100)
        with self.lock:
            s = self.subs.setdefault(ch, set())
            if len(s) >= MAX_SUBS: return None
            s.add(q)
        return q
    def unsubscribe(self, ch, q):
        with self.lock:
            s = self.subs.get(ch)
            if s:
                s.discard(q)
                if not s: del self.subs[ch]
    def publish(self, ch, event, data):
        msg = f"event: {event}\ndata: {json.dumps(data, ensure_ascii=False)}\n\n".encode()
        with self.lock: subs = list(self.subs.get(ch, ()))
        n = 0
        for q in subs:
            try: q.put_nowait(msg); n += 1
            except queue.Full: pass
        return n
    def count(self, ch):
        with self.lock: return len(self.subs.get(ch, ()))

class Guard:
    """Blocca un indirizzo dopo troppi tentativi con chiave sbagliata."""
    def __init__(self, limit=10, window=600):
        self.lock = threading.Lock(); self.fails = {}; self.limit = limit; self.window = window
    def blocked(self, ip):
        now = time.time()
        with self.lock:
            f = [t for t in self.fails.get(ip, []) if now - t < self.window]
            self.fails[ip] = f
            return len(f) >= self.limit
    def fail(self, ip):
        with self.lock: self.fails.setdefault(ip, []).append(time.time())


class CFAccess:
    """Verifica i token JWT (RS256) di Cloudflare Access, senza librerie esterne."""
    DIGEST = bytes.fromhex('3031300d060960864801650304020105000420')  # DigestInfo SHA-256
    def __init__(self, team, aud, allowed):
        team = team.strip().rstrip('/')
        if not team.startswith('https://'):
            team = 'https://' + (team if '.' in team else team + '.cloudflareaccess.com')
        self.iss = team; self.aud = aud.strip()
        self.allowed = {a.strip().lower() for a in allowed if a.strip()}
        self.lock = threading.Lock(); self.keys = {}; self.fetched = 0
    @staticmethod
    def b64(s): return base64.urlsafe_b64decode(s + '=' * (-len(s) % 4))
    def refresh(self, force=False):
        with self.lock:
            if not force and time.time() - self.fetched < 3600 and self.keys: return
            if force and time.time() - self.fetched < 30: return
            self.fetched = time.time()
        try:
            with urllib.request.urlopen(self.iss + '/cdn-cgi/access/certs', timeout=10) as r:
                d = json.loads(r.read())
            keys = {k['kid']: (int.from_bytes(self.b64(k['n']), 'big'), int.from_bytes(self.b64(k['e']), 'big'))
                    for k in d.get('keys', []) if k.get('kty') == 'RSA'}
            with self.lock: self.keys = keys
        except Exception as e:
            print('Cloudflare Access: impossibile leggere le chiavi pubbliche:', e, file=sys.stderr, flush=True)
    def verify(self, token):
        try:
            h64, p64, s64 = token.split('.')
            head = json.loads(self.b64(h64)); claims = json.loads(self.b64(p64)); sig = self.b64(s64)
        except Exception: return None
        if head.get('alg') != 'RS256': return None
        self.refresh()
        key = self.keys.get(head.get('kid'))
        if key is None:
            self.refresh(force=True); key = self.keys.get(head.get('kid'))
            if key is None: return None
        n, e = key; k = (n.bit_length() + 7) // 8
        if len(sig) != k: return None
        m = pow(int.from_bytes(sig, 'big'), e, n).to_bytes(k, 'big')
        hsh = hashlib.sha256((h64 + '.' + p64).encode()).digest()
        expected = b'\x00\x01' + b'\xff' * (k - 3 - len(self.DIGEST) - len(hsh)) + b'\x00' + self.DIGEST + hsh
        if not hmac.compare_digest(m, expected): return None
        now = time.time()
        aud = claims.get('aud'); aud = aud if isinstance(aud, list) else [aud]
        if self.aud not in aud or claims.get('iss') != self.iss: return None
        if claims.get('exp', 0) < now - 30 or claims.get('nbf', 0) > now + 30: return None
        return claims
    def who(self, claims):
        return (claims.get('email') or claims.get('common_name') or '').lower()
    def may_send(self, claims):
        return bool(claims) and self.who(claims) in self.allowed

def load_key(path):
    k = os.environ.get('SCHELETRO_API_KEY')
    if k: return k.strip()
    path = os.path.expanduser(path)
    if os.path.exists(path):
        return open(path).read().strip()
    k = secrets.token_urlsafe(32)
    old = os.umask(0o077)
    try:
        with open(path, 'w') as f: f.write(k + '\n')
    finally: os.umask(old)
    print(f"Nuova chiave API creata in {path}:\n\n  {k}\n\nUsala nel terminale con  export SCHELETRO_API_KEY={k}\n", flush=True)
    return k

def make_handler(args, hub, guard, api_key, view_key, cfa=None):
    origins = set(o.rstrip('/') for o in (args.origine or []))

    class H(SimpleHTTPRequestHandler):
        server_version = 'Scheletro3D'
        sys_version = ''
        def __init__(self, *a, **kw): super().__init__(*a, directory=args.cartella, **kw)

        # -------- utilità --------
        def ip(self):
            if args.proxy:
                xf = self.headers.get('X-Forwarded-For')
                if xf: return xf.split(',')[0].strip()
            return self.client_address[0]
        def cors(self):
            o = (self.headers.get('Origin') or '').rstrip('/')
            if o and ('*' in origins or o in origins):
                self.send_header('Access-Control-Allow-Origin', o)
                self.send_header('Vary', 'Origin')
        def reply(self, code, obj):
            body = json.dumps(obj, ensure_ascii=False).encode()
            self.send_response(code)
            self.send_header('Content-Type', 'application/json; charset=utf-8')
            self.send_header('Content-Length', str(len(body)))
            self.send_header('Cache-Control', 'no-store')
            self.cors(); self.end_headers(); self.wfile.write(body)
        def body(self):
            n = int(self.headers.get('Content-Length') or 0)
            if n > MAX_BODY: return None
            return self.rfile.read(n) if n else b''
        def access(self):
            """Con Cloudflare Access attivo: il token deve esserci ed essere valido."""
            if not cfa: self.claims = None; return True
            self.claims = cfa.verify(self.headers.get('Cf-Access-Jwt-Assertion') or '')
            if self.claims: return True
            if self.path.startswith('/api/'): self.reply(403, {'errore': 'accesso non autorizzato da Cloudflare Access'})
            else: self.send_error(403, 'Accesso tramite Cloudflare Access richiesto')
            return False
        def auth(self):
            ip = self.ip()
            if guard.blocked(ip): self.reply(429, {'errore': 'troppi tentativi, riprova più tardi'}); return False
            if cfa and cfa.may_send(self.claims): return True
            h = self.headers.get('Authorization') or ''
            tok = h[7:].strip() if h.lower().startswith('bearer ') else ''
            if tok and api_key and hmac.compare_digest(tok.encode(), api_key.encode()): return True
            guard.fail(ip); self.log_message('chiave API errata da %s', ip)
            self.reply(401, {'errore': 'chiave API mancante o errata'}); return False
        def viewer_ok(self, qs):
            if not view_key: return True
            t = (qs.get('t') or [''])[0]
            return bool(t) and hmac.compare_digest(t.encode(), view_key.encode())
        def route(self):
            u = urlparse(self.path)
            m = re.match(r'^/api/canali/([^/]+)/([a-z]+)$', u.path)
            return (m.group(1), m.group(2), parse_qs(u.query)) if m else (None, None, None)

        # -------- file statici: niente file nascosti né sorgenti del server --------
        def send_head(self):
            p = urlparse(self.path).path
            if any(seg.startswith('.') for seg in p.split('/') if seg) or p.endswith('.py'):
                self.send_error(404); return None
            return super().send_head()
        def do_HEAD(self):
            if not self.access(): return
            return super().do_HEAD()
        def end_headers(self):
            if not self.path.startswith('/api/'):
                self.send_header('X-Content-Type-Options', 'nosniff')
            super().end_headers()

        def do_OPTIONS(self):
            self.send_response(204); self.cors()
            self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
            self.send_header('Access-Control-Allow-Headers', 'Content-Type, Authorization')
            self.send_header('Access-Control-Max-Age', '600'); self.end_headers()

        def do_GET(self):
            if not self.access(): return
            ch, act, qs = self.route()
            if ch is None:
                if self.path.startswith('/api/'): return self.reply(404, {'errore': 'percorso sconosciuto'})
                return super().do_GET()
            if not CH_RE.match(ch): return self.reply(400, {'errore': 'nome del canale non valido'})
            if act == 'stato':
                if not self.auth(): return
                return self.reply(200, {'canale': ch, 'pagine_collegate': hub.count(ch)})
            if act != 'eventi': return self.reply(404, {'errore': 'percorso sconosciuto'})
            if not self.viewer_ok(qs): return self.reply(403, {'errore': 'chiave di visione errata'})
            q = hub.subscribe(ch)
            if q is None: return self.reply(503, {'errore': 'troppe pagine collegate a questo canale'})
            self.send_response(200)
            self.send_header('Content-Type', 'text/event-stream; charset=utf-8')
            self.send_header('Cache-Control', 'no-store'); self.send_header('X-Accel-Buffering', 'no')
            self.cors(); self.end_headers()
            self.log_message('pagina collegata al canale %s (%d)', ch, hub.count(ch))
            try:
                self.wfile.write(b'retry: 3000\n: collegato\n\n'); self.wfile.flush()
                while True:
                    try: msg = q.get(timeout=15)
                    except queue.Empty: msg = b': ping\n\n'
                    self.wfile.write(msg); self.wfile.flush()
            except (BrokenPipeError, ConnectionResetError, OSError):
                pass
            finally:
                hub.unsubscribe(ch, q)
                self.log_message('pagina scollegata dal canale %s', ch)

        def do_POST(self):
            if not self.access(): return
            ch, act, qs = self.route()
            if ch is None: return self.reply(404, {'errore': 'percorso sconosciuto'})
            if not CH_RE.match(ch): return self.reply(400, {'errore': 'nome del canale non valido'})
            if act == 'esito':                       # arriva dalla pagina
                if not self.viewer_ok(qs): return self.reply(403, {'errore': 'chiave di visione errata'})
                raw = self.body()
                if raw is None: return self.reply(413, {'errore': 'troppo grande'})
                try: d = json.loads(raw or b'{}')
                except ValueError: return self.reply(400, {'errore': 'JSON non valido'})
                with hub.lock: p = hub.pending.get(str(d.get('id')))
                if p and p[2] == ch and not p[0].is_set():
                    p[1] = {k: d.get(k) for k in ('ok', 'fermato', 'errori')}; p[0].set()
                return self.reply(200, {'ok': True})
            if not self.auth(): return
            if act == 'ferma':
                return self.reply(200, {'consegnato': hub.publish(ch, 'stop', {})})
            if act != 'esegui': return self.reply(404, {'errore': 'percorso sconosciuto'})
            raw = self.body()
            if raw is None: return self.reply(413, {'errore': f'script troppo lungo (massimo {MAX_BODY // 1024} KB)'})
            text = raw.decode('utf-8', 'replace')
            if (self.headers.get('Content-Type') or '').startswith('application/json'):
                try: text = str(json.loads(text).get('testo', ''))
                except (ValueError, AttributeError): return self.reply(400, {'errore': 'JSON non valido'})
            if not text.strip(): return self.reply(400, {'errore': 'script vuoto'})
            rid = uuid.uuid4().hex[:12]
            wait = 0
            try: wait = min(float((qs.get('attendi') or ['0'])[0]), MAX_WAIT)
            except ValueError: pass
            ev = threading.Event()
            if wait > 0:
                with hub.lock: hub.pending[rid] = [ev, None, ch]
            n = hub.publish(ch, 'script', {'id': rid, 'testo': text})
            self.log_message('script %s (%d righe) inviato da %s al canale %s: %d pagine', rid, text.count('\n') + 1, (cfa.who(self.claims) if cfa and self.claims else '') or self.ip(), ch, n)
            out = {'id': rid, 'consegnato': n}
            if wait > 0:
                if n: ev.wait(wait)
                with hub.lock: p = hub.pending.pop(rid, None)
                out['esito'] = p[1] if p and p[1] is not None else None
                if n and out['esito'] is None: out['nota'] = 'nessun esito entro il tempo di attesa'
            return self.reply(200 if n else 404, out if n else {**out, 'errore': 'nessuna pagina collegata al canale'})
    return H

def main():
    ap = argparse.ArgumentParser(description='Scheletro 3D: sito + telecomando')
    ap.add_argument('--cartella', default=os.path.dirname(os.path.abspath(__file__)), help='cartella del sito (index.html)')
    ap.add_argument('--host', default='127.0.0.1', help='indirizzo di ascolto (predefinito 127.0.0.1, dietro un proxy)')
    ap.add_argument('--porta', type=int, default=8080)
    ap.add_argument('--file-chiave', default='~/.scheletro_api_key')
    ap.add_argument('--origine', action='append', help='origine del sito se servito altrove, es. https://miosito.org (ripetibile)')
    ap.add_argument('--proxy', action='store_true', help='fidati di X-Forwarded-For (solo dietro un proxy)')
    ap.add_argument('--cf-team', help='Cloudflare Access: nome del team (es. miateam) o https://miateam.cloudflareaccess.com')
    ap.add_argument('--cf-aud', help="Cloudflare Access: Application Audience (AUD) tag dell'applicazione")
    ap.add_argument('--cf-autorizzati', default='', help='email e Client ID dei token di servizio che possono inviare script, separati da virgole')
    ap.add_argument('--senza-chiave', action='store_true', help='con Cloudflare Access: non usare affatto la chiave API')
    args = ap.parse_args()
    cfa = None
    if args.cf_team or args.cf_aud:
        if not (args.cf_team and args.cf_aud): sys.exit('Per Cloudflare Access servono sia --cf-team sia --cf-aud.')
        cfa = CFAccess(args.cf_team, args.cf_aud, args.cf_autorizzati.split(','))
        cfa.refresh()
        if not cfa.keys: print('Attenzione: chiavi di Cloudflare Access non ancora disponibili, riprovo alla prima richiesta.', flush=True)
    if args.senza_chiave and not cfa: sys.exit('--senza-chiave si può usare solo con Cloudflare Access.')
    api_key = None if args.senza_chiave else load_key(args.file_chiave)
    if api_key and len(api_key) < 24: sys.exit('La chiave API deve essere lunga almeno 24 caratteri.')
    view_key = os.environ.get('SCHELETRO_VIEW_KEY', '').strip() or None
    hub, guard = Hub(), Guard()
    srv = ThreadingHTTPServer((args.host, args.porta), make_handler(args, hub, guard, api_key, view_key, cfa))
    srv.daemon_threads = True
    print(f'Scheletro 3D su http://{args.host}:{args.porta}/  (sito: {args.cartella})'
          + ('  · chiave di visione attiva' if view_key else '')
          + (f'  · Cloudflare Access ({cfa.iss}), autorizzati a inviare: {", ".join(sorted(cfa.allowed)) or "nessuno (serve la chiave API)"}' if cfa else ''), flush=True)
    try: srv.serve_forever()
    except KeyboardInterrupt: pass

if __name__ == '__main__':
    main()
