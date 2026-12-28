const J=__J,E=J.e1;E.comeca(false);const X=window.__E2;
__info.push('e2 '+(!!X)+' prods '+(X&&X.PROD.length)+' rep '+(X&&X.REP.total)+' '+JSON.stringify(X&&Object.fromEntries(Object.entries(X.REP.porTipo).map(([k,v])=>[k,[X.nomeDe(v.t),v.n]]))));
J.P.x=-6.1;J.P.y=7;sim(5);
foto('a_prat',{cam:[-6.4,5.0,1.25],ol:[-5.1,7.6,.8],fov:60});
foto('a_prat2',{cam:[-6.4,10.6,1.25],ol:[-5.1,8.0,.8],fov:60});
foto('a_chao',{cam:[-6.6,8.0,1.2],ol:[-6.1,9.3,.2],fov:50});
J.P.x=.6;J.P.y=21.5;J.P.yaw=Math.PI/2;sim(5);
foto('b_estoque',{cam:[1.0,21.5,1.5],ol:[-.3,21.5,.3],fov:60});
// abre a primeira caixa e mostra o conteudo
X.abreCaixa(X.CAIXAS[0]);sim(60);
foto('b_aberta',{cam:[.4,21.4,1.2],ol:[-.25,21.7,.3],fov:45});
