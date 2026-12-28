import * as THREE from 'three';
import * as SH from './shaders.js';
import {makeAudio} from './audio.js';
const $=s=>document.querySelector(s);
const st=(t,k)=>{$('#bar i').style.width=(k*100|0)+'%';$('#lt').textContent=t;return new Promise(r=>setTimeout(r,16))};
async function gun(b){return new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())}
async function b64(s){return new Uint8Array(await (await fetch('data:application/octet-stream;base64,'+s)).arrayBuffer())}
const TEST=location.hash.includes('teste');
(async()=>{
 await st('Abrindo o cenário',.03);
 const el=$('#dados');const raw=window.__DADOS?window.__DADOS:await b64(el.textContent.trim());el&&el.remove();
 const hl=new DataView(raw.buffer,raw.byteOffset).getUint32(0,true),H=JSON.parse(new TextDecoder().decode(raw.subarray(4,4+hl))),B0=4+hl;const blob=n=>{const e=H.blobs[n];return raw.subarray(B0+e[0],B0+e[0]+e[1])};
 const M=H.meta;
 const cv=$('#c');let R;
 try{R=new THREE.WebGLRenderer({canvas:cv,antialias:false,powerPreference:'high-performance',stencil:false,depth:false})}catch(e){$('#lt').textContent='Seu navegador não conseguiu ligar a placa de vídeo (WebGL 2). Ative a aceleração de hardware e recarregue.';return}
 R.autoClear=false;R.outputColorSpace=THREE.LinearSRGBColorSpace;R.toneMapping=THREE.NoToneMapping;R.info.autoReset=false;const gl=R.getContext();const aniso=Math.min(8,R.capabilities.getMaxAnisotropy());
 // ---- texturas
 const TX={};const names=Object.keys(H.tex);let done=0;
 async function tex(n){const d=H.tex[n];const im=await createImageBitmap(new Blob([blob('t:'+n)],{type:'image/webp'}),{imageOrientation:'flipY',premultiplyAlpha:'none',colorSpaceConversion:'none'});const t=new THREE.Texture(im);t.flipY=false;t.wrapS=t.wrapT=d.r?THREE.RepeatWrapping:THREE.ClampToEdgeWrapping;t.colorSpace=d.s?THREE.SRGBColorSpace:THREE.NoColorSpace;t.generateMipmaps=!d.lm;t.minFilter=d.lm?THREE.LinearFilter:THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.anisotropy=d.lm?1:aniso;t.needsUpdate=true;TX[n]=t;R.initTexture(t);im.close&&im.close();done++;if(done%4===0)await st('Carregando texturas',.05+.5*done/names.length)}
 for(let i=0;i<names.length;i+=4)await Promise.all(names.slice(i,i+4).map(tex));
 function vol(n){const a=V3[n];const t=new THREE.Data3DTexture(a.d,a.n[0],a.n[1],a.n[2]);t.format=THREE.RGBAFormat;t.type=THREE.UnsignedByteType;t.minFilter=t.magFilter=THREE.LinearFilter;t.wrapS=t.wrapT=t.wrapR=THREE.ClampToEdgeWrapping;t.unpackAlignment=1;t.needsUpdate=true;return t}
 const V3={};for(const n of['extA','extB','intA','intB'])V3[n]={d:await gun(blob('v:'+n)),n:H.vol[n.slice(0,3)].n};
 // ruido 3D periodico
 const NS=64,nd=new Uint8Array(NS**3);{const g=[];let s=1234567;const rr=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};for(const f of[8,16,32]){const a=new Float32Array(f**3);for(let i=0;i<a.length;i++)a[i]=rr();g.push([f,a])}const sm=t=>t*t*(3-2*t);const smp=(f,a,x,y,z)=>{x=x*f/NS;y=y*f/NS;z=z*f/NS;const i=x|0,j=y|0,k=z|0,u=sm(x-i),v=sm(y-j),w=sm(z-k),I=(i+1)%f,J=(j+1)%f,K=(k+1)%f,q=(p,q_,r)=>a[p+f*(q_+f*r)];const l=(a_,b_,t)=>a_+(b_-a_)*t;return l(l(l(q(i,j,k),q(I,j,k),u),l(q(i,J,k),q(I,J,k),u),v),l(l(q(i,j,K),q(I,j,K),u),l(q(i,J,K),q(I,J,K),u),v),w)};let o=0;for(let z=0;z<NS;z++)for(let y=0;y<NS;y++)for(let x=0;x<NS;x++){const n=smp(...g[0],x,y,z)*.58+smp(...g[1],x,y,z)*.28+smp(...g[2],x,y,z)*.14;nd[o++]=Math.max(0,Math.min(255,((n-.5)*1.75+.5)*255))}}
 const NT=new THREE.Data3DTexture(nd,NS,NS,NS);NT.format=THREE.RedFormat;NT.type=THREE.UnsignedByteType;NT.minFilter=THREE.LinearMipmapLinearFilter;NT.magFilter=THREE.LinearFilter;NT.generateMipmaps=true;NT.wrapS=NT.wrapT=NT.wrapR=THREE.RepeatWrapping;NT.unpackAlignment=1;NT.needsUpdate=true;
 const cubeRT=n=>new THREE.WebGLCubeRenderTarget(n,{type:THREE.HalfFloatType,generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter,magFilter:THREE.LinearFilter});
 const NIL=new THREE.DataTexture(new Uint8Array([0,0,0,255]),1,1);NIL.needsUpdate=true;const NILC=new THREE.WebGLCubeRenderTarget(4).texture;const EA=cubeRT(256),EB=cubeRT(256),EC=cubeRT(128);
 const flashRT=new THREE.WebGLRenderTarget(1024,1024,{depthTexture:new THREE.DepthTexture(1024,1024,THREE.UnsignedIntType)});flashRT.depthTexture.minFilter=flashRT.depthTexture.magFilter=THREE.NearestFilter;
 const vE=H.vol.ext,vI=H.vol.int,v4=a=>new THREE.Vector4(...a),v3=a=>new THREE.Vector3(...a),u=v=>({value:v});
 const G={uT:u(0),uFe:u(1),uFi:u(1),uCam:u(new THREE.Vector3()),vExtA:u(vol('extA')),vExtB:u(vol('extB')),vIntA:u(vol('intA')),vIntB:u(vol('intB')),uNoise:u(NT),uVE:u(v4([...vE.o,vE.h])),uVI:u(v4([...vI.o,vI.h])),uVEn:u(v3(vE.n)),uVIn:u(v3(vI.n)),uVS:u(v4([vE.sA,vE.sB,vI.sA,vI.sB])),uFlash:u(new THREE.Vector4()),uFlashP:u(new THREE.Vector3()),uFlashD:u(new THREE.Vector3(0,0,-1)),uFlashM:u(new THREE.Matrix4()),uFlashT:u(flashRT.depthTexture),
  uRef:u(null),eA:u(EA.texture),eB:u(EB.texture),eC:u(EC.texture),uEnv:u(0),uRefl:u(0),uClip:u(new THREE.Vector4(0,0,0,1)),uRes:u(new THREE.Vector2(1,1)),uSimple:u(0),uPlane:u(new THREE.Vector4(0,1,0,0)),uMir:u(0),uCamB:u(new THREE.Vector3())};
 const mk=(vs,fs,un,o={})=>new THREE.ShaderMaterial({glslVersion:THREE.GLSL3,vertexShader:vs,fragmentShader:fs,uniforms:{...G,...un},side:THREE.DoubleSide,...o});
 const scene=new THREE.Scene();scene.matrixWorldAutoUpdate=true;
 const zones={ext:new THREE.Group(),int:new THREE.Group(),boh:new THREE.Group(),dyn:new THREE.Group()};for(const z of Object.values(zones))scene.add(z);
 const cctvRT=[0,1,2,3].map(()=>new THREE.WebGLRenderTarget(288,216,{type:THREE.HalfFloatType,depthBuffer:true}));
 // ---- malhas
 await st('Montando a loja',.6);
 const mats={};function material(m,lit,ext){const k=m+'|'+lit+'|'+ext;if(mats[k])return mats[k];const d=H.mat[m]||{};const df={};if(lit==='V')df.VLIT=1;const un={uPB:u(v3([d.r??.5,d.m??0,d.n??1])),uGain:u(d.g??1),uExtSet:u(ext?1:0),uLm:u(new THREE.Vector2(H.lm[lit+'A'],H.lm[lit+'B']))};
  if(d.t){df.MAP=1;un.map=u(TX[d.t])}if(d.nt){df.NMAP=1;un.nmap=u(TX[d.nt])}if(d.a){df.ARM=1;un.arm=u(TX[d.a])}if(d.d)df.DESAT=1;if(lit!=='V'){un.lmA=u(TX['lm_'+lit+'A']);un.lmB=u(TX['lm_'+lit+'B'])}
  for(const f of d.f||[]){const[a,b]=f.split('=');df[a]=b||1}
  if(m.startsWith('cctv')){df.EMIT=1;df.MAP=1;df.CCTV=1;un.map=u(cctvRT[+m[4]].texture)}
  let mt;if(m==='decal')mt=mk(SH.VS,SH.DECFS,{map:u(TX.decal)},{defines:{VLIT:1},transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.DstColorFactor,blendDst:THREE.ZeroFactor,blendSrcAlpha:THREE.ZeroFactor,blendDstAlpha:THREE.OneFactor,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
  else mt=mk(SH.VS,SH.FS,un,{defines:df,transparent:!!df.ALPHA,depthWrite:!df.ALPHA});return mats[k]=mt}
 const dyn={},tvs=[];let ntri=0;
 for(let i=0;i<H.mesh.length;i++){const e=H.mesh[i],b=await gun(blob('m:'+i));const nv=e.nv,ni=e.ni;let p=0;const take=(T,n)=>{const a=new T(b.buffer,b.byteOffset+p,n);p+=a.byteLength;p=(p+3)&~3;return a};const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.BufferAttribute(take(Float32Array,nv*3),3));g.setAttribute('uv',new THREE.BufferAttribute(take(Float32Array,nv*2),2));g.setAttribute('aN',new THREE.BufferAttribute(take(Int8Array,nv*4),4,true));g.setAttribute('aC',new THREE.BufferAttribute(take(Uint8Array,nv*4),4,true));
  if(e.l==='V'){g.setAttribute('aLa',new THREE.BufferAttribute(take(Uint8Array,nv*4),4,true));g.setAttribute('aLb',new THREE.BufferAttribute(take(Uint8Array,nv*4),4,true))}else g.setAttribute('aU2',new THREE.BufferAttribute(take(Uint16Array,nv*2),2,true));
  g.setIndex(new THREE.BufferAttribute(take(Uint32Array,ni),1));g.computeBoundingSphere();ntri+=ni/3;
  const m=new THREE.Mesh(g,material(e.m,e.l,e.z==='ext'));if(e.m.startsWith('cctv'))tvs.push(m);m.matrixAutoUpdate=false;const trans=e.m==='decal'||m.material.transparent;m.renderOrder=e.m==='decal'?2:trans?6:0;if(trans)m.layers.set(1);
  if(e.z.startsWith('dyn:')){const n=e.z.slice(4);(dyn[n]=dyn[n]||new THREE.Group()).add(m)}else{zones[e.z].add(m);if(e.room)m.userData.room=e.room}
  if(i%6===0)await st('Montando a loja',.6+.22*i/H.mesh.length)}
 // vidros
 const gm=mk(SH.GLASSVS,SH.GLASSFS,{},{transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,blendSrcAlpha:THREE.ZeroFactor,blendDstAlpha:THREE.OneFactor});
 const gp=mk(SH.GLASSVS,SH.GLASSFS,{},{});
 function glassMesh(L,mat){const P=[],N=[],U=[],K=[],I=[];for(const q of L){const o=q.o,a=q.u,b=q.v,n=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],l=Math.hypot(...n),s=P.length/3;for(const[x,y]of[[0,0],[1,0],[1,1],[0,1]]){const p=[0,1,2].map(i=>o[i]+a[i]*x+b[i]*y);P.push(p[0],p[2],-p[1]);N.push(n[0]/l,n[2]/l,-n[1]/l);U.push(x,y);K.push(q.k==='mirror'?2:q.k==='cool'?1:0)}I.push(s,s+1,s+2,s,s+2,s+3)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setAttribute('aK',new THREE.Float32BufferAttribute(K,1));g.setIndex(I);const m=new THREE.Mesh(g,mat);m.renderOrder=5;m.matrixAutoUpdate=false;return m}
 for(const k of['cool','win']){const m=glassMesh(M.glass.filter(q=>q.k===k),gm);m.layers.set(1);m.renderOrder=k==='cool'?4:5;zones.int.add(m)}
 const mirror=glassMesh(M.glass.filter(q=>q.k==='mirror'),gp);zones.int.add(mirror);
 // portas
 const doors=M.doors.map(d=>{const g=dyn[d.n]||new THREE.Group();g.matrixAutoUpdate=false;zones.dyn.add(g);if(d.glass){const[x0,z0,x1,z1]=d.glass;const m=glassMesh([{k:'win',o:[x0,0,z0],u:[x1-x0,0,0],v:[0,0,z1-z0]}],gm);m.layers.set(1);g.add(m)}return{...d,g,o:0,want:0}});
 // arvores
 {const g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([-.25,0,0,.25,0,0,.25,1,0,-.25,1,0],3));g.setAttribute('uv',new THREE.Float32BufferAttribute([0,0,1,0,1,1,0,1],2));g.setIndex([0,1,2,0,2,3]);const P=[],S=[];let s=77;const r=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};const put=(x,y)=>{const h=9+r()*11;P.push(x,-.15,-y);S.push(h,h*(.9+r()*.25),(r()*3|0)+.001,r())};
  for(let i=0;i<900&&P.length/3<560;i++){const x=-68+r()*136,y=-68+r()*126;if(y>-37.5&&y<-23)continue;if(Math.abs(x)<26.5&&y>-24&&y<30.5)continue;const dd=Math.max(Math.abs(x)-26.5,y>0?y-30.5:-99,y<-30?-37.5-y:-99);if(dd>4&&r()<.25)continue;put(x,y)}
  g.setAttribute('iP',new THREE.InstancedBufferAttribute(new Float32Array(P),3));g.setAttribute('iS',new THREE.InstancedBufferAttribute(new Float32Array(S),4));g.instanceCount=P.length/3;const m=new THREE.Mesh(g,mk(SH.TREEVS,SH.TREEFS,{map:u(TX.trees)}));m.frustumCulled=false;zones.ext.add(m)}
 const sky=new THREE.Mesh(new THREE.SphereGeometry(400,32,16),mk(`out vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=(projectionMatrix*viewMatrix*w).xyww;}`,SH.SKYFS,{},{depthWrite:false,depthFunc:THREE.LessEqualDepth}));sky.frustumCulled=false;sky.renderOrder=1;scene.add(sky);
 // poeira e mariposas
 const dustN=420,dg=new THREE.BufferGeometry();{const a=new Float32Array(dustN*3);for(let i=0;i<a.length;i++)a[i]=Math.random();dg.setAttribute('position',new THREE.BufferAttribute(a,3))}
 const dust=new THREE.Points(dg,mk(SH.COMMON.replace('precision highp sampler3D;','precision highp sampler3D;')+`out vec3 vL;uniform float uPx;void main(){vec3 s=position;vec3 b;float moth=step(.88,s.y*.5+s.x*.5);vec3 box=vec3(9.,5.,9.);vec3 w=s*box+vec3(sin(uT*.13+s.z*40.)*.4,uT*-.035*(.4+s.x),cos(uT*.11+s.x*40.)*.4);w=mod(w-uCam+box*.5,box)-box*.5+uCam;b=bl(w);bool ins=inBld(b);vL=min(airLight(b,ins),vec3(2.5))*(ins?.55:.35)*smoothstep(4.5,2.,length(w-uCam));vec4 v=viewMatrix*vec4(w,1.);gl_Position=projectionMatrix*v;gl_PointSize=clamp(uPx*(.0022+.002*s.z)/max(.2,-v.z),1.,5.);}`,`precision highp float;in vec3 vL;out vec4 o;void main(){vec2 c=gl_PointCoord-.5;float a=smoothstep(.5,.1,length(c));o=vec4(vL*a*.5,0.);}`,{uPx:u(900)},{transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor}));dust.frustumCulled=false;dust.layers.set(1);dust.renderOrder=8;scene.add(dust);
 const mg=new THREE.BufferGeometry();{const a=[];for(const c of[[-8,5.0,10],[8,5.0,10],[0,5,14.3],[8,5,14.3],[19.75,7.6,23.6],[5.6,2.7,-23.7]])for(let i=0;i<9;i++)a.push(c[0],c[1],c[2]);const s=[];for(let i=0;i<a.length;i++)s.push(Math.random());mg.setAttribute('position',new THREE.Float32BufferAttribute(a,3));mg.setAttribute('aS',new THREE.Float32BufferAttribute(s,3))}
 const moth=new THREE.Points(mg,mk(`in vec3 aS;uniform float uT,uPx;void main(){float t=uT*(1.6+aS.x*2.)+aS.y*50.;vec3 w=position+vec3(sin(t)*(.25+aS.z*.7)+sin(t*2.7)*.2,-.15-abs(sin(t*1.7+aS.x*9.))*(.2+aS.y*.6),cos(t*1.13)*(.25+aS.x*.7)+cos(t*3.1)*.15);vec4 v=viewMatrix*vec4(w,1.);gl_Position=projectionMatrix*v;gl_PointSize=clamp(uPx*(.018+.012*abs(sin(uT*31.+aS.y*9.)))/max(.3,-v.z),1.,14.);}`,`precision highp float;out vec4 o;void main(){float a=smoothstep(.5,.2,length(gl_PointCoord-.5));o=vec4(vec3(.5,.47,.38)*a,a*.8);}`,{uPx:u(900)},{transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,blendSrcAlpha:THREE.ZeroFactor,blendDstAlpha:THREE.OneFactor}));moth.frustumCulled=false;moth.layers.set(1);moth.renderOrder=7;zones.ext.add(moth);
 // ---- alvos
 const cam=new THREE.PerspectiveCamera(72,1,.06,900);cam.rotation.order='YXZ';cam.layers.enable(1);
 const rcam=new THREE.PerspectiveCamera();rcam.matrixAutoUpdate=false;rcam.matrixWorldAutoUpdate=false;rcam.layers.enable(1);
 const fcam=new THREE.PerspectiveCamera(62,1,.1,40);
 const ccam=M.cams.map(c=>{const k=new THREE.PerspectiveCamera(78,4/3,.05,120);k.position.set(c.p[0],c.p[2],-c.p[1]);k.lookAt(c.t[0],c.t[2],-c.t[1]);k.layers.enable(1);k.updateMatrixWorld();return k});
 const HF={type:THREE.HalfFloatType,depthBuffer:false,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter};let T={},W=0,Hh=0;
 let Q={scale:1,refl:.5,fog:.5,msaa:4},auto=1;
 function size(){const dpr=Math.min(devicePixelRatio||1,1.5);const w=Math.max(320,Math.round(innerWidth*dpr*Q.scale*auto)),h=Math.max(200,Math.round(innerHeight*dpr*Q.scale*auto));if(w===W&&h===Hh)return;W=w;Hh=h;R.setPixelRatio(1);R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();for(const k in T)Array.isArray(T[k])?T[k].forEach(x=>x.dispose()):T[k].dispose();
  const rt=(a,b,o={})=>new THREE.WebGLRenderTarget(Math.max(2,a|0),Math.max(2,b|0),{...HF,...o});T.main=rt(w,h,{samples:Q.msaa,depthBuffer:true,depthTexture:new THREE.DepthTexture(w,h,THREE.UnsignedIntType)});T.ref=rt(w*Q.refl,h*Q.refl,{depthBuffer:true,generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter});T.f1=rt(w*Q.fog,h*Q.fog);T.f2=rt(w*Q.fog,h*Q.fog);T.comp=rt(w,h);T.ldr=new THREE.WebGLRenderTarget(w,h,{depthBuffer:false});T.b=[];for(let i=1;i<7;i++)T.b.push(rt(w>>i,h>>i));G.uRef.value=T.ref.texture;dust.material.uniforms.uPx.value=moth.material.uniforms.uPx.value=h}
 // passes de tela
 const qs=new THREE.Scene(),qc=new THREE.OrthographicCamera(-1,1,1,-1,0,1),qm=new THREE.Mesh(new THREE.PlaneGeometry(2,2));qm.frustumCulled=false;qs.add(qm);
 const fm=(fs,un,o={})=>new THREE.ShaderMaterial({glslVersion:THREE.GLSL3,vertexShader:SH.FSVS,fragmentShader:fs,uniforms:un,depthTest:false,depthWrite:false,...o});
 const nf=u(new THREE.Vector2(cam.near,cam.far));
 const mF=fm(SH.FOGFS,{...G,tD:u(null),uIV:u(new THREE.Matrix4()),uFr:u(0),uDens:u(1),uFres:u(new THREE.Vector2())}),mB=fm(SH.BLURFS,{tF:u(null),tD:u(null),uD:u(new THREE.Vector2()),uNF:nf}),mC=fm(SH.COMPFS,{tC:u(null),tF:u(null),tD:u(null),uNF:nf,uFres:u(new THREE.Vector2())}),mD=fm(SH.DOWNFS,{tC:u(null),uP:u(new THREE.Vector2()),uFirst:u(0)}),mU=fm(SH.UPFS,{tC:u(null),uP:u(new THREE.Vector2()),uK:u(1)},{blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,transparent:true}),mZ=fm(SH.FINFS,{tC:u(null),tB:u(null),uT:G.uT,uExp:u(1.5),uCold:u(0),uFade:u(0),uRes:G.uRes});
 const mX=fm(SH.FXFS,{tC:u(null),uRes:G.uRes,uT:G.uT});const pass=(m,t)=>{qm.material=m;R.setRenderTarget(t);R.render(qs,qc)};
 const depthM=new THREE.ShaderMaterial({glslVersion:THREE.GLSL3,vertexShader:'void main(){gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}',fragmentShader:'precision highp float;out vec4 o;void main(){o=vec4(1.);}',side:THREE.DoubleSide,colorWrite:false});
 // ---- jogador
 const P={x:-9,y:-24.4,z:0,yaw:0,pit:0,vx:0,vy:0,bob:0,acc:0,run:0};const key={};let flash=0,flashS=0,bright=1,sens=1,vol_=.8,A=null,locked=false,started=false;
 const inside=(x,y)=>Math.abs(x)<13.05&&y>0&&y<23.25;
 const ground=(x,y)=>{if(Math.abs(x)<14.6&&y>-2.3&&y<24.6)return .15;for(const[a,b]of[[-8,-11.4],[0,-11.4],[8,-11.4],[-8,-17.3],[0,-17.3],[8,-17.3]])if(Math.abs(x-a)<2.2&&Math.abs(y-b)<.55)return .15;return 0};
 const surf=(x,y)=>inside(x,y)?(x>5.3&&y>19.1?'carpet':'piso'):(ground(x,y)>.1?'piso':'asf');
 function look(p,l){P.x=p[0];P.y=p[1];P.z=ground(P.x,P.y);const dx=l[0]-p[0],dy=l[1]-p[1],dz=l[2]-(P.z+1.66);P.yaw=Math.atan2(-dx,dy);P.pit=Math.atan2(dz,Math.hypot(dx,dy));P.vx=P.vy=0}
 function collide(){const r=.27;for(let k=0;k<3;k++)for(const s of M.solids){const cx=Math.max(s[0],Math.min(P.x,s[2])),cy=Math.max(s[1],Math.min(P.y,s[3]));let dx=P.x-cx,dy=P.y-cy,d=dx*dx+dy*dy;if(d<r*r){if(d>1e-8){d=Math.sqrt(d);P.x=cx+dx/d*r;P.y=cy+dy/d*r}else{const o=[P.x-s[0]+r,s[2]-P.x+r,P.y-s[1]+r,s[3]-P.y+r],m=o.indexOf(Math.min(...o));if(m===0)P.x=s[0]-r;else if(m===1)P.x=s[2]+r;else if(m===2)P.y=s[1]-r;else P.y=s[3]+r}}}const b=M.bounds;P.x=Math.max(b[0],Math.min(b[2],P.x));P.y=Math.max(b[1],Math.min(b[3],P.y))}
 function step(dt){const f=(key.KeyW||key.ArrowUp?1:0)-(key.KeyS||key.ArrowDown?1:0),s=(key.KeyD||key.ArrowRight?1:0)-(key.KeyA||key.ArrowLeft?1:0);const run=key.ShiftLeft||key.ShiftRight;let sp=run?3.7:1.75;const l=Math.hypot(f,s)||1;const c=Math.cos(P.yaw),n=Math.sin(P.yaw);const wx=(-n*f+c*s)/l*sp,wy=(c*f+n*s)/l*sp;const k=1-Math.exp(-dt*9);P.vx+=((f||s?wx:0)-P.vx)*k;P.vy+=((f||s?wy:0)-P.vy)*k;const ox=P.x,oy=P.y;const n_=Math.max(1,Math.ceil(Math.hypot(P.vx,P.vy)*dt/.12));for(let i=0;i<n_;i++){P.x+=P.vx*dt/n_;P.y+=P.vy*dt/n_;collide()}const mv=Math.hypot(P.x-ox,P.y-oy);P.z+=(ground(P.x,P.y)-P.z)*(1-Math.exp(-dt*12));P.acc+=mv;const sl=run?1.05:.74;P.bob+=mv/sl*Math.PI;P.amp=(P.amp||0)+((mv/dt>.4?1:0)-(P.amp||0))*(1-Math.exp(-dt*6));if(P.acc>sl){P.acc-=sl;A&&A.step(surf(P.x,P.y),run)}}
 // portas
 function doorStep(dt,first){let op=0;for(const d of doors){if(d.t==='lock')continue;const want=Math.hypot(P.x-d.c[0],P.y-d.c[1])<(d.o>.02?d.r+.35:d.r)?1:0;if(want!==d.want&&A&&started){if(d.t==='slide'){if(d.n==='E'){A.slide();if(want&&!inside(P.x,P.y))A.chime()}}else if(want)A.creak([d.c[0],1.2,-d.c[1]]);else setTimeout(()=>A.latch([d.c[0],1.2,-d.c[1]]),700)}d.want=want;const sp=d.t==='slide'?2.2:1.35;const o0=d.o;d.o+=Math.max(-dt*sp,Math.min(dt*sp,want-d.o));if(d.n==='E')op=d.o;if(o0===d.o&&!first)continue;const e=d.o*d.o*(3-2*d.o);if(d.t==='slide')d.g.matrix.makeTranslation(d.dx*e,0,0);else{const m=new THREE.Matrix4().makeTranslation(d.p[0],d.p[2],-d.p[1]);m.multiply(new THREE.Matrix4().makeRotationY(d.a*e)).multiply(new THREE.Matrix4().makeTranslation(-d.p[0],-d.p[2],d.p[1]));d.g.matrix.copy(m)}d.g.matrixWorldNeedsUpdate=true}return op}
 // luz piscando
 const fk=[{v:1,t:2,b:0},{v:1,t:1,b:0}];function flick(dt){fk.forEach((f,i)=>{f.t-=dt;if(f.t<=0){if(f.b>0){f.b--;f.v=Math.random()<.5?.04+Math.random()*.25:.8+Math.random()*.3;f.t=.03+Math.random()*.09}else{f.v=1;f.t=i?1.2+Math.random()*4.5:2+Math.random()*7;f.b=4+Math.random()*12|0;if(Math.random()<.18){f.v=.03;f.t=1.2+Math.random()*2;f.b=6}}}});G.uFe.value+=(fk[0].v-G.uFe.value)*.65;G.uFi.value+=(fk[1].v-G.uFi.value)*.65;if(A){A.canF.gain.value=.10+.2*Math.abs(1-G.uFe.value);A.fl.gain.value=.07+.22*Math.abs(1-G.uFi.value)}}
 // ---- desenho
 const Rm=new THREE.Matrix4(),pl=new THREE.Vector4();
 function reflect(n,d){Rm.set(1-2*n.x*n.x,-2*n.x*n.y,-2*n.x*n.z,-2*n.x*d,-2*n.x*n.y,1-2*n.y*n.y,-2*n.y*n.z,-2*n.y*d,-2*n.x*n.z,-2*n.y*n.z,1-2*n.z*n.z,-2*n.z*d,0,0,0,1);rcam.projectionMatrix.copy(cam.projectionMatrix);rcam.projectionMatrixInverse.copy(cam.projectionMatrixInverse);rcam.matrixWorld.multiplyMatrices(Rm,cam.matrixWorld);rcam.matrixWorldInverse.copy(rcam.matrixWorld).invert();const s=n.dot(cam.position)+d>0?1:-1;G.uClip.value.set(n.x*s,n.y*s,n.z*s,d*s-.006);G.uCam.value.setFromMatrixPosition(rcam.matrixWorld);G.uSimple.value=1;G.uRefl.value=0;G.uMir.value=0;const u0=G.uRes.value.clone();G.uRef.value=NIL;R.setRenderTarget(T.ref);R.clear();R.render(scene,rcam);G.uRes.value.copy(u0);G.uRef.value=T.ref.texture;G.uSimple.value=0;G.uClip.value.set(0,0,0,1);G.uCam.value.copy(cam.position)}
 const nY=new THREE.Vector3(0,1,0),nX=new THREE.Vector3(1,0,0);let fr=0,ct=0;
 function vis(x,y,isCam){const ins=inside(x,y);zones.boh.visible=isCam||y>11;zones.int.visible=true;const back=ins&&y>15.1;zones.ext.visible=!(back&&!(x>3&&x<5.4)&&!(y<20&&x<3.2))}
 function render(){fr++;const ins=inside(cam.position.x,-cam.position.z);G.uCamB.value.copy(cam.position);
  // cameras de seguranca
  if(cam.position.x>4.8&&-cam.position.z>18.5){const i=(fr/3|0)%4;if(fr%3===0){vis(0,20,true);zones.ext.visible=true;G.uCam.value.copy(ccam[i].position);G.uRefl.value=0;G.uMir.value=0;G.uSimple.value=1;const f=G.uFlash.value.x;G.uFlash.value.x=0;tvs.forEach(m=>m.visible=false);R.setRenderTarget(cctvRT[i]);R.clear();cam0=G.uCamB.value;cam0.copy(ccam[i].position);R.render(scene,ccam[i]);tvs.forEach(m=>m.visible=true);cam0.copy(cam.position);G.uFlash.value.x=f;G.uSimple.value=0}}
  G.uCam.value.copy(cam.position);vis(cam.position.x,-cam.position.z);
  if(G.uFlash.value.x>0){scene.overrideMaterial=depthM;const e=zones.ext.children.filter(m=>m.geometry.isInstancedBufferGeometry);e.forEach(m=>m.visible=false);sky.visible=false;R.setRenderTarget(flashRT);R.clear();R.render(scene,fcam);scene.overrideMaterial=null;e.forEach(m=>m.visible=true);sky.visible=true}
  const wc=ins&&cam.position.x>5.3&&cam.position.x<9.2&&-cam.position.z>15.1&&-cam.position.z<19.1;const ph=ins?.15:0;let mir=0,rf=0;
  if(wc){reflect(nX,-5.386);mir=1}else if(ins||cam.position.y-ph<2.6){reflect(nY,-ph);rf=1;G.uPlane.value.set(0,1,0,-ph)}
  G.uMir.value=mir;G.uRefl.value=rf;G.uRes.value.set(W,Hh);R.setRenderTarget(T.main);R.clear();R.render(scene,cam);
  const D=T.main.depthTexture,iv=mF.uniforms.uIV.value.multiplyMatrices(cam.matrixWorld,cam.projectionMatrixInverse);mF.uniforms.tD.value=D;mF.uniforms.uFr.value=fr%64;pass(mF,T.f1);
  mB.uniforms.tD.value=D;mB.uniforms.tF.value=T.f1.texture;mB.uniforms.uD.value.set(1/T.f1.width,0);pass(mB,T.f2);mB.uniforms.tF.value=T.f2.texture;mB.uniforms.uD.value.set(0,1/T.f1.height);pass(mB,T.f1);
  mC.uniforms.tC.value=T.main.texture;mC.uniforms.tF.value=T.f1.texture;mC.uniforms.tD.value=D;mC.uniforms.uFres.value.set(T.f1.width,T.f1.height);pass(mC,T.comp);
  let s=T.comp;T.b.forEach((b,i)=>{mD.uniforms.tC.value=s.texture;mD.uniforms.uP.value.set(1/s.width,1/s.height);mD.uniforms.uFirst.value=i?0:1;pass(mD,b);s=b});for(let i=T.b.length-1;i>0;i--){mU.uniforms.tC.value=T.b[i].texture;mU.uniforms.uP.value.set(1/T.b[i].width,1/T.b[i].height);mU.uniforms.uK.value=.92;pass(mU,T.b[i-1])}
  mZ.uniforms.tC.value=T.comp.texture;mZ.uniforms.tB.value=T.b[0].texture;pass(mZ,T.ldr);mX.uniforms.tC.value=T.ldr.texture;pass(mX,null)}
 let cam0;
 // sondas de reflexo
 await st('Calculando reflexos',.86);size();doorStep(0,true);scene.updateMatrixWorld(true);
 tvs.forEach(m=>m.visible=false);G.uRef.value=NIL;G.eA.value=G.eB.value=G.eC.value=NILC;for(const[rt,p]of[[EA,[0,1.7,6]],[EB,[1.2,1.9,-7.4]],[EC,[-4.5,1.7,-17.9]]]){const c=new THREE.CubeCamera(.05,900,rt);c.position.set(...p);c.children.forEach(q=>q.layers.enable(1));c.updateMatrixWorld();G.uCam.value.set(...p);G.uCamB.value.set(...p);G.uEnv.value=0;gm.visible=false;zones.boh.visible=true;G.uSimple.value=rt===EA?1:0;rt.texture.generateMipmaps=true;R.setRenderTarget(null);c.update(R,scene);gm.visible=true}
 tvs.forEach(m=>m.visible=true);G.eA.value=EA.texture;G.eB.value=EB.texture;G.eC.value=EC.texture;G.uRef.value=T.ref.texture;
 G.uEnv.value=1;G.uSimple.value=0;
 // ---- laco
 let last=0,slow=0,fps=0,nf_=0,tf=0,exp_=1.35,evt=14,dr=2,paused=true;const dir=new THREE.Vector3();
 function camera(dt){const b=(P.amp||0);cam.position.set(P.x+Math.cos(P.yaw)*Math.sin(P.bob)*.012*b,P.z+1.66+Math.abs(Math.cos(P.bob))*-.028*b+Math.sin(G.uT.value*1.1)*.004,-P.y);cam.rotation.set(P.pit+Math.sin(G.uT.value*.7)*.0016,P.yaw+Math.sin(G.uT.value*.43)*.0018,Math.sin(P.bob)*.0016*b);cam.updateMatrixWorld();cam.getWorldDirection(dir);
  fcam.position.copy(cam.position).add(new THREE.Vector3(.16,-.18,-.02).applyQuaternion(cam.quaternion));G.uFlashD.value.lerp(dir,1-Math.exp(-dt*13)).normalize();fcam.lookAt(fcam.position.x+G.uFlashD.value.x,fcam.position.y+G.uFlashD.value.y,fcam.position.z+G.uFlashD.value.z);fcam.updateMatrixWorld();G.uFlashM.value.multiplyMatrices(fcam.projectionMatrix,fcam.matrixWorldInverse);G.uFlashP.value.copy(fcam.position)}
 function frame(t){requestAnimationFrame(frame);t/=1000;let dt=Math.min(.05,t-last);const rd=t-last;last=t;if(!(dt>0))return;if(document.hidden)return;G.uT.value+=dt;size();if(!paused)step(dt);const op=doorStep(dt);flick(dt);const ins=inside(P.x,P.y);
  flashS+=((flash?1:0)-flashS)*(1-Math.exp(-dt*22));G.uFlash.value.x=flashS>.01?flashS*17*(1-.05*Math.random()):0;const dark=ins&&P.y>15.1;const te=(ins?(P.y>20.05||(P.x>3.1&&P.y>15.1)?1.75:1.12):1.55)*bright;exp_+=(te-exp_)*(1-Math.exp(-dt*1.4));mZ.uniforms.uExp.value=exp_;mZ.uniforms.uFade.value+=(1-mZ.uniforms.uFade.value)*(1-Math.exp(-dt*1.3));
  if(paused&&!started)P.yaw+=Math.sin(t*.12)*dt*.012;camera(dt);if(A){A.listen(cam.position,dir);A.zone(ins,op);A.radio();if(started){evt-=dt;if(evt<0){evt=11+Math.random()*22;A.event(ins)}dr-=dt;if(dr<0){dr=1.6+Math.random()*2.6;A.drip()}}}
  render();R.info.reset();nf_++;tf+=rd;if(tf>1.2){fps=nf_/tf;nf_=tf=0;if(autoQ&&started){if(fps<42&&auto>.55){slow++;if(slow>1){auto=Math.max(.55,auto-.1);slow=0}}else if(fps>58.5&&auto<1&&Math.random()<.12)auto=Math.min(1,auto+.05);else slow=0}$('#fps').textContent=fps.toFixed(0)+' quadros/s'}}
 let autoQ=true;
 // ---- interface
 const menu=$('#menu'),pg=$('#lugares');M.places.forEach((p,i)=>{const b=document.createElement('button');b.textContent=p.n;b.onclick=()=>{go(i);play()};pg.append(b)});
 function go(i){const p=M.places[i];look(p.p,p.l);mZ.uniforms.uFade.value=0;const ins=inside(P.x,P.y);exp_=ins?1.12:1.55}
 function audioOn(){if(!A){try{A=makeAudio()}catch(e){}}if(A){A.C.resume();A.vol(vol_)}}
 function play(){audioOn();started=true;paused=false;menu.classList.add('fora');document.body.classList.add('jogo');const r=cv.requestPointerLock&&cv.requestPointerLock();r&&r.catch&&r.catch(()=>{});$('#dica').classList.add('on');setTimeout(()=>$('#dica').classList.remove('on'),7000);$('#ir').textContent='Continuar'}
 function pause(){paused=true;for(const k in key)key[k]=0;menu.classList.remove('fora');document.body.classList.remove('jogo');$('#sub').textContent='Pausado'}
 $('#ir').onclick=play;document.addEventListener('pointerlockchange',()=>{locked=document.pointerLockElement===cv;if(!locked&&started&&!drag)pause()});
 let drag=null;cv.addEventListener('pointerdown',e=>{if(!locked&&started&&!paused)drag=[e.clientX,e.clientY]});addEventListener('pointerup',()=>drag=null);
 addEventListener('mousemove',e=>{if(paused)return;let x,y;if(locked){x=e.movementX;y=e.movementY;if(Math.abs(x)>400||Math.abs(y)>400)return}else if(drag){x=(e.clientX-drag[0])*1.6;y=(e.clientY-drag[1])*1.6;drag=[e.clientX,e.clientY]}else return;P.yaw-=x*.0021*sens;P.pit=Math.max(-1.5,Math.min(1.5,P.pit-y*.0021*sens))});
 addEventListener('keydown',e=>{if(paused){if(e.code==='Enter'&&document.activeElement===document.body)play();return}if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Tab'].includes(e.code))e.preventDefault();if(e.code==='Escape'){if(!locked)pause();return}if(!e.repeat&&e.code==='KeyF'){flash^=1;A&&A.click()}if(!e.repeat&&e.code==='KeyM'){vol_=vol_>0?0:.8;$('#som').value=vol_*100;A&&A.vol(vol_)}key[e.code]=1});addEventListener('keyup',e=>key[e.code]=0);addEventListener('blur',()=>{for(const k in key)key[k]=0});
 $('#sen').oninput=e=>sens=e.target.value/100;$('#som').oninput=e=>{vol_=e.target.value/100;A&&A.vol(vol_)};$('#bri').oninput=e=>bright=e.target.value/100;
 $('#qua').onchange=e=>{const v=e.target.value;autoQ=v==='auto';auto=1;Q={baixa:{scale:.6,refl:.4,fog:.4,msaa:2},media:{scale:.8,refl:.5,fog:.5,msaa:4},alta:{scale:1,refl:.6,fog:.5,msaa:4},auto:{scale:1,refl:.5,fog:.5,msaa:4}}[v];W=0;size()};
 document.addEventListener('visibilitychange',()=>{if(A)A.vol(document.hidden?0:vol_)});
 look(M.places[0].p,M.places[0].l);await st('Pronto',1);document.body.classList.add('pronto');
 window.__J={T,frame,play,P,look,go,key,render,camera,doorStep,G,M,mZ,scene,size,R,ntri,set:o=>{if('flash' in o)G.uFlash.value.x=o.flash*17;if('exp' in o)mZ.uniforms.uExp.value=o.exp;mZ.uniforms.uFade.value=1},step,Q,T:()=>T,zones,doors,inside};
 if(!TEST)requestAnimationFrame(t=>{last=t/1000;requestAnimationFrame(frame)});
})().catch(e=>{console.error(e);const l=document.querySelector('#lt');if(l)l.textContent='Deu erro ao abrir: '+e.message});
