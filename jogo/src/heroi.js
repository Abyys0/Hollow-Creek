// protagonista: o corpo do jogador. aparece em primeira pessoa (sem a cabeca), no espelho, nos vidros, no chao molhado, nas cameras e nas sombras
import * as THREE from 'three';
import * as SH from './shaders.js';
const V3=(x,y,z)=>new THREE.Vector3(x,y,z),u=v=>({value:v});
const ss=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)},dec=(k,dt)=>1-Math.exp(-dt*k),volta=a=>Math.atan2(Math.sin(a),Math.cos(a));
export async function criaHeroi({H,blob,gun,TX,G,scene,mk,NILC,alto}){
 const N=H.heroi,PR=N.osso.par,NB=PR.length,HD=N.osso.head.map(h=>V3(...h)),B=Object.fromEntries(N.osso.nm.map((n,i)=>[n,i]));
 const ossos=Array.from({length:NB*3},()=>new THREE.Vector4()),UB=u(ossos),PIS=u(0),FL=u(new THREE.Vector4()),RIC=u(new THREE.Vector4(0,0,-1,0)),EML=u(V3(0,0,0)),NILE=u(NILC);
 // ---- materiais: aspereza, metal, verniz, -
 const T2=(x,y)=>u(new THREE.Vector2(x,y));
 const MT={camisa:[{MAPA:1,NTIL:'.42'},'h_camisa',[.90,0,0,0],'h_pique',[52,24]],jeans:[{MAPA:1,NMAPA:1},'h_jeans',[.90,0,0,0],'h_jeansn'],tenis:[{MAPA:1},'h_tenis',[.62,0,.12,0]],mao:[{MAPA:1,PELE:1,PELEH:1,NTIL:'.55'},'h_pele',[.52,0,0,0],'h_poros',[17,17]],cab:[{MAPA:1,PELE:1,PELEH:1,NTIL:'.55'},'h_pele',[.48,0,0,0],'h_poros',[17,17]],acess:[{MAPA:1,RECORTE:'.5'},'h_acess',[.72,0,.10,0]],cor:[{},null,[.42,0,.35,0]],lanterna:[{NTIL:'.9'},null,[.38,.25,.5,0],'h_pique',[2.6,2.6]],refletor:[{EMITE:1},null,[.12,1,.6,0]],olho:[{MAPA:1,OLHO:1,RECORTE:'.5'},'h_olho',[.07,0,1,0]],cil:[{MAPA:1,RECORTE:'.35'},'n_cil',[.8,0,0,0]],cabelo:[{CABELO:1},'h_fios',[.5,0,0,0]],sobr:[{CABELO:1},'h_fios',[.6,0,0,0]]};
 function mat(m){const[d,t,mt,n,til]=MT[m];const un={uMt:u(new THREE.Vector4(...mt)),uEm:m==='refletor'?EML:u(V3(0,0,0)),uPk:u(0),eP:NILE,uSeta:u(0),det:u(TX.det),detn:u(TX.detn),uB:UB,uPisca:PIS,uFlash:FL,uRic:RIC};if(t)un.map=u(TX[t]);if(n)un.nmap=u(TX[n]);if(til)un.uTil=T2(...til);return mk(SH.CVS,SH.CFS,un,{defines:{OSSO:1,HEROI:1,...d}})}
 async function geo(e){const b=await gun(blob(e.b));let p=0;const take=(T,n)=>{const a=new T(b.buffer,b.byteOffset+p,n);p+=a.byteLength;p=(p+3)&~3;return a};const n=e.nv,q=take(Uint16Array,n*3),P=new Float32Array(n*3);for(let i=0;i<n;i++)for(let k=0;k<3;k++)P[i*3+k]=e.lo[k]+q[i*3+k]/65535*e.sz[k];const g=new THREE.BufferGeometry(),A=(k,a,s,z)=>g.setAttribute(k,new THREE.BufferAttribute(a,s,z));A('position',P,3);A('aN',take(Int8Array,n*4),4,true);A('aC',take(Uint8Array,n*4),4,true);A('uv',take(Float32Array,n*2),2);A('aK',take(Uint8Array,n*4),4,true);A('aW',take(Uint8Array,n*4),4,true);A('aB',take(Float32Array,n*3),3);g.setIndex(new THREE.BufferAttribute(take(Uint32Array,e.ni),1));return g}
 const raiz=new THREE.Group(),corpo=new THREE.Group(),cabeca=new THREE.Group();raiz.add(corpo,cabeca);raiz.visible=false;scene.add(raiz);
 const som=new THREE.Scene();som.visible=false;const odm=new THREE.ShaderMaterial({glslVersion:THREE.GLSL3,vertexShader:SH.ODVS,fragmentShader:'precision highp float;out vec4 o;void main(){o=vec4(1.);}',uniforms:{uB:UB},side:THREE.DoubleSide,colorWrite:false});
 let tri=0;const LANTM=[];for(const e of N.malhas){const g=await geo(e),m=new THREE.Mesh(g,mat(e.m));if(e.m==='lanterna'||e.m==='refletor')LANTM.push(m);m.frustumCulled=false;(['cab','olho','cil','cabelo','sobr'].includes(e.m)?cabeca:corpo).add(m);tri+=e.ni/3;if(['camisa','jeans','tenis','mao','cab','lanterna','cabelo'].includes(e.m)){const s=new THREE.Mesh(g,odm);s.frustumCulled=false;som.add(s);if(e.m==='lanterna')LANTM.push(s)}}
 // cena separada para o reflexo nos vidros
 const so=new THREE.Scene();
 // ---- ciclos
 const CI={};for(const n in N.cic){const c=N.cic[n];CI[n]={n:c.n,p:c.p,q:new Int16Array((await gun(blob('n:jq_'+n))).buffer)}}
 const Q=new Float32Array(NB*4),S=new Float32Array(NB*4),pel=V3();
 function soma(c,f,w){if(w<.0005)return;f=((f%c.n)+c.n)%c.n;const i=f|0,j=(i+1)%c.n,k=f-i,a=i*NB*4,b=j*NB*4,q=c.q;for(let o=0;o<NB*4;o+=4){const x0=q[a+o],y0=q[a+o+1],z0=q[a+o+2],w0=q[a+o+3];let x1=q[b+o],y1=q[b+o+1],z1=q[b+o+2],w1=q[b+o+3];const s=x0*x1+y0*y1+z0*z1+w0*w1<0?-1:1;let x=x0*(1-k)+x1*k*s,y=y0*(1-k)+y1*k*s,z=z0*(1-k)+z1*k*s,v=w0*(1-k)+w1*k*s;const l=w/Math.hypot(x,y,z,v)*(S[o]*x+S[o+1]*y+S[o+2]*z+S[o+3]*v<0?-1:1);S[o]+=x*l;S[o+1]+=y*l;S[o+2]+=z*l;S[o+3]+=v*l}const p=c.p[i],r=c.p[j];pel.x+=w*(p[0]*(1-k)+r[0]*k);pel.y+=w*(p[1]*(1-k)+r[1]*k);pel.z+=w*(p[2]*(1-k)+r[2]*k)}
 // ---- esqueleto
 const Rq=Array.from({length:NB},()=>new THREE.Quaternion()),Pg=Array.from({length:NB},()=>V3()),q1=new THREE.Quaternion(),q2=new THREE.Quaternion(),q3=new THREE.Quaternion(),v1=V3(),v2=V3(),v3=V3(),v4=V3(),m1=new THREE.Matrix4(),m2=new THREE.Matrix4(),eZ=V3(0,0,1),eX=V3(1,0,0);
 const filho=Array.from({length:NB},()=>[]);PR.forEach((p,i)=>p>=0&&filho[p].push(i));const ramo=r=>{const L=[],f=i=>{L.push(i);filho[i].forEach(f)};f(B[r]);return L};
 const PERNA=[...ramo('thigh_l'),...ramo('thigh_r'),B.pelvis,B.Root],MAOR=ramo('hand_r').slice(1),ACIMA={};
 const LANT={c:V3(...N.lant.c),d:V3(...N.lant.d),p:V3(...N.lant.p)},OLHO=V3(0,-.128,1.637),TAM={a:HD[B.upperarm_r].distanceTo(HD[B.lowerarm_r]),b:HD[B.lowerarm_r].distanceTo(HD[B.hand_r])};
 const base=(d,p,o)=>{const x=v1.copy(d).normalize(),y=v2.copy(p).addScaledVector(x,-p.dot(x)).normalize(),z=v3.crossVectors(x,y);return o.makeBasis(x,y,z)};
 const Bl=new THREE.Matrix4(),Bi=new THREE.Matrix4();
 const cot0=HD[B.lowerarm_r].clone().sub(HD[B.upperarm_r]),pul0=HD[B.hand_r].clone().sub(HD[B.lowerarm_r]),nr0=V3().crossVectors(HD[B.hand_r].clone().sub(HD[B.upperarm_r]),cot0).normalize(),Ia=new THREE.Matrix4(),Ib=new THREE.Matrix4();Ia.copy(base(cot0,nr0,Bl)).transpose();Ib.copy(base(pul0,nr0,Bl)).transpose();Bi.copy(base(LANT.d,pul0,Bl)).transpose();const ANG0=LANT.d.angleTo(pul0);
 const E={on:false,fase:0,ocio:0,anda:0,corre:0,by:null,gira:0,hy:0,lant:0,ext:1,pisca:0,prox:2,rx:0,ry:0,re:1,ol:V3(),pn:[.707,.707],pm:[.19,-.30,.32]};
 const giro=(i,ax,a)=>{q1.setFromAxisAngle(ax,a);Rq[i].premultiply(q1)};
 // ---- maos guiadas de fora (caixa, prancheta, cartao): alvo do pulso, direcao dos dedos e da palma, quanto fecha os dedos
 const MAOS={l:{w:0,p:V3(),f:V3(0,1,0),n:V3(1,0,0),pole:V3(0,0,-1),curl:0,polegar:0},r:{w:0,p:V3(),f:V3(0,1,0),n:V3(-1,0,0),pole:V3(0,0,-1),curl:0,polegar:0},dobra:0};
 const LADO={};
 for(const s of['l','r']){const ua=B['upperarm_'+s],la=B['lowerarm_'+s],ha=B['hand_'+s];const c0=HD[la].clone().sub(HD[ua]),p0=HD[ha].clone().sub(HD[la]),n0=V3().crossVectors(HD[ha].clone().sub(HD[ua]),c0).normalize();
  const ia=new THREE.Matrix4().copy(base(c0,n0,Bl)).transpose(),ib=new THREE.Matrix4().copy(base(p0,n0,Bl)).transpose();
  const F0=HD[B['middle_01_'+s]].clone().sub(HD[ha]).normalize();const pn=V3();for(const d of['index','middle','ring']){const a=HD[B[d+'_01_'+s]],c=HD[B[d+'_03_'+s]],e=c.clone().sub(a);pn.add(e.addScaledVector(F0,-e.dot(F0)))}pn.addScaledVector(F0,-pn.dot(F0)).normalize();
  const hb=new THREE.Matrix4().copy(base(F0,pn,Bl)).transpose();const lat=V3().crossVectors(F0,pn).normalize();
  LADO[s]={ua,la,ha,a:c0.length(),b:p0.length(),ia,ib,hb,F0,pn,lat,mao:ramo('hand_'+s).slice(1),dedos:['index','middle','ring','pinky'].map(d=>[1,2,3].map(k=>B[d+'_0'+k+'_'+s])),pol:[2,3].map(k=>B['thumb_0'+k+'_'+s])}}
 E.mw={l:0,r:0};E.dob=0;E.dEye=V3();
 const _a=V3(),_b=V3(),_c=V3(),_d=V3(),_q=new THREE.Quaternion(),_q2=new THREE.Quaternion(),_m=new THREE.Matrix4();
 function gira(i,q,piv){Rq[i].premultiply(q);for(const k of ramo2(i)){Rq[k].premultiply(q);Pg[k].sub(piv).applyQuaternion(q).add(piv)}}
 const R2={};const ramo2=i=>R2[i]||(R2[i]=(()=>{const L=[],f=j=>{filho[j].forEach(c=>{L.push(c);f(c)})};f(i);return L})());
 function ik(s,w){const L=LADO[s],A=MAOS[s];if(w<.002)return;const so=Pg[L.ua];
  // orientacao da mao: dedos em A.f, palma virada para A.n
  _m.copy(base(A.f,A.n,Bl)).multiply(L.hb);_q.setFromRotationMatrix(_m);const hq=Rq[L.ha].clone().slerp(_q,w);
  const mw=Pg[L.ha].clone().lerp(A.p,w);const d=mw.clone().sub(so);const LL=Math.min(d.length(),(L.a+L.b)*.997);d.normalize();mw.copy(so).addScaledVector(d,LL);
  const x=(L.a*L.a-L.b*L.b+LL*LL)/(2*LL),h=Math.sqrt(Math.max(0,L.a*L.a-x*x));
  const po=A.pole.clone().addScaledVector(d,-A.pole.dot(d));if(po.lengthSq()<1e-6)po.set(0,0,-1).addScaledVector(d,-d.z);po.normalize();const p0=Pg[L.la].clone().sub(so);p0.addScaledVector(d,-p0.dot(d));if(p0.lengthSq()>1e-8){p0.normalize();po.lerp(p0,1-w).normalize()}
  const co=so.clone().addScaledVector(d,x).addScaledVector(po,h);const nr=V3().crossVectors(d,po).normalize();
  _m.copy(base(co.clone().sub(so),nr,Bl)).multiply(L.ia);const ru=new THREE.Quaternion().setFromRotationMatrix(_m);_m.copy(base(mw.clone().sub(co),nr,Bl)).multiply(L.ib);const rl0=new THREE.Quaternion().setFromRotationMatrix(_m);
  const ax=mw.clone().sub(co).normalize();_q2.copy(hq).multiply(q3.copy(rl0).invert());if(_q2.w<0){_q2.x*=-1;_q2.y*=-1;_q2.z*=-1;_q2.w*=-1}const ta=2*Math.atan2(_q2.x*ax.x+_q2.y*ax.y+_q2.z*ax.z,_q2.w);q3.setFromAxisAngle(ax,volta(ta)*.5);const rl=q3.clone().multiply(rl0);
  const hv=Rq[L.ha].clone().invert();for(const i of L.mao)Rq[i].premultiply(hv).premultiply(hq);
  Rq[L.ua].slerp(ru,w);Rq[L.la].slerp(rl,w);Rq[L.ha].copy(hq);
  // posicoes: cotovelo e pulso pela rotacao final (sem buraco entre os ossos)
  Pg[L.la].copy(HD[L.la]).sub(HD[L.ua]).applyQuaternion(Rq[L.ua]).add(so);Pg[L.ha].copy(HD[L.ha]).sub(HD[L.la]).applyQuaternion(Rq[L.la]).add(Pg[L.la]);
  for(const i of L.mao){const p=PR[i];Pg[i].copy(HD[i]).sub(HD[p]).applyQuaternion(Rq[p]).add(Pg[p])}
  // dedos fecham em volta do que segura
  const cu=A.curl*w;if(Math.abs(cu)>.001){const la_=L.lat.clone().applyQuaternion(Rq[L.ha]).normalize();const ks=[.55,.85,.65];for(const ch of L.dedos)for(let j=0;j<3;j++){_q.setFromAxisAngle(la_,cu*ks[j]);gira(ch[j],_q,Pg[ch[j]].clone())}}
  const cp=A.polegar*w;if(Math.abs(cp)>.001){const fa=L.F0.clone().applyQuaternion(Rq[L.ha]).normalize();for(const j of L.pol){_q.setFromAxisAngle(fa,cp*(s==='l'?-1:1));gira(j,_q,Pg[j].clone())}}}
 // ponto e eixos da mao no mundo (x = dedos, y = palma, z = lado), para prender o que ela segura
 function maoM(s,o){const L=LADO[s];o=o||new THREE.Matrix4();_a.copy(L.F0).applyQuaternion(Rq[L.ha]);_b.copy(L.pn).applyQuaternion(Rq[L.ha]);_c.crossVectors(_a,_b);o.makeBasis(_a,_b,_c);o.setPosition(Pg[L.ha]);return o}
 // P: jogador; cam/dir: camera three; lig: 0..1 lanterna
 function passo(dt,P,cam,dirF,lig,ins,espelho){
  if(E.by===null)E.by=P.yaw;const sp=Math.hypot(P.vx,P.vy),c=Math.cos(P.yaw),n=Math.sin(P.yaw);let f=-n*P.vx+c*P.vy,s=c*P.vx+n*P.vy;
  const alvo=ss(.12,.9,sp),ac=ss(2.2,3.4,sp);E.anda+=(alvo-E.anda)*dec(9,dt);E.corre+=(ac-E.corre)*dec(6,dt);
  // virar parado: o corpo espera, depois acompanha com passinhos
  const dy=volta(P.yaw-E.by);if(sp>.25){E.by+=dy*dec(11,dt);E.gira=0}else{if(Math.abs(dy)>.72)E.gira=1;if(E.gira){const v=Math.sign(dy)*Math.min(Math.abs(dy)*5+.6,4.2)*dt;E.by+=Math.abs(v)>Math.abs(dy)?dy:v;E.fase+=Math.abs(v)/.95*.5;if(Math.abs(volta(P.yaw-E.by))<.06)E.gira=0}}
  {const d=volta(P.yaw-E.by);if(Math.abs(d)>1.15)E.by=P.yaw-Math.sign(d)*1.15}
  const dre=f<-.12?-1:f>.02?1:E.re;E.re=dre;let h=sp>.2?Math.atan2(-s*dre,Math.max(.0001,f*dre)):0;h=Math.max(-1.2,Math.min(1.2,h));E.hy+=(h-E.hy)*dec(8,dt);
  const fb=P.bob/6.283185,pas=dre<0?-fb:fb;E.ocio+=dt/6.7;const wg=E.gira?.45:0;E.wg=(E.wg||0)+(wg-(E.wg||0))*dec(8,dt);const w=Math.max(E.anda,E.wg),wa=w*(1-E.corre),wc=w*E.corre;
  S.fill(0);pel.set(0,0,0);const fx=E.anda>E.wg?pas:E.fase;const cr=Math.max(0,Math.min(1,P.cr||0)),ce=cr*cr*(3-2*cr),ke=1-ce;soma(CI.parado,E.ocio*CI.parado.n,(1-w)*ke);soma(CI.anda,fx*CI.anda.n,wa*ke);soma(CI.corre,fx*CI.corre.n,wc*ke);soma(CI.agacha,E.ocio*CI.agacha.n,(1-w)*ce);soma(CI.agachado,fx*CI.agachado.n,w*ce);
  for(let i=0;i<NB;i++)Rq[i].set(S[i*4],S[i*4+1],S[i*4+2],S[i*4+3]).normalize();
  // quadril vira para onde anda; tronco e cabeca seguem o olhar
  const tw=volta(P.yaw-E.by),pit=P.pit;for(const i of PERNA)giro(i,eZ,E.hy);const cima=(nm,k,p)=>{for(const i of ACIMA[nm]||(ACIMA[nm]=ramo(nm))){giro(i,eZ,k);if(p)giro(i,eX,p)}};
  cima('spine_01',E.hy*.55+tw*.15,0);cima('spine_02',-E.hy*.30+tw*.22,-pit*.05);cima('spine_03',-E.hy*.25+tw*.28,-pit*.10);
  // pescoco e cabeca: direcao final exata
  {const y=tw,k=.55;q2.setFromAxisAngle(eZ,y);q3.setFromAxisAngle(eX,-pit*k);Rq[B.neck_01].copy(q2).multiply(q3);q3.setFromAxisAngle(eX,-pit*.97);q1.setFromAxisAngle(V3(0,1,0),Math.sin(P.bob)*.012*E.anda);Rq[B.head].copy(q2).multiply(q3).multiply(q1)}
  fk();
  // posicao: os olhos ficam exatamente na camera
  v1.copy(OLHO).sub(HD[B.head]).applyQuaternion(Rq[B.head]).add(Pg[B.head]);
  E.dob+=(MAOS.dobra-E.dob)*dec(MAOS.dobra>E.dob?5.5:4.5,dt);
  if(E.dob>.002){const e0=v1.clone(),b_=E.dob<1?E.dob*E.dob*(3-2*E.dob):E.dob;cima('spine_01',0,.44*b_);cima('spine_02',0,.30*b_);cima('spine_03',0,.16*b_);{const y=tw;q2.setFromAxisAngle(eZ,y);q3.setFromAxisAngle(eX,-pit*.55);Rq[B.neck_01].copy(q2).multiply(q3);q3.setFromAxisAngle(eX,-pit*.97);Rq[B.head].copy(q2).multiply(q3)}fk();
   const e1=V3().copy(OLHO).sub(HD[B.head]).applyQuaternion(Rq[B.head]).add(Pg[B.head]);const cs_=-Math.cos(E.by),sn_=-Math.sin(E.by),dx_=e1.x-e0.x,dy_=e1.y-e0.y;E.dEye.set(cs_*dx_-sn_*dy_,sn_*dx_+cs_*dy_,e1.z-e0.z)}else E.dEye.set(0,0,0);const cs=-Math.cos(E.by),sn=-Math.sin(E.by),ex=cs*v1.x-sn*v1.y,ey=sn*v1.x+cs*v1.y;const kx=E.ol.lengthSq()?dec(10,dt):1;E.ol.x+=(ex-E.ol.x)*kx;E.ol.y+=(ey-E.ol.y)*kx;
  const fo=.035+.05*Math.max(0,-pit),ox=P.x-E.ol.x+n*fo,oy=P.y-E.ol.y-c*fo,oz=P.z+.016;
  // para o mundo (blender)
  q2.setFromAxisAngle(eZ,E.by+Math.PI);for(let i=0;i<NB;i++){Rq[i].premultiply(q2);Pg[i].applyQuaternion(q2);Pg[i].x+=ox;Pg[i].y+=oy;Pg[i].z+=oz}
  // braco da lanterna
  E.lant+=((lig>.05?1:0)-E.lant)*dec(lig>.05?9:7,dt);
  if(E.lant>.003){const D=v4.set(dirF.x,-dirF.z,dirF.y).normalize().clone(),K=q3.setFromEuler(new THREE.Euler(pit*.86,0,P.yaw,'ZXY')).clone(),dir=V3(1,0,0).applyQuaternion(K),fr=V3(0,1,0).applyQuaternion(K),up=V3(0,0,1).applyQuaternion(K);
   let liv=.75;for(let r=.24;r<.75;r+=.05)if(alto(P.x-n*r+c*.16,P.y+c*r+n*.16)){liv=r;break}E.ext+=(Math.max(.10,Math.min(1,(liv-.20)/.42))-E.ext)*dec(12,dt);
   const bal=Math.sin(P.bob),amp=E.anda*(1+E.corre*1.4);
   // pulso no lugar: a mao fica a frente do peito, lado direito
   // pulso posto a partir do ombro: olhando para frente o braco vai a frente (levemente dobrado); olhando para baixo a mao desce para a frente da barriga, cotovelo dobrado, nunca dentro do corpo
   const pp=Math.max(-.62,Math.min(.5,pit*.86)),kd=Math.max(0,Math.min(1,-pp/.62)),fh=V3(0,1,0).applyAxisAngle(V3(0,0,1),P.yaw),Z_=V3(0,0,1);
   const W=Pg[B.upperarm_r].clone().addScaledVector(dir,.035+bal*.008*amp).addScaledVector(fh,(.46-.12*kd)-(1-E.ext)*.12).addScaledVector(Z_,(pp>0?.02+.20*pp:.02-.27*kd)-(1-E.ext)*.03+Math.abs(Math.cos(P.bob))*.010*amp);
   const so_=Pg[B.upperarm_r],el=E.lant*E.lant*(3-2*E.lant),atual=Pg[B.hand_r].clone();
   // cotovelo escolhido para o pulso ficar reto: antebraco no mesmo angulo da pegada de repouso com a lanterna
   const d=W.clone().sub(so_),L=Math.min(d.length(),(TAM.a+TAM.b)*.996);d.normalize();W.copy(so_).addScaledVector(d,L);const x=(TAM.a*TAM.a-TAM.b*TAM.b+L*L)/(2*L),hh=Math.sqrt(Math.max(0,TAM.a*TAM.a-x*x));
   const cc=so_.clone().addScaledVector(d,x),e1=V3(0,0,-1);e1.addScaledVector(d,-e1.dot(d));if(e1.lengthSq()<1e-6)e1.copy(dir);e1.normalize();const e2=V3().crossVectors(d,e1);
   let best=1e9,bt=E.th===undefined?0:E.th;const ec=V3(),fa=V3();
   for(let k=0;k<48;k++){const t=k/48*6.2832;ec.copy(cc).addScaledVector(e1,Math.cos(t)*hh).addScaledVector(e2,Math.sin(t)*hh);fa.copy(W).sub(ec).normalize();const an=Math.acos(Math.max(-1,Math.min(1,fa.dot(D))));
    const lado=ec.clone().sub(so_),sc=Math.abs(an-(ANG0-.44))*3+Math.max(0,lado.dot(up)-.02)*3+Math.max(0,-lado.dot(dir)+.01)*4+Math.max(0,lado.dot(dir)-.10)*3+Math.abs(volta(t-bt))*(E.th===undefined?0:.35);if(sc<best){best=sc;var tb=t}}
   E.th=E.th===undefined?tb:E.th+volta(tb-E.th)*dec(14,dt);
   const el_=cc.clone().addScaledVector(e1,Math.cos(E.th)*hh).addScaledVector(e2,Math.sin(E.th)*hh),fw_=W.clone().sub(el_).normalize();
   m1.copy(base(D,fw_,Bl)).multiply(Bi);q1.setFromRotationMatrix(m1);const alvo=q1.clone();
   const mw=atual.lerp(W,el);const hq=Rq[B.hand_r].clone().slerp(alvo,el);const hv=Rq[B.hand_r].clone().invert();for(const i of MAOR)Rq[i].premultiply(hv).premultiply(hq);
   // dois ossos
   {const dd=mw.clone().sub(so_),LL=Math.min(dd.length(),(TAM.a+TAM.b)*.996);dd.normalize();mw.copy(so_).addScaledVector(dd,LL);d.copy(dd);var x2=(TAM.a*TAM.a-TAM.b*TAM.b+LL*LL)/(2*LL),h2=Math.sqrt(Math.max(0,TAM.a*TAM.a-x2*x2))}
   const po=el_.clone().sub(cc);const p0=Pg[B.lowerarm_r].clone().sub(so_);p0.addScaledVector(d,-p0.dot(d)).normalize();po.addScaledVector(d,-po.dot(d)).normalize();po.lerp(p0,1-el).normalize();const co=so_.clone().addScaledVector(d,x2).addScaledVector(po,h2);
   const nr=V3().crossVectors(d,po).normalize();m1.copy(base(co.clone().sub(so_),nr,Bl)).multiply(Ia);q1.setFromRotationMatrix(m1);const ru=el<1?Rq[B.upperarm_r].clone().slerp(q1,el):q1.clone();m1.copy(base(mw.clone().sub(co),nr,Bl)).multiply(Ib);q1.setFromRotationMatrix(m1);
   // meia torcao do pulso no antebraco
   const ax=mw.clone().sub(co).normalize();q2.copy(hq).multiply(q3.copy(q1).invert());if(q2.w<0){q2.x*=-1;q2.y*=-1;q2.z*=-1;q2.w*=-1}const ta=2*Math.atan2(q2.x*ax.x+q2.y*ax.y+q2.z*ax.z,q2.w);q3.setFromAxisAngle(ax,volta(ta)*.5);const rl=q3.clone().multiply(q1);
   Rq[B.upperarm_r].copy(ru);Rq[B.lowerarm_r].slerp(rl,el);Rq[B.hand_r].copy(hq);
   Pg[B.lowerarm_r].copy(co);Pg[B.hand_r].copy(mw);for(const i of MAOR){const p=PR[i];Pg[i].copy(HD[i]).sub(HD[p]).applyQuaternion(Rq[p]).add(Pg[p])}}
  for(const s_ of['l','r']){E.mw[s_]+=(MAOS[s_].w-E.mw[s_])*dec(MAOS[s_].w>E.mw[s_]?10:7,dt);const w_=E.mw[s_]*E.mw[s_]*(3-2*E.mw[s_]);ik(s_,w_)}
  for(let j=0;j<NB;j++){m1.makeRotationFromQuaternion(Rq[j]);const e=m1.elements,h=HD[j],p=Pg[j];for(let r=0;r<3;r++){const a=e[r],b=e[4+r],d=e[8+r];ossos[j*3+r].set(a,b,d,(r===0?p.x:r===1?p.y:p.z)-(a*h.x+b*h.y+d*h.z))}}
  const l=Pg[B.ball_l],r=Pg[B.ball_r];if(raiz.visible)G.uPej.value.set(l.x,l.y,r.x,r.y);else G.uPej.value.set(-999,0,-999,0);
  // luz da lanterna que volta da parede ou do espelho e bate nele
  let di=6;for(let r=.3;r<6;r+=.18)if(alto(P.x-n*r*Math.cos(pit),P.y+c*r*Math.cos(pit))){di=r;break}const ri=lig*(espelho?1.5:1)*Math.min(.55,.30/(di*di*.55+.22))+(ins?(espelho?.12:.014):.002);RIC.value.set(dirF.x,dirF.y,dirF.z,ri);EML.value.set(1,.94,.80).multiplyScalar(.02+lig*26);
  E.pisca+=dt;let k=0;if(E.pisca>E.prox){const w_=(E.pisca-E.prox)/.16;k=w_<1?Math.sin(w_*Math.PI):0;if(w_>=1){E.pisca=0;E.prox=1.4+Math.random()*4.6}}PIS.value=.0+.96*k}
 function fk(){const ip=B.pelvis;Pg[ip].copy(pel);for(let j=0;j<NB;j++){if(j===ip)continue;const p=PR[j];if(p<0)Pg[j].copy(HD[j]).sub(HD[ip]).applyQuaternion(Rq[j]).add(Pg[ip]);else Pg[j].copy(HD[j]).sub(HD[p]).applyQuaternion(Rq[p]).add(Pg[p])}}
 return{raiz,corpo,cabeca,som,so,passo,E,tri,Pg,B,FL,RIC,EML,alvo:MAOS,maoM,LADO,Rq,lanterna:v=>{for(const m of LANTM)m.visible=v}}}
