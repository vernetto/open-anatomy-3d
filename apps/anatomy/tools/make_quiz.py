#!/usr/bin/env python3
"""Genera q01.js…q13.js da tools/quiz_it.json + tools/en/NN.json (+ tools/fix.json opzionale).
fix.json: {"L": {"i": {"it": {"j": testo}, "en": {"j": testo}}}} sostituisce singole opzioni (distrattori più lunghi)."""
import json, os
D = os.path.dirname(os.path.abspath(__file__))
it = json.load(open(os.path.join(D, 'quiz_it.json')))
fx = json.load(open(os.path.join(D, 'fix.json'))) if os.path.exists(os.path.join(D, 'fix.json')) else {}
for n in range(1, 14):
    L = str(n); en = json.load(open(os.path.join(D, 'en', '%02d.json' % n)))
    assert len(it[L]) == 20 and len(en) == 20, (L, len(it[L]), len(en))
    out = []
    for i, (a, b) in enumerate(zip(it[L], en)):
        assert len(a['o']) == 4 and len(b) == 6, (L, i)
        oi, oe = a['o'], b[1:5]
        f = fx.get(L, {}).get(str(i))
        if f:
            oi, oe = list(oi), list(oe)
            for j, t in f.get('it', {}).items(): oi[int(j)] = t
            for j, t in f.get('en', {}).items(): oe[int(j)] = t
        out.append({'q': [a['q'], b[0]], 'o': [[x, y] for x, y in zip(oi, oe)], 'c': a['c'], 'f': [a['f'], b[5]]})
    with open(os.path.join(D, '..', 'q%02d.js' % n), 'w') as fh:
        fh.write('QZ(%d,%s);\n' % (n, json.dumps(out, ensure_ascii=False, indent=0)))
print('ok')
