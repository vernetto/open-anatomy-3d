import { readParts } from './glbparts.mjs';
const SRC='/home/pvernetto/tmp/claude-1000/s/512589732332/scratchpad/corpo/corpo-umano-3d/';
const v = await readParts(SRC+'visceri.glb'); const s = await readParts(SRC+'scheletro.glb');
const sl=(id,g,axis,step,filt)=>{const m=g.get(id),P=m.pos,b={};for(let i=0;i<P.length;i+=3){const p=[P[i]*1000,P[i+1]*1000,P[i+2]*1000];if(filt&&!filt(p))continue;const k=Math.round(p[axis]/step);(b[k]||=[]).push(p)}
 return Object.keys(b).map(Number).sort((a,b)=>a-b).map(k=>{const a=b[k],n=a.length,c=[0,1,2].map(j=>a.reduce((s,p)=>s+p[j],0)/n),mn=[0,1,2].map(j=>Math.min(...a.map(p=>p[j]))),mx=[0,1,2].map(j=>Math.max(...a.map(p=>p[j])));return `${k*step}: n${n} c[${c.map(x=>x.toFixed(0))}] x${mn[0].toFixed(0)}..${mx[0].toFixed(0)} y${mn[1].toFixed(0)}..${mx[1].toFixed(0)} z${mn[2].toFixed(0)}..${mx[2].toFixed(0)}`}).join('\n')};
const which=process.argv[2];
const G={v2118:v,v2140:v,v2119:v,v2208:v,v2209:v,v2210:v,v2211:v,v2139:v,v2212:v,v2117:v,s38:s,s39:s,s161:s,s37:s,s35:s,s182:s,s14:s,s13:s};
console.log(sl(which,G[which],+process.argv[3],+process.argv[4]));
