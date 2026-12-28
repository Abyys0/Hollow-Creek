const J=__J,E=J.e1;E.comeca(false);const X=window.__E2;const P=J.P;
P.x=-1.5;P.y=12.55;P.yaw=0;sim(5);
{const M=X.ESF.M.elements;mira(M[12]+M[8]*.8,M[13]+M[9]*.8,M[14]+M[10]*.8)};sim(3);tecla('KeyE','e');sim(45);
// leva para area aberta perto da entrada e esfrega andando para tras
P.x=2.2;P.y=3.4;P.yaw=Math.PI;P.pit=-.5;sim(3);X.ESF.agua=1;X.ESF.sujo=.05;
X.setLmb(true);for(let k=0;k<3;k++){for(let i=0;i<45;i++){J.key.KeyS=1;sim(1)}J.key.KeyS=0;for(let i=0;i<14;i++){J.key.KeyD=1;sim(1)}J.key.KeyD=0;for(let i=0;i<45;i++){J.key.KeyW=1;sim(1)}J.key.KeyW=0;for(let i=0;i<14;i++){J.key.KeyD=1;sim(1)}J.key.KeyD=0}
X.setLmb(false);sim(10);__info.push('cobertura '+X.cobertura(X.SALAO).toFixed(3)+' esf '+X.ESF.agua.toFixed(2)+' P '+P.x.toFixed(2)+','+P.y.toFixed(2));
foto('j_molhado',{cam:[3.6,6.2,1.8],ol:[3.0,3.0,.1],fov:65});
foto('j_molhado2',{cam:[6.0,1.2,1.6],ol:[2.5,3.0,.1],fov:65});
foto('j_eu',{});
// larga o esfregao e anda pelo molhado ate o seco
tecla('KeyG','g');sim(5);P.x=3.0;P.y=4.8;P.yaw=Math.PI;sim(2);for(let i=0;i<60;i++){J.key.KeyW=1;sim(1)}J.key.KeyW=0;
P.x=3.0;P.y=2.2;P.yaw=0;sim(2);for(let i=0;i<70;i++){J.key.KeyW=1;sim(1)}J.key.KeyW=0;sim(5);
foto('j_pegadas',{cam:[3.8,8.4,1.9],ol:[3.0,5.2,.1],fov:60});
// espera secar 45 s
for(let i=0;i<45;i++)sim(30,{dt:1/30});foto('j_seco',{cam:[3.6,6.2,1.8],ol:[3.0,3.0,.1],fov:65});
