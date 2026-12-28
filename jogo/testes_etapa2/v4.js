const J=__J,E=J.e1;E.comeca(false);const X=window.__E2;const F=.15;
const P=J.P;P.x=-6.0;P.y=7.5;P.yaw=-Math.PI/2;P.pit=-.1;sim(10);
// uma copia fixa da face oeste da gondola 3, na altura do peito
let best=-1,bd=9;for(let k=0;k<X.cop.N;k++){const t=X.cop.tplDe(k);if(t<0)continue;const n=X.nomeDe(t);if(n!=='cb5')continue;const m=X.cop.matDe(k);const d=Math.hypot(m[3]+5.2,m[7]-7.5)+Math.abs(m[11]-(F+.83))*2;if(d<bd){bd=d;best=k}}
const m=X.cop.matDe(best);const ti=X.tinfo[X.cop.tplDe(best)];mira(m[3]+ti.c[0]*m[0]+ti.c[1]*m[1],m[7]+ti.c[0]*m[4]+ti.c[1]*m[5],m[11]+ti.c[2]);sim(2);
foto('e1_mira',{});
tecla('KeyE','e');sim(45);foto('e2_segura',{});
foto('e2_segura_fora',{tp:[1.5,1.2,1.3,1.1]});
// tenta por numa vaga de reposicao (errada)
const v=X.REP.vagas.find(v=>Math.abs(v.M0[7]-P.y)<1.2);const tv=X.tinfo[v.t];mira(v.M0[3]+tv.c[0]*v.M0[0]+tv.c[1]*v.M0[1],v.M0[7]+tv.c[0]*v.M0[4]+tv.c[1]*v.M0[5],v.M0[11]+tv.c[2]);sim(2);foto('e3_vaga_errada',{});
// devolve no lugar dele
mira(m[3]+ti.c[0]*m[0]+ti.c[1]*m[1],m[7]+ti.c[0]*m[4]+ti.c[1]*m[5],m[11]+ti.c[2]);sim(2);foto('e4_mira_lugar',{});tecla('KeyE','e');sim(30);foto('e4_posto',{});
// caixa aberta perto: a primeira caixa vem para o corredor
const C=X.CAIXAS[0];X.caixaChao(-6.25,7.1,0,C.M);J.e1;sim(1);X.abreCaixa(C);sim(70);
const vs=X.REP.vagas.filter(q=>q.rep==='k1'&&Math.abs(q.M0[7]-P.y)<1.3&&!q.ocup);__info.push('vagas k1 perto '+vs.length);
const q=vs[0];const tq=X.tinfo[q.t];mira(q.M0[3]+tq.c[0]*q.M0[0]+tq.c[1]*q.M0[1],q.M0[7]+tq.c[0]*q.M0[4]+tq.c[1]*q.M0[5],q.M0[11]+tq.c[2]);sim(2);foto('e5_mira_rep',{});
tecla('KeyE','e');sim(12);foto('e5_a',{});sim(12);foto('e5_b',{});sim(12);foto('e5_c',{});sim(40);foto('e5_d',{});
__info.push('postos '+X.REP.postos);
// pega o que repos e larga no chao
const pp=q.ocup;__info.push('giro '+(pp&&pp.giro));
