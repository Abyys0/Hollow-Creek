# trajeto da picape: eixo traseiro com curvatura continua, velocidade com aceleracao limitada, suspensao por mola
import numpy as np,json
from scipy.ndimage import gaussian_filter1d as g1
WB=2.99;XT=-1.53;FPS=30
CX,CY=7.95,-8.95                       # centro da picape parada
def curva(ang,R,Lr,ds=.02):
    k=1/R;La=abs(ang)/k-Lr;s=np.arange(0,La+2*Lr,ds);kp=k*np.clip(np.minimum(s/Lr,(La+2*Lr-s)/Lr),0,1);kp=g1(kp,.35/ds,mode='constant');kp*=abs(ang)/(kp.sum()*ds);return kp*np.sign(ang)
def anda(p,h,kp,ds=.02):
    H=h+np.cumsum(kp)*ds;Hm=H-kp*ds/2;return np.stack([p[0]+np.cumsum(np.cos(Hm))*ds,p[1]+np.cumsum(np.sin(Hm))*ds],1),H
ds=.02;P=np.pi
def desl(kp,h): q,H=anda((0,0),h,kp);return q[-1]
yL=-27.35;x_ns=16.75;xe=CX-XT                 # faixa, reta norte, eixo traseiro final
c1=curva(-P/2,6.3,3.2);c2=curva(P/2,5.35,2.6)
d1=desl(c1,P);d2=desl(c2,P/2);Lf=(x_ns+d2[0])-xe;L2=(CY-yL)-d1[1]-d2[1];x1=x_ns-d1[0];Lr=96-x1
print('reta final %.2f  reta norte %.2f  inicio curva x=%.1f'%(Lf,L2,x1));assert Lf>.3 and L2>0
z=lambda L:np.zeros(max(1,int(round(L/ds))))
K1=np.concatenate([z(Lr),c1,z(L2),c2,z(Lf)]);A,HA=anda((x1+Lr,yL),P,K1);HA0=HA
c3=curva(P/2,6.0,2.8);c4=curva(-P/2,6.4,3.0);d3=desl(c3,P);d4=desl(c4,1.5*P);x_s=-14.9;L0=(A[-1][0]-x_s)+d3[0];L3=(A[-1][1]-yL)+d3[1]+d4[1];print('saida reta %.2f sul %.2f'%(L0,L3));assert L0>0 and L3>0
K2=np.concatenate([z(L0),c3,z(L3),c4,z(80)]);B,HB=anda(A[-1],P,K2)
def veloc(K,v0,v1,vm,ac,fr,dest):
    n=len(K);v=np.full(n,vm);v=np.minimum(v,np.sqrt(np.where(np.abs(K)>1e-3,1.75/np.maximum(np.abs(K),1e-3),1e9)));v[0]=v0;v[-1]=v1
    for i in range(1,n): v[i]=min(v[i],np.sqrt(v[i-1]**2+2*ac*ds))
    for i in range(n-2,-1,-1): v[i]=min(v[i],np.sqrt(v[i+1]**2+2*fr*(1+0*i)*ds))
    return v
def tempo(K,PP,H,v0,v1,vm,ac,fr):
    v=np.maximum(veloc(K,v0,v1,vm,ac,fr,0),.02);t=np.concatenate([[0],np.cumsum(ds/((v[1:]+v[:-1])/2))]);T=np.arange(0,t[-1],1/240.);s=np.interp(T,t,np.arange(len(K))*ds);pad=240;V=np.gradient(s,1/240.);V=np.concatenate([np.full(pad,v0),V,np.full(pad,v1)]);V=g1(V,240*.22,mode='nearest');V=V[pad-120:-(pad-120)] if v1<.1 and v0>1 else V[pad-120:] if v0<.1 else V
    s=np.cumsum(V)/240.;s*=(len(K)-1)*ds/s[-1] if v1<.1 else 1;s=np.minimum(s,(len(K)-1)*ds);return s
sa=tempo(K1,A,HA,12.5,.0,12.5,1.,1.75);sb=tempo(K2,B,HB,.0,12.5,12.5,1.35,2.2)
def amostra(s,PP,H,K): i=s/ds;j=np.arange(len(K));k=g1(K,.4/ds,mode='nearest');return np.stack([np.interp(i,j,PP[:,0]),np.interp(i,j,PP[:,1]),np.interp(i,j,H),np.arctan(WB*np.interp(i,j,k))],1)
EA=amostra(sa,A,HA,K1);EB=amostra(sb,B,HB,K2);TA=len(sa)/240.;TB=len(sb)/240.;print('chegada %.1fs saida %.1fs'%(TA,TB))
def solidos():
    m=json.load(open('/home/claude/assets/geo.json'))['meta'];return [s for s in m['solids'] if s[1]<0]
def testa():
    S=solidos();pior=9
    for E in(EA,EB):
        for x,y,h,_ in E[::24]:
            c,s=np.cos(h),np.sin(h)
            for q in S:
                cx,cy=(q[0]+q[2])/2,(q[1]+q[3])/2;hx,hy=(q[2]-q[0])/2,(q[3]-q[1])/2
                for px in(-hx,0,hx):
                    for py in(-hy,0,hy):
                        dx,dy=cx+px-x,cy+py-y;l=c*dx+s*dy+XT;w=-s*dx+c*dy;ex=max(-2.86-l,l-2.36,0);ey=max(abs(w)-1.0,0);d=np.hypot(ex,ey)
                        if d<pior: pior=d;q_=(round(x,1),round(y,1),q)
    print('folga minima %.2f m'%pior,q_)
if __name__=='__main__': testa()
