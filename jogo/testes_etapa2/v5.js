const J=__J,E=J.e1;E.comeca(false);const X=window.__E2;const F=.15;const P=J.P;
const inf=n=>__info.push(n+' mira='+X.mira().tipo+' postos='+X.REP.postos+' seq='+(!!J.e1.S.trava));
P.x=-6.0;P.y=8.6;P.yaw=-Math.PI/2;P.pit=-.1;sim(10);
const C=X.CAIXAS[0];X.caixaChao(-6.3,8.25,0.1,C.M);sim(1);X.abreCaixa(C);sim(70);
const vs=X.REP.vagas.filter(q=>q.rep==='k1'&&Math.abs(q.M0[7]-P.y)<.7);__info.push('k1 perto '+vs.length+' '+vs.map(v=>v.M0[11].toFixed(2)).join(','));
const q=vs.sort((a,b)=>Math.abs(a.M0[11]-1.0)-Math.abs(b.M0[11]-1.0))[0];const tq=X.tinfo[q.t];mira(q.M0[3]+tq.c[0]*q.M0[0]+tq.c[1]*q.M0[1],q.M0[7]+tq.c[0]*q.M0[4]+tq.c[1]*q.M0[5],q.M0[11]+tq.c[2]);sim(2);inf('f0');foto('f0_mira',{});
tecla('KeyE','e');for(let i=0;i<8;i++){sim(10);inf('f'+i)}foto('f1_meio',{});
for(let i=0;i<60;i++){P.yaw+=.004;sim(3)}inf('fim');foto('f2_varre',{});foto('f2_fora',{tp:[1.6,1.0,1.0,1.0]});
window.dispatchEvent(new KeyboardEvent('keyup',{code:'KeyE'}));sim(30);
// R num torto
const tor=X.PROD.find(p=>p.onde==='vaga'&&Math.abs(p.giro)>.2);if(tor){const pc=tor.m;const t2=X.tinfo[tor.t];mira(pc[3]+t2.c[0]*pc[0]+t2.c[1]*pc[1],pc[7]+t2.c[0]*pc[4]+t2.c[1]*pc[5],pc[11]+t2.c[2]);sim(2);inf('torto');foto('f3_torto',{});tecla('KeyR','r');sim(5);foto('f3_gira',{});sim(25);inf('girou '+tor.giro.toFixed(2));foto('f3_frente',{})}
// pega e larga no chao
const pq=X.PROD.find(p=>p.onde==='vaga');const t3=X.tinfo[pq.t];mira(pq.m[3]+t3.c[0]*pq.m[0]+t3.c[1]*pq.m[1],pq.m[7]+t3.c[0]*pq.m[4]+t3.c[1]*pq.m[5],pq.m[11]+t3.c[2]);sim(2);tecla('KeyE','e');sim(40);foto('f4_mao',{});
tecla('KeyG','g');sim(8);foto('f5_cai',{tp:[1.4,1.3,.9,.3]});sim(60);foto('f5_chao',{tp:[1.4,1.3,.9,.3]});inf('chao '+pq.onde+' '+pq.dorme);
