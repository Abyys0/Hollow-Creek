export const COMMON=`
precision highp float;precision highp int;precision highp sampler3D;
uniform float uT,uFe,uFi;uniform vec3 uCam;
uniform sampler3D vExtA,vExtB,vIntA,vIntB,uNoise,vDirE,vDirI;uniform vec4 uVE,uVI;uniform vec3 uVEn,uVIn;uniform vec4 uVS;
uniform vec4 uFlash;uniform vec3 uFlashP,uFlashD;uniform mat4 uFlashM;uniform highp sampler2D uFlashT;
// coordenadas do mundo three -> blender: (x,-z,y)
vec3 bl(vec3 p){return vec3(p.x,-p.z,p.y);}
bool inBld(vec3 b){return abs(b.x)<13.0&&b.y>0.0&&b.y<23.2&&b.z<3.5;}
vec3 dec(vec3 c,float m){return c*c*m;}
vec3 airLight(vec3 b,bool ins){
 if(ins){vec3 q=(b-uVI.xyz)/(uVI.w*uVIn);return dec(texture(vIntA,q).rgb,uVS.z)+dec(texture(vIntB,q).rgb,uVS.w)*uFi;}
 vec3 q=(b-uVE.xyz)/(uVE.w*uVEn);vec3 c=dec(texture(vExtA,q).rgb,uVS.x)+dec(texture(vExtB,q).rgb,uVS.y)*uFe;vec3 e=smoothstep(vec3(-.12),vec3(.02),q)*smoothstep(vec3(1.12),vec3(.98),q);return mix(vec3(.0042,.0066,.0110),c,e.x*e.y*step(q.z,1.0)+0.0);}
// direcao dominante da luz no ar (mundo three) e quanto ela domina
vec4 dom(vec3 b,bool ins){vec3 q=ins?(b-uVI.xyz)/(uVI.w*uVIn):(b-uVE.xyz)/(uVE.w*uVEn);vec4 d=ins?texture(vDirI,q):texture(vDirE,q);vec3 v=d.rgb*2.-1.;return vec4(normalize(vec3(v.x,v.z,-v.y)+vec3(0.,1e-4,0.)),d.a);}
float flashSh(vec3 p){vec4 s=uFlashM*vec4(p,1.);vec3 q=s.xyz/s.w*.5+.5;if(any(lessThan(q.xy,vec2(0.)))||any(greaterThan(q.xy,vec2(1.)))||q.z>1.)return 0.;float a=0.;for(int i=0;i<4;i++){vec2 o=vec2(i&1,i>>1)-.5;a+=step(q.z-.0009,texture(uFlashT,q.xy+o/900.).r);}return a*.25;}
vec3 flashAt(vec3 p){vec3 d=p-uFlashP;float r=length(d);float c=dot(d/r,uFlashD);float s=smoothstep(.86,.97,c)*.75+smoothstep(.965,.993,c)*1.6;return vec3(1.,.93,.80)*uFlash.x*s/(r*r+.35);}
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
`;
export const VS=`
in vec3 aN;in vec4 aC;
#ifdef INST
in vec4 iA,iB,iC;in float iN;flat out int vI;out float vH;uniform vec2 uHt;
#elif defined(VLIT)
in vec4 aLa;in vec3 aLb;
#else
in vec2 aU2;
#endif
out vec3 vW,vN,vC,vLa,vLb;out vec2 vU,vU2;out float vE,vF,vEd;
void main(){vEd=0.;vU2=vec2(0.);vLa=vLb=vec3(0.);
#ifdef INST
vec4 p=vec4(position,1.);vec3 q=vec3(dot(iA,p),dot(iB,p),dot(iC,p));vec3 n=vec3(dot(iA.xyz,aN),dot(iB.xyz,aN),dot(iC.xyz,aN));vec4 w=vec4(q.x,q.z,-q.y,1.);vW=w.xyz;vN=vec3(n.x,n.z,-n.y)/max(length(n),1e-6);vI=int(iN+.5);vH=clamp((position.z-uHt.x)/uHt.y,0.,1.);float e=aC.a*255.;vEd=e/127.;vE=0.;vF=0.;
#else
vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=mat3(modelMatrix)*aN;float e=aC.a*255.;vF=step(127.5,e);e-=vF*128.;vE=e*e/1240.;
#ifdef VLIT
vLa=aLa.rgb;vLb=aLb;vEd=aLa.a;
#else
vU2=aU2;
#endif
#endif
vC=pow(aC.rgb,vec3(2.2));vU=uv;gl_Position=projectionMatrix*viewMatrix*w;}`;
export const FS=COMMON+`
in vec3 vW,vN,vC,vLa,vLb;in vec2 vU,vU2;in float vE,vF,vEd;out vec4 o;
#ifdef INST
#define PKO float(vI&15)*.13
#else
#define PKO 0.
#endif
#ifdef INST
flat in int vI;in float vH;uniform sampler2D uPr;uniform vec2 uPs;
vec4 pr(int k){int i=vI*12+k;return texelFetch(uPr,ivec2(i&1023,i>>10),0);}
vec3 cube(vec3 n,out vec3 dm){vec3 q=n*n;vec3 L=vec3(0.);dm=vec3(0.);for(int a=0;a<3;a++){for(int g=0;g<2;g++){vec4 lo=pr(a*2+g),hi=pr(6+a*2+g);vec4 c=mix(lo*lo,hi*hi,vH);vec3 l=c.rgb*uPs.x+vec3(.8,1.,.8)*c.a*uPs.y*uFi;bool on=(g==0)==(n[a]>=0.);if(on)L+=q[a]*l;dm[a]+=(g==0?1.:-1.)*dot(l,vec3(.3,.6,.1));}}return L;}
#endif
uniform sampler2D map,nmap,arm,lmA,lmB,uRef,det,detn,rust;uniform vec4 uDet;uniform samplerCube eA,eB,eC;uniform vec2 uLm;uniform vec3 uPB;/*rough,metal,nscale*/uniform float uGain,uEnv,uRefl,uRough;uniform vec4 uClip;uniform vec2 uRes;uniform float uSimple;uniform float uExtSet;
uniform vec4 uPlane;
vec3 pert(vec3 N,vec3 m){vec3 q0=dFdx(vW),q1=dFdy(vW);vec2 s0=dFdx(vU),s1=dFdy(vU);vec3 q1p=cross(q1,N),q0p=cross(N,q0);vec3 T=q1p*s0.x+q0p*s1.x,B=q1p*s0.y+q0p*s1.y;float d=max(dot(T,T),dot(B,B));float s=d==0.?0.:inversesqrt(d);return normalize(T*(m.x*s)+B*(m.y*s)+N*m.z);}
float nz(vec3 p){return texture(uNoise,p).r;}
vec3 tri3(sampler2D t,vec3 p,vec3 w){return texture(t,p.yz).rgb*w.x+texture(t,p.xz).rgb*w.y+texture(t,p.xy).rgb*w.z;}
float ggx(float nh,float a){float d=nh*nh*(a*a-1.)+1.;return a*a/(3.1416*d*d);}
void main(){
 if(dot(vec4(vW,1.),uClip)<0.)discard;
 vec3 alb=vC;float rough=uPB.x,metal=uPB.y;vec3 N=dot(vN,vN)>1e-5?normalize(vN):normalize(cross(dFdx(vW),dFdy(vW)));if(dot(N,uCam-vW)<0.)N=-N;vec3 Ng=N;vec3 b=bl(vW);
 float ao=1.;
#ifdef MAP
 vec4 tx=texture(map,vU);
 #ifdef DESAT
 alb*=min(vec3(1.3),vec3(dot(tx.rgb,vec3(.3,.6,.1)))*uGain);
 #else
 alb*=tx.rgb*uGain;
 #endif
#endif
#ifdef EMIT
 vec3 em=alb*vE*(vF>.5?(uExtSet>.5?uFe:uFi):1.);
 #ifdef CCTV
  vec2 q=vU;q=q*2.-1.;q*=1.+.06*dot(q.yx,q.yx);q=q*.5+.5;float gl=step(.985,hash(vec2(floor(uT*9.),floor(q.y*18.))))*.04;vec3 cc=texture(map,vec2(q.x+gl,q.y)).rgb;float g=dot(cc,vec3(.3,.59,.11));g=pow(max(g*5.5,0.),.75);g=g/(1.+g*.55);g+=(hash(gl_FragCoord.xy+fract(uT)*91.)-.5)*.10;g*=1.-.22*(.5+.5*sin(q.y*680.))*smoothstep(.9,.25,fwidth(q.y)*108.);g*=.92+.10*sin(uT*3.+q.y*7.);em=vec3(.62,.92,.86)*max(g,.015)*1.1*step(0.,min(min(q.x,q.y),min(1.-q.x,1.-q.y)));
 #endif
 #ifdef SLUSH
 {vec3 V=normalize(uCam-vW);float nv=clamp(dot(N,V),0.,1.);float n1=nz(b*2.3+vec3(0.,0.,uT*.004)),n2=nz(b*7.7),n3=nz(b*19.);float lv=.80+(n1-.5)*.10;float fl=smoothstep(lv+.012,lv-.012,vU.y);
  float ice=smoothstep(.42,.70,n2*.55+n3*.45);float h=(vU.y-.42)/.30;float au=smoothstep(.35,.95,sin(vU.x*22.+h*1.6-uT*.55))*exp(-h*h*1.3)*smoothstep(1.,.86,vU.x);
  vec3 sl=alb*(.16+.62*smoothstep(0.,1.,vU.y)*(.6+.8*n1));sl=mix(sl,sl*1.5+vec3(.10,.11,.12)*(.3+vU.y),ice*.45);sl*=1.-.55*au;sl*=.45+.55*nv;
  vec3 gl=alb*.035+vec3(.012,.014,.018)+alb*smoothstep(.62,.72,n2)*.05;vec3 R=reflect(-V,N);vec3 hh=normalize(normalize(vec3(.75,.65,.0))+V);
  em=mix(gl,sl*.62,fl)+alb*.25*exp(-abs(vU.y-lv)*60.);float fr=.04+.96*pow(1.-nv,5.);em+=vec3(.20,.22,.26)*fr*.8+vec3(.55,.60,.75)*pow(max(dot(N,hh),0.),220.)*.8;if(uEnv>.5){vec3 q=bl(R);em+=textureLod(eB,R,1.).rgb*fr*.7;}}
 #endif
 o=vec4(em,1.);
#else
#ifdef NMAP
 vec3 nt=texture(nmap,vU).xyz*2.-1.;nt.xy*=uPB.z;
#endif
#ifdef ARM
 vec3 ar=texture(arm,vU).rgb;rough=ar.g;metal=ar.b;ao=ar.r;
 #ifdef NOMET
 metal=0.;rough=max(rough,.30);
 #endif
#endif
 float wet=0.;
#ifdef WET
 float n1=nz(vec3(b.xy*.031,.3)),n2=nz(vec3(b.xy*.117,.7)),n3=nz(vec3(b.xy*.37,.1));float dry=smoothstep(-21.5,-19.,b.y)*smoothstep(-7.4,-9.5,b.y)*smoothstep(13.4,11.4,abs(b.x))*.75;
 wet=smoothstep(.50,.60,n1*.55+n2*.33+n3*.12+(1.-tx.g*1.6)*.10-dry*.16);float damp=mix(.62,.40,1.-dry);alb*=mix(1.,damp,1.);alb*=mix(1.,.55,wet);rough=mix(mix(.42,.62,dry),.03,wet);nt=mix(nt,vec3(0.,0.,1.),wet*.96);
 vec2 rp=vec2(nz(vec3(b.xy*.9,uT*.05)),nz(vec3(b.yx*.9,uT*.05+.5)))-.5;nt.xy*=1./(1.+max(0.,length(uCam-vW)-2.)*.22);nt.xy+=rp*.012*wet;
#endif
#ifdef GRIME
 float g1=nz(b*vec3(.07,.07,.11)+.2),g2=nz(b*.31);float gr=smoothstep(.38,.72,g1*.62+g2*.38);alb*=mix(vec3(1.),vec3(.60,.53,.42),gr*GRIME);
 #ifdef WALL
  float lo=smoothstep(1.0,.0,b.z-.15);alb*=mix(1.,.62,lo*(.4+.9*g2));
 #endif
 #ifdef FLOOR
  rough=clamp(rough*.55+gr*.32+.02,.09,1.);
 #endif
#endif
#ifdef NMAP
 N=pert(N,nt);
#endif
#ifdef DET
 {vec3 nb=bl(N);vec3 w=pow(abs(nb),vec3(5.));w/=w.x+w.y+w.z;vec3 pw=b*uDet.w;vec3 d=tri3(det,pw,w);float sc=d.r,sm=d.g,ch=d.b;
  vec2 nx=texture(detn,pw.yz).xy*2.-1.,ny=texture(detn,pw.xz).xy*2.-1.,nzz=texture(detn,pw.xy).xy*2.-1.;float fade=1./(1.+max(0.,length(uCam-vW)-3.)*.15);
  float t=uDet.x;float x=ch+vEd*.30*(.55+.9*sm);
 #ifdef RUST
  x+=smoothstep(.55,.0,b.z)*.10;float stk=smoothstep(.52,.78,nz(vec3((b.x+b.y)*.9,b.x*.21,b.z*.055)));alb*=1.-.22*stk;alb*=mix(vec3(1.),vec3(.80,.58,.38),smoothstep(t-.13,t,x)*.8);alb*=.80+.34*sm;
  float wr=smoothstep(t,t+.025,x);vec3 rc=(w.x>w.y&&w.x>w.z?texture(rust,pw.yz*1.4).rgb:w.y>w.z?texture(rust,pw.xz*1.4).rgb:texture(rust,pw.xy*1.4).rgb)*vec3(.85,.62,.48);alb=mix(alb,rc,wr);rough=mix(rough+(sm-.5)*.35,.92,wr);metal*=1.-wr;
 #elif defined(STEEL)
  rough=clamp(rough+(sm-.45)*.42+sc*.10,.10,.8);alb*=.78+.36*sm;alb=mix(alb,alb*vec3(.74,.66,.56),smoothstep(.62,.98,x)*.5);float wr=0.;
 #else
  alb*=.86+.24*sm;alb=mix(alb,alb*.62,sc*uDet.y*.6);float wr=smoothstep(t,t+.03,x);alb=mix(alb,vec3(.17,.155,.14),wr*.85);rough=clamp(rough+(sm-.5)*.34+wr*.2,.06,1.);
 #endif
  float am=uDet.z*fade*(1.+wr*2.5);nb=normalize(nb+(vec3(0.,nx.x,nx.y)*w.x+vec3(ny.x,0.,ny.y)*w.y+vec3(nzz.x,nzz.y,0.)*w.z)*am);N=normalize(vec3(nb.x,nb.z,-nb.y));if(dot(N,uCam-vW)<0.)N=Ng;}
#endif
#ifdef PACK
 {float q=nz(vW*vec3(4.1,3.3,4.7)+PKO);alb=mix(alb,vec3(.42,.33,.23),clamp(vEd*1.6,0.,1.)*smoothstep(.50,.66,q)*.75);alb*=.80+.20*q;}
#endif
 vec4 D=vec4(0.,1.,0.,0.);vec3 L,Lt=vec3(0.);bool insB=inBld(b+bl(Ng)*.12);
#ifdef INST
 vec3 dm;L=cube(normalize(bl(N)),dm);float dl_=length(dm)+1e-6;D=vec4(vec3(dm.x,dm.z,-dm.y)/dl_,clamp(dl_/(dot(L,vec3(.4))+dl_+1e-5)*1.1,0.,.9));
 #ifdef PET
 vec3 d2;Lt=cube(normalize(bl(normalize(vW-uCam))),d2);
 #endif
#elif defined(VLIT)
 L=vLa*vLa*uLm.x+vLb*vLb*uLm.y*(uExtSet>.5?uFe:uFi);
#else
 vec3 la=texture(lmA,vU2).rgb,lb=texture(lmB,vU2).rgb;L=la*la*uLm.x+lb*lb*uLm.y*(uExtSet>.5?uFe:uFi);
#endif
 vec3 V=normalize(uCam-vW);vec3 Lsp=L*D.w*1.7;
#ifndef INST
 D=dom(b+bl(Ng)*.16,insB);D.w=clamp(D.w*1.05,0.,.93);{float g=(1.-D.w)+D.w*1.8*max(dot(Ng,D.xyz),0.);L*=clamp(((1.-D.w)+D.w*1.8*max(dot(N,D.xyz),0.))/max(g,.12),.30,2.1);Lsp=L*D.w*1.8/max(g,.35);}
#endif

 if(insB)L+=vec3(.0080,.0092,.0095)*mix(.45,1.,ao);
 vec3 F0=mix(vec3(.04),alb,metal);vec3 dif=alb*(1.-metal*.22)*L*mix(1.,ao,.6);
 float nv=clamp(dot(N,V),.001,1.);vec3 F=F0+(max(vec3(1.-rough),F0)-F0)*pow(1.-nv,5.);
 vec3 R=reflect(-V,N);float lod=rough*(1.7-.7*rough)*6.;vec3 rb=bl(R);vec3 spec;bool ins=insB;
 if(uEnv>.5){
  if(ins){bool cold=b.y>15.05&&b.x<3.15&&b.y<20.05;vec3 lo=cold?vec3(-13.,15.,.15):vec3(-13.,0.,.15),hi=cold?vec3(3.15,20.05,2.9):vec3(13.,15.,3.5),pc=cold?vec3(-4.5,17.9,1.7):vec3(1.2,7.4,1.9);
   vec3 bb=clamp(b,lo,hi);vec3 f=max((hi-bb)/(rb+1e-5),(lo-bb)/(rb+1e-5));float t=min(min(f.x,f.y),f.z);vec3 hv=bb+rb*t-pc;hv=vec3(hv.x,hv.z,-hv.y);spec=cold?textureLod(eC,hv,lod).rgb:textureLod(eB,hv,lod).rgb;}
  else spec=textureLod(eA,R,lod).rgb;
 }else spec=vec3(0.);
 float l=dot(L,vec3(.33));float occ=ins?clamp(l*2.6+.02,0.,1.):clamp(l*3.5+.10,0.,1.);spec*=occ;spec=mix(spec,L*(metal>.5?1.15:.8),smoothstep(.12,.55,rough)*.55);if(ins&&b.y>15.05&&!(b.x<3.15&&b.y<20.05))spec*=.3;
#ifdef PLANAR
 if(uRefl>.5&&abs(dot(vec4(vW,1.),uPlane))<.03){vec2 s=gl_FragCoord.xy/uRes;vec2 of=N.xz*vec2(.35,.55)*(1.-.6*rough);float dl=length(uCam-vW);float ml=clamp(log2(1.+rough*46.),0.,5.);vec3 r=vec3(0.);float w=0.;float jt=ign(gl_FragCoord.xy)-.5;for(int i=-2;i<=2;i++){float k=exp(-float(i*i)*.35);vec2 u=s+of*.35+vec2(jt*rough*.03,(float(i)+jt)*rough*.05);r+=k*min(textureLod(uRef,clamp(u,.002,.998),ml).rgb,vec3(14.));w+=k;}spec=r/w;
  #ifdef FLOOR
  F=F0*2.6+(1.-rough)*pow(1.-nv,3.5)*.95;
  #endif
 }
#endif
 vec3 c=dif+spec*F;
 {vec3 H=normalize(D.xyz+V);float nl=max(dot(N,D.xyz),0.),nh=clamp(dot(N,H),0.,1.),rg=rough,a=0.;
  #ifdef FLOOR
  rg=max(rough,.55);
  #endif
  a=max(rg*rg,.012);vec3 Fh=F0+(1.-F0)*pow(1.-clamp(dot(V,H),0.,1.),5.);
  #ifdef FOIL
  Fh=mix(vec3(.16),alb*1.4+.05,.45);
  #endif
  c+=Fh*min(ggx(nh,a),34.)*nl*.5/max(mix(2.*nl*nv,nl+nv,a),.08)*Lsp*3.1416*.5;}
#ifdef FOIL
 c+=spec*mix(vec3(.10),alb*.6,.6)*(.4+pow(1.-nv,2.));
#endif
#ifdef PET
 c=mix(c*.55,c,.35)+alb*Lt*1.15*(1.-F.x)+Lt*pow(1.-nv,3.)*.25;
#endif
#ifdef GELO
 c+=L*.18*(1.-nv);
#endif
 c+=vC*vE;
 if(uFlash.x>0.){vec3 fl=flashAt(vW+N*.0);if(dot(fl,fl)>1e-8){vec3 l2=normalize(uFlashP-vW);float nl=max(dot(N,l2),0.);float sh=flashSh(vW+Ng*(.012+.011*length(uFlashP-vW)));vec3 H=normalize(l2+V);float a=max(rough*rough,.02);float nh=max(dot(N,H),0.);float d=nh*nh*(a*a-1.)+1.;float D=a*a/(3.1416*d*d);c+=fl*sh*nl*(alb*(1.-metal)+F0*min(D,24.)*.25);}}
#ifdef ALPHA
 float fr=.10+.5*pow(1.-nv,3.);o=vec4(c*.9+spec*.1,mix(.32,.6,fr));
#else
 o=vec4(c,1.);
#endif
#endif
 if(!all(greaterThanEqual(o.rgb,vec3(0.))))o.rgb=vec3(0.);
 if(uSimple>.5){float d=length(vW-uCam);float k=exp(-d*(inBld(b)?.012:.034));o.rgb=mix(vec3(.010,.0135,.018),o.rgb,k);}
}`;
export const GLASSVS=`in float aK;out vec3 vW,vN;out vec2 vU;out float vK;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=mat3(modelMatrix)*normal;vU=uv;vK=aK;gl_Position=projectionMatrix*viewMatrix*w;}`;
export const GLASSFS=COMMON+`in vec3 vW,vN;in vec2 vU;in float vK;out vec4 o;uniform samplerCube eA,eB,eC;uniform sampler2D uRef;uniform float uMir;uniform vec2 uRes;uniform float uSimple;uniform vec4 uClip;
void main(){if(dot(vec4(vW,1.),uClip)<0.)discard;vec3 V=normalize(uCam-vW),N=normalize(vN);if(dot(N,V)<0.)N=-N;float nv=max(dot(N,V),0.);vec3 b=bl(vW);
 if(vK>1.5){float n=texture(uNoise,b*vec3(1.,.5,.9)).r*.6+texture(uNoise,b*2.7).r*.4;float d=smoothstep(.60,.95,n)*.8;vec3 c=vec3(.01);if(uMir>.5){vec2 s=gl_FragCoord.xy/uRes;c=textureLod(uRef,vec2(s.x,s.y)+(n-.5)*.004,d*3.).rgb*vec3(.80,.88,.82);}else c=textureLod(eB,reflect(-V,N),3.).rgb*.05;vec2 e=min(vU,1.-vU);c*=mix(.25,1.,smoothstep(0.,.05,min(e.x*1.6,e.y)));c=mix(c,vec3(.03,.032,.028),d*.55);o=vec4(c,1.);return;}
 vec3 R=reflect(-V,N);bool camIn=inBld(bl(uCam));vec3 r=camIn?textureLod(eB,vec3(R.x,R.y,R.z),.5).rgb*.8:textureLod(eA,R,.5).rgb;float F=.05+.95*pow(1.-nv,5.);
 float n=texture(uNoise,b*vec3(.33,.33,.21)).r*.65+texture(uNoise,b*vec3(1.7,1.7,.6)).r*.35;float dirt=smoothstep(.42,.85,n);vec3 al=airLight(b+bl(N)*.35,camIn);
 float a=F*.9;vec3 c=r*F;
 if(vK>.5){float fog=smoothstep(.30,.0,vU.y)*.5+smoothstep(.55,.9,n)*.55+smoothstep(.12,.0,min(vU.x,1.-vU.x))*.18;fog=clamp(fog*.55,0.,.6);if(vK<.9){vec2 e_=min(vU,1.-vU);fog=smoothstep(.10,.0,min(e_.x*2.4,e_.y))*.38+smoothstep(.62,.9,n)*.16;}c+=vec3(.42,.52,.58)*(al*1.2+.05)*fog;a=max(a,fog*.75);}
 else{float k=dirt*.08+.015;c+=al*vec3(.8,.8,.7)*k*1.5;a=max(a,k);}
 if(uFlash.x>0.){vec3 l=normalize(uFlashP-vW);float s=pow(max(dot(reflect(-l,N),V),0.),900.);c+=flashAt(vW)*(s*3.+dirt*.04);}
 o=vec4(c,a);if(uSimple>.5)o.rgb*=.8;}`;
export const DECFS=COMMON+`in vec3 vW,vN,vC;in vec2 vU;out vec4 o;uniform sampler2D map;uniform vec4 uClip;void main(){if(dot(vec4(vW,1.),uClip)<0.)discard;vec4 t=texture(map,vU);vec3 c=t.rgb*vC;float l=dot(c,vec3(.33));vec3 f=l>.28?c*3.6:c*1.9;o=vec4(mix(vec3(1.),f,t.a),1.);}`;
export const TREEVS=`in vec3 iP;in vec4 iS;out vec3 vW;out vec2 vU;out float vR;uniform vec3 uCamB;void main(){vec3 d=uCamB-iP;d.y=0.;d=normalize(d);vec3 r=vec3(d.z,0.,-d.x)*(iS.w>.5?1.:-1.);vec3 w=iP+r*position.x*iS.y+vec3(0.,1.,0.)*position.y*iS.x;vW=w;vU=vec2((uv.x+floor(iS.z+.01))/3.,uv.y);vR=fract(iS.z*7.13+iS.x*3.7);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`;
export const TREEFS=COMMON+`in vec3 vW;in vec2 vU;in float vR;out vec4 o;uniform sampler2D map;uniform float uSimple;uniform vec4 uClip;void main(){if(dot(vec4(vW,1.),uClip)<0.)discard;vec4 t=texture(map,vU);if(t.a<.42)discard;vec3 b=bl(vW);b.z=min(b.z,8.5);vec3 a=airLight(b,false);vec3 c=pow(t.rgb,vec3(1.))*(a*1.7+vec3(.004,.006,.009))*mix(.6,1.1,vR);if(uFlash.x>0.)c+=t.rgb*flashAt(vW)*.6;o=vec4(c,1.);if(uSimple>.5)o.rgb=mix(vec3(.010,.0135,.018),o.rgb,exp(-length(vW-uCam)*.034));}`;
export const SKYFS=COMMON+`in vec3 vW;out vec4 o;void main(){vec3 d=normalize(vW-uCam);float h=max(d.y,0.);vec2 p=d.xz/(h+.18)*.055+uT*.0006;float n=texture(uNoise,vec3(p,.2)).r*.6+texture(uNoise,vec3(p*2.9,.6)).r*.28+texture(uNoise,vec3(p*7.,.9)).r*.12;vec3 m=normalize(vec3(-.45,.42,-.8));float g=pow(max(dot(d,m),0.),10.);float cl=smoothstep(.36,.68,n);vec3 c=mix(vec3(.0055,.0085,.0145),vec3(.0145,.019,.027),cl*(1.-h*.4));c+=vec3(.055,.068,.085)*g*(1.-cl*.75);c+=vec3(.030,.016,.008)*exp(-h*7.)*.5;o=vec4(c,1.);}`;
export const FSVS=`out vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}`;
export const FOGFS=COMMON+`in vec2 vU;out vec4 o;uniform highp sampler2D tD;uniform mat4 uIV;uniform float uFr,uDens;uniform vec2 uFres;
float dens(vec3 b,bool ins){if(ins){float c=b.y>15.05&&b.x<3.15&&b.y<20.05?1.:0.;return .0135+c*(.030+.16*smoothstep(1.1,.15,b.z))*(.6+.8*texture(uNoise,b*.22+vec3(uT*.01,0.,-uT*.012)).r);}
 vec3 w=vec3(uT*.010,uT*.0035,0.);float n=texture(uNoise,b*vec3(.028,.028,.06)+w).r*.62+texture(uNoise,b*vec3(.085,.085,.14)-w*1.7).r*.38;float hg=exp(-max(b.z,0.)*.13);float low=smoothstep(1.5,.0,b.z)*.7;float road=smoothstep(-15.,-34.,b.y)*.35+smoothstep(18.,40.,abs(b.x))*.5+smoothstep(20.,34.,b.y)*.4;return (.0165*hg+.021*low*hg)*(.18+2.1*smoothstep(.30,.74,n))*(1.+road*1.6);}
void main(){float z=texture(tD,vU).r;vec4 q=uIV*vec4(vU*2.-1.,z*2.-1.,1.);vec3 P=q.xyz/q.w;vec3 d=P-uCam;float D=length(d);d/=D;bool sky=z>.99999;float M=min(sky?1e3:D,62.);const int S=30;float j=fract(ign(gl_FragCoord.xy)+uFr*.61803);float T=1.;vec3 I=vec3(0.);float pt=0.;
 for(int i=0;i<S;i++){float a=(float(i)+1.)/float(S);float t1=M*pow(a,1.55);float t=mix(pt,t1,j);float dt=t1-pt;pt=t1;vec3 p=uCam+d*t;vec3 b=bl(p);bool ins=inBld(b);float s=dens(b,ins)*uDens;vec3 L=min(airLight(b,ins),vec3(ins?.9:3.2));if(!ins)L+=vec3(.0016,.0022,.0032);if(uFlash.x>0.){vec3 f=flashAt(p);if(dot(f,f)>1e-7)L+=f*.055*flashSh(p);}float e=exp(-s*dt);I+=T*L*(1.-e)*(ins?.82:1.55);T*=e;if(T<.01)break;}
 if(sky||D>62.){float e=exp(-(sky?90.:D-62.)*.034*uDens*(sky?exp(-max(d.y,0.)*9.):1.));I+=T*(1.-e)*vec3(.0098,.0118,.0150);T*=e;}
 o=vec4(I,T);}`;
export const BLURFS=`precision highp float;in vec2 vU;out vec4 o;uniform sampler2D tF;uniform highp sampler2D tD;uniform vec2 uD;uniform vec2 uNF;float lz(float z){return uNF.x*uNF.y/(uNF.y-z*(uNF.y-uNF.x));}void main(){float c=lz(texture(tD,vU).r);vec4 s=vec4(0.);float w=0.;for(int i=-3;i<=3;i++){vec2 u=vU+uD*float(i);float k=exp(-float(i*i)*.16)*exp(-abs(lz(texture(tD,u).r)-c)/(c*.06+.05));s+=texture(tF,u)*k;w+=k;}o=s/w;}`;
export const COMPFS=`precision highp float;in vec2 vU;out vec4 o;uniform sampler2D tC,tF,tO;uniform highp sampler2D tD;uniform vec2 uNF,uFres;float lz(float z){return uNF.x*uNF.y/(uNF.y-z*(uNF.y-uNF.x));}void main(){vec3 c=texture(tC,vU).rgb;c=all(greaterThanEqual(c,vec3(0.)))?min(c,vec3(60.)):vec3(0.);float d=lz(texture(tD,vU).r);vec2 p=vU*uFres-.5;vec2 f=fract(p);vec2 b=(floor(p)+.5)/uFres;vec4 s=vec4(0.);float w=0.,ao=0.;for(int i=0;i<4;i++){vec2 q=vec2(i&1,i>>1);vec2 u=b+q/uFres;float k=(q.x>.5?f.x:1.-f.x)*(q.y>.5?f.y:1.-f.y)+.02;float dz=abs(lz(texture(tD,u).r)-d)/(d*.08+.05);k*=1./(1.+dz*dz*dz)+1e-4;s+=texture(tF,u)*k;ao+=texture(tO,u).r*k;w+=k;}s/=w;ao/=w;float l=dot(c,vec3(.3,.6,.1));ao=mix(ao,1.,smoothstep(.9,2.6,l));c*=mix(vec3(ao),vec3(1.)-(1.-ao)*(1.-clamp(c*.8,0.,.35)),.6);o=vec4(c*s.a+s.rgb,1.);}`;
export const AOFS=`precision highp float;in vec2 vU;out vec4 o;uniform highp sampler2D tD;uniform mat4 uIP,uP;uniform float uFr;uniform vec2 uFres;vec3 vp(vec2 u){float z=texture(tD,u).r;vec4 q=uIP*vec4(vec3(u,z)*2.-1.,1.);return q.xyz/q.w;}float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}void main(){float z0=texture(tD,vU).r;if(z0>.99999){o=vec4(1.);return;}vec3 p=vp(vU);vec2 e=1./uFres;vec3 a=vp(vU+vec2(e.x,0.))-p,b=p-vp(vU-vec2(e.x,0.)),c=vp(vU+vec2(0.,e.y))-p,d=p-vp(vU-vec2(0.,e.y));vec3 dx=abs(a.z)<abs(b.z)?a:b,dy=abs(c.z)<abs(d.z)?c:d;vec3 n=normalize(cross(dx,dy));float r1=fract(ign(gl_FragCoord.xy)+uFr*.61803);float occ=0.;const int S=16;for(int i=0;i<S;i++){float t=(float(i)+r1)/float(S);float ph=float(i)*2.39996+r1*6.2832;float cz=sqrt(1.-t*.96);float sz=sqrt(1.-cz*cz);vec3 h=vec3(cos(ph)*sz,sin(ph)*sz,cz);vec3 up=abs(n.z)<.9?vec3(0.,0.,1.):vec3(1.,0.,0.);vec3 tx=normalize(cross(up,n)),ty=cross(n,tx);float R=mix(.035,.42,fract(t*7.13+r1));vec3 q=p+n*(.004-p.z*.0016)+(tx*h.x+ty*h.y+n*h.z)*R;vec4 s=uP*vec4(q,1.);vec2 u=s.xy/s.w*.5+.5;if(any(lessThan(u,vec2(0.)))||any(greaterThan(u,vec2(1.))))continue;float zs=vp(u).z;float df=zs-q.z;occ+=step(.0,df)*smoothstep(R*2.6,R*.6,df);}float v=1.-occ/float(S);v=pow(clamp(v*1.10,0.,1.),1.55);v=mix(v,1.,smoothstep(18.,40.,-p.z));o=vec4(v,v,v,1.);}`;
export const TAAFS=`precision highp float;in vec2 vU;out vec4 o;uniform sampler2D tC,tH;uniform highp sampler2D tD;uniform mat4 uIVj,uCu,uPu;uniform vec2 uPx;uniform float uK;vec3 tm(vec3 c){return c/(1.+max(c.r,max(c.g,c.b)));}vec3 it(vec3 c){return c/max(1e-4,1.-max(c.r,max(c.g,c.b)));}void main(){vec3 c=tm(texture(tC,vU).rgb),mn=c,mx=c,av=c;float zc=1.;vec2 zu=vU;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){vec2 u=vU+vec2(x,y)*uPx;float z=texture(tD,u).r;if(z<zc){zc=z;zu=u;}if(x==0&&y==0)continue;vec3 q=tm(texture(tC,u).rgb);mn=min(mn,q);mx=max(mx,q);av+=q;}av/=9.;vec4 w=uIVj*vec4(vec3(vU,zc)*2.-1.,1.);w/=w.w;vec4 a=uCu*w,b=uPu*w;vec2 v=(a.xy/a.w-b.xy/b.w)*.5;vec2 h=vU-v;float k=uK;if(any(lessThan(h,vec2(0.)))||any(greaterThan(h,vec2(1.))))k=1.;vec3 H=tm(texture(tH,h).rgb);vec3 e=(mx-mn)*.12;H=clamp(H,mix(mn,av,.0)-e,mix(mx,av,.0)+e);float mv=length(v/uPx);k=max(k,min(.22,mv*.012));vec3 z_=it(mix(H,c,k));o=vec4(all(greaterThanEqual(z_,vec3(0.)))?z_:vec3(0.),1.);}`;
export const DOWNFS=`precision highp float;in vec2 vU;out vec4 o;uniform sampler2D tC;uniform vec2 uP;uniform float uFirst;vec3 g(vec2 a){return texture(tC,vU+a*uP).rgb;}void main(){vec3 a=g(vec2(-2,2)),b=g(vec2(0,2)),c=g(vec2(2,2)),d=g(vec2(-2,0)),e=g(vec2(0)),f=g(vec2(2,0)),h=g(vec2(-2,-2)),i=g(vec2(0,-2)),j=g(vec2(2,-2)),k=g(vec2(-1,1)),l=g(vec2(1,1)),m=g(vec2(-1,-1)),n=g(vec2(1,-1));vec3 r=e*.125+(a+c+h+j)*.03125+(b+d+f+i)*.0625+(k+l+m+n)*.125;if(uFirst>.5){r=min(r,vec3(22.));float q=max(max(r.r,r.g),r.b);r*=smoothstep(.0,1.3,q);}o=vec4(r,1.);}`;
export const UPFS=`precision highp float;in vec2 vU;out vec4 o;uniform sampler2D tC;uniform vec2 uP;uniform float uK;void main(){vec3 s=vec3(0.);for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){float w=(x==0?2.:1.)*(y==0?2.:1.);s+=texture(tC,vU+vec2(x,y)*uP).rgb*w;}o=vec4(s/16.*uK,1.);}`;
export const FINFS=`precision highp float;in vec2 vU;out vec4 o;uniform sampler2D tC,tB;uniform float uT,uExp,uCold,uFade;uniform vec2 uRes;
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 agx(vec3 v){const mat3 A=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);v=A*v;v=clamp(log2(max(v,1e-10)),-12.47393,4.026069);v=(v+12.47393)/(4.026069+12.47393);vec3 x2=v*v,x4=x2*x2;return 15.5*x4*x2-40.14*x4*v+31.96*x4-6.868*x2*v+.4298*x2+.1191*v-.00232;}
vec3 agxO(vec3 v){const mat3 A=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);return A*v;}
void main(){vec2 c=vU-.5;float r2=dot(c,c);vec2 ca=c*r2*.010;vec3 s=vec3(texture(tC,vU-ca).r,texture(tC,vU).g,texture(tC,vU+ca).b);vec3 b=texture(tB,vU).rgb;s=s+b*.052*vec3(1.12,1.,.92);s*=uExp;s*=1.-smoothstep(.16,.62,r2)*.62;
 vec3 v=agx(s);float l=dot(v,vec3(.2126,.7152,.0722));v=pow(max(v,0.),vec3(1.34));l=dot(v,vec3(.2126,.7152,.0722));v=l+(v-l)*1.32;v=agxO(v);v=max(v,0.);
 vec3 sh=vec3(.95,1.01,1.06);vec3 hi=vec3(1.05,1.005,.93);float t=smoothstep(0.,.65,l);v*=mix(sh,hi,t);v+=vec3(-.003,.001,.004)*(1.-t);
 o=vec4(v*uFade,dot(v,vec3(.299,.587,.114)));}`;
export const FXFS=`precision highp float;in vec2 vU;out vec4 o;uniform sampler2D tC;uniform vec2 uRes;uniform float uT;float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}void main(){vec2 p=1./uRes;vec3 m=texture(tC,vU).rgb;const vec3 L=vec3(.299,.587,.114);float a=dot(texture(tC,vU+vec2(-1,-1)*p).rgb,L),b=dot(texture(tC,vU+vec2(1,-1)*p).rgb,L),c=dot(texture(tC,vU+vec2(-1,1)*p).rgb,L),d=dot(texture(tC,vU+vec2(1,1)*p).rgb,L),e=dot(m,L);float mn=min(e,min(min(a,b),min(c,d))),mx=max(e,max(max(a,b),max(c,d)));vec3 r=m;if(mx-mn>max(.035,mx*.12)){vec2 g=vec2(-((a+b)-(c+d)),(a+c)-(b+d));float k=max((a+b+c+d)*.03,.0078);g=clamp(g/(min(abs(g.x),abs(g.y))+k),-8.,8.)*p;vec3 u=.5*(texture(tC,vU-g/6.).rgb+texture(tC,vU+g/6.).rgb),v=u*.5+.25*(texture(tC,vU-g*.5).rgb+texture(tC,vU+g*.5).rgb);float lv=dot(v,L);r=lv<mn||lv>mx?u:v;}float n=hash(gl_FragCoord.xy+fract(uT*7.31)*517.)+hash(gl_FragCoord.xy*1.37+fract(uT*3.7)*311.)-1.;r+=n*.022*(1.-.55*smoothstep(0.,.65,dot(r,L)));o=vec4(r,1.);}`;
