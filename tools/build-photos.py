#!/usr/bin/env python3
"""Genera js/photos.js dalle immagini di img/materiali/ (foto WebP e illustrazioni SVG, con crediti.json) e dalle
illustrazioni SVG di img/illustrazioni/ (fasi 2–4, generate da tools/draw-illustrations.py).
Le immagini sono incorporate come data URI: il simulatore resta apribile con un doppio clic e la pagina unica
di tools/build-single.py non ha bisogno di file esterni.  Uso: python3 tools/build-photos.py"""
import base64, json, os
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
d = os.path.join(root, 'img', 'materiali')
cred = json.load(open(os.path.join(d, 'crediti.json'), encoding='utf8'))
mime = {'.webp': 'image/webp', '.svg': 'image/svg+xml'}
# illustrazioni delle fasi 2–4 (tools/draw-illustrations.py): la chiave è il nome del file
ill = os.path.join(root, 'img', 'illustrazioni')
for f in sorted(os.listdir(ill)) if os.path.isdir(ill) else []:
    if f.endswith('.svg'): cred[f[:-4]] = {'file': os.path.join('..', 'illustrazioni', f), 'illustration': True}
out = {}
for k, c in cred.items():
    raw = open(os.path.join(d, c['file']), 'rb').read()
    src = f"data:{mime[os.path.splitext(c['file'])[1]]};base64,{base64.b64encode(raw).decode()}"
    out[k] = {'src': src, **{x: c[x] for x in ('author', 'license', 'source', 'illustration') if x in c}}
js = ('/* Generato da tools/build-photos.py: non modificare a mano. Crediti in ATTRIBUTION.md. */\n'
      'window.VCT = window.VCT || {};\nVCT.photos = ' + json.dumps(out, ensure_ascii=False, indent=0) + ';\n')
open(os.path.join(root, 'js', 'photos.js'), 'w', encoding='utf8').write(js)
print(f'js/photos.js: {len(out)} immagini, {len(js) // 1024} KB')
