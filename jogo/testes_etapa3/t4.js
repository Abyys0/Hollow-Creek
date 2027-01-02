const J=__J;J.e1.comeca(false);J.e1.feito.ponto=1;J.P.x=7.75;J.P.y=4.45;J.P.yaw=Math.PI/2;J.P.pit=-.45;
const cli=J.cli;const s2=n=>{for(let i=0;i<n;i++){cli.passo(1/30,J.P,true,null);sim(1)}};
const E=window.__E3,V=E.V;const espera=(f,max=3000)=>{let n=0;while(!f()&&n<max){s2(10);n+=10}return n};
const act=(t,n=40)=>{espera(()=>!J.e1.api.seq&&!J.e1.S.trava,300);E.mira3.t=t;const tx=E.txtMira();const ok=E.usa();s2(n);return (tx?tx[1]:'-')+(ok?'':' (nao)')};
const L=[];
s2(20);cli.vai(cli.TS+46.5);s2(10);
espera(()=>V.on,4000);L.push('venda '+V.itens.map(i=>i.nome).join('/'));
L.push(act({k:'pilha'},70));
for(const it of V.itens)L.push(act({k:'item',it},60));
foto('s1',{});
L.push(act({k:'console'},30));L.push(act({k:'caixa'},40));L.push('total '+V.totalOk+' '+JSON.stringify(E.totais()));
espera(()=>V.pagou,2000);L.push('pago '+V.pagoC);foto('s2',{});
L.push(act({k:'din'},40));L.push(act({k:'caixa'},60));L.push('troco '+V.trocoC+' gav '+E.GAV.o.toFixed(2));foto('s3',{});
L.push(act({k:'gavfrente'},80));L.push('guardado '+V.guardado+' '+JSON.stringify(E.GAVETA));
// troco: guloso
let f=V.trocoC;const NS=[20,10,5,1],MS=[0,25,10,5,1];
for(const v of NS){while(f>=v*100){L.push(act({k:'nota',slot:NS.indexOf(v)},12));f-=v*100}}
for(const v of [25,10,5,1]){while(f>=v){L.push(act({k:'moeda',slot:MS.indexOf(v)},12));f-=v}}
foto('s4',{});espera(()=>E.RAYmao.on,600);L.push(act({k:'ray'},90));L.push('dado '+V.trocoDado);
L.push(act({k:'recibo'},30));L.push('recibo '+V.reciboNoSaco);
L.push(act({k:'gavfrente'},20));L.push(act({k:'gavfrente'},20));L.push('gav '+E.GAV.o.toFixed(2));
L.push(act({k:'saco'},40));foto('s5',{});
espera(()=>!cli.LJ.on,3000);L.push('fim LJ '+cli.LJ.on+' vendas '+V.n);
console.log('R '+L.join(' | '));
