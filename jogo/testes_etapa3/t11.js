const J=__J;J.e1.comeca(false);J.P.x=7.78;J.P.y=4.2;J.P.yaw=Math.PI/2;
const cli=J.cli;let tp=0,nf=0;const s2=n=>{for(let i=0;i<n;i++){const a=performance.now();cli.passo(1/30,J.P,true,null);sim(1);tp+=performance.now()-a;nf++}};
const E=window.__E3,V=E.V;const espera=(f,max=3000)=>{let n=0;while(!f()&&n<max){s2(10);n+=10}return n};
const livre=()=>espera(()=>!J.e1.api.seq&&!J.e1.S.trava,300);
const aperta=(p,n=40)=>{livre();mira(p.x,p.y,p.z);s2(2);tecla('KeyE','e');s2(n)};
const L=[];J.e1.feito.ponto=1;s2(10);L.push('antes do ponto st='+(cli.st.t).toFixed(1)+' on='+cli.st.on);
J.e1.feito.ponto=1;
for(let venda=0;venda<1;venda++){
 const n0=espera(()=>V.on,12000);L.push('V'+venda+' chegou em '+(n0/30).toFixed(0)+'s st='+(cli.st.t-cli.TS).toFixed(1));
 const P0=()=>E.pontos();
 aperta(P0().pilha,70);for(const it of V.itens.slice())aperta(J.e1.api.E2.posDe(it.p),60);aperta(P0().console,30);aperta(P0().caixa,40);
 espera(()=>E.RAY.mao.r.w>0&&!V.pagou,600);s2(40);if(venda===0)foto('p_carteira',{cam:[5.5,3.3,1.7],ol:[6.25,4.2,1.25],fov:50});s2(50);if(venda===0)foto('p_notas',{cam:[5.5,3.3,1.7],ol:[6.45,4.2,1.2],fov:50});
 espera(()=>V.pagou,2500);aperta(P0().din,45);aperta(P0().caixa,60);aperta(P0().frente,80);
 let f=V.trocoC;const NS=[20,10,5,1],MS=[0,25,10,5,1];
 for(const v of NS){while(f>=v*100){aperta(P0().nota(NS.indexOf(v)),12);f-=v*100}}
 for(const v of [25,10,5,1]){while(f>=v){aperta(P0().moeda(MS.indexOf(v)),12);f-=v}}
 espera(()=>E.RAYmao.on,900);if(venda===0)foto('p_mao',{cam:[5.5,3.3,1.7],ol:[6.5,4.2,1.2],fov:50});aperta(P0().ray,30);s2(30);if(venda===0)foto('p_conf',{cam:[5.5,3.3,1.7],ol:[6.3,4.2,1.4],fov:50});
 if(E.REC.on)aperta(P0().recibo,30);aperta(P0().frente,25);aperta(P0().frente,25);aperta(P0().saco,40);
 s2(60);if(venda===0)foto('p_saco',{cam:[5.5,3.3,1.7],ol:[6.2,4.2,1.1],fov:55});
 espera(()=>!cli.LJ.on,4000);L.push('fim n='+V.n+' st='+(cli.st.t-cli.TS).toFixed(1));
 s2(120);if(venda===0)foto('p_volta',{cam:[9,-5,2.2],ol:[8,-9.5,1],fov:55});
 s2(400);L.push('apos st='+(cli.st.t-cli.TS).toFixed(1)+' on='+cli.st.on);
}
L.push('ms/quadro '+(tp/nf).toFixed(2));
console.log('R '+L.join(' | '));
