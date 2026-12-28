const J=__J,E=J.e1;E.comeca(false);const X=window.__E2;const P=J.P;const S=J.e1.S;
const inf=n=>__info.push(n+' mira='+X.mira().tipo+' amb='+S.ambas+' trava='+S.trava);
const anda=(k,n)=>{for(let i=0;i<n;i++){J.key[k]=1;sim(1)}J.key[k]=0};
// esfrega uma faixa perto da entrada com o esfregao bem molhado
P.x=-1.5;P.y=12.55;P.yaw=0;sim(5);{const M=X.ESF.M.elements;mira(M[12]+M[8]*.8,M[13]+M[9]*.8,M[14]+M[10]*.8)};sim(3);tecla('KeyE','e');sim(45);
P.x=2.5;P.y=5.6;P.yaw=Math.PI;P.pit=-.5;sim(3);X.ESF.agua=1;X.setLmb(true);anda('KeyW',90);X.setLmb(false);tecla('KeyG','g');sim(5);
__info.push('molhado em 2.5,3.5: '+X.molhadoEm(2.5,3.5).toFixed(2)+' / 2.5,2.5 '+X.molhadoEm(2.5,2.5).toFixed(2));
// volta e corre pelo molhado
P.x=2.5;P.y=6.0;P.yaw=Math.PI;P.pit=0;sim(3);for(let i=0;i<60;i++){J.key.KeyW=1;J.key.Space=1;sim(1);if(X.PE.caindo)break}J.key.KeyW=0;J.key.Space=0;inf('caindo '+X.PE.caindo);sim(8);foto('n1_cai',{});sim(20);foto('n1_chao',{});foto('n1_fora',{tp:[2.0,1.5,1.2,.4]});sim(90);inf('levantou '+X.PE.caindo+' quedas '+X.PE.quedas);
// prancheta: verso
const g=J.e1;P.x=4.6;P.y=19.0;P.yaw=-Math.PI/2;sim(3);
__info.push('resumo '+J.e1.e2.resumo().replace(/<[^>]+>/g,' | '));
