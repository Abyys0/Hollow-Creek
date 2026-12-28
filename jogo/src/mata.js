// floresta: arvores e mato modelados, em blocos, com troca de detalhe pela distancia
import * as THREE from 'three';import * as SH from './shaders.js';
export async function criaMata({H,blob,gun,TX,zones,mk}){
 const E=H.mata,ME=[];for(let i=0;i<E.mesh.length;i++){const e=E.mesh[i],b=await gun(blob('f:'+i));let p=0;const take=(T,n)=>{const a=new T(b.buffer,b.byteOffset+p,n);p+=a.byteLength;return a};
  ME.push({...e,position:new THREE.BufferAttribute(take(Float32Array,e.nv*3),3),uv:new THREE.BufferAttribute(take(Float32Array,e.nv*2),2),aN:new THREE.BufferAttribute(take(Int8Array,e.nv*4),4,true),aC:new THREE.BufferAttribute(take(Uint8Array,e.nv*4),4,true),ix:new THREE.BufferAttribute(take(Uint32Array,e.ni),1)})}
 const I=new Float32Array((await gun(blob('f:i'))).buffer);const MA=mk(SH.MATAVS,SH.MATAFS,{map:{value:TX.mata}},{defines:{FOLHA:1}}),MS=mk(SH.MATAVS,SH.MATAFS,{map:{value:TX.solo}});
 const S=13,B=new Map();for(let i=0;i<E.n;i++){const o=i*10,k=Math.floor(I[o+2]/S)+','+Math.floor(I[o+3]/S);let b=B.get(k);if(!b)B.set(k,b=[]);b.push(o)}
 const G=(m,L)=>{const e=ME[m],g=new THREE.InstancedBufferGeometry();g.setAttribute('position',e.position);g.setAttribute('uv',e.uv);g.setAttribute('aN',e.aN);g.setAttribute('aC',e.aC);g.setIndex(e.ix);const a=new Float32Array(L.length*4),b=new Float32Array(L.length*4);L.forEach((o,j)=>{a.set([I[o+2],I[o+4],-I[o+3],I[o+5]],j*4);b.set([I[o+6],I[o+7],I[o+8],I[o+9]],j*4)});g.setAttribute('iP',new THREE.InstancedBufferAttribute(a,4));g.setAttribute('iQ',new THREE.InstancedBufferAttribute(b,4));g.instanceCount=L.length;return g};
 const BL=[];let tri=0;for(const[k,L]of B){const[cx,cy]=k.split(',').map(v=>(+v+.5)*S);const c=new THREE.Vector3(cx,7,-cy),bs=new THREE.Sphere(c,16);const q={x:cx,y:cy,p:[],l:[],s:[]};
  const g1=new Map(),g2=new Map(),g3=new Map();const ad=(m,i,o)=>{let a=m.get(i);if(!a)m.set(i,a=[]);a.push(o)};for(const o of L){if(I[o+1]>=0){ad(g1,I[o],o);ad(g2,I[o+1],o)}else ad(g3,I[o],o)}
  const mm=(m,arr,ly)=>{for(const[i,O]of m){const g=G(i,O);g.boundingSphere=bs;const me=new THREE.Mesh(g,ME[i].t==='a'?MA:MS);me.matrixAutoUpdate=false;me.layers.set(ly);me.userData.mata=1;zones.ext.add(me);arr.push(me);tri+=0}};mm(g1,q.p,2);mm(g2,q.l,2);mm(g3,q.s,2);
  BL.push(q)}
 // dist: perto usa arvore completa e mato; longe so a leve
 function lod(x,y){for(const q of BL){const d=Math.hypot(Math.max(Math.abs(x-q.x)-S/2,0),Math.max(Math.abs(y-q.y)-S/2,0));const p=d<11;for(const m of q.p)m.visible=p;for(const m of q.l)m.visible=!p;for(const m of q.s)m.visible=d<30}}
 return{lod,refl(v){for(const q of BL){for(const m of q.p)m.layers.set(v?31:2);for(const m of q.s)m.layers.set(v?31:2)}},blocos:BL,malhas:zones.ext.children.filter(m=>m.userData.mata)}}
