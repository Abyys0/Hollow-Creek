const J=__J,E=J.e1;E.comeca(false);const X=window.__E2;const P=J.P;const S=J.e1.S;
const inf=n=>__info.push(n+' mira='+X.mira().tipo+' amb='+S.ambas+' trava='+S.trava);
const anda=(k,n)=>{for(let i=0;i<n;i++){J.key[k]=1;sim(1)}J.key[k]=0};
// tempo de cpu por quadro
P.x=-6.1;P.y=8.2;P.yaw=0;sim(5);let t0=performance.now();sim(60);__info.push('ms/quadro (sim inteiro) '+((performance.now()-t0)/60).toFixed(2));
t0=performance.now();for(let i=0;i<60;i++)J.e1.passo(1/30,true);__info.push('ms/quadro e1+e2 '+((performance.now()-t0)/60).toFixed(2));
// 1) produto caido: pega e devolve
const p=X.CAIDOS[0];const c=p.m;const ti=X.tinfo[p.t];mira(c[3]+ti.c[0]*c[0]+ti.c[1]*c[1]+ti.c[2]*c[2],c[7]+ti.c[0]*c[4]+ti.c[1]*c[5]+ti.c[2]*c[6],c[11]+ti.c[0]*c[8]+ti.c[1]*c[9]+ti.c[2]*c[10]);sim(2);inf('mira caido');tecla('KeyE','e');sim(45);inf('pegou caido '+p.onde);foto('m1_caido_mao',{});
const v=p.casa;if(v){const t2=X.tinfo[v.t];P.x=v.M0[3]+(v.M0[3]<-4.8?-.75:.75);P.y=v.M0[7];P.yaw=v.M0[3]<-4.8?-Math.PI/2:Math.PI/2;sim(3);mira(v.M0[3]+t2.c[0]*v.M0[0]+t2.c[1]*v.M0[1],v.M0[7]+t2.c[0]*v.M0[4]+t2.c[1]*v.M0[5],v.M0[11]+t2.c[2]);sim(2);inf('mira casa');tecla('KeyE','e');sim(40);inf('devolveu '+p.onde)}
// 2) banheiro: pia com o pano
P.x=-1.5;P.y=12.55;P.yaw=0;sim(3);{const e=X.PANO.M.elements;mira(e[12],e[13],e[14])};sim(3);tecla('KeyE','e');sim(30);
P.x=6.1;P.y=17.2;P.yaw=Math.PI/2;sim(3);mira(5.62,17.1,.99);sim(3);inf('mira pia');J.e1.botao(0,true);sim(10);for(let i=0;i<240;i++){J.e1.mouse(Math.sin(i*.4)*70,Math.cos(i*.13)*40);sim(1)}J.e1.botao(0,false);sim(3);inf('pia '+X.PIA.resto.toFixed(2));foto('m2_pia',{cam:[6.4,17.3,1.6],ol:[5.6,17.4,.95],fov:58});
tecla('KeyG','g');sim(5);
// 3) troca de agua: empurra o balde ate o banheiro (teleporta perto) e troca
X.moveBalde(6.3,18.1);X.BAL.agua=.8;sim(2);P.x=6.6;P.y=17.4;P.yaw=Math.PI*.8;sim(3);mira(6.3,18.1,.4);sim(3);inf('mira balde banheiro');tecla('KeyE','e');sim(40);foto('m3_despeja',{tp:[1.8,1.9,1.3,.5]});sim(80);foto('m3_enche',{tp:[1.6,2.2,1.2,.5]});sim(160);inf('agua '+X.BAL.agua.toFixed(2)+' nivel '+X.BAL.nivel.toFixed(2));foto('m3_fim',{cam:[6.6,18.0,1.5],ol:[6.05,18.8,.4],fov:55});
// 4) escorregar: molha e corre
P.x=2.5;P.y=5.0;P.yaw=Math.PI;sim(2);const G=J.G;for(let y=2;y<5;y+=.1)for(let x=1.5;x<3.5;x+=.1){}
X.ESF.onde='balde';S.ambas=null;
{const ESFp=X;}
