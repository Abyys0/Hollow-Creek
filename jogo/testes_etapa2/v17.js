const J=__J,E=J.e1;E.comeca(false);const X=window.__E2;const P=J.P;const S=J.e1.S;
const inf=n=>__info.push(n+' mira='+X.mira().tipo+' amb='+S.ambas+' trava='+S.trava+' postos='+X.REP.postos);
const anda=(k,n)=>{for(let i=0;i<n;i++){J.key[k]=1;sim(1)}J.key[k]=0};
// 1) pega a caixa A e poe no carrinho
P.x=.45;P.y=21.72;P.yaw=Math.PI/2;P.pit=-.6;sim(3);mira(-.25,21.72,.25);sim(3);inf('mira caixa');tecla('KeyE','e');sim(110);inf('pegou caixa');
P.x=1.5;P.y=21.45;P.yaw=Math.PI;sim(3);mira(1.4,20.62,.85);sim(3);inf('mira carrinho c/ caixa '+JSON.stringify(document.querySelector('#e1-acao').textContent));tecla('KeyE','e');sim(90);inf('poe carrinho');
foto('l1_carrinho',{cam:[2.6,21.8,1.6],ol:[1.5,20.62,.7],fov:60});
// 2) empurra o carrinho
mira(1.5+Math.cos(.12)*.56,20.62+Math.sin(.12)*.56,1.0);sim(3);inf('mira alca');tecla('KeyE','e');sim(30);inf('empurrando');
anda('KeyW',50);P.yaw+=.6;anda('KeyW',20);sim(3);inf('carrinho '+X.CAR_.x.toFixed(2)+','+X.CAR_.y.toFixed(2)+' range '+(X.CAR_.rangeu||0));foto('l2_empurra',{tp:[2.3,2.3,1.5,.6]});foto('l2_eu',{});
tecla('KeyE','e');sim(20);
// 3) teleporta o carrinho para o corredor 3 (o caminho e longo) e abre a caixa em cima dele
X.moveCarrinho(-6.3,8.0,Math.PI/2);sim(2);P.x=-6.0;P.y=8.75;P.yaw=-Math.PI/2+.25;P.pit=-.3;sim(5);
const cx0=X.CAIXAS[0];const cp=cx0.M.elements;mira(cp[12],cp[13],cp[14]+.27);sim(3);inf('mira caixa no carrinho');tecla('KeyR','r');sim(70);inf('abriu '+cx0.aberta);
foto('l3_aberta',{tp:[1.6,2.0,1.3,.9]});
// 4) segura E na prateleira
const vs=X.REP.vagas.filter(v=>v.rep==='k1'&&!v.ocup);vs.sort((a,b)=>Math.hypot(a.M0[3]-P.x,a.M0[7]-P.y)-Math.hypot(b.M0[3]-P.x,b.M0[7]-P.y));const q=vs[0];const tq=X.tinfo[q.t];mira(q.M0[3]+tq.c[0]*q.M0[0]+tq.c[1]*q.M0[1],q.M0[7]+tq.c[0]*q.M0[4]+tq.c[1]*q.M0[5],q.M0[11]+tq.c[2]);sim(2);inf('mira vaga');
tecla('KeyE','e');const t0=X.REP.postos;for(let i=0;i<10;i++){sim(30)}inf('10s');foto('l4_repondo',{});foto('l4_fora',{tp:[1.7,1.8,1.3,.8]});
for(let i=0;i<30;i++){P.yaw+=.01;sim(10)}window.dispatchEvent(new KeyboardEvent('keyup',{code:'KeyE'}));sim(30);inf('repos '+(X.REP.postos-t0));
foto('l5_prateleira',{cam:[-6.1,8.4,1.4],ol:[-5.1,8.4,.85],fov:65});
// 5) lata amassada
__info.push('amassada '+(X.AM.fim||'-'));
