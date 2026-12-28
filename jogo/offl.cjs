// renderiza o som do jogo fora do tempo real (OfflineAudioContext) com o carro do cliente de verdade
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium-1243/chrome-linux64/chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox','--autoplay-policy=no-user-gesture-required']});
const p=await b.newPage({viewport:{width:320,height:200}});const log=[];p.on('pageerror',e=>log.push('ERR '+e.message));p.on('console',m=>{if(m.type()==='error'||m.type()==='warning'&&/som/.test(m.text()))log.push(m.text().slice(0,300))});
await p.goto('file:///mnt/user-data/outputs/Posto 24h/Posto 24h.html#teste');await p.waitForFunction(()=>document.body.classList.contains('pronto')&&window.__J,null,{timeout:300000});
const cfg=JSON.parse(fs.readFileSync(process.argv[2]));
const b64=await p.evaluate(async cfg=>{const J=__J,H=J.H,bk={};for(const k in H.blobs)if(k.startsWith('s:'))bk[k.slice(2)]=J.blob(k);
 const SR=48000,D=cfg.dur,oc=new OfflineAudioContext(2,SR*D,SR);const S=__mkAudio(bk,oc);let n=0;while(!S.pronto()&&n++<400)await new Promise(r=>setTimeout(r,50));S.vol(1);for(const d of (cfg.portas||[]))d.o=0;S.portas(cfg.portas||[]);
 const c=J.cli;if(cfg.carro!==undefined){c.st.t=cfg.carro;c.st.on=false}const jog={x:0,y:-4,z:0};const dt=1/30;
 const ouve=(x,y,z,lx,ly,lz)=>{const d={x:lx-x,y:lz-z,z:-(ly-y)},m=Math.hypot(d.x,d.y,d.z);S.listen({x,y:z,z:-y},{x:d.x/m,y:d.y/m,z:d.z/m});S.zone()};
 const roteiro=cfg.rot;let ri=0;const est={};
 for(let t=dt;t<D-.01;t+=dt)oc.suspend(+t.toFixed(4)).then(()=>{const tt=oc.currentTime;while(ri<roteiro.length&&roteiro[ri].t<=tt){const r=roteiro[ri++];if(r.ouve)Object.assign(est,{ouve:r.ouve});if(r.ev)eval(r.ev)}
   if(est.ouve)ouve(...est.ouve);if(cfg.portas){const P={x:est.ouve[0],y:est.ouve[1]};for(const d of cfg.portas){const want=Math.hypot(P.x-d.c[0],P.y-d.c[1])<(d.o>.02?d.r+.35:d.r)?1:0;if(want!==d.want&&d.want!==undefined){if(d.t==='slide'){S.slide(want);if(want&&P.y<0)S.chime()}else if(want)S.creak([d.c[0],1.2,-d.c[1]],d.n);else{const q=d;setTimeout(()=>{},0);d.fecha=tt+.7}}if(d.fecha&&tt>=d.fecha){S.latch([d.c[0],1.2,-d.c[1]],d.n);d.fecha=0}d.want=want;const sp=d.t==='slide'?1.1:1.35;d.o=Math.max(0,Math.min(1,d.o+Math.max(-dt*sp,Math.min(dt*sp,want-d.o))))}}if(cfg.carro!==undefined)c.passo(dt,jog,true,S);if(est.anda&&tt>(est.prox||0)){S.step('x',est.run);est.prox=tt+(est.run?.28:.42)}oc.resume()});
 const buf=await oc.startRendering();const L=buf.getChannelData(0),Rr=buf.getChannelData(1),N=L.length,ab=new ArrayBuffer(44+N*4),v=new DataView(ab);const w=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i))};
 w(0,'RIFF');v.setUint32(4,36+N*4,true);w(8,'WAVE');w(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,2,true);v.setUint32(24,SR,true);v.setUint32(28,SR*4,true);v.setUint16(32,4,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,N*4,true);
 for(let i=0;i<N;i++){v.setInt16(44+i*4,Math.max(-1,Math.min(1,L[i]))*32767,true);v.setInt16(46+i*4,Math.max(-1,Math.min(1,Rr[i]))*32767,true)}
 const a=new Uint8Array(ab);let s='';for(let i=0;i<a.length;i+=32768)s+=String.fromCharCode(...a.subarray(i,i+32768));return btoa(s)},cfg);
fs.writeFileSync(cfg.out,Buffer.from(b64,'base64'));console.log(log.join('\n')||'sem erros');await b.close()})();
