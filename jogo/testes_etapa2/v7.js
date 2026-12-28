const J=__J,E=J.e1;E.comeca(false);const X=window.__E2;const F=.15;const P=J.P;
P.x=-6.0;P.y=8.6;P.yaw=-Math.PI/2;P.pit=-.1;sim(10);
const C=X.CAIXAS[0];X.caixaChao(-6.3,8.25,0.1,C.M);sim(1);X.abreCaixa(C);sim(70);
const vs=X.REP.vagas.filter(q=>q.rep==='k1'&&Math.abs(q.M0[7]-P.y)<.7);
const q=vs.sort((a,b)=>Math.abs(a.M0[11]-1.0)-Math.abs(b.M0[11]-1.0))[0];const tq=X.tinfo[q.t];mira(q.M0[3]+tq.c[0]*q.M0[0]+tq.c[1]*q.M0[1],q.M0[7]+tq.c[0]*q.M0[4]+tq.c[1]*q.M0[5],q.M0[11]+tq.c[2]);sim(2);
tecla('KeyE','e');sim(60);
const vz=X.VAZIAS().filter(v=>v.t===q.t);
const e=X.eye,vd=X.vd;const L=vz.map(v=>{const ti=X.tinfo[v.t];const c=[v.M0[3]+ti.c[0]*v.M0[0]+ti.c[1]*v.M0[1],v.M0[7]+ti.c[0]*v.M0[4]+ti.c[1]*v.M0[5],v.M0[11]+ti.c[2]];const d=[c[0]-e.x,c[1]-e.y,c[2]-e.z];const t=d[0]*vd.x+d[1]*vd.y+d[2]*vd.z;const per=Math.hypot(d[0]-vd.x*t,d[1]-vd.y*t,d[2]-vd.z*t);return [t.toFixed(2),per.toFixed(2)]}).sort((a,b)=>a[1]-b[1]).slice(0,5);
__info.push('vazias '+vz.length+' perto '+JSON.stringify(L)+' P '+P.x.toFixed(2)+','+P.y.toFixed(2)+' cx '+C.M.elements[12].toFixed(2)+','+C.M.elements[13].toFixed(2)+' prods '+C.prods.length+' mao '+(!!X.MAO.p));
