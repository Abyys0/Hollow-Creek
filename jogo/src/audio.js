// som do jogo: gravacoes e sinteses feitas fora do navegador (ogg/opus no pacote), mixadas aqui com
// posicao 3D (HRTF), reverberacao de cada comodo, abafamento por paredes e portas, e um master de cinema
export function makeAudio(bank={},ctx){
 const C=ctx||new (window.AudioContext||window.webkitAudioContext)({latencyHint:'interactive'}),now=()=>C.currentTime,R=Math.random,dB=v=>Math.pow(10,v/20),cl=(x,a,b)=>Math.max(a,Math.min(b,x));
 const pick=a=>a[Math.floor(R()*a.length)];
 // ---------------------------------------------------------------- master: grave limpo, cola leve, limitador
 const master=C.createGain();master.gain.value=0;const hpf=C.createBiquadFilter();hpf.type='highpass';hpf.frequency.value=24;hpf.Q.value=.6;
 const cola=C.createDynamicsCompressor();cola.threshold.value=-20;cola.knee.value=8;cola.ratio.value=2.2;cola.attack.value=.025;cola.release.value=.3;
 const lim=C.createDynamicsCompressor();lim.threshold.value=-4;lim.knee.value=0;lim.ratio.value=20;lim.attack.value=.002;lim.release.value=.12;
 const mk=C.createGain();mk.gain.value=dB(3);const sc=C.createWaveShaper();{const n=2049,c=new Float32Array(n);for(let i=0;i<n;i++){const x=i/1024-1,a=Math.abs(x);c[i]=Math.sign(x)*(a<.8?a:.8+.2*Math.tanh((a-.8)/.2))}sc.curve=c;sc.oversample='2x'}
 master.connect(hpf).connect(cola).connect(mk).connect(lim).connect(sc).connect(C.destination);
 // ---------------------------------------------------------------- comodos: som seco + reverb de cada um, abafados conforme onde o jogador esta
 const ZN=['loja','banheiro','corredor','camara','estoque','escritorio','fora'],Z={};
 for(const z of ZN){const dry=C.createGain(),rev=C.createGain(),cv=C.createConvolver(),ret=C.createGain(),occ=C.createBiquadFilter(),og=C.createGain();occ.type='lowpass';occ.frequency.value=20000;occ.Q.value=.5;og.gain.value=1;ret.gain.value=z==='fora'?.9:1;dry.connect(occ);rev.connect(cv).connect(ret).connect(occ);occ.connect(og).connect(master);Z[z]={dry,rev,cv,occ,og,T:1,lig:true}}
 // fonte direta do jogador (passos, maos): sem abafamento
 const perto=C.createGain();perto.connect(master);
 const zonaDe=(x,y)=>{if(Math.abs(x)<13.05&&y>0&&y<15.05)return'loja';if(y>=15.05&&y<23.3&&Math.abs(x)<13.1){if(x>5.3&&y<19.1)return'banheiro';if(x>=3.15&&x<=5.3)return'corredor';if(x<3.15)return y<20.05?'camara':'estoque';return'escritorio'}return'fora'};
 // ligacoes entre comodos: [a,b,porta|null,vazamento com tudo fechado]
 const LIG=[['loja','fora','E',.16],['loja','corredor','func',.05],['loja','banheiro','men',.05],['corredor','camara','camara',.02],['corredor','estoque','estoque',.05],['corredor','escritorio','escr',.06],['camara','estoque','quadro',.04],['corredor','fora','saida',.03],['banheiro','corredor',null,.02],['escritorio','fora',null,.03],['estoque','fora',null,.03]];
 let portas=[],ouv={x:0,y:-20,z:1.6},zona='fora';const ab=n=>{for(const d of portas)if(d.n===n)return d.o||0;return 0};
 function transm(){const T={};for(const z of ZN)T[z]=0;T[zona]=1;for(let it=0;it<4;it++)for(const[a,b,p,v]of LIG){const o=p?ab(p):0,t=Math.max(v,o*(p==='E'?.95:.9));if(T[a]*t>T[b])T[b]=T[a]*t;if(T[b]*t>T[a])T[a]=T[b]*t}return T}
 function atualizaZonas(){const T=transm(),t=now();for(const z of ZN){const k=T[z];Z[z].T=k;Z[z].og.gain.setTargetAtTime(Math.max(.0005,k<.999?Math.pow(k,.85)*.9:1),t,.12);Z[z].occ.frequency.setTargetAtTime(k>.999?20000:280*Math.pow(55,Math.pow(k,.6)),t,.12);const q=Z[z],on=k>.004;if(on!==q.lig){q.lig=on;if(on)q.rev.connect(q.cv);else q.rev.disconnect()}}}
 // ---------------------------------------------------------------- amostras
 const BUF={};let pronto=false;const fila=[];
 (async()=>{await Promise.all(Object.keys(bank).map(async k=>{try{const b=bank[k],a=b.buffer?b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength):b;BUF[k]=await C.decodeAudioData(a)}catch(e){console.warn('som',k,e)}}));pronto=true;try{inicia()}catch(e){console.error('inicia',e.stack)}for(const f of fila.splice(0))f()})();
 const lista=p=>Object.keys(BUF).filter(k=>k.startsWith(p)).sort();const VAR={};const varia=p=>(VAR[p]||(VAR[p]=lista(p)));
 let ultimo={};function umDe(p){const L=varia(p);if(!L.length)return null;let k=pick(L);if(L.length>1&&k===ultimo[p])k=L[(L.indexOf(k)+1)%L.length];ultimo[p]=k;return BUF[k]}
 function panner(p,ref=1.5,roll=1.2,max=400,hrtf=true){const n=C.createPanner();n.panningModel=hrtf?'HRTF':'equalpower';n.distanceModel='inverse';n.refDistance=ref;n.rolloffFactor=roll;n.maxDistance=max;n.coneInnerAngle=360;pos(n,p);return n}
 function pos(n,p,t){if(n.positionX){if(t){n.positionX.setTargetAtTime(p[0],t,.05);n.positionY.setTargetAtTime(p[1],t,.05);n.positionZ.setTargetAtTime(p[2],t,.05)}else{n.positionX.value=p[0];n.positionY.value=p[1];n.positionZ.value=p[2]}}else n.setPosition(p[0],p[1],p[2])}
 const zp=p=>zonaDe(p[0],-p[2]);
 // toca uma amostra: p = posicao three (x, altura, -y) ou null (no ouvido)
 function toca(buf,{p=null,g=0,ref=1.6,roll=1.15,rev=.3,zona:zz=null,taxa=1,atraso=0,ar=true}={}){
  if(!buf)return null;const s=C.createBufferSource();s.buffer=buf;s.playbackRate.value=taxa;const v=C.createGain();v.gain.value=dB(g);let o=v;
  if(p){const d=Math.hypot(p[0]-ouv.x,p[1]-ouv.y,p[2]-ouv.z);if(ar&&d>8){const f=C.createBiquadFilter();f.type='lowpass';f.frequency.value=cl(22000*Math.exp(-d/55),900,20000);f.Q.value=.5;v.connect(f);o=f}const pn=panner(p,ref,roll);o.connect(pn);const z=Z[zz||zp(p)];pn.connect(z.dry);const sg=C.createGain();sg.gain.value=rev*(1+cl(d/12,0,1.5));pn.connect(sg).connect(z.rev)}
  else{const z=Z[zz||zona];v.connect(perto);const sg=C.createGain();sg.gain.value=rev;v.connect(sg).connect(z.rev)}
  s.connect(v);s.start(now()+atraso);return s}
 const toc=(p,n,o)=>pronto?toca(umDe(n),o):fila.length<20&&fila.push(()=>toca(umDe(n),o));
 // laco continuo posicional
 function laco(nome,p,{g=0,ref=1.5,roll=1.3,rev=.25,zona:zz=null,taxa=1,mul=null,hrtf=false}={}){const b=BUF[nome];if(!b)return null;const s=C.createBufferSource();s.buffer=b;s.loop=true;s.playbackRate.value=taxa;let v=C.createGain();v.gain.value=dB(g);s.connect(v);if(mul){const f=C.createGain();f.gain.value=1/.07;v.connect(mul).connect(f);v=f}let pn=null;const z=Z[zz||(p?zp(p):'fora')];if(p){pn=panner(p,ref,roll,400,hrtf);v.connect(pn);pn.connect(z.dry);const sg=C.createGain();sg.gain.value=rev;pn.connect(sg).connect(z.rev)}else{v.connect(z.dry);const sg=C.createGain();sg.gain.value=rev;v.connect(sg).connect(z.rev)}s.start(now(),R()*b.duration);return{s,v,pn}}
 const S={C,master};S.fl=C.createGain();S.fl.gain.value=.07;S.canF=C.createGain();S.canF.gain.value=.10;S.can=C.createGain();
 // ---------------------------------------------------------------- ambiente e maquinas (comeca quando as amostras chegam)
 const car={};let radioS=null;
 function inicia(){
  const ir={loja:'ir_loja',banheiro:'ir_banheiro',corredor:'ir_corredor',camara:'ir_camara',estoque:'ir_estoque',escritorio:'ir_escritorio',fora:'ir_fora'};for(const z in ir)if(BUF[ir[z]])Z[z].cv.buffer=BUF[ir[z]];
  laco('amb_noite',null,{g:-6,zona:'fora',rev:0});laco('amb_loja',null,{g:-6,zona:'loja',rev:0});for(const z of['corredor','estoque','camara'])laco('amb_fundos',null,{g:z==='corredor'?-8:-12,zona:z,rev:0});laco('amb_loja',null,{g:-15,zona:'escritorio',rev:0});laco('amb_fundos',null,{g:-16,zona:'banheiro',rev:0});
  // luzes fluorescentes da loja e dos fundos
  laco('lp_fluor',[-6.1,3.85,-12.9],{g:-16,ref:.8,roll:1.6,rev:.15,mul:S.fl});for(const[x,y]of[[-8,4],[0,4],[8,4],[0,10.5],[8,10.5]])laco('lp_fluor',[x,3.85,-y],{g:-17,ref:.8,roll:1.6,rev:.15,taxa:.98+R()*.04});
  laco('lp_fluor',[4.2,2.9,-19],{g:-14,ref:.8,roll:1.5,rev:.2});laco('lp_fluor',[7.3,2.9,-17.1],{g:-15,ref:.8,roll:1.5,rev:.25,taxa:1.03});laco('lp_fluor',[-5,2.6,-21.7],{g:-16,ref:.8,roll:1.5});
  // geladeiras, camara fria, freezer
  for(const x of[-10.5,-5,.5])laco('lp_gela',[x,.4,-15.2],{g:-13,ref:1.2,roll:1.6,rev:.2,taxa:.93+R()*.14});laco('lp_gela',[-4.5,2.4,-18],{g:-8,ref:1.5,roll:1.4,rev:.3,taxa:.82,zona:'camara'});laco('lp_gelo',[-11.5,.6,-1.6],{g:-17,ref:1,roll:1.6});
  // la fora: marquise, letreiro neon, placa da estrada
  laco('lp_marq',[0,5.1,14.3],{g:-15,ref:2.5,roll:1.4,rev:.3});laco('lp_marq',[8,5.1,14.3],{g:-17,ref:2.5,roll:1.4,rev:.3,taxa:1.04,mul:S.canF});laco('lp_neon',[5.6,2.25,.25],{g:-15,ref:1,roll:1.5,rev:.2});laco('lp_neon',[-19.5,6.5,22.2],{g:-19,ref:2,roll:1.3,rev:.3,taxa:.96});
  // radio no balcao
  radioS=laco('radio',[10.35,1.3,-7.1],{g:-9,ref:1.1,roll:1.35,rev:.35,zona:'loja',hrtf:true});
  // carro: rotacoes em laco, cruzadas pela rotacao do momento
  const M=panner([0,1,0],2.5,1.15,400),E=panner([0,.3,0],2,1.2,400),Pn=panner([0,.2,0],2.5,1.2,400),bus=C.createGain(),f=C.createBiquadFilter();f.type='lowpass';f.frequency.value=1800;f.Q.value=.6;bus.connect(f);const gM=C.createGain(),gE=C.createGain();gM.gain.value=.55;gE.gain.value=.8;f.connect(gM).connect(M);f.connect(gE).connect(E);
  for(const n of[M,E,Pn]){n.connect(Z.fora.dry);const s=C.createGain();s.gain.value=.35;n.connect(s).connect(Z.fora.rev)}
  car.rpms=[650,1100,1700,2500,3400];car.src=car.rpms.map(r=>{const s=C.createBufferSource();s.buffer=BUF['car_m'+r];s.loop=true;const g=C.createGain();g.gain.value=0;s.connect(g).connect(bus);s.start(now(),R()*2);return{s,g,r}});
  const rd=C.createBufferSource();rd.buffer=BUF.car_rodas;rd.loop=true;const rg=C.createGain();rg.gain.value=0;rd.connect(rg).connect(Pn);rd.start();
  Object.assign(car,{M,E,Pn,bus,f,rd,rg,rpm:0,on:false});
  car.bomba=laco('car_bomba',[7.7,1.2,11.3],{g:-60,ref:1.4,roll:1.5,rev:.25});car.fluxo=laco('car_fluxo',[8.75,1,9.95],{g:-60,ref:1,roll:1.6,rev:.2})}
 // ---------------------------------------------------------------- passos do jogador
 let pe=0,ultP=0;const SUP={loja:'pe_piso',banheiro:'pe_azul',corredor:'pe_conc',camara:'pe_conc',estoque:'pe_conc',escritorio:'pe_tapete'};
 S.step=(k,run)=>{if(!pronto)return;const x=ouv.x,y=ouv.y;let s;if(zona!=='fora')s=SUP[zona];else s=(Math.abs(x)>24||y>28.5||y<-27)?'pe_mata':'pe_asf';if(k==='molhado'&&varia('pe_molhado').length)s='pe_molhado';const t=now();if(t-ultP<.12)return;ultP=t;pe++;
  const g=(run?-11:-15)+(R()-.5)*2.5,rv=zona==='banheiro'?.55:zona==='fora'?.18:.3;toca(umDe(s),{g,taxa:.95+R()*.1,rev:rv});
  if(s==='pe_piso'&&R()<(run?.12:.05))toca(umDe('pe_range'),{g:-22+R()*4,taxa:.9+R()*.25,rev:.4,atraso:.02});
  if(run||R()<.25)toca(umDe('pe_roupa'),{g:run?-22:-28,taxa:.9+R()*.2,rev:.05})};
 // ---------------------------------------------------------------- portas
 const PT={men:'mad',escr:'mad',func:'mad',estoque:'mad',camara:'cam',saida:'met',quadro:'met'};
 S.slide=(want=1)=>{const z=zona==='fora'?'fora':'loja';toc(0,want?'porta_auto_abre':'porta_auto_fecha',{p:[2,2.4,-.05],g:-9,ref:2,rev:.35,zona:z})};
 S.chime=()=>toc(0,'porta_sino',{p:[2,2.6,-.35],g:-10,ref:2.5,rev:.45,zona:'loja'});
 S.creak=(p,n)=>{const k=PT[n]||'mad';toc(0,'porta_'+k+'_abre',{p,g:-9,ref:1.8,rev:.4,zona:zona})};
 S.latch=(p,n)=>{const k=PT[n]||'mad';toc(0,'porta_'+k+'_fecha',{p,g:k==='mad'?-8:-6,ref:1.8,rev:.5,zona:zp(p)})};
 // ---------------------------------------------------------------- pingos, telefone, acontecimentos
 const PINGOS=[[-8.2,.3,-11.75],[5.7,.85,-17.4],[-1,.2,-24.2]];
 S.drip=()=>{const p=pick(PINGOS);toc(0,'ev_pingo',{p,g:-12+R()*5,ref:.7,roll:1.5,rev:.6,taxa:.85+R()*.35})};
 S.phone=()=>{for(let i=0;i<4;i++)setTimeout(()=>toc(0,'tel_toque',{p:[-.05,1.5,.35],g:-6,ref:2,roll:1.15,rev:.4,zona:'fora'}),i*6000)};
 function atras(dmin,dmax,area){for(let k=0;k<30;k++){const a=Math.atan2(-ouv.fx,ouv.fz)+(R()-.5)*2.4,d=dmin+R()*(dmax-dmin),x=ouv.x+Math.sin(a)*d,y=ouv.y+Math.cos(a)*d;if(area(x,y))return[x,y]}return null}
 const dentro=(x,y)=>Math.abs(x)<12.8&&y>.3&&y<23;
 S.event=ins=>{if(!pronto)return;const q=R();
  if(zona!=='fora'){const L=[['ev_teto',3.75,.16],['ev_duto',3.4,.16],['ev_lata',.3,.16],['ev_garrafa',.4,.1],['ev_caixa',.5,.1],['ev_range',2.8,.12],['ev_porta_longe',1.2,.1],['ev_zap',3.8,.1]];let a=R(),e=L[0];for(const l of L){a-=l[2];if(a<=0){e=l;break}}
   const xy=atras(4,11,dentro);if(!xy)return;const p=[xy[0],e[1],-xy[1]];if(e[0]==='ev_porta_longe'){toc(0,'ev_porta_longe',{p:[pick([3.5,-8]),1.2,-pick([22.5,21])],g:-6,ref:2,rev:.9});return}
   toc(0,e[0],{p,g:e[0]==='ev_teto'?-5:-7,ref:1.5,roll:1.1,rev:.7,taxa:.92+R()*.16})}
  else{if(q<.22){toc(0,'ev_trem',{p:[pick([-380,380]),20,-pick([150,260])],g:-14,ref:150,roll:1,rev:.6,ar:false})}
   else if(q<.42){const xy=atras(35,60,(x,y)=>Math.abs(x)>26||y>30);xy&&toc(0,'ev_coruja',{p:[xy[0],9,-xy[1]],g:-5,ref:12,roll:1,rev:.8,taxa:.95+R()*.1})}
   else if(q<.62){toc(0,'ev_caminhao',{p:[0,2,40],g:-8,ref:30,roll:1,rev:.4,ar:false,zona:'fora'})}
   else{const xy=atras(24,34,(x,y)=>Math.abs(x)>25||y>29);xy&&toc(0,'ev_galho',{p:[xy[0],.3,-xy[1]],g:-4,ref:6,roll:1.1,rev:.6})}}};
 // ---------------------------------------------------------------- carro do cliente
 S.cliente=e=>{if(!pronto||!car.src)return;const t=now();
  if(!e){for(const q of car.src)q.g.gain.setTargetAtTime(0,t,.35);car.rg.gain.setTargetAtTime(0,t,.3);car.bomba&&car.bomba.v.gain.setTargetAtTime(0,t,.2);car.fluxo&&car.fluxo.v.gain.setTargetAtTime(0,t,.2);car.rpm=0;return}
  pos(car.M,e.p,t);pos(car.Pn,e.p,t);pos(car.E,e.pt,t);
  const v=e.v,gear=v<4.2?1:v<8.6?2:3,al=!e.lig||e.part?0:Math.max(680,v*[0,430,235,152][gear]*(1+Math.max(0,e.a)*.10)+(e.a>.3?260:0));car.rpm+=(al-car.rpm)*(al>car.rpm?.09:.05);const rpm=Math.max(450,car.rpm),carga=cl(.35+e.a*.45,0,1);
  const rs=car.rpms;let i=0;while(i<rs.length-2&&rpm>rs[i+1])i++;const w=cl((rpm-rs[i])/(rs[i+1]-rs[i]),0,1),liga=e.lig&&!e.part&&car.rpm>300?1:0;
  car.src.forEach((q,j)=>{const gg=j===i?Math.cos(w*Math.PI/2):j===i+1?Math.sin(w*Math.PI/2):0;q.g.gain.setTargetAtTime(gg*liga*dB(-13+carga*4),t,.06);q.s.playbackRate.setTargetAtTime(cl(rpm/q.r,.6,1.5),t,.05)});
  car.f.frequency.setTargetAtTime(900+carga*2200+rpm*.3,t,.08);
  const q=Math.min(1,v/12);car.rg.gain.setTargetAtTime(q*q*dB(-11)+Math.min(1,v/1.5)*dB(-26),t,.12);car.rd.playbackRate.setTargetAtTime(.7+.45*q,t,.1);
  car.bomba&&car.bomba.v.gain.setTargetAtTime(e.bomba?dB(-8):0,t,.15);car.fluxo&&car.fluxo.v.gain.setTargetAtTime(e.fluxo?dB(-9):0,t,.1)};
 S.buzina=p=>toc(0,'car_buzina',{p,g:-2,ref:6,roll:1.05,rev:.5,zona:'fora'});
 const FX={passo:['pe_asf',-10,1.4],trinco:['car_trinco',-6,1.5],range:['car_range',-8,1.5],bate:['car_bate',-8,2],desliga:['car_desliga',-4,2.5],chaveluz:['car_chave',-10,1.2],marcha:['car_marcha',-8,1.8],partida:['car_partida',-6,2.5],tampa:['car_tampa',-8,1.2],tampaf:['car_tampaf',-7,1.2],rosca:['car_rosca',-10,1],poe:['car_tampa',-9,1.1],tira:['car_tira',-11,1.3],pendura:['car_pendura',-10,1.4],encaixa:['car_encaixa',-7,1.2],tiraenc:['car_encaixa',-8,1.2],trava:['car_trava',-9,1.1],corta:['car_corta',-10,1.3],motor:['ui_bip',-14,1],motoroff:['car_trava',-12,1],passa:['ui_passa',-12,1],tecla:['ui_tecla',-12,1],bip:['ui_bip',-12,1],ok:['ui_ok',-12,1]};
 S.fx=(n,p)=>{const f=FX[n];if(!f||!p)return;toc(0,f[0],{p,g:f[1],ref:f[2],rev:zp(p)==='fora'?.3:.3,taxa:n==='passo'?.9+R()*.15:.97+R()*.06})};
 // ---------------------------------------------------------------- ouvinte, zonas, volume
 S.portas=d=>{portas=d||[]};
 let tz=0;S.zone=()=>{const t=now();if(t-tz<.05)return;tz=t;zona=zonaDe(ouv.x,ouv.y);atualizaZonas()};
 S.listen=(p,d)=>{ouv={x:p.x,y:-p.z,z:p.y,fx:d.x,fz:d.z};const l=C.listener,t=now();if(l.positionX){const sm=(a,v)=>a.setTargetAtTime(v,t,.035);sm(l.positionX,p.x);sm(l.positionY,p.y);sm(l.positionZ,p.z);sm(l.forwardX,d.x);sm(l.forwardY,d.y);sm(l.forwardZ,d.z);if(!S._up){l.upX.value=0;l.upY.value=1;l.upZ.value=0;S._up=1}}else{l.setPosition(p.x,p.y,p.z);l.setOrientation(d.x,d.y,d.z,0,1,0)}};
 S.radio=()=>{};
 S.vol=v=>master.gain.setTargetAtTime(v,now(),.35);
 S.click=()=>toc(0,'ui_clique',{g:-8,rev:0});
 S.som=(n,p,o={})=>toc(0,n,{p,g:o.g||0,ref:o.ref||1.2,roll:1.2,rev:o.rev??.28,taxa:o.taxa||1,atraso:o.atraso||0});
 S.pronto=()=>pronto;S.forca=f=>{const r0=Math.random;let i=0;Math.random=()=>i++===0?f:r0();};S.Z=Z;S.lim=sc;S.zona=()=>zona;
 return S}
