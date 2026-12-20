import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {computeBoundsTree,disposeBoundsTree,acceleratedRaycast} from 'three-mesh-bvh';
const EN=!!(window.I18N&&I18N.lang==='en');
THREE.BufferGeometry.prototype.computeBoundsTree=computeBoundsTree;THREE.BufferGeometry.prototype.disposeBoundsTree=disposeBoundsTree;THREE.Mesh.prototype.raycast=acceleratedRaycast;

const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function norm(s){ return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[’'`´]/g,' ').replace(/[^a-z0-9.,%\s-]/g,' ').replace(/-/g,' ').replace(/\s+/g,' ').trim(); }
const DEG=Math.PI/180;

/* ---------------- scena ---------------- */
const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2)); renderer.outputColorSpace=THREE.SRGBColorSpace; renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.toneMappingExposure=1.05; renderer.localClippingEnabled=true;
$('#stage').appendChild(renderer.domElement);
const scene=new THREE.Scene();
const pmrem=new THREE.PMREMGenerator(renderer); scene.environment=pmrem.fromScene(new RoomEnvironment(),0.04).texture; scene.environmentIntensity=0.5;
const camera=new THREE.PerspectiveCamera(32,1,0.005,40);
camera.position.set(0.55,1.15,3.4);
const controls=new OrbitControls(camera,renderer.domElement);
controls.target.set(0,0.95,0); controls.enableDamping=true; controls.dampingFactor=0.09; controls.zoomToCursor=true; controls.minDistance=0.03; controls.maxDistance=8; controls.screenSpacePanning=true;
const key=new THREE.DirectionalLight(0xfff4e6,1.8); key.position.set(1.5,3,2.5); scene.add(key);
const fill=new THREE.DirectionalLight(0xbfd6ff,0.55); fill.position.set(-2,1,1); scene.add(fill);
const rim=new THREE.DirectionalLight(0xffffff,0.9); rim.position.set(0,2,-3); scene.add(rim);
scene.add(new THREE.HemisphereLight(0xdde6ee,0x2a2018,0.35));
{ const g=new THREE.CircleGeometry(0.55,64); const m=new THREE.MeshStandardMaterial({color:0x1a2228,roughness:0.95}); const d=new THREE.Mesh(g,m); d.rotation.x=-Math.PI/2; d.position.y=-0.005; scene.add(d); }
const root=new THREE.Group(); scene.add(root);
let dirty=true; const kick=()=>{dirty=true};
controls.addEventListener('change',kick);
function resize(){ const w=innerWidth,h=innerHeight; renderer.setSize(w,h); camera.aspect=w/h; camera.updateProjectionMatrix(); kick(); }
addEventListener('resize',resize);
// zoom: normale, Ctrl lento, Shift rapido
const ZOOM={norm:1.6,lento:0.5,rapido:5}; let ctrlHeld=false; controls.zoomSpeed=ZOOM.norm;
addEventListener('keydown',e=>{ if(e.key==='Control'||e.key==='Meta') ctrlHeld=true; }); addEventListener('keyup',e=>{ if(e.key==='Control'||e.key==='Meta') ctrlHeld=false; }); addEventListener('blur',()=>{ctrlHeld=false});
renderer.domElement.addEventListener('wheel',e=>{ if(!e.isTrusted) return;
  if(e.shiftKey){ e.preventDefault(); e.stopImmediatePropagation(); const d=(e.deltaY||e.deltaX)*(e.deltaMode===1?16:e.deltaMode===2?100:1); controls.zoomSpeed=ZOOM.rapido; renderer.domElement.dispatchEvent(new WheelEvent('wheel',{deltaY:d,clientX:e.clientX,clientY:e.clientY,cancelable:true})); controls.zoomSpeed=ZOOM.norm; return; }
  controls.zoomSpeed=(ctrlHeld&&(e.ctrlKey||e.metaKey))?ZOOM.lento:ZOOM.norm; },{capture:true,passive:false});

/* ---------------- sistemi ---------------- */
const SYS=[
 {k:'muscoli',it:'Muscoli',col:'#b5443a',sub:null},
 {k:'scheletro',it:'Scheletro',col:'#e6dcc4',sub:null},
 {k:'visceri',it:'Organi',col:'#d98a7a',sub:[['digerente','digerente'],['respiratorio','respiratorio'],['urinario','urinario'],['genitale','genitale'],['endocrino','endocrino'],['peritoneo','peritoneo (omento)']]},
 {k:'cardio',it:'Cuore e vasi',col:'#c83a32',sub:[['cuore','cuore'],['arterie','arterie'],['vene','vene']]},
 {k:'nervoso',it:'Sistema nervoso',col:'#f0d060',sub:[['encefalo','encefalo'],['midollo','midollo spinale'],['nervi','nervi'],['sensi','occhio e orecchio']]},
 {k:'linfatico',it:'Sistema linfatico',col:'#86c25a',sub:null}];
const ST={on:{},op:{},ap:{},depth:0,hidden:new Set(),iso:null,isoCtx:true,colors:new Map(),cut:{axis:'',pos:0.6,flip:false}};
const PRESETS={
 'Muscoli':{on:{muscoli:1,scheletro:1},op:{},depth:0},
 'Muscoli profondi':{on:{muscoli:1,scheletro:1},op:{},depth:2},
 'Organi':{on:{scheletro:1,visceri:1,cardio:1,linfatico:1},op:{scheletro:0.25},ap:{arterie:1,vene:1,cuore:1,peritoneo:0},depth:0},
 'Cuore e vasi':{on:{cardio:1,scheletro:1,visceri:1},op:{scheletro:0.3,visceri:0.15},depth:0},
 'Sistema nervoso':{on:{nervoso:1,scheletro:1},op:{scheletro:0.25},depth:0},
 'Scheletro':{on:{scheletro:1},op:{},depth:0},
 'Tutto':{on:{muscoli:1,scheletro:1,visceri:1,cardio:1,nervoso:1,linfatico:1},op:{muscoli:0.35},depth:0}};
function defaultState(){ for(const s of SYS){ ST.on[s.k]=false; ST.op[s.k]=1; if(s.sub) for(const [a] of s.sub) ST.ap[a]=a!=='peritoneo'; } }
defaultState();

/* ---------------- dati ---------------- */
let PARTS={}, GROUPS={}, LABELS=[], DESC={}, LESSONS={};
const MESH={}; const ALL=[]; // mesh per id
const MAT={}, CUTPLANE=new THREE.Plane(new THREE.Vector3(0,-1,0),0.6);
function clipArr(){ return ST.cut.axis?[CUTPLANE]:null; }
function makeMat(sys){ return new THREE.MeshStandardMaterial({vertexColors:true,roughness:sys==='scheletro'?0.75:0.55,metalness:0,side:THREE.DoubleSide}); }
const ghostMat=new THREE.MeshStandardMaterial({vertexColors:true,transparent:true,opacity:0.13,depthWrite:false,roughness:0.6,side:THREE.DoubleSide});
const selMats=new Map();
function selMat(base){ let m=selMats.get(base); if(!m){ m=base.clone(); m.emissive=new THREE.Color(0xff6f5e); m.emissiveIntensity=0.45; selMats.set(base,m); } m.opacity=base.opacity; m.transparent=base.transparent; m.depthWrite=base.depthWrite; m.clippingPlanes=base.clippingPlanes; return m; }
const colMats=new Map();
function colMat(hex){ let m=colMats.get(hex); if(!m){ m=new THREE.MeshStandardMaterial({color:hex,roughness:0.5,side:THREE.DoubleSide}); colMats.set(hex,m); } m.clippingPlanes=clipArr(); return m; }

async function loadAll(){
  const bar=$('#bar i'), lt=$('#lt'); let done=0; const tot=SYS.length+2;
  const step=t=>{ done++; bar.style.width=(done/tot*100)+'%'; if(t) lt.textContent=t; };
  const j=await (await fetch('corpo.json')).json(); PARTS=j.parts; GROUPS=j.groups; LABELS=j.labels; step('Nomi e strutture');
  try{ DESC=await (await fetch(EN?'descrizioni_en.json':'descrizioni.json')).json(); }catch(e){ DESC={}; } step('Descrizioni');
  if(EN){ const lc=x=>/^[A-Z][a-z]/.test(x)?x[0].toLowerCase()+x.slice(1):x;
    I18N.addNames(Object.values(PARTS).filter(p=>p.en).map(p=>[p.it,p.lato?(p.lato==='r'?'Right ':'Left ')+lc(p.en):p.en]));
    I18N.addNames(Object.entries(GROUPS).map(([en,it])=>[it,en]));
    I18N.addNames(LABELS.filter(l=>l.en).map(l=>[l.it,l.en]));
    I18N.addInv([['digestive system','apparato digerente'],['respiratory system','apparato respiratorio'],['urinary system','apparato urinario'],['genital system','apparato genitale'],['reproductive system','apparato genitale'],['endocrine system','sistema endocrino'],['nervous system','sistema nervoso'],['cardiovascular system','sistema cardiovascolare'],['muscular system','sistema muscolare'],['lymphatic system','sistema linfatico'],['heart and vessels','cuore e vasi'],['deep muscles','muscoli profondi'],['sense organs','organi di senso'],['peritoneum','peritoneo'],['superficial muscles','muscoli superficiali'],['layer','strato'],['endocrine glands','ghiandole endocrine'],['lymph nodes','linfonodi']]);
    I18N.addRules([[/^(?:remove|peel off|take off)\s+(?:the )?superficial (?:muscles|layer)$/,'togli i muscoli superficiali'],[/^(?:remove|peel off) another layer$|^next layer$|^deeper$/,'togli un altro strato'],[/^(?:put back|restore|add back) (?:a |one )?layer$/,'rimetti uno strato'],[/^layer (\d)$/,'strato $1'],[/^show all (?:the )?muscles$/,'mostra tutti i muscoli'],[/^details? of\s+/,'dettagli di '],[/^only\s+/,'solo '],[/^(?:start|turn on) (?:the )?(?:automatic )?rotation$/,'rotazione automatica']]); }
  const loader=new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
  const GLB_ALT={muscoli:'/_blob/fa8ed3de27676c4dee718b2dadc9d1bc',visceri:'/_blob/46b374cb9f3b265fa9eab0ab43102dc5',cardio:'/_blob/df8964bc6a35fcc22fef7700cc79eb64',nervoso:'/_blob/3ae6c642b70adafdb39baa60287a25d3',linfatico:'/_blob/868a507793019013037e8c6af0056697',scheletro:'/_blob/bec80b2901d88a8237480b75c4ec40fd'}; // copie di riserva (solo per l'anteprima ospitata su claude.ai)
  await Promise.all(SYS.map(async s=>{
    let g; try{ g=await loader.loadAsync(s.k+'.glb'); }catch(e){ if(!GLB_ALT[s.k]) throw e; g=await loader.loadAsync(GLB_ALT[s.k]); } MAT[s.k]=makeMat(s.k);
    g.scene.traverse(o=>{ if(!o.isMesh) return; const id=o.parent&&o.parent.name&&PARTS[o.parent.name]?o.parent.name:(PARTS[o.name]?o.name:null); if(!id) return;
      o.userData.id=id; if(!o.geometry.attributes.normal) o.geometry.computeVertexNormals(); o.material=MAT[s.k]; MESH[id]=o; ALL.push(o); o.renderOrder=s.k==='scheletro'?0:1; });
    root.add(g.scene); step('Caricato: '+s.it);
  }));
  // BVH a piccoli blocchi
  let i=0; const work=()=>{ const t0=performance.now(); while(i<ALL.length&&performance.now()-t0<12){ try{ ALL[i].geometry.computeBoundsTree(); }catch(e){} i++; } if(i<ALL.length) requestIdleCallback?requestIdleCallback(work):setTimeout(work,16); }; setTimeout(work,300);
}

/* ---------------- visibilità ---------------- */
let VIS=[]; let selected=null; let selGroup=null;
function partVisible(id){
  const p=PARTS[id]; if(!p) return false;
  if(ST.iso&&ST.iso.has(id)&&!ST.hidden.has(id)) return true;
  if(!ST.on[p.s]) return false;
  if(p.s!=='muscoli'&&p.s!=='scheletro'&&p.s!=='linfatico'&&ST.ap[p.ap]===false) return false;
  if(p.s==='muscoli'&&(p.strato||1)<=ST.depth) return false;
  if(ST.hidden.has(id)) return false;
  return true;
}
function refreshVis(){
  for(const s of SYS){ const m=MAT[s.k]; if(!m) continue; const o=ST.op[s.k]; m.transparent=o<0.999; m.opacity=o; m.depthWrite=o>0.5; m.clippingPlanes=clipArr(); m.needsUpdate=true; }
  ghostMat.clippingPlanes=clipArr();
  VIS=[]; const isoSet=ST.iso;
  for(const id in MESH){ const m=MESH[id]; let v=partVisible(id), mat=MAT[PARTS[id].s];
    if(isoSet){ if(isoSet.has(id)){ v=!ST.hidden.has(id); } else if(v&&ST.isoCtx){ mat=ghostMat; } else v=false; }
    if(v&&ST.colors.has(id)) mat=colMat(ST.colors.get(id));
    if(v&&selGroup&&selGroup.has(id)&&mat!==ghostMat&&!ST.colors.has(id)) mat=selMat(mat);
    m.visible=v; m.material=mat; if(v&&mat!==ghostMat&&MAT[PARTS[id].s].opacity>0.3) VIS.push(m); }
  syncUI(); kick();
}
function syncUI(){
  for(const s of SYS){ const c=$('#on_'+s.k); if(c) c.checked=ST.on[s.k]; const r=$('#op_'+s.k); if(r) r.value=Math.round(ST.op[s.k]*100); if(s.sub) for(const [a] of s.sub){ const e=$('#ap_'+a); if(e) e.checked=ST.ap[a]; } }
  $$('.depth button').forEach(b=>b.classList.toggle('on',+b.dataset.d===ST.depth));
  $$('[data-cut]').forEach(b=>b.classList.toggle('on',b.dataset.cut===ST.cut.axis));
}
function buildPanel(){
  $('#presets').innerHTML=Object.keys(PRESETS).map(k=>`<button class="btn" data-preset="${esc(k)}">${esc(k)}</button>`).join('');
  $('#sysList').innerHTML=SYS.map(s=>`<div class="sys"><div class="top"><label><input type="checkbox" id="on_${s.k}"><span class="sw" style="background:${s.col}"></span>${s.it}</label></div>
   <div class="op">opacità <input type="range" id="op_${s.k}" min="0" max="100" value="100" aria-label="Opacità ${s.it}"></div>
   ${s.k==='muscoli'?`<div class="op" style="margin-top:6px">profondità: togli gli strati dall'esterno</div><div class="depth">${['tutti','−1','−2','−3','nessuno'].map((t,i)=>`<button type="button" data-d="${i}" title="${['Tutti i muscoli','Senza lo strato superficiale','Senza i primi due strati','Solo i muscoli più profondi','Nessun muscolo'][i]}">${t}</button>`).join('')}</div>`:''}
   ${s.sub?`<div class="sub">${s.sub.map(([a,t])=>`<label><input type="checkbox" id="ap_${a}">${t}</label>`).join('')}</div>`:''}</div>`).join('');
  for(const s of SYS){
    $('#on_'+s.k).addEventListener('change',e=>{ pushUndo(); ST.on[s.k]=e.target.checked; refreshVis(); });
    $('#op_'+s.k).addEventListener('input',e=>{ ST.op[s.k]=e.target.value/100; refreshVis(); });
    $('#op_'+s.k).addEventListener('change',()=>pushUndo());
    if(s.sub) for(const [a] of s.sub) $('#ap_'+a).addEventListener('change',e=>{ pushUndo(); ST.ap[a]=e.target.checked; refreshVis(); });
  }
  $$('.depth button').forEach(b=>b.addEventListener('click',()=>{ pushUndo(); ST.depth=+b.dataset.d; ST.on.muscoli=true; refreshVis(); }));
  $$('[data-preset]').forEach(b=>b.addEventListener('click',()=>{ pushUndo(); applyPreset(b.dataset.preset); }));
  $('#views').innerHTML=Object.keys(VIEWS).map(k=>`<button class="btn" data-view="${k}">${VIEWN[k]||k}</button>`).join('');
}
function applyPreset(name){ const p=PRESETS[name]; if(!p) return false; for(const s of SYS){ ST.on[s.k]=!!p.on[s.k]; ST.op[s.k]=p.op[s.k]??1; } for(const a in ST.ap) ST.ap[a]=p.ap&&a in p.ap?!!p.ap[a]:a!=='peritoneo'; ST.depth=p.depth||0; ST.iso=null; refreshVis(); return true; }

/* ---------------- undo ---------------- */
const UNDO=[];
function snapshot(){ return JSON.stringify({on:ST.on,op:ST.op,ap:ST.ap,depth:ST.depth,hidden:[...ST.hidden],iso:ST.iso?[...ST.iso]:null,isoCtx:ST.isoCtx,colors:[...ST.colors],cut:ST.cut}); }
function pushUndo(){ UNDO.push(snapshot()); if(UNDO.length>60) UNDO.shift(); }
function restore(s){ const o=JSON.parse(s); Object.assign(ST.on,o.on); Object.assign(ST.op,o.op); Object.assign(ST.ap,o.ap); ST.depth=o.depth; ST.hidden=new Set(o.hidden); ST.iso=o.iso?new Set(o.iso):null; ST.isoCtx=o.isoCtx!==false; ST.colors=new Map(o.colors); ST.cut=o.cut; applyCut(); refreshVis(); }

/* ---------------- camera ---------------- */
let camAnim=null;
function flyTo(target,pos,ms=900){ const t0=performance.now(), a=controls.target.clone(), b=camera.position.clone(); camAnim={t0,ms,a,b,ta:target.clone(),pa:pos.clone()}; kick(); }
function sphereOf(ids){ const pts=ids.map(id=>PARTS[id]).filter(Boolean); if(!pts.length) return null; const c=new THREE.Vector3(); pts.forEach(p=>c.add(new THREE.Vector3(...p.c))); c.divideScalar(pts.length); let r=0.02; pts.forEach(p=>{ r=Math.max(r,c.distanceTo(new THREE.Vector3(...p.c))+p.r); }); return {c,r}; }
function focusIds(ids,dir,dist){ const s=sphereOf(ids); if(!s) return; const d=dist||Math.max(0.26,s.r/Math.sin(camera.fov*DEG/2)*1.05);
  const v=dir?new THREE.Vector3(...dir).normalize():camera.position.clone().sub(controls.target).normalize();
  flyTo(s.c,s.c.clone().add(v.multiplyScalar(d))); }
const VIEWN={front:'Davanti',back:'Dietro',side:'Lato',top:'Dall\'alto',testa:'Testa',collo:'Collo',torace:'Torace',addome:'Addome',pelvi:'Pelvi',braccio:'Arto superiore',gamba:'Arto inferiore',dorso:'Dorso'};
const VIEWS={
 front:()=>flyTo(new THREE.Vector3(0,0.92,0),new THREE.Vector3(0,0.98,3.6)),
 back:()=>flyTo(new THREE.Vector3(0,0.92,0),new THREE.Vector3(0,0.98,-3.6)),
 side:()=>flyTo(new THREE.Vector3(0,0.92,0),new THREE.Vector3(-3.6,0.98,0.1)),
 top:()=>flyTo(new THREE.Vector3(0,1.0,0),new THREE.Vector3(0,4.5,0.4)),
 testa:()=>regionView('Testa',[0.35,0.15,1]), collo:()=>regionView('Collo',[0.3,0.1,1]), torace:()=>regionView('Torace',[0.15,0.1,1]), addome:()=>regionView('Addome',[0.15,0.05,1]),
 pelvi:()=>regionView('Pelvi e perineo',[0.1,0.2,1],0.75), braccio:()=>regionView('Arto superiore',[-0.6,0.1,1],null,'r'), gamba:()=>regionView('Arto inferiore',[-0.4,0.1,1],null,'r'), dorso:()=>regionView('Dorso',[0.1,0.1,-1])};
function regionView(reg,dir,dist,lato){ const ids=Object.keys(PARTS).filter(k=>PARTS[k].reg===reg&&(!lato||PARTS[k].lato===lato)); focusIds(ids,dir,dist); }

/* ---------------- selezione e cartellino ---------------- */
const SYSIT={muscoli:'Sistema muscolare',scheletro:'Scheletro',visceri:'Organi',cardio:'Sistema cardiovascolare',nervoso:'Sistema nervoso',linfatico:'Sistema linfatico'};
const APIT={digerente:'Apparato digerente',respiratorio:'Apparato respiratorio',urinario:'Apparato urinario',genitale:'Apparato genitale',endocrino:'Sistema endocrino',peritoneo:'Peritoneo',cuore:'Cuore',arterie:'Arterie',vene:'Vene',encefalo:'Encefalo',midollo:'Midollo spinale',nervi:'Nervi',sensi:'Organi di senso'};
const STRATO=['','superficiale','intermedio','profondo','più profondo'];
function baseEn(en){ return String(en||'').replace(/\s+/g,' ').trim(); }
let DESCL=null;
function descFor(id){ const p=PARTS[id]; if(!p) return null; if(!DESCL){ DESCL={}; for(const k in DESC) DESCL[k.toLowerCase()]=DESC[k]; }
  const look=k=>k?DESCL[String(k).toLowerCase()]:null; const en=baseEn(p.en).replace(/^\((.*)\)$/,'$1');
  let d=look(en); if(d) return d;
  const k=en.replace(/^(long|short|medial|lateral|superior|inferior|deep|superficial|transverse|oblique|anterior|posterior|clavicular|sternocostal|abdominal|acromial|spinal|scapular spinal|orbital|palpebral|frontal|occipital|ascending|descending|humeral|humero-ulnar|radial|ulnar|straight) (head|part|belly) of /i,''); d=look(k); if(d) return d;
  for(const g of [p.grp,...(p.par||[])]){ d=look(g); if(d) return Object.assign({perGruppo:GROUPS[g]||g},d); }
  return null; }
/* ---------- assistente AI (ai.js) ---------- */
function aiSearch(q,max){ const toks=norm(q).split(' ').filter(t=>t.length>1&&!/^(di|del|della|dei|delle|il|lo|la|le|gli|i|e)$/.test(t)); if(!toks.length) return [];
  const out=[], seen=new Set();
  for(const id in PARTS){ const p=PARTS[id]; const h=norm((p.it||'')+' '+(p.la||'')+' '+(p.en||'')+' '+(GROUPS[p.grp]||'')); if(!toks.every(t=>h.includes(t))) continue;
    const key=p.it; if(seen.has(key)) continue; seen.add(key);
    out.push({nome:p.it,latino:p.la||'',sistema:SYSIT[p.s]||p.s,apparato:p.ap?(APIT[p.ap]||p.ap):undefined,regione:p.reg||undefined,strato:p.strato?STRATO[p.strato]:undefined,gruppo:GROUPS[p.grp]||undefined}); if(out.length>=max) break; }
  for(const en in GROUPS){ const it=GROUPS[en]; const h=norm(it+' '+en); if(toks.every(t=>h.includes(t))&&!seen.has(it)){ seen.add(it); out.unshift({nome:it,tipo:'gruppo (comprende più parti)'}); } }
  return out.slice(0,max); }
function aiCard(q){ const t=findTarget(String(q||'')); if(!t) return {errore:'non trovo «'+q+'»'}; const d=descFor(t.ids[0]); const p=PARTS[t.ids[0]];
  return {nome:t.t,parti:t.ids.length,latino:p.la||'',sistema:SYSIT[p.s],scheda:d?{descrizione:d.d,origine:d.o,inserzione:d.i,azione:d.a,innervazione:d.n,funzione:d.f,vasi:d.v,clinica:d.c}:'nessuna scheda'}; }
function aiState(){ return {sistemi_accesi:Object.keys(ST.on).filter(k=>ST.on[k]),opacita:ST.op,strati_muscolari_tolti:ST.depth,isolate:ST.iso?[...ST.iso].slice(0,30).map(id=>PARTS[id]?.it):null,
  nascoste:ST.hidden.size>30?ST.hidden.size+' strutture':[...ST.hidden].map(id=>PARTS[id]?.it),colorate:[...ST.colors.keys()].slice(0,40).map(id=>PARTS[id]?.it),
  sezione:ST.cut.axis||null,selezione:selGroup?[...selGroup].slice(0,20).map(id=>PARTS[id]?.it):null,lezione_in_corso:!!LES,script_in_corso:!!SC.cur}; }
function aiSystem(){
  const help=HELP.map(sec=>{ const items=sec.find(x=>Array.isArray(x))||[]; return '### '+sec[0]+'\n'+items.map(([c,d])=>'- «'+c+'»: '+String(d).replace(/<[^>]+>/g,'')).join('\n'); }).join('\n');
  const sys=SYS.map(x=>'- '+x.it+(x.sub?' (apparati/parti: '+x.sub.map(a=>a[1]).join(', ')+')':'')).join('\n');
  return `Sei l'assistente di «Corpo umano 3D», un atlante 3D del corpo umano (modello maschile da Z-Anatomy/BodyParts3D, circa 2200 strutture con nomi italiani e latini) centrato su organi e muscoli, usato per studiare anatomia. Si possono accendere sistemi, togliere strati muscolari, isolare, colorare, sezionare, fare quiz e lezioni parlate.

## Comandi dell'app (una riga = un comando, in italiano)
${help}

### Note sui comandi
- Colori: rosso, rosa, blu, azzurro, verde, giallo, arancione, viola, bianco, nero, marrone, grigio, oro, turchese (forma: «colora di rosso il muscolo deltoide destro»).
- «solo X, Y e Z» o «isola X e Y» mostra solo quelle strutture e nasconde il resto; «mostra tutto» toglie l'isolamento.
- Il lato si scrive in fondo («destro»/«sinistra»); senza lato vengono presi entrambi i lati.
- Preset: ${Object.keys(PRESETS).join(', ')}. Regioni dei muscoli: Testa, Collo, Torace, Addome, Dorso, Arto superiore, Arto inferiore, Pelvi e perineo.
- Lezioni registrate: ${LESSON_LIST.map(l=>'«parlami '+l[0]+'» ('+l[1]+')').join(', ')}.
- Il modello è maschile: non ci sono organi genitali femminili; mancano alcune strutture minori (per esempio il nervo frenico).

## Sistemi del modello
${sys}

## Sintassi degli script (strumento esegui)
- Righe di comando come sopra; righe che iniziano con # sono commenti.
- «di: testo» legge il testo con la voce del browser e lo mostra come sottotitolo; «scrivi: testo» solo sottotitolo; «togli sottotitolo».
- «attendi 2» (secondi); «attendi» aspetta che l'utente prema spazio; «ripeti 3» … «fine» ripete un blocco; «ritmo 0.5» pausa automatica dopo ogni comando.

## Strumenti in più
- «scheda»: descrizione, origine, inserzione, azione, innervazione, vasi e note cliniche di una struttura, se presenti nell'app. Utile per scegliere le strutture (per esempio i muscoli innervati da un nervo), ma verifica con le tue conoscenze.`; }
function aiStart(){ if(!window.AIAssist) return;
  AIAssist.init({buttonAfter:'#bScript',makeFloating,system:aiSystem,search:aiSearch,state:aiState,
    tools:[{name:'scheda',description:"Restituisce la scheda didattica di una struttura (descrizione, origine, inserzione, azione, innervazione, funzione, vasi, clinica).",schema:{type:'object',properties:{nome:{type:'string'}},required:['nome']},run:async({nome})=>aiCard(nome)}],
    runScript:(src,o)=>scRun(src,o),stopScript:()=>{ scStop(); if(LES) lessonStop(true); },say:t=>say(t),
    examples:['colora di rosso tutti i muscoli innervati dal nervo radiale destro','mostra solo i muscoli della cuffia dei rotatori e spiega a cosa servono','fai una lezione di 3 minuti sul percorso del sangue nel cuore','colora i muscoli flessori dell\'anca di colori diversi','mostrami gli organi retroperitoneali']}); }
function select(id,{fly=false,group=null}={}){
  selected=id; selGroup=group?new Set(group):(id?new Set([id]):null);
  if(!id){ $('#card').classList.remove('on'); refreshVis(); showFeats(null); return; }
  const p=PARTS[id]; $('#cName').textContent=group&&group.length>1?(groupTitle||p.it):p.it; $('#cLat').textContent=group&&group.length>1?'':(p.la||'');
  const meta=[SYSIT[p.s], APIT[p.ap]&&p.s!=='muscoli'?APIT[p.ap]:'', p.reg?('Regione: '+p.reg):'', p.strato?('Strato '+STRATO[p.strato]):''].filter(Boolean).join(' · ');
  $('#cMeta').textContent=meta+(group&&group.length>1?' · '+group.length+' parti':'');
  const d=descFor(id); let h='';
  if(d){ if(d.perGruppo) h+=`<p style="color:var(--mute);font-size:12.5px">Scheda di: ${esc(d.perGruppo)}</p>`; if(d.d) h+=`<p>${esc(d.d)}</p>`;
    const dl=[['Origine',d.o],['Inserzione',d.i],['Azione',d.a],['Innervazione',d.n],['Vascolarizzazione',d.v],['Funzione',d.f],['Clinica',d.c]].filter(x=>x[1]);
    if(dl.length) h+='<dl>'+dl.map(([a,b])=>`<dt>${a}</dt><dd>${esc(b)}</dd>`).join('')+'</dl>'; }
  $('#cDesc').innerHTML=h; $('#aFeat').style.display=LABELS.some(l=>l.id===id)?'':'none';
  $('#aTalk').style.display=lessonKeyFor(p.it)||d?'':'none';
  $('#card').classList.add('on'); refreshVis(); if(fly) focusIds(group||[id]);
}
let groupTitle=null;
$('#cardX').addEventListener('click',()=>select(null));
$('#aFocus').addEventListener('click',()=>selected&&focusIds(selGroup?[...selGroup]:[selected]));
$('#aIso').addEventListener('click',()=>{ if(!selected) return; pushUndo(); ST.iso=new Set(selGroup||[selected]); ST.isoCtx=false; autoIso=false; refreshVis(); focusIds([...ST.iso]); });
$('#aHide').addEventListener('click',()=>{ if(!selected) return; pushUndo(); for(const id of (selGroup||[selected])) ST.hidden.add(id); select(null); });
$('#aFeat').addEventListener('click',()=>selected&&showFeats(selected));
$('#aTalk').addEventListener('click',()=>{ if(!selected) return; const p=PARTS[selected]; runCommand('parlami di '+(groupTitle&&selGroup&&selGroup.size>1?groupTitle:p.it.replace(/ (destr|sinistr)[aoie]$/,''))); });

/* ---------------- etichette ---------------- */
let labelsOn=false, FEATS=null;
const labDiv=$('#labels'); const tmpV=new THREE.Vector3();
function showFeats(id){ FEATS=id?LABELS.filter(l=>l.id===id||(selGroup&&selGroup.has(l.id))):null; labTimer=0; kick(); }
let labTimer=0;
function placeLabels(){
  const items=[]; const w=innerWidth,h=innerHeight;
  if(FEATS) for(const l of FEATS){ const m=MESH[l.id]; if(!m||!m.visible) continue; tmpV.set(...l.p).project(camera); if(tmpV.z>1) continue; items.push({x:(tmpV.x+1)/2*w,y:(1-tmpV.y)/2*h,t:l.it,cls:'feat',id:l.id}); }
  if(labelsOn){ const cand=[]; for(const m of VIS){ const p=PARTS[m.userData.id]; tmpV.set(...p.c).project(camera); if(tmpV.z>1||Math.abs(tmpV.x)>1||Math.abs(tmpV.y)>1) continue;
      const dist=camera.position.distanceTo(new THREE.Vector3(...p.c)); const px=p.r/dist*h; if(px<18) continue; cand.push({x:(tmpV.x+1)/2*w,y:(1-tmpV.y)/2*h,t:p.it,id:m.userData.id,s:px-Math.hypot(tmpV.x,tmpV.y)*40}); }
    cand.sort((a,b)=>b.s-a.s); items.push(...cand.slice(0,140)); }
  if(selected&&!FEATS){ const p=PARTS[selected]; if(p&&MESH[selected]?.visible){ tmpV.set(...p.c).project(camera); if(tmpV.z<1) items.unshift({x:(tmpV.x+1)/2*w,y:(1-tmpV.y)/2*h,t:selGroup&&selGroup.size>1&&groupTitle?groupTitle:p.it,cls:'sel',id:selected}); } }
  const placed=[]; let html='';
  for(const it of items){ const wd=it.t.length*6.6+14, r={x0:it.x-wd/2,x1:it.x+wd/2,y0:it.y-24,y1:it.y}; if(placed.some(q=>!(r.x1<q.x0||r.x0>q.x1||r.y1<q.y0||r.y0>q.y1))) continue; placed.push(r); if(placed.length>45) break;
    html+=`<div class="lab ${it.cls||''}" data-id="${it.id}" style="left:${it.x}px;top:${it.y-6}px">${esc(it.t)}</div>`; }
  labDiv.innerHTML=html;
}
labDiv.addEventListener('click',e=>{ const d=e.target.closest('.lab'); if(d){ select(d.dataset.id,{fly:true}); } });
$('#bLabels').addEventListener('click',()=>{ labelsOn=!labelsOn; $('#bLabels').classList.toggle('on',labelsOn); labTimer=0; kick(); });

/* ---------------- sezioni ---------------- */
function applyCut(){ const c=ST.cut; if(!c.axis){ refreshVis(); $('#cutV').textContent='–'; return; }
  const range={y:[0,1.8],x:[-0.35,0.35],z:[-0.2,0.2]}[c.axis]; const v=range[0]+(range[1]-range[0])*c.pos;
  const n={y:[0,-1,0],x:[-1,0,0],z:[0,0,-1]}[c.axis]; CUTPLANE.normal.set(...n).multiplyScalar(c.flip?-1:1); CUTPLANE.constant=v*(c.flip?-1:1);
  $('#cutPos').value=Math.round(c.pos*1000); $('#cutV').textContent=c.axis==='y'?Math.round(v*100)+' cm':Math.round(v*100)+' cm'; refreshVis(); }
$$('[data-cut]').forEach(b=>b.addEventListener('click',()=>{ pushUndo(); ST.cut.axis=b.dataset.cut; if(b.dataset.cut==='y') ST.cut.pos=0.68; else if(b.dataset.cut) ST.cut.pos=0.5; applyCut();
  if(b.dataset.cut==='y') VIEWS.top(); else if(b.dataset.cut==='x') VIEWS.side(); else if(b.dataset.cut==='z') VIEWS.front(); }));
$('#cutPos').addEventListener('input',e=>{ if(!ST.cut.axis){ ST.cut.axis='y'; } ST.cut.pos=e.target.value/1000; applyCut(); });
$('#cutFlip').addEventListener('change',e=>{ ST.cut.flip=e.target.checked; applyCut(); });

/* ---------------- interazione ---------------- */
const ray=new THREE.Raycaster(), mouse=new THREE.Vector2(); let scalpel=false;
function pick(e){ const r=renderer.domElement.getBoundingClientRect(); mouse.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1); ray.setFromCamera(mouse,camera);
  const hits=ray.intersectObjects(VIS,false); for(const h of hits){ if(ST.cut.axis&&CUTPLANE.distanceToPoint(h.point)<0) continue; return h; } return null; }
let downXY=null;
renderer.domElement.addEventListener('pointerdown',e=>{ downXY=[e.clientX,e.clientY]; });
renderer.domElement.addEventListener('pointerup',e=>{ if(!downXY||Math.hypot(e.clientX-downXY[0],e.clientY-downXY[1])>5||e.button!==0) return; const h=pick(e);
  if(QZ){ quizClick(h); return; }
  if(!h){ if(autoIso&&ST.iso){ ST.iso=null; autoIso=false; } select(null); return; } const id=h.object.userData.id;
  if(scalpel){ pushUndo(); ST.hidden.add(id); if(selected===id) select(null); refreshVis(); note('Tolto: <b>'+esc(PARTS[id].it)+'</b> · «annulla» lo rimette'); return; }
  if((e.ctrlKey||e.metaKey||e.shiftKey)&&selected){ const g=new Set(selGroup||[selected]); g.has(id)?g.delete(id):g.add(id); if(!g.size){ select(null); return; } const ids=[...g]; groupTitle=ids.length>1?ids.length+' strutture selezionate':null; select(ids[0],{group:ids}); if(ids.length>1) $('#cMeta').textContent='Ctrl o Shift + clic per aggiungere o togliere · Isola mostra solo queste'; return; }
  groupTitle=null; select(id); });
renderer.domElement.addEventListener('dblclick',e=>{ const h=pick(e); if(h) { const r=new THREE.Vector3().copy(h.point); flyTo(r,r.clone().add(camera.position.clone().sub(controls.target).normalize().multiplyScalar(Math.max(0.25,camera.position.distanceTo(controls.target)*0.5)))); } });
let tipT=0; renderer.domElement.addEventListener('pointermove',e=>{ if(e.buttons) { $('#tip').style.display='none'; return; } const now=performance.now(); if(now-tipT<60) return; tipT=now; const h=pick(e); const tp=$('#tip');
  if(h&&!QZ){ tp.textContent=PARTS[h.object.userData.id].it; tp.style.left=(e.clientX+14)+'px'; tp.style.top=(e.clientY+12)+'px'; tp.style.display='block'; } else tp.style.display='none'; });
function setScalpel(on){ scalpel=on; $('#bScalpel').classList.toggle('on',on); $('#modebadge').classList.toggle('on',on); }
$('#bScalpel').addEventListener('click',()=>setScalpel(!scalpel));
$$('.tabs button').forEach(b=>b.addEventListener('click',()=>{ $$('.tabs button').forEach(x=>x.classList.toggle('on',x===b)); $$('.tab').forEach(t=>t.classList.toggle('on',t.id===b.dataset.tab)); }));
document.addEventListener('click',e=>{ const v=e.target.closest('[data-view]'); if(v&&VIEWS[v.dataset.view]) VIEWS[v.dataset.view](); const c=e.target.closest('[data-cmd]'); if(c){ const it=I18N.en2it(c.dataset.cmd); if(EN&&c.tagName==='BUTTON'&&c.textContent.trim()){ ECHO=[it,c.textContent.trim()]; try{ runCommand(it); } finally{ ECHO=null; } } else runCommand(it); } });
$('#drawer').addEventListener('click',()=>$('#panel').classList.toggle('open'));
$('#bReset').addEventListener('click',()=>runCommand('ripristina tutto'));
$('#spin').addEventListener('change',e=>{ controls.autoRotate=e.target.checked; controls.autoRotateSpeed=1.2; kick(); });
function isTyping(e){ const t=e.target; return t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.tagName==='SELECT'||t.isContentEditable); }
addEventListener('keydown',e=>{ if(isTyping(e)) return;
  if(e.key==='Escape'){ if($('#help').classList.contains('on')){ $('#help').classList.remove('on'); return; } if(QZ){ quizStop(); return; } if(scalpel){ setScalpel(false); return; } if(FEATS){ showFeats(null); return; } select(null); }
  else if(e.key==='n'||e.key==='N') $('#bLabels').click(); else if(e.key==='t'||e.key==='T') setScalpel(!scalpel);
  else if(e.key==='r'||e.key==='R') VIEWS.front(); else if(e.key==='/'){ e.preventDefault(); $('#cmdIn').focus(); }
  else if((e.key==='+'||e.key==='-'||e.key==='=')&&!e.ctrlKey&&!e.metaKey){ e.preventDefault(); zoomBy(e.key==='-'?(e.altKey?1.15:1.4):(e.altKey?1/1.15:1/1.4),400); }
  else if((e.ctrlKey||e.metaKey)&&e.key==='z'){ e.preventDefault(); runCommand('annulla'); } });
function zoomBy(f,ms=450){ const cur=camera.position.distanceTo(controls.target); f=Math.min(Math.max(cur*f,controls.minDistance),controls.maxDistance)/cur; const d=camera.position.clone().sub(controls.target).multiplyScalar(f); flyTo(controls.target.clone(),controls.target.clone().add(d),ms); return cur*f; }

/* ---------------- ricerca dei nomi ---------------- */
const STOP=new Set(['dell','nell','all','il','lo','la','i','gli','le','l','un','una','uno','del','dello','della','dei','degli','delle','di','da','dal','dalla','al','alla','allo','ai','agli','alle','e','ed','a','in','con','su','sul','sulla','per','mi','me','che','cosa','cos','dove','dov','qual','quale','sono','sta','si','trova','fammi','vedere','mostrami','muscolo','muscoli']);
const SIDE=s=>/\b(destr[oaie]|dx)\b/.test(s)?'r':(/\b(sinistr[oaie]|sx)\b/.test(s)?'l':'');
const ALIAS=[ // [regex sulla domanda, funzione -> ids, titolo]
 [/^(la )?(vertebra )?(cervicale |toracica |dorsale |lombare )?[ctdl] ?\d{1,2}$/,q=>{ const m=q.match(/([ctdl]) ?(\d{1,2})$/); const code=(m[1]==='d'?'t':m[1]).toUpperCase()+m[2]; const re=new RegExp('(^|[ (])'+code+'\\)?$'); return Object.keys(PARTS).filter(id=>PARTS[id].s==='scheletro'&&re.test(PARTS[id].it)); },null],
 [/^(il )?(muscolo )?gluteo$|^(i )?glutei$/,()=>byEn(/^gluteus maximus/i),'Muscolo grande gluteo'],
 [/^(il )?sistema endocrino$|^(le )?ghiandole endocrine$/,()=>byAp('endocrino'),'Ghiandole endocrine'],[/^(l')?epifisi$|^(la )?ghiandola pineale$/,()=>byEn(/pineal gland/i),'Ghiandola pineale (epifisi)'],[/^(le )?paratiroidi$|^(le )?ghiandole paratiroidee$/,()=>byEn(/parathyroid/i),'Ghiandole paratiroidee'],
 [/^(il )?cuore$/, ()=>byAp('cuore').filter(id=>!/coronar|cardiac vein|coronary sinus/i.test(PARTS[id].en)),'Cuore'],
 [/^(i )?polmoni$/, ()=>byGroup('Lungs'),'Polmoni'],[/^polmone destro$/,()=>byGroup('Right lung'),'Polmone destro'],[/^polmone sinistro$/,()=>byGroup('Left lung'),'Polmone sinistro'],
 [/^(il )?fegato$/, ()=>byEn(/^liver$/i),'Fegato'],[/^segmenti (del )?fegato$/,()=>byEn(/segment of liver/i),'Segmenti del fegato'],
 [/^intestino tenue$/, ()=>byEn(/^(duodenum|jejunum|ileum)$/i),'Intestino tenue'],[/^intestino crasso$|^colon$/, ()=>byEn(/colon|appendix|caecum|rectum/i),'Intestino crasso'],
 [/^(l )?intestino$|^intestini$/, ()=>byEn(/^(duodenum|jejunum|ileum)$|colon|appendix|caecum|rectum/i),'Intestino'],
 [/^(i )?reni$/, ()=>byEn(/^kidney$/i),'Reni'],[/^(le )?vie urinarie$|^apparato urinario$/, ()=>byAp('urinario'),'Apparato urinario'],
 [/^(l )?encefalo$|^(il )?cervello$/, ()=>byGroup('Brain'),'Encefalo'],[/^(il )?cervelletto$/, ()=>byGroup('Cerebellum'),'Cervelletto'],[/^tronco encefalico$/, ()=>byGroup('Brainstem'),'Tronco encefalico'],
 [/^emisfero (cerebrale )?(destro|sinistro)$/, s=>byGroup('Telencephalon').filter(id=>PARTS[id].lato===SIDE(s)),'Emisfero cerebrale'],
 [/^lobo (frontale|parietale|temporale|occipitale|limbico)( destro| sinistro)?$/, s=>{ const m=s.match(/lobo (\w+)/)[1]; const g={frontale:'Frontal lobe',parietale:'Parietal lobe',temporale:'Temporal lobe',occipitale:'Occipital lobe',limbico:'Limbic lobe'}[m]; return byGroup(g).filter(id=>!SIDE(s)||PARTS[id].lato===SIDE(s)); },null],
 [/^midollo spinale$/, ()=>byAp('midollo'),'Midollo spinale'],
 [/^(l )?aorta$/, ()=>byEn(/^(ascending aorta|aortic arch|thoracic aorta|abdominal aorta)$/i),'Aorta'],
 [/^vena cava$|^vene cave$/, ()=>byEn(/vena cava/i),'Vene cave'],
 [/^(le )?coronarie$|^arterie coronarie$/, ()=>byEn(/coronary artery|interventricular artery|circumflex artery of heart|marginal artery/i),'Arterie coronarie'],
 [/^valvole( cardiache)?$|^valvole del cuore$/, ()=>byEn(/leaflet|valve/i).filter(id=>PARTS[id].s==='cardio'),'Valvole cardiache'],
 [/^(l )?occhio( destro| sinistro)?$|^bulbo oculare( destro| sinistro)?$/, s=>byAp('sensi').filter(id=>/eyeball|cornea|sclera|iris|lens|retina|vitreous|chamber/i.test(PARTS[id].en)&&(!SIDE(s)||PARTS[id].lato===SIDE(s))),'Occhio'],
 [/^(l )?orecchio( interno)?$/, ()=>byEn(/cochlea|vestibule|tympanic|auditory tube/i),'Orecchio'],
 [/^ghiandole salivari$/, ()=>byGroup('Major salivary glands'),'Ghiandole salivari'],
 [/^(il )?pancreas$/, ()=>byEn(/^pancreas$/i),'Pancreas'],[/^(la )?milza$/, ()=>byEn(/^spleen$/i),'Milza'],[/^(il )?timo$/, ()=>byEn(/thymus/i),'Timo'],[/^(lo )?stomaco$/, ()=>byEn(/^stomach$/i),'Stomaco'],
 [/^(la )?tiroide$/, ()=>byEn(/^thyroid gland$/i),'Tiroide'],[/^(le )?(ghiandole )?surreni$|^ghiandole surrenali$/, ()=>byEn(/^suprarenal gland$/i),'Ghiandole surrenali'],
 [/^(i )?linfonodi$/, ()=>Object.keys(PARTS).filter(k=>PARTS[k].s==='linfatico'&&/node/i.test(PARTS[k].en)),'Linfonodi'],
 [/^(i )?bronchi$|^albero bronchiale$/, ()=>byGroup('Tracheobronchial tree'),'Albero tracheobronchiale'],
 [/^(il )?retto (dell )?addom\w*( destro| sinistro)?$/, s=>byEn(/^rectus abdominis muscle$/i).filter(id=>!SIDE(s)||PARTS[id].lato===SIDE(s)),'Muscolo retto dell\'addome'],
 [/^diaframma$/, ()=>byEn(/^diaphragm$/i),'Diaframma'],
 [/^plesso brachiale$/, ()=>byGroup('Brachial plexus'),'Plesso brachiale'],[/^nervi cranici$/, ()=>byGroup('Cranial nerves'),'Nervi cranici'],
 [/^(il )?nervo sciatico$/, s=>byEn(/^sciatic nerve$/i).filter(id=>!SIDE(s)||PARTS[id].lato===SIDE(s)),'Nervo sciatico'],
 [/^(il )?quadricipite( femorale)?( destro| sinistro)?$/, s=>byEn(/rectus femoris|vastus/i).filter(id=>!SIDE(s)||PARTS[id].lato===SIDE(s)),'Muscolo quadricipite femorale'],
 [/^(il )?tricipite (della )?sura( destr[oa]| sinistr[oa])?$|^polpaccio$/, s=>byEn(/gastrocnemius|soleus/i).filter(id=>!SIDE(s)||PARTS[id].lato===SIDE(s)),'Tricipite della sura'],
 [/^(gli )?ischiocrurali$|^muscoli ischiocrurali$/, ()=>byEn(/biceps femoris|semitendinosus|semimembranosus/i),'Muscoli ischiocrurali'],
 [/^cuffia dei rotatori$/, ()=>byGroup('Rotator cuff muscles'),'Cuffia dei rotatori'],
 [/^(gli )?addominali$|^muscoli addominali$/, ()=>byGroup('Muscles of abdomen'),'Muscoli dell\'addome'],
];
const byAp=a=>Object.keys(PARTS).filter(k=>PARTS[k].ap===a);
const byGroup=g=>Object.keys(PARTS).filter(k=>PARTS[k].grp===g||(PARTS[k].par||[]).includes(g));
const byEn=re=>Object.keys(PARTS).filter(k=>re.test(PARTS[k].en));
let IDX=null;
function buildIndex(){ IDX=[];
  for(const id in PARTS){ const p=PARTS[id]; IDX.push({n:norm(p.it),ids:[id],t:p.it,k:'p'}); if(p.la) IDX.push({n:norm(p.la),ids:[id],t:p.it,k:'p'}); IDX.push({n:norm(p.en)+(p.lato?(p.lato==='r'?' right':' left'):''),ids:[id],t:p.it,k:'p'}); }
  const gm={}; for(const id in PARTS){ const p=PARTS[id]; for(const g of new Set([p.grp,...(p.par||[])])){ if(!g) continue; (gm[g]=gm[g]||[]).push(id); } }
  for(const g in gm){ if(gm[g].length<2) continue; const it=GROUPS[g]; if(it) IDX.push({n:norm(it),ids:gm[g],t:it[0].toUpperCase()+it.slice(1),k:'g'}); IDX.push({n:norm(g),ids:gm[g],t:it?it[0].toUpperCase()+it.slice(1):g,k:'g'}); }
  // muscoli interi: unisce capi e parti («parte superficiale del massetere» -> «massetere»)
  const mm={}; for(const id in PARTS){ const p=PARTS[id]; if(p.s!=='muscoli') continue; const m=norm(p.it).replace(/ (destr|sinistr)[oaie]$/,'').match(/^(?:parte|capo|ventre|porzione|fascio) .*? (?:del|della|dello|dell) (.+)$/); if(m){ const k=m[1].replace(/^muscolo /,''); (mm[k]=mm[k]||[]).push(id); } }
  for(const k in mm){ const t=k[0].toUpperCase()+k.slice(1); IDX.push({n:norm('muscolo '+k),ids:mm[k],t:'Muscolo '+k,k:'g'}); IDX.push({n:norm(k),ids:mm[k],t:'Muscolo '+k,k:'g'}); }
  for(const e of IDX) e.tk=e.n.split(' ').filter(w=>!STOP.has(w));
}
function lev(a,b){ if(Math.abs(a.length-b.length)>2) return 9; const d=[...Array(b.length+1).keys()]; for(let i=1;i<=a.length;i++){ let p=d[0]; d[0]=i; for(let j=1;j<=b.length;j++){ const t=d[j]; d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]===b[j-1]?0:1)); p=t; } } return d[b.length]; }
const SIDEW=/^(destr[oaie]|sinistr[oaie]|right|left|dexter|sinister|dx|sx)$/;
function matchScore(q,en){ if(!q.length||!en.length) return 0; const qs=q.join(' '), ej=en.join(' ');
  if(ej===qs) return 100; if(ej.startsWith(qs+' ')||ej.endsWith(' '+qs)) return 82-Math.min(20,en.length-q.length)*2;
  let hit=0; for(const w of q){ if(en.includes(w)) hit+=1; else if(w.length>4&&en.some(x=>x.startsWith(w.slice(0,Math.max(5,w.length-2)))||(x.length>5&&w.startsWith(x.slice(0,Math.max(5,x.length-2)))))) hit+=0.8; else if(w.length>5&&en.some(x=>lev(x,w)<=1)) hit+=0.7; }
  if(hit>=q.length-0.01) return 64+hit*2-Math.min(24,(en.length-q.length)*3); if(hit>=q.length*0.66&&q.length>=3) return 40+hit-Math.min(20,(en.length-q.length)*2); return 0; }
function findTarget(raw){
  if(!IDX) buildIndex();
  let s=norm(raw).replace(/^(il|lo|la|i|gli|le|l|un|una)\s+/,'');
  for(const [re,f,t] of ALIAS){ if(re.test(s)){ const ids=f(s); if(ids&&ids.length) return {ids,t:t||(ids.length===1?PARTS[ids[0]].it:s[0].toUpperCase()+s.slice(1))}; } }
  const side=SIDE(s); const qF=s.split(' ').filter(w=>w&&!STOP.has(w)); const qC=qF.filter(w=>!SIDEW.test(w)); if(!qC.length&&!qF.length) return null;
  let best=null, bs=0, bIds=null;
  for(const e of IDX){
    const lat=e.ids.some(id=>PARTS[id].lato); const core=lat&&e.k==='p'?e.tk.filter(w=>!SIDEW.test(w)):e.tk;
    let sc=matchScore(qF,e.tk), ids=e.ids;
    if(side&&lat){ const sc2=matchScore(qC,core.filter(w=>!SIDEW.test(w))); const f=e.ids.filter(id=>!PARTS[id].lato||PARTS[id].lato===side); if(f.length&&sc2>sc){ sc=sc2; ids=f; } else if(!f.length) continue; }
    else if(!side&&lat){ const sc2=matchScore(qC,core); if(sc2>sc) sc=sc2; }
    if(!sc) continue; if(e.k==='g'&&sc<100) sc+=3; if(e.k==='g'&&sc>=100) sc=99.5;
    if(sc>bs){ bs=sc; best=e; bIds=ids; } }
  if(!best||bs<50) return null;
  let ids=bIds;
  if(best.k==='p'&&!side){ const p=PARTS[ids[0]]; if(p.lato){ const base=norm(p.it).replace(/ (destr|sinistr)[oaie]$/,''); ids=Object.keys(PARTS).filter(k=>PARTS[k].lato&&norm(PARTS[k].it).replace(/ (destr|sinistr)[oaie]$/,'')===base); } }
  let t=best.t; if(ids.length>1&&best.k==='p') t=t.replace(/ (destr|sinistr)[oaie]$/,'');
  return {ids,t};
}
function suggestions(raw){ if(!IDX) buildIndex(); const q=norm(raw).split(' ').filter(w=>w.length>3&&!STOP.has(w)); if(!q.length) return [];
  const out=[]; const seen=new Set(); for(const e of IDX){ if(e.k!=='p'&&e.k!=='g') continue; let sc=0; for(const w of q) if(e.tk.some(x=>x.startsWith(w.slice(0,4))||lev(x,w)<=2)) sc++; if(sc&&!seen.has(e.t)){ seen.add(e.t); out.push({t:e.t,sc:sc-e.tk.length*0.05}); } }
  return out.sort((a,b)=>b.sc-a.sc).slice(0,5).map(x=>x.t.replace(/ (destr|sinistr)[oaie]$/,'')); }

/* ---------------- comandi ---------------- */
let SILENT=false;
let ECHO=null;
function runEN(src,voice){ const it=I18N.en2it(src); if(!EN||it===src) return runCommand(it,voice); ECHO=[it,src]; try{ return runCommand(it,voice); } finally{ ECHO=null; } }
function note(html,err){ if(SILENT) return; if(ECHO) html=html.split('«'+esc(ECHO[0])+'»').join('«'+esc(ECHO[1])+'»'); const o=$('#cmdOut'); const d=document.createElement('div'); d.className='msg'+(err?' err':''); d.innerHTML=html; [...o.children].forEach(c=>c.classList.add('old')); o.prepend(d); while(o.children.length>2) o.lastChild.remove(); clearTimeout(note.t); note.t=setTimeout(()=>{o.innerHTML=''},9000); }
const SYSW=[[/\b(muscoli|muscolatura|sistema muscolare)\b/,'muscoli'],[/\b(scheletro|ossa)\b/,'scheletro'],[/\b(organi|visceri)\b/,'visceri'],[/\b(cuore e vasi|vasi|sistema cardiovascolare|vasi sanguigni|circolazione)\b/,'cardio'],[/\b(sistema nervoso|nervoso)\b/,'nervoso'],[/\b(sistema linfatico|linfatico)\b/,'linfatico']];
const APW=[[/apparato digerente|digerente/,'digerente'],[/apparato respiratorio|respiratorio/,'respiratorio'],[/apparato urinario|urinario/,'urinario'],[/apparato genitale|genitali|genitale/,'genitale'],[/sistema endocrino|ghiandole endocrine|endocrino/,'endocrino'],[/peritoneo|omento|omenti/,'peritoneo'],[/\barterie\b/,'arterie'],[/\bvene\b/,'vene'],[/\bnervi\b(?! cranici)/,'nervi'],[/organi di senso|occhi e orecchie/,'sensi']];
const COLORS={rosso:0xe53935,rossa:0xe53935,rosa:0xff80ab,blu:0x3f6fe0,azzurro:0x4fc3f7,azzurra:0x4fc3f7,verde:0x43a047,giallo:0xfdd835,gialla:0xfdd835,arancione:0xff9800,arancio:0xff9800,viola:0x9c27b0,bianco:0xf5f5f5,bianca:0xf5f5f5,nero:0x333333,nera:0x333333,marrone:0x8d6e63,oro:0xffc107,grigio:0x9e9e9e,turchese:0x26c6da,fucsia:0xe91e63};
function ensureVisible(ids,isoOnly){ // accende sistema/apparato e toglie gli strati che coprono
  let changed=[];
  for(const id of ids){ const p=PARTS[id]; if(isoOnly){ ST.hidden.delete(id); continue; } if(!ST.on[p.s]){ ST.on[p.s]=true; changed.push(SYSIT[p.s]); } if(ST.ap[p.ap]===false){ ST.ap[p.ap]=true; } ST.hidden.delete(id); if(p.s==='muscoli'&&p.strato<=ST.depth){ ST.depth=p.strato-1; } if(ST.op[p.s]<0.3) ST.op[p.s]=1; }
  const inner=ids.some(id=>PARTS[id].s!=='muscoli'&&PARTS[id].s!=='scheletro');
  const deepMus=ids.every(id=>PARTS[id].s==='muscoli')?Math.min(...ids.map(id=>PARTS[id].strato||1)):0;
  if(inner&&ST.on.muscoli&&ST.op.muscoli>0.3){ ST.op.muscoli=0.12; changed.push('muscoli trasparenti'); }
  if(inner&&ST.on.scheletro&&ST.op.scheletro>0.5&&ids.some(id=>/brain|cerebr|spinal|cord|thoracic|heart|lung|liver/i.test((PARTS[id].par||[]).join(' ')+PARTS[id].en))){ ST.op.scheletro=0.3; }
  if(inner&&ST.on.visceri&&ids.every(id=>PARTS[id].s!=='visceri')&&ids.some(id=>PARTS[id].ap!=='cuore')) {}
  if(deepMus>1&&ST.depth<deepMus-1){ ST.depth=deepMus-1; changed.push('tolti gli strati superficiali'); }
  if(ST.iso&&!ids.every(id=>ST.iso.has(id))) ST.iso=null;
  return changed;
}
let autoIso=false;
function doFocus(t,opts={}){ const inner=t.ids.some(id=>!['muscoli','scheletro'].includes(PARTS[id].s));
  if(inner&&opts.iso!==false){ ensureVisible(t.ids); ST.iso=new Set(t.ids); ST.isoCtx=true; autoIso=true; groupTitle=t.ids.length>1?t.t:null; refreshVis(); select(t.ids[0],{group:t.ids}); focusIds(t.ids,opts.dir,opts.dist); return ['il resto è trasparente: «mostra tutto» per tornare']; }
  const ch=ensureVisible(t.ids); groupTitle=t.ids.length>1?t.t:null; refreshVis(); select(t.ids[0],{fly:false,group:t.ids}); focusIds(t.ids,opts.dir,opts.dist); return ch; }
function runCommand(text,voice){
  const raw=String(text||'').trim(); let s=norm(raw).replace(/(\d),(\d)/g,'$1.$2'); if(!s) return {ok:true};
  let r=null; try{ r=execClause(s,raw); }catch(e){ console.error(e); r={err:'errore interno'}; }
  if(r&&!r.err){ note('<span style="color:var(--mute)">«'+esc(raw)+'»</span><br>'+r); if(voice) say(String(r).replace(/<[^>]+>/g,'')); return {ok:true}; }
  const sg=suggestions(s); note('<span style="color:var(--mute)">«'+esc(raw)+'»</span><br>Non ho capito'+(r&&r.err?': '+esc(r.err):'')+(sg.length?'<div class="sg">Forse intendevi: '+sg.map(x=>`<button type="button" data-cmd="inquadra ${esc(x)}">${esc(x)}</button>`).join('')+'</div>':''),true);
  if(voice) say('Non ho capito'); return {ok:false};
}
function execClause(s,raw){
  let m;
  if(LES&&/^(basta|stop|ferma|fine) ?(la )?(lezione)?$/.test(s)){ lessonStop(); return 'Lezione <b>interrotta</b>'; }
  if(LES&&/^(pausa|aspetta)$/.test(s)){ if(!LES.paused) lessonPause(); return 'Lezione in pausa'; }
  if(LES&&/^(riprendi|continua|vai avanti)$/.test(s)){ if(LES.paused) lessonPause(); return 'Riprendo'; }
  if(LES&&/^(avanti|prossimo|successivo|salta)$/.test(s)){ lessonGo(LES.c,LES.i+1); return 'Avanti'; }
  if(LES&&/^(indietro|ripeti|torna indietro)$/.test(s)){ lessonGo(LES.c,/ripeti/.test(s)?LES.i:LES.i-1); return 'Ok'; }
  if(/^(annulla|undo|torna indietro|indietro)$/.test(s)){ if(!UNDO.length) return {err:'non c\'è niente da annullare'}; restore(UNDO.pop()); return 'Annullato'; }
  if(/^(ripristina|reset|azzera|ricomincia)( tutto)?$/.test(s)){ pushUndo(); resetAll(); return 'Tutto <b>ripristinato</b>'; }
  if(/^(aiuto|guida|help|comandi)$/.test(s)){ openHelp(); return 'Ho aperto la guida'; }
  if(/^(bisturi|scalpello)( (on|si|attivo))?$/.test(s)){ setScalpel(true); return 'Bisturi attivo: clicca per togliere'; }
  if(/^(togli|chiudi|disattiva) (il )?(bisturi|scalpello)$/.test(s)){ setScalpel(false); return 'Bisturi disattivato'; }
  if(/^(mostra|accendi) (i )?nomi$|^nomi$/.test(s)){ labelsOn=true; $('#bLabels').classList.add('on'); kick(); return 'Nomi <b>visibili</b>'; }
  if(/^(nascondi|togli|spegni) (i )?nomi$/.test(s)){ labelsOn=false; $('#bLabels').classList.remove('on'); kick(); return 'Nomi nascosti'; }
  if(/^(quiz|interrogami)\b/.test(s)){ const q=s.replace(/^(quiz|interrogami)( (su|sui|sugli|sulle|sul|sulla|di|degli|dei|delle|del))?\s*/,''); return quizStart(q); }
  if(m=s.match(/^(parlami|spiegami|lezione|raccontami|parla)( (del|della|dello|dei|degli|delle|di|sul|sulla|sui|sugli|sulle|su|l|il|la|lo|i|gli|le))*\s*(.*)$/)){ return lessonFor(m[4]||''); }
  if(m=s.match(/^(cos e|che cos e|cosa e|che cosa e|descrivi|dimmi di|informazioni su)\s+(.*)$/)){ const t=findTarget(m[2]); if(!t) return {err:'non trovo «'+m[2]+'»'}; doFocus(t); return '<b>'+esc(t.t)+'</b>'; }
  // viste
  if(/\b(vista|guarda|visto)\b.*\b(davanti|anteriore|frontale|di fronte)\b|^(da )?davanti$/.test(s)){ VIEWS.front(); return 'Vista <b>anteriore</b>'; }
  if(/\b(vista|guarda)\b.*\b(dietro|posteriore|da dietro)\b|^(da )?dietro$/.test(s)){ VIEWS.back(); return 'Vista <b>posteriore</b>'; }
  if(/\b(vista|guarda)\b.*\b(lato|laterale|di lato|fianco)\b|^di lato$/.test(s)){ VIEWS.side(); return 'Vista <b>laterale</b>'; }
  if(/\b(vista|guarda)\b.*\b(alto|dall alto|sopra)\b|^(dall alto|da sopra)$/.test(s)){ VIEWS.top(); return 'Vista <b>dall\'alto</b>'; }
  if(/^(vista iniziale|vista normale|centra tutto|tutto il corpo|inquadra tutto)$/.test(s)){ VIEWS.front(); return 'Vista iniziale'; }
  if(m=s.match(/\b(ruota|gira)\b.*\b(vista|visuale|camera|attorno|intorno)\b/)){ const n=+(s.match(/(\d+)\s*gradi/)||[0,45])[1]; const a=(/sinistr/.test(s)?-1:1)*n*DEG; const d=camera.position.clone().sub(controls.target).applyAxisAngle(new THREE.Vector3(0,1,0),a); flyTo(controls.target.clone(),controls.target.clone().add(d),700); return 'Vista ruotata'; }
  if(/^(rotazione automatica|fai girare|gira il corpo)( on)?$/.test(s)){ controls.autoRotate=true; $('#spin').checked=true; kick(); return 'Rotazione automatica'; }
  if(/^(ferma|stop|togli) (la )?rotazione( automatica)?$/.test(s)){ controls.autoRotate=false; $('#spin').checked=false; return 'Rotazione ferma'; }
  { const zin=/\b(zoom avanti|zoom in|avvicina|ingrandisci|piu vicino)\b/.test(s), zout=/\b(zoom indietro|zoom out|allontana|rimpicciolisci|piu lontano)\b/.test(s), zd=s.match(/^(?:distanza|zoom a)\s+(\d+(?:\.\d+)?)\s*(cm|centimetri|m|metri)?/);
    if(zin||zout||zd){ const tm=s.match(/\bin (\d+(?:\.\d+)?) ?(secondi|secondo|s|sec)\b/); const ms=tm?Math.min(+tm[1]*1000,30000):450; const cur=camera.position.distanceTo(controls.target);
      if(zd){ let v=+zd[1]; if(/^c/.test(zd[2]||'')) v/=100; zoomBy(v/cur,ms); return 'Distanza <b>'+v.toFixed(2)+' m</b>'; }
      const mm=s.replace(/\bin \d+(?:\.\d+)? ?(secondi|secondo|s|sec)\b/,'').match(/(\d+(?:\.\d+)?)\s*(x|volte)\b|(\d+)\s*%/); let k=zin?1/0.55:1.7;
      if(mm){ k=mm[3]?1+mm[3]/100:+mm[1]; k=Math.min(Math.max(k,1.01),50); } else if(/\bmolto\b/.test(s)) k=4; else if(/\b(un po|poco|leggermente)\b/.test(s)) k=1.3;
      zoomBy(zin?1/k:k,ms); return 'Zoom <b>'+(zin?'avanti':'indietro')+'</b>'; } }
  if(m=s.match(/^(?:vista|inquadra|mostra la regione)?\s*(?:la |il |l |il |lo )?(testa|collo|torace|addome|pelvi|braccio|arto superiore|gamba|arto inferiore|dorso|schiena)$/)){ const k={testa:'testa',collo:'collo',torace:'torace',addome:'addome',pelvi:'pelvi',braccio:'braccio','arto superiore':'braccio',gamba:'gamba','arto inferiore':'gamba',dorso:'dorso',schiena:'dorso'}[m[1]]; if(/^(vista|inquadra)/.test(s)||true){ VIEWS[k](); return 'Inquadro: <b>'+VIEWN[k]+'</b>'; } }
  // preset
  for(const k in PRESETS){ if(new RegExp('^(preset |modalita |vista )?'+norm(k)+'$').test(s)){ pushUndo(); applyPreset(k); return 'Vista: <b>'+k+'</b>'; } }
  // strati muscolari
  if(/\b(togli|nascondi|rimuovi|via)\b.*\bmuscoli superficiali\b/.test(s)){ pushUndo(); ST.on.muscoli=true; ST.depth=Math.max(ST.depth,1); refreshVis(); return 'Tolto lo <b>strato superficiale</b> dei muscoli'; }
  if(/\b(togli|nascondi|rimuovi)\b.*\b(uno|un altro|il prossimo) strato\b|^strato successivo$/.test(s)){ pushUndo(); ST.on.muscoli=true; ST.depth=Math.min(4,ST.depth+1); refreshVis(); return 'Muscoli: tolti <b>'+ST.depth+'</b> strati'; }
  if(/\b(rimetti|aggiungi)\b.*\bstrato\b/.test(s)){ pushUndo(); ST.depth=Math.max(0,ST.depth-1); refreshVis(); return ST.depth?'Muscoli: tolti <b>'+ST.depth+'</b> strati':'Tutti i muscoli'; }
  if(m=s.match(/^(?:strato|profondita)(?: muscolare)?\s+(\d)$/)){ pushUndo(); ST.on.muscoli=true; ST.depth=Math.min(4,Math.max(0,+m[1]-1)); refreshVis(); return 'Muscoli dallo <b>strato '+m[1]+'</b>'; }
  if(/^(mostra|rimetti) tutti i muscoli$/.test(s)){ pushUndo(); ST.on.muscoli=true; ST.depth=0; ST.op.muscoli=1; refreshVis(); return 'Tutti i <b>muscoli</b>'; }
  if(/^(mostra )?(i )?muscoli profondi$/.test(s)){ pushUndo(); ST.on.muscoli=true; ST.depth=2; refreshVis(); return 'Muscoli <b>profondi</b>'; }
  // sezioni
  if(/\b(togli|rimuovi|nessuna) (la )?sezione\b|^nessuna sezione$/.test(s)){ pushUndo(); ST.cut.axis=''; applyCut(); return 'Sezione <b>tolta</b>'; }
  if(m=s.match(/\bsezione (trasversale|orizzontale|assiale|sagittale|mediana|coronale|frontale)(?: a(?:ll altezza di)? (\d+(?:\.\d+)?)\s*(cm|centimetri|m)?)?/)){ pushUndo(); const ax={trasversale:'y',orizzontale:'y',assiale:'y',sagittale:'x',mediana:'x',coronale:'z',frontale:'z'}[m[1]]; ST.cut.axis=ax;
    if(m[2]){ let v=+m[2]; if(m[3]!=='m') v/=100; const range={y:[0,1.8],x:[-0.35,0.35],z:[-0.2,0.2]}[ax]; ST.cut.pos=Math.min(1,Math.max(0,(v-range[0])/(range[1]-range[0]))); } else ST.cut.pos=ax==='y'?0.68:0.5;
    applyCut(); if(ax==='y') VIEWS.top(); else if(ax==='x') VIEWS.side(); else VIEWS.front(); return 'Sezione <b>'+m[1]+'</b>'; }
  // colori
  if(/^(togli|rimuovi|cancella) (tutti )?(i )?colori$/.test(s)){ pushUndo(); ST.colors.clear(); refreshVis(); return 'Colori tolti'; }
  if(m=s.match(/^colora (?:di )?(\w+) (.+)$/)||s.match(/^colora (.+?) (?:di |in )(\w+)$/)){ let col=m[1], q=m[2]; if(!COLORS[col]){ col=m[2]; q=m[1]; } if(!COLORS[col]) return {err:'colore sconosciuto'}; const t=findTarget(q); if(!t) return {err:'non trovo «'+q+'»'}; pushUndo(); ensureVisible(t.ids); for(const id of t.ids) ST.colors.set(id,COLORS[col]); refreshVis(); return '<b>'+esc(t.t)+'</b> colorato di '+col; }
  // mostra / nascondi / solo / trasparente
  if(/^isola(?:mi)?$/.test(s)){ if(!selGroup||!selGroup.size) return {err:'seleziona prima una o più strutture (Ctrl o Shift + clic), poi «isola»'}; pushUndo(); ST.iso=new Set(selGroup); ST.isoCtx=false; autoIso=false; refreshVis(); focusIds([...ST.iso]); return 'Isolat'+(selGroup.size>1?'e <b>'+selGroup.size+' strutture</b>':'o <b>'+esc(PARTS[selected].it)+'</b>')+' · «mostra tutto» per tornare'; }
  const mSolo=s.match(/^(?:mostra(?:mi)? solo|fammi vedere solo|fai vedere solo|solo|isola(?:mi)?|lascia solo|tieni solo|nascondi tutto(?: il resto)? (?:tranne|eccetto|meno|salvo|a parte))\s+(.+)$/);
  const mShow=s.match(/^(?:mostra|accendi|rimetti|fai vedere|aggiungi)\s+(.+)$/);
  const mHide=s.match(/^(?:nascondi|togli|spegni|rimuovi|leva)\s+(.+)$/);
  const mTr=s.match(/^(?:rendi )?(?:trasparent[ei]|fantasma)\s+(.+)$|^(?:rendi )?(.+?) trasparent[ei]$/);
  const mOp=s.match(/^(?:rendi )?(?:opac[oaih]+)\s+(.+)$|^(?:rendi )?(.+?) opac[oaih]+$/);
  const tgt=mSolo?mSolo[1]:mShow?mShow[1]:mHide?mHide[1]:mTr?(mTr[1]||mTr[2]):mOp?(mOp[1]||mOp[2]):null;
  if(tgt){
    if(/^(tutto|tutti|ogni cosa)$/.test(tgt)&&mShow){ pushUndo(); const wasIso=!!ST.iso; ST.hidden.clear(); ST.iso=null; autoIso=false; if(!wasIso) for(const sy of SYS){ ST.on[sy.k]=true; } refreshVis(); return wasIso?'Tolto l\'isolamento':'Mostro <b>tutto</b>'; }
    const sysk=(SYSW.find(([re])=>re.test(tgt))||[])[1], apk=(APW.find(([re])=>re.test(tgt))||[])[1];
    const pureSys=sysk&&norm(tgt).replace(/^(i|il|lo|la|gli|le|l|tutti i|tutto il) /,'').match(/^(muscoli|muscolatura|sistema muscolare|scheletro|ossa|organi|visceri|cuore e vasi|vasi|vasi sanguigni|sistema cardiovascolare|circolazione|sistema nervoso|nervoso|sistema linfatico|linfatico)$/);
    const pureAp=apk&&norm(tgt).replace(/^(i|il|lo|la|gli|le|l) /,'').match(/^(apparato \w+|digerente|respiratorio|urinario|genitale|genitali|sistema endocrino|ghiandole endocrine|endocrino|peritoneo|omento|arterie|vene|nervi|organi di senso)$/);
    if(pureSys||pureAp){ pushUndo();
      if(mSolo){ for(const sy of SYS) ST.on[sy.k]=false; if(sysk){ ST.on[sysk]=true; ST.op[sysk]=1; } if(apk){ const sy=SYS.find(x=>x.sub&&x.sub.some(a=>a[0]===apk)); ST.on[sy.k]=true; for(const [a] of sy.sub) ST.ap[a]=a===apk; ST.op[sy.k]=1; ST.on.scheletro=true; ST.op.scheletro=0.25; } ST.iso=null; refreshVis(); return 'Solo: <b>'+esc(tgt)+'</b>'; }
      if(mTr||mOp){ const k=sysk||SYS.find(x=>x.sub&&x.sub.some(a=>a[0]===apk)).k; ST.on[k]=true; ST.op[k]=mTr?0.18:1; refreshVis(); return (mTr?'Trasparente: ':'Opaco: ')+'<b>'+esc(tgt)+'</b>'; }
      if(sysk&&pureSys){ ST.on[sysk]=!!mShow; if(mShow) { ST.op[sysk]=Math.max(ST.op[sysk],0.2); if(sysk==='muscoli') ST.depth=0; } }
      else if(apk){ const sy=SYS.find(x=>x.sub&&x.sub.some(a=>a[0]===apk)); ST.ap[apk]=!!mShow; if(mShow) ST.on[sy.k]=true; }
      refreshVis(); return (mShow?'Mostro: ':'Nascondo: ')+'<b>'+esc(tgt.replace(/^l /,'l\'').replace(/^(il|lo|la|i|gli|le) /,''))+'</b>'; }
    let t=null;
    if(mSolo&&/^(la |le )?selezion|^(quest[oaei]|i selezionati)$/.test(tgt)){ if(!selGroup||!selGroup.size) return {err:'seleziona prima una o più strutture (Ctrl o Shift + clic), poi «isola la selezione»'}; t={ids:[...selGroup],t:selGroup.size>1?selGroup.size+' strutture selezionate':PARTS[selected].it}; }
    if(!t&&mSolo&&/,|;| e | ed | piu /.test(' '+tgt+' ')){ const items=tgt.split(/\s*(?:,|;|\be\b|\bed\b|\bpiu\b)\s*/).filter(Boolean); const rs=items.map(x=>findTarget(x));
      if(rs.every(Boolean)){ t={ids:[...new Set(rs.flatMap(r=>r.ids))],t:rs.map(r=>r.t).join(' + ')}; } }
    if(!t) t=findTarget(tgt); if(!t) return {err:'non trovo «'+tgt+'»'};
    pushUndo();
    if(mSolo){ ensureVisible(t.ids,true); ST.iso=new Set(t.ids); ST.isoCtx=false; autoIso=false; refreshVis(); focusIds(t.ids); groupTitle=t.ids.length>1?t.t:null; select(t.ids[0],{group:t.ids}); return 'Solo: <b>'+esc(t.t)+'</b>'; }
    if(mHide){ for(const id of t.ids) ST.hidden.add(id); if(selGroup&&t.ids.some(id=>selGroup.has(id))) select(null); refreshVis(); return 'Nascosto: <b>'+esc(t.t)+'</b>'; }
    if(mTr||mOp){ const ss=new Set(t.ids.map(id=>PARTS[id].s)); for(const k of ss) ST.op[k]=mTr?0.18:1; refreshVis(); return (mTr?'Trasparente: ':'Opaco: ')+'<b>'+esc(t.t)+'</b> (tutto il sistema)'; }
    const ch=doFocus(t); return 'Mostro: <b>'+esc(t.t)+'</b>'+(ch.length?' <span style="color:var(--mute)">('+esc(ch.join(', '))+')</span>':''); }
  if(m=s.match(/^(?:dettagli|esplora|parti)(?: (?:di|del|della|dello|dei|delle|degli))?\s+(.+)$/)){ const t=findTarget(m[1]); if(!t) return {err:'non trovo «'+m[1]+'»'}; doFocus(t); showFeats(t.ids[0]); const n=FEATS?FEATS.length:0; return '<b>'+esc(t.t)+'</b>: '+(n?n+' dettagli con nome':'nessun dettaglio con nome'); }
  if(m=s.match(/^(?:inquadra|trova|cerca|vai (?:a|al|alla|sul|sulla)|zoom su|centra|seleziona|mostrami|fammi vedere|dove(?: si trova| sta)?|dov e|guarda)\s+(.+)$/)||(!/\s(e|poi)\s/.test(s)&&s.split(' ').length<=6?[null,s]:null)){
    const t=findTarget(m[1]); if(!t) return {err:'non trovo «'+m[1]+'»'}; const ch=doFocus(t); return '<b>'+esc(t.t)+'</b>'+(t.ids.length>1?' ('+t.ids.length+' parti)':'')+(ch.length?' <span style="color:var(--mute)">('+esc(ch.join(', '))+')</span>':''); }
  return {err:''};
}
function resetAll(){ applyPreset('Muscoli'); ST.hidden.clear(); ST.colors.clear(); ST.iso=null; ST.cut.axis=''; applyCut(); select(null); showFeats(null); VIEWS.front(); quizStop(); }
function userCommand(v,voice){ const q=window.AIAssist&&AIAssist.prefix(v); if(q){ AIAssist.ask(q,{voice}); return; }
  const r=runEN(v,voice); if(r&&!r.ok&&window.AIAssist&&AIAssist.forwardUnknown()) AIAssist.ask(v,{voice}); }
$('#cmdf').addEventListener('submit',e=>{ e.preventDefault(); const v=$('#cmdIn').value; $('#acList').classList.remove('on'); userCommand(v,false); $('#cmdIn').value=''; });
// autocompletamento
const AC_VERBS=['inquadra','mostra','mostra solo','nascondi','colora di rosso','parlami del','parlami della','cos\'è','dettagli','sezione trasversale','quiz sugli','rendi trasparenti'];
let acSel=-1;
$('#cmdIn').addEventListener('input',()=>{ const v=$('#cmdIn').value; const L=$('#acList'); if(v.length<2){ L.classList.remove('on'); return; } if(!IDX) buildIndex();
  const nv=norm(v); let vm,rest,pre,preEn=''; if(EN){ const e=ACV_EN.find(([en])=>nv.startsWith(en+' ')); vm=e&&e[0]; rest=(vm?nv.slice(vm.length+1):nv).replace(/^(the|of the|of)\s+/,''); pre=e?e[1]:'inquadra '; preEn=e?e[0]+' ':'focus on '; } else { vm=AC_VERBS.map(x=>norm(x)).find(x=>nv.startsWith(x+' ')); rest=vm?nv.slice(vm.length+1):nv; pre=vm?v.slice(0,v.length-rest.length):'inquadra '; }
  if(rest.length<2){ L.classList.remove('on'); return; }
  const out=[]; const seen=new Set(); for(const e of IDX){ if(e.n.includes(rest)&&!seen.has(e.t)){ seen.add(e.t); out.push(e); if(out.length>40) break; } }
  out.sort((a,b)=>(a.n.startsWith(rest)?0:1)-(b.n.startsWith(rest)?0:1)||a.t.length-b.t.length);
  L.innerHTML=out.slice(0,9).map((e,i)=>`<div data-v="${esc(pre+e.t)}" data-en="${esc(preEn+I18N.name(e.t))}">${esc(e.t)}<small>${e.k==='g'?'gruppo':SYSIT[PARTS[e.ids[0]].s]}</small></div>`).join(''); acSel=-1; L.classList.toggle('on',out.length>0); });
$('#acList').addEventListener('click',e=>{ const d=e.target.closest('[data-v]'); if(d){ $('#cmdIn').value=d.dataset.v; $('#acList').classList.remove('on'); if(EN){ ECHO=[d.dataset.v,d.dataset.en]; try{ runCommand(d.dataset.v); } finally{ ECHO=null; } } else runCommand(d.dataset.v); $('#cmdIn').value=''; } });
const ACV_EN=[['focus on','inquadra '],['show me','mostrami '],['show only','mostra solo '],['only','solo '],['show','mostra '],['hide','nascondi '],['tell me about','parlami di '],['what is',"cos'è "],['where is',"dov'è "],['details of','dettagli di '],['isolate','isola '],['make transparent','rendi trasparente '],['quiz on','quiz su '],['colour red','colora di rosso '],['colour blue','colora di blu '],['colour green','colora di verde '],['colour yellow','colora di giallo '],['colour pink','colora di rosa ']];
$('#cmdIn').addEventListener('keydown',e=>{ const L=$('#acList'), it=[...L.children]; if(!L.classList.contains('on')||!it.length) return;
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){ e.preventDefault(); acSel=(acSel+(e.key==='ArrowDown'?1:-1)+it.length)%it.length; it.forEach((x,i)=>x.classList.toggle('on',i===acSel)); }
  else if(e.key==='Enter'&&acSel>=0){ e.preventDefault(); const d=it[acSel]; L.classList.remove('on'); if(EN){ ECHO=[d.dataset.v,d.dataset.en]; try{ runCommand(d.dataset.v); } finally{ ECHO=null; } } else runCommand(d.dataset.v); $('#cmdIn').value=''; } else if(e.key==='Escape') L.classList.remove('on'); });
// voce
const SR=window.SpeechRecognition||window.webkitSpeechRecognition; let rec=null;
$('#mic').addEventListener('click',()=>{ if(!SR){ note('Il riconoscimento vocale non è disponibile in questo browser (prova Chrome o Edge).',true); return; } if(rec){ rec.stop(); return; }
  rec=new SR(); rec.lang=I18N.recLang(); rec.interimResults=false; rec.onresult=e=>{ const t=e.results[0][0].transcript; userCommand(t,true); }; rec.onend=()=>{ rec=null; $('#mic').classList.remove('on'); }; $('#mic').classList.add('on'); rec.start(); });
function say(t){ if(!('speechSynthesis' in window)) return; try{ speechSynthesis.cancel(); const u=new SpeechSynthesisUtterance(I18N.tr(String(t).replace(/<[^>]+>/g,''))); u.lang=TTSL(); const v=itVoices()[0]; if(v) u.voice=v; speechSynthesis.speak(u); }catch(e){} }

/* ---------------- guida ---------------- */
const HELP=[['Trovare e inquadrare',[['inquadra il cuore','Trova un organo, un muscolo, un vaso, un nervo; accende il sistema e rende trasparente ciò che lo copre'],['inquadra il muscolo deltoide destro','Con il lato'],['dov\'è il pancreas','Anche come domanda'],['cos\'è la milza','Apre la scheda'],['dettagli del fegato','Mostra le parti con nome (lobi, facce, impronte…)']]],
 ['Sistemi e strati',[['solo C1 e C2','Isola una o più strutture e nasconde il resto; «nascondi tutto tranne il cuore e i polmoni»; Ctrl o Shift + clic per selezionarne più di una, poi Isola. «mostra tutto» per tornare'],['organi','Preset: Muscoli, Muscoli profondi, Organi, Cuore e vasi, Sistema nervoso, Scheletro, Tutto'],['togli i muscoli superficiali','Toglie uno strato; «togli un altro strato», «rimetti uno strato», «strato 3», «mostra tutti i muscoli»'],['nascondi lo scheletro','Mostra/nascondi un sistema o un apparato: «mostra l\'apparato digerente», «nascondi le vene»'],['mostra solo il sistema nervoso','Lascia solo un sistema o una struttura: «solo il cuore»'],['rendi trasparenti i muscoli','Trasparenza; «rendi opachi i muscoli»'],['nascondi lo stomaco','Toglie una struttura; «annulla» la rimette']]],
 ['Sezioni',[['sezione trasversale a 125 cm','Taglia il corpo all\'altezza indicata (da terra)'],['sezione sagittale','Taglio sul piano mediano; anche «coronale»'],['togli la sezione','']]],
 ['Vista',[['vista anteriore','Anche «da dietro», «di lato», «dall\'alto»'],['torace','Regioni: testa, collo, torace, addome, pelvi, braccio, gamba, dorso'],['zoom avanti 2x in 3 secondi','Zoom con quantità e durata; «distanza 0.8 metri»'],['ruota la vista a destra di 90 gradi',''],['rotazione automatica','«ferma la rotazione»']]],
 ['Colori e nomi',[['colora di giallo il pancreas',''],['togli i colori',''],['mostra i nomi','Tasto N']]],
 ['Lezioni e quiz',[['parlami del cuore','Lezioni: cuore, polmoni, fegato, stomaco, intestino, pancreas, reni, encefalo, ghiandole endocrine, milza e sistema linfatico'],['parlami del muscolo grande pettorale','Per le altre strutture: scheda parlata breve'],['quiz sugli organi','Clicca la struttura richiesta; anche «quiz sui muscoli del braccio», «quiz sul cuore»']]],
 ['Altro',[['ripristina tutto','Tasto R: solo la vista'],['annulla','Ctrl+Z'],['bisturi','Tasto T: un clic toglie la struttura sotto il mouse']]]];
function openHelp(){ $('#hBody').innerHTML=HELP.map(([t,L])=>`<h3>${t}</h3><ul>${L.map(([c,d])=>`<li><button type="button" data-cmd="${esc(c)}">${esc(c)}</button><span>${esc(d)}</span></li>`).join('')}</ul>`).join('')+
 '<h3>Mouse e tastiera</h3><p class="hint">Trascina: ruota · rotellina: zoom (Shift rapido, Ctrl lento) · tasto destro: sposta · doppio clic: centra · N: nomi · T: bisturi · R: vista iniziale · /: barra comandi · Esc: chiude.</p><p class="hint">Gli script (pulsante Script) eseguono una riga per comando, con «attendi», «di: testo», «scrivi: testo», «ripeti N … fine». Da JavaScript: <code>await Corpo.esegui("inquadra il cuore\\nattendi 2")</code>.</p>';
 $('#help').classList.add('on'); }
$('#cmdHelp').addEventListener('click',openHelp); $('#hX').addEventListener('click',()=>$('#help').classList.remove('on'));
$('#help').addEventListener('click',e=>{ if(e.target.closest('[data-cmd]')) $('#help').classList.remove('on'); });

/* ---------------- quiz ---------------- */
let QZ=null;
function quizStart(q){
  let pool;
  if(!q||/^(organi|visceri|tutto)$/.test(q)) pool=Object.keys(PARTS).filter(k=>(PARTS[k].s==='visceri'||(PARTS[k].s==='linfatico'&&/spleen|thymus|tonsil/i.test(PARTS[k].en)))&&PARTS[k].r>0.02&&!/segment|bronch|duct|node|lobar/i.test(PARTS[k].en)).concat(byAp('cuore').filter(k=>/ventricle|atrium/i.test(PARTS[k].en)));
  else if(/^muscoli( del corpo)?$/.test(q)) pool=Object.keys(PARTS).filter(k=>PARTS[k].s==='muscoli'&&PARTS[k].strato===1&&PARTS[k].r>0.04);
  else { const m=q.match(/^muscoli (?:del|della|dell|dello|degli) (.+)$/); if(m){ const reg={braccio:'Arto superiore','arto superiore':'Arto superiore',gamba:'Arto inferiore','arto inferiore':'Arto inferiore',testa:'Testa',collo:'Collo',torace:'Torace',addome:'Addome',dorso:'Dorso',schiena:'Dorso',pelvi:'Pelvi e perineo'}[m[1]]; if(reg) pool=Object.keys(PARTS).filter(k=>PARTS[k].s==='muscoli'&&PARTS[k].reg===reg&&PARTS[k].strato<=2&&PARTS[k].r>0.02); }
    if(!pool){ const t=findTarget(q); if(t) pool=t.ids.filter(id=>PARTS[id].r>0.008); } }
  if(!pool||pool.length<3) return {err:'non ho abbastanza strutture per un quiz su «'+q+'»'};
  // un solo lato per le strutture pari
  const seen=new Set(); pool=pool.filter(id=>{ const b=norm(PARTS[id].it).replace(/ (destr|sinistr)[oaie]$/,''); if(seen.has(b)) return false; seen.add(b); return true; });
  pool.sort(()=>Math.random()-0.5); QZ={pool,ids:new Set(pool),i:0,ok:0,n:Math.min(10,pool.length),wrong:0};
  ensureVisible([...pool]); ST.iso=null; refreshVis(); focusIds(pool); labelsOn=false; $('#bLabels').classList.remove('on'); select(null);
  $('#quiz').classList.add('on'); quizNext(); return 'Quiz: <b>'+QZ.n+' domande</b>. Clicca la struttura richiesta.';
}
function quizNext(){ if(!QZ) return; if(QZ.i>=QZ.n){ $('#qzText').innerHTML=`Finito: <b>${QZ.ok}/${QZ.n}</b> al primo tentativo.`; $('#qzMsg').textContent=''; $('#qzHead').textContent='Quiz'; $('#qzSkip').textContent='Chiudi'; return; }
  const id=QZ.pool[QZ.i]; QZ.cur=id; QZ.tries=0; const b=PARTS[id].it.replace(/ (destr|sinistr)[oaie]$/,''); QZ.base=norm(b);
  $('#qzHead').textContent=`Domanda ${QZ.i+1} di ${QZ.n} · corrette ${QZ.ok}`; $('#qzText').innerHTML='Clicca: <b>'+esc(b)+'</b>'; $('#qzMsg').textContent=''; $('#qzMsg').className=''; $('#qzSkip').textContent='Salta'; }
function quizClick(h){ if(!QZ||QZ.i>=QZ.n) return; if(!h){ return; } const id=h.object.userData.id; const ok=norm(PARTS[id].it).replace(/ (destr|sinistr)[oaie]$/,'')===QZ.base;
  if(ok){ if(!QZ.tries) QZ.ok++; $('#qzMsg').textContent='Giusto!'; $('#qzMsg').className='ok'; groupTitle=null; select(id); QZ.i++; setTimeout(()=>{ select(null); quizNext(); },1100); }
  else { QZ.tries++; $('#qzMsg').textContent='No: quello è '+PARTS[id].it+(QZ.tries>=2?'. Ti mostro dov\'è.':''); $('#qzMsg').className='no'; if(QZ.tries>=2){ groupTitle=null; select(QZ.cur); focusIds([QZ.cur]); QZ.i++; setTimeout(()=>{ select(null); quizNext(); },2200); } } }
function quizStop(){ if(!QZ) return false; QZ=null; $('#quiz').classList.remove('on'); return true; }
$('#qzX').addEventListener('click',quizStop); $('#qzSkip').addEventListener('click',()=>{ if(!QZ) return; if(QZ.i>=QZ.n){ quizStop(); return; } QZ.i++; quizNext(); });

/* ---------------- pulsazione (battito, respiro) ---------------- */
const PULSE=[]; // {meshes, c, amp, hz, t0}
function pulseStart(ids,hz=1.2,amp=0.06){ pulseStop(); const s=sphereOf(ids); if(!s) return; const ms=ids.map(id=>MESH[id]).filter(Boolean); for(const m of ms){ m.updateMatrix(); m.userData.m0=m.matrix.clone(); m.matrixAutoUpdate=false; } PULSE.push({ms,c:s.c,amp,hz,t0:performance.now()}); }
function pulseStop(){ for(const p of PULSE) for(const m of p.ms){ m.matrix.copy(m.userData.m0); m.matrixAutoUpdate=true; m.updateMatrix(); } PULSE.length=0; kick(); }
const _M=new THREE.Matrix4(),_T=new THREE.Matrix4(),_S=new THREE.Matrix4(),_Ti=new THREE.Matrix4();
function pulseTick(t){ for(const p of PULSE){ const ph=((t-p.t0)/1000*p.hz)%1; const k=1+p.amp*(ph<0.35?Math.sin(ph/0.35*Math.PI):0)*(p.hz>0.5?1:1); const kk=p.hz<0.5?1+p.amp*Math.sin((t-p.t0)/1000*p.hz*2*Math.PI):k;
  for(const m of p.ms){ const inv=new THREE.Matrix4().copy(m.parent.matrixWorld).invert(); const cl=p.c.clone().applyMatrix4(inv); _T.makeTranslation(cl.x,cl.y,cl.z); _Ti.makeTranslation(-cl.x,-cl.y,-cl.z); _S.makeScale(kk,kk,kk); m.matrix.copy(_T).multiply(_S).multiply(_Ti).multiply(m.userData.m0); m.matrixWorldNeedsUpdate=true; } } if(PULSE.length) dirty=true; }

/* ---------------- lezioni ---------------- */
const LESSON_LIST=[['cuore','Il cuore'],['polmoni','I polmoni e le vie aeree'],['fegato','Il fegato e le vie biliari'],['stomaco','Esofago e stomaco'],['intestino','L\'intestino'],['pancreas','Il pancreas'],['reni','I reni e le vie urinarie'],['encefalo','L\'encefalo'],['endocrino','Le ghiandole endocrine'],['milza','Milza e sistema linfatico']];
const LESSON_RE=[[/^(il )?cuore|cardiac|^(il )?sistema cardiovascolare|circolazione/,'cuore'],[/polmon|respirator|vie aeree|bronchi|trachea/,'polmoni'],[/fegato|vie biliari|cistifellea|colecisti/,'fegato'],[/stomaco|esofago/,'stomaco'],[/intestin|colon|tenue|crasso|duodeno/,'intestino'],[/pancreas/,'pancreas'],[/^(i )?reni?$|^(il )?rene|urinari|vescica|uretere/,'reni'],[/encefalo|cervello|cervelletto|tronco encefalico|sistema nervoso centrale/,'encefalo'],[/endocrin|tiroide|ormoni|surren|ipofisi|paratiroid/,'endocrino'],[/milza|linfatic|linfonod|timo/,'milza']];
function lessonKeyFor(s){ const n=norm(s); for(const [re,k] of LESSON_RE) if(re.test(n)) return k; return null; }
function lessonFor(q){ const k=lessonKeyFor(q); if(k){ lessonStartKey(k); return 'Lezione: <b>'+esc(LESSON_LIST.find(x=>x[0]===k)[1])+'</b>. Spazio per la pausa, Esc o «basta» per smettere.'; }
  const t=findTarget(q); if(!t) return {err:'di che cosa vuoi la lezione? Prova «parlami del cuore»'};
  const L=lessonFromTarget(t); lessonStart(L); return 'Scheda parlata: <b>'+esc(t.t)+'</b>'; }
function lessonFromTarget(t){ const id=t.ids[0], p=PARTS[id], d=descFor(id)||{}; const nm=t.t; const steps=[];
  steps.push({a:[['focusids',t.ids]],s:`${nm}. ${p.la?'In latino: '+p.la.replace(/ (dexter|sinister|dextra|sinistra)$/,'')+'.':''} Fa parte del ${(SYSIT[p.s]||'').toLowerCase()}${p.reg?', nella regione '+p.reg.toLowerCase():''}.`});
  if(d.d) steps.push({a:[],s:d.d}); if(d.o) steps.push({a:[],s:'Origine: '+d.o+'. Inserzione: '+(d.i||'')+'.'}); if(d.a) steps.push({a:[['pulse',t.ids,0.6,0.03]],s:'Azione: '+d.a+'.'}); if(d.n) steps.push({a:[['nopulse']],s:'Innervazione: '+d.n+'.'});
  if(d.f) steps.push({a:[],s:d.f}); if(d.v) steps.push({a:[],s:'Vascolarizzazione: '+d.v+'.'}); if(d.c) steps.push({a:[],s:'Dal punto di vista clinico: '+d.c});
  const fe=LABELS.filter(l=>t.ids.includes(l.id)); if(fe.length) steps.push({a:[['feats',id]],s:'Sul modello puoi vedere alcuni dettagli con nome: '+fe.slice(0,8).map(l=>l.it.toLowerCase()).join(', ')+'.'});
  if(steps.length<2) steps.push({a:[],s:'Per questa struttura non ho ancora una scheda descrittiva: puoi esplorarla ruotando la vista e usando il bisturi per togliere ciò che la copre.'});
  return {t:nm,chapters:[{t:nm,steps}]}; }
let LES=null;
const VPREF={brillante:{pitch:1.15,rate:1.05},calmo:{pitch:1.0,rate:0.92},profondo:{pitch:0.82,rate:0.95}};
function itVoices(){ const v=('speechSynthesis' in window)?speechSynthesis.getVoices():[]; const L=new RegExp('^'+I18N.voiceLang(),'i'); const r=v.filter(x=>L.test(x.lang)); return EN?r.sort((a,b)=>(/en-GB/i.test(b.lang)-/en-GB/i.test(a.lang))):r; }
const TTSL=()=>EN?'en-GB':'it-IT';
function fillVoices(){ const sel=$('#lsVoice'); const it=itVoices(); const cur=sel.value; sel.innerHTML=it.length?it.map(v=>`<option value="${esc(v.name)}">${esc(v.name.replace(/Microsoft |Google |\(.*?\)/g,'').trim()||v.name)}</option>`).join(''):'<option value="">nessuna voce italiana: solo sottotitoli</option>'; if(cur&&[...sel.options].some(o=>o.value===cur)) sel.value=cur; }
if('speechSynthesis' in window) speechSynthesis.onvoiceschanged=fillVoices;
const LCACHE={};
async function lessonStartKey(k){ try{ if(!LCACHE[k]) LCACHE[k]=await (await fetch('lezioni/'+k+(EN?'.en':'')+'.json')).json(); lessonStart(LCACHE[k]); }catch(e){ note('Non riesco a caricare la lezione «'+esc(k)+'»: manca la cartella lezioni/?',true); } }
function lessonStart(L){ quizStop(); if(LES) lessonStop(true); LES={L,c:0,i:-1,paused:false,timer:null,gen:0,si:0}; fillVoices(); $('#lesson').classList.add('on'); LFLOAT.show(); $('#lsTitle').textContent=L.t;
  $('#lsDots').innerHTML=L.chapters.map((ch,i)=>`<button type="button" data-lc="${i}" title="${esc(ch.t)}" aria-label="Capitolo ${i+1}: ${esc(ch.t)}"></button>`).join(''); lessonGo(0,0); }
function lessonActions(acts){ for(const a of acts||[]){ const k=a[0]; try{
  if(k==='reset'){ pulseStop(); ST.hidden.clear(); ST.colors.clear(); ST.iso=null; ST.cut.axis=''; applyCut(); showFeats(null); select(null); }
  else if(k==='preset') applyPreset(a[1]);
  else if(k==='view') VIEWS[a[1]]();
  else if(k==='cmd'){ SILENT=true; try{ execClause(norm(a[1]),a[1]); } finally{ SILENT=false; } }
  else if(k==='focus'){ const t=findTarget(a[1]); if(t){ ensureVisible(t.ids); groupTitle=t.ids.length>1?(a[4]||t.t):null; refreshVis(); select(t.ids[0],{group:t.ids}); focusIds(t.ids,a[2],a[3]); } else console.warn('LEZ non trovato',a); }
  else if(k==='focusids'){ ensureVisible(a[1]); groupTitle=a[1].length>1?LES.L.t:null; refreshVis(); select(a[1][0],{group:a[1]}); focusIds(a[1]); }
  else if(k==='only'){ const ids=[]; for(const q of a[1]){ const t=findTarget(q); if(t) ids.push(...t.ids); else console.warn('LEZ non trovato',q); } ensureVisible(ids,true); ST.iso=new Set(ids); ST.isoCtx=a[2]!==false; refreshVis(); if(a[3]!==false) focusIds(ids,a[3]); groupTitle=a[4]||(a[1].length===1&&findTarget(a[1][0])?findTarget(a[1][0]).t:null); select(ids[0],{group:ids}); }
  else if(k==='show'||k==='hide'){ for(const q of a[1]){ const t=findTarget(q); if(!t){ console.warn('LEZ non trovato',q); continue; } if(k==='show') ensureVisible(t.ids); else for(const id of t.ids) ST.hidden.add(id); } refreshVis(); }
  else if(k==='sys'){ for(const [s,v] of Object.entries(a[1])){ if(s in ST.on){ ST.on[s]=v>0; ST.op[s]=v>0?v:ST.op[s]; } else if(s in ST.ap) ST.ap[s]=v>0; else if(s==='depth') ST.depth=v; } ST.iso=null; refreshVis(); }
  else if(k==='color'){ for(const [q,c] of a[1]){ const t=findTarget(q); if(t) for(const id of t.ids) ST.colors.set(id,COLORS[c]||c); else console.warn('LEZ non trovato',q); } refreshVis(); }
  else if(k==='nocolor'){ ST.colors.clear(); refreshVis(); }
  else if(k==='cut'){ ST.cut.axis=a[1]||''; if(a[2]!=null){ const range={y:[0,1.8],x:[-0.35,0.35],z:[-0.2,0.2]}[a[1]]; ST.cut.pos=(a[2]-range[0])/(range[1]-range[0]); } ST.cut.flip=!!a[3]; applyCut(); }
  else if(k==='feats'){ const t=findTarget(a[1])||{ids:[a[1]]}; showFeats(t.ids[0]); }
  else if(k==='nofeats') showFeats(null);
  else if(k==='pulse'){ const ids=Array.isArray(a[1])?a[1]:(findTarget(a[1])||{ids:[]}).ids; pulseStart(ids,a[2]||1.2,a[3]||0.05); }
  else if(k==='nopulse') pulseStop();
  else if(k==='cam'){ flyTo(new THREE.Vector3(...a[1]),new THREE.Vector3(...a[2]),a[3]||1200); }
  else if(k==='orbit'){ const d=camera.position.clone().sub(controls.target).applyAxisAngle(new THREE.Vector3(0,1,0),a[1]*DEG); flyTo(controls.target.clone(),controls.target.clone().add(d),a[2]||2500); }
  }catch(e){ console.error('azione lezione',a,e); } } }
function lsUI(){ const L=LES.L, ch=L.chapters[LES.c]; $$('#lsDots button').forEach((b,k)=>{ b.classList.toggle('on',k===LES.c); b.classList.toggle('done',k<LES.c); });
  $('#lsStep').textContent=(L.chapters.length>1?`Capitolo ${LES.c+1}/${L.chapters.length}: ${ch.t} · `:'')+`${LES.i+1}/${ch.steps.length}`; $('#lsPlay').textContent=LES.paused?'Riprendi':'Pausa'; }
function splitSent(t){ return (t.match(/[^.!?]+[.!?]+(\s|$)|[^.!?]+$/g)||[t]).map(x=>x.trim()).filter(Boolean); }
function lessonGo(c,i){ if(!LES) return; const L=LES.L;
  if(i<0){ if(c>0){ c--; i=L.chapters[c].steps.length-1; } else i=0; }
  if(c>=L.chapters.length) return lessonEnd(); if(i>=L.chapters[c].steps.length){ c++; i=0; if(c>=L.chapters.length) return lessonEnd(); }
  clearTimeout(LES.timer); if('speechSynthesis' in window) speechSynthesis.cancel(); LES.gen++; LES.paused=false; LES.c=c; LES.i=i; lsUI();
  lessonActions(L.chapters[c].steps[i].a); LES.sents=splitSent(I18N.tr(L.chapters[c].steps[i].s)); LES.si=0; lessonSpeak(); }
function lessonSpeak(){ if(!LES||LES.paused) return; const g=LES.gen; const s=LES.sents[LES.si];
  if(s==null){ LES.timer=setTimeout(()=>{ if(LES&&LES.gen===g&&!LES.paused) lessonGo(LES.c,LES.i+1); },900); return; }
  $('#lsSub').textContent=s; const vn=$('#lsVoice').value, v=itVoices().find(x=>x.name===vn)||itVoices()[0], pref=VPREF[$('#lsTone').value]||VPREF.brillante, sp=+$('#lsRate').value;
  const words=s.split(/\s+/).length, est=Math.max(1800,words/(2.6*sp)*1000+400); const next=()=>{ if(!LES||LES.gen!==g||LES.paused) return; LES.si++; lessonSpeak(); };
  if(v&&'speechSynthesis' in window){ const u=new SpeechSynthesisUtterance(s); u.lang=TTSL(); u.voice=v; u.pitch=pref.pitch; u.rate=pref.rate*sp; let done=false;
    u.onend=()=>{ if(done) return; done=true; clearTimeout(LES&&LES.timer); next(); }; u.onerror=e=>{ if(done||e.error==='interrupted'||e.error==='canceled') return; done=true; next(); };
    speechSynthesis.speak(u); LES.timer=setTimeout(()=>{ if(!done){ done=true; speechSynthesis.cancel(); next(); } },est*2.2+3000); }
  else LES.timer=setTimeout(next,est); }
function lessonPause(){ if(!LES) return; if(LES.paused){ LES.paused=false; lsUI(); lessonSpeak(); } else { LES.paused=true; LES.gen++; clearTimeout(LES.timer); if('speechSynthesis' in window) speechSynthesis.cancel(); lsUI(); } }
function lessonEnd(){ if(!LES) return; clearTimeout(LES.timer); LES.gen++; pulseStop(); const q=LES.L.quiz; $('#lsSub').innerHTML='Lezione finita. '+(q?`<button type="button" class="btn" data-cmd="${esc(q)}">Fai il quiz</button> `:'')+'<button type="button" class="btn" id="lsAgain">Ricomincia</button>'; $$('#lsDots button').forEach(b=>{b.classList.remove('on');b.classList.add('done')}); }
function lessonStop(silent){ if(!LES) return false; clearTimeout(LES.timer); LES.gen++; if('speechSynthesis' in window) speechSynthesis.cancel(); pulseStop(); LES=null; $('#lesson').classList.remove('on'); ST.isoCtx=true; return true; }
$('#lsVoice').addEventListener('change',()=>{ if(LES&&!LES.paused) lessonGo(LES.c,LES.i); });
document.addEventListener('click',e=>{ const t=e.target; if(t.dataset?.lc!=null) lessonGo(+t.dataset.lc,0); else if(t.id==='lsPlay') lessonPause(); else if(t.id==='lsPrev') lessonGo(LES.c,LES.i-1); else if(t.id==='lsNext') lessonGo(LES.c,LES.i+1); else if(t.id==='lsX') lessonStop(); else if(t.id==='lsAgain') lessonGo(0,0); else if(t.dataset?.lesson) lessonStartKey(t.dataset.lesson); });
addEventListener('keydown',e=>{ if(e.key==='Escape'&&LES&&!SC.cur){ lessonStop(); e.stopImmediatePropagation(); } else if(e.key===' '&&LES&&!isTyping(e)&&!SC.cur){ e.preventDefault(); lessonPause(); } },true);
$('#lsList').innerHTML=LESSON_LIST.map(([k,t])=>`<button class="btn" data-lesson="${k}">${esc(t)}</button>`).join('');

/* ---------------- pannelli spostabili ---------------- */
function makeFloating(el,handle,key){
  const LS='corpo.pos.'+key; let saved=null; try{ saved=JSON.parse(localStorage.getItem(LS)||'null'); }catch(e){}
  const clampXY=(x,y,w)=>[Math.min(Math.max(80-w,x),innerWidth-80),Math.min(Math.max(0,y),innerHeight-44)];
  function apply(p){ el.classList.add('free'); const [x,y]=clampXY(p.x,p.y,p.w||300); Object.assign(el.style,{left:x+'px',top:y+'px',right:'auto',bottom:'auto',transform:'none'}); if(p.w) el.style.width=Math.min(p.w,innerWidth-8)+'px'; if(p.h) el.style.height=Math.min(p.h,innerHeight-8)+'px'; }
  function save(){ if(!el.classList.contains('free')||!el.offsetParent) return; const r=el.getBoundingClientRect(); saved={x:r.left,y:r.top,w:r.width,h:r.height}; try{ localStorage.setItem(LS,JSON.stringify(saved)); }catch(e){} }
  function reset(){ el.classList.remove('free'); ['left','top','right','bottom','width','height','transform','zIndex'].forEach(k=>el.style[k]=''); saved=null; try{ localStorage.removeItem(LS); }catch(e){} }
  function show(){ if(innerWidth<760) return; requestAnimationFrame(()=>{ if(saved) apply(saved); else if(!el.classList.contains('free')){ const r=el.getBoundingClientRect(); apply({x:r.left,y:r.top,w:r.width}); } }); }
  el.addEventListener('pointerdown',()=>{ makeFloating.z=(makeFloating.z||10)+1; el.style.zIndex=makeFloating.z; },true);
  handle.addEventListener('pointerdown',e=>{ if(e.button!==0||e.target.closest('button,select,input,a,label')) return; const r=el.getBoundingClientRect(); if(!el.classList.contains('free')) apply({x:r.left,y:r.top,w:r.width,h:r.height});
    const dx=e.clientX-r.left, dy=e.clientY-r.top; handle.setPointerCapture(e.pointerId); e.preventDefault();
    const mv=ev=>{ const [x,y]=clampXY(ev.clientX-dx,ev.clientY-dy,r.width); el.style.left=x+'px'; el.style.top=y+'px'; }; const up=()=>{ handle.removeEventListener('pointermove',mv); save(); };
    handle.addEventListener('pointermove',mv); handle.addEventListener('pointerup',up,{once:true}); handle.addEventListener('pointercancel',up,{once:true}); });
  handle.addEventListener('dblclick',e=>{ if(!e.target.closest('button,select,input')){ reset(); show(); } });
  if('ResizeObserver' in window) new ResizeObserver(()=>{ clearTimeout(el._rs); el._rs=setTimeout(save,350); }).observe(el);
  return {show,reset};
}
const LFLOAT=makeFloating($('#lesson'),$('#lesson .lsHead'),'lezione');
$('#lsMin').addEventListener('click',()=>{ const m=$('#lesson').classList.toggle('min'); $('#lsMin').textContent=m?'▔':'▁'; });
$('#lsPos').addEventListener('click',()=>{ LFLOAT.reset(); LFLOAT.show(); });

/* ---------------- script ---------------- */
const SFLOAT=makeFloating($('#script'),$('#script .scHead'),'script');
// tutti i pannelli sono spostabili (trascina la barretta ⠿ o il titolo) e ridimensionabili (angolo in basso a destra); doppio clic sulla barretta li rimette al loro posto
const FLOATS={};
function floatify(sel,key,hsel,label,nores){ const el=$(sel); if(!el||FLOATS[key]) return; let h=hsel?el.querySelector(hsel):null;
  if(!h){ h=document.createElement('div'); h.className='fgrip'; h.textContent='⠿ '+(label||''); h.title='Trascina per spostare · angolo in basso a destra per ridimensionare · doppio clic per rimettere al suo posto'; el.prepend(h); }
  else h.style.cursor='move';
  el.classList.add('fl'); if(nores) el.classList.add('nores'); const F=makeFloating(el,h,key); FLOATS[key]=F;
  h.addEventListener('pointerup',()=>setTimeout(()=>{ if(!el.classList.contains('free')||!el.style.height) return; const r=el.getBoundingClientRect(); if(r.bottom>innerHeight-6) el.style.height=Math.max(120,innerHeight-r.top-8)+'px'; },30));
  let vis=false; const chk=()=>{ const v=!!el.offsetParent||getComputedStyle(el).display!=='none'&&el.getClientRects().length>0; if(v&&!vis){ F.show(); if(key==='pannello') requestAnimationFrame(()=>requestAnimationFrame(()=>{ if(el.classList.contains('free')&&!el.style.height){ const r=el.getBoundingClientRect(); el.style.height=Math.max(200,Math.min(innerHeight-r.top-12,innerHeight-80))+'px'; } })); } vis=v; };
  new MutationObserver(chk).observe(el,{attributes:true,attributeFilter:['class','style']}); chk(); }
floatify('#panel','pannello',null,'pannello',false);
floatify('#card','scheda',null,'scheda',false);
floatify('#cmd','comandi',null,'comandi',true);
floatify('#quiz','quiz',null,'quiz',false);
floatify('#scRun','scriptbadge',null,'script',true);

const SC={cur:null,rate:1.2,msgs:false,voiceRate:1};
const scT=$('#scText'), scN=$('#scNums');
function scNums(cur,bad){ const n=scT.value.split('\n').length; let h=''; for(let i=0;i<n;i++){ const c=i===cur?'cur':(bad&&bad.has(i)?'bad':''); h+=(c?`<span class="${c}">${i+1}</span>`:(i+1))+'\n'; } scN.innerHTML=h; scN.scrollTop=scT.scrollTop; }
scT.addEventListener('input',()=>{ scNums(); try{ localStorage.setItem(EN?'corpo.script.en':'corpo.script',scT.value); }catch(e){} }); scT.addEventListener('scroll',()=>{ scN.scrollTop=scT.scrollTop; });
function scLog(msg,cls){ const d=document.createElement('div'); if(cls) d.className=cls; d.textContent=msg; const L=$('#scLog'); L.append(d); while(L.children.length>200) L.firstChild.remove(); L.scrollTop=L.scrollHeight; }
function parseScript(src){ const lines=src.split(/\r?\n/), root=[], stack=[{body:root}], errs=[];
  lines.forEach((raw,i)=>{ const t=I18N.scriptLine(raw.trim()); if(!t||/^(#|\/\/)/.test(t)) return; let m;
    if(m=t.match(/^ripeti\s+(\d+)(\s+volte)?\s*:?$/i)){ const nd={k:'loop',n:Math.min(+m[1],1000),body:[],line:i}; stack.at(-1).body.push(nd); stack.push(nd); return; }
    if(/^fine(\s+ripeti)?\s*$/i.test(t)){ if(stack.length>1) stack.pop(); else errs.push({line:i,msg:'«fine» senza «ripeti»'}); return; }
    stack.at(-1).body.push({k:'line',t,line:i}); });
  if(stack.length>1) errs.push({line:stack.at(-1).line,msg:'«ripeti» senza «fine»'}); return {body:root,errs}; }
function scSleep(ms,run){ return new Promise(res=>{ const t=setTimeout(res,ms); run.wake=()=>{ clearTimeout(t); res(); }; }); }
function scWaitUser(run){ $('#scRunT').textContent='In attesa: spazio, → o ▶'; $('#scRunNext').style.display=''; return new Promise(res=>{ run.wake=()=>{ $('#scRunT').textContent='Script in corso'; $('#scRunNext').style.display='none'; res(); }; }); }
let CAPF=null, CAPFS=20, CAPOFF=false; try{ CAPFS=+localStorage.getItem('cap.fs')||20; }catch(e){}
function capInit(){ if(CAPF) return; const c=$('#scCap'); CAPF=makeFloating(c,c.querySelector('.capH'),'sottotitolo'); c.style.setProperty('--capfs',CAPFS+'px');
  const fs=d=>{ CAPFS=Math.max(12,Math.min(40,CAPFS+d)); c.style.setProperty('--capfs',CAPFS+'px'); try{ localStorage.setItem('cap.fs',CAPFS); }catch(e){} };
  $('#capSm').onclick=()=>fs(-2); $('#capLg').onclick=()=>fs(2); $('#capHide').onclick=()=>{ CAPOFF=true; c.classList.add('off'); }; }
function scCaption(txt){ capInit(); const c=$('#scCap'); if(txt){ $('#scCapT').textContent=txt; const was=c.classList.contains('on'); c.classList.add('on'); if(!was) CAPF.show(); } else { c.classList.remove('on'); CAPOFF=false; c.classList.remove('off'); } }
function scSpeak(txt,run){ txt=I18N.tr(txt); scCaption(txt); return new Promise(res=>{ let done=false; const fin=()=>{ if(done) return; done=true; clearTimeout(tm); res(); }; run.wake=()=>{ try{ speechSynthesis.cancel(); }catch(e){} fin(); };
    const est=Math.max(1500,txt.split(/\s+/).length/2.6*1000/SC.voiceRate+500); let tm=setTimeout(fin,est*2.5+3000); const vs=itVoices(); if(!vs.length){ clearTimeout(tm); tm=setTimeout(fin,est); return; }
    const vn=SC.voice||$('#lsVoice').value; const v=vs.find(x=>x.name===vn)||vs.find(x=>vn&&x.name.toLowerCase().includes(vn.toLowerCase()))||vs[0]; const pref=VPREF[$('#lsTone').value]||VPREF.brillante;
    const u=new SpeechSynthesisUtterance(txt); u.lang=TTSL(); u.voice=v; u.pitch=pref.pitch; u.rate=pref.rate*SC.voiceRate; u.onend=fin; u.onerror=fin; try{ speechSynthesis.cancel(); }catch(e){} speechSynthesis.speak(u); }); }
async function scExecLine(t,run){ const low=t.toLowerCase(); let m;
  if(m=t.match(/^(?:di|dì|leggi|narra)\s*[:"«]\s*(.+?)["»]?\s*$/i)) return scSpeak(m[1],run);
  if(m=t.match(/^(?:scrivi|sottotitolo|titolo)\s*[:"«]\s*(.+?)["»]?\s*$/i)){ scCaption(m[1]); return; }
  if(/^(togli|pulisci|nascondi)\s+(il\s+)?(sottotitolo|titolo|testo)$/.test(low)){ scCaption(''); return; }
  if(/^(attendi|aspetta|pausa)\s+(fine\s+lezione|la\s+fine\s+della\s+lezione)$/.test(low)){ while(LES&&!run.stop) await scSleep(500,run); return; }
  if(/^(attendi|aspetta|pausa)(\s+(un\s+)?(clic|click|tasto|invio|spazio|me))?$/.test(low)) return scWaitUser(run);
  if(m=low.match(/^(?:attendi|aspetta|pausa)\s+(\d+(?:[.,]\d+)?)\s*(ms|millisecondi)?/)){ const v=parseFloat(m[1].replace(',','.')); return scSleep(m[2]?v:v*1000,run); }
  if(/^ritmo\b/.test(low)){ const n=parseFloat((low.match(/(\d+(?:[.,]\d+)?)/)||[0,'1.2'])[1].replace(',','.')); SC.rate=Math.min(Math.max(n,0),30); return; }
  if(m=t.match(/^voce\s*:\s*(.+)$/i)){ SC.voice=m[1].trim(); return; }
  if(/^velocit[aà]\s+(della\s+)?voce\b/.test(low)){ const n=parseFloat((low.match(/(\d+(?:[.,]\d+)?)/)||[0,'1'])[1].replace(',','.')); SC.voiceRate=Math.min(Math.max(n,0.5),2); return; }
  if(/^messaggi\s+(s[iì]|on)/.test(low)){ SC.msgs=true; return; } if(/^messaggi\s+(no|off)/.test(low)){ SC.msgs=false; return; }
  if(/^console\s+(nascondi|chiudi)/.test(low)){ $('#script').classList.remove('on'); return; } if(/^console\s+(mostra|apri)/.test(low)){ $('#script').classList.add('on'); SFLOAT.show(); return; }
  if(/^(termina|fine script|esci)$/.test(low)){ run.stop=true; return; }
  const was=SILENT; SILENT=!SC.msgs; let r; try{ r=runCommand(I18N.en2it(t),false); } finally{ SILENT=was; } if(r&&!r.ok) throw new Error('comando non capito');
  if(SC.rate>0) await scSleep(SC.rate*1000,run); }
async function scRunBody(body,run){ for(const nd of body){ if(run.stop) return; if(nd.k==='loop'){ for(let i=0;i<nd.n&&!run.stop;i++) await scRunBody(nd.body,run); continue; }
  run.line=nd.line; if(run.ui) scNums(nd.line,run.bad);
  try{ await scExecLine(nd.t,run); if(run.ui) scLog((nd.line+1)+'  '+nd.t,'i'); } catch(e){ run.errors.push({riga:nd.line+1,testo:nd.t,errore:e.message}); run.bad.add(nd.line); scLog((nd.line+1)+'  '+nd.t+'  ← '+e.message,'e'); if(run.strict) run.stop=true; }
  await new Promise(r=>setTimeout(r,0)); } }
async function scRun(src,opt={}){ if(SC.cur) scStop(); const P=parseScript(src); const run={stop:false,errors:[],bad:new Set(P.errs.map(e=>e.line)),ui:(opt.from||'console')==='console',wake:null,line:-1,strict:/^\s*#\s*!?\s*rigoroso/m.test(src),from:opt.from||'console'};
  SC.cur=run; SC.rate=1.2; SC.msgs=false; SC.voice=null; SC.voiceRate=1; for(const e of P.errs) scLog('riga '+(e.line+1)+': '+e.msg,'e');
  if(P.errs.length){ SC.cur=null; return {ok:false,errori:P.errs.map(e=>({riga:e.line+1,errore:e.msg}))}; }
  $('#scState').textContent='in esecuzione'; $('#scRun').classList.add('on'); $('#scRunNext').style.display='none'; if($('#scHide').checked&&run.from==='console') $('#script').classList.remove('on'); scLog('▶ inizio','o'); const t0=performance.now();
  try{ await scRunBody(P.body,run); } finally{ if(SC.cur===run) SC.cur=null; $('#scRun').classList.remove('on'); scCaption(''); try{ speechSynthesis.cancel(); }catch(e){}
    $('#scState').textContent=run.stopped?'fermato':(run.errors.length?run.errors.length+(run.errors.length>1?' errori':' errore'):'completato'); scNums(-1,run.bad);
    scLog((run.stopped?'■ fermato':'✔ fine')+' — '+((performance.now()-t0)/1000).toFixed(1)+' s'+(run.errors.length?', '+run.errors.length+' righe non eseguite':''),run.errors.length?'e':'o'); if($('#scHide').checked&&run.from==='console') $('#script').classList.add('on'); }
  return {ok:!run.errors.length&&!run.stopped,fermato:!!run.stopped,errori:run.errors}; }
function scStop(){ const r=SC.cur; if(!r) return false; r.stop=true; r.stopped=true; if(r.wake) r.wake(); try{ speechSynthesis.cancel(); }catch(e){} return true; }
function scWake(){ const r=SC.cur; if(r&&r.wake){ r.wake(); return true; } return false; }
const selSrc=()=>{ const a=scT.selectionStart,b=scT.selectionEnd; return b>a?scT.value.slice(0,a).replace(/[^\n]/g,'')+scT.value.slice(a,b):null; };
$('#scGo').addEventListener('click',()=>scRun(selSrc()||scT.value));
scT.addEventListener('keydown',e=>{ if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){ e.preventDefault(); let src=selSrc(); if(!src){ const a=scT.selectionStart, s=scT.value.lastIndexOf('\n',a-1)+1, en=scT.value.indexOf('\n',a); src=scT.value.slice(0,s).replace(/[^\n]/g,'')+scT.value.slice(s,en<0?undefined:en); } scRun(src); }
  else if(e.key==='Tab'){ e.preventDefault(); scT.setRangeText('  ',scT.selectionStart,scT.selectionEnd,'end'); scNums(); } });
$('#scStop').addEventListener('click',scStop); $('#scRunStop').addEventListener('click',scStop); $('#scRunNext').addEventListener('click',scWake); $('#scX').addEventListener('click',()=>$('#script').classList.remove('on'));
$('#bScript').addEventListener('click',()=>{ const on=$('#script').classList.toggle('on'); if(on){ SFLOAT.show(); scNums(); scT.focus(); } });
addEventListener('keydown',e=>{ if(!SC.cur) return; if(e.key==='Escape'){ scStop(); e.stopImmediatePropagation(); e.preventDefault(); } else if((e.key===' '||e.key==='ArrowRight'||e.key==='PageDown')&&!isTyping(e)&&SC.cur.wake&&$('#scRunNext').style.display!=='none'){ e.preventDefault(); e.stopImmediatePropagation(); scWake(); } },true);
$('#scSave').addEventListener('click',()=>{ const b=new Blob([scT.value],{type:'text/plain'}); const a=document.createElement('a'); a.href=URL.createObjectURL(b); a.download='presentazione.txt'; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),2000); });
$('#scOpen').addEventListener('click',()=>$('#scFile').click()); $('#scFile').addEventListener('change',async e=>{ const f=e.target.files[0]; if(!f) return; scT.value=await f.text(); scNums(); e.target.value=''; });
const SC_EX={
'Guida alla sintassi':`# OGNI RIGA È UN COMANDO DELL'APP, eseguito direttamente
# (le stesse frasi della barra dei comandi). Le righe con # sono commenti.
ripristina tutto
inquadra il cuore
zoom avanti 1.5x in 2 secondi
mostra solo il cuore
ruota la vista a destra di 90 gradi
colora di giallo il pancreas
ripristina tutto
# Istruzioni in più: attendi 2 · attendi (spazio o →) · di: testo · scrivi: testo
# togli sottotitolo · ritmo 1.5 · voce: Elsa · velocità voce 1.1 · messaggi sì/no
# ripeti 3 ... fine · attendi fine lezione · termina · Esc ferma lo script`,
'Dai muscoli agli organi':`ripristina tutto
ritmo 1.5
scrivi: Dagli strati muscolari agli organi
vista anteriore
togli i muscoli superficiali
togli un altro strato
togli un altro strato
nascondi i muscoli
organi
inquadra il fegato
di: Il fegato è il più grande organo interno del corpo.
inquadra lo stomaco
inquadra l'intestino crasso
attendi
ripristina tutto`,
'Il cuore che batte':`ripristina tutto
cuore e vasi
inquadra il cuore
di: Ecco il cuore, con le sue quattro cavità.
mostra solo il cuore
ruota la vista a sinistra di 180 gradi
attendi 2
ripristina tutto`};
if(EN){ for(const k in SC_EX) delete SC_EX[k]; Object.assign(SC_EX,{
'Syntax guide':`# EVERY LINE IS AN APP COMMAND, run directly
# (the same phrases as the command bar). Lines with # are comments.
reset all
focus on the heart
zoom in 1.5x in 2 seconds
rotate the view left by 90 degrees
colour the pancreas yellow
transverse section at 125 cm
remove the section
reset all
# Scripts only: wait 2 · wait · say: text · write: text · remove subtitle
# pace 1.5 · voice: Daniel · voice speed 1.1 · messages on/off · repeat 3 ... end
`,
'From the muscle layers to the organs':`reset all
pace 1.5
write: From the muscle layers to the organs
front view
remove the superficial muscles
remove another layer
remove another layer
hide the muscles
focus on the liver
say: The liver is the largest internal organ of the body.
focus on the stomach
focus on the large intestine
wait
reset all`,
'Heart and vessels':`reset all
heart and vessels
focus on the heart
say: Here is the heart, with its four chambers.
only the heart
rotate the view left by 180 degrees
wait 2
reset all`}); }
$('#scEx').insertAdjacentHTML('beforeend',Object.keys(SC_EX).map(k=>`<option>${esc(k)}</option>`).join(''));
$('#scEx').addEventListener('change',e=>{ const k=e.target.value; if(!k) return; scT.value=SC_EX[k]; scNums(); e.target.value=''; try{ localStorage.setItem(EN?'corpo.script.en':'corpo.script',scT.value); }catch(_){} });
{ const DEF=SC_EX[EN?'Syntax guide':'Guida alla sintassi']; try{ scT.value=localStorage.getItem(EN?'corpo.script.en':'corpo.script')||DEF; }catch(e){ scT.value=DEF; } } scNums();
window.Corpo=Object.freeze({ esegui:src=>scRun(String(src),{from:'api'}), ferma:scStop, continua:scWake, comando:t=>runCommand(String(t)), stato:()=>({inEsecuzione:!!SC.cur,lezione:!!LES,selezione:selected?PARTS[selected].it:null}) });

/* ---------------- ciclo ---------------- */
function loop(t){ requestAnimationFrame(loop);
  if(camAnim){ const k=Math.min(1,(t-camAnim.t0)/camAnim.ms), e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2; controls.target.lerpVectors(camAnim.a,camAnim.ta,e); camera.position.lerpVectors(camAnim.b,camAnim.pa,e); if(k>=1) camAnim=null; dirty=true; }
  pulseTick(t); const ch=controls.update(); if(ch) dirty=true; if(controls.autoRotate) dirty=true;
  if(dirty){ renderer.render(scene,camera); dirty=false; if(t>labTimer){ labTimer=t+(camAnim||controls.autoRotate||PULSE.length?220:120); placeLabels(); } } }
(async()=>{ resize(); try{ await loadAll(); }catch(e){ $('#lt').textContent='Errore nel caricamento: '+e.message; console.error(e); return; }
  buildPanel(); applyPreset('Muscoli'); $('#load').remove(); requestAnimationFrame(loop);
  const P=new URLSearchParams(location.search); const sf=P.get('script'); if(sf&&/^[\w./-]+\.txt$/.test(sf)&&!sf.includes('..')&&!sf.startsWith('/')){ try{ const r=await fetch(sf); if(r.ok){ scT.value=await r.text(); scNums(); $('#script').classList.add('on'); SFLOAT.show(); if(P.get('avvia')==='1') setTimeout(()=>scRun(scT.value),800); } }catch(e){} }
  const c=P.get('cmd'); if(c) runCommand(c);
  aiStart();
  try{ I18N.button(document.getElementById('bReset')); }catch(e){}
  window.__corpo={PARTS,MESH,findTarget,runCommand,ST,camera,controls,LABELS,lessonActions,execClause,norm,lessonKeyFor};
})();
