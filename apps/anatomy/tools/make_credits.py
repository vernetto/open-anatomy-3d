#!/usr/bin/env python3
"""img/credits.json (scritto dal download da Commons) → credits.js (window.IMG)."""
import json, os
A = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
c = json.load(open(os.path.join(A, 'img', 'credits.json')))
open(os.path.join(A, 'credits.js'), 'w').write('window.IMG=' + json.dumps(c, ensure_ascii=False, separators=(',', ':')) + ';\n')
print(len(c), 'crediti')
