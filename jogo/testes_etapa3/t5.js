const J=__J;J.e1.comeca(false);J.e1.feito.ponto=1;J.P.x=7.78;J.P.y=4.2;J.P.yaw=Math.PI/2;
const cli=J.cli;const s2=n=>{for(let i=0;i<n;i++){cli.passo(1/30,J.P,true,null);sim(1)}};
const E=window.__E3,V=E.V;const espera=(f,max=3000)=>{let n=0;while(!f()&&n<max){s2(10);n+=10}return n};
const livre=()=>espera(()=>!J.e1.api.seq&&!J.e1.S.trava,300);
const aperta=(p,n=40,tag)=>{livre();mira(p.x,p.y,p.z);s2(2);const k=E.mira3.t?E.mira3.t.k:'nada';const tx=E.txtMira();tecla('KeyE','e');s2(n);if(tag)foto(tag,{});return k+':'+(tx?tx[1]:'-')};
const SAIDA=[];let primeira=true;
s2(20);
try{for(let venda=0;venda<10;venda++){
 cli.vai(cli.TS+46.5);s2(10);const L=[];
 espera(()=>V.on,5000);L.push('V'+venda+' '+V.itens.map(i=>i.nome).join('/')+' LJ='+cli.LJ.on+' st='+(cli.st.t-cli.TS).toFixed(1)+' ray='+E.RAY.x.toFixed(2)+','+E.RAY.y.toFixed(2)+' alvo='+(E.RAY.dbg&&E.RAY.dbg.alvo)+' v='+E.RAY.v.toFixed(2));if(!V.on){SAIDA.push(L.join(' | ')+' roteiro='+!!E.roteiro+' seg='+!!E.SEG.r+!!E.SEG.l+' dbgidx='+(E.RAY.dbg&&E.RAY.dbg.idx)+' Pt='+JSON.stringify(E.RAY.dbg&&E.RAY.dbg.Pt));break;}
 const P0=()=>E.pontos();
 L.push(aperta(P0().pilha,70));
 for(const it of V.itens.slice()){const c=J.e1.api.E2.posDe(it.p);L.push(aperta(c,60,primeira?'a_item':null))}
 L.push(aperta(P0().console,30,primeira?'a_console':null));L.push(aperta(P0().caixa,40));
 espera(()=>V.pagou,2500);L.push(aperta(P0().din,45,primeira?'a_din':null));L.push(aperta(P0().caixa,60));
 L.push(aperta(P0().frente,80,primeira?'a_gav':null));
 let f=V.trocoC;const NS=[20,10,5,1],MS=[0,25,10,5,1];let n=0;
 // as vezes erra o troco de proposito (a menos) para ver a reclamacao
 const erro=venda===3?-10:venda===6?+100:0;f+=erro;
 for(const v of NS){while(f>=v*100){aperta(P0().nota(NS.indexOf(v)),10);f-=v*100;n++}}
 for(const v of [25,10,5,1]){while(f>=v){aperta(P0().moeda(MS.indexOf(v)),10);f-=v;n++}}
 espera(()=>E.RAYmao.on,900);L.push(aperta(P0().ray,120,primeira?'a_troco':null));
 if(V.trocoDado<V.trocoC){s2(90);espera(()=>E.RAYmao.on,900);let g=V.trocoC-V.trocoDado;for(const v of [25,10,5,1]){while(g>=v){aperta(P0().moeda(MS.indexOf(v)),10);g-=v}}L.push('corrige '+aperta(P0().ray,120))}
 L.push('troco '+V.trocoC+'/'+V.trocoDado);
 if(E.REC.on)L.push(aperta(P0().recibo,30,primeira?'a_recibo':null));
 L.push(aperta(P0().frente,25));L.push(aperta(P0().frente,25));
 L.push(aperta(P0().saco,40,primeira?'a_saco':null));
 espera(()=>!cli.LJ.on,4000);L.push('fim LJ='+cli.LJ.on+' n='+V.n+' gav='+E.GAV.o.toFixed(2));
 SAIDA.push(L.join(' | '));primeira=false;
}
}catch(er){console.log('ERR '+er.stack.slice(0,900))}
console.log('R '+JSON.stringify({vendas:V.n,desc:V.descontoC,erros:V.erros,gav:E.GAVETA}));
for(const s of SAIDA)console.log('S '+s.slice(0,700));
