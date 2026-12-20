/* ai.js — assistente AI per gli atlanti 3D (Scheletro umano 3D, Corpo umano 3D)
   L'AI non tocca il modello direttamente: usa gli stessi comandi e script dell'app,
   attraverso alcuni strumenti (cerca, esegui, stato). Fornitori:
   - claude.ai: solo nell'anteprima pubblicata su claude.ai (nessuna chiave);
   - proxy: funzione Cloudflare in /api/ai che aggiunge la chiave tenuta come segreto (consigliato);
   - Anthropic o OpenAI diretti: chiave salvata nel browser (solo per uso personale). */
(function(){
'use strict';
const LS='anat3d.ai.';
const DEFAULTS={provider:'auto',proxy:'/api/ai',proxyVendor:'anthropic',modelAnthropic:'claude-sonnet-5-5',modelOpenAI:'gpt-6.2-sol',keyAnthropic:'',keyOpenAI:'',remember:true,forward:true,speak:false};
let cfg=load(), A=null, busy=null, convo=[], openaiPrev=null, sampleFn=undefined, proxyInfo=undefined;
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function load(){ const o={...DEFAULTS}; try{ for(const k in DEFAULTS){ const v=localStorage.getItem(LS+k); if(v!=null) o[k]=typeof DEFAULTS[k]==='boolean'?v==='1':v; } }catch(e){} return o; }
function save(){ try{ for(const k in DEFAULTS){ if(/^key/.test(k)&&!cfg.remember){ localStorage.removeItem(LS+k); continue; } localStorage.setItem(LS+k,typeof cfg[k]==='boolean'?(cfg[k]?'1':'0'):cfg[k]); } }catch(e){} }

/* ---------- fornitori ---------- */
async function getSample(){ if(sampleFn!==undefined) return sampleFn; sampleFn=null;
  try{ if(window.claude&&typeof window.claude.use==='function'){ sampleFn=await Promise.race([window.claude.use('sample'),new Promise(r=>setTimeout(()=>r(null),4000))]); } }catch(e){ sampleFn=null; }
  return sampleFn; }
async function getProxy(){ if(proxyInfo!==undefined) return proxyInfo; proxyInfo=null;
  if(!cfg.proxy) return null;
  try{ const r=await fetch(cfg.proxy.replace(/\/$/,'')+'/ping',{credentials:'same-origin'}); if(r.ok){ const j=await r.json(); if(j&&j.ok) proxyInfo=j; } }catch(e){}
  return proxyInfo; }
async function resolveProvider(){
  if(cfg.provider!=='auto') return cfg.provider;
  if(await getSample()) return 'claude';
  const p=await getProxy(); if(p&&(p.anthropic||p.openai)) return 'proxy';
  if(cfg.keyAnthropic) return 'anthropic'; if(cfg.keyOpenAI) return 'openai';
  return null; }
function providerLabel(p){ return {claude:'Claude (claude.ai)',proxy:'proxy '+(cfg.proxy||''),anthropic:'Anthropic API',openai:'OpenAI API'}[p]||'nessuno'; }

/* ---------- strumenti ---------- */
function toolDefs(){
  const common=[
    {name:'esegui',description:"Esegue uno script dell'app: una riga per comando, con la stessa sintassi della barra dei comandi e della console degli script (vedi la guida nel prompt di sistema). Restituisce le righe non capite. Con presentazione=false le righe 'attendi' e 'di:' vengono comunque eseguite: usala per azioni immediate. Con presentazione=true lo script parte in sottofondo (lezioni, animazioni, giri guidati) e lo strumento risponde subito.",
     schema:{type:'object',properties:{script:{type:'string',description:'Le righe dello script'},presentazione:{type:'boolean',description:'true per lezioni o animazioni che durano nel tempo'}},required:['script']},
     run:async({script,presentazione})=>runScript(String(script||''),!!presentazione)},
    {name:'cerca',description:"Cerca strutture del modello 3D per nome (italiano, latino o inglese), anche parziale; restituisce i nomi esatti da usare nei comandi.",
     schema:{type:'object',properties:{testo:{type:'string'},max:{type:'integer',description:'massimo risultati, predefinito 30'}},required:['testo']},
     run:async({testo,max})=>A.search(String(testo||''),Math.min(+max||30,150))},
    {name:'stato',description:"Descrive lo stato attuale dell'app: selezione, strutture nascoste o colorate, posa, vista, script o lezione in corso.",
     schema:{type:'object',properties:{}},run:async()=>A.state()}
  ];
  return common.concat(A.tools||[]);
}
async function runTool(name,input){
  const t=toolDefs().find(x=>x.name===name); if(!t) return {errore:'strumento sconosciuto: '+name};
  log('tool',describeCall(name,input));
  try{ const r=await t.run(input||{}); return r; }catch(e){ return {errore:String(e&&e.message||e)}; } }
function describeCall(n,i){ if(n==='esegui'){ const L=String(i.script||'').split('\n').filter(x=>x.trim()&&!/^\s*#/.test(x)); return (i.presentazione?'▶ avvio una presentazione di ':'⚙ eseguo ')+L.length+(L.length===1?' riga':' righe'); }
  if(n==='cerca') return '🔍 cerco «'+i.testo+'»'; if(n==='stato') return '👁 leggo lo stato'; if(n==='scheda') return '📋 leggo la scheda di «'+i.nome+'»'; return '• '+n; }
async function runScript(src,pres){
  if(!src.trim()) return {errore:'script vuoto'};
  if(pres){ const p=A.runScript(src,{from:'AI'}); p.then(r=>{ if(r&&r.errori&&r.errori.length) log('err','Presentazione: '+r.errori.length+' righe non eseguite: '+r.errori.slice(0,4).map(e=>'«'+e.testo+'»').join(', ')); }).catch(()=>{}); await new Promise(r=>setTimeout(r,1500)); return {avviata:true,nota:"Lo script è partito; l'utente lo vede e lo ascolta. Gli errori di riga, se ci sono, compaiono nella console degli script."}; }
  const r=await A.runScript('ritmo 0\n'+src,{from:'AI'});
  return {ok:!!(r&&r.ok),righe_non_eseguite:(r&&r.errori||[]).map(e=>({riga:Math.max(1,(e.riga||1)-1),testo:e.testo,errore:e.errore}))};
}

/* ---------- conversazione ---------- */
function system(){ return A.system()+`

## Come lavori
- Rispondi sempre in italiano, in modo breve e diretto. Chi ti usa studia Infermieristica: i contenuti devono essere anatomicamente e clinicamente corretti; se non sei sicuro, dillo.
- Agisci sul modello solo con lo strumento «esegui», usando i comandi dell'app (una riga per comando). Non inventare comandi: usa quelli della guida, nella stessa forma.
- Prima di usare nomi di strutture di cui non sei certo, verifica con «cerca» e usa i nomi italiani esatti che restituisce. Se una struttura non esiste nel modello, dillo invece di sostituirla.
- Quando la richiesta riguarda una categoria («tutte le articolazioni a ginglimo», «i muscoli innervati dal nervo radiale», «le ossa lunghe dell'arto inferiore»), usa le tue conoscenze per individuare le strutture, verificale con «cerca», poi agisci su ciascuna. Nella risposta elenca brevemente cosa hai incluso e, se la classificazione non è univoca tra i testi, dillo.
- Dopo «esegui» controlla le righe non eseguite: correggile e riprova al massimo due volte.
- Per lezioni, spiegazioni animate o giri guidati scrivi uno script con «presentazione: true»: alterna comandi visivi e righe «di: …» (1–3 frasi ciascuna, linguaggio parlato, niente elenchi o simboli), usa «attendi 1» o «attendi 2» dove serve guardare. Comincia con «ripristina tutto». Se non è indicata una durata, punta a 2–4 minuti di parlato (300–550 parole). Non leggere ad alta voce titoli di sezione.
- Per una domanda che non chiede di agire, rispondi a parole; se aiuta, inquadra o evidenzia la struttura.
- Chiudi con una o due frasi su cosa hai fatto; non ripetere lo script.`+((window.I18N&&I18N.lang==='en')?`

## Language: English
The user has chosen the English interface. Write every reply to the user in English, and write the text of «di:» and «scrivi:» script lines in English (it is spoken by an English voice). The app commands themselves keep the Italian syntax shown in the guide (for example «inquadra il femore destro», «colora di rosso …»), and structure names in commands may be Italian, Latin or English as returned by «cerca».`:''); }

async function ask(text,opts={}){
  text=String(text||'').trim(); if(!text) return;
  openPanel(); if(busy){ log('err','Sto ancora lavorando alla richiesta precedente: premi Ferma per interromperla.'); return; }
  const prov=await resolveProvider();
  if(!prov){ log('err',"Nessuna AI configurata. Apri ⚙ Impostazioni e scegli il proxy oppure inserisci una chiave Anthropic o OpenAI."); showSettings(true); return; }
  log('user',text); const ctl=new AbortController(); busy=ctl; setBusy(true);
  try{ let out;
    if(prov==='claude') out=await askClaudeAi(text,ctl);
    else if(prov==='openai'||(prov==='proxy'&&vendorFor(prov)==='openai')) out=await askOpenAI(text,ctl,prov);
    else out=await askAnthropic(text,ctl,prov);
    out=(out||'').trim(); if(out){ log('ai',out); if(cfg.speak||opts.voice) A.say&&A.say(out); }
  }catch(e){ if(e&&e.name==='AbortError') log('err','Interrotto.'); else log('err',friendlyErr(e)); }
  finally{ busy=null; setBusy(false); }
}
function vendorFor(p){ if(p==='proxy'){ const i=proxyInfo||{}; if(cfg.proxyVendor==='openai'&&i.openai!==false) return 'openai'; if(i.anthropic===false&&i.openai) return 'openai'; return 'anthropic'; } return p; }
function friendlyErr(e){ const m=String(e&&e.message||e);
  if(/401|invalid.*key|authentication/i.test(m)) return 'Chiave non valida o non autorizzata ('+m.slice(0,160)+').';
  if(/429|rate/i.test(m)) return 'Troppe richieste: riprova tra poco ('+m.slice(0,120)+').';
  if(/Failed to fetch|NetworkError/i.test(m)) return "Non riesco a contattare il servizio: controlla la connessione, l'indirizzo del proxy o le impostazioni CORS.";
  return 'Errore: '+m.slice(0,300); }
function trimConvo(){ while(convo.length>24) convo.shift(); while(convo.length&&convo[0].role!=='user') convo.shift(); }

/* claude.ai (anteprima): sample con strumenti */
async function askClaudeAi(text,ctl){
  const sample=await getSample(); if(!sample) throw new Error('claude.ai non disponibile qui');
  const tools=toolDefs().map(t=>({name:t.name,description:t.description,inputSchema:t.schema,execute:async inp=>{ if(ctl.signal.aborted) throw new Error('interrotto'); const r=await runTool(t.name,inp); return JSON.stringify(r).slice(0,20000); }}));
  const hist=convo.slice(-10).map(m=>({role:m.role,content:typeof m.content==='string'?m.content:m.text||''})).filter(m=>m.content);
  const msgs=[...hist,{role:'user',content:'[ISTRUZIONI]\n'+system()+'\n[/ISTRUZIONI]\n\n'+text}];
  const live=log('ai','…'); let last='';
  const r=await sample(msgs,{tools,signal:ctl.signal,modelTier:'complex',cache:false,onText:({text})=>{ last=text; live.textContent=text; }});
  live.remove(); const out=(r&&r.text)||last;
  convo.push({role:'user',content:text},{role:'assistant',content:out}); trimConvo(); return out; }

/* Anthropic Messages API (diretta o via proxy) */
async function askAnthropic(text,ctl,prov){
  const url=prov==='proxy'?cfg.proxy.replace(/\/$/,'')+'/anthropic/v1/messages':'https://api.anthropic.com/v1/messages';
  const headers={'content-type':'application/json'};
  if(prov!=='proxy'){ if(!cfg.keyAnthropic) throw new Error('manca la chiave Anthropic'); headers['x-api-key']=cfg.keyAnthropic; headers['anthropic-version']='2023-06-01'; headers['anthropic-dangerous-direct-browser-access']='true'; }
  const tools=toolDefs().map(t=>({name:t.name,description:t.description,input_schema:t.schema}));
  convo.push({role:'user',content:[{type:'text',text}]});
  let finalText='';
  for(let step=0;step<14;step++){
    const body={model:cfg.modelAnthropic,max_tokens:8000,system:system(),tools,messages:convo};
    const res=await fetch(url,{method:'POST',headers,body:JSON.stringify(body),signal:ctl.signal,credentials:prov==='proxy'?'same-origin':'omit'});
    const j=await res.json().catch(()=>({})); if(!res.ok) throw new Error(res.status+' '+(j.error&&j.error.message||JSON.stringify(j).slice(0,200)));
    convo.push({role:'assistant',content:j.content});
    const txt=(j.content||[]).filter(c=>c.type==='text').map(c=>c.text).join('\n').trim(); if(txt) finalText=txt;
    const calls=(j.content||[]).filter(c=>c.type==='tool_use');
    if(j.stop_reason!=='tool_use'||!calls.length) break;
    if(txt&&calls.length) log('ai-mid',txt);
    const results=[]; for(const c of calls){ const r=await runTool(c.name,c.input); results.push({type:'tool_result',tool_use_id:c.id,content:JSON.stringify(r).slice(0,20000)}); }
    convo.push({role:'user',content:results});
  }
  trimAnthropic(); return finalText; }
function trimAnthropic(){ // tiene le ultime ~10 richieste, iniziando sempre da un messaggio utente di testo
  const starts=[]; convo.forEach((m,i)=>{ if(m.role==='user'&&Array.isArray(m.content)&&m.content[0]&&m.content[0].type==='text') starts.push(i); });
  if(starts.length>10) convo=convo.slice(starts[starts.length-10]); }

/* OpenAI Responses API (diretta o via proxy) */
async function askOpenAI(text,ctl,prov){
  const url=prov==='proxy'?cfg.proxy.replace(/\/$/,'')+'/openai/v1/responses':'https://api.openai.com/v1/responses';
  const headers={'content-type':'application/json'};
  if(prov!=='proxy'){ if(!cfg.keyOpenAI) throw new Error('manca la chiave OpenAI'); headers.authorization='Bearer '+cfg.keyOpenAI; }
  const tools=toolDefs().map(t=>({type:'function',name:t.name,description:t.description,parameters:t.schema}));
  let input=[{role:'user',content:text}], prev=openaiPrev, finalText='';
  for(let step=0;step<14;step++){
    const body={model:cfg.modelOpenAI,instructions:system(),tools,input}; if(prev) body.previous_response_id=prev;
    const res=await fetch(url,{method:'POST',headers,body:JSON.stringify(body),signal:ctl.signal,credentials:prov==='proxy'?'same-origin':'omit'});
    const j=await res.json().catch(()=>({})); if(!res.ok){ if(prev&&/previous_response/i.test(JSON.stringify(j))){ prev=null; openaiPrev=null; step--; continue; } throw new Error(res.status+' '+(j.error&&j.error.message||JSON.stringify(j).slice(0,200))); }
    prev=j.id; openaiPrev=j.id;
    const out=j.output||[];
    const txt=out.filter(o=>o.type==='message').flatMap(o=>o.content||[]).filter(c=>c.type==='output_text').map(c=>c.text).join('\n').trim(); if(txt) finalText=txt;
    const calls=out.filter(o=>o.type==='function_call'); if(!calls.length) break;
    if(txt) log('ai-mid',txt);
    input=[]; for(const c of calls){ let a={}; try{ a=JSON.parse(c.arguments||'{}'); }catch(e){} const r=await runTool(c.name,a); input.push({type:'function_call_output',call_id:c.call_id,output:JSON.stringify(r).slice(0,20000)}); }
  }
  return finalText; }

/* ---------- interfaccia ---------- */
const CSS=`
#aiPanel{position:fixed;right:12px;top:120px;width:420px;height:min(560px,calc(100% - 150px));display:none;flex-direction:column;background:var(--panel,#151c22f0);border:1px solid var(--line,#2a343d);border-radius:14px;z-index:9;backdrop-filter:blur(8px);color:var(--ink,#e8e3d8);font-size:13.5px;resize:both;overflow:hidden;min-width:300px;min-height:260px}
#aiPanel.on{display:flex}#aiPanel .aiHead{display:flex;align-items:center;gap:6px;padding:9px 12px;border-bottom:1px solid var(--line,#2a343d);cursor:move;user-select:none}
#aiPanel .aiHead b{flex:1;font-size:15px}#aiPanel .aiHead small{color:var(--mute,#9aa6ae);font-size:11px;font-weight:400;margin-left:6px}
#aiPanel .aiHead button{padding:3px 8px;font-size:12px}
#aiLog{flex:1;overflow:auto;padding:10px 12px;display:flex;flex-direction:column;gap:7px}
#aiLog .m{white-space:pre-wrap;line-height:1.45;border-radius:10px;padding:7px 10px;max-width:92%}
#aiLog .user{align-self:flex-end;background:#2a3a46}#aiLog .ai{align-self:flex-start;background:#1d262d;border:1px solid var(--line,#2a343d)}
#aiLog .ai-mid{align-self:flex-start;color:var(--mute,#9aa6ae);font-size:12.5px;padding:2px 4px}
#aiLog .tool{align-self:flex-start;color:var(--acc2,#f2c66d);font-size:12px;padding:0 4px}#aiLog .err{align-self:stretch;color:#ffb4a8;font-size:12.5px;padding:0 4px}
#aiLog .hint{color:var(--mute,#9aa6ae);font-size:12.5px;line-height:1.45}#aiLog .hint i{color:var(--ink,#e8e3d8);font-style:normal;cursor:pointer;text-decoration:underline dotted}
#aiForm{display:flex;gap:6px;padding:9px 10px;border-top:1px solid var(--line,#2a343d)}
#aiIn{flex:1;resize:none;height:54px;border-radius:9px;border:1px solid #3a4651;background:#121a20;color:inherit;padding:7px 9px;font:inherit}
#aiForm .col{display:flex;flex-direction:column;gap:5px}#aiForm .btn{padding:5px 10px}
#aiSet{display:none;padding:10px 12px;border-bottom:1px solid var(--line,#2a343d);gap:7px;flex-direction:column;font-size:12.5px;max-height:60%;overflow:auto}
#aiSet.on{display:flex}#aiSet label{display:flex;flex-direction:column;gap:3px;color:var(--mute,#9aa6ae)}#aiSet label.ck{flex-direction:row;align-items:center;gap:6px}
#aiSet input[type=text],#aiSet input[type=password],#aiSet select{background:#121a20;border:1px solid #3a4651;border-radius:7px;color:var(--ink,#e8e3d8);padding:5px 7px;font:inherit}
#aiSet p{margin:0;color:var(--mute,#9aa6ae);line-height:1.4}#aiSet .warn{color:#ffcf9a}
#aiStatus{color:var(--mute,#9aa6ae);font-size:11.5px;padding:0 12px 6px}`;
function buildUI(){
  const st=document.createElement('style'); st.textContent=CSS; document.head.append(st);
  const p=document.createElement('div'); p.id='aiPanel'; p.setAttribute('role','dialog'); p.setAttribute('aria-label','Assistente AI');
  p.innerHTML=`<div class="aiHead"><b>Assistente AI<small id="aiProv"></small></b><button class="btn" type="button" id="aiNew" title="Nuova conversazione">Nuova</button><button class="btn" type="button" id="aiGear" title="Impostazioni">⚙</button><button class="btn" type="button" id="aiX" title="Chiudi">✕</button></div>
  <div id="aiSet">
    <label>Fornitore<select id="aiProvSel"><option value="auto">Automatico</option><option value="claude">Claude (solo anteprima claude.ai)</option><option value="proxy">Proxy sul tuo sito (/api/ai)</option><option value="anthropic">Anthropic, chiave nel browser</option><option value="openai">OpenAI, chiave nel browser</option></select></label>
    <label>Indirizzo del proxy<input type="text" id="aiProxy" placeholder="/api/ai"></label>
    <label>AI usata dal proxy<select id="aiPV"><option value="anthropic">Anthropic (Claude)</option><option value="openai">OpenAI</option></select></label>
    <label>Modello Anthropic<input type="text" id="aiMA"></label>
    <label>Modello OpenAI<input type="text" id="aiMO"></label>
    <label>Chiave Anthropic<input type="password" id="aiKA" autocomplete="off" placeholder="sk-ant-…"></label>
    <label>Chiave OpenAI<input type="password" id="aiKO" autocomplete="off" placeholder="sk-…"></label>
    <label class="ck"><input type="checkbox" id="aiRem"> Ricorda le chiavi in questo browser</label>
    <label class="ck"><input type="checkbox" id="aiFwd"> Passa all'AI i comandi che l'app non capisce</label>
    <label class="ck"><input type="checkbox" id="aiSpk"> Leggi ad alta voce le risposte</label>
    <p class="warn">Una chiave nel browser è leggibile da chi usa questo computer: per un sito pubblicato conviene il proxy, che tiene la chiave come segreto su Cloudflare.</p>
    <p><button class="btn" type="button" id="aiTest">Prova la connessione</button></p>
  </div>
  <div id="aiLog" aria-live="polite"></div><div id="aiStatus"></div>
  <form id="aiForm"><textarea id="aiIn" placeholder="Chiedi o ordina qualcosa… (Invio per inviare, Shift+Invio per andare a capo)"></textarea><div class="col"><button class="btn" type="submit" id="aiGo">Invia</button><button class="btn" type="button" id="aiStop" disabled>Ferma</button></div></form>`;
  document.body.append(p);
  if(A.makeFloating){ try{ A.makeFloating(p,p.querySelector('.aiHead'),'ai'); }catch(e){} }
  // pulsante nella barra in alto
  const anchor=A.buttonAfter&&$(A.buttonAfter); const b=document.createElement('button'); b.className='btn'; b.id='bAI'; b.type='button'; b.textContent='AI'; b.title='Assistente AI: comandi complessi, lezioni e animazioni improvvisate';
  if(anchor) anchor.after(b); else { b.style.cssText='position:fixed;right:12px;top:12px;z-index:9'; document.body.append(b); }
  b.addEventListener('click',()=>{ p.classList.contains('on')?closePanel():openPanel(); });
  $('#aiX').onclick=closePanel; $('#aiGear').onclick=()=>showSettings(!$('#aiSet').classList.contains('on'));
  $('#aiNew').onclick=()=>{ convo=[]; openaiPrev=null; $('#aiLog').innerHTML=''; hint(); };
  $('#aiStop').onclick=()=>{ if(busy) busy.abort(); A.stopScript&&A.stopScript(); };
  $('#aiForm').addEventListener('submit',e=>{ e.preventDefault(); const v=$('#aiIn').value; $('#aiIn').value=''; ask(v); });
  $('#aiIn').addEventListener('keydown',e=>{ if(e.key==='Enter'&&!e.shiftKey){ e.preventDefault(); $('#aiForm').requestSubmit(); } e.stopPropagation(); });
  p.addEventListener('keydown',e=>e.stopPropagation());
  const bind=(id,k,ev='change',fn=x=>x.value)=>{ const el=$(id); if(el.type==='checkbox') el.checked=!!cfg[k]; else el.value=cfg[k]||''; el.addEventListener(ev,()=>{ cfg[k]=el.type==='checkbox'?el.checked:fn(el).trim(); save(); proxyInfo=undefined; updProv(); }); };
  bind('#aiProvSel','provider'); bind('#aiProxy','proxy','input'); bind('#aiPV','proxyVendor'); bind('#aiMA','modelAnthropic','input'); bind('#aiMO','modelOpenAI','input');
  bind('#aiKA','keyAnthropic','input'); bind('#aiKO','keyOpenAI','input'); bind('#aiRem','remember'); bind('#aiFwd','forward'); bind('#aiSpk','speak');
  $('#aiTest').onclick=async()=>{ sampleFn=undefined; proxyInfo=undefined; const pv=await resolveProvider(); updProv(); if(!pv){ log('err','Nessun fornitore disponibile.'); return; } ask('Rispondi solo «Connessione riuscita» e il nome del modello che sei. Non usare strumenti.'); };
  hint(); updProv();
}
function hint(){ const ex=A.examples||[]; const d=document.createElement('div'); d.className='hint';
  d.innerHTML='Puoi chiedere cose che i comandi normali non sanno fare, per esempio:<br>'+ex.map(x=>'• <i>'+esc(x)+'</i>').join('<br>')+'<br>Dalla barra dei comandi: scrivi o di\' «AI, …» (per esempio «AI, colora le ossa sesamoidi»).';
  d.querySelectorAll('i').forEach(i=>i.onclick=()=>{ $('#aiIn').value=i.textContent; $('#aiIn').focus(); }); $('#aiLog').append(d); }
async function updProv(){ const pv=await resolveProvider(); const lab=pv?(pv==='proxy'?'proxy · '+vendorFor('proxy'):providerLabel(pv)):'non configurata'; const el=$('#aiProv'); if(el) el.textContent=' · '+lab; return pv; }
function showSettings(on){ $('#aiSet').classList.toggle('on',on); }
function openPanel(){ const p=$('#aiPanel'); if(!p) return; p.classList.add('on'); $('#bAI').classList.add('on'); setTimeout(()=>$('#aiIn').focus(),30); updProv(); }
function closePanel(){ $('#aiPanel').classList.remove('on'); $('#bAI').classList.remove('on'); }
function setBusy(b){ $('#aiGo').disabled=b; $('#aiStop').disabled=!b; $('#aiStatus').textContent=b?'Sto lavorando…':''; }
function log(kind,text){ const L=$('#aiLog'); if(!L) return {remove(){},set textContent(v){}}; const d=document.createElement('div'); d.className='m '+kind; d.textContent=text; L.append(d); L.scrollTop=L.scrollHeight; while(L.children.length>300) L.firstChild.remove(); return d; }

/* ---------- ingresso dalla barra comandi ---------- */
const PREFIX=/^\s*(?:ai|a\.i\.|assistente|chiedi all['’ ]?(?:ai|intelligenza artificiale)|intelligenza artificiale)\s*[,:;.!-]?\s+(.+)$/i;
function prefix(text){ const m=String(text||'').match(PREFIX); return m?m[1]:null; }
function configuredSync(){ return cfg.provider!=='auto'||!!sampleFn||!!(proxyInfo&&(proxyInfo.anthropic||proxyInfo.openai))||!!cfg.keyAnthropic||!!cfg.keyOpenAI; }

function init(adapter){ A=adapter; buildUI(); getSample().then(updProv); getProxy().then(updProv); }
window.AIAssist={init,ask,prefix,open:openPanel,forwardUnknown:()=>cfg.forward&&configuredSync()};
})();
