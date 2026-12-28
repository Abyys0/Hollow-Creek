const J=__J,E=J.e1;E.comeca(false);const X=window.__E2;const P=J.P;
P.x=-1.5;P.y=12.55;P.yaw=0;sim(5);{const e=X.PANO.M.elements;mira(e[12],e[13],e[14])};sim(3);tecla('KeyE','e');sim(30);
P.x=-9.3;P.y=13.9;P.yaw=0;P.pit=.05;sim(3);const s0=X.SUP.find(q=>q.zona==='vidros'&&Math.abs(q.o.x+8.8)<.5);mira(s0.o.x+.32,14.9,s0.o.z+1.0);sim(3);
const e=X.eye,v=X.vd;__info.push('eye '+[e.x,e.y,e.z].map(q=>q.toFixed(2))+' vd '+[v.x,v.y,v.z].map(q=>q.toFixed(2))+' o '+[s0.o.x,s0.o.y,s0.o.z].map(q=>q.toFixed(2))+' n '+[s0.n.x,s0.n.y,s0.n.z]+' suja '+s0.suja+' w '+s0.d.w+' h '+s0.d.h);
const r=X.supNaMira();__info.push('sup '+JSON.stringify(r&&{su:r.su,sv:r.sv,t:r.t}));
