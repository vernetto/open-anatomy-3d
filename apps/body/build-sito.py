#!/usr/bin/env python3
"""Crea la pagina unica per il sito da una cartella corpo-umano-3d/ estratta dallo zip:
incorpora app.js e ai.js e tutti i dati (json, glb, esempi); uno shim di fetch() li serve dalla pagina.
Uso: python3 build-sito.py <cartella corpo-umano-3d> <file html di uscita>"""
import sys, os, base64, json
src, out = sys.argv[1], sys.argv[2]
t = open(os.path.join(src, 'index.html'), encoding='utf-8').read()

def sub(old, new):
    global t
    if t.count(old) != 1:
        sys.exit(f'Punto da modificare non trovato (o non unico): {old[:80]}')
    t = t.replace(old, new)

def code(name):
    return open(os.path.join(src, name), encoding='utf-8').read().replace('</script', '<\\/script')

files = sorted(f for f in os.listdir(src) if f.endswith('.json'))  # corpo, descrizioni (+ _en), i18n_en (dal 2026-12-07)
files += ['lezioni/' + f for f in sorted(os.listdir(os.path.join(src, 'lezioni'))) if f.endswith('.json')]
files += ['esempi/' + f for f in sorted(os.listdir(os.path.join(src, 'esempi'))) if f.endswith('.txt')]
files += sorted(f for f in os.listdir(src) if f.endswith('.glb'))
E, blocks = {}, []
for i, f in enumerate(files):
    p = os.path.join(src, f)
    if f.endswith('.glb'):
        data, typ, b64 = base64.b64encode(open(p, 'rb').read()).decode(), 'application/octet-stream', True
    else:
        data = open(p, encoding='utf-8').read().replace('</', '<\\/')
        typ, b64 = ('application/json' if f.endswith('.json') else 'text/plain'), False
    E[f] = [f'emb-{i}', typ, b64]
    blocks.append(f'<script type="text/plain" id="emb-{i}">{data}</script>')

shim = """<script>
/* file incorporati: fetch() dei percorsi relativi li legge dalla pagina */
(()=>{const E=%s,F=window.fetch.bind(window),C={};
window.fetch=function(u,o){let k=typeof u==='string'?u:(u&&u.url)||'';try{const a=new URL(k,location.href),b=new URL('.',location.href);if(a.origin===b.origin&&a.pathname.startsWith(b.pathname))k=decodeURIComponent(a.pathname.slice(b.pathname.length));}catch(e){}
const e=E[k];if(!e)return F(u,o);if(!C[k]){const s=document.getElementById(e[0]).textContent;if(e[2]){const bin=atob(s.trim()),n=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)n[i]=bin.charCodeAt(i);C[k]=n;}else C[k]=s;}
return Promise.resolve(new Response(C[k],{status:200,headers:{'Content-Type':e[1]}}));};})();
</script>""" % json.dumps(E)

if os.path.exists(os.path.join(src, 'i18n.js')):
    # i18n.js legge il dizionario appena caricato: dati e shim devono venire prima
    sub('<script src="i18n.js" data-dict="i18n_en.json"></script>',
        '\n'.join(blocks) + '\n' + shim + '\n<script data-dict="i18n_en.json">' + code('i18n.js') + '</script>')
    sub('<script src="ai.js"></script>', '<script>' + code('ai.js') + '</script>')
else:
    sub('<script src="ai.js"></script>', '\n'.join(blocks) + '\n' + shim + '\n<script>' + code('ai.js') + '</script>')
# voce: tra le voci italiane del browser preferisce le più naturali (Edge "Natural"/"Online", Google, Safari premium)
VOICE_OLD = "return v.filter(x=>/^it/i.test(x.lang)); }"
VOICE_NEW = ("const q=x=>(/natural/i.test(x.name)?8:0)+(/online|google|premium|enhanced|siri/i.test(x.name)?4:0)+(x.localService===false?2:0)+(/^it[-_]IT/i.test(x.lang)?1:0);"
             " return v.filter(x=>/^it/i.test(x.lang)).map((x,i)=>[x,q(x),i]).sort((a,b)=>b[1]-a[1]||a[2]-b[2]).map(a=>a[0]); }")
app = code('app.js')
VOICE_OLD2 = "const r=v.filter(x=>L.test(x.lang)); return EN?r.sort((a,b)=>(/en-GB/i.test(b.lang)-/en-GB/i.test(a.lang))):r; }"
VOICE_NEW2 = ("const r=v.filter(x=>L.test(x.lang)); const q=x=>(/natural/i.test(x.name)?8:0)+(/online|google|premium|enhanced|siri/i.test(x.name)?4:0)+(x.localService===false?2:0)+((EN?/en-GB/i:/^it[-_]IT/i).test(x.lang)?1:0);"
              " return r.map((x,i)=>[x,q(x),i]).sort((a,b)=>b[1]-a[1]||a[2]-b[2]).map(a=>a[0]); }")
if app.count(VOICE_OLD) == 1: app = app.replace(VOICE_OLD, VOICE_NEW)
elif app.count(VOICE_OLD2) == 1: app = app.replace(VOICE_OLD2, VOICE_NEW2)
else: print('attenzione: scelta della voce non modificata (codice cambiato)')
sub('<script type="module" src="app.js"></script>', '<script type="module">' + app + '</script>')
open(out, 'w', encoding='utf-8').write(t)
print('scritto', out, os.path.getsize(out), 'byte')
