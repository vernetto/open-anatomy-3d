"""Da a.txt, b.txt, c.txt (testo unico di lezione e domande) genera apps/guide/lecture/hormones.js e apps/hormones/quiz.js.
   python3 apps/hormones/testi/gen.py     Non correggere a mano i due file generati.
   Formato, sempre "italiano | inglese":  = capitolo   zona: passo   ? domanda  + giusta  - sbagliata (tre)  ! perche', sotto il passo che la spiega."""
import re
from pathlib import Path
S = Path(__file__).parent; R = str(S.parents[2])
ch=[]; 
def two(s,w):
    p=[x.strip() for x in s.split(' | ')]
    assert len(p)==2 and all(p),(w,s); return p
for f in 'abc':
    for n,l in enumerate(open(S/f'{f}.txt'),1):
        l=l.rstrip()
        if not l: continue
        w=f'{f}:{n}'
        if l.startswith('= '): ch.append({'t':two(l[2:],w),'s':[],'q':[]})
        elif l[:2] in('? ','+ ','- ','! '):
            k,v=l[0],two(l[2:],w); c=ch[-1]
            if k=='?': c['q'].append({'q':v,'o':[],'r':len(c['s'])-1})
            elif k=='!': c['q'][-1]['f']=v; assert len(c['q'][-1]['o'])==4,w
            else:
                assert (k=='+')==(not c['q'][-1]['o']),w; c['q'][-1]['o'].append(v)
        else:
            z,v=l.split(': ',1); assert re.fullmatch(r'-|\w+',z),w; ch[-1]['s'].append((z,two(v,w)))
e=lambda s:s.replace('\\','\\\\').replace('`','\\`')
bt=lambda p:'`'+e(p[0])+'|'+e(p[1])+'`'
o="OALecture.add('hormones', 'Gli ormoni capiti davvero|Understanding hormones', `\n"
for i,c in enumerate(ch):
    o+=f"# {c['t'][0]} | {c['t'][1]}\n"
    for z,(a,b) in c['s']: o+=f"> tab=see;f={i+1};z={z}\n{e(a)}\n{e(b)}\n"
    o+="\n"
open(R+'/apps/guide/lecture/hormones.js','w').write(o.rstrip()+"\n`);\n")
q="""/* Domande: [figura, domanda, [giusta, tre sbagliate], perché, passo della lezione che la spiega], testi 'italiano|inglese'. La giusta è sempre la prima: Care.mix() rimescola. */
/* Passo: 'capitolo.passo' (tutto il passo), o 'capitolo.passo.frase', contando da 0. */
'use strict';
const QUIZ = [
"""
rows=[f"  [{i}, {bt(x['q'])}, [{', '.join(map(bt,x['o']))}], {bt(x['f'])}, '{i}.{x['r']}']" for i,c in enumerate(ch) for x in c['q']]
q+=',\n'.join(rows)+"\n].map(([l, q, o, f, r]) => ({ l, ...Care.Q(q, o), f: Care.b(f), r }));\n"
open(R+'/apps/hormones/quiz.js','w').write(q)
print(len(ch),'figure',sum(len(c['s']) for c in ch),'passi',len(rows),'domande');
for i,c in enumerate(ch): print(i+1,len(c['s']),len(c['q']),' '.join(z for z,_ in c['s'] if z!='-'), '' if len(c['q'])>=4 else '  <<<<< POCHE')
