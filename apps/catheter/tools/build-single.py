#!/usr/bin/env python3
"""Crea una pagina HTML unica (CSS e JS incorporati) del simulatore, per pubblicarla come file singolo
(lo chiama build.py di open-anatomy-3d per /catheter/).
Uso: python3 tools/build-single.py <file di uscita>"""
import os, re, sys

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
read = lambda p: open(os.path.join(root, p), encoding='utf8').read()
s = read('index.html')
s = re.sub(r'<link rel="stylesheet" href="([^"]+)">', lambda m: '<style>\n' + read(m.group(1)) + '</style>', s)
def js(m):
    code = read(m.group(1))
    if '</script' in code: sys.exit(m.group(1) + ': contiene </script>')
    return '<script>\n' + code + '</script>'
s = re.sub(r'<script src="((?!\.\./)[^"]+)"></script>', js, s)  # ../guide/voice.js resta esterno: lo completa build.py
if re.search(r'(src|href)="(js|css)/', s): sys.exit('riferimenti esterni rimasti')
out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(root, 'dist', 'index.html')
os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True)
open(out, 'w', encoding='utf8').write(s)
print(f'{out}: {len(s.encode()) // 1024} KB')
