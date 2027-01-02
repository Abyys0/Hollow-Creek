const J=__J;J.e1.comeca(false);J.e1.feito.ponto=1;J.P.x=7.78;J.P.y=4.2;J.P.yaw=Math.PI/2;
const cli=J.cli;const s2=n=>{for(let i=0;i<n;i++){cli.passo(1/30,J.P,true,null);sim(1)}};
const E=window.__E3,V=E.V;const espera=(f,max=3000)=>{let n=0;while(!f()&&n<max){s2(10);n+=10}return n};
const livre=()=>espera(()=>!J.e1.api.seq&&!J.e1.S.trava,300);
const aperta=(p,n=40)=>{livre();mira(p.x,p.y,p.z);s2(2);tecla('KeyE','e');s2(n)};
s2(20);cli.vai(cli.TS+46.5);s2(10);espera(()=>V.on,5000);console.log('T0 on='+V.on+' LJ='+cli.LJ.on+' ray='+E.RAY.x.toFixed(2)+','+E.RAY.y.toFixed(2)+' alvo='+(E.RAY.dbg&&E.RAY.dbg.alvo)+' seg='+!!E.SEG.r+!!E.SEG.l);const P0=()=>E.pontos();
foto('c_balcao',{cam:[7.3,4.3,1.45],ol:[6.75,4.2,1.15],fov:45});
aperta(P0().pilha,70);for(const it of V.itens.slice())aperta(J.e1.api.E2.posDe(it.p),60);
foto('c_saco',{cam:[7.45,3.7,1.5],ol:[7.12,3.72,1.25],fov:40});
foto('c_console',{cam:[7.55,5.27,1.38],ol:[7.17,5.27,1.15],fov:40});
aperta(P0().console,30);foto('c_console2',{cam:[7.55,5.27,1.38],ol:[7.17,5.27,1.15],fov:40});
aperta(P0().caixa,40);foto('c_visor',{cam:[7.5,4.75,1.75],ol:[7.02,4.72,1.55],fov:40});
foto('c_visorcli',{cam:[6.2,4.7,1.75],ol:[6.9,4.7,1.55],fov:40});
s2(150);foto('c_paga',{cam:[6.4,3.2,1.5],ol:[6.3,4.2,1.15],fov:55});
espera(()=>V.pagou,2500);foto('c_dinbal',{cam:[7.2,4.2,1.5],ol:[6.78,4.15,1.13],fov:40});
aperta(P0().din,45);J.P.pit=-.75;s2(10);foto('c_maoE',{});
aperta(P0().caixa,70);foto('c_recibo',{cam:[7.6,5.0,1.75],ol:[7.2,4.85,1.6],fov:45});
aperta(P0().frente,80);foto('c_gaveta',{cam:[7.75,4.75,1.55],ol:[7.25,4.75,1.15],fov:45});
let f=V.trocoC;const NS=[20,10,5,1],MS=[0,25,10,5,1];
for(const v of NS){while(f>=v*100){aperta(P0().nota(NS.indexOf(v)),12);f-=v*100}}
for(const v of [25,10,5,1]){while(f>=v){aperta(P0().moeda(MS.indexOf(v)),12);f-=v}}
J.P.pit=-.6;s2(5);foto('c_troco',{});
espera(()=>E.RAYmao.on,900);foto('c_maoRay',{cam:[6.9,3.7,1.45],ol:[6.6,4.2,1.15],fov:45});
aperta(P0().ray,20);foto('c_recebe',{cam:[6.9,3.7,1.45],ol:[6.5,4.2,1.25],fov:50});s2(60);foto('c_confere',{cam:[6.9,3.5,1.6],ol:[6.2,4.2,1.4],fov:50});
console.log('T troco '+V.trocoC+' '+V.trocoDado+' falas ok');
