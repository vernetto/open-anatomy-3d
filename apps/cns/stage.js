/* Palco delle foto: immagine grande con zoom, trascinamento, puntini, nomi che non si sovrappongono, aree colorate.
   new Stage({onPick(id,i), onPoint(x,y)}) -> .el ; .load(chiave, opzioni) ; .focus(x,y,z) ; .refresh() */
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const TERR={latb:[['mca','.10,.60 .07,.45 .15,.29 .27,.19 .40,.13 .52,.12 .66,.15 .78,.27 .85,.42 .84,.58 .76,.70 .62,.74 .50,.80 .38,.84 .30,.76 .20,.74'],['aca','.02,.50 .04,.36 .12,.24 .2,.14 .33,.06 .45,.02 .55,.015 .655,.03 .74,.07 .80,.14 .78,.27 .66,.15 .52,.12 .40,.13 .27,.19 .15,.29 .07,.45 .10,.60 .05,.61'],['pca','.80,.14 .90,.28 .97,.45 .985,.60 .93,.74 .80,.80 .68,.865 .50,.885 .38,.84 .50,.80 .62,.74 .76,.70 .84,.58 .85,.42 .78,.27']]};
class Stage{
 constructor(o){
  this.o=o||{};this.z=1;this.cx=.5;this.cy=.5;this.k=null;this.opt={};
  const e=this.el=document.createElement('div');e.className='stage';e.tabIndex=0;
  e.innerHTML='<div class="pan"><img alt="" draggable="false"><svg class="ar" viewBox="0 0 100 100" preserveAspectRatio="none"></svg></div><div class="pins"></div><div class="badge"></div><div class="zb"><button data-z="in" aria-label="Zoom +">＋</button><button data-z="out" aria-label="Zoom −">－</button><button data-z="fit" aria-label="Fit">⤢</button><button data-z="full" aria-label="Fullscreen">⛶</button></div>';
  this.pan=e.querySelector('.pan');this.img=e.querySelector('img');this.svg=e.querySelector('svg');this.pins=e.querySelector('.pins');
  this.img.onerror=()=>{console.error('immagine mancante '+this.k)};
  e.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>{const a=b.dataset.z;if(a==='in')this.zoom(1.5);else if(a==='out')this.zoom(1/1.5);else if(a==='fit')this.focus(.5,.5,1);else if(document.fullscreenElement)document.exitFullscreen();else e.requestFullscreen&&e.requestFullscreen().catch(()=>{})});
  e.addEventListener('wheel',v=>{v.preventDefault();this.zoom(Math.exp(-v.deltaY*.0016),v)},{passive:false});
  e.addEventListener('keydown',v=>{const s=.12/this.z;const m={'+':()=>this.zoom(1.4),'=':()=>this.zoom(1.4),'-':()=>this.zoom(1/1.4),'0':()=>this.focus(.5,.5,1),ArrowLeft:()=>this.focus(this.cx-s,this.cy,this.z),ArrowRight:()=>this.focus(this.cx+s,this.cy,this.z),ArrowUp:()=>this.focus(this.cx,this.cy-s,this.z),ArrowDown:()=>this.focus(this.cx,this.cy+s,this.z)}[v.key];if(m){v.preventDefault();m()}});
  const P=new Map();let moved=0,d0=0;
  e.addEventListener('pointerdown',v=>{if(v.target.closest('button'))return;P.set(v.pointerId,[v.clientX,v.clientY]);moved=0;d0=0;try{e.setPointerCapture(v.pointerId)}catch(x){}});
  e.addEventListener('pointermove',v=>{const p=P.get(v.pointerId);if(!p)return;const dx=v.clientX-p[0],dy=v.clientY-p[1];moved+=Math.abs(dx)+Math.abs(dy);P.set(v.pointerId,[v.clientX,v.clientY]);
   if(P.size===2){const [a,b]=[...P.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(d0)this.zoom(d/d0,{clientX:(a[0]+b[0])/2,clientY:(a[1]+b[1])/2});d0=d;return}
   if(moved>4){this.pan.classList.remove('soft');this.cx-=dx/(this.w*this.z);this.cy-=dy/(this.h*this.z);this.place(true)}});
  const up=v=>{if(!P.delete(v.pointerId))return;d0=0;if(moved<=6&&v.type==='pointerup'&&this.o.onPoint){const r=e.getBoundingClientRect(),x=(v.clientX-r.left-this.tx)/(this.w*this.z),y=(v.clientY-r.top-this.ty)/(this.h*this.z);if(x>=0&&x<=1&&y>=0&&y<=1)this.o.onPoint(x,y)}};
  e.addEventListener('pointerup',up);e.addEventListener('pointercancel',up);
  this.ro=new ResizeObserver(()=>this.fit());this.ro.observe(e);
 }
 load(k,opt){
  this.opt=opt||{};const p=PH[k],c=CRED[k];
  if(k!==this.k){this.k=k;this.z=1;this.cx=this.cy=.5;this.pan.classList.remove('soft');this.img.src='img/'+k+'.jpg'}
  this.img.alt=this.opt.blind?(IT()?'Foto della prova':'Exam photo'):t(p.t)+'. '+t(p.d);this.ratio=c.w/c.h;
  this.el.querySelector('.badge').textContent=t({photo:['Fotografia','Photograph'],micro:['Al microscopio','Micrograph'],scan:['TC / risonanza','CT / MRI'],draw:['Disegno','Drawing']}[p.type]);
  this.pins.innerHTML='';this.fit();this.refresh();
 }
 refresh(){
  const p=PH[this.k],o=this.opt;if(!p)return;let h='';
  const ar=o.terr?(TERR[this.k]||[]).map(a=>[a[0],a[1],1]):(p.ar||[]).map(a=>[a[0],a[1],o.ar==='all'||o.ar===a[0]]);
  if(o.terr||o.ar)ar.forEach(([id,pts,on])=>{if(on)h+=`<polygon points="${pts.split(' ').map(q=>q.split(',').map(n=>+(n*100).toFixed(2)).join(',')).join(' ')}" fill="${ARC[id]||'#f2c66d'}"/>`});
  this.svg.innerHTML=h;
  let b='';const seen={};
  if(!o.nopins)p.pins.forEach((q,i)=>{if(o.only&&!o.only.includes(q[0]))return;const s=STR[q[0]],on=o.sel===q[0];b+=`<button class="pin${on?' sel':''}" data-i="${i}" style="--c:${SG[s.g].col}" aria-label="${esc(o.hide?(IT()?'Struttura nascosta ':'Hidden structure ')+(i+1):t(s.n))}"><i></i><span>${o.hide?'?':esc(t(s.n))}</span></button>`});
  if(!o.nopins&&!o.only)(p.fi||[]).forEach((q,i)=>{b+=`<button class="pin fi" data-f="${i}" style="--c:#ff6f5e" aria-label="${esc(o.hide?'?':t([q[2],q[3]]))}"><i></i><span>${o.hide?'?':esc(t([q[2],q[3]]))}</span></button>`});
  if(o.target)b+=`<div class="tgt" data-t="1"><b></b></div>`;
  if(o.mark)b+=`<div class="mk ${o.mark[2]}" data-m="1"></div>`;
  this.pins.innerHTML=b;
  this.pins.querySelectorAll('.pin').forEach(x=>x.onclick=v=>{v.stopPropagation();if(this.o.onPick)x.dataset.f!=null?this.o.onPick(null,+x.dataset.f):this.o.onPick(p.pins[+x.dataset.i][0],+x.dataset.i)});
  this.place();
 }
 fit(){const W=this.el.clientWidth,H=this.el.clientHeight;if(!W||!H||!this.ratio)return;this.W=W;this.H=H;let w=W,h=W/this.ratio;if(h>H){h=H;w=H*this.ratio}this.w=w;this.h=h;this.pan.style.width=w+'px';this.pan.style.height=h+'px';this.place(true)}
 focus(x,y,z){this.pan.classList.toggle('soft',!calm());this.cx=x;this.cy=y;this.z=clamp(z,1,8);this.place()}
 zoom(f,v){this.pan.classList.remove('soft');const z=clamp(this.z*f,1,8);if(v&&this.w){const r=this.el.getBoundingClientRect(),px=v.clientX-r.left,py=v.clientY-r.top,x=(px-this.tx)/(this.w*this.z),y=(py-this.ty)/(this.h*this.z);this.cx=x+(this.W/2-px)/(this.w*z);this.cy=y+(this.H/2-py)/(this.h*z)}this.z=z;this.place()}
 place(fast){
  if(!this.w)return;const w=this.w*this.z,h=this.h*this.z,mx=Math.min(.5,this.W/2/w),my=Math.min(.5,this.H/2/h);
  this.cx=clamp(this.cx,mx,1-mx);this.cy=clamp(this.cy,my,1-my);
  this.tx=this.W/2-this.cx*w;this.ty=this.H/2-this.cy*h;
  this.pan.style.transform=`translate(${this.tx}px,${this.ty}px) scale(${this.z})`;this.pins.classList.toggle('soft',this.pan.classList.contains('soft'));
  const p=PH[this.k],o=this.opt,at=(x,y)=>[this.tx+x*w,this.ty+y*h];
  const box=[],els=[...this.pins.querySelectorAll('.pin')];
  const pos=els.map(e=>{const q=e.dataset.f!=null?p.fi[+e.dataset.f]:p.pins[+e.dataset.i];return e.dataset.f!=null?at(q[0],q[1]):at(q[1],q[2])});
  els.forEach((e,i)=>{const [x,y]=pos[i];e.style.transform=`translate(${x}px,${y}px)`;e.style.visibility=x<-5||y<-5||x>this.W+5||y>this.H+5?'hidden':'';box.push([x-7,y-7,14,14])});
  // nomi: prova destra, sinistra, sopra, sotto; se non c'e' posto resta solo il puntino
  const order=els.map((e,i)=>i).sort((a,b)=>els[b].classList.contains('sel')-els[a].classList.contains('sel'));
  const hit=(b,me)=>b[0]<2||b[1]<2||b[0]+b[2]>this.W-2||b[1]+b[3]>this.H-2||box.some((c,j)=>j!==me&&b[0]<c[0]+c[2]&&b[0]+b[2]>c[0]&&b[1]<c[1]+c[3]&&b[1]+b[3]>c[1]);
  order.forEach(i=>{const e=els[i],s=e.lastElementChild,sel=e.classList.contains('sel');if((!o.names&&!sel)||e.style.visibility==='hidden'){s.className='off';return}
   const [x,y]=pos[i];s.className='';const sw=s.offsetWidth,sh=s.offsetHeight;
   const c=[[12,-sh/2],[-12-sw,-sh/2],[-sw/2,-12-sh],[-sw/2,12],[10,-sh-6],[10,6],[-10-sw,-sh-6],[-10-sw,6]];
   let ok=c.find(d=>!hit([x+d[0],y+d[1],sw,sh],i));if(!ok&&sel)ok=[clamp(12,2-x,this.W-sw-2-x),14];
   if(!ok){s.className='off';return}s.style.left=ok[0]+'px';s.style.top=ok[1]+'px';box.push([x+ok[0],y+ok[1],sw,sh])});
  const tg=this.pins.querySelector('.tgt');if(tg){const [x,y]=at(o.target[0],o.target[1]);tg.style.transform=`translate(${x}px,${y}px)`}
  const mk=this.pins.querySelector('.mk');if(mk){const [x,y]=at(o.mark[0],o.mark[1]);mk.style.transform=`translate(${x}px,${y}px)`}
 }
}
const ARC={frontal:'#ff6f5e',parietal:'#6fb6ff',temporal:'#5ec98b',occipital:'#b07ad8',limbic:'#f2c66d',aca:'#6fb6ff',mca:'#ff6f5e',pca:'#5ec98b'};
const creditHtml=k=>{const c=CRED[k];return `${IT()?'Foto':'Photo'}: <a href="${esc(c.p)}" target="_blank" rel="noopener">${esc(c.a)}</a> · ${c.u?`<a href="${esc(c.u)}" target="_blank" rel="noopener">${esc(c.l)}</a>`:esc(c.l)} · Wikimedia Commons`};

/* ---------- prove sulle foto ----------
   PAR: strutture che contengono o si confondono con un'altra: non vengono mai offerte come risposta sbagliata. */
const PAR={insula:'cortex',heschl:'temporal cortex',cing:'limbic cortex frontal parietal',paraH:'limbic temporal cortex',uncus:'limbic temporal cortex paraH',paracent:'frontal parietal cortex precg postcg',
 precg:'frontal cortex',sfg:'frontal cortex',mfg:'frontal cortex',ifg:'frontal cortex',orbg:'frontal cortex',rectus:'frontal cortex orbg',fpole:'frontal cortex sfg mfg orbg rectus',
 postcg:'parietal cortex',spl:'parietal cortex',smg:'parietal cortex',ang:'parietal cortex',precuneus:'parietal cortex',stg:'temporal cortex',mtg:'temporal cortex',itg:'temporal cortex',fusi:'temporal occipital cortex itg',tpole:'temporal cortex stg mtg itg',lingual:'occipital cortex',cuneus:'occipital cortex',opole:'occipital cortex cuneus lingual',
 hippo:'limbic temporal hdent',dentg:'hippo',limbic:'cortex cing paraH',frontal:'cortex',parietal:'cortex',temporal:'cortex',occipital:'cortex',cortex:'hemi',white:'hemi',
 cc:'white hemi',ccG:'cc white',ccR:'cc white ccG',ccS:'cc white',fornix:'white limbic',acomm:'white',capint:'white',septum:'',put:'lent',pall:'lent',caud:'',claus:'',
 pulv:'thal',lgn:'thal pulv',mgn:'thal pulv',adhes:'thal v3',mamm:'hypo',infund:'hypo pit',v3:'thal hypo',otract:'n2 chiasm',chiasm:'n2 otract',
 ped:'mid',interp:'mid',tectum:'mid',scol:'tectum mid',icol:'tectum mid',tegm:'mid pons retic',sn:'mid ped tegm',rn:'mid tegm',basS:'pons',facol:'pons v4 tegm',trigH:'med v4 trigV',trigV:'med v4 trigH',vestA:'med pons v4',postr:'med v4 trigV',pyr:'med',decuss:'med pyr cord',olive:'med',tubG:'med gra',tubC:'med cun',icp:'med cbH',mcp:'pons cbH',scp:'mid pons',smv:'v4 scp',v4:'pons med',aqu:'mid tectum tegm',
 verm:'cbH cbAnt cbPost',cbAnt:'cbH verm',cbPost:'cbH verm tons',floc:'cbH',nodu:'verm cbH',tons:'cbH cbPost',fPrim:'cbH cbAnt cbPost verm',fHor:'cbH cbPost',arbor:'white cbH verm',dent:'arbor white cbH',mol:'cortex',granL:'cortex',
 conus:'cord',filum:'cauda',cauda:'roA roP nSp',roA:'nSp cauda',roP:'nSp cauda',hA:'cord',hP:'cord',canal:'cord',fP:'white cord gra cun',gra:'fP white cord',cun:'fP white cord',fL:'white cord',fA:'white cord',fma:'cord fA',smp:'cord fP',dentL:'pia',dSp:'dura',
 falx:'dura',tent:'dura',notch:'tent',granu:'arach dura',sss:'dura falx',strS:'dura tent falx',trS:'dura tent',iss:'dura falx',conf:'dura sss strS trS',pia:'cortex arach',arach:'pia',
 vLa:'vL',vLo:'vL',vLt:'vL',chor:'vL vLa vLo vLt v4',monro:'vL v3 fornix',purk:'cortex',mneu:'neurop',pyrN:'cortex neurop',glia:'neurop',mma:'dura',gcv:'',fLong:'falx',scv:'',n3:'',n4:''};
const parents=id=>{const r=new Set(),go=x=>(PAR[x]||'').split(' ').forEach(y=>{if(y&&!r.has(y)){r.add(y);go(y)}});go(id);return r};
const clash=(a,b)=>a===b||parents(a).has(b)||parents(b).has(a);
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const examPhotos=()=>PHOTOS.filter(p=>!p.lab&&p.type!=='draw'&&p.k!=='sea');
function examItems(sec){const r=[];examPhotos().forEach(p=>{if(sec&&p.sec!==sec)return;p.pins.forEach((q,i)=>{if(!['hemi','cortex'].includes(q[0]))r.push({ph:p.k,i,id:q[0]})})});return r}
function optionsFor(it){const near=PH[it.ph].pins.map(q=>q[0]),g=STR[it.id].g;const pool=[...new Set([...shuf(near),...shuf(Object.keys(STR).filter(k=>STR[k].g===g&&!STR[k].x)),...shuf(Object.keys(STR).filter(k=>!STR[k].x))])];
 const out=[];for(const k of pool){if(out.length===3)break;if(['hemi','cortex','white'].includes(k)||clash(k,it.id)||out.some(o=>clash(o,k)))continue;if(t(STR[k].n)===t(STR[it.id].n))continue;out.push(k)}return shuf([it.id,...out])}
/* Trovala: vince il puntino piu' vicino, corretto per la forma dell'immagine */
function judge(ph,id,x,y){const c=CRED[ph],r=c.h/c.w,d=q=>Math.hypot(q[1]-x,(q[2]-y)*r);const pins=PH[ph].pins,mine=Math.min(...pins.filter(q=>q[0]===id).map(d));if(mine<.022)return{ok:true,mine};const n=pins.slice().sort((a,b)=>d(a)-d(b))[0];const ok=(n[0]===id||parents(n[0]).has(id))&&mine<.3;return{ok,mine,near:d(n)<.12?n[0]:null}}
const MATCH=[['precg',['Muove la metà opposta del corpo','Moves the opposite half of the body']],['postcg',['Sente tatto e posizione della metà opposta','Senses touch and position of the opposite half']],['ifg',['A sinistra, prepara la parola','On the left, prepares speech']],['stg',['Udito e comprensione delle parole','Hearing and understanding words']],['sCalc',['Ai suoi bordi arriva la vista','Vision arrives along its edges']],['fusi',['Riconosce volti e parole scritte','Recognises faces and written words']],['insula',['Gusto, visceri, sgradevolezza del dolore','Taste, organs, unpleasantness of pain']],['orbg',['Pesa conseguenze e regole sociali','Weighs consequences and social rules']],['ang',['Collega le lettere al significato','Links letters to meaning']],
['hippo',['Registra i ricordi nuovi','Records new memories']],['cc',['Unisce i due emisferi','Joins the two hemispheres']],['capint',['Passaggio stretto di tutte le fibre motorie','Narrow passage for all motor fibres']],['put',['Abitudini motorie, avvio dei gesti','Motor habits, starting movements']],['thal',['Stazione di passaggio verso la corteccia','Relay station to the cortex']],['hypo',['Temperatura, fame, sete, ormoni','Temperature, hunger, thirst, hormones']],['pineal',['Produce melatonina di notte','Makes melatonin at night']],['pit',['Libera ormoni nel sangue','Releases hormones into the blood']],['lgn',['Stazione talamica della vista','Thalamic relay for vision']],['mgn',['Stazione talamica dell\'udito','Thalamic relay for hearing']],['fornix',['Porta fuori i segnali dell\'ippocampo','Carries signals out of the hippocampus']],
['sn',['Dà dopamina allo striato','Supplies dopamine to the striatum']],['scol',['Riflessi dello sguardo','Gaze reflexes']],['icol',['Tappa della via uditiva nel tronco','Brainstem stop of the auditory pathway']],['med',['Ritmo del respiro e del cuore','Breathing and heart rhythm']],['decuss',['Qui incrocia la via del movimento','The movement pathway crosses here']],['postr',['Assaggia il sangue e può far vomitare','Tastes the blood and can cause vomiting']],['mcp',['Porta i segnali dal ponte al cervelletto','Carries signals from pons to cerebellum']],
['verm',['Equilibrio del tronco e postura','Trunk balance and posture']],['cbH',['Precisione dei gesti dallo stesso lato','Precise movements on the same side']],['nodu',['Equilibrio e sguardo fermo','Balance and steady gaze']],['purk',['Unica uscita della corteccia cerebellare','Only output of the cerebellar cortex']],['dent',['Nucleo profondo più grande del cervelletto','Largest deep nucleus of the cerebellum']],
['hA',['Contiene i motoneuroni','Contains motor neurons']],['hP',['Riceve le sensazioni nel midollo','Receives sensation in the cord']],['gra',['Tatto fine della gamba','Fine touch from the leg']],['cun',['Tatto fine del braccio','Fine touch from the arm']],['cauda',['Radici sotto la fine del midollo','Roots below the end of the cord']],
['chor',['Produce il liquor','Makes the CSF']],['granu',['Riporta il liquor nel sangue','Returns CSF to the blood']],['aqu',['Punto più stretto del percorso del liquor','Narrowest point of the CSF route']],['tent',['Separa cervello e cervelletto','Separates cerebrum and cerebellum']],['falx',['Separa i due emisferi','Separates the two hemispheres']],['mca',['Irrora viso, mano e linguaggio','Supplies face, hand and language']],['aca',['Irrora l\'area motoria della gamba','Supplies the leg motor area']],['pca',['Irrora il lobo occipitale','Supplies the occipital lobe']],['bas',['Irrora il ponte','Supplies the pons']]];
