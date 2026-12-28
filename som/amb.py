# ambientes de fundo e laços posicionais
from u import *
def grãos(n,dens,lo,hi,dur=(.004,.03),amp=1.,est=True,seed=0):
    """chiado de folhas: graos curtos de ruido, densidade variavel"""
    r=np.random.default_rng(seed);o=np.zeros((n,2));t=0.;base=bp(r.standard_normal(SR*3),lo,hi,2)
    cs=np.cumsum(dens)/SR;k=0;tot=cs[-1];m=int(tot)
    tempos=np.searchsorted(cs,np.sort(r.random(m)*tot))
    for i in tempos:
        d=int(r.uniform(*dur)*SR);s=r.integers(0,len(base)-d);g=base[s:s+d]*np.hanning(d)*r.lognormal(0,.6)*amp;p=r.uniform(-1,1) if est else 0
        e=min(n,i+d);o[i:e,0]+=g[:e-i]*(1-p)*.7;o[i:e,1]+=g[:e-i]*(1+p)*.7
    return o
def grilo(n,f0,taxa,pulsos,dist,seed):
    """grilo de campo: trinado de pulsos em ~f0, lento por causa do frio"""
    r=np.random.default_rng(seed);o=np.zeros(n);tt=np.arange(int(.025*SR))/SR;per=1/taxa;i=r.integers(0,int(per*SR))
    while i<n-SR:
        if r.random()<.92:
            for p in range(pulsos):
                f=f0*(1+r.normal(0,.004));s=np.sin(2*np.pi*f*tt+r.random()*6)*np.sin(np.pi*np.clip(tt/.016,0,1))**2*(tt<.016);s+=.25*np.sin(4*np.pi*f*tt)*np.sin(np.pi*np.clip(tt/.016,0,1))**2*(tt<.016);coloca(o,s*(.8+.2*r.random()),i+int(p*.024*SR))
        i+=int(per*SR*(1+r.normal(0,.05)))
    o=lp(o,9000*np.exp(-dist/80)+1500,2);return o/(1+dist*.08)
if __name__=='__main__':
    D=96;n=int(D*SR)
    # ---------------- noite la fora: vento na mata, folhas, estrada longe, grilos esparsos (noite fria)
    raj=suave(n,.06,0.,1.,4);raj=.06+.94*raj**2.4;raj2=suave(n,.3,.55,1.,3);G=raj*raj2
    v=np.stack([pink(n),pink(n)],1);v=bp(v,70,1400,2);vl=v*(G**1.2)[:,None]*1.1;vh=bp(np.stack([pink(n),pink(n)],1),400,3200,2)*(G**2)[:,None]*.5
    # folhas: chiado continuo e suave que sobe com a rajada (sem graos/estalos)
    fh=bp(np.stack([pink(n),pink(n)],1),1500,7000,2);am=lp(np.abs(wn(n)),14,2);am=am/np.percentile(am,90);fol=fh*(G**1.6)[:,None]*(.55+.45*np.clip(am,0,1.5))[:,None]*.55
    est=lp(np.stack([brown(n),brown(n)],1),160,2)*.35*(1+.15*suave(n,.03)[:,None])
    W=ld('ext/fc/A/ambience - woods near suburbs.wav',mono=False);W=lp(W,2600,4);W=np.tile(W,(int(n/len(W))+2,1))[:n];W=W/rms(W)*rms(vl)*.35
    noite=vl+vh+fol+est+W;noite=hp(noite,35,2);noite=loop(noite,4);salva('amb_noite',noite,alvo=-30,kbps=128)
    # ---------------- dentro da loja: ar do duto, zumbido da rede 60 Hz bem baixo, presenca do predio
    tt=np.arange(n)/SR;ar=bp(np.stack([pink(n),pink(n)],1),90,1800,2)*(1+.08*suave(n,.1)[:,None]);
    hum=sum(a*np.sin(2*np.pi*f*tt+np.random.rand()*6) for f,a in((60,.4),(120,1.),(180,.35),(240,.25),(360,.12),(480,.06)))*.010*(1+.1*suave(n,.2))
    pres=lp(np.stack([brown(n),brown(n)],1),120,2)*.6
    loja=ar+pres+np.stack([hum,hum*.92],1);loja=hp(loja,30,2);loja=loop(loja,4);salva('amb_loja',loja,alvo=-38,kbps=96)
    # ---------------- fundos (corredor/estoque): ventilacao mais grave, tubulacao
    duto=bp(np.stack([pink(n),pink(n)],1),50,700,2)*(1+.25*suave(n,.15)[:,None])+np.stack([hum,hum],1)*.6;duto=loop(duto,4);salva('amb_fundos',duto,alvo=-36,kbps=96)
    CF=ld('ext/fc/C/cold storage fan.wav');salva('lp_camara',loop(hp(CF,40,2),2.),alvo=-24)
    VH=ld('ext/fc/V/ventilation hum.wav');salva('lp_vent',loop(np.tile(VH,4),1.5),alvo=-28)
    # ---------------- lacos posicionais (mono) --------------------------------------------------------
    D=30;n=int(D*SR);tt=np.arange(n)/SR
    # reator de lampada fluorescente: 120 Hz e harmonicos tremidos + tique de partida
    b=sum(a*np.sin(2*np.pi*f*tt*(1+.0004*np.sin(tt*.7))+k) for k,(f,a) in enumerate(((120,1.),(240,.55),(360,.42),(480,.20),(600,.17),(720,.10),(960,.07),(1200,.05),(1440,.04))))
    zz=bp(wn(n),2500,9000)*(.3+.7*(np.sin(2*np.pi*120*tt)>.6))*.08;fl=(b*.20+zz)*(1+.12*suave(n,2.,0,1))
    for i in range(6): coloca(fl,bp(wn(int(.006*SR)),1500,7000)*.4*np.hanning(int(.006*SR)),R.integers(0,n-SR))
    salva('lp_fluor',loop(fl,1.5),alvo=-26)
    # geladeira: compressor (motor + pistao) + ventoinha do condensador
    mot=sum(a*np.sin(2*np.pi*f*tt+k) for k,(f,a) in enumerate(((58.6,.5),(117.2,1.),(175.8,.4),(234.4,.3),(351.6,.15))))
    pis=np.clip(np.sin(2*np.pi*29.3*tt),0,1)**8;pis=bp(wn(n)*pis,150,900)*.6+res(pis,420,8)*.03
    vent=bp(pink(n),120,2400,2)*.8+sum(.25*np.sin(2*np.pi*f*tt) for f in(66,132,198))*.4;gel=mot*.25+pis+vent*.6;gel*=(1+.05*suave(n,.3));salva('lp_gela',loop(gel,1.5),alvo=-24)
    # neon do letreiro: transformador + chiado de alta tensao
    nb=sum(a*np.sin(2*np.pi*f*tt+k) for k,(f,a) in enumerate(((120,1.),(240,.7),(360,.35),(480,.3),(720,.15))))*.15;cr=lp(hp(wn(n),3000,2),9000,2)*.008*(1+2*(suave(n,3.)>.8))
    for i in range(40): coloca(cr,bp(wn(int(.002*SR)),2000,7000)*.12,R.integers(0,n))
    salva('lp_neon',loop(nb+cr,1.5),alvo=-28)
    # lampadas da marquise (vapor metalico): zumbido grave e chiado leve
    mh=sum(a*np.sin(2*np.pi*f*tt+k) for k,(f,a) in enumerate(((120,1.),(240,.3),(360,.5),(600,.12))))*.15+bp(pink(n),800,5000)*.04;salva('lp_marq',loop(mh*(1+.08*suave(n,.5)),1.5),alvo=-28)
    # maquina de gelo: motor + agua
    ag=bp(pink(n),600,5000,2)*suave(n,1.5,.3,1.)*.3;ic=mot*.15+bp(pink(n),80,400)*.4+ag;salva('lp_gelo',loop(ic,1.5),alvo=-28)
