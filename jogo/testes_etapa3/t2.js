const J=__J;J.e1.comeca(false);J.e1.feito.ponto=1;J.P.x=7.8;J.P.y=4.5;J.P.yaw=Math.PI/2;
const cli=J.cli;const s2=n=>{for(let i=0;i<n;i++){cli.passo(1/30,J.P,true,null);sim(1)}};
s2(20);cli.vai(cli.TS+46.5);s2(30);const E=window.__E3;
for(let k=0;k<8;k++){s2(60);console.log('P '+E.RAY.x.toFixed(2)+','+E.RAY.y.toFixed(2)+' v='+E.RAY.v.toFixed(2)+' yaw='+E.RAY.yaw.toFixed(2)+' idx='+E.RAY.dbg.idx+' e='+(E.RAY.dbg.e||0).toFixed(2)+' '+JSON.stringify(E.RAY.dbg.Pt.map(p=>p.map(v=>+v.toFixed(2)))))}
