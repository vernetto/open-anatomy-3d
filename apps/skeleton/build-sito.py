#!/usr/bin/env python3
"""Crea la pagina unica per il sito (modello, dati e lezioni incorporati) da una cartella scheletro-3d/ estratta dallo zip.
Uso: python3 build-sito.py <cartella scheletro-3d> <file html di uscita>"""
import sys, os, base64, json
src, out = sys.argv[1], sys.argv[2]
t = open(os.path.join(src, 'index.html'), encoding='utf-8').read()

def sub(old, new):
    global t
    if t.count(old) != 1:
        sys.exit(f'Punto da modificare non trovato (o non unico): {old[:80]}')
    t = t.replace(old, new)

sub("const fp=fetch('feats.json').then(r=>r.ok?r.json():[]).catch(()=>[]);",
    "const fp=Promise.resolve(JSON.parse(document.getElementById('feats-json').textContent));")
sub("rig=await (await fetch('rig.json')).json();",
    "rig=JSON.parse(document.getElementById('rig-json').textContent);")
sub("  for(const u of ['skeleton.glb','/_blob/005d4175be6ee28d8631e133c1a97537']){",
    "  { $('#lt').textContent='Decodifico il modello anatomico…'; const r=await fetch('data:application/octet-stream;base64,'+document.getElementById('skeleton-glb').textContent.trim()); buf=await r.arrayBuffer(); }\n"
    "  if(!buf) for(const u of ['skeleton.glb']){")
# lezioni: dal 2026-12-07 anche in inglese (lezione.en.json)
if "const r=await fetch(base+(EN?'lezione.en.json':'lezione.json'));" in t:
    sub("const base=RECORDED[key]; const r=await fetch(base+(EN?'lezione.en.json':'lezione.json'));",
        "const base=RECORDED[key]; const el=document.getElementById('lez-'+key+(EN?'-en':'')); if(el){ const j=JSON.parse(el.textContent); j.base=base; return LCACHE[key]=j; } const r=await fetch(base+(EN?'lezione.en.json':'lezione.json'));")
else:
    sub("const base=RECORDED[key]; const r=await fetch(base+'lezione.json');",
        "const base=RECORDED[key]; const el=document.getElementById('lez-'+key); if(el){ const j=JSON.parse(el.textContent); j.base=base; return LCACHE[key]=j; } const r=await fetch(base+'lezione.json');")

# voce: tra le voci italiane del browser preferisce le più naturali (Edge "Natural"/"Online", Google, Safari premium)
VOICE_OLD = "return v.filter(x=>/^it/i.test(x.lang)); }"
VOICE_NEW = ("const q=x=>(/natural/i.test(x.name)?8:0)+(/online|google|premium|enhanced|siri/i.test(x.name)?4:0)+(x.localService===false?2:0)+(/^it[-_]IT/i.test(x.lang)?1:0);"
             " return v.filter(x=>/^it/i.test(x.lang)).map((x,i)=>[x,q(x),i]).sort((a,b)=>b[1]-a[1]||a[2]-b[2]).map(a=>a[0]); }")
# versione bilingue (dal 2026-12-07): stessa preferenza per le voci naturali, nella lingua scelta
VOICE_OLD2 = "const r=v.filter(x=>L.test(x.lang)); return EN?r.sort((a,b)=>(/en-GB/i.test(b.lang)-/en-GB/i.test(a.lang))):r; }"
VOICE_NEW2 = ("const r=v.filter(x=>L.test(x.lang)); const q=x=>(/natural/i.test(x.name)?8:0)+(/online|google|premium|enhanced|siri/i.test(x.name)?4:0)+(x.localService===false?2:0)+((EN?/en-GB/i:/^it[-_]IT/i).test(x.lang)?1:0);"
              " return r.map((x,i)=>[x,q(x),i]).sort((a,b)=>b[1]-a[1]||a[2]-b[2]).map(a=>a[0]); }")
if VOICE_OLD in t: sub(VOICE_OLD, VOICE_NEW)
elif VOICE_OLD2 in t: sub(VOICE_OLD2, VOICE_NEW2)
if "speechSynthesis.getVoices().find(v=>/^it/i.test(v.lang))" in t:
    sub("speechSynthesis.getVoices().find(v=>/^it/i.test(v.lang))", "itVoices()[0]")

def js(path):
    s = json.dumps(json.load(open(path, encoding='utf-8')), ensure_ascii=False, separators=(',', ':'))
    return s.replace('</', '<\\/')

blocks = [f'<script type="application/json" id="rig-json">{js(os.path.join(src,"rig.json"))}</script>',
          f'<script type="application/json" id="feats-json">{js(os.path.join(src,"feats.json"))}</script>']
lez = os.path.join(src, 'lezioni')
for k in sorted(os.listdir(lez)):
    blocks.append(f'<script type="application/json" id="lez-{k}">{js(os.path.join(lez,k,"lezione.json"))}</script>')
    if os.path.exists(os.path.join(lez, k, 'lezione.en.json')):
        blocks.append(f'<script type="application/json" id="lez-{k}-en">{js(os.path.join(lez,k,"lezione.en.json"))}</script>')
glb = base64.b64encode(open(os.path.join(src, 'skeleton.glb'), 'rb').read()).decode()
blocks.append(f'<script type="text/plain" id="skeleton-glb">{glb}</script>')
# laboratorio del ginocchio (dal 2026-12-06): metadati e modello separati, caricati solo quando serve
lab = os.path.join(src, 'lab_ginocchio.glb')
if os.path.exists(lab):
    sub("fetch('lab_ginocchio.json').then(r=>r.json())",
        "Promise.resolve(JSON.parse(document.getElementById('lab-ginocchio-json').textContent))")
    sub("L.load('lab_ginocchio.glb',res,",
        "L.load('data:model/gltf-binary;base64,'+document.getElementById('lab-ginocchio-glb').textContent.trim(),res,")
    blocks.append(f'<script type="application/json" id="lab-ginocchio-json">{js(os.path.join(src,"lab_ginocchio.json"))}</script>')
    blocks.append(f'<script type="text/plain" id="lab-ginocchio-glb">{base64.b64encode(open(lab,"rb").read()).decode()}</script>')
ai = os.path.join(src, 'ai.js')
if os.path.exists(ai):
    sub('<script src="ai.js"></script>', '<script>' + open(ai, encoding='utf-8').read().replace('</script', '<\\/script') + '</script>')
# i18n (dal 2026-12-07): dizionario inglese incorporato prima di i18n.js, che lo legge subito
i18n = os.path.join(src, 'i18n.js')
if os.path.exists(i18n):
    code = open(i18n, encoding='utf-8').read()
    F = "fetch(f).then(r=>r.ok?r.json():{}).catch(()=>({}))"
    if code.count(F) != 1:
        sys.exit('Punto da modificare non trovato in i18n.js: caricamento del dizionario')
    code = code.replace(F, "(document.getElementById('dict-'+f)?Promise.resolve(JSON.parse(document.getElementById('dict-'+f).textContent)):" + F + ")")
    d = '\n'.join(f'<script type="application/json" id="dict-{f}">{js(os.path.join(src, f))}</script>'
                  for f in sorted(os.listdir(src)) if f.startswith('i18n_') and f.endswith('.json'))
    sub('<script src="i18n.js" data-dict="i18n_en.json"></script>',
        d + '\n<script data-dict="i18n_en.json">' + code.replace('</script', '<\\/script') + '</script>')
sub('<script type="importmap">', '\n'.join(blocks) + '\n<script type="importmap">')
open(out, 'w', encoding='utf-8').write(t)
print('scritto', out, os.path.getsize(out), 'byte')
