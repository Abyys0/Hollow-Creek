const J=__J,E=J.e1;E.comeca(false);const X=window.__E2;const P=J.P;
const inf=n=>__info.push(n+' mira='+X.mira().tipo+' amb='+J.e1.S.ambas+' trava='+J.e1.S.trava);
// pano
P.x=-1.5;P.y=12.55;P.yaw=0;sim(5);{const e=X.PANO.M.elements;mira(e[12],e[13],e[14])};sim(3);tecla('KeyE','e');sim(30);
// vidro
P.x=-9.3;P.y=13.9;P.yaw=0;P.pit=.05;sim(3);const s0=X.SUP.find(q=>q.zona==='vidros'&&Math.abs(q.o.x+8.8)<.5)||X.SUP[3];mira(s0.o.x+.32,14.9,s0.o.z+1.0);sim(3);inf('mira vidro '+s0.o.x.toFixed(2));
J.e1.botao(0,true);sim(2);for(let i=0;i<160;i++){J.e1.mouse(Math.sin(i*.5)*60,Math.cos(i*.31)*25);sim(1)}foto('k2_esfrega',{});foto('k2_fora',{tp:[1.6,1.9,1.4,1.3]});J.e1.botao(0,false);sim(3);inf('vidro resto '+s0.resto.toFixed(2)+' suja '+s0.suja);
foto('k3_vidro',{cam:[s0.o.x+.32,13.8,1.5],ol:[s0.o.x+.32,14.95,1.25],fov:50});
// carrinho
tecla('KeyG','g');sim(10);P.x=1.2;P.y=21.9;P.yaw=Math.PI;P.pit=-.3;sim(3);mira(1.5,20.62,.7);sim(3);inf('mira carrinho');tecla('KeyE','e');sim(30);inf('empurra');
foto('k4_carrinho',{});foto('k4_fora',{tp:[2.2,2.4,1.5,.7]});
for(let i=0;i<40;i++){J.key.KeyW=1;sim(1)}J.key.KeyW=0;for(let i=0;i<30;i++){P.yaw+=.02;J.key.KeyW=1;sim(1)}J.key.KeyW=0;sim(5);foto('k5_andou',{tp:[2.4,2.2,1.6,.6]});inf('carrinho '+X.CAR_.x.toFixed(2)+','+X.CAR_.y.toFixed(2));
tecla('KeyE','e');sim(20);inf('soltou');
// lixo
P.x=-11.9;P.y=3.4;P.yaw=Math.PI/2+.7;sim(3);mira(-12.62,2.75,.95);sim(3);inf('mira lixo');tecla('KeyE','e');sim(130);inf('tirou '+X.LIX.estado);foto('k6_saco',{});foto('k6_fora',{tp:[1.8,1.5,1.3,.8]});
