# carro do cliente (V8 cansado de 1980 e poucos), pneus no asfalto molhado, portas, bomba de combustivel
from u import *
K='ext/ken/kenney_impactsounds/Audio/';RP='ext/ken/kenney_rpgaudio/Audio/'
k=lambda n:ld(K+n+'.ogg');rp=lambda n:ld(RP+n+'.ogg')
r=np.random.default_rng(8)
ORD=[0,7,3,2,5,4,6,1]     # ordem de ignicao 1-8-4-3-6-5-7-2 (cross-plane): banco esquerdo 0-3, direito 4-7
def pop(seed,rpm):
    rr=np.random.default_rng(seed);L=int(.06*SR);tt=np.arange(L)/SR;k=np.zeros(L)
    for f,a,d in((95*rr.uniform(.92,1.08),1.,.022),(210*rr.uniform(.9,1.1),.7,.013),(430*rr.uniform(.9,1.1),.45,.008),(820*rr.uniform(.9,1.1),.22,.005),(1500,.10,.003)):
        k+=a*np.sin(2*np.pi*f*tt+rr.random()*6)*np.exp(-tt/d)
    k+=bp(rr.standard_normal(L),150,1600,2)*np.exp(-tt/.006)*.8;k*=1-np.exp(-tt/.0004);return k
def motor(rpm,dur,carga=.5,seed=0):
    rr=np.random.default_rng(seed);n=int(dur*SR);ciclo=120/rpm;imp=[np.zeros(n) for _ in range(3)]
    cyl_g=rr.uniform(.75,1.15,8);cyl_t=rr.normal(0,.004,8);ks=[pop(seed*10+i,rpm) for i in range(3)];t=0.
    while t<dur:
        for j,c in enumerate(ORD):
            tt=t+j*ciclo/8+cyl_t[c]*ciclo+rr.normal(0,.002 if rpm<900 else .0008)*ciclo;idx=int(tt*SR)
            if 0<=idx<n: imp[c%3][idx]+=cyl_g[c]*rr.lognormal(0,.14 if rpm<900 else .07)
        t+=ciclo
    e=sum(ss.fftconvolve(imp[i],ks[i])[:n] for i in range(3))
    # carga: mais forca e mais brilho; abafador corta o agudo
    e=lp(e,1500+rpm*.4+carga*900,2);e=e/np.abs(e).max();e=sat(e*(1.2+carga),1.)
    env=np.convolve(np.abs(e),np.ones(240)/240,'same');adm=bp(rr.standard_normal(n),250,2500,2)*env*(.10+carga*.25)
    mec=bp(rr.standard_normal(n),1500,6000,2)*.015*(rpm/1000)**.8;tt=np.arange(n)/SR
    whine=np.sin(2*np.pi*rpm/60*3.1*tt)*.006*(rpm/1500)
    y=hp(e,30,2)+adm+mec+whine;y=peq(y,180,2.,1.);return y
def rodas(d):
    n=int(d*SR);a=bp(pink(n),300,7000,2)*(1+.3*suave(n,4.))+hp(wn(n),2500,2)*.6*suave(n,1.5,.4,1.)**2;sp=np.zeros(n)
    for i in r.integers(0,n,int(d*35)): L=int(r.uniform(.01,.05)*SR);sp[i:i+L]+=bp(wn(L),1500,8000)*np.hanning(L)*r.lognormal(-1,.6)
    ro=lp(brown(n),180,2)*.8;return a*.5+sp[:n]+ro
def baque(dur,f,q,ganho):
    tt=t(dur);return sum(g*np.sin(2*np.pi*f*m*tt+r.random())*np.exp(-tt*(18+m*14)) for m,g in((1,1.),(1.47,.5),(2.31,.3),(3.2,.15)))*ganho
if __name__=='__main__':
    # lacos de motor por rotacao (estereo leve, o escape e o capo)
    for rpm in(650,1100,1700,2500,3400):
        x=motor(rpm,6.,.5,rpm);x=loop(x,1.);salva('car_m%d'%rpm,x,alvo=-20,kbps=80)
    salva('car_rodas',loop(rodas(8),1.5),alvo=-22,kbps=80)
    # portas do carro
    for v in range(3):
        b=mix(baque(.5,92+v*9,4,1.),lp(k('impactSoft_heavy_00%d'%v),900)*.9,k('impactMetal_light_00%d'%v)*.35,np.r_[np.zeros(int(.012*SR)),hp(k('impactGlass_light_00%d'%v),2000)*.18])
        x=mix(b,np.r_[np.zeros(int(.003*SR)),rp('metalLatch')*.6]);salva('car_bate%d'%v,x,alvo=-16)
    salva('car_trinco',mix(rp('metalClick')*.8,np.r_[np.zeros(int(.07*SR)),lp(k('impactSoft_medium_001'),1500)*.5]),alvo=-24)
    cr=rp('creak2');salva('car_range',cut(bp(cr,250,4000),.9,.15),alvo=-30)
    # partida: motor de arranque girando, compressoes, pega e acelera
    n=int(1.9*SR);tt=np.arange(n)/SR;cr_=(np.sin(2*np.pi*13.5*tt)>0).astype(float);w=sum(a*np.sin(2*np.pi*f*tt*(1+.04*np.sin(2*np.pi*13.5*tt))) for f,a in((210,1.),(420,.5),(630,.25)))*(1-.35*cr_)*.25
    st=(w+bp(wn(n),500,4000)*.15*(1+cr_))*np.clip(tt/.05,0,1)*np.clip((.85-tt)/.05,0,1);eng=motor(1400,1.9,.9,5);e2=eng*np.clip((tt-.8)/.06,0,1)*np.exp(-np.clip(tt-1.15,0,9)*2.2)*1.3
    salva('car_partida',st+e2,alvo=-17)
    # desliga: motor morre num solavanco, depois o escapamento tiquetaqueando ao esfriar
    n=int(6*SR);tt=np.arange(n)/SR;y=motor(650,6,.2,9)*np.exp(-np.clip(tt-.05,0,9)*9)*1.2;y+=baque(.4,40,3,.4)[:n] if False else 0
    for q in range(9): i=int((1.2+q*q*.06+r.random()*.3)*SR);L=int(.02*SR);coloca(y,hp(k('impactMetal_light_00%d'%(q%5)),2500)[:L*3]*.08,i)
    salva('car_desliga',y,alvo=-24)
    salva('car_marcha',lp(mix(baque(.3,70,3,1.),k('impactMetal_medium_002')*.15),1500),alvo=-26)
    salva('car_chave',hp(rp('metalClick'),900)*.6,alvo=-30)
    # buzina dupla: diafragma eletromecanico (rico em harmonicos, chiado)
    n=int(.62*SR);tt=np.arange(n)/SR;h=np.zeros(n)
    for f0 in(352,441):
        fase=2*np.pi*f0*tt*(1+.002*np.sin(2*np.pi*31*tt));q=np.sign(np.sin(fase))*np.abs(np.sin(fase))**.35;h+=q
    h=res(h,1200,3,.6)+res(h,2400,4,.35)+bp(h,300,4000)*.4;h*=np.clip(tt/.012,0,1)*np.clip((.6-tt)/.04,0,1);salva('car_buzina',lp(sat(h*.8,1.3),5000),alvo=-14)
    # bomba e bico de combustivel
    salva('car_tampa',mix(k('impactPlate_light_001')*.5,np.r_[np.zeros(int(.02*SR)),rp('metalClick')*.4]),alvo=-28)
    salva('car_tampaf',mix(k('impactPlate_medium_002')*.6,k('impactSoft_medium_000')*.4),alvo=-26)
    y=np.zeros(int(.5*SR))
    for i in range(7): coloca(y,hp(rp('metalClick'),1800)[:int(.03*SR)]*.4*r.uniform(.6,1),int(i*.055*SR))
    salva('car_rosca',y,alvo=-30)
    salva('car_tira',mix(k('impactMetal_light_002')*.5,np.r_[np.zeros(int(.08*SR)),k('impactPlate_light_000')*.35]),alvo=-23)
    salva('car_pendura',mix(k('impactMetal_medium_000')*.6,np.r_[np.zeros(int(.12*SR)),k('impactMetal_light_004')*.3]),alvo=-22)
    salva('car_encaixa',mix(k('impactMetal_light_003')*.55,np.r_[np.zeros(int(.06*SR)),k('impactPlate_light_002')*.3]),alvo=-25)
    salva('car_trava',hp(k('impactMetal_light_001'),1500)[:int(.15*SR)]*.6,alvo=-28)
    salva('car_corta',mix(k('impactMetal_medium_003')*.5,baque(.2,150,4,.4)),alvo=-22)
    n=int(8*SR);tt=np.arange(n)/SR;bm=sum(a*np.sin(2*np.pi*f*tt+f) for f,a in((117,1.),(234,.6),(351,.3),(468,.15)))*.2+bp(pink(n),200,2500)*.25;salva('car_bomba',loop(bm,1),alvo=-26)
    fx=bp(pink(n),250,2600,2)*(1+.6*suave(n,6.,0,1))+np.sum([res(wn(n)*(suave(n,3.)>.55),f,10,.03) for f in(420,610,880)],0)+lp(brown(n),300)*.4;salva('car_fluxo',loop(fx,1),alvo=-26)
    # bipe do contador da bomba (anos 90) e scanner/caixa registradora
    bip=lambda f,d:np.sin(2*np.pi*f*t(d))*np.clip(t(d)/.003,0,1)*np.clip((d-t(d))/.006,0,1)
    salva('ui_bip',np.sign(bip(1320,.09))*.3*np.abs(bip(1320,.09))**.3+bip(1320,.09)*.4,alvo=-24)
    salva('ui_tecla',mix(hp(k('impactPlate_light_003'),1500)*.4,bip(1870,.05)*.15),alvo=-28)
    salva('ui_ok',np.r_[bip(1320,.1),np.zeros(int(.05*SR)),bip(1760,.2)]*.5,alvo=-24)
    salva('ui_passa',np.r_[np.zeros(int(.02*SR)),bip(2900,.07)*.6],alvo=-26)
