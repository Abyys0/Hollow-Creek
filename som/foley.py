# passos, portas, acontecimentos de terror, telefone, sinos
from u import *
import pedalboard as pb
K='ext/ken/kenney_impactsounds/Audio/';RP='ext/ken/kenney_rpgaudio/Audio/'
k=lambda n:ld(K+n+'.ogg');rp=lambda n:ld(RP+n+'.ogg')
r=np.random.default_rng(21)
def tom(x,semi): return pb.Pedalboard([pb.PitchShift(semitones=semi)])(x.astype(np.float32)[None],SR)[0].astype(np.float64) if semi else x
def vel(x,f):
    """muda velocidade (tom e duracao juntos, como fita)"""
    n=int(len(x)/f);return np.interp(np.arange(n)*f,np.arange(len(x)),x)
def apara(x,lim=.002):
    a=np.abs(x);i=np.argmax(a>lim*a.max());j=len(x)-np.argmax(a[::-1]>lim*a.max());y=x[max(0,i-48):j].copy();y[-min(len(y),480):]*=np.linspace(1,0,min(len(y),480));return y
def gota(f0=None):
    f0=f0 or r.uniform(700,1500);L=int(.05*SR);tt=np.arange(L)/SR;f=f0*(1+tt*28);y=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt/.009)*(1-np.exp(-tt/.0005));return y
def agua(d=.25,dens=1.):
    n=int(d*SR);y=bp(wn(n),900,7000,2)*np.exp(-np.arange(n)/(.03*SR))*.5
    for i in range(int(r.integers(2,6)*dens)): coloca(y,gota(r.uniform(900,2600))*r.uniform(.1,.35),int(r.uniform(.005,.12)*SR))
    return y
def folhas(d=.3,dens=1.):
    n=int(d*SR);y=np.zeros(n)
    for i in range(int(60*dens)): L=int(r.uniform(.002,.012)*SR);i0=int(abs(r.normal(.04,.05))*SR);coloca(y,bp(wn(L),1200,9000)*np.hanning(L)*r.lognormal(-1,.5),i0)
    return y
if __name__=='__main__':
    # ------------------------------------------------ passos do protagonista (tenis de lona com sola de borracha)
    conc=[apara(k('footstep_concrete_00%d'%i)) for i in range(5)];wood=[apara(k('footstep_wood_00%d'%i)) for i in range(5)];carp=[apara(k('footstep_carpet_00%d'%i)) for i in range(5)];gras=[apara(k('footstep_grass_00%d'%i)) for i in range(5)]
    for i in range(6):
        c=conc[i%5];w=wood[(i+2)%5]
        piso=hp(mix(tom(c,1.5+r.normal(0,.6))*.8,hp(tom(w,3),1200)*.25),110,2);piso=peq(piso,3200,3,1.2)
        salva('pe_piso%d'%i,piso,alvo=-24)
        salva('pe_azul%d'%i,peq(hp(tom(c,2.5+r.normal(0,.5)),200,2),4200,5,1.5),alvo=-23)
        cc=mix(tom(c,-1+r.normal(0,.5)),bp(wn(int(.08*SR)),2500,8000)*np.exp(-np.arange(int(.08*SR))/(.015*SR))*.08);salva('pe_conc%d'%i,hp(cc,70,2),alvo=-23)
        salva('pe_tapete%d'%i,lp(tom(carp[i%5],-1),4500),alvo=-29)
        # chapinhado sem gotas: so o contorno do respingo gravado, aplicado em ruido (nenhum tom de gota sobra)
        sp=ld('ext/fc/W/water splashing small %d.wav'%(9,20,13,16,7,1)[i]);sp=apara(sp,.03)[:int(.30*SR)];en=np.sqrt(lp(sp**2,35,2).clip(0));n_=len(sp)
        ns=bp(r.standard_normal(n_),350,5200,2)*.8+bp(r.standard_normal(n_),1500,7000,2)*.35;sp=ns*en;k_=min(n_,int(.09*SR));sp[-k_:]*=np.linspace(1,0,k_)**2
        ch=np.zeros(int(.06*SR));ch[:]=bp(r.standard_normal(len(ch)),500,4000,2)*np.exp(-np.arange(len(ch))/(.012*SR));sp=mix(sp,ch*np.abs(sp).max()*1.4)
        a=mix(lp(tom(c,-2+r.normal(0,.5)),3200)*.75,sp/(np.abs(sp).max()+1e-9)*np.abs(c).max()*.32);salva('pe_asf%d'%i,hp(a,60,2),alvo=-24)
        g=mix(gras[i%5],folhas(.3,1.3)*.6);
        if i%3==0: coloca(g,hp(k('impactWood_light_00%d'%(i%5)),2500)[:int(.06*SR)]*.25,int(.03*SR))
        salva('pe_mata%d'%i,g,alvo=-25)
    # rangido de tenis no piso (de vez em quando)
    for i in range(3):
        d=r.uniform(.09,.16);n=int(d*SR);tt=np.arange(n)/SR;f=np.cumsum(r.uniform(900,1500)+r.uniform(-300,500)*tt/d+80*np.sin(2*np.pi*35*tt))/SR
        sq=sum(a*np.sin(2*np.pi*h*f) for h,a in((1,1.),(2,.5),(3,.3),(4,.15)))*np.sin(np.pi*tt/d)**.5*(1+.5*np.sin(2*np.pi*70*tt));salva('pe_range%d'%i,bp(sq,600,7000),alvo=-30)
    for i in range(4): salva('pe_roupa%d'%i,hp(rp('cloth%d'%(i+1)),300),alvo=-34)
    # ------------------------------------------------ portas
    # porta automatica de vidro: motor de engrenagem, trilho, batente de borracha, vidro tremendo
    for nome,arq in(('auto_abre','S/sliding door large open 1.wav'),('auto_fecha','S/sliding door large close 1.wav')):
        x=apara(ld('ext/fc/'+arq),.01);x=hp(x,70,2);x=peq(x,3500,-3,1.)
        # encurta pelo meio (a porta do jogo leva ~1 s): comeco + fim com o batente, emenda cruzada
        pk=np.argmax(np.abs(x)) if nome=='auto_fecha' else len(x)-int(.35*SR);a_=int(.40*SR);b_=max(a_+int(.1*SR),pk-int(.45*SR));k_=int(.08*SR);w_=np.linspace(0,1,k_)
        x=np.r_[x[:a_-k_],x[a_-k_:a_]*(1-w_)+x[b_:b_+k_]*w_,x[b_+k_:]];salva('porta_'+nome,x,alvo=-21)
    # sino de porta de loja (barras metalicas golpeadas: ding-dong)
    def barra(f0,d=2.4,g=1.):
        tt=t(d);return sum(a*np.sin(2*np.pi*f0*m*tt+r.random())*np.exp(-tt*(1.4+m*1.8)) for m,a in((1,1.),(2.756,.42),(5.404,.18),(8.933,.06)))*(1-np.exp(-tt/.0008))*g
    ch=np.zeros(int(3.4*SR));coloca(ch,barra(659.3),0);coloca(ch,barra(523.3,2.8),int(.52*SR));coloca(ch,hp(k('impactMetal_light_002'),2000)*.05,0);coloca(ch,hp(k('impactMetal_light_004'),2000)*.05,int(.52*SR))
    salva('porta_sino',ch,alvo=-20)
    # madeira (banheiro, escritorio, funcionarios)
    for i,(a,c) in enumerate(((1,2),(2,1),(1,3))):
        o=mix(rp('doorOpen_%d'%a),np.r_[np.zeros(int(.15*SR)),bp(tom(rp('creak%d'%c),-3),200,4000)*.35]);salva('porta_mad_abre%d'%i,o,alvo=-22)
    for i in range(4): salva('porta_mad_fecha%d'%i,mix(rp('doorClose_%d'%(i+1)),np.r_[np.zeros(int(.02*SR)),rp('metalLatch')*.35]),alvo=-20)
    # camara fria: trinco pesado, vedacao que solta o ar, dobradica grave
    n=int(1.6*SR);ab=np.zeros(n);coloca(ab,tom(rp('metalLatch'),-4)*.9,0);ps=bp(wn(int(.5*SR)),150,2500)*np.exp(-np.arange(int(.5*SR))/(.09*SR))*.5;coloca(ab,ps,int(.12*SR));coloca(ab,bp(tom(rp('creak3'),-6),150,2500)*.3,int(.25*SR));salva('porta_cam_abre',ab,alvo=-21)
    n=int(1.8*SR);fe=np.zeros(n);coloca(fe,lp(k('impactSoft_heavy_002'),1200)*1.,0);coloca(fe,tom(k('impactMetal_heavy_001'),-5)*.25,30);coloca(fe,bp(wn(int(.25*SR)),200,1800)*np.exp(-np.arange(int(.25*SR))/(.04*SR))*.25,40);coloca(fe,tom(rp('metalLatch'),-3)*.6,int(.09*SR));salva('porta_cam_fecha',fe,alvo=-18)
    # porta de metal dos fundos (barra antipanico)
    n=int(1.4*SR);ab=np.zeros(n);coloca(ab,k('impactMetal_heavy_003')*.7,0);coloca(ab,tom(rp('metalLatch'),-2)*.6,int(.03*SR));coloca(ab,bp(tom(rp('creak1'),-5),150,3000)*.3,int(.2*SR));salva('porta_met_abre',ab,alvo=-20)
    n=int(1.6*SR);fe=np.zeros(n);coloca(fe,k('impactMetal_heavy_000')*.8,0);coloca(fe,lp(k('impactSoft_heavy_004'),900)*.8,0);coloca(fe,rp('metalLatch')*.5,int(.04*SR));salva('porta_met_fecha',fe,alvo=-17)
    # ------------------------------------------------ acontecimentos (terror)
    def quique(base,n_,t0=0.,dec=.62,gap=.21,semi=0):
        n=int(2.8*SR);y=np.zeros(n);g=1.;tt=t0
        for q in range(n_): coloca(y,tom(base[q%len(base)],semi+r.normal(0,.6))*g,int(tt*SR));tt+=gap*(dec**q)*r.uniform(.85,1.15)+.015;g*=dec*r.uniform(.85,1.1)
        return y
    tin=[k('impactTin_medium_00%d'%i) for i in range(5)];gl=[k('impactGlass_light_00%d'%i) for i in range(5)]
    for v in range(3):
        y=quique(tin,7,semi=r.uniform(-2,2));rl=bp(wn(int(2*SR)),1500,5000)*np.exp(-np.arange(int(2*SR))/(.6*SR))*np.abs(np.sin(np.arange(int(2*SR))/SR*2*np.pi*7))*.04;coloca(y,rl,int(.9*SR));salva('ev_lata%d'%v,y,alvo=-20)
    for v in range(2): salva('ev_garrafa%d'%v,quique(gl,6,dec=.55,gap=.16,semi=-3+v*2),alvo=-22)
    for v in range(3): salva('ev_caixa%d'%v,mix(lp(k('impactSoft_heavy_00%d'%(v+1)),1500),k('impactPlank_medium_00%d'%v)*.4),alvo=-19)
    # passos no forro (alguem andando em cima)
    for v in range(2):
        y=np.zeros(int(4.5*SR));tt=.1
        for q in range(r.integers(3,6)): coloca(y,lp(tom(k('impactSoft_heavy_00%d'%(q%5)),-7),420)*r.uniform(.6,1),int(tt*SR));coloca(y,lp(tom(k('impactPlank_medium_00%d'%(q%5)),-9),600)*.25,int(tt*SR)+90);tt+=r.uniform(.55,.95)
        salva('ev_teto%d'%v,y,alvo=-24)
    # batidas na tubulacao de ar
    for v in range(3):
        y=np.zeros(int(3*SR));tt=0.
        for q in range(r.integers(2,5)): coloca(y,tom(k('impactMetal_medium_00%d'%((q+v)%5)),-4+r.normal(0,1))*r.uniform(.5,1),int(tt*SR));tt+=r.uniform(.12,.5)
        y=y+.35*ss.lfilter([1],np.r_[1,np.zeros(int(.0042*SR)-1),-.6],y);salva('ev_duto%d'%v,lp(y,3500),alvo=-22)
    for v in range(3): salva('ev_range%d'%v,bp(vel(rp('creak%d'%(v+1)),.55+.1*v),90,3000),alvo=-26)
    salva('ev_porta_longe',lp(mix(rp('doorClose_4'),k('impactSoft_heavy_000')*.6),2200),alvo=-22)
    # pingos
    for v in range(6): salva('ev_pingo%d'%v,mix(gota(),np.r_[np.zeros(int(.03*SR)),gota()*.25]),alvo=-30)
    # lampada estalando
    for v in range(2):
        y=np.zeros(int(1.2*SR))
        for q in range(r.integers(3,7)): L=int(r.uniform(.003,.02)*SR);coloca(y,bp(wn(L),800,9000)*np.hanning(L)*r.uniform(.3,1),int(r.uniform(0,1)*SR))
        y+=np.sin(2*np.pi*120*t(1.2))*.05*(suave(len(y),12.)>.6);salva('ev_zap%d'%v,y,alvo=-26)
    # gelo caindo na maquina
    y=np.zeros(int(1.6*SR))
    for q in range(26): coloca(y,lp(tom(gl[q%5],r.uniform(-8,-3)),5000)*r.lognormal(-1,.5),int(abs(r.normal(.25,.25))*SR))
    salva('ev_gelo',y,alvo=-26)
    # ------------------------------------------------ la fora
    # trem de carga longe: buzina de 5 notas, padrao de cruzamento (longo, longo, curto, longo)
    def buzina_trem(d):
        tt=t(d);y=np.zeros(len(tt));env=np.clip(tt/.15,0,1)*np.clip((d-tt)/.25,0,1)
        for f in(311.1,370.,415.3,493.9,554.4):
            fs=f*(1+.0025*np.sin(2*np.pi*.9*tt+f));ph=2*np.cumsum(np.pi*fs)/SR;y+=np.sign(np.sin(ph))*np.abs(np.sin(ph))**.6
        y=res(y,900,1.5)+res(y,1800,2,.5)+y*.3;return y*env
    seq=[(0,2.6),(3.2,2.4),(6.2,.9),(7.6,3.4)];n=int(19*SR);tr=np.zeros(n)
    for a,d in seq: coloca(tr,buzina_trem(d),int((a+1)*SR))
    tt=np.arange(n)/SR;dop=1+.012*np.tanh((tt-8)/4)*-1;p=np.cumsum(dop);p=p[p<n-1];tr=np.interp(p,np.arange(n),tr);tr=lp(tr,1300,2)*.5
    rumor=lp(brown(len(tr)),120,2)*suave(len(tr),.08,.2,1)*1.5;salva('ev_trem',mix(tr,rumor),alvo=-28)
    # coruja (grande-coruja-cornuda): hoo h'hoo hoo hoo
    def hoo(d,f0):
        tt=t(d);f=f0*(1+.06*np.sin(np.pi*tt/d))*(1-.04*tt/d);ph=2*np.pi*np.cumsum(f)/SR;y=(np.sin(ph)+.18*np.sin(2*ph)+.05*np.sin(3*ph))*np.sin(np.pi*np.clip(tt/d,0,1))**1.5;return y+bp(wn(len(tt)),200,900)*.02
    for v in range(2):
        y=np.zeros(int(3.2*SR));f0=r.uniform(300,340);tt=.1
        for d,gp in((.32,.22),(.16,.08),(.45,.35),(.4,.35),(.4,0)): coloca(y,hoo(d,f0),int(tt*SR));tt+=d+gp
        salva('ev_coruja%d'%v,lp(y,1800),alvo=-26)
    # caminhao passando na rodovia longe
    n=int(16*SR);tt=np.arange(n)/SR;g=np.exp(-((tt-8)/3.2)**2);dop=1+.035*np.tanh(-(tt-8)/1.8);f=np.cumsum(38*dop)/SR
    tk=sum(a*np.sin(2*np.pi*h*f) for h,a in((1,1.),(2,.6),(3,.4),(4,.25),(6,.15)))*.3+bp(pink(n),200,3000)*.6;tk=tk*g;tk=lp(tk,700,2)*(1-g)+lp(tk,2200,2)*g;salva('ev_caminhao',estereo(tk,.8),alvo=-27)
    # galho quebrando na mata e passos que param
    for v in range(3):
        y=np.zeros(int(3.5*SR));coloca(y,hp(tom(k('impactWood_light_00%d'%v),r.uniform(-3,2)),900)*.9,int(.05*SR));coloca(y,folhas(.4,2.),int(.04*SR))
        if v>0:
            tt=.7
            for q in range(r.integers(2,4)): coloca(y,mix(lp(gras[q%5],2500),folhas(.3,1.)*.7)*.6,int(tt*SR));tt+=r.uniform(.5,.8)
        salva('ev_galho%d'%v,lp(y,6000),alvo=-24)
    # telefone publico: campainha eletromecanica (dois gongos, 20 golpes/s), 2 s
    def gongo(f0,d):
        tt=t(d);return sum(a*np.sin(2*np.pi*f0*m*tt+r.random())*np.exp(-tt*(6+m*4)) for m,a in((1,1.),(2.03,.5),(2.98,.35),(4.17,.2),(5.4,.12)))
    n=int(2.1*SR);y=np.zeros(n);g1,g2=gongo(1190,.25),gongo(1395,.25)
    for q in range(40): coloca(y,(g1 if q%2 else g2)*r.uniform(.8,1),int(q/20*SR))
    y+=bp(wn(n),2000,8000)*.01*(np.arange(n)<2*SR);salva('tel_toque',y,alvo=-18)
    # clique de menu
    salva('ui_clique',hp(rp('metalClick'),1500)[:int(.08*SR)]*.6,alvo=-30)
