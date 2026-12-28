# sons da etapa 2: esfregao, balde, agua, pano no vidro, latas e caixas, carrinho (roda que range), lixo, queda no molhado
from u import *
import pedalboard as pb
K = 'ext/ken/kenney_impactsounds/Audio/'; RP = 'ext/ken/kenney_rpgaudio/Audio/'; FC = 'ext/fc/'
k = lambda n: ld(K + n + '.ogg'); rp = lambda n: ld(RP + n + '.ogg'); fc = lambda n: ld(FC + n + '.wav')
r = np.random.default_rng(29)
def tom(x, semi): return pb.Pedalboard([pb.PitchShift(semitones=semi)])(x.astype(np.float32)[None], SR)[0].astype(np.float64) if semi else x
def vel(x, f): n = int(len(x) / f); return np.interp(np.arange(n) * f, np.arange(len(x)), x)
def apara(x, lim=.002):
    a = np.abs(x); i = np.argmax(a > lim * a.max()); j = len(x) - np.argmax(a[::-1] > lim * a.max()); y = x[max(0, i - 48):j].copy(); y[-min(len(y), 480):] *= np.linspace(1, 0, min(len(y), 480)); return y
def em(x, t0, n=None):
    o = np.zeros(int(t0 * SR) + len(x) if n is None else n); a = int(t0 * SR); o[a:a + len(x)] += x[:len(o) - a]; return o
def sala(x, d=.22, g=.10, seed=3):
    q = np.random.default_rng(seed); ir = np.zeros(int(d * SR)); ir[0] = 1
    for i in range(22): ir[int(q.uniform(.004, d) * SR) - 1] += q.normal(0, g) * np.exp(-i / 7)
    return conv(x, ir)
def trecho(x, a, d, f=.02):
    y = x[int(a * SR):int((a + d) * SR)].copy(); n = int(f * SR); y[:n] *= np.linspace(0, 1, n); y[-n:] *= np.linspace(1, 0, n); return y
def env(n, pts):
    """pts: [(t, v)] em segundos"""
    tt = np.arange(n) / SR; return np.interp(tt, [p[0] for p in pts], [p[1] for p in pts])
def chiado(d, f0, f1, dens=1., seed=0):
    """estalinhos de agua/espuma: impulsos esparsos filtrados"""
    q = np.random.default_rng(seed); n = int(d * SR); x = np.zeros(n); m = q.random(n) < .0025 * dens; x[m] = q.normal(0, 1, m.sum()); return bp(x, f0, f1, 2)
def crepita(d, f0, f1, dens=1., seed=0):
    """plastico amassando: rajadas de cliques"""
    q = np.random.default_rng(seed); n = int(d * SR); x = np.zeros(n); t0 = 0
    while t0 < d:
        L = q.uniform(.01, .05); a = int(t0 * SR); b = min(n, int((t0 + L) * SR)); c = q.random(b - a) < .02 * dens; x[a:b][c] = q.normal(0, 1, c.sum()) * q.uniform(.2, 1); t0 += L + q.exponential(.03 / dens)
    return bp(x, f0, f1, 2)
def guincho(d, f0, f1, vib=6, seed=0, harm=(1, .45, .25, .12)):
    """chiado de borracha / roda: tom com vibrato e aspereza"""
    q = np.random.default_rng(seed); n = int(d * SR); tt = np.arange(n) / SR; f = np.interp(tt, [0, d], [f0, f1]) * (1 + .03 * np.sin(2 * np.pi * vib * tt + q.uniform(0, 6)) + .012 * suave(n, 30, -1, 1))
    ph = np.cumsum(f / SR) * 2 * np.pi; x = sum(a * np.sin(ph * (i + 1)) for i, a in enumerate(harm)); x *= (1 + .6 * bp(wn(n), 60, 400)) ; return x
def cauda(x, d=.04): n = int(d * SR); x = x.copy(); x[-n:] *= np.linspace(1, 0, n) ** 2; return x
SQ = [fc('S/squishy and wet %d' % i) for i in (1, 2, 3)]; SPL = [fc('S/splash small %d' % i) for i in range(1, 10)]; WS = [fc('W/water splashing small %d' % i) for i in range(1, 29)]
WET = fc('W/wet sounds 1'); WET2 = fc('W/wet sounds 2'); DRIP = fc('A/ambience - dripping water 1')

# ---- esfregao: passada molhada (algodao no ladrilho, agua espirrando de leve) e passada seca
for i in range(6):
    q = np.random.default_rng(100 + i); d = q.uniform(.5, .7); n = int(d * SR)
    base = bp(pink(n), 280, 2600) * env(n, [(0, 0), (.06, .7), (d * .55, 1), (d, 0)]) * .55
    agua = trecho(WET, q.uniform(1, 38), d) * .9
    sq = trecho(SQ[i % 3], q.uniform(0, .6), d) * .5
    est = chiado(d, 2500, 9000, 1.3, 200 + i) * env(n, [(0, .2), (d * .4, 1), (d, 0)]) * .6
    salva('e2_esfrega%d' % i, sala(lp(mix(base, agua, sq, est), 9000), .12, .06), alvo=-24)
for i in range(3):
    q = np.random.default_rng(150 + i); d = q.uniform(.45, .6); n = int(d * SR)
    x = bp(wn(n), 500, 5000) * env(n, [(0, 0), (.05, .8), (d * .6, 1), (d, 0)]) * suave(n, 40, .4, 1); x += crepita(d, 1500, 7000, .4, 160 + i) * .3
    salva('e2_esfseco%d' % i, sala(x, .1, .05), alvo=-27)
# ---- molhar no balde: mergulho, agua mexida, espremedor (plastico rangendo, agua escorrendo), pingos
salva('e2_molha0', sala(mix(SPL[1] * .9, em(trecho(WET2, 3.2, .5) * .6, .08)), .2, .1), alvo=-20)
salva('e2_molha1', sala(mix(SPL[4] * .9, em(trecho(WET2, 9.0, .5) * .6, .06)), .2, .1), alvo=-20)
for i in range(3): salva('e2_agua_mexe%d' % i, sala(mix(WS[2 + i * 5] * .8, em(WS[7 + i * 4] * .6, .18)), .2, .1), alvo=-23)
for i in range(2):
    rang = tom(apara(rp('creak%d' % (1 + i))), -3) * .7
    escorre = trecho(SQ[i], .2, .9) * env(int(.9 * SR), [(0, 0), (.1, 1), (.8, .7), (.9, 0)]) * .9
    fio = lp(bp(wn(int(.9 * SR)), 700, 4000), 5000) * env(int(.9 * SR), [(0, 0), (.15, .4), (.6, .25), (.9, 0)]) * .35
    salva('e2_torce%d' % i, sala(mix(rang, em(escorre, .05), em(fio, .1)), .18, .08), alvo=-21)
salva('e2_pinga0', trecho(DRIP, 12.0, 1.4), alvo=-30); salva('e2_pinga1', trecho(DRIP, 31.0, 1.4), alvo=-30)
salva('e2_esf_pega', sala(mix(lp(apara(k('impactPlank_medium_001')), 3000) * .5, em(trecho(DRIP, 40.0, .8) * .8, .1), em(SPL[6] * .25, .02)), .15, .08), alvo=-24)
salva('e2_esf_balde', sala(mix(lp(apara(k('impactGeneric_light_002')), 4000) * .7, em(lp(apara(k('impactPlank_medium_002')), 2500) * .5, .03), em(trecho(WS[12], 0, .4) * .3, .02)), .15, .08), alvo=-22)
salva('e2_esf_cai', sala(mix(lp(apara(k('impactWood_heavy_001')), 3500) * .8, em(lp(apara(k('impactWood_light_003')), 4000) * .5, .22), em(lp(apara(k('impactWood_light_001')), 4000) * .3, .36), em(SQ[2][:int(.5 * SR)] * .6, .0)), .22, .1), alvo=-18)
# ---- balde andando (rodizios) e parando (agua balanca)
for i in range(3):
    q = np.random.default_rng(300 + i); d = .35; n = int(d * SR); g_ = guincho(d, q.uniform(1700, 2100), q.uniform(1500, 1900), 9, 300 + i, (1, .3, .15)) * env(n, [(0, 0), (.04, .5), (.2, .3), (d, 0)]) * .25
    rola = lp(bp(wn(n), 120, 900), 1200) * env(n, [(0, 0), (.05, 1), (d, 0)]) * .7
    salva('e2_balde_rodas%d' % i, sala(mix(g_, rola), .1, .05), alvo=-28)
salva('e2_balde_para', sala(mix(lp(apara(k('impactGeneric_light_004')), 3000) * .5, em(WS[18] * .7, .03)), .2, .1), alvo=-24)
# ---- banheiro: despejar no ralo, ralo engolindo, registro, torneira enchendo o balde (o tom sobe)
d = 1.7; n = int(d * SR); jorro = mix(*[em(WS[(i * 3) % 28] * .5, i * .12) for i in range(12)])[:n] + bp(pink(n), 300, 5000) * env(n, [(0, 0), (.15, .8), (1.3, .7), (d, 0)]) * .5
salva('e2_despeja', sala(jorro * env(len(jorro), [(0, 0), (.1, 1), (1.4, .8), (d, 0)]), .25, .12), alvo=-19)
d = 1.4; n = int(d * SR); gl = np.zeros(n); q = np.random.default_rng(7)
for i in range(40): t0 = q.uniform(0, d - .1); f = q.uniform(180, 700); tt = np.arange(int(.06 * SR)) / SR; b = np.sin(2 * np.pi * f * (1 + 3 * tt) * tt) * np.exp(-tt * 45); coloca(gl, b * q.uniform(.2, 1), t0 * SR)
salva('e2_ralo', sala(lp(gl, 2200) * env(n, [(0, .3), (.2, 1), (1.0, .6), (d, 0)]), .3, .15), alvo=-27)
salva('e2_registro', sala(mix(tom(apara(rp('metalClick')), -4) * .6, em(guincho(.22, 1300, 1700, 12, 9, (1, .5, .3)) * env(int(.22 * SR), [(0, 0), (.03, .3), (.18, .2), (.22, 0)]) * .2, .02)), .15, .08), alvo=-26)
d = 3.2; n = int(d * SR); tt = np.arange(n) / SR; agua_ = bp(pink(n), 400, 7000) * .6
fr = np.interp(tt, [0, d], [380, 900]); rs = np.zeros(n)
for s in range(0, n, 2400): seg = agua_[s:s + 2400]; rs[s:s + len(seg)] = res(seg, fr[s], 6)
x = (agua_ * .5 + rs * 1.2 + chiado(d, 2000, 8000, 2, 77) * .5) * env(n, [(0, 0), (.08, 1), (d - .15, 1), (d, 0)])
salva('e2_enche', sala(x, .25, .12), alvo=-21)
# ---- pano: no vidro (guincho curto de pano umido) e na pia (esfregado mais baixo); pegar/largar o pano
for i in range(6):
    q = np.random.default_rng(500 + i); d = q.uniform(.09, .14); n = int(d * SR)
    x = guincho(d, q.uniform(1900, 2700), q.uniform(2200, 3200), 18, 500 + i, (1, .5, .35, .2)) * .18 + bp(wn(n), 1500, 6000) * .5
    salva('e2_vidro_esfrega%d' % i, cauda(x * env(n, [(0, 0), (.01, 1), (d * .7, .8), (d, 0)])), alvo=-28)
for i in range(4):
    q = np.random.default_rng(550 + i); d = q.uniform(.1, .16); n = int(d * SR); x = bp(wn(n), 700, 4500) * suave(n, 80, .5, 1) + guincho(d, q.uniform(900, 1200), q.uniform(1000, 1400), 20, 550 + i) * .05
    salva('e2_pia_esfrega%d' % i, cauda(x * env(n, [(0, 0), (.01, 1), (d, 0)])), alvo=-29)
for i in range(3): salva('e2_pano%d' % i, hp(apara(rp('cloth%d' % (1 + i))), 300), alvo=-27)
salva('e2_brilho', guincho(.16, 3100, 3500, 22, 9, (1, .4, .2)) * env(int(.16 * SR), [(0, 0), (.01, .6), (.12, .3), (.16, 0)]) * .2, alvo=-34)
# ---- latas, potes e caixinhas: pegar, por na prateleira de aco, cair no ladrilho, rolar, girar
def tin(seed, g=1., lo=300): q = np.random.default_rng(seed); return hp(tom(apara(k('impactTin_medium_00%d' % q.integers(0, 5))), q.uniform(-2, 3)), lo) * g
def prat(seed): q = np.random.default_rng(seed); return lp(tom(apara(k('impactMetal_light_00%d' % q.integers(0, 5))), q.uniform(2, 6)), 7000) * .35
for i in range(5): salva('e2_lata_pega%d' % i, mix(tin(600 + i, .5, 600), em(prat(610 + i) * .3, .0)), alvo=-27)
for i in range(6): salva('e2_lata_poe%d' % i, sala(mix(tin(620 + i), em(prat(630 + i), .004)), .08, .04), alvo=-22)
for i in range(4): q = np.random.default_rng(640 + i); salva('e2_vidro_poe%d' % i, sala(mix(hp(tom(apara(k('impactGlass_light_00%d' % q.integers(0, 5))), q.uniform(-3, 0)), 300) * .7, em(prat(650 + i) * .6, .003)), .08, .04), alvo=-23)
for i in range(3): q = np.random.default_rng(660 + i); salva('e2_vidro_pega%d' % i, hp(tom(apara(k('impactGlass_light_00%d' % q.integers(0, 5))), -2), 400) * .5, alvo=-29)
for i in range(4): q = np.random.default_rng(670 + i); salva('e2_cx_poe%d' % i, sala(mix(lp(tom(apara(k('impactSoft_medium_00%d' % q.integers(0, 5))), q.uniform(3, 7)), 5000), em(prat(680 + i) * .25, .004)), .08, .04), alvo=-24)
for i in range(3): salva('e2_cx_pega%d' % i, hp(apara(rp('cloth%d' % (2 + i % 3))), 500) * .6, alvo=-29)
for i in range(3): salva('e2_saco_pega%d' % i, crepita(.35, 1500, 9000, 1.5, 690 + i) * env(int(.35 * SR), [(0, 0), (.03, 1), (.3, .4), (.35, 0)]), alvo=-27)
for i in range(4):
    q = np.random.default_rng(700 + i); a = tin(700 + i, 1., 200); b_ = tin(710 + i, .45, 200); c_ = tin(720 + i, .2, 200)
    salva('e2_lata_cai%d' % i, sala(mix(a, em(b_, q.uniform(.12, .2)), em(c_, q.uniform(.3, .4)), em(lp(apara(k('impactPlate_light_00%d' % (i % 5))), 3000) * .25, 0)), .2, .1), alvo=-17)
for i in range(3): q = np.random.default_rng(730 + i); salva('e2_vidro_cai%d' % i, sala(mix(hp(apara(k('impactGlass_medium_00%d' % q.integers(0, 5))), 200), em(hp(apara(k('impactGlass_light_00%d' % q.integers(0, 5))), 300) * .4, .14)), .2, .1), alvo=-18)
for i in range(3): q = np.random.default_rng(740 + i); salva('e2_cx_cai%d' % i, sala(mix(lp(apara(k('impactSoft_heavy_00%d' % q.integers(0, 5))), 4000), em(lp(apara(k('impactSoft_medium_00%d' % q.integers(0, 5))), 4000) * .35, .15)), .2, .1), alvo=-19)
for i in range(2): salva('e2_saco_cai%d' % i, mix(crepita(.4, 1200, 8000, 1.8, 750 + i), lp(apara(k('impactSoft_medium_00%d' % i)), 2000) * .5), alvo=-23)
for i in range(4):
    q = np.random.default_rng(760 + i); d = .32; n = int(d * SR); tt = np.arange(n) / SR; rot = 9 + q.uniform(-2, 2)
    x = lp(bp(wn(n), 250, 3000), 3500) * (.6 + .4 * np.sin(2 * np.pi * rot * tt) ** 8) + res(wn(n), q.uniform(1800, 2600), 30) * .3
    salva('e2_lata_rola%d' % i, x * env(n, [(0, 0), (.03, 1), (d - .05, .8), (d, 0)]), alvo=-30)
for i in range(3): q = np.random.default_rng(780 + i); d = .22; n = int(d * SR); salva('e2_gira%d' % i, mix(bp(wn(n), 1200, 6000) * env(n, [(0, 0), (.02, .7), (.18, .5), (d, 0)]) * .5, em(prat(790 + i) * .5, .17)), alvo=-28)
salva('e2_lixo_cai0', sala(mix(lp(apara(k('impactSoft_medium_002')), 2500), em(crepita(.3, 1500, 8000, 1, 801) * .4, .02)), .25, .15), alvo=-22)
# ---- caixa: fita cortada/puxada e abas abrindo
for i in range(2):
    d = .55; n = int(d * SR); q = np.random.default_rng(810 + i)
    rasga = (bp(wn(n), 1200, 8000) * suave(n, 120, .2, 1) + crepita(d, 3000, 10000, 3, 811 + i) * .6) * env(n, [(0, 0), (.04, 1), (.45, .9), (d, 0)])
    salva('e2_fita%d' % i, sala(mix(rasga, lp(apara(rp('drawKnife%d' % (1 + i))), 5000) * .25), .12, .06), alvo=-23)
for i in range(2):
    d = .55; n = int(d * SR); papel = lp(bp(pink(n), 150, 2500), 3000) * env(n, [(0, 0), (.08, .8), (.25, .3), (.3, .9), (.45, .2), (d, 0)])
    salva('e2_abas%d' % i, sala(mix(papel, em(lp(apara(k('impactSoft_medium_00%d' % (i + 2))), 2500) * .45, .2), em(lp(apara(k('impactSoft_medium_00%d' % (i + 3))), 2500) * .35, .42)), .14, .07), alvo=-23)
# ---- carrinho: rolando no ladrilho, a roda torta que range, batida, parada, caixa na bandeja
for i in range(4):
    q = np.random.default_rng(900 + i); d = .34; n = int(d * SR); tt = np.arange(n) / SR
    x = lp(bp(wn(n), 90, 1100), 1500) * (1 + .5 * np.sin(2 * np.pi * q.uniform(14, 20) * tt)) * env(n, [(0, 0), (.04, 1), (d - .05, .9), (d, 0)])
    junta = np.zeros(n); coloca(junta, lp(apara(k('impactMetal_light_00%d' % (i % 5))), 2000) * .12, q.uniform(.05, .25) * SR)
    salva('e2_carrinho_rola%d' % i, mix(x, junta), alvo=-30)
for i in range(6):
    q = np.random.default_rng(950 + i); d = q.uniform(.28, .5); n = int(d * SR)
    x = guincho(d, q.uniform(780, 1100), q.uniform(900, 1350), q.uniform(7, 13), 950 + i, (1, .6, .4, .25, .12)) * env(n, [(0, 0), (.03, .8), (d * .5, 1), (d - .04, .5), (d, 0)])
    x = bp(sat(x * 1.5, 1.6), 500, 6000)
    salva('e2_roda%d' % i, sala(x, .2, .1, seed=i), alvo=-22)
for i in range(2): salva('e2_carrinho_bate%d' % i, sala(mix(lp(apara(k('impactMetal_medium_00%d' % (i + 1))), 5000), em(lp(apara(k('impactMetal_light_00%d' % (i + 2))), 6000) * .4, .05)), .25, .12), alvo=-18)
salva('e2_carrinho_para', sala(mix(lp(apara(k('impactMetal_light_003')), 5000) * .5, em(lp(apara(k('impactMetal_light_001')), 6000) * .25, .07)), .2, .1), alvo=-26)
for i in range(2): salva('e2_carrinho_carga%d' % i, sala(mix(lp(apara(k('impactSoft_heavy_00%d' % (i + 1))), 2500), em(lp(apara(k('impactMetal_light_00%d' % (i + 1))), 5000) * .5, .01)), .2, .1), alvo=-20)
# ---- lixo: tampa, saco puxado, no, jogado, na cacamba, saco novo abrindo
salva('e2_tampa0', sala(mix(lp(apara(k('impactGeneric_light_001')), 3000) * .8, em(lp(apara(k('impactPlank_medium_000')), 2000) * .4, .03)), .2, .1), alvo=-22)
salva('e2_saco_puxa', mix(crepita(.7, 900, 7000, 1.2, 1001) * env(int(.7 * SR), [(0, 0), (.05, 1), (.6, .6), (.7, 0)]), em(bp(pink(int(.6 * SR)), 200, 1500) * .3, .05)), alvo=-22)
salva('e2_saco_no', crepita(.55, 1500, 9000, 2.5, 1002) * env(int(.55 * SR), [(0, 0), (.03, 1), (.2, .4), (.25, 1), (.5, .3), (.55, 0)]), alvo=-24)
salva('e2_saco_joga', mix(bp(pink(int(.4 * SR)), 300, 2000) * env(int(.4 * SR), [(0, 0), (.15, 1), (.4, 0)]) * .5, crepita(.4, 1200, 7000, 1, 1003) * .5), alvo=-24)
x = mix(lp(apara(k('impactMetal_heavy_003')), 900) * 1.0, lp(apara(k('impactPlate_heavy_002')), 1400) * .6, em(crepita(.3, 1000, 6000, 1.5, 1004) * .3, .01))
salva('e2_cacamba', sala(x, .6, .25, seed=4), alvo=-15)
salva('e2_saco_abre', crepita(.9, 700, 8000, 1.6, 1005) * env(int(.9 * SR), [(0, 0), (.05, .7), (.3, 1), (.35, .3), (.55, 1), (.9, 0)]) + bp(pink(int(.9 * SR)), 150, 900) * env(int(.9 * SR), [(0, 0), (.3, .4), (.6, .4), (.9, 0)]) * .4, alvo=-23)
# ---- escorregao: tenis guinchando no molhado e o corpo no chao
for i in range(2):
    q = np.random.default_rng(1100 + i); d = .34; n = int(d * SR)
    x = guincho(d, q.uniform(1300, 1600), q.uniform(1900, 2400), 25, 1100 + i, (1, .6, .3, .15)) * env(n, [(0, 0), (.02, 1), (.25, .7), (d, 0)]) * .35 + SPL[i + 2][:n] * .5
    salva('e2_escorrega%d' % i, sala(x, .2, .1), alvo=-18)
for i in range(2):
    a = lp(apara(k('impactPunch_heavy_00%d' % (i + 1))), 1800); b_ = lp(apara(k('impactSoft_heavy_00%d' % (i + 2))), 1500) * .8; c_ = SPL[6 + i] * .5; d_ = lp(apara(k('impactWood_light_00%d' % (i + 1))), 3000) * .2
    salva('e2_queda%d' % i, sala(mix(a, em(b_, .02), em(c_, .0), em(d_, .12)), .35, .15, seed=i), alvo=-13)
# ---- passos no molhado (sola de borracha no ladrilho molhado)
for i in range(6):
    q = np.random.default_rng(1200 + i); base = hp(lp(apara(k('footstep_concrete_00%d' % (i % 5))), 6000), 120) * .7
    sq_ = trecho(SQ[i % 3], q.uniform(0, .8), .22) * .6; gu = guincho(.08, q.uniform(1700, 2300), q.uniform(1500, 2000), 30, 1200 + i) * env(int(.08 * SR), [(0, 0), (.01, .3), (.08, 0)]) * .15
    salva('pe_molhado%d' % i, mix(base, em(sq_, .01), em(gu, .05 + q.uniform(0, .05))), alvo=-26)
print('ok')
