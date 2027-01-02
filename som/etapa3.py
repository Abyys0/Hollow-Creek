# sons da etapa 3: o caixa (leitor, teclas, gaveta com trilho, sino, notas, moedas, sacola, impressora, console das bombas, carteira)
from u import *
import pedalboard as pb
K = 'ext/ken/kenney_impactsounds/Audio/'; RP = 'ext/ken/kenney_rpgaudio/Audio/'
k = lambda n: ld(K + n + '.ogg'); rp = lambda n: ld(RP + n + '.ogg')
def tom(x, semi): return pb.Pedalboard([pb.PitchShift(semitones=semi)])(x.astype(np.float32)[None], SR)[0].astype(np.float64) if semi else x
def apara(x, lim=.002):
    a = np.abs(x); i = np.argmax(a > lim * a.max()); j = len(x) - np.argmax(a[::-1] > lim * a.max()); y = x[max(0, i - 48):j].copy(); y[-min(len(y), 480):] *= np.linspace(1, 0, min(len(y), 480)); return y
def em(x, t0, n=None):
    o = np.zeros(int(t0 * SR) + len(x) if n is None else n); a = int(t0 * SR); o[a:a + len(x)] += x[:len(o) - a]; return o
def sala(x, d=.18, g=.08, seed=3):
    q = np.random.default_rng(seed); ir = np.zeros(int(d * SR)); ir[0] = 1
    for i in range(22): ir[int(q.uniform(.004, d) * SR) - 1] += q.normal(0, g) * np.exp(-i / 7)
    return conv(x, ir)
def env(n, pts): tt = np.arange(n) / SR; return np.interp(tt, [p[0] for p in pts], [p[1] for p in pts])
def trecho(x, a, d, f=.01):
    y = x[int(a * SR):int((a + d) * SR)].copy(); n = int(f * SR); y[:n] *= np.linspace(0, 1, n); y[-n:] *= np.linspace(1, 0, n); return y
def crepita(d, f0, f1, dens=1., seed=0):
    q = np.random.default_rng(seed); n = int(d * SR); x = np.zeros(n); t0 = 0
    while t0 < d:
        L = q.uniform(.01, .05); a = int(t0 * SR); b = min(n, int((t0 + L) * SR)); c = q.random(b - a) < .02 * dens; x[a:b][c] = q.normal(0, 1, c.sum()) * q.uniform(.2, 1); t0 += L + q.exponential(.03 / dens)
    return bp(x, f0, f1, 2)
def clique(f=3500, d=.012, seed=0):
    q = np.random.default_rng(seed); n = int(d * SR); x = wn(n) * np.exp(-np.arange(n) / (SR * d * .22)); return bp(x, f * .5, min(f * 2, 20000), 2) + res(x, f * q.uniform(.9, 1.1), 14) * .6
def quadrada(f, d, duty=.5):
    tt = np.arange(int(d * SR)) / SR; x = ((tt * f) % 1 < duty).astype(float) * 2 - 1; return lp(x, 6000)

# ---- bipe do leitor (o classico: um tom curto e limpo, com um clique do laser antes)
for i, f in enumerate((2640, 2600)):
    d = .105; n = int(d * SR); x = (np.sin(2 * np.pi * f * np.arange(n) / SR) * .8 + quadrada(f, d) * .2) * env(n, [(0, 0), (.004, 1), (d - .012, 1), (d, 0)])
    salva('e3_bip%d' % i, sala(mix(em(x, .01), clique(4500, .006, i) * .2), .12, .05), alvo=-17)
# leitura que falhou (leve, grave, dois toques)
d = .09; n = int(d * SR); b1 = np.sin(2 * np.pi * 880 * np.arange(n) / SR) * env(n, [(0, 0), (.004, 1), (d - .01, 1), (d, 0)])
salva('e3_erro', sala(mix(b1, em(b1, .14)), .12, .05), alvo=-22)
# ---- teclas do caixa (mecanicas: estalo e o retorno da mola)
for i in range(6):
    q = np.random.default_rng(300 + i); a = hp(apara(k('impactPlate_light_00%d' % (i % 5))), 900) * .5
    x = mix(clique(q.uniform(2200, 3200), .018, 300 + i), em(a, .0) * .35, em(clique(q.uniform(1400, 1900), .02, 310 + i) * .5, q.uniform(.045, .07)))
    salva('e3_tecla%d' % i, sala(lp(x, 9000), .1, .05, seed=i), alvo=-25)
# tecla de total / dinheiro (mais pesada)
for i in range(2):
    x = mix(lp(apara(k('impactPlate_medium_00%d' % (i + 1))), 5000) * .6, clique(1800, .03, 330 + i), em(clique(1200, .03, 340 + i) * .6, .08))
    salva('e3_total%d' % i, sala(x, .12, .06), alvo=-21)
# ---- gaveta: o sino, o trilho correndo e o baque no fim
def sino(seed=0, g=1.):
    q = np.random.default_rng(seed); d = 1.6; n = int(d * SR); tt = np.arange(n) / SR; x = np.zeros(n)
    for f, a, tau in ((2093 * q.uniform(.995, 1.005), 1, .55), (2093 * 2.76, .35, .22), (2093 * 5.4, .12, .09), (2093 * .5, .12, .4)):
        x += a * np.sin(2 * np.pi * f * tt + q.uniform(0, 6)) * np.exp(-tt / tau)
    x = mix(x, clique(6000, .01, seed) * .4); return x * g
def trilho(d, seed=0, f0=500, f1=5000):
    q = np.random.default_rng(seed); n = int(d * SR); x = bp(wn(n), f0, f1) * .35 * env(n, [(0, 0), (.02, 1), (d * .7, .8), (d, 0)])
    rol = bp(wn(n), 90, 500) * .6 * env(n, [(0, 0), (.02, 1), (d, .2)]); tic = np.zeros(n)
    for t0 in np.arange(.01, d, q.uniform(.018, .026)): tic[min(n - 1, int(t0 * SR))] = q.uniform(.3, 1)
    return mix(x, rol, bp(tic, 1500, 6000) * .8)
for i in range(2):
    q = np.random.default_rng(400 + i); d = .34; baque = lp(apara(k('impactWood_heavy_00%d' % (i + 1))), 1400) * .9; met = lp(apara(k('impactMetal_medium_00%d' % (i + 1))), 4000) * .45
    x = mix(em(sino(400 + i), .0), em(trilho(d, 400 + i), .02), em(baque, .02 + d), em(met, .02 + d), em(clique(900, .03, 420 + i), .0) * .5)
    salva('e3_gaveta_abre%d' % i, sala(x, .3, .1, seed=i), alvo=-14)
# o trilho que prende no ultimo centimetro (raspa, trava seca) e o fechamento
for i in range(2):
    d = .22; x = mix(trilho(d, 450 + i, 300, 3500), em(lp(apara(k('impactMetal_light_00%d' % (i + 2))), 3000) * .9, d - .01), em(lp(apara(k('impactWood_medium_00%d' % (i + 1))), 1200) * .5, d))
    salva('e3_gaveta_trava%d' % i, sala(x, .2, .08), alvo=-18)
for i in range(2):
    x = mix(trilho(.08, 470 + i, 400, 3000) * .6, em(lp(apara(k('impactMetal_medium_00%d' % (i + 3))), 4500) * .7, .07), em(clique(2400, .02, 480 + i), .08), em(lp(apara(k('impactWood_heavy_00%d' % (i + 3))), 1100) * .6, .075))
    salva('e3_gaveta_fecha%d' % i, sala(x, .22, .08), alvo=-15)
# ---- presilha da nota (mola de arame)
for i in range(3):
    x = mix(clique(3800, .008, 500 + i), res(wn(int(.08 * SR)) * np.exp(-np.arange(int(.08 * SR)) / (SR * .012)), 2400 + 300 * i, 30) * .5)
    salva('e3_presilha%d' % i, x, alvo=-28)
# ---- notas: tirar uma, por na pilha, contar (estalos de papel-moeda)
BF = [rp('bookFlip%d' % j) for j in (1, 2, 3)]
for i in range(6):
    q = np.random.default_rng(600 + i); a = hp(BF[i % 3], 900) * .5; d = .22; n = int(d * SR)
    x = mix(trecho(a, q.uniform(0, max(.01, len(a) / SR - .25)), .2) if len(a) / SR > .25 else a, crepita(d, 2500, 9000, .8, 600 + i) * env(n, [(0, 0), (.02, 1), (d, 0)]) * .5)
    salva('e3_nota%d' % i, sala(x, .1, .05), alvo=-27)
for i in range(3):  # contando (varias notas passando)
    q = np.random.default_rng(650 + i); x = np.zeros(int(1.4 * SR))
    for j in range(q.integers(3, 6)): b = hp(BF[(i + j) % 3], 1200); x = mix(x, em(b[:int(.18 * SR)] * q.uniform(.4, .7), .05 + j * q.uniform(.2, .28), len(x)))
    salva('e3_conta%d' % i, sala(x, .1, .05), alvo=-27)
# ---- moedas: uma caindo na concha / no balcao, punhado na mao
HC = [rp('handleCoins'), rp('handleCoins2')]
def tilim(seed, f=4200, d=.35):
    q = np.random.default_rng(seed); n = int(d * SR); tt = np.arange(n) / SR; x = np.zeros(n)
    for fr, a, tau in ((f * q.uniform(.92, 1.08), 1, .06), (f * 2.3 * q.uniform(.97, 1.03), .5, .035), (f * 3.9, .25, .02)): x += a * np.sin(2 * np.pi * fr * tt) * np.exp(-tt / tau)
    return x
for i in range(6):
    q = np.random.default_rng(700 + i); x = mix(tilim(700 + i, q.uniform(3200, 5200)) * .6, em(tilim(710 + i, q.uniform(3000, 4800), .2) * .3, q.uniform(.03, .07)), clique(3000, .01, 720 + i) * .3)
    salva('e3_tilim%d' % i, sala(x, .12, .06), alvo=-24)
for i in range(3):
    a = HC[i % 2]; q = np.random.default_rng(750 + i); st = q.uniform(0, max(.01, len(a) / SR - .6))
    salva('e3_punhado%d' % i, sala(trecho(a, st, min(.6, len(a) / SR - st)), .1, .05), alvo=-22)
# ---- moedas batendo no balcao (o cliente poe)
for i in range(3):
    q = np.random.default_rng(780 + i); x = np.zeros(int(.6 * SR))
    for j in range(q.integers(2, 5)): x = mix(x, em(mix(tilim(780 + i * 10 + j, q.uniform(2600, 4200), .25) * q.uniform(.3, .6), clique(2000, .012, 790 + j) * .3), j * q.uniform(.05, .11), len(x)))
    salva('e3_mbalcao%d' % i, sala(x, .14, .06), alvo=-24)
# ---- sacola de papel: abrir com o tranco, por coisa dentro, pegar, por no balcao
for i in range(2):
    q = np.random.default_rng(800 + i); d = .5; n = int(d * SR)
    x = mix(crepita(d, 500, 7000, 1.8, 800 + i) * env(n, [(0, 0), (.05, .5), (.16, .3), (.18, 1.4), (.24, .3), (d, 0)]), bp(pink(n), 90, 700) * env(n, [(0, 0), (.16, 0), (.18, 1.8), (.26, 0), (d, 0)]) * .8)
    salva('e3_saco_abre%d' % i, sala(x, .15, .07), alvo=-18)
for i in range(4):
    q = np.random.default_rng(820 + i); d = .35; n = int(d * SR)
    x = mix(crepita(d, 400, 6000, 1.2, 820 + i) * env(n, [(0, 0), (.03, 1), (d, 0)]), lp(apara(k('impactSoft_medium_00%d' % (i % 5))), 900) * .5)
    salva('e3_saco_poe%d' % i, sala(x, .12, .06), alvo=-23)
for i in range(2):
    d = .45; n = int(d * SR); x = mix(crepita(d, 500, 7000, 1.4, 840 + i) * env(n, [(0, 0), (.04, 1), (d, 0)]), lp(apara(k('impactSoft_heavy_00%d' % (i + 1))), 800) * .45)
    salva('e3_saco_pega%d' % i, sala(x, .12, .06), alvo=-22)
# ---- impressora de recibo (matricial, linha por linha) e o papel rasgando
def impressora(linhas=9, seed=0):
    q = np.random.default_rng(seed); x = np.zeros(int((linhas * .16 + .3) * SR))
    for L in range(linhas):
        t0 = L * .16; d = q.uniform(.09, .12); n = int(d * SR); tt = np.arange(n) / SR
        buzz = (np.sin(2 * np.pi * 180 * tt) > .2).astype(float) * bp(wn(n), 1500, 7000) * .5 + bp(wn(n), 300, 1800) * .25
        x = mix(x, em(buzz * env(n, [(0, 0), (.005, 1), (d - .01, 1), (d, 0)]), t0, len(x)))
        avanco = bp(wn(int(.04 * SR)), 200, 1200) * env(int(.04 * SR), [(0, 0), (.01, 1), (.04, 0)]) * .6; x = mix(x, em(avanco, t0 + d, len(x)))
    return x
salva('e3_impressora0', sala(impressora(9, 900), .12, .05), alvo=-22)
for i in range(2):
    q = np.random.default_rng(920 + i); d = .28; n = int(d * SR)
    x = mix(crepita(d, 1500, 11000, 3, 920 + i) * env(n, [(0, 0), (.02, 1), (.2, .8), (d, 0)]), hp(wn(n), 3000) * env(n, [(0, 0), (.01, .3), (d, 0)]) * .3)
    salva('e3_rasga%d' % i, sala(x, .1, .05), alvo=-24)
# ---- console das bombas: tecla de borracha e o bipe agudo
for i in range(2):
    d = .07; n = int(d * SR); b = np.sin(2 * np.pi * 3100 * np.arange(n) / SR) * env(n, [(0, 0), (.003, 1), (d - .01, 1), (d, 0)])
    salva('e3_console%d' % i, sala(mix(clique(1500, .02, 950 + i) * .6, em(b * .7, .02)), .1, .05), alvo=-21)
# ---- carteira (couro abrindo e fechando) e o balcao (coisa posta)
LE = [rp('handleSmallLeather'), rp('handleSmallLeather2'), rp('dropLeather')]
for i in range(3): salva('e3_carteira%d' % i, sala(hp(apara(LE[i]), 150), .1, .05), alvo=-25)
for i in range(4):
    q = np.random.default_rng(980 + i); x = mix(lp(apara(k('impactWood_light_00%d' % (i % 5))), 3500) * .8, lp(apara(k('impactSoft_medium_00%d' % ((i + 2) % 5))), 1200) * .4)
    salva('e3_balcao%d' % i, sala(x, .16, .08), alvo=-23)
# ---- dedos batendo no balcao (cliente esperando)
for i in range(2):
    q = np.random.default_rng(990 + i); x = np.zeros(int(1.1 * SR))
    for j in range(4): x = mix(x, em(lp(apara(k('impactWood_light_00%d' % ((i + j) % 5))), 2500) * q.uniform(.4, .7), j * .14 + (.5 if j == 3 else 0) * 0, len(x)))
    salva('e3_dedos%d' % i, sala(x, .2, .08), alvo=-24)
print('ok')
