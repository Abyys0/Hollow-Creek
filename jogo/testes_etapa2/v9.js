const J=__J,E=J.e1;E.comeca(false);const X=window.__E2;const P=J.P;
const inf=n=>__info.push(n+' mira='+X.mira().tipo+' amb='+J.e1.S.ambas+' esf='+X.ESF.onde+' agua='+X.ESF.agua.toFixed(2)+' sujo='+X.ESF.sujo.toFixed(2)+' balde='+X.BAL.agua.toFixed(2)+' trava='+J.e1.S.trava);
P.x=-1.5;P.y=12.55;P.yaw=0;sim(5);
{const M=X.ESF.M.elements;mira(M[12]+M[8]*.8,M[13]+M[9]*.8,M[14]+M[10]*.8)};sim(3);inf('mira esf');foto('h1_mira',{});
tecla('KeyE','e');sim(45);inf('pegou');foto('h2_pega',{});foto('h2_fora',{tp:[1.8,1.2,1.2,1.0]});
P.pit=-.55;sim(5);X.setLmb(true);for(let i=0;i<60;i++){sim(1);}foto('h3_esfrega',{});foto('h3_fora',{tp:[2.0,1.4,1.4,.6]});
for(let i=0;i<40;i++){J.key.KeyS=1;sim(1)}J.key.KeyS=0;for(let i=0;i<30;i++){J.key.KeyA=1;sim(1)}J.key.KeyA=0;X.setLmb(false);sim(5);inf('esfregou');
foto('h4_molhado',{cam:[-1.5,10.6,1.7],ol:[-1.5,12.3,.1],fov:65});
// molha e torce
mira(X.BAL.x,X.BAL.y,.42);sim(3);inf('mira balde');tecla('KeyE','e');sim(25);foto('h5_mergulha',{tp:[1.6,1.5,1.3,.6]});sim(35);foto('h5_torce',{tp:[1.4,1.2,1.2,.5]});sim(60);inf('torceu');
// cafe
P.x=-11.0;P.y=6.6;P.yaw=Math.PI/2+.3;P.pit=-.6;sim(5);inf('cafe antes '+X.MANCHAS[2].resto.toFixed(2));X.setLmb(true);for(let i=0;i<150;i++){sim(1)}X.setLmb(false);sim(5);inf('cafe '+X.MANCHAS[2].resto.toFixed(2));foto('h6_cafe',{cam:[-10.6,6.4,1.6],ol:[-11.8,7.4,.1],fov:60});
// pegadas: anda no molhado e sai
P.x=-1.3;P.y=12.0;P.yaw=Math.PI;P.pit=0;sim(3);for(let i=0;i<70;i++){J.key.KeyW=1;sim(1)}J.key.KeyW=0;sim(5);foto('h7_pegadas',{cam:[-1.3,9.0,1.7],ol:[-1.3,11.0,.1],fov:65});
// corre no molhado: cai
J.e1.e2;G=X;X.ESF;
