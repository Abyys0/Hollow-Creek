# ciclos de andar e correr (captura CMU) e parado, no esqueleto do protagonista -> out/ciclos.npz
import numpy as np,sys;from esq import *;sys.path.insert(0,'/home/claude/heroi');from bvh import le;from scipy.ndimage import gaussian_filter1d as g1
def st0(ab=.0):
    return dict(pel=np.array([0,HD[BI['pelvis']][1],HD[BI['pelvis']][2]]),Rp=np.eye(3),esp=(0,0,0),cab=np.eye(3),mao={q:(np.array([(.285 if q=='l' else -.285),-.06,.90]),np.array([.0,-.16,-1]),np.array([-1.,0,0]) if q=='l' else np.array([1.,0,0]),np.array([.35 if q=='l' else -.35,1,0.]),MAO['solta']) for q in'lr'},pe={q:(np.array([.11 if q=='l' else -.11,HD[BI['foot_l']][1],ANK]),rot([0,0,1],.12 if q=='l' else -.12),0,FW0) for q in'lr'})
GRIP=MAO['solta'];SOLTA=(.26,.34,.44,.50,.56)
def cic(f,passo,N,corrida=False,braco=1.,k0=0):
    nm,P,Rb,dt=le('/home/claude/npc/ext/cmu-mocap/data/'+f+'.bvh');i=lambda n:nm.index(n);P=P[2:];Rb=Rb[2:];h=P[:,0];v=h[-1]-h[0];v[1]=0;fw=un(v);U=np.array([0,1.,0]);Lf=np.cross(U,fw);M=np.stack([Lf,-fw,U]);B=np.stack([[1.,0,0],[0,0,-1.],[0,1.,0]])
    X=np.einsum('ij,fkj->fki',M,P-P[:,:1]*[1,0,1]);Rg=np.einsum('ij,fkjl,ml->fkim',M,Rb,B)
    sg=lambda s:'Left' if s=='l' else 'Right'
    fx=g1(-(X[:,i('LeftFoot'),1]),4);pk=[t for t in range(3,len(fx)-3) if fx[t]==fx[max(0,t-30):t+31].max() and fx[t]>.5*fx.max()]
    vb=np.linalg.norm(np.diff(h[:,[0,2]],axis=0),axis=1);c=[(abs(vb[a:b].mean()-np.median(vb)),a,b) for a,b in zip(pk[:-1],pk[1:]) if 40<b-a<200];c.sort();_,a,b=c[k0]
    def cicl(Y):  # recorta, tira a deriva e reamostra
        t=np.linspace(a,b,N+1)[:-1];j=np.floor(t).astype(int);u=(t-j).reshape(-1,*[1]*(Y.ndim-1));Z=Y[j]*(1-u)+Y[j+1]*u;d=(Y[b]-Y[a]);return Z-d*(np.arange(N)/N-.5).reshape(-1,*[1]*(Y.ndim-1))
    X=cicl(X);Rg=cicl(Rg);uu,_,vv=np.linalg.svd(Rg);Rg=uu@vv
    leg=np.linalg.norm(P[0,i('LeftUpLeg')]-P[0,i('LeftLeg')])+np.linalg.norm(P[0,i('LeftLeg')]-P[0,i('LeftFoot')]);s=(LTH['l']+LCA['l'])/leg;X=X*s;ciclo=np.linalg.norm(h[b]-h[a])*s;print(f,'quadros',b-a,'passada',round(ciclo/2,3),'alvo',passo,'dur',round((b-a)*dt,2))
    ks=2*passo/ciclo;OR=np.zeros((N,NB,3,3));OP=np.zeros((N,3));pel=X[:,0].copy();pel[:,0]-=pel[:,0].mean()
    hj=.5*(X[:,i('LeftUpLeg')]+X[:,i('RightUpLeg')]);zq=hj[:,2]*1.;Rp=Rg[:,0];ph=HD[BI['pelvis']];hjr=.5*(H('thigh_l')+H('thigh_r'))-ph
    # pes: escala da passada e apoio sem escorregar
    pe={}
    for q in'lr':
        an=X[:,i(sg(q)+'Foot')].copy();an[:,1]*=ks;g_=1 if q=='l' else -1;an[:,0]=(an[:,0]-an[:,0].mean())*.45+g_*(.112 if corrida else .104);Rf=Rg[:,i(sg(q)+'Foot')].copy();fv=np.einsum('fij,j->fi',Rf,FW0);ya=np.arctan2(fv[:,0],-fv[:,1]);Rf=np.einsum('fij,fjk->fik',np.array([rot([0,0,1],g_*.10-a_) for a_ in ya]),Rf);Rt=Rg[:,i(sg(q)+'ToeBase')];rel=np.einsum('fji,fjk->fik',Rf,Rt);tp=-Ro.from_matrix(rel).as_rotvec()[:,0];pe[q]=[an,Rf,np.clip(g1(tp,1,mode='wrap'),-.75,.1)]
    # altura: planta do pe no chao
    so=[]
    for q in'lr':
        an,Rf,tp=pe[q];heel=an+np.einsum('fij,j->fi',Rf,np.array([0,.050,-ANK]));ball=an+np.einsum('fij,j->fi',Rf,np.array([0,BALL[1],-ANK]));toe=ball+np.einsum('fij,fj->fi',Rf,np.stack([0*tp,-.075*np.cos(tp),.075*np.sin(-tp)*-1],1));so.append(np.minimum(np.minimum(heel[:,2],ball[:,2]),toe[:,2]+.004))
    so=np.array(so);m=so.min(0)
    if corrida: dz=np.full(N,np.sort(m)[N//4])
    else: dz=g1(m,1.2,mode='wrap')
    for qi,q in enumerate('lr'): pe[q][0][:,2]-=dz;so[qi]-=dz;pe[q][0][:,2]+=np.clip(-so[qi],0,.06);so[qi]=np.maximum(so[qi],0)
    V=2*passo/N
    for qi,q in enumerate('lr'):
        pass
    pz=zq-dz
    # quadril: nao deixa a perna esticar demais
    for f_ in range(N):
        rp=Rp[f_];pl=np.array([pel[f_,0]*.8,X[f_,0,1]*0+.0,pz[f_]])-rp@hjr*[0,0,1.]+0*ph;pl[1]=ph[1]
        for q in'lr':
            hip=pl+rp@(H('thigh_'+q)-ph);d=pe[q][0][f_]-hip;mx=(LTH[q]+LCA[q])*.992;hd=np.hypot(d[0],d[1])
            if np.linalg.norm(d)>mx: pl[2]-=(-d[2])-np.sqrt(max(mx*mx-hd*hd,.01))
        OP[f_]=pl
    if not corrida: OP[:,2]=g1(OP[:,2],1.0,mode='wrap')
    PT=[Ro.from_matrix(Rp[f_].T@Rg[f_,i('Spine1')]).as_euler('ZXY')[1] for f_ in range(N)]
    # balanco dos bracos: senoide que segue o pe do outro lado
    def bal(q):
        y=pe['r' if q=='l' else 'l'][0][:,1];y=y-y.mean();c=(y*np.exp(-2j*np.pi*np.arange(N)/N)).sum();return np.real(c*np.exp(2j*np.pi*np.arange(N)/N))/abs(c)
    BAL={q:bal(q) for q in'lr'}
    for f_ in range(N):
        rp=Rp[f_];rel=rp.T@Rg[f_,i('Spine1')];tw,pt,sd=Ro.from_matrix(rel).as_euler('ZXY');st=st0();st['pel']=OP[f_];st['Rp']=rp;st['esp']=((pt-np.mean(PT))*.5+(.17 if corrida else .035),tw*.8,sd*.6);st['cab']=np.eye(3);st['pe']={q:(pe[q][0][f_],pe[q][1][f_],pe[q][2][f_],un(pe[q][1][f_]@FW0+np.array([.12 if q=='l' else -.12,-.6,0]))) for q in'lr'}
        for it in range(3):
            R,Pj=pose(st)
            for q in'lr':
                g_=1 if q=='l' else -1;b_=BAL[q][f_];dz=OP[f_,2]-HD[BI['pelvis']][2]
                if corrida: w=np.array([g_*.215,-.13+.20*b_,dz+1.065-.07*b_]);pol=un(np.array([g_*.45,1,-.15]))
                else: w=np.array([g_*(.266+.006*abs(b_)),-.048+.115*b_,dz+.888+.022*b_*b_+.014*max(-b_,0)]);pol=un(np.array([g_*.40,1,-.05]))
                fd=un(w-Pj[BI['lowerarm_'+q]]);f2=un(fd+np.array([0,-.06 if not corrida else -.25,-.04]));n=un(np.array([-g_,.10,0]))
                if corrida: n=un(np.array([-g_,0,-.25]))
                st['mao'][q]=(w,f2,n,pol,GRIP if q=='r' else (SOLTA if not corrida else (.4,.55,.62,.68,.72)))
        R,Pj=pose(st);OR[f_]=R
    return OR,OP
def parado(N=80):
    OR=np.zeros((N,NB,3,3));OP=np.zeros((N,3))
    for f in range(N):
        t=f/N*2*np.pi;st=st0();b=np.sin(2*t);sw=np.sin(t);ph=HD[BI['pelvis']];st['pel']=ph+np.array([.010*sw,.004*np.cos(t),-.016-.002*abs(sw)]);st['Rp']=rot([0,1,0],.012*sw)@rot([1,0,0],.02);st['esp']=(.045+.012*b,.02*np.cos(t),-.02*sw)
        st['pe']={'l':(np.array([.105,HD[BI['foot_l']][1]-.02,ANK]),rot([0,0,1],.16),0,FW0+np.array([.15,0,0])),'r':(np.array([-.112,HD[BI['foot_l']][1]+.035,ANK]),rot([0,0,1],-.24),0,FW0-np.array([.2,0,0]))}
        for q in'lr': g_=1 if q=='l' else -1;st['mao'][q]=(np.array([g_*(.262+.002*b)+.006*sw,-.045+.004*np.cos(t+q.count('l')),.892+.003*b]),un(np.array([-g_*.02,-.20,-1])),un(np.array([-g_,.16 if q=='l' else .05,0])),np.array([g_*.35,1,0.]),GRIP if q=='r' else SOLTA)
        OR[f],_=pose(st);OP[f]=st['pel']
    return OR,OP
def agachar(N,anda=False,passo=.45):
    """agachado: parado (respira) ou andando (2 passos por ciclo)"""
    OR=np.zeros((N,NB,3,3));OP=np.zeros((N,3));ph=HD[BI['pelvis']];DESCE=.40;L=2*passo*.6
    for f in range(N):
        t=f/N;st=st0();w2=2*np.pi*t
        if anda:
            pe={};bobz=0
            for q,o in(('l',0.),('r',.5)):
                g_=1 if q=='l' else -1;u=(t+o)%1
                if u<.6: y=-L/2+L*(u/.6);zz=0;tp=0;ang=0
                else: v=(u-.6)/.4;y=L/2-L*(.5-.5*np.cos(np.pi*v));zz=.075*np.sin(np.pi*v)**1.2;tp=-.25*np.sin(np.pi*v);ang=0
                pe[q]=(np.array([g_*.125,HD[BI['foot_l']][1]+y,ANK+zz]),rot([0,0,1],g_*.16),tp*0,un(np.array([g_*.30,-1,0])))
            st['pe']=pe;sw=np.sin(w2);bobz=.012*np.cos(2*w2)
            st['pel']=ph+np.array([.018*sw,.0,-DESCE+bobz]);st['Rp']=rot([0,0,1],-.06*sw)@rot([1,0,0],.26);st['esp']=(.30,.08*sw,-.03*sw);b={'l':-np.cos(w2),'r':np.cos(w2)}
        else:
            b_=np.sin(2*w2);sw=np.sin(w2);st['pel']=ph+np.array([.006*sw,.0,-DESCE-.004-.003*b_]);st['Rp']=rot([1,0,0],.26);st['esp']=(.30+.010*b_,.015*np.cos(w2),-.01*sw)
            st['pe']={'l':(np.array([.13,HD[BI['foot_l']][1]-.06,ANK]),rot([0,0,1],.22),0,un(np.array([.35,-1,0]))),'r':(np.array([-.14,HD[BI['foot_l']][1]+.07,ANK]),rot([0,0,1],-.26),0,un(np.array([-.35,-1,0])))};b={'l':0.,'r':0.}
        for it in range(3):
            R,Pj=pose(st)
            for q in'lr':
                g_=1 if q=='l' else -1;kn=Pj[BI['calf_'+q]];w=np.array([g_*.19,kn[1]-.15+.05*b[q],kn[2]+.03+.012*b[q]])
                fd=un(w-Pj[BI['lowerarm_'+q]]);f2=un(fd+np.array([0,-.10,-.25]));n=un(np.array([-g_,.10,0]));pol=un(np.array([g_*.6,.6,-.2]))
                st['mao'][q]=(w,f2,n,pol,GRIP if q=='r' else SOLTA)
        R,Pj=pose(st);OR[f]=R;OP[f]=st['pel']
        if f==0:
            olho=Pj[BI['head']]+(np.array([0,-.128,1.637])-HD[BI['head']]);print('agachado' if anda else 'agacha','olho z',olho.round(3),'joelho l',Pj[BI['calf_l']].round(3))
    return OR,OP
if __name__=='__main__':
    D={}
    for n,(R,P) in dict(parado=parado(96),anda=cic('008/08_01',.66,44,braco=.55)).items():
        q=Ro.from_matrix(R.reshape(-1,3,3)).as_quat().reshape(len(R),NB,4);D[n+'_Q']=q.astype(np.float32);D[n+'_P']=P.astype(np.float32);print(n,len(q),'quadril z',P[:,2].min().round(3),P[:,2].max().round(3))
    np.savez('out/ciclos_ray.npz',**D)
