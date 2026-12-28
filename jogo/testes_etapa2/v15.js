const J=__J,E=J.e1;E.comeca(false);const X=window.__E2;const P=J.P;
P.x=1.2;P.y=21.9;P.yaw=Math.PI;P.pit=-.3;sim(3);mira(1.5,20.62,.7);sim(3);tecla('KeyE','e');sim(30);
__info.push('apos P '+P.x.toFixed(2)+','+P.y.toFixed(2)+' yaw '+P.yaw.toFixed(2)+' car '+X.CAR_.x.toFixed(2)+','+X.CAR_.y.toFixed(2)+' yaw '+X.CAR_.yaw.toFixed(2)+' on '+X.CAR_.on);
const out=[];for(let i=0;i<20;i++){J.key.KeyW=1;sim(1);out.push(P.x.toFixed(2)+','+P.y.toFixed(2)+'|'+X.CAR_.x.toFixed(2))}J.key.KeyW=0;__info.push(out.join(' '));
const c=X.CAR_;const L=[];for(let a=-1;a<=1.001;a+=.5)for(let b=-1;b<=1.001;b+=.5){const lx=a*.52,ly=b*.32,cs=Math.cos(c.yaw),sn=Math.sin(c.yaw);const x=c.x+cs*lx-sn*ly,y=c.y+sn*lx+cs*ly;L.push(X.cmV(x,y))}__info.push('cm '+L.join(''));
