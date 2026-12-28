const J=__J,E=J.e1;E.comeca(false);const X=window.__E2;const P=J.P;
// molha um retangulo grande no meio do salao e da pegadas
P.x=6.0;P.y=8.0;P.yaw=Math.PI;P.pit=-.5;sim(3);
const G=J.G;const CH=G.uChao.value,CD=CH.image.data,W=CH.image.width;const B=G.uChaoB.value;const px=x=>Math.floor((x-B.x)*W*B.z),py=y=>Math.floor((y-B.y)*W*B.z);
for(let y=py(2);y<py(4);y++)for(let x=px(1.0);x<px(2.5);x++){CD[(y*W+x)*4]=255}
for(let y=py(2);y<py(4);y++)for(let x=px(2.5);x<px(3.5);x++){CD[(y*W+x)*4+3]=255}
for(let y=py(1);y<py(2);y++)for(let x=px(1.0);x<px(3.5);x++){CD[(y*W+x)*4+2]=160}
CH.needsUpdate=true;sim(2);
foto('i_mapa',{cam:[2.2,5.6,1.8],ol:[2.2,2.6,.1],fov:65});
__info.push('W '+W+' H '+CH.image.height+' B '+[B.x,B.y,B.z,B.w].map(v=>v.toFixed(4)));
