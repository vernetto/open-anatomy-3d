#!/usr/bin/env python3
"""Genera js/photos.js (immagini incorporate come data URI) da img/materiali/ e crediti.json.
Uso: python3 tools/build-photos.py"""
import base64, json, os
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
d = os.path.join(root, 'img', 'materiali')
cred = json.load(open(os.path.join(d, 'crediti.json'), encoding='utf8'))
mime = {'.webp': 'image/webp', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg'}
out, cache = {}, {}
for k, c in cred.items():
    f = c['file']
    if f not in cache:
        raw = open(os.path.join(d, f), 'rb').read()
        cache[f] = f"data:{mime[os.path.splitext(f)[1]]};base64,{base64.b64encode(raw).decode()}"
    out[k] = {'file': f, **{x: c[x] for x in ('author', 'license', 'source', 'title', 'illustration') if x in c}}
js = ('/* Generato da tools/build-photos.py: non modificare a mano. Crediti in ATTRIBUTION.md. */\n'
      'window.VAP = window.VAP || {};\nVAP.photoData = ' + json.dumps(cache) + ';\nVAP.photos = ' + json.dumps(out, ensure_ascii=False) + ';\n'
      'for (const k in VAP.photos) VAP.photos[k].src = VAP.photoData[VAP.photos[k].file];\n')
open(os.path.join(root, 'js', 'photos.js'), 'w', encoding='utf8').write(js)
print(f'js/photos.js: {len(out)} immagini, {len(js) // 1024} KB')
