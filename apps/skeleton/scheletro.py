#!/usr/bin/env python3
"""
Telecomando da terminale per Scheletro 3D.

  export SCHELETRO_URL=https://scheletro.miosito.org
  export SCHELETRO_CANALE=aula1
  export SCHELETRO_API_KEY=...            # la chiave del server
  # con Cloudflare Access, token di servizio (al posto o in aggiunta alla chiave):
  export SCHELETRO_CF_ID=...xxxx.access   SCHELETRO_CF_SECRET=...

  python3 scheletro.py esegui presentazione.txt    # invia uno script e aspetta l'esito
  python3 scheletro.py esegui - < script.txt       # da standard input
  python3 scheletro.py comando "inquadra il cranio"
  python3 scheletro.py ferma
  python3 scheletro.py stato
  python3 scheletro.py shell                       # una riga alla volta
"""
import argparse, json, os, sys, urllib.request, urllib.error
from urllib.parse import urlparse

def call(a, path, data=None, wait=0):
    url = a.url.rstrip('/') + f'/api/canali/{a.canale}/{path}' + (f'?attendi={wait}' if wait else '')
    h = {'Content-Type': 'text/plain; charset=utf-8', 'User-Agent': 'scheletro-telecomando/1'}
    if a.chiave: h['Authorization'] = 'Bearer ' + a.chiave
    if a.cf_id and a.cf_secret: h['CF-Access-Client-Id'] = a.cf_id; h['CF-Access-Client-Secret'] = a.cf_secret
    req = urllib.request.Request(url, data=data, method='POST' if data is not None else 'GET', headers=h)
    try:
        with urllib.request.urlopen(req, timeout=(wait or 0) + 30) as r:
            raw = r.read() or b'{}'
            try: return r.status, json.loads(raw)
            except ValueError:
                return 403, {'errore': 'risposta non valida: probabilmente la pagina di login di Cloudflare Access. Controlla il token di servizio e la policy Service Auth.'}
    except urllib.error.HTTPError as e:
        raw = e.read() or b'{}'
        try: return e.code, json.loads(raw)
        except ValueError:
            hint = ' (Cloudflare Access ha rifiutato la richiesta: controlla il token di servizio e la policy Service Auth)' if e.code in (302, 401, 403) else ''
            return e.code, {'errore': f'{e.code} {e.reason}{hint}'}
    except urllib.error.URLError as e:
        return 0, {'errore': f'server non raggiungibile: {e.reason}'}

def show(code, d):
    if code != 200:
        print('✗', d.get('errore', code), file=sys.stderr); return False
    e = d.get('esito')
    if e is None:
        print(f"✓ inviato a {d.get('consegnato', 0)} pagine" + (f" ({d['nota']})" if d.get('nota') else '')); return True
    if e.get('ok'): print('✓ eseguito'); return True
    print('■ fermato' if e.get('fermato') else '⚠ eseguito con errori')
    for x in e.get('errori') or []:
        print(f"  riga {x.get('riga')}: {x.get('testo', '')}  ← {x.get('errore')}")
    return False

def main():
    ap = argparse.ArgumentParser(description='Telecomando per Scheletro 3D')
    ap.add_argument('azione', choices=['esegui', 'comando', 'ferma', 'stato', 'shell'])
    ap.add_argument('arg', nargs='?')
    ap.add_argument('--url', default=os.environ.get('SCHELETRO_URL'))
    ap.add_argument('--canale', default=os.environ.get('SCHELETRO_CANALE', 'aula'))
    ap.add_argument('--chiave', default=os.environ.get('SCHELETRO_API_KEY'))
    ap.add_argument('--cf-id', default=os.environ.get('SCHELETRO_CF_ID'), help='Client ID del token di servizio Cloudflare Access')
    ap.add_argument('--cf-secret', default=os.environ.get('SCHELETRO_CF_SECRET'), help='Client Secret del token di servizio')
    ap.add_argument('--attendi', type=float, default=600, help="secondi massimi di attesa dell'esito (0 = non aspettare)")
    ap.add_argument('--insicuro', action='store_true', help='permetti http verso un host diverso da localhost')
    a = ap.parse_args()
    if not a.url or not (a.chiave or (a.cf_id and a.cf_secret)):
        sys.exit('Servono --url e una chiave: --chiave (SCHELETRO_API_KEY) o il token di servizio --cf-id/--cf-secret.')
    u = urlparse(a.url)
    if u.scheme != 'https' and u.hostname not in ('localhost', '127.0.0.1', '::1') and not a.insicuro:
        sys.exit('Usa un indirizzo https: con http la chiave viaggerebbe in chiaro (oppure --insicuro).')
    if a.azione == 'stato':
        c, d = call(a, 'stato'); print(d if c != 200 else f"canale {d['canale']}: {d['pagine_collegate']} pagine collegate"); return
    if a.azione == 'ferma':
        sys.exit(0 if show(*call(a, 'ferma', b'')) else 1)
    if a.azione in ('esegui', 'comando'):
        if not a.arg: sys.exit('Indica il file dello script (o - per lo standard input) o il comando.')
        text = a.arg if a.azione == 'comando' else (sys.stdin.read() if a.arg == '-' else open(a.arg, encoding='utf-8').read())
        sys.exit(0 if show(*call(a, 'esegui', text.encode('utf-8'), a.attendi)) else 1)
    print(f'Canale {a.canale} su {a.url}. Una riga per volta; riga vuota o Ctrl+D per uscire.')
    while True:
        try: line = input('scheletro> ')
        except EOFError: print(); break
        if not line.strip(): break
        show(*call(a, 'esegui', line.encode('utf-8'), 120))

if __name__ == '__main__':
    main()
