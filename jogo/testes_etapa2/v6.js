const J=__J,E=J.e1;E.comeca(false);const X=window.__E2;const F=.15;const P=J.P;
P.x=-6.0;P.y=7.5;P.yaw=-Math.PI/2;P.pit=-.1;sim(10);
const vs=X.REP.vagas.filter(q=>q.rep==='k1'&&Math.abs(q.M0[7]-P.y)<1.6);
const q=vs.sort((a,b)=>Math.abs(a.M0[11]-1.0)-Math.abs(b.M0[11]-1.0))[0];const tq=X.tinfo[q.t];const cx=q.M0[3]+tq.c[0]*q.M0[0]+tq.c[1]*q.M0[1],cy=q.M0[7]+tq.c[0]*q.M0[4]+tq.c[1]*q.M0[5],cz=q.M0[11]+tq.c[2];mira(cx,cy,cz);sim(2);
const lo=[0,1,2].map(i=>tq.c[i]-[tq.hx,tq.hy,tq.hz][i]),hi=[0,1,2].map(i=>tq.c[i]+[tq.hx,tq.hy,tq.hz][i]);
const d=X.raioCaixa(X.m4De(q.M0),lo,hi,.012);
__info.push('alvo '+[cx,cy,cz].map(v=>v.toFixed(3))+' eye '+[X.eye.x,X.eye.y,X.eye.z].map(v=>v.toFixed(3))+' vd '+[X.vd.x,X.vd.y,X.vd.z].map(v=>v.toFixed(3)));
__info.push('d '+d+' bloq '+X.bloqueado(d)+' M0 '+Array.from(q.M0).map(v=>v.toFixed(3)));
