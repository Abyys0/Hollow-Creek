const J=__J;J.e1.comeca(false);J.e1.feito.ponto=1;J.P.x=7.8;J.P.y=4.5;J.P.yaw=Math.PI/2;
const cli=J.cli;const s2=n=>{for(let i=0;i<n;i++){cli.passo(1/30,J.P,true,null);sim(1)}};
s2(20);cli.vai(cli.TS+46.5);s2(30);const E=window.__E3;const R=E.RAY;
const st=()=>R.x.toFixed(2)+','+R.y.toFixed(2)+' v='+R.v.toFixed(2)+' idx='+(R.dbg&&R.dbg.idx)+' alvo='+(R.dbg&&R.dbg.alvo)+' seg='+!!E.SEG.r+!!E.SEG.l+' venda='+E.V.on;
let shots=0;for(let k=0;k<90;k++){s2(30);const dentro=R.y>2;
 if(k%6===5){foto('w'+k,{cam:[R.x+1.8*Math.cos(R.yaw+1),R.y+1.8*Math.sin(R.yaw+1),1.7],ol:[R.x,R.y,1.1],fov:55})}
 if(k%3===0)console.log('T'+k+' '+st()); if(E.V.on)break}
s2(60);console.log('fim '+st()+' itens='+E.V.itens.map(i=>i.nome).join('/'));
foto('bal1',{cam:[7.7,4.6,1.75],ol:[6.4,4.2,1.2],fov:60});foto('bal2',{cam:[6.2,2.6,1.7],ol:[6.3,4.2,1.1],fov:60});
