#!/usr/bin/env python3
"""Crea una pagina HTML unica (CSS e JS incorporati) del simulatore, per pubblicarla come file singolo
(lo chiama build.py di open-anatomy-3d per /nasogastric/). Motore 3D e foto stanno in ../procedures.
Uso: python3 tools/build-single.py <file di uscita>"""
import base64, os, re, sys

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
read = lambda p: open(os.path.join(root, p), encoding='utf8').read()
s = read('index.html')
s = re.sub(r'<link rel="stylesheet" href="([^"]+)">', lambda m: '<style>\n' + read(m.group(1)) + '</style>', s)
def js(m):
    code = read(m.group(1))
    if '</script' in code: sys.exit(m.group(1) + ': contiene </script>')
    return '<script>\n' + code + '</script>'
s = re.sub(r'<script src="([^"]+)"></script>', js, s)
MIME = {'webp': 'image/webp', 'svg': 'image/svg+xml'}
def img(m):
    return f"data:{MIME[m.group(1)]};base64," + base64.b64encode(open(os.path.join(root, m.group(0)), 'rb').read()).decode()
s = re.sub(r'\.\./procedures/img/materiali/[\w-]+\.(webp|svg)', img, s)
if '../procedures' in s.replace('../procedures (', ''): print('attenzione: resta un riferimento a ../procedures')
if re.search(r'(src|href)="(js|css)/', s): sys.exit('riferimenti esterni rimasti')
out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(root, 'dist', 'index.html')
os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True)
open(out, 'w', encoding='utf8').write(s)
print(f'{out}: {len(s.encode()) // 1024} KB')
