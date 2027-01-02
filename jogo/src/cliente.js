// cliente: picape + motorista. chega pela estrada, abastece, paga e vai embora
import * as THREE from 'three';
import * as SH from './shaders.js';
const V3=(x,y,z)=>new THREE.Vector3(x,y,z),M4=()=>new THREE.Matrix4(),u=v=>({value:v});
export const PAUSA=30;            // segundos entre um cliente e outro
export const PRIMEIRO=8;          // primeiro cliente depois de entrar no jogo
export async function criaCliente({H,blob,gun,TX,G,zones,M,R,mk,EA,EB,NILC,flashRT,ground,cubeRT}){
 const N=H.npc,AN=N.anim,fps=AN.fps,NB=AN.nb,NC=AN.nc,TS=AN.TS,TP=AN.TP;
 const rot=new Int16Array((await gun(blob('n:rot'))).buffer),can=new Float32Array((await gun(blob('n:canais'))).buffer);
 const PK=u(0),PI_=u(0),PIS=u(0),EP=u(NILC),SETA=u(0);const eps=cubeRT(256);
 const B2T=M4().set(1,0,0,0, 0,0,1,0, 0,-1,0,0, 0,0,0,1),T2B=B2T.clone().invert(); // mundo blender -> three
 // ---- materiais
 const E1=u(new THREE.Vector3());const luz={farol:u(V3(0,0,0)),lampada:u(V3(0,0,0)),lant:u(V3(0,0,0)),freio:u(V3(0,0,0)),ambar:u(V3(0,0,0)),re:u(V3(0,0,0)),painelE:u(V3(0,0,0)),luzteto:u(V3(0,0,0)),luzplaca:u(V3(0,0,0))};
 // aspereza, metal, verniz, sujeira
 const MT={lata:[.34,0,1,0],latai:[.36,0,.8,0],estampa:[.4,0,.7,0],cromo:[.09,1,0,0],espelho:[.04,1,0,0],farolr:[.10,1,0,0],pneu:[.74,0,0,1],rodabr:[.45,0,.35,1],vinil:[.48,0,0,0],plas:[.42,0,0,0],borr:[.66,0,0,.4],ferro:[.62,.5,0,1],fundo:[.9,0,0,0],tapete:[.95,0,0,.5],teto:[.85,0,0,0],carro:[.4,0,.3,0],metal:[.40,1,0,0],escape:[.65,.7,0,1],paint:[.55,0,0,0],pext:[.45,0,.4,.6],corda:[.95,0,0,.4],madeira:[.8,0,0,.5],tecido:[.95,0,0,0],tela:[.8,0,0,0],cartao:[.3,0,.6,0]};
 const base=(m,extra={})=>({uMt:u(new THREE.Vector4(...(MT[m]||[.5,0,0,0]))),uEm:luz[m]||E1,uPk:PK,eP:EP,uSeta:SETA,det:u(TX.det),detn:u(TX.detn),...extra});
 const cache={};
 function matC(m){if(cache[m])return cache[m];const d={},un=base(m);if(m==='lata'||m==='latai'){d.LATA=1;if(m==='latai')d.LISA=1}else if(['cromo','metal','farolr'].includes(m))d.CROMO=1;else if(!['carro','espelho','fundo','cartao'].includes(m))d.DETALHE=1;
  if(m==='carro'||m==='painelE'){d.MAPA=1;un.map=u(TX.n_carro)}if(luz[m]){d.EMITE=1;if(m==='ambar')d.SETA=1;if(m==='farol')d.LENTE=1}
  if(m==='vidro'||m==='vidrop')return cache[m]=mk(SH.CVS,SH.CGFS,{...un,uPara:u(m==='vidrop'?1:0)},{transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,blendSrcAlpha:THREE.ZeroFactor,blendDstAlpha:THREE.OneFactor});
  return cache[m]=mk(SH.CVS,SH.CFS,un,{defines:d})}
 const ossos=Array.from({length:NB*3},()=>new THREE.Vector4()),UB=u(ossos);
 const MH={pele:[{PELE:1,MAPA:1},'n_pele',[.52,0,0,0]],roupa:[{MAPA:1,NMAPA:1},'n_roupa',[.86,0,0,0]],bone:[{MAPA:1},'n_bone',[.9,0,0,0]],bota:[{MAPA:1,DETALHE:1},'n_bota',[.55,0,.15,1]],olho:[{MAPA:1,RECORTE:'.5'},'n_olho',[.08,0,.8,0]],sobranc:[{MAPA:1,RECORTE:'.35'},'n_sobr',[.8,0,0,0]],cilio:[{MAPA:1,RECORTE:'.35'},'n_cil',[.8,0,0,0]],fios:[{FIOS:1},'n_fios',[.6,0,0,0]]};
 function matH(m){const[d,t,mt]=MH[m];const un={...base(m),uMt:u(new THREE.Vector4(...mt)),map:u(TX[t]),uB:UB,uPisca:PIS};if(m==='roupa')un.nmap=u(TX.n_roupan);return mk(SH.CVS,SH.CFS,un,{defines:{OSSO:1,...d}})}
 // ---- malhas
 async function geo(e,osso){const b=await gun(blob(e.b));let p=0;const take=(T,n)=>{const a=new T(b.buffer,b.byteOffset+p,n);p+=a.byteLength;p=(p+3)&~3;return a};const n=e.nv,q=take(Uint16Array,n*3),P=new Float32Array(n*3);for(let i=0;i<n;i++)for(let k=0;k<3;k++)P[i*3+k]=e.lo[k]+q[i*3+k]/65535*e.sz[k];const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('aN',new THREE.BufferAttribute(take(Int8Array,n*4),4,true));g.setAttribute('aC',new THREE.BufferAttribute(take(Uint8Array,n*4),4,true));g.setAttribute('uv',e.uv?new THREE.BufferAttribute(take(Float32Array,n*2),2):new THREE.BufferAttribute(new Float32Array(n*2),2));
  if(osso){g.setAttribute('aK',new THREE.BufferAttribute(take(Uint8Array,n*4),4,true));g.setAttribute('aW',new THREE.BufferAttribute(take(Uint8Array,n*4),4,true));g.setAttribute('aB',new THREE.BufferAttribute(take(Float32Array,n*3),3))}
  g.setIndex(new THREE.BufferAttribute(take(Uint32Array,e.ni),1));g.computeBoundingSphere();return g}
 const raiz=new THREE.Group();raiz.matrixAutoUpdate=false;raiz.visible=false;zones.ext.add(raiz);const grp={};const nG=n=>{if(!grp[n]){grp[n]=new THREE.Group();grp[n].matrixAutoUpdate=false}return grp[n]};
 const corpo=nG('corpo');raiz.add(corpo);for(const n of['porta','portaD','tampa','rosca','volante','alavanca','chave','pendulo'])corpo.add(nG(n));
 let tri=0;const rodas=[];const sm=e=>e.m==='vidro'||e.m==='vidrop';
 for(const e of N.carro){const g=await geo(e),mt=matC(e.m);const add=to=>{const m=new THREE.Mesh(g,mt);m.matrixAutoUpdate=false;if(sm(e)){m.layers.set(1);m.renderOrder=5.5;m.userData.vidro=1}to.add(m);tri+=e.ni/3};
  if(e.g==='roda'){for(let i=0;i<4;i++){if(!rodas[i]){rodas[i]=new THREE.Group();rodas[i].matrixAutoUpdate=false;raiz.add(rodas[i])}add(rodas[i])}}else add(nG(e.g))}
 // bomba: suporte fixo + bico + mangueira + visor (existem sempre)
 const bomba=new THREE.Group();bomba.matrixAutoUpdate=false;zones.ext.add(bomba);const bico=nG('bico'),cart=nG('cartao');bomba.add(bico);bico.add(nG('gatilho'));bomba.add(cart);cart.visible=false;bomba.add(nG('suporte'));grp.suporte.matrix.copy(B2T);
 for(const e of N.pecas){const m=new THREE.Mesh(await geo(e),matC(e.m));m.matrixAutoUpdate=false;nG(e.g).add(m);tri+=e.ni/3}
 // motorista
 const homem=new THREE.Group();homem.visible=false;zones.ext.add(homem);const hSom=new THREE.Scene(),odm=new THREE.ShaderMaterial({glslVersion:THREE.GLSL3,vertexShader:SH.ODVS,fragmentShader:'precision highp float;out vec4 o;void main(){o=vec4(1.);}',uniforms:{uB:UB},side:THREE.DoubleSide,colorWrite:false});
 for(const e of N.homem){const g=await geo(e,true),m=new THREE.Mesh(g,matH(e.m));m.frustumCulled=false;homem.add(m);tri+=e.ni/3;if(['pele','roupa','bone','bota'].includes(e.m)){const s=new THREE.Mesh(g,odm);s.frustumCulled=false;hSom.add(s)}}
 // mangueira: corda com gravidade
 const NM=30,LM=2.72,SG=10,hp=[],ho=[];const ANC=V3(8.15,1.88,11.33);for(let i=0;i<NM;i++){{const a=i/(NM-1);hp.push(V3(8.15+.30*a+.10*Math.sin(a*3.14),1.88-Math.sin(a*3.14)*1.18-.42*a,11.33-.10*a-.05*Math.sin(a*3.14)))};ho.push(hp[i].clone())}
 const hg=new THREE.BufferGeometry(),NR=(NM-1)*3+1,hP=new Float32Array(NR*SG*3),hN=new Int8Array(NR*SG*4),hC=new Uint8Array(NR*SG*4).fill(38);{const I=[];for(let i=0;i<NR-1;i++)for(let k=0;k<SG;k++){const a=i*SG+k,b=i*SG+(k+1)%SG;I.push(a,b,b+SG,a,b+SG,a+SG)}hg.setIndex(I);hg.setAttribute('position',new THREE.BufferAttribute(hP,3));hg.setAttribute('aN',new THREE.BufferAttribute(hN,4,true));hg.setAttribute('aC',new THREE.BufferAttribute(hC,4,true));hg.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(NR*SG*2),2))}
 const hose=new THREE.Mesh(hg,matC('borr'));hose.frustumCulled=false;hose.matrixAutoUpdate=false;hose.matrix.copy(B2T);bomba.add(hose);
 const _a=V3(),_b=V3(),_c=V3(),_d=V3(),_e=V3();
 // capsulas do corpo do cliente (mundo three) para a mangueira nao atravessar
 const CAPS=[['thigh_l','calf_l',.095],['calf_l','foot_l',.07],['thigh_r','calf_r',.095],['calf_r','foot_r',.07],['pelvis','spine_03',.18],['spine_03','neck_01',.15],['upperarm_l','lowerarm_l',.055],['lowerarm_l','hand_l',.045],['upperarm_r','lowerarm_r',.055],['lowerarm_r','hand_r',.045]],CA=CAPS.map(()=>[V3(),V3(),0]);let ncap=0;
 function capsulas(){ncap=0;if(!st.on||!homem.visible)return;for(const[a,b,r] of CAPS){const p=Pg[NMi[a]],q=Pg[NMi[b]];if(!p||!q)continue;const C=CA[ncap++];C[0].set(p.x,p.z,-p.y);C[1].set(q.x,q.z,-q.y);C[2]=r+.016}}
 function empurra(p){for(let k=0;k<ncap;k++){const[A,B,r]=CA[k];_d.copy(B).sub(A);const L2=_d.lengthSq()||1e-9;let t=_e.copy(p).sub(A).dot(_d)/L2;t=t<0?0:t>1?1:t;_e.copy(A).addScaledVector(_d,t);_a.copy(p).sub(_e);const l=_a.length();if(l<r){if(l<1e-5)_a.set(1,0,0);else _a.multiplyScalar(1/l);p.copy(_e).addScaledVector(_a,r)}}}
 let calmo=0;const ultFim=V3(1e9,0,0),fimCasa=V3();let casaOk=false;
 function corda(dt,fim,dir){const seg=LM/(NM-1);
  // parada: se o bico nao mexe e a mangueira ja assentou, nao simula (nada de cobra se mexendo sozinha)
  if(!casaOk&&ncap===0){fimCasa.copy(fim);casaOk=true}
  // so encosta no corpo enquanto o bico esta na mao/no carro; e se a mangueira ficar esticada ela escorrega e solta (nao prende na perna)
  const colOn=ncap>0&&(!casaOk||fim.distanceToSquared(fimCasa)>.03);
  const mexeu=ultFim.distanceToSquared(fim)>1e-8;ultFim.copy(fim);if(!mexeu&&calmo>40&&ncap===0)return;
  const n=4,h=Math.min(dt,1/30)/n;let mv=0;
  for(let s=0;s<n;s++){for(let i=2;i<NM-2;i++){const p=hp[i],o=ho[i];_a.copy(p).sub(o).multiplyScalar(.86);o.copy(p);p.add(_a);p.y-=9.8*h*h}
   for(let k=0;k<24;k++){hp[0].copy(ANC);hp[1].copy(ANC).add(_b.set(.0,-seg,0));hp[NM-1].copy(fim);hp[NM-2].copy(fim).addScaledVector(dir,seg);
    for(let i=0;i<NM-1;i++){const p=hp[i],q=hp[i+1];_a.copy(q).sub(p);const l=_a.length()||1e-6,d=(l-seg)/l;const mp=i>1,mq=i<NM-3;if(mp&&mq){p.addScaledVector(_a,d*.5);q.addScaledVector(_a,-d*.5)}else if(mp)p.addScaledVector(_a,d);else if(mq)q.addScaledVector(_a,-d)}
    if(k%6===5){
     // borracha grossa: dobra so em curva larga (uma vez a cada poucas iteracoes, para nao virar mola)
     for(let i=1;i<NM-3;i++){const p=hp[i],q=hp[i+3];_a.copy(q).sub(p);const l=_a.length()||1e-6,mi=seg*2.2;if(l<mi){const d=(l-mi)/l*.5;if(i>1)p.addScaledVector(_a,d*.5);if(i+3<NM-2)q.addScaledVector(_a,-d*.5)}}
     for(let i=2;i<NM-2;i++){_a.copy(hp[i-1]).add(hp[i+1]).multiplyScalar(.5).sub(hp[i]);hp[i].addScaledVector(_a,.03)}}
    for(let i=2;i<NM-2;i++){const p=hp[i];const gz=(p.z>10.83&&p.z<11.97&&p.x>5.78&&p.x<10.22)?.165:.016;if(p.y<gz){p.y=gz;ho[i].x=p.x;ho[i].z=p.z;ho[i].y=Math.min(ho[i].y,p.y)}if(p.x>7.16&&p.x<8.145&&p.z>11.10&&p.z<11.70&&p.y<2.1){if(p.x>7.9)p.x=8.145;else p.z=11.10}if(colOn&&i<NM-6&&i>2){const t1=hp[i].distanceTo(hp[i-1]),t2=hp[i+1].distanceTo(hp[i]);if(Math.max(t1,t2)<seg*1.06)empurra(p)}}}}
  for(let i=2;i<NM-2;i++)mv=Math.max(mv,hp[i].distanceToSquared(ho[i]));calmo=mv<4e-9?calmo+1:0;
  // tubo suave
  let r=0;const N0=_c.set(0,1,0).clone();for(let i=0;i<NM-1;i++){const a=hp[Math.max(0,i-1)],b=hp[i],c=hp[i+1],d=hp[Math.min(NM-1,i+2)];for(let k=0;k<(i===NM-2?4:3);k++){const t=k/3,t2=t*t,t3=t2*t;const f=j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t2+(3*b[j]-a[j]-3*c[j]+d[j])*t3),g=j=>.5*((c[j]-a[j])+2*(2*a[j]-5*b[j]+4*c[j]-d[j])*t+3*(3*b[j]-a[j]-3*c[j]+d[j])*t2);_a.set(f('x'),f('y'),f('z'));_b.set(g('x'),g('y'),g('z')).normalize();N0.addScaledVector(_b,-N0.dot(_b));if(N0.lengthSq()<1e-6)N0.set(1,0,0);N0.normalize();_d.crossVectors(_b,N0);for(let q=0;q<SG;q++){const w=q/SG*6.28318,cs=Math.cos(w),sn=Math.sin(w),nx=N0.x*cs+_d.x*sn,ny=N0.y*cs+_d.y*sn,nz=N0.z*cs+_d.z*sn,o=(r*SG+q);const px=_a.x+nx*.0142,py=_a.y+ny*.0142,pz=_a.z+nz*.0142;hP[o*3]=px;hP[o*3+1]=-pz;hP[o*3+2]=py;hN[o*4]=nx*127;hN[o*4+1]=-nz*127;hN[o*4+2]=ny*127;hN[o*4+3]=118}r++}}
  hg.attributes.position.needsUpdate=true;hg.attributes.aN.needsUpdate=true}
 // visor da bomba
 const vc=document.createElement('canvas');vc.width=560;vc.height=400;const vx=vc.getContext('2d'),vt=new THREE.CanvasTexture(vc);vt.colorSpace=THREE.SRGBColorSpace;vt.generateMipmaps=true;vt.minFilter=THREE.LinearMipmapLinearFilter;vt.anisotropy=8;let vis0='';
 const DG={0:['111','101','101','101','101','101','111'],1:['010','110','010','010','010','010','111'],2:['111','001','001','111','100','100','111'],3:['111','001','001','111','001','001','111'],4:['101','101','101','111','001','001','001'],5:['111','100','100','111','001','001','111'],6:['111','100','100','111','101','101','111'],7:['111','001','001','010','010','010','010'],8:['111','101','101','111','101','101','111'],9:['111','101','101','111','001','001','111'],'.':['0','0','0','0','0','0','1']};
 function visor(a,b){const s=a+'|'+b;if(s===vis0)return;vis0=s;vx.fillStyle='#0c0f12';vx.fillRect(0,0,560,400);[[a,'THIS SALE  $',16],[b,'GALLONS',206]].forEach(([t,l,y])=>{vx.fillStyle='#808e6e';vx.fillRect(16,y+22,528,154);vx.fillStyle='#e6e6dc';vx.font='600 25px Oswald,Arial Narrow,sans-serif';vx.fillText(l,18,y+17);let x=520;const px=14;for(let i=t.length-1;i>=0;i--){const g=DG[t[i]],w=g[0].length*px;x-=w;g.forEach((r,j)=>{for(let k=0;k<r.length;k++)if(r[k]==='1'){vx.fillStyle='#0d130b';vx.fillRect(x+k*px,y+46+j*16,px-1.5,14.5)}});x-=17}});vt.needsUpdate=true}
 visor('00.00','0.000');
 {const g=new THREE.PlaneGeometry(.375,.268);const n=g.attributes.position.count;g.setAttribute('aN',new THREE.BufferAttribute(new Int8Array(n*4).map((_,i)=>[0,0,127,110][i%4]),4,true));g.setAttribute('aC',new THREE.BufferAttribute(new Uint8Array(n*4).fill(255),4,true));const e=u(V3(.78,.80,.74));const m=new THREE.Mesh(g,mk(SH.CVS,SH.CFS,{...base('carro'),map:u(vt),uEm:e},{defines:{MAPA:1,EMITE:1}}));m.position.set(7.65+.0745,.15+1.395+.134,11.1042);m.rotation.y=Math.PI;m.updateMatrix();m.matrixAutoUpdate=false;bomba.add(m)}
 // fumaca do escapamento e respiracao
 const NF=46,fp=[];const fg=new THREE.InstancedBufferGeometry();fg.setAttribute('position',new THREE.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));fg.setIndex([0,1,2,0,2,3]);const fA=new THREE.InstancedBufferAttribute(new Float32Array(NF*4),4),fB=new THREE.InstancedBufferAttribute(new Float32Array(NF),1);fg.setAttribute('iA',fA);fg.setAttribute('iB',fB);fg.instanceCount=NF;for(let i=0;i<NF;i++)fp.push({t:9,v:1,p:V3(),q:V3(),s:.1,a:0});let fi=0,ft=0,rt_=0;
 const fum=new THREE.Mesh(fg,mk('#define VERTICE\n'+SH.COMMON+`in vec4 iA;in float iB;out vec2 vQ;out vec3 vW;out float vA;void main(){vec4 v=viewMatrix*vec4(iA.xyz,1.);float r=iB*3.1+uT*.15;vec2 q=mat2(cos(r),sin(r),-sin(r),cos(r))*position.xy;v.xy+=q*iA.w;vQ=position.xy;vA=fract(iB);vW=iA.xyz;gl_Position=projectionMatrix*v;}`,SH.COMMON+`in vec2 vQ;in vec3 vW;in float vA;out vec4 o;uniform vec4 uClip;void main(){if(dot(vec4(vW,1.),uClip)<0.)discard;float r=length(vQ);float n=texture(uNoise,vec3(vQ*.13+vW.xz*.2,uT*.03)).r;float a=pow(clamp(1.-r,0.,1.),1.5)*clamp(.35+n*1.3,0.,1.)*vA*.8;vec3 b=bl(vW);vec3 l=(uCI*vec4(vW,1.)).xyz;vec3 c=(airLight(b,inBld(b))+vec3(.004,.006,.008))*1.15+lanAt(l,vec3(0.))*.35+farAt(l)*.12+flashAt(vW)*.18;o=vec4(c*a,a);}`,{},{transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,blendSrcAlpha:THREE.ZeroFactor,blendDstAlpha:THREE.OneFactor}));fum.frustumCulled=false;fum.layers.set(1);fum.renderOrder=7;zones.ext.add(fum);
 function solta(p,v,s,a,vida){const f=fp[fi=(fi+1)%NF];f.t=0;f.v=vida;f.p.copy(p);f.q.copy(v);f.s=s;f.a=a}
 function fumaca(dt){for(let i=0;i<NF;i++){const f=fp[i];f.t+=dt;const k=f.t/f.v;if(k>=1){fA.array[i*4+3]=0;fB.array[i]=0;continue}f.p.addScaledVector(f.q,dt);f.q.multiplyScalar(Math.exp(-dt*1.6));f.q.y+=dt*.10;fA.array[i*4]=f.p.x;fA.array[i*4+1]=f.p.y;fA.array[i*4+2]=f.p.z;fA.array[i*4+3]=f.s*(1+k*4.2);fB.array[i]=(i%7)+Math.min(.98,f.a*Math.min(1,k*8)*(1-k)*(1-k))}fA.needsUpdate=fB.needsUpdate=true}
 // ---- estado
 const c=new Float32Array(NC),Q=new Float32Array(NB*4),Rg=Array.from({length:NB},()=>M4()),Pg=Array.from({length:NB},()=>V3()),HD=N.osso.head.map(h=>V3(...h)),PR=N.osso.par,NMi=Object.fromEntries(N.osso.nm.map((n,i)=>[n,i]));
 const st={t:-PRIMEIRO,taxa:1,on:false,buz:0,parado:0,olha:0,pisca:0,prox:2,fala:null,ts:-99,ev:0};
 // etapa 3: no meio do ciclo o corpo sai da animacao gravada e anda pela loja (controlado de fora); a picape fica parada
 const LJ={quer:false,on:false,segura:false,T0:47.15,T1:58.42,Qs:new Float32Array(NB*4),Ps:V3(),mix:0,dentro:false,pose:null,entra:null,respira:true};
 const mB=M4(),mTmp=M4(),q1=new THREE.Quaternion(),q2=new THREE.Quaternion(),v1=V3(),v2=V3(),v3=V3(),UM=V3(1,1,1);
 const rotEm=(px,py,ang)=>{const cs=Math.cos(ang),sn=Math.sin(ang);return M4().set(cs,-sn,0,px-cs*px+sn*py, sn,cs,0,py-sn*px-cs*py, 0,0,1,0, 0,0,0,1)};
 function le(t){const f=Math.max(0,Math.min(AN.n-1.001,t*fps)),i=f|0,k=f-i,a=i*NC,b=(i+1)*NC;for(let j=0;j<NC;j++)c[j]=can[a+j]+(can[b+j]-can[a+j])*k;const ra=i*NB*4,rb=ra+NB*4;for(let j=0;j<NB;j++){let d=0;for(let z=0;z<4;z++)d+=rot[ra+j*4+z]*rot[rb+j*4+z];const s=d<0?-1:1;let l=0;for(let z=0;z<4;z++){const w=rot[ra+j*4+z]*(1-k)+s*rot[rb+j*4+z]*k;Q[j*4+z]=w;l+=w*w}l=1/Math.sqrt(l);for(let z=0;z<4;z++)Q[j*4+z]*=l}
  for(const o of[6,22]){const p=o===6?6:22;let l=Math.hypot(c[p],c[p+1],c[p+2],c[p+3])||1;for(let z=0;z<4;z++)c[p+z]/=l}}
 // canais: 0-2 quadril | 3-5 picape pos | 6-9 picape rot | 10 porta | 11 tampa | 12 volante | 13 ester | 14 dist | 15 v | 16 a | 17 marcha | 18 chave | 19-21 bico | 22-25 bico rot | 26 rumo | 27-28 centro
 const C0=V3(.455,.36,1.035),AX=V3(.86,0,-.5).normalize(),RP=.372;const pend={a:0,b:0,va:0,vb:0};
 function esqueleto(dt,jog){const QQ=LJ.on?LJ.Qs:Q;const mx=LJ.on?0:LJ.mix,me=mx*mx*(3-2*mx);for(let j=0;j<NB;j++){q1.set(QQ[j*4],QQ[j*4+1],QQ[j*4+2],QQ[j*4+3]);if(me>0){q2.set(LJ.Qs[j*4],LJ.Qs[j*4+1],LJ.Qs[j*4+2],LJ.Qs[j*4+3]);q1.slerp(q2,me)}Rg[j].makeRotationFromQuaternion(q1)}
  const ts=st.t-TS;const ip=NMi.pelvis,ih=NMi.head,ik=NMi.neck_01,i3=NMi.spine_03;
  // vira o rosto para o jogador quando ele chega perto
  if(jog&&!LJ.on){const pr=(ts>25.6&&ts<34.4)||(ts>41.2&&ts<43)||(ts>54.2&&ts<55.6);v1.set(jog.x-c[0],jog.y-c[1],jog.z+1.6-c[2]-.68);const d=Math.hypot(v1.x,v1.y);const e=Rg[i3].elements;const fx=-e[4],fy=-e[5];let yaw=Math.atan2(v1.y,v1.x)-Math.atan2(fy,fx);yaw=Math.atan2(Math.sin(yaw),Math.cos(yaw));const quer=pr&&d<4.6&&d>.5&&Math.abs(yaw)<2.0?1:0;st.olha+=(quer-st.olha)*(1-Math.exp(-dt*(quer?1.7:2.4)));if(st.olha>.002){const he=Rg[ih].elements;let ya=Math.atan2(-he[5],-he[4])-Math.atan2(fy,fx);ya=Math.atan2(Math.sin(ya),Math.cos(ya));const al=Math.max(-1.3,Math.min(1.3,yaw)),k=st.olha*st.olha*(3-2*st.olha),dy=(al-ya)*k;mTmp.makeRotationZ(dy);Rg[ih].premultiply(mTmp);mTmp.makeRotationZ(dy*.45);Rg[ik].premultiply(mTmp)}}
  if(LJ.on)Pg[ip].copy(LJ.Ps);else{Pg[ip].set(c[0],c[1],c[2]);if(me>0)Pg[ip].lerp(LJ.Ps,me)}for(let j=0;j<NB;j++){if(j===ip)continue;const p=PR[j];if(p<0){v1.copy(HD[j]).sub(HD[ip]).applyMatrix4(Rg[j]);Pg[j].copy(Pg[ip]).add(v1);continue}v1.copy(HD[j]).sub(HD[p]).applyMatrix4(Rg[p]);Pg[j].copy(Pg[p]).add(v1)}
  for(let j=0;j<NB;j++){const e=Rg[j].elements,h=HD[j],p=Pg[j];for(let r=0;r<3;r++){const a=e[r],b=e[4+r],d=e[8+r];ossos[j*3+r].set(a,b,d,(r===0?p.x:r===1?p.y:p.z)-(a*h.x+b*h.y+d*h.z))}}
  // pes para a sombra de contato
  const l=Pg[NMi.ball_l],r=Pg[NMi.ball_r];if(ts>5.4&&ts<63.6)G.uPes.value.set(l.x,l.y,r.x,r.y);else G.uPes.value.set(-999,0,-999,0);
  st.pisca+=dt;let k=0;if(st.pisca>st.prox){const w=(st.pisca-st.prox)/.17;k=w<1?Math.sin(w*Math.PI):0;if(w>=1){st.pisca=0;st.prox=1.6+Math.random()*4.2}}PIS.value=.10+.88*k}
 // eventos com som
 const EV=[[2.2,'desliga'],[2.62,'chaveluz'],[3.72,'trinco'],[3.95,'range'],[10.5,'bate'],[12.72,'tampa'],[13.75,'rosca'],[14.17,'rosca'],[14.6,'rosca'],[15.3,'poe'],[18.32,'tira'],[18.75,'motor'],[22.2,'encaixa'],[22.7,'fluxo'],[23.2,'trava'],[34.7,'corta'],[36.75,'trava'],[37.3,'tiraenc'],[40.7,'pendura'],[41.0,'motoroff'],[44.5,'rosca'],[44.9,'rosca'],[45.3,'rosca'],[46.85,'tampaf'],[52.02,'passa'],[52.75,'bip'],[53.08,'tecla'],[53.48,'tecla'],[53.88,'tecla'],[54.35,'ok'],[58.72,'trinco'],[58.95,'range'],[65.95,'bate'],[66.3,'partida'],[67.45,'chaveluz'],[68.0,'marcha'],[.95,'marcha']].concat(AN.passos.map(p=>[p[0]-TS,'passo',p[2],p[3],p[4]])).sort((a,b)=>a[0]-b[0]);
 const sols=Array.from({length:6},()=>[1e4,1e4,1e4,1e4,9]);M.solids.push(...sols);const some=()=>sols.forEach(s=>{s[0]=s[1]=s[2]=s[3]=1e4});
 const LAMP=[[8,-10],[-8,-10]],cs=new THREE.PerspectiveCamera(118,1,.3,14),cf=new THREE.PerspectiveCamera(92,1,.25,46);const far=V3(),alvo=V3();
 let A=null;const pos=(x,y,z)=>[x,z,-y];
 function local(x,y){const h=c[26],dx=x-c[27],dy=y-c[28];return[Math.cos(h)*dx+Math.sin(h)*dy,-Math.sin(h)*dx+Math.cos(h)*dy]}
 function passo(dt,jog,ativo,som){A=som;
  if(!ativo){A&&A.cliente&&A.cliente(null);posto(0);return}
  let ts=st.t-TS;const tot=AN.n/fps;
  if(LJ.segura&&st.t<0&&st.t+dt>-.6){posto(dt);fumaca(dt);return}
  if(LJ.on){le(TS+LJ.T0);LJ.pose&&LJ.pose(dt);desenha(dt,jog);return}
  if(st.t<0||st.t>=tot-.06){if(st.on){st.on=false;raiz.visible=homem.visible=false;some();apaga();A&&A.cliente&&A.cliente(null)}if(st.t>=tot-.06)st.t=-PAUSA;st.t+=dt;st.ev=0;posto(dt);fumaca(dt);return}
  if(!st.on){st.on=true;raiz.visible=homem.visible=true;st.taxa=1;visor('00.00','0.000')}
  // respeita quem esta na frente
  le(st.t);const v=c[15],[lx,ly]=local(jog.x,jog.y);const frente=v>.05||(ts>TP-1&&ts<TP+3)?lx>1.9&&lx<3.6+v*1.15&&Math.abs(ly)<1.35+Math.max(0,.0)&&(ts<0||ts>TP-.6):false;
  const alv=frente?0:1;st.taxa+=Math.max(-dt*(v>5?1.1:2.2),Math.min(dt*.8,alv-st.taxa));st.taxa=Math.max(0,Math.min(1,st.taxa));if(frente&&st.taxa<.05){st.parado+=dt;if(st.parado>2.2&&A&&A.buzina){A.buzina(pos(c[27],c[28],.9));st.parado=-4.5}}else if(!frente)st.parado=0;
  const t0=st.t;st.t+=dt*st.taxa;ts=st.t-TS;
  if(LJ.quer&&t0-TS<LJ.T0&&ts>=LJ.T0){st.t=TS+LJ.T0;le(st.t);for(let j=0;j<NB*4;j++)LJ.Qs[j]=Q[j];LJ.Ps.set(c[0],c[1],c[2]);LJ.on=true;LJ.entra&&LJ.entra();LJ.pose&&LJ.pose(dt);desenha(dt,jog);return}
  if(LJ.mix>0)LJ.mix=Math.max(0,LJ.mix-dt/.55);
  le(st.t);
  while(st.ev<EV.length&&EV[st.ev][0]<t0-TS-.001)st.ev++;while(st.ev<EV.length&&EV[st.ev][0]<=ts){toca(EV[st.ev]);st.ev++}
  desenha(dt,jog)}
 function toca(e){if(!A||!A.fx)return;const n=e[1],pp=n==='passo'?pos(e[2],e[3],.05):['tampa','tampaf','rosca','poe','encaixa','fluxo','trava','corta','tiraenc'].includes(n)?pos(8.75,-9.9,1):['tira','pendura','motor','motoroff','passa','bip','tecla','ok'].includes(n)?pos(7.9,-11.1,1.4):pos(7.4,-9.5,1.1);A.fx(n,pp)}
 function apaga(){G.uLz.value.set(0,0,0,0);G.uSK.value.set(0,0,0,0);G.uPes.value.set(-999,0,-999,0)}
 let blink=0,galo=0,teto=0,farol=0;
 function desenha(dt,jog){const ts=st.t-TS;
  // carroceria com suspensao; rodas presas ao chao
  corpo.matrix.compose(v1.set(c[3],c[4],c[5]),q1.set(c[6],c[7],c[8],c[9]),UM).premultiply(B2T);const h=c[26];
  for(let i=0;i<4;i++){const f=i<2,s=i%2?-1:1;mB.makeRotationZ(h);mB.setPosition(c[27],c[28],0);mTmp.makeTranslation(f?1.46:-1.53,s*.80,RP-.004);mB.multiply(mTmp);if(f){const e=c[13];const ac=Math.abs(e)>1e-3?Math.atan(2.99/(2.99/Math.tan(e)-s*.8)):0;mTmp.makeRotationZ(ac);mB.multiply(mTmp)}const g=c[14]/.3725;if(s<0){mTmp.makeRotationZ(Math.PI);mB.multiply(mTmp);mTmp.makeRotationY(-g)}else mTmp.makeRotationY(g);mB.multiply(mTmp);rodas[i].matrix.copy(B2T).multiply(mB)}
  grp.porta.matrix.copy(rotEm(.925,.9,-c[10]*Math.PI/180));grp.tampa.matrix.copy(rotEm(-.712,.972,-c[11]*Math.PI/180));
  mTmp.makeRotationAxis(AX,-c[12]);v1.copy(C0).applyMatrix4(mTmp);grp.volante.matrix.copy(mTmp).setPosition(C0.x-v1.x,C0.y-v1.y,C0.z-v1.z);
  const giro=(g,p,ax,a)=>{mTmp.makeRotationAxis(ax,a);v1.copy(p).applyMatrix4(mTmp);g.matrix.copy(mTmp).setPosition(p.x-v1.x,p.y-v1.y,p.z-v1.z)};giro(grp.alavanca,v2.copy(C0).addScaledVector(AX,.075),AX,(c[17]-.5)*.42);giro(grp.chave,v2.copy(C0).addScaledVector(AX,.10),V3(0,1,0),(c[18]-1)*.8);grp.chave.visible=true;
  // tampa do tanque: no bocal, na mao ou no suporte da portinhola
  {const n=ts>=13.62&&ts<15.32?'m':ts>=15.32&&ts<43.6?'t':ts>=43.6&&ts<45.75?'m':'b';if(n==='b')grp.rosca.matrix.identity();else{const gi=ts<20?(ts-13.62):(45.75-ts),sai=ts<20?Math.max(0,(ts-14.95)/.37):Math.max(0,(44.42-ts)/.8);const k=Math.min(1,sai),e=k*k*(3-2*k);const alvoM=M4().copy(grp.tampa.matrix).multiply(M4().makeTranslation(-.805,.905,.975)).multiply(M4().makeRotationX(Math.PI/2+.0));const boc=M4().makeTranslation(-.805,.892,.975).multiply(M4().makeRotationX(-Math.PI/2+.35));const pa=V3(),qa=new THREE.Quaternion(),sc=V3();if(n==='t')grp.rosca.matrix.copy(alvoM).multiply(M4().makeTranslation(0,0,-.036)).multiply(boc.clone().invert());else{const g=M4().copy(boc).multiply(M4().makeRotationZ((ts<20?1:-1)*Math.max(0,Math.min(1.33,gi))*4.2)).multiply(M4().makeTranslation(0,0,Math.min(.018,Math.max(0,gi)*.013)));g.decompose(pa,qa,sc);const pb=V3(),qb=new THREE.Quaternion();alvoM.clone().multiply(M4().makeTranslation(0,0,-.036)).decompose(pb,qb,sc);pa.lerp(pb,e);pa.y+=Math.sin(e*Math.PI)*.07;qa.slerp(qb,e);grp.rosca.matrix.compose(pa,qa,UM).multiply(boc.clone().invert())}}}
  // dados no retrovisor
  {const n=2;for(let i=0;i<n;i++){const d=Math.min(dt,.04)/n;pend.va+=(-70*pend.a-c[16]*7-1.1*pend.va)*d;pend.vb+=(-70*pend.b+c[15]*c[15]*Math.tan(c[13])/2.99*7-1.1*pend.vb)*d;pend.a+=pend.va*d;pend.b+=pend.vb*d}pend.a=Math.max(-.6,Math.min(.6,pend.a));pend.b=Math.max(-.6,Math.min(.6,pend.b));const p=v2.set(.462,0,1.632);mTmp.makeRotationX(pend.b).multiply(M4().makeRotationY(-pend.a));v1.copy(p).applyMatrix4(mTmp);grp.pendulo.matrix.copy(mTmp).setPosition(p.x-v1.x,p.y-v1.y,p.z-v1.z)}
  raiz.updateMatrixWorld(true);
  G.uCI.value.copy(corpo.matrixWorld).invert();
  esqueleto(dt,jog);
  // luzes
  const lig=ts<2.62||ts>67.45?1:0;farol+=(lig-farol)*(1-Math.exp(-dt*14));const part=ts>66.3&&ts<67?.45:1;const longe=Math.min(1,Math.max(0,(c[14]-0)/14))*(ts>TP+10?Math.max(0,1-(ts-TP-10)/8*.0):1);const F=farol*part*longe;
  const fre=(ts<1&&(c[16]<-.35||c[15]<.06))||(ts>67.7&&ts<TP+.15)?1:0;const tw=c[10]>1.5?1:Math.max(0,teto-dt*.9);teto=tw>teto?Math.min(1,teto+dt*7):tw;
  G.uLz.value.set(F*150,F*1,fre*Math.max(.0,1),teto*3.0);galo=(st.t*1.45)%1<.5?1:0;SETA.value=(ts>-12.5&&ts<-5.8)||(ts>TP+8.5&&ts<TP+15)?-1:(ts>-4.6&&ts<-1.2)||(ts>TP+4.2&&ts<TP+8.3)?1:0;
  luz.farol.value.setScalar(F*3.4);luz.lampada.value.setScalar(F*30);luz.lant.value.setScalar(.10+F*2.4+fre*7);luz.freio.value.setScalar(.10+F*1.2+fre*9);luz.ambar.value.setScalar(galo*SETA.value!==0?7:0);luz.re.value.setScalar(.12);luz.painelE.value.setScalar((ts<2.2||ts>66.1?1:0)*.85);luz.luzteto.value.setScalar(.1+teto*7);luz.luzplaca.value.setScalar(F*5);
  // sombra da luminaria mais proxima
  let me=99,q=LAMP[0];for(const l of LAMP){const d=Math.hypot(c[27]-l[0],c[28]-l[1]);if(d<me){me=d;q=l}}const K=Math.max(0,Math.min(1,(8.6-me)/3.2));G.uSP.value.set(q[0],5.08,-q[1]);G.uSK.value.set(1,K,0,Math.min(1,c[10]/35));PK.value=Math.max(0,Math.min(1,(9-Math.hypot(c[27]-7.95,c[28]+8.95))/5));
  // solidos para o jogador
  for(let i=0;i<5;i++){const l=-2.1+i*.93+.15,x=c[27]+Math.cos(h)*l,y=c[28]+Math.sin(h)*l,r=.80;sols[i][0]=x-r;sols[i][1]=y-r;sols[i][2]=x+r;sols[i][3]=y+r}if(ts>6&&ts<62.8){const x=LJ.on?LJ.Ps.x:c[0],y=LJ.on?LJ.Ps.y:c[1];sols[5][0]=x-.16;sols[5][1]=y-.16;sols[5][2]=x+.16;sols[5][3]=y+.16}else sols[5][0]=sols[5][1]=sols[5][2]=sols[5][3]=1e4;
  // bomba
  const gal=Math.max(0,Math.min(14.206,(ts-22.7)/12*14.206));const vv=(gal*3.19).toFixed(2);visor(vv.length<5?'0'+vv:vv,gal.toFixed(3));
  posto(dt);
  // cartao
  cart.visible=ts>50.55&&ts<55.3;if(cart.visible){if(ts>52.30&&ts<54.45){mTmp.makeRotationZ(Math.PI);mTmp.setPosition(7.465,-11.078,1.455)}else{const j=NMi.hand_r,e=Rg[j];const f=V3(...N.osso.head[NMi.middle_01_r]).sub(HD[j]).normalize();const ix=Pg[NMi.index_03_r],th=Pg[NMi.thumb_03_r];v2.copy(ix).add(th).multiplyScalar(.5);const dirf=f.clone().applyMatrix4(e).normalize();v3.copy(th).sub(ix);v3.addScaledVector(dirf,-v3.dot(dirf));if(v3.lengthSq()<1e-8)v3.set(0,0,1);v3.normalize();v1.crossVectors(dirf,v3);mTmp.makeBasis(v1,dirf,v3);v2.addScaledVector(dirf,.030);mTmp.setPosition(v2)}cart.matrix.copy(B2T).multiply(mTmp)}
  // fumaca
  const mot=ts<2.2||ts>66.95;ft+=dt*(mot?(ts>66.95&&ts<67.9?34:7+c[15]*.8):0);while(ft>1){ft--;v1.set(-2.9,-.70,.335).applyMatrix4(corpo.matrixWorld);v2.set(-1.1-Math.random()*.6,(Math.random()-.5)*.3,.1).transformDirection(corpo.matrixWorld).multiplyScalar(.75);const fw=v3.set(1,0,0).transformDirection(corpo.matrixWorld);v2.addScaledVector(fw,c[15]*.55);if(c[15]<7)solta(v1,v2,.05+Math.random()*.03,(ts>66.95&&ts<67.9?.55:.26),1.7+Math.random()*1.1)}
  if(ts>6.5&&ts<62&&LJ.respira){rt_-=dt;if(rt_<0){rt_=3.7+Math.random()*.6;st.sop=.7}if(st.sop>0){st.sop-=dt;if(Math.random()<dt*16){const e=Rg[NMi.head];v1.set(0,-1,-.12).applyMatrix4(e);const p=v2.copy(Pg[NMi.head]).addScaledVector(v1,.15);p.z+=.035;solta(v3.set(p.x,p.z,-p.y),_a.set(v1.x*.42,v1.z*.42+.02,-v1.y*.42),.022,.17,1.15)}}}
  fumaca(dt);
  if(A&&A.cliente)A.cliente({p:pos(c[27]+Math.cos(h)*1.4,c[28]+Math.sin(h)*1.4,.7),pt:pos(c[27]-Math.cos(h)*1,c[28]-Math.sin(h)*1,.2),v:c[15]*st.taxa,a:c[16],lig:mot,part:ts>66.3&&ts<67.0,bomba:ts>18.75&&ts<41,fluxo:ts>22.7&&ts<34.7})}
 // bico e mangueira (ficam no lugar mesmo sem cliente)
 const NP0=can.slice(19,26);let assent=0;
 function posto(dt){const o=st.on?c.subarray(19,26):NP0;v1.set(o[0],o[1],o[2]);q1.set(o[3],o[4],o[5],o[6]).normalize();mTmp.compose(v1,q1,UM);bico.matrix.copy(B2T).multiply(mTmp);const ts=st.t-TS;const ap=st.on&&((ts>22.45&&ts<34.7)||(ts>36.6&&ts<36.8))?1:0;grp.gatilho.matrix.makeRotationY(-.0).setPosition(0,0,ap*.017);
  _c.set(-.150,0,-.006).applyMatrix4(mTmp);_d.set(-1,0,-.75).applyQuaternion(q1).normalize();const fim=V3(_c.x,_c.z,-_c.y),di=V3(_d.x,_d.z,-_d.y);
  if(!st.on){if(assent>2.5)return;assent+=dt}else assent=0;capsulas();corda(Math.max(dt,1e-4),fim,di);bomba.updateMatrixWorld(true)}
 for(let i=0;i<260;i++){assent=0;posto(1/60)}
 const extra={s:null};
 // sombras: farol (cena inteira) e luminaria (so o cliente)
 function sombras(cena,depthM,esconde){const RT=flashRT,vp=(x,y)=>{RT.viewport.set(x,y,1024,1024);RT.scissor.set(x,y,1024,1024);RT.scissorTest=true;R.setRenderTarget(RT)};
  if(G.uLz.value.x>.5){v1.set(2.30,0,.86).applyMatrix4(corpo.matrixWorld);cf.position.copy(v1);v2.set(9,0,.55).applyMatrix4(corpo.matrixWorld);cf.lookAt(v2);cf.updateMatrixWorld();G.uFM.value.multiplyMatrices(cf.projectionMatrix,cf.matrixWorldInverse);vp(1024,0);R.clear();cena.overrideMaterial=depthM;const a=raiz.visible,b=homem.visible,d=bomba.visible;raiz.visible=homem.visible=false;fum.visible=false;esconde(true);R.render(cena,cf);esconde(false);cena.overrideMaterial=null;raiz.visible=a;homem.visible=b;fum.visible=true;if(homem.visible)R.render(hSom,cf);if(extra.s)R.render(extra.s,cf)}
  if(G.uSK.value.y>.01){cs.position.copy(G.uSP.value);cs.up.set(1,0,0);cs.lookAt(cs.position.x,0,cs.position.z);cs.updateMatrixWorld();G.uSM.value.multiplyMatrices(cs.projectionMatrix,cs.matrixWorldInverse);vp(0,1024);R.clear();const vid=[];raiz.traverse(m=>{if(m.userData.vidro&&m.visible){m.visible=false;vid.push(m)}});rScene.overrideMaterial=depthM;const pa=raiz.parent,pb=bomba.parent;rScene.children=[raiz,bomba];R.render(rScene,cs);rScene.children=[];rScene.overrideMaterial=null;vid.forEach(m=>m.visible=true);if(homem.visible)R.render(hSom,cs);if(extra.s)R.render(extra.s,cs)}
  RT.viewport.set(0,0,1024,1024);RT.scissor.set(0,0,1024,1024)}
 const rScene=new THREE.Scene();rScene.matrixWorldAutoUpdate=false;
 function sonda(cena){const k=new THREE.CubeCamera(.05,900,eps);k.position.set(7.6,1.25,8.6);k.children.forEach(q=>q.layers.enable(1));k.updateMatrixWorld();G.uCam.value.copy(k.position);G.uCamB.value.copy(k.position);eps.texture.generateMipmaps=true;R.setRenderTarget(null);k.update(R,cena);EP.value=eps.texture}
 return{extra,hp,passo,sombras,sonda,homem,hSom,raiz,bomba,st,tri,desenha,le,c,TS,TP,AN,LJ,Q,Rg,Pg,HD,PR,NMi,NB,EV,ossos:N.osso,vai:t=>{st.t=t;st.on=true;raiz.visible=homem.visible=true;le(t);const e=st.taxa;desenha(1/60,null);teto=c[10]>1.5?1:0;farol=t-TS<2.62||t-TS>67.45?1:0;for(let k=90;k>=0;k--){le(Math.max(0,t-k/30));posto(1/30)}le(t);desenha(1/60,null)}}}
