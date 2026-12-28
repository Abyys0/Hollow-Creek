const J=__J,E=J.e1;E.comeca(false);const X=window.__E2;
// fila de produtos para ler os rotulos (no chao do corredor 3, de pe, frente para -y)
const nomes=['can6','can7','can8','can9','la7','la8','la9','la10','la12','cb3','cb4','cb5','picles','salsa','mostarda','ketchup'];
nomes.forEach((n,i)=>{const t=X.tplPorNome[n];if(t==null)return;const m=new Float32Array([1,0,0,-7.2+i*.11,0,1,0,8.0,0,0,1,.15]);const p=X.novoProduto(t,m,0);p.onde='vaga';p.dorme=1;p.sonda=X.sondaPerto(-6.4,8,1,0)});
J.P.x=-6.1;J.P.y=6.6;J.P.yaw=0;sim(3);
foto('c_fila',{cam:[-6.35,7.35,.42],ol:[-6.35,8.05,.22],fov:62});
__info.push(nomes.join(' '));
// caixa aberta de novo (sonda)
X.abreCaixa(X.CAIXAS[0]);sim(60);
J.P.x=.9;J.P.y=21.0;sim(3);
foto('c_aberta',{cam:[.35,21.35,1.25],ol:[-.25,21.7,.3],fov:45});
foto('c_estoque',{cam:[1.6,21.6,1.7],ol:[-.3,21.5,.35],fov:58});
