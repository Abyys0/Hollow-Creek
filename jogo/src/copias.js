import * as THREE from 'three';
export async function criaCopias({H,gun,blob,scene,material,u}){
 const im=new Float32Array((await gun(blob('i:m'))).buffer),N=im.length/12,ZN={int:0,boh:1,ext:2},zona=new Uint8Array(N),raio=new Float32Array(N),cx=new Float32Array(N),cy=new Float32Array(N),cz=new Float32Array(N),T=[];let tri=0;
 const gr=new THREE.Group();scene.add(gr);const esc_=new Uint8Array(N),tplK=new Int16Array(N).fill(-1),BB=[],DS=[];let sujo=1;
 const attrs=async(n,nv,ni)=>{const b=await gun(blob(n));let p=0;const take=(K,k)=>{const a=new K(b.buffer,b.byteOffset+p,k);p+=a.byteLength;p=(p+3)&~3;return a};return{position:new THREE.BufferAttribute(take(Float32Array,nv*3),3),uv:new THREE.BufferAttribute(take(Float32Array,nv*2),2),aN:new THREE.BufferAttribute(take(Int8Array,nv*4),4,true),aC:new THREE.BufferAttribute(take(Uint8Array,nv*4),4,true),ix:new THREE.BufferAttribute(take(Uint32Array,ni),1)}};
 const conj=(n)=>{const o={n:0,A:new THREE.InstancedBufferAttribute(new Float32Array(n*4),4),B:new THREE.InstancedBufferAttribute(new Float32Array(n*4),4),C:new THREE.InstancedBufferAttribute(new Float32Array(n*4),4),D:new THREE.InstancedBufferAttribute(new Float32Array(n),1),G:[]};for(const k of'ABCD')o[k].setUsage(THREE.DynamicDrawUsage);return o};
 const BS=new THREE.Sphere(new THREE.Vector3(),1e4);
 for(let i=0;i<H.inst.mesh.length;i++){const e=H.inst.mesh[i];let t=T[e.t];if(!t){const L=[];for(const z in e.z)for(const k of e.z[z]){zona[k]=ZN[z];L.push(k)}t=T[e.t]={L:Int32Array.from(L),r:0,s:[conj(L.length),conj(L.length),conj(L.length)],d:conj(128),geo:[],lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9],id:e.t};for(const k of L)tplK[k]=e.t}
  const a=await attrs('T:'+i,e.nv,e.ni),b=e.l?await attrs('L:'+i,...e.l):null;{const p=a.position.array;for(let k=0;k<p.length;k+=3){t.r=Math.max(t.r,Math.hypot(p[k],p[k+1],p[k+2]));for(let q=0;q<3;q++){t.lo[q]=Math.min(t.lo[q],p[k+q]);t.hi[q]=Math.max(t.hi[q],p[k+q])}}}
  const m0=material(e.m,'N',false),mt=m0.clone();for(const k in m0.uniforms)mt.uniforms[k]=m0.uniforms[k];mt.uniforms.uHt=u(new THREE.Vector2(e.h[0],e.h[1]));
  t.geo.push({a,mt});{const g=new THREE.InstancedBufferGeometry();for(const k of['position','uv','aN','aC'])g.setAttribute(k,a[k]);g.setIndex(a.ix);const S=t.d;g.setAttribute('iA',S.A);g.setAttribute('iB',S.B);g.setAttribute('iC',S.C);g.setAttribute('iN',S.D);g.instanceCount=0;g.boundingSphere=BS;for(const ly of[4,5]){const m=new THREE.Mesh(g,mt);m.matrixAutoUpdate=false;m.frustumCulled=false;m.layers.set(ly);m.visible=false;gr.add(m);S.G.push(m)}}
  [a,b,b].forEach((q,s)=>{if(!q)return;const g=new THREE.InstancedBufferGeometry();for(const k of['position','uv','aN','aC'])g.setAttribute(k,q[k]);g.setIndex(q.ix);const S=t.s[s];g.setAttribute('iA',S.A);g.setAttribute('iB',S.B);g.setAttribute('iC',S.C);g.setAttribute('iN',S.D);g.instanceCount=0;g.boundingSphere=BS;const m=new THREE.Mesh(g,mt);m.matrixAutoUpdate=false;m.frustumCulled=false;m.layers.set(s===2?5:4);m.visible=false;gr.add(m);S.G.push(m)});tri+=t.L.length*e.ni/3}
 for(const t of T)for(const k of t.L){const o=k*12,e=Math.hypot(im[o],im[o+4],im[o+8]);raio[k]=t.r*e;cx[k]=im[o+3];cy[k]=im[o+11];cz[k]=-im[o+7]}
 const poe=(S,k)=>{const n=S.n++,o=k*12,a=S.A.array,b=S.B.array,c=S.C.array;for(let q=0;q<4;q++){a[n*4+q]=im[o+q];b[n*4+q]=im[o+4+q];c[n*4+q]=im[o+8+q]}S.D.array[n]=k};
 const fecha=S=>{for(const m of S.G){m.geometry.instanceCount=S.n;m.visible=S.n>0}if(!S.n)return;for(const k of'ABCD'){const a=S[k];a.clearUpdateRanges();a.addUpdateRange(0,S.n*a.itemSize);a.needsUpdate=true}};
 const F=new THREE.Frustum(),ul=new Float32Array(17).fill(9e9),P6=new Float32Array(24);let estado='';
 // conjuntos: 0 perto completo, 1 longe leve, 2 reflexo/cameras (leve)
 function atualiza(cam,pv,ins,luz){const e=pv.elements;let mv=0;for(let i=0;i<16;i++)mv=Math.max(mv,Math.abs(e[i]-ul[i]));const x=cam.position.x,y=cam.position.y,z=cam.position.z,by=-z,esc=ins&&x>4.8&&by>18.5,est=''+ins+esc+luz;if(mv<1e-5&&est===estado&&!sujo)return;sujo=0;ul.set(e);estado=est;
  F.setFromProjectionMatrix(pv);F.planes.forEach((p,i)=>{P6[i*4]=p.normal.x;P6[i*4+1]=p.normal.y;P6[i*4+2]=p.normal.z;P6[i*4+3]=p.constant});
  const boh=by>11,ext=!(ins&&by>15.1&&!(x>3&&x<5.4)&&!(by<20&&x<3.2)),perto=4.6;
  for(const t of T){const[A,B,R]=t.s;A.n=B.n=R.n=0;const L=t.L;for(let i=0;i<L.length;i++){const k=L[i],zo=zona[k];if(esc_[k])continue;const dx=cx[k]-x,dy=cy[k]-y,dz=cz[k]-z,d=Math.sqrt(dx*dx+dy*dy+dz*dz),r=raio[k];
    if(esc){poe(R,k)}
    if(zo===1&&!boh)continue;if(zo===2&&!ext)continue;
    let v=true;for(let q=0;q<24;q+=4)if(P6[q]*cx[k]+P6[q+1]*cy[k]+P6[q+2]*cz[k]+P6[q+3]<-r){v=false;break}
    if(!esc&&d<13&&(v||d<4))poe(R,k);
    if(!v&&!(luz&&d<2.5))continue;if(d<perto+r*4)poe(A,k);else if(d<46)poe(B,k)}
   fecha(A);fecha(B);fecha(R)}}
 // para as sondas de reflexo do carregamento: tudo na versao leve
 for(const t of T){const R=t.s[2];for(const k of t.L)poe(R,k);fecha(R)}
 // copias que se movem (etapa 2): cada uma com a matriz 3x4 do blender (linhas) e a sonda de luz de uma copia fixa
 const esconde=(k,v=1)=>{if(esc_[k]!==(v?1:0)){esc_[k]=v?1:0;sujo=1}};
 const tplDe=k=>tplK[k],matDe=k=>im.subarray(k*12,k*12+12),tpls=T;
 function dinamicos(L){for(const t of T)if(t)t.d.n=0;for(const o of L){if(o.oculto||o.amassada)continue;const t=T[o.t];if(!t)continue;const S=t.d;if(S.n>=128)continue;const n=S.n++,m=o.m;for(let q=0;q<4;q++){S.A.array[n*4+q]=m[q];S.B.array[n*4+q]=m[4+q];S.C.array[n*4+q]=m[8+q]}S.D.array[n]=o.sonda}for(const t of T)if(t)fecha(t.d)}
 const refazR=()=>{for(const t of T){if(!t)continue;const R=t.s[2];R.n=0;for(const k of t.L)if(!esc_[k])poe(R,k);fecha(R)}ul.fill(9e9);sujo=1};
 return{refazR,atualiza,tri,grupo:gr,esconde,tplDe,matDe,tpls,dinamicos,N}}
