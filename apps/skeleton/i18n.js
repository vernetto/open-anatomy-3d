/* i18n.js — versione bilingue (italiano / English) degli atlanti 3D.
   L'app lavora sempre in italiano: in inglese, (1) i testi mostrati vengono tradotti al volo con un dizionario
   e i nomi delle strutture; (2) i comandi scritti o detti in inglese vengono convertiti nei comandi italiani. */
(function(){
'use strict';
const LS='anat3d.lang';
const qs=new URLSearchParams(location.search);
let lang=(qs.get('lang')||(()=>{ try{ return localStorage.getItem(LS); }catch(e){ return null; } })()||(navigator.language||'it')).slice(0,2).toLowerCase();
if(lang!=='en') lang='it';
const I={lang, dict:Object.create(null), names:new Map(), inv:new Map(), rules:[], words:[], cache:new Map(), rx:null, rxDirty:true, irx:null, irxDirty:true};
const me=document.currentScript; const files=(me&&me.dataset.dict||'').split(',').map(s=>s.trim()).filter(Boolean);
I.ready=lang!=='en'?Promise.resolve():Promise.all(files.map(f=>fetch(f).then(r=>r.ok?r.json():{}).catch(()=>({})))).then(ds=>{ for(const d of ds) Object.assign(I.dict,d); I.rxDirty=true; });
document.documentElement.lang=lang;

/* ---------- testi mostrati ---------- */
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const LB='(?<![\\p{L}\\p{N}])', LA='(?![\\p{L}\\p{N}])', isL=c=>/[\p{L}\p{N}]/u.test(c||'');
const alt=k=>(isL(k[0])?LB:'')+esc(k)+(isL(k[k.length-1])?LA:'');
function buildRx(){ const keys=[]; for(const k in I.dict) if((k.trim().length>=3||k==='e')&&I.dict[k]&&I.dict[k]!==k) keys.push(k); for(const k of I.names.keys()) keys.push(k);
  keys.sort((a,b)=>b.length-a.length); I.rx=keys.length?new RegExp(keys.map(alt).join('|'),'gu'):null; I.rxDirty=false; I.cache.clear(); }
I.t=s=>{ if(I.lang!=='en'||s==null) return s; const k=String(s); return I.dict[k]??I.dict[k.trim()]??k; };
I.tr=text=>{ if(I.lang!=='en'||!text) return text; const s=String(text); if(I.cache.has(s)) return I.cache.get(s);
  const tt=s.trim(); let out;
  if(tt&&(I.dict[tt]!=null||I.names.has(tt))){ const v=I.dict[tt]??I.names.get(tt); out=s.replace(tt,v); }
  else { if(I.rxDirty) buildRx(); out=I.rx?s.replace(I.rx,m=>I.dict[m]??I.names.get(m)??m):s; }
  if(I.cache.size>20000) I.cache.clear(); I.cache.set(s,out); return out; };
const SIDE_EN=/^(right|left) |,? (right|left)$| \((right|left)\)$/i, SIDE_IT=/ (destr[oaie]|sinistr[oaie])$|\((?:lato )?(destr[oa]|sinistr[oa])\)/i;
const NOINV=new Set(['view','side','front','back','top','all','base','body','end','left','right','lateral','medial','anterior','posterior','superior','inferior','upper','lower','deep','superficial']);
I.addNames=pairs=>{ if(I.lang!=='en') return; for(const [it,en] of pairs){ if(!it||!en) continue;
    if(it!==en&&!I.names.has(it)) I.names.set(it,en);
    const el=en.toLowerCase().trim(), il=it.toLowerCase().trim();
    if(el.length>=3&&!NOINV.has(el)&&!I.inv.has(el)) I.inv.set(el,il);
    const eb=el.replace(SIDE_EN,'').trim(), ib=il.replace(SIDE_IT,'').trim();
    if(eb!==el&&eb.length>=3&&!NOINV.has(eb)&&!I.inv.has(eb)) I.inv.set(eb,ib); }
  I.rxDirty=true; I.irxDirty=true; I.cache.clear(); };
I.addInv=pairs=>{ for(const [en,it] of pairs) I.inv.set(en.toLowerCase(),it); I.irxDirty=true; };
function invPhr(s){ if(I.irxDirty){ const ks=[...I.inv.keys()].sort((a,b)=>b.length-a.length); I.irx=ks.length?new RegExp(ks.map(alt).join('|'),'gu'):null; I.irxDirty=false; }
  return I.irx?s.replace(I.irx,m=>I.inv.get(m)||m):s; }
I.name=it=>I.lang==='en'?(I.names.get(it)||I.tr(it)):it;
const SKIP='script,style,textarea,input,code.noi18n,[data-noi18n]';
function trNode(n){ if(n.nodeType===3){ const p=n.parentElement; if(!p||p.closest(SKIP)) return; const v=I.tr(n.data); if(v!==n.data) n.data=v; }
  else if(n.nodeType===1){ if(n.matches&&n.matches(SKIP)) return; for(const a of ['title','placeholder','aria-label','alt']){ const v=n.getAttribute&&n.getAttribute(a); if(v){ const t=I.tr(v); if(t!==v) n.setAttribute(a,t); } }
    const w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT); let c; while((c=w.nextNode())){ if(c.nodeType===3) trNode(c); else for(const a of ['title','placeholder','aria-label','alt']){ const v=c.getAttribute(a); if(v){ const t=I.tr(v); if(t!==v) c.setAttribute(a,t); } } } } }
I.observe=(root=document.body)=>{ if(I.lang!=='en') return; trNode(root); document.title=I.tr(document.title);
  new MutationObserver(ms=>{ for(const m of ms){ if(m.type==='characterData') trNode(m.target); else if(m.type==='attributes') trNode(m.target); else m.addedNodes.forEach(trNode); } })
    .observe(root,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['title','placeholder','aria-label','alt']}); };

/* ---------- comandi inglesi → comandi italiani ---------- */
const COL={red:'rosso',pink:'rosa',blue:'blu','light blue':'azzurro',cyan:'azzurro',green:'verde',yellow:'giallo',orange:'arancione',purple:'viola',violet:'viola',lilac:'lilla',brown:'marrone',grey:'grigio',gray:'grigio',white:'bianco',black:'nero',gold:'oro',turquoise:'turchese',fuchsia:'fucsia',magenta:'fucsia'};
I.COL=COL;
const BASE=[
 // domande e lezioni
 [/^(?:please\s+)?(?:tell me about|talk (?:to me )?about|explain|teach me about|give me a lesson (?:on|about)|lesson (?:on|about))\s+/,'parlami di '],
 [/^(?:what(?:'s| is| are)|what are)\s+(?:the\s+)?(?=\S)/,'cos\'è '],
 [/^where(?:'s| is| are)\s+/,'dov\'è '],
 [/^how many bones (?:are there )?(?:in|does|do)\s+(.+?)(?:\s+have)?\??$/,'quante ossa ha $1'],
 [/^how many bones (?:are there|does the skeleton have|in the skeleton)\??$/,'quante ossa ha lo scheletro'],
 [/^which bones (?:form|make up|are in)\s+(.+?)\??$/,'quali ossa formano $1'],
 [/^(?:which|what) bones does\s+(.+?)\s+articulate with\??$/,'con quali ossa si articola $1'],
 [/^(?:which|what) bones articulate with\s+(.+?)\??$/,'con quali ossa si articola $1'],
 [/^what (?:kind|type) of bone is\s+(.+?)\??$/,'che tipo di osso è $1'],
 [/^what (?:kind|type) of joint is\s+(.+?)\??$/,'che tipo di articolazione è $1'],
 [/^(?:quiz|test) me (?:on|about)\s+/,'interrogami su '],
 [/^quiz (?:on|about)\s+/,'quiz su '],
 [/^(?:stop|exit|quit|end) (?:the )?quiz$/,'esci dal quiz'],
 // colori:  color the femur red  /  paint X in blue  /  color X with red
 [/^(?:colou?r|paint|dye)\s+(.+?)\s+(?:in\s+|with\s+)?(red|pink|blue|light blue|cyan|green|yellow|orange|purple|violet|lilac|brown|grey|gray|white|black|gold|turquoise|fuchsia|magenta)$/,(m,o,c)=>'colora di '+COL[c]+' '+o],
 [/^(?:colou?r|paint)\s+(?:in\s+)?(red|pink|blue|light blue|cyan|green|yellow|orange|purple|violet|lilac|brown|grey|gray|white|black|gold|turquoise|fuchsia|magenta)\s+(.+)$/,(m,c,o)=>'colora di '+COL[c]+' '+o],
 [/^(?:remove|clear|reset)\s+(?:all\s+)?(?:the\s+)?colou?rs?(?:\s+from\s+(.+))?$/,(m,o)=>o?'togli il colore da '+o:'togli tutti i colori'],
 [/^(?:mark|highlight)\s+(.+?)\s+(?:in\s+)?(red|pink|blue|green|yellow|orange|purple|white)$/,(m,o,c)=>'colora di '+COL[c]+' '+o],
 [/^(?:remove|clear) (?:the )?marks$/,'togli i segni'],
 // isolare, mostrare, nascondere
 [/^(?:hide|remove) everything (?:except|but|apart from)\s+/,'nascondi tutto tranne '],
 [/^(?:show|keep) only\s+/,'mostra solo '], [/^only\s+/,'solo '], [/^isolate\s+/,'isola '], [/^isolate$/,'isola'], [/^isolate (?:the )?selection$/,'isola la selezione'],
 [/^show (?:me )?(?:all|everything)$|^show all (?:the )?bones$|^unhide all$/,'mostra tutto'],
 [/^(?:show|display) (?:the )?(?:labels|names)$/,'mostra i nomi'], [/^hide (?:the )?(?:labels|names)$/,'nascondi i nomi'],
 [/^(?:show|display)\s+(?:me\s+)?(?:the\s+)?(?:images|pictures|photos|plates|illustrations)\s+(?:of|for)\s+/,'immagini di '],
 [/^(?:images|pictures|photos|plates)\s+(?:of|for)\s+/,'immagini di '],
 [/^show me\s+/,'mostra '], [/^(?:show|display|reveal|unhide)\s+/,'mostra '],
 [/^make\s+(.+?)\s+transparent$/,'rendi trasparenti $1'], [/^make\s+(.+?)\s+opaque$/,'rendi opachi $1'], [/^(?:make )?transparent$/,'rendi trasparente'],
 // inquadrare e vista
 [/^(?:focus on|zoom (?:in )?(?:to|on)|frame|go to|look at|find|locate|center on|centre on)\s+/,'inquadra '],
 [/^explore\s+/,'esplora '], [/^(?:exit|leave|close) (?:the )?exploration$|^exit$/,'esci'],
 [/^(?:front|anterior) view$|^view from (?:the )?front$|^from (?:the )?front$/,'vista anteriore'],
 [/^(?:back|rear|posterior) view$|^view from (?:the )?(?:back|behind)$|^from (?:the )?(?:back|behind)$|^look from behind$|^behind$/,'da dietro'],
 [/^(?:side|lateral) view$|^view from (?:the )?side$|^from (?:the )?side$/,'di lato'],
 [/^(?:top|superior) view$|^view from (?:the )?top$|^from above$/,'dall\'alto'],
 [/^(?:initial|starting|default|home) view$|^reset (?:the )?view$/,'vista iniziale'],
 [/^zoom in\b/,'zoom avanti'], [/^zoom out\b/,'zoom indietro'],
 [/^distance\s+/,'distanza '],
 [/^rotate (?:the )?view (left|right)\b/,(m,d)=>'ruota la vista a '+(d==='left'?'sinistra':'destra')],
 [/^(?:auto(?:matic)?[- ]?rotat(?:e|ion)|spin)$/,'rotazione automatica'], [/^stop (?:the )?(?:rotation|spinning)$/,'ferma la rotazione'],
 [/^realistic(?: view| mode)?$|^(?:switch to |turn on )?realistic view$/,'vista realistica'], [/^(?:normal|standard|simple) view$|^(?:turn off|exit) realistic(?: view)?$/,'vista normale'],
 [/^(?:show|display)\s+(.+?)\s+realistic(?:ally)?$/,'mostra $1 realistico'],
 // annulla, ripristina, varie
 [/^undo all$|^undo everything$/,'annulla tutto'], [/^undo$/,'annulla'],
 [/^(?:reset|restore)(?: all| everything)?$|^start over$/,'ripristina tutto'],
 [/^(?:help|guide|commands)$/,'guida'],
 [/^(?:scalpel)(?: mode)?$|^(?:turn on|activate) (?:the )?scalpel$/,'bisturi'], [/^(?:turn off|remove|stop) (?:the )?scalpel$/,'togli il bisturi'],
 // lezioni
 [/^(?:stop|enough|quit|end)(?: the lesson)?$/,'basta'], [/^(?:pause)$/,'pausa'], [/^(?:resume|continue|go on)$/,'riprendi'], [/^(?:next|forward)$/,'avanti'], [/^(?:back|previous)$/,'indietro'], [/^(?:repeat|again)$/,'ripeti'],
 // sezioni
 [/^(?:transverse|axial|horizontal) (?:section|cut)(?: at)?\s*/,'sezione trasversale a '], [/^sagittal (?:section|cut)$/,'sezione sagittale'], [/^coronal (?:section|cut)$/,'sezione coronale'],
 [/^(?:remove|clear) (?:the )?(?:section|cut)$/,'togli la sezione'],
 // cranio e bocca
 [/^open (?:the )?skull$|^remove (?:the )?(?:skull ?cap|calvaria)$/,'apri il cranio'], [/^close (?:the )?skull$/,'chiudi il cranio'],
 [/^open (?:the )?mouth$/,'apri la bocca'], [/^close (?:the )?mouth$/,'chiudi la bocca'],
 // pose
 [/^sit(?: down)?$/,'siediti'], [/^squat(?: down)?$/,'accovacciati'], [/^(?:wave|salute)$/,'saluta'], [/^(?:take a step|step|walk)$/,'fai un passo'], [/^(?:anatomical (?:position|pose)|stand up)$/,'posizione anatomica'],
 // movimenti
 [/^point (?:the|your) (?:feet|toes)$|^plantar ?flex(?:ion)?\b/,'punta i piedi'], [/^dorsi ?flex(?:ion)?\b/,'flessione dorsale'],
 [/^bend (?:the )?(?:trunk|torso|body) forwards?$|^bend forwards?$/,'piega il busto in avanti'], [/^bend (?:the )?(?:trunk|torso|body) backwards?$|^bend backwards?$/,'piega il busto indietro'],
 [/^(?:make a fist|close (?:the )?hand)\b/,'chiudi la mano'], [/^open (?:the )?hand\b/,'apri la mano'], [/^oppose (?:the )?thumb\b/,'opponi il pollice'],
 [/^invert (?:the )?foot\b/,'inverti il piede'], [/^evert (?:the )?foot\b/,'everti il piede'],
 [/^turn (?:the )?head (left|right)\b/,(m,d)=>'gira la testa a '+(d==='left'?'sinistra':'destra')],
 [/^(?:hide|remove)\s+(?=\w)/,'nascondi '],
];
const VERBS=[[/\bflex\b/g,'fletti'],[/\bextend\b/g,'estendi'],[/\bbend\b/g,'piega'],[/\braise\b|\blift\b/g,'alza'],[/\blower\b/g,'abbassa'],[/\babduct\b/g,'abduci'],[/\badduct\b/g,'adduci'],
 [/\bpronate\b/g,'prona'],[/\bsupinate\b/g,'supina'],[/\brotate\b/g,'ruota'],[/\bturn\b/g,'gira'],[/\btilt\b|\bincline\b/g,'inclina'],[/\binternally\b/g,'internamente'],[/\bexternally\b/g,'esternamente'],
 [/\bfully\b|\bcompletely\b/g,'completamente'],[/\ba (?:little|bit)\b|\bslightly\b/g,"un po'"],[/\bforwards?\b/g,'in avanti'],[/\bbackwards?\b/g,'indietro']];
const WORDS=[[/\b(\d+(?:[.,]\d+)?)\s*(?:degrees?|deg|°)\b/g,'$1 gradi'],[/\b(\d+(?:[.,]\d+)?)\s*(?:seconds?|secs?|s)\b/g,'$1 secondi'],[/\b(\d+(?:[.,]\d+)?)\s*(?:meters?|metres?|m)\b/g,'$1 metri'],
 [/\bby (\d)/g,'di $1'],[/\bto (\d)/g,'a $1'],[/\bat (\d)/g,'a $1'],
 [/\bright\b/g,'destro'],[/\bleft\b/g,'sinistro'],[/\bboth\b/g,'entrambi'],[/\barms\b/g,'le braccia'],[/\blegs\b/g,'le gambe'],
 [/\bthen\b/g,'poi'],[/\band\b/g,'e'],[/\bof\b/g,'di'],[/\bjoint\b/g,'articolazione'],[/(^|[^\w'])(?<!\b(?:a|di|in) )(\d+(?:[.,]\d+)? gradi)/g,'$1a $2']];
const BODY=[['knee joint',"articolazione del ginocchio"],['hip joint',"articolazione dell'anca"],['elbow joint',"articolazione del gomito"],['shoulder joint',"articolazione della spalla"],['wrist joint',"articolazione del polso"],['ankle joint',"articolazione della caviglia"],['vertebral column','colonna vertebrale'],['spinal column','colonna vertebrale'],['spine','colonna vertebrale'],['skull','cranio'],['cranium','cranio'],['inside of skull','interno del cranio'],['inside skull','interno del cranio'],['knees','ginocchia'],['knee','ginocchio'],['elbows','gomiti'],['elbow','gomito'],['hips','anche'],['hip','anca'],['shoulders','spalle'],['shoulder','spalla'],['wrists','polsi'],['wrist','polso'],['ankles','caviglie'],['ankle','caviglia'],['head','testa'],['neck','collo'],['trunk','busto'],['torso','busto'],['pelvis','bacino'],['thorax','torace'],['chest','torace'],['rib cage','gabbia toracica'],['ribs','costole'],['hands','mani'],['hand','mano'],['feet','piedi'],['foot','piede'],['forearm','avambraccio'],['arm','braccio'],['arms','braccia'],['leg','gamba'],['legs','gambe'],['thumb','pollice'],['index finger','indice'],['middle finger','medio'],['ring finger','anulare'],['little finger','mignolo'],['fingers','dita'],['toes','dita del piede'],['mouth','bocca'],['jaw','mandibola'],['teeth','denti'],['face','faccia'],['upper limbs','arti superiori'],['lower limbs','arti inferiori'],['upper limb','arto superiore'],['lower limb','arto inferiore'],['cervical vertebrae','vertebre cervicali'],['thoracic vertebrae','vertebre toraciche'],['lumbar vertebrae','vertebre lombari'],['intervertebral discs','dischi intervertebrali'],['discs','dischi'],['costal cartilages','cartilagini costali'],['true ribs','coste vere'],['false ribs','coste false'],['floating ribs','coste fluttuanti'],['carpal bones','ossa del carpo'],['tarsal bones','ossa del tarso'],['carpus','carpo'],['tarsus','tarso'],['bones','ossa'],['bone','osso'],['whole skeleton','tutto lo scheletro'],['skeleton','scheletro'],['parts','parti'],['joints','articolazioni'],['joint','articolazione'],['heart','cuore'],['lungs','polmoni'],['liver','fegato'],['stomach','stomaco'],['intestine','intestino'],['bowel','intestino'],['kidneys','reni'],['brain','encefalo'],['spleen','milza'],['muscles','muscoli'],['muscle','muscolo'],['organs','organi'],['veins','vene'],['arteries','arterie'],['nerves','nervi'],['abdomen','addome'],['back','dorso']];
for(const [e,i] of BODY) I.inv.set(e,i);
I.addRules=r=>{ I.rules.push(...r); }; I.addWords=w=>{ I.words.push(...w); };
const ITM=/(^|\s)(il|lo|la|gli|le|di|del|della|dello|dei|delle|degli|sul|sulla|poi|fletti|estendi|inquadra|mostra|mostrami|nascondi|colora|parlami|ruota|gira|alza|abbassa|apri|chiudi|togli|isola|esplora|vista|sezione|frattura|destro|sinistro|destra|sinistra|ripristina|annulla|attendi|scrivi|ripeti|fine|ritmo|dov|cos|quante|quali|che)(\s|$|')/;
const ENM=/(^|\s)(the|of|and|then|right|left|show|hide|focus|flex|extend|bend|raise|lower|turn|rotate|colou?r|paint|remove|make|tell|what|where|which|how|open|close|isolate|explore|view|zoom in|zoom out|reset|undo|wait|say|write|repeat|end|pace|take|point|sit|squat|wave|quiz me|images?|knee|elbow|hip|shoulder|wrist|ankle|skull|spine|pelvis|thorax|chest|hand|foot|feet|head|neck|arm|arms|leg|legs|trunk)(\s|$|[?.!,])/;
I.isItalian=c=>{ const s=' '+String(c).toLowerCase()+' '; return ITM.test(s)&&!ENM.test(s); };
const SCRIPT=[[/^say\s*:/,'di:'],[/^write\s*:/,'scrivi:'],[/^wait (?:for )?(?:the )?end of (?:the )?lesson$/,'attendi fine lezione'],[/^wait\b/,'attendi'],[/^repeat\s+(\d+)(?:\s+times)?/,'ripeti $1'],[/^end(?: repeat)?$/,'fine'],[/^pace\b/,'ritmo'],[/^voice\s*:/,'voce:'],[/^voice speed\b/,'velocità voce'],[/^remove (?:the )?subtitle$/,'togli sottotitolo'],[/^messages (?:on|yes|show)$/,'messaggi sì'],[/^messages (?:off|no|hide)$/,'messaggi no'],[/^console hide$|^hide (?:the )?console$/,'console nascondi'],[/^console show$|^show (?:the )?console$/,'console mostra'],[/^(?:end script|stop script)$/,'fine script'],[/^#/,'#']];
I.scriptLine=line=>{ if(I.lang!=='en') return line; const t=String(line).trim(), lt=t.toLowerCase(); for(const [re,rep] of SCRIPT){ const m=lt.match(re); if(m) return m[0].replace(re,rep)+t.slice(m[0].length); } return line; };
I.en2it=cmd=>{ if(I.lang!=='en'||!cmd) return cmd; const raw=String(cmd).trim(); if(I.isItalian(raw)) return raw;
  let s=raw.toLowerCase().replace(/[’]/g,"'").replace(/[!]+$/,'');
  if(/^\s*(ai|assistant)\b/.test(s)) return raw;
  s=s.split(/\s*(?:;|,? then |, and then )\s*/).map(part=>{ let p=part.trim().replace(/\?$/,'').trim();
    p=p.replace(/\ba (?:little|bit)\b|\bslightly\b/g,"un po'").replace(/\b(?:the|an)\b\s*/g,'').replace(/(^|\s)a (?=[a-z])/g,'$1').trim();
    for(const [re,rep] of I.rules) if(re.test(p)){ p=p.replace(re,rep); break; }
    for(const [re,rep] of BASE) if(re.test(p)){ p=p.replace(re,rep); break; }
    p=invPhr(p);
    for(const [re,rep] of I.words) p=p.replace(re,rep);
    for(const [re,rep] of VERBS) p=p.replace(re,rep);
    if(/^(gira|ruota|inclina|piega)\b/.test(p)) p=p.replace(/\b(to the |towards (?:the )?)?(left|right)\b(?! (?:arm|leg|hand|foot|knee|elbow|hip|shoulder|wrist|ankle|braccio|gamba|mano|piede|ginocchio|gomito|anca|spalla|polso|caviglia))/,(m,a,d)=>d==='left'?'a sinistra':'a destra');
    for(const [re,rep] of WORDS) p=p.replace(re,rep);
    return p.replace(/\s+/g,' ').trim(); }).join(' poi ');
  return s; };
I.voiceLang=()=>I.lang==='en'?'en':'it';
I.recLang=()=>I.lang==='en'?'en-GB':'it-IT';
I.setLang=l=>{ try{ localStorage.setItem(LS,l); }catch(e){} const u=new URL(location.href); u.searchParams.set('lang',l); location.href=u.toString(); };
I.button=(anchor)=>{ const b=document.createElement('button'); b.className='btn'; b.type='button'; b.id='bLang'; b.textContent=I.lang==='en'?'IT':'EN';
  b.title=I.lang==='en'?'Passa all\'italiano':'Switch to English'; b.onclick=()=>I.setLang(I.lang==='en'?'it':'en'); if(anchor) anchor.after(b); else document.body.append(b); return b; };
I.ready.then(()=>{ if(I.lang!=='en') return; const go=()=>I.observe(document.body); if(document.body) go(); else addEventListener('DOMContentLoaded',go); });
window.I18N=I;
})();
