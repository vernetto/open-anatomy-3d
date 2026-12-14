#!/usr/bin/env python3
"""Disegna le illustrazioni SVG delle fasi 2–4 (tipi di catetere, lunghezze, materiali, posizioni, tecnica di
disinfezione) in img/illustrazioni/. Stile piatto, senza testo (le didascalie sono nell'interfaccia, tradotte).
Uso: python3 tools/draw-illustrations.py   poi   python3 tools/build-photos.py"""
import math, os

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
out = os.path.join(root, 'img', 'illustrazioni')
os.makedirs(out, exist_ok=True)

BG = '#f4f7f9'
LATEX, LATEX_D = '#e6c77e', '#b38f3e'
BALLOON = '#9fd0ff'
GOWN, GOWN_FAR, SKIN = '#4f7fa3', '#9dbad1', '#e9b99a'
BED, BED_D = '#d5dee3', '#a9b7bf'


def svg(name, body, w=360, h=200):
    s = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}"><rect width="{w}" height="{h}" fill="{BG}"/>{body}</svg>\n'
    open(os.path.join(out, name + '.svg'), 'w', encoding='utf8').write(s)


def tube(d, color=LATEX, edge=LATEX_D, w=11):
    """tubo: contorno scuro più largo sotto, colore sopra"""
    return (f'<path d="{d}" fill="none" stroke="{edge}" stroke-width="{w + 3}" stroke-linecap="round" stroke-linejoin="round"/>'
            f'<path d="{d}" fill="none" stroke="{color}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>')


def funnel(x, y, color, ang=0, big=True):
    """imbuto/raccordo all'estremità di un ramo, orientato verso destra (ruotato di ang gradi)"""
    L, h1, h2 = (34, 7, 12) if big else (20, 5, 7)
    return (f'<g transform="translate({x} {y}) rotate({ang})"><path d="M0 {-h1} L{L} {-h2} Q{L + 4} 0 {L} {h2} L0 {h1} Z" '
            f'fill="{color}" stroke="#00000033" stroke-width="1.5"/></g>')


def eyes(x, y):
    return f'<ellipse cx="{x}" cy="{y - 1}" rx="5" ry="2.6" fill="#7a5a20" opacity=".55"/>'


# ---------------- tipi di catetere ----------------
def foley(name, arms, curved=False, balloon=True):
    tip = 'M40 104 Q24 104 22 84' if curved else 'M28 104'
    body = tube(f'{tip} L{"40 104" if curved else "28 104"} H236')
    if curved:
        body = tube('M24 80 Q26 104 46 104 H236')
    body += eyes(56, 104)
    if balloon:
        body += f'<ellipse cx="78" cy="104" rx="22" ry="17" fill="{BALLOON}" stroke="#5c9fd6" stroke-width="2" opacity=".9"/>'
    # biforcazione
    paths = {'drain': ('M236 104 C262 104 270 96 296 90', 300, 90, '#f0a500', -12, True),
             'balloon': ('M236 104 C258 104 266 118 290 128', 293, 129, '#ffffff', 22, False),
             'irrig': ('M236 104 C256 104 262 78 282 66', 285, 64, '#5fb37a', -40, False)}
    for a in arms:
        d, fx, fy, col, ang, big = paths[a]
        body += tube(d) + funnel(fx, fy, col, ang, big)
    if 'balloon' in arms:
        body += '<circle cx="303" cy="133" r="5" fill="#2e9e4b"/>'   # valvola
    if curved:
        body += '<circle cx="320" cy="80" r="3.5" fill="#2b2f33"/>'  # segno di orientamento della punta
    svg(name, body)


foley('cat_foley2', ['drain', 'balloon'])
foley('cat_foley3', ['drain', 'balloon', 'irrig'])
foley('cat_tiemann', ['drain', 'balloon'], curved=True)
# Nelaton: dritto, senza palloncino, due fori, un solo raccordo
svg('cat_nelaton', tube('M28 104 H280') + eyes(46, 104) + eyes(70, 104) + funnel(282, 104, '#f0a500', 0, True))


# ---------------- lunghezze (in scala: 6 px per cm) ----------------
def length_svg(name, cm, color):
    x0, y = 30, 100
    px = cm * 6.6
    ticks = ''.join(f'<path d="M{x0 + c * 6.6} 132 v{8 if c % 10 == 0 else 4}" stroke="#7d8b93" stroke-width="1.5"/>' for c in range(0, 46, 5))
    body = (f'<path d="M{x0} 132 H{x0 + 45 * 6.6}" stroke="#7d8b93" stroke-width="1.5"/>' + ticks +
            tube(f'M{x0} {y} H{x0 + px - 28}', w=8) + funnel(x0 + px - 30, y, color, 0, True))
    svg(name, body)


length_svg('len_female', 22, '#f0a500')
length_svg('len_male', 41, '#f0a500')


# ---------------- materiali: tratto di catetere con l'aspetto del materiale ----------------
def material(name, color, edge, gloss=None, clear=False, rigid=False):
    d = 'M40 100 H320' if rigid else 'M40 112 C110 70 200 140 320 92'
    body = tube(d, color, edge, w=22)
    if clear:
        body += f'<path d="{d}" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity=".7"/>'
    if gloss:
        body += f'<path d="{d}" fill="none" stroke="{gloss}" stroke-width="30" stroke-linecap="round" opacity=".28"/>'
        body += f'<path d="{d}" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity=".9" transform="translate(0 -6)"/>'
    svg(name, body)


material('mat_latex_sil', '#e2bf6f', '#a98636')
material('mat_hydrogel', '#e2bf6f', '#a98636', gloss='#7cc4ff')
material('mat_silicone', '#f3f6f7', '#9aa9b1', clear=True)
material('mat_pvc', '#e3f0f7', '#86a4b5', clear=True, rigid=True)


# ---------------- posizioni della persona (vista laterale, testa a sinistra) ----------------
def limb(pts, color=GOWN, w=17):
    d = 'M' + ' L'.join(f'{x} {y}' for x, y in pts)
    return f'<path d="{d}" fill="none" stroke="{color}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>'


def head(x, y, face=None):
    s = f'<circle cx="{x}" cy="{y}" r="12" fill="{SKIN}"/>'
    if face:   # naso: indica dove guarda il viso
        fx, fy = face
        s += f'<circle cx="{x + fx * 11}" cy="{y + fy * 11}" r="3.2" fill="{SKIN}" stroke="#c8906f" stroke-width="1"/>'
    return s


def bed(top=132, x0=24, x1=336):
    return (f'<rect x="{x0}" y="{top}" width="{x1 - x0}" height="14" rx="4" fill="{BED}" stroke="{BED_D}" stroke-width="1.5"/>'
            f'<rect x="{x0 + 14}" y="{top + 14}" width="7" height="30" fill="{BED_D}"/><rect x="{x1 - 21}" y="{top + 14}" width="7" height="30" fill="{BED_D}"/>'
            f'<rect x="{x0 + 6}" y="{top - 9}" width="54" height="10" rx="5" fill="#ffffff" stroke="{BED_D}"/>')


y0 = 118   # asse del corpo disteso
supine_straight = (limb([(176, y0), (252, y0 + 2), (318, y0 + 4)], GOWN_FAR, 15) + limb([(80, y0), (176, y0)]) +
                   limb([(176, y0 + 1), (252, y0 + 3), (322, y0 + 6)]) + limb([(92, y0 + 3), (160, y0 + 8)], GOWN_FAR, 9) + head(62, y0 - 3, (0, -1)))
svg('pos_supine', bed() + supine_straight)

dorsal = (limb([(176, y0), (236, 74), (286, y0 + 4)], GOWN_FAR, 15) + limb([(80, y0), (176, y0)]) +
          limb([(176, y0 + 1), (222, 70), (268, y0 + 4)]) + limb([(92, y0 + 3), (160, y0 + 8)], GOWN_FAR, 9) + head(62, y0 - 3, (0, -1)))
svg('pos_dorsal', bed() + dorsal)

prone = (limb([(80, y0 + 1), (176, y0 + 1)]) + limb([(176, y0 + 1), (252, y0 + 2), (318, y0 + 2)]) +
         f'<path d="M318 {y0 - 6} l10 -8" stroke="{SKIN}" stroke-width="6" stroke-linecap="round"/>' +   # piede in punta, verso il letto
         limb([(70, y0 + 6), (120, y0 + 9)], GOWN_FAR, 9) + head(62, y0 - 1, (0, 1)))
svg('pos_prone', bed() + prone)

svg('pos_trend', f'<rect x="150" y="150" width="60" height="34" rx="4" fill="{BED_D}"/>' +
    f'<g transform="rotate(-13 180 140)">{bed(132, 24, 336).split("<rect x=\"38\"")[0]}' +
    f'<rect x="30" y="123" width="54" height="10" rx="5" fill="#ffffff" stroke="{BED_D}"/>{supine_straight}</g>')

# Sims: vista dall'alto, sul fianco sinistro, gamba superiore flessa in avanti
sims = (f'<rect x="24" y="40" width="312" height="130" rx="10" fill="{BED}" stroke="{BED_D}" stroke-width="1.5"/>' +
        f'<rect x="32" y="62" width="40" height="70" rx="12" fill="#ffffff" stroke="{BED_D}"/>' +
        limb([(176, 96), (258, 92), (322, 88)], GOWN_FAR, 15) + limb([(84, 96), (176, 96)], GOWN, 22) +
        limb([(176, 100), (226, 140), (288, 134)]) + limb([(96, 104), (130, 136)], GOWN_FAR, 9) + head(62, 98, (1, 0.7)))
svg('pos_sims', sims)

sitting = (bed() + limb([(286, 124), (280, 64)], GOWN, 19) + limb([(286, 124), (332, 126), (336, 180)]) +
           limb([(282, 76), (300, 108)], GOWN_FAR, 9) + head(278, 46, (1, 0)))
svg('pos_sitting', sitting)


# ---------------- tecnica di disinfezione ----------------
def arrow(x1, y1, x2, y2, color='#2e9e4b'):
    a = math.atan2(y2 - y1, x2 - x1)
    hx, hy = x2 - 10 * math.cos(a), y2 - 10 * math.sin(a)
    p1 = (hx + 6 * math.sin(a), hy - 6 * math.cos(a)); p2 = (hx - 6 * math.sin(a), hy + 6 * math.cos(a))
    return (f'<path d="M{x1} {y1} L{hx:.1f} {hy:.1f}" stroke="{color}" stroke-width="4" stroke-linecap="round"/>'
            f'<path d="M{x2} {y2} L{p1[0]:.1f} {p1[1]:.1f} L{p2[0]:.1f} {p2[1]:.1f} Z" fill="{color}"/>')


def num(x, y, n):
    return f'<circle cx="{x}" cy="{y}" r="10" fill="#0b4f6c"/><text x="{x}" y="{y + 4.5}" font-family="sans-serif" font-size="13" font-weight="700" fill="#fff" text-anchor="middle">{n}</text>'


vulva = ('<ellipse cx="180" cy="100" rx="62" ry="86" fill="#efc2a6"/>'
         '<path d="M180 30 C150 60 146 140 180 178 C214 140 210 60 180 30Z" fill="#dc8f8f"/>'
         '<path d="M180 44 C162 70 162 132 180 166 C198 132 198 70 180 44Z" fill="#f4c6c4"/>'
         '<circle cx="180" cy="50" r="5" fill="#c96f74"/>'               # clitoride
         '<ellipse cx="180" cy="86" rx="3" ry="4" fill="#8e3f48"/>'      # meato
         '<ellipse cx="180" cy="128" rx="10" ry="16" fill="#b9646c"/>')  # orifizio vaginale
svg('ase_female', vulva + arrow(150, 54, 150, 150) + arrow(210, 54, 210, 150) + arrow(180, 62, 180, 150) +
    num(128, 54, 1) + num(232, 54, 2) + num(180, 22, 3) + '<path d="M80 30 l20 0" stroke="none"/>', 360, 200)

glans = ('<circle cx="180" cy="100" r="74" fill="#e39a97"/><circle cx="180" cy="100" r="74" fill="none" stroke="#c97b78" stroke-width="3"/>'
         '<path d="M180 92 v16" stroke="#8e3f48" stroke-width="4" stroke-linecap="round"/>')
spiral = ''
pts = []
for i in range(0, 200):
    t = i / 199 * 2.6 * math.pi
    r = 8 + t * 6.6
    pts.append((180 + r * math.cos(t - math.pi / 2), 100 + r * math.sin(t - math.pi / 2)))
spiral = '<path d="M' + ' L'.join(f'{x:.1f} {y:.1f}' for x, y in pts[:-6]) + '" fill="none" stroke="#2e9e4b" stroke-width="4" stroke-linecap="round"/>'
(xa, ya), (xb, yb) = pts[-8], pts[-1]
svg('ase_male', glans + spiral + arrow(xa, ya, xb, yb), 360, 200)

print('illustrazioni:', len(os.listdir(out)))
