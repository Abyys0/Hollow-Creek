const J=__J,E=J.e1;E.comeca(false);const X=window.__E2;const P=J.P;
P.x=-1.5;P.y=12.55;P.yaw=0;sim(5);
const M=X.ESF.M.elements;const ax=[M[8],M[9],M[10]];const o=[M[12],M[13],M[14]];const pt=[o[0]+ax[0]*.8,o[1]+ax[1]*.8,o[2]+ax[2]*.8];
mira(...pt);sim(3);
let r2=null,err='';try{r2=X.procura2(1.75)}catch(e){err=e.message+' '+e.stack.slice(0,300)}
let r1=null;try{r1=X.procura()}catch(e){err+=' P1 '+e.message}
__info.push('pt '+pt.map(v=>v.toFixed(2))+' r2 '+JSON.stringify(r2&&{t:r2.tipo,d:r2.d})+' r1 '+JSON.stringify(r1&&{t:r1.tipo,d:r1.d})+' err '+err+' mira '+X.mira().tipo);
let e2='';try{J.e1.passo(1/30,true)}catch(e){e2=e.message+' '+e.stack.slice(0,500)}__info.push('passo err '+e2);
