# encaixe da mao direita no cabo da lanterna
import numpy as np;from esq import *;from scipy.optimize import minimize
f0,pn=F0['r'],PN['r'];g0=un(H('index_01_r')-H('pinky_01_r'));g0=un(g0-(g0@pn)*pn);side=un(f0-(f0@g0)*g0);kn=(H('index_01_r')+H('pinky_01_r')+2*H('middle_01_r'))/4;RL=.0155
fs=('index','middle','ring','pinky');rf=dict(index=.0082,middle=.0084,ring=.0080,pinky=.0070,thumb=.0092)
def dedos(cu):
    R0=np.eye(3);o={}
    for f,cv in zip(('thumb',)+fs,cu):
        p=H(f+'_01_r');R=np.eye(3);pts=[p];
        for k in(1,2,3):
            b='%s_0%d_r'%(f,k)
            if f=='thumb':
                if k==1: R=R@rot(f0,cv[3])
                ax=un(np.cross(un(H('thumb_02_r')-H('thumb_01_r')),un(pn*.55+un(H('pinky_01_r')-H('index_01_r'))*.85)))
            else: ax=CURL[f+'r']
            R=R@rot(ax,cv[k-1]);e=H('%s_0%d_r'%(f,k+1)) if k<3 else TL[BI[b]];p=p+R@(e-H(b));pts.append(p)
        o[f]=pts
    return o
def monta(x):
    cl=kn+f0*x[0]*.01+pn*x[1]*.01;t=x[2];gx=un(g0*np.cos(t)+side*np.sin(t));cu=[tuple(x[3:7])]+[tuple(x[7+3*i:10+3*i]) for i in range(4)];return cl,gx,cu
def custo(x):
    cl,gx,cu=monta(x);D=dedos(cu);c=0;dist=lambda p:np.linalg.norm((p-cl)-((p-cl)@gx)*gx)
    for f,P in D.items():
        r=RL+rf[f]
        for k in range(3):
            for u in(.35,.7,1.):
                d=dist(P[k]+(P[k+1]-P[k])*u)-r;w=1. if f!='thumb' else (.0 if k==0 else 1.)
                if d<0: c+=w*(d*1000)**2*4
                else: c+=w*(d*1000)**2*(.25 if k==0 else 1.)
    for f in fs: d=dist(H(f+'_01_r'))-(RL+.0105);c+=(min(d,0)*1000)**2*6+(max(d,0)*1000)**2*.15
    d=dist(kn-f0*.035)-(RL+.015);c+=(min(d,0)*1000)**2*2
    # limites naturais
    for i in range(4):
        a,b,e=cu[1+i];c+=60*(max(0,a-1.5)**2+max(0,b-1.75)**2+max(0,e-1.1)**2+max(0,-a)**2+max(0,-b)**2+max(0,-e)**2+(e-.6*b)**2*.6+((a-cu[1+min(i+1,3)][0])**2)*.8)*10
    a=cu[0];c+=300*(max(0,a[0]-.6)**2+max(0,-.4-a[0])**2+max(0,a[1]-.8)**2+max(0,-.2-a[1])**2+max(0,a[2]-1.0)**2+max(0,-.1-a[2])**2+max(0,abs(a[3])-.8)**2)
    # polegar do lado oposto, apontando pra frente
    tp=D['thumb'][3];rel=(tp-cl);rel=rel-(rel@gx)*gx;c+=30*max(0,.3-(un(rel)@pn))**2*10;c+=1500*(x[2]-.60)**2;return c
if __name__=='__main__':
    best=None;r=np.random.default_rng(0)
    for t in range(14):
        x0=np.r_[r.uniform(-.5,1.),r.uniform(1.8,3.0),.6,.2,.3,.3,r.uniform(-.5,.5),np.tile([.7,.9,.55],4)+r.normal(0,.15,12)];q=minimize(custo,x0,method='Powell',options=dict(maxiter=60,maxfev=9000))
        if best is None or q.fun<best.fun: best=q;print(t,round(q.fun,1))
    cl,gx,cu=monta(best.x);np.savez('out/garra.npz',cl=cl,gx=gx,cu=np.array([list(c)+[0]*(4-len(c)) for c in cu]));print(np.round(best.x,2))
