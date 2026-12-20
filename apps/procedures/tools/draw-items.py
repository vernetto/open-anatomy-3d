#!/usr/bin/env python3
"""Disegna le illustrazioni SVG del materiale che non ha una foto libera adatta (img/materiali/*.svg)
e le aggiunge a crediti.json come illustrazioni del progetto.  Uso: python3 tools/draw-items.py"""
import json, os
D = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'img', 'materiali')
BG = '<rect width="320" height="220" fill="#f6f9fb"/>'
def syringe(x, y, L, col='#e8f0f4', fill=None, hub='#1e6fd9', needle=60, w=26, cap=None):
    s = f'<rect x="{x}" y="{y}" width="{L}" height="{w}" rx="4" fill="{col}" stroke="#8ea3ae" stroke-width="2"/>'
    if fill: s += f'<rect x="{x+L*0.45}" y="{y+3}" width="{L*0.55-3}" height="{w-6}" rx="3" fill="{fill}"/>'
    s += f'<rect x="{x-40}" y="{y+w/2-5}" width="44" height="10" fill="#c9d1d8" stroke="#8ea3ae"/><rect x="{x-50}" y="{y-6}" width="10" height="{w+12}" rx="3" fill="#8ea3ae"/>'
    for i in range(1, 8): s += f'<line x1="{x+i*L/8}" y1="{y}" x2="{x+i*L/8}" y2="{y+8}" stroke="#6d7f88"/>'
    s += f'<rect x="{x+L}" y="{y+w/2-6}" width="14" height="12" rx="2" fill="{hub}"/>'
    if needle: s += f'<line x1="{x+L+14}" y1="{y+w/2}" x2="{x+L+14+needle}" y2="{y+w/2}" stroke="#9aa6ae" stroke-width="2.5"/>'
    if cap: s += f'<rect x="{x+L+14}" y="{y+w/2-5}" width="{cap}" height="10" rx="4" fill="{hub}" opacity=".8"/>'
    return s
items = {
  'abgsyringe': BG + syringe(70, 90, 150, fill='#f3ead2', hub='#1e6fd9', needle=50) + '<text x="160" y="160" font-size="15" text-anchor="middle" font-family="Arial" fill="#1e6fd9">heparin · 1–3 ml</text>',
  'capbubble': BG + syringe(80, 90, 140, fill='#b3122a', hub='#1e6fd9', needle=0) + '<rect x="234" y="95" width="22" height="16" rx="5" fill="#1e6fd9"/><circle cx="150" cy="100" r="5" fill="#fff" stroke="#999"/>',
  'syringe5': BG + syringe(80, 95, 130, needle=0),
  'needles': BG + ''.join(f'<rect x="{40+i*80}" y="40" width="22" height="26" rx="4" fill="{c}"/><line x1="{51+i*80}" y1="66" x2="{51+i*80}" y2="{66+l}" stroke="#9aa6ae" stroke-width="3"/><text x="{51+i*80}" y="200" font-size="15" text-anchor="middle" font-family="Arial">{g}</text>' for i, (c, l, g) in enumerate([('#2e8b57', 115, '21 G · 38'), ('#1e6fd9', 80, '23 G · 25'), ('#e9b8d0', 60, '25 G · 16')])),
  'needle_draw': BG + '<rect x="140" y="30" width="40" height="40" rx="6" fill="#e5e9ec" stroke="#8ea3ae"/><rect x="146" y="70" width="28" height="18" fill="#f4c430"/><line x1="160" y1="88" x2="160" y2="190" stroke="#9aa6ae" stroke-width="5"/><text x="200" y="80" font-size="14" font-family="Arial">filter 5 µm</text><text x="200" y="100" font-size="14" font-family="Arial">18 G blunt</text>',
  'ampoule': BG + '<path d="M140 190 L140 110 C140 95 150 90 150 80 L150 60 C142 55 142 40 160 30 C178 40 178 55 170 60 L170 80 C170 90 180 95 180 110 L180 190 Z" fill="#c9a36a" opacity=".55" stroke="#8a6a3a" stroke-width="2"/><rect x="146" y="125" width="28" height="40" fill="#fff"/><text x="160" y="150" font-size="12" text-anchor="middle" font-family="Arial">2 ml</text><circle cx="160" cy="70" r="3" fill="#d62828"/>',
  'tubes': BG + ''.join(f'<rect x="{35+i*52}" y="30" width="30" height="24" rx="4" fill="{c}"/><rect x="{37+i*52}" y="52" width="26" height="140" rx="13" fill="#eef4f7" stroke="#9fb2bd"/><rect x="{39+i*52}" y="110" width="22" height="80" rx="11" fill="#a1262d" opacity=".7"/>' for i, c in enumerate(['#7cc4f0', '#d4a017', '#2e9e4b', '#8e5cc4', '#8a8f94'])),
  'tape': BG + '<circle cx="160" cy="110" r="70" fill="#f1ece0" stroke="#bdb39c" stroke-width="3"/><circle cx="160" cy="110" r="34" fill="#f6f9fb" stroke="#bdb39c" stroke-width="3"/><path d="M220 140 L300 170 L295 186 L214 156 Z" fill="#f1ece0" stroke="#bdb39c"/>',
  'plaster': BG + '<rect x="60" y="85" width="200" height="50" rx="22" fill="#e9c9a8" stroke="#b9987a" stroke-width="2"/><rect x="125" y="90" width="70" height="40" rx="6" fill="#fbf3ea"/>' + ''.join(f'<circle cx="{80+i*12}" cy="110" r="1.6" fill="#b9987a"/>' for i in range(4)) + ''.join(f'<circle cx="{208+i*12}" cy="110" r="1.6" fill="#b9987a"/>' for i in range(4)),
  'gauze': BG + '<g transform="rotate(-8 160 110)"><rect x="80" y="45" width="160" height="130" fill="#fbfbf7" stroke="#c9c6b4" stroke-width="2"/>' + ''.join(f'<line x1="{80+i*10}" y1="45" x2="{80+i*10}" y2="175" stroke="#e2dfcf"/>' for i in range(1, 16)) + ''.join(f'<line x1="80" y1="{45+i*10}" x2="240" y2="{45+i*10}" stroke="#e2dfcf"/>' for i in range(1, 13)) + '</g>',
  'towel': BG + '<ellipse cx="160" cy="125" rx="120" ry="40" fill="#cfe3ee" stroke="#8fb3c7" stroke-width="2"/><ellipse cx="160" cy="125" rx="120" ry="40" fill="none" stroke="#8fb3c7" stroke-dasharray="4 6"/><path d="M40 125 C 60 60 260 60 280 125" fill="none" stroke="#8fb3c7" stroke-width="2"/><text x="160" y="200" font-size="14" text-anchor="middle" font-family="Arial">~30°</text>',
  'ice': BG + '<rect x="70" y="60" width="180" height="110" rx="18" fill="#bfe3f6" stroke="#6fa9c9" stroke-width="2"/>' + ''.join(f'<rect x="{95+i*45}" y="{85+(i%2)*25}" width="34" height="34" rx="6" fill="#ffffff" opacity=".85"/>' for i in range(3)),
  'litmus': BG + '<rect x="60" y="60" width="40" height="120" rx="3" fill="#3d6fc4"/><rect x="120" y="60" width="40" height="120" rx="3" fill="#3d6fc4"/><rect x="180" y="60" width="40" height="120" rx="3" fill="#c94a4a"/><text x="160" y="205" font-size="14" text-anchor="middle" font-family="Arial">litmus</text>',
  'drainbag': BG + '<path d="M110 40 L210 40 L220 170 C220 190 100 190 100 170 Z" fill="#eef4f7" stroke="#8ea3ae" stroke-width="2"/><path d="M160 40 C 160 20 260 10 290 30" fill="none" stroke="#9fb2bd" stroke-width="5"/><rect x="108" y="130" width="104" height="45" fill="#cfa24a" opacity=".45"/>' + ''.join(f'<line x1="110" y1="{60+i*20}" x2="125" y2="{60+i*20}" stroke="#6d7f88"/>' for i in range(6)),
}
cred = json.load(open(os.path.join(D, 'crediti.json'), encoding='utf8'))
for k, body in items.items():
    open(os.path.join(D, k + '.svg'), 'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 220">{body}</svg>')
    cred[k] = {'file': k + '.svg', 'illustration': True}
for k in ('syringe5',): cred[k] = {'file': 'syringe5.svg', 'illustration': True}
json.dump(cred, open(os.path.join(D, 'crediti.json'), 'w', encoding='utf8'), ensure_ascii=False, indent=1)
print(len(items), 'illustrazioni')
