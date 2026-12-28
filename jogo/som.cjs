// grava o som do jogo rodando: passeio roteirizado -> /home/claude/som/teste.webm
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium-1243/chrome-linux64/chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox','--autoplay-policy=no-user-gesture-required']});
const p=await b.newPage({viewport:{width:480,height:300}});const log=[];p.on('console',m=>{if(m.type()!=='log')log.push(m.type()+': '+m.text().slice(0,300))});p.on('pageerror',e=>log.push('ERR '+e.message));
await p.goto('file:///mnt/user-data/outputs/Posto 24h/Posto 24h.html');await p.waitForFunction(()=>document.body.classList.contains('pronto'),null,{timeout:300000});
for(let i=0;i<60&&await p.evaluate(()=>document.body.classList.contains('opening'));i++){await p.evaluate(()=>document.querySelector('#ctk-opening')?.click());await p.waitForTimeout(800)}
await p.click('#ir',{timeout:120000});await p.waitForFunction(()=>__J.A&&__J.A.pronto(),null,{timeout:120000});console.log('som pronto');
await p.evaluate(()=>{const A=__J.A,C=A.C,d=C.createMediaStreamDestination();A.lim.connect(d);window.__rec=new MediaRecorder(d.stream,{mimeType:'audio/webm;codecs=opus',audioBitsPerSecond:192000});window.__ch=[];__rec.ondataavailable=e=>__ch.push(e.data);__rec.start(500)});
const M=JSON.parse(fs.readFileSync(process.argv[2]));const marks=[];const t0=Date.now();
for(const s of M){marks.push([s.n,(Date.now()-t0)/1000]);await p.evaluate(s=>{const J=__J;if(s.look)J.look(...s.look);if(s.ev)eval(s.ev)},s);
 if(s.w){await p.keyboard.down(s.k||'w');if(s.run)await p.keyboard.down('ShiftLeft');await p.waitForTimeout(s.w*1000);await p.keyboard.up(s.k||'w');if(s.run)await p.keyboard.up('ShiftLeft')}
 await p.waitForTimeout((s.t||4)*1000)}
const b64=await p.evaluate(()=>new Promise(r=>{__rec.onstop=async()=>{const bl=new Blob(__ch,{type:'audio/webm'});const a=new Uint8Array(await bl.arrayBuffer());let s='';for(let i=0;i<a.length;i+=32768)s+=String.fromCharCode(...a.subarray(i,i+32768));r(btoa(s))};__rec.stop()}));
fs.writeFileSync('/home/claude/som/teste.webm',Buffer.from(b64,'base64'));fs.writeFileSync('/home/claude/som/marcas.json',JSON.stringify(marks));console.log(log.join('\n')||'sem erros');await b.close()})();
