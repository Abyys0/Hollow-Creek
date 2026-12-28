# sons da etapa 1: relogio de ponto, cartao, prancheta, lapis, caixa de papelao, tique do relogio da loja
from u import *
import pedalboard as pb
K = 'ext/ken/kenney_impactsounds/Audio/'; RP = 'ext/ken/kenney_rpgaudio/Audio/'
k = lambda n: ld(K + n + '.ogg'); rp = lambda n: ld(RP + n + '.ogg')
r = np.random.default_rng(14)
def tom(x, semi): return pb.Pedalboard([pb.PitchShift(semitones=semi)])(x.astype(np.float32)[None], SR)[0].astype(np.float64) if semi else x
def vel(x, f): n = int(len(x) / f); return np.interp(np.arange(n) * f, np.arange(len(x)), x)
def apara(x, lim=.002):
    a = np.abs(x); i = np.argmax(a > lim * a.max()); j = len(x) - np.argmax(a[::-1] > lim * a.max()); y = x[max(0, i - 48):j].copy(); y[-min(len(y), 480):] *= np.linspace(1, 0, min(len(y), 480)); return y
def em(x, t0, n=None):
    o = np.zeros(int(t0 * SR) + len(x) if n is None else n); a = int(t0 * SR); o[a:a + len(x)] += x[:len(o) - a]; return o
def sala(x, d=.18, g=.10):
    """reflexo curto de corredor estreito"""
    ir = np.zeros(int(d * SR)); ir[0] = 1
    for i in range(18): ir[int(r.uniform(.004, d) * SR) - 1] += r.normal(0, g) * np.exp(-i / 6)
    return conv(x, ir)
def raspa(d, f0, f1, dens=1., g=1.):
    """grafite no papel: ruido em graos"""
    n = int(d * SR); x = wn(n) * (r.random(n) < .25 * dens); x = bp(x, f0, f1, 2); e = suave(n, 30, .2, 1); return x * e * g

# ---- relogio de ponto: motor puxa o cartao, martelo carimba, sino curto, motor solta
def ponto(seed):
    global r
    r = np.random.default_rng(seed)
    n = int(1.5 * SR); tt = np.arange(n) / SR
    # motorzinho e engrenagens (antes e depois do carimbo)
    mot = np.zeros(n)
    for a, b, f in ((.00, .30, 92), (.62, .92, 88)):
        m = (tt >= a) & (tt < b); u = (tt[m] - a) / (b - a)
        ph = np.cumsum(f * (1 + .25 * u) / SR) * 2 * np.pi
        s = np.sign(np.sin(ph)) * .3 + np.sin(ph * 2) * .3 + np.sin(ph * 7.1) * .12
        s = s * np.sin(np.pi * u) ** .5 * (1 + .4 * np.sin(2 * np.pi * 31 * tt[m]))
        mot[m] += s
    mot = bp(mot, 160, 2600) * .22 + bp(wn(n), 900, 4000) * .02 * ((tt < .3) | ((tt > .62) & (tt < .92)))
    # carimbo: metal pesado + trava + chapa
    c1 = lp(tom(apara(k('impactMetal_heavy_002')), -6), 3500) * .9
    c2 = tom(apara(rp('metalLatch')), -3) * .7
    c3 = lp(apara(k('impactPlate_medium_001')), 2200) * .45
    golpe = mix(em(c1, 0), em(c2, .004), em(c3, .008))
    golpe = sat(golpe * 1.6, 1.4) * .7
    # sino: duas parciais, curto
    tb = np.arange(int(1.0 * SR)) / SR
    sino = (np.sin(2 * np.pi * 1760 * tb) + .5 * np.sin(2 * np.pi * 4420 * tb) + .25 * np.sin(2 * np.pi * 2650 * tb)) * np.exp(-tb * 6.5) * .10
    x = mix(mot, em(golpe, .33, n), em(sino, .36, n))
    x = sala(x, .12, .08)
    return x[:n]
salva('e1_ponto0', ponto(3), alvo=-17)
salva('e1_ponto1', ponto(8), alvo=-17)

# ---- cartao de papelao fino: entrando na fenda, saindo, entrando no bolso do porta-cartoes
def cartao(d, f0, f1, seed, g=1.):
    global r
    r = np.random.default_rng(seed); n = int(d * SR); tt = np.arange(n) / SR
    x = bp(wn(n), f0, f1, 2) * suave(n, 40, .1, 1) * np.sin(np.pi * tt / d) ** .7
    fl = hp(tom(apara(rp('bookFlip%d' % (1 + seed % 3))), 3), 1400)[:n] * .35
    return mix(x * .5, fl) * g
salva('e1_cartao_entra', cartao(.30, 1800, 7000, 1), alvo=-24)
salva('e1_cartao_sai', cartao(.24, 2000, 7500, 2), alvo=-24)
salva('e1_cartao_bolso0', mix(cartao(.18, 1500, 6000, 4), em(hp(apara(k('impactMetal_light_001')), 2000) * .12, .16)), alvo=-26)
salva('e1_cartao_bolso1', mix(cartao(.20, 1500, 6000, 5), em(hp(apara(k('impactMetal_light_003')), 2000) * .12, .17)), alvo=-26)

# ---- prancheta: tira do gancho, pendura, folha mexendo
p0 = mix(hp(tom(apara(rp('metalClick')), -2), 900) * .5, em(lp(tom(apara(k('impactWood_light_001')), 2), 5000) * .6, .03))
salva('e1_prancheta_pega', sala(p0, .1, .06), alvo=-24)
p1 = mix(lp(tom(apara(k('impactPlank_medium_002')), 4), 5000) * .7, em(hp(apara(rp('metalClick')), 1200) * .35, .01))
salva('e1_prancheta_pendura', sala(p1, .1, .06), alvo=-22)
for i, b in enumerate(('bookFlip1', 'bookFlip2', 'bookFlip3')):
    x = hp(tom(apara(rp(b)), 2 + i), 700) * .8
    salva('e1_papel%d' % i, x, alvo=-28)

# ---- lapis: visto (duas riscadas), escrevendo o nome (riscos curtos)
def visto(seed):
    global r
    r = np.random.default_rng(seed)
    a = raspa(.09, 2500, 9000, 1.2); b = raspa(.20, 2200, 8500, 1.0)
    x = mix(em(a, 0), em(b, .12)); return lp(x, 9000) * 1.0
salva('e1_lapis0', visto(1), alvo=-27)
salva('e1_lapis1', visto(2), alvo=-27)
for i in range(4):
    r = np.random.default_rng(30 + i); d = r.uniform(.10, .22)
    salva('e1_escreve%d' % i, raspa(d, 2400, 9000, .9 + .4 * r.random()), alvo=-30)

# ---- caixa de papelao com latas dentro
def latas(seed, g):
    q = np.random.default_rng(seed); xs = []
    for j in range(5):
        x = hp(tom(apara(k('impactTin_medium_00%d' % q.integers(0, 5))), q.uniform(-3, 2)), 500) * g * q.uniform(.3, 1); xs.append(em(x, q.uniform(0, .09)))
    return mix(*xs)
cp = mix(lp(tom(apara(k('impactSoft_medium_002')), -2), 2600) * .8, em(hp(apara(rp('cloth2')), 600) * .5, .02), em(latas(3, .22), .05))
salva('e1_caixa_pega', sala(cp, .14, .08), alvo=-21)
for i in range(2):
    cl = mix(lp(tom(apara(k('impactSoft_heavy_00%d' % (1 + i))), -4), 1500) * 1.0, em(lp(apara(k('impactPunch_medium_00%d' % i)), 900) * .35, 0), em(latas(7 + i, .30), .012), em(hp(apara(rp('cloth%d' % (3 + i))), 700) * .25, .0))
    salva('e1_caixa_poe%d' % i, sala(cl, .16, .1), alvo=-19)

# ---- tique do relogio de parede da loja (um por segundo)
for i in range(2):
    tt = np.arange(int(.05 * SR)) / SR
    x = (wn(len(tt)) * np.exp(-tt * 400) * .6 + np.sin(2 * np.pi * (3100 + 300 * i) * tt) * np.exp(-tt * 260) * .4)
    x = bp(x, 900, 9000) + lp(np.sin(2 * np.pi * 420 * tt) * np.exp(-tt * 120), 1200) * .15
    salva('e1_tic%d' % i, x, alvo=-30)
print('ok')
