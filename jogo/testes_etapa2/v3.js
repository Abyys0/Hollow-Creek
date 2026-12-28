const J=__J,E=J.e1;E.comeca(false);const X=window.__E2;
const nomes=['can6','can7','can8','can9','la8','la10','la12','box5'];
nomes.forEach((n,i)=>{const t=X.tplPorNome[n];if(t==null)return;const m=new Float32Array([1,0,0,-6.85+i*.14,0,1,0,8.0,0,0,1,.15]);const p=X.novoProduto(t,m,0);p.onde='vaga';p.dorme=1;p.sonda=X.sondaPerto(-6.4,8,1,0)});
J.P.x=-6.1;J.P.y=6.6;J.P.yaw=0;sim(3);
foto('d_fila',{cam:[-6.37,7.45,.40],ol:[-6.37,8.05,.22],fov:62});
X.abreCaixa(X.CAIXAS[0]);sim(60);J.P.x=.9;J.P.y=21.0;sim(3);
foto('d_aberta',{cam:[.35,21.35,1.25],ol:[-.25,21.7,.3],fov:45});
