# etapa 2 (faxina e prateleira): objetos que se movem
#  caixa de papelao aberta (corpo + abas), balde com espremedor (alavanca separada), agua do balde, esfregao,
#  carrinho de estoque (quadro + rodizios separados), pano, ralo e torneira de servico do banheiro
# saida: out/etapa2.npz (mesmo formato de extras.npz) e out/etapa2.json
# grupos: 'int' = fixo no mundo (coordenadas do blender); 'obj:<nome>' = objeto que se move (coordenadas locais)
import numpy as np, json, math, sys
src = open('/home/claude/extras/extras.py').read()
exec(src[:src.index('# =============================================================== macanetas')])
e1 = open('/home/claude/extras/etapa1.py').read()
exec(e1[e1.index('def rbox'):e1.index('# ====', e1.index('def rbox'))])
sys.path.insert(0, '/home/claude/cena')
import lib3d, pecas as PC
rng = np.random.default_rng(2994)
INFO = {}

# ---------------------------------------------------------------- geometria do lib3d (pecas da cena) para os grupos daqui
MAPA = dict(plast='plast', metal='aco', rub='borr', paint='esmalte', pext='pintado', fab='fio', gloss='agua')
def doLib(f, filtro=None, **k):
    W = lib3d.Build(None)
    oq = W.quad
    W.quad = lambda mat, *a, **kk: None if mat.startswith('q_') else oq(mat, *a, **kk)
    W.uvr = lambda *a, **kk: (0, 0, 1, 1)
    f(W, **k)
    out = {}
    for (g_, m), L in W.tri.items():
        A = np.concatenate(L)
        P = A[:, :3]; N = A[:, 3:6]; C = A[:, 8:11]
        for t in range(0, len(P), 3):
            pass
        out.setdefault(m, []).append((P, N, C))
    return out
def manda(out, T, g, filtro=None, ex=None):
    """filtro(centroide) -> nome do grupo (ou None para descartar); ex = materiais descartados"""
    for m, L in out.items():
        if ex and m in ex: continue
        for P, N, C in L:
            n = len(P) // 3; tri = P.reshape(n, 3, 3); c = tri.mean(1)
            gg = np.array([filtro(q, m) if filtro else g for q in c], dtype=object)
            for gname in set(gg):
                if gname is None: continue
                sel = np.nonzero(gg == gname)[0]; idx = (sel[:, None] * 3 + np.arange(3)).reshape(-1)
                V = P[idx]; NN = N[idx]; CC = C[idx]
                M(gname, MAPA.get(m, m)).add(T(V), T.n(NN), np.clip(CC, 0, 1), 1., np.arange(len(V)).reshape(-1, 3))

# =============================================================== caixa de papelao aberta
# local: centro da base, frente -y, x = comprido. Paredes com espessura; abas compridas (presas em y = +-BD/2) e curtas (x = +-BW/2)
BW, BD, BH, ESP = .42, .30, .26, .0045
KR = (.37, .245, .125); KR2 = (.32, .21, .105); DENTRO = (.30, .20, .10); CORTE = (.46, .34, .19)
g = 'obj:cx_corpo'; TC = X()
# fundo e paredes (fora e dentro)
rbox(TC, g, 'papelao', (-BW / 2, -BD / 2, 0), (BW / 2, BD / 2, ESP), .002, KR, n=3)
for s in (-1, 1):
    rbox(TC, g, 'papelao', (-BW / 2, s * BD / 2 - (ESP if s > 0 else 0), 0), (BW / 2, s * BD / 2 + (0 if s > 0 else ESP), BH - .002), .0018, KR, n=3)
    rbox(TC, g, 'papelao', (s * BW / 2 - (ESP if s > 0 else 0), -BD / 2 + ESP, 0), (s * BW / 2 + (0 if s > 0 else ESP), BD / 2 - ESP, BH - .002), .0018, KR, n=3)
# dentro mais escuro (sombra) e a borda de cima cortada mais clara
box(TC, g, 'papelao', (-BW / 2 + ESP + .0003, -BD / 2 + ESP + .0003, ESP), (BW / 2 - ESP - .0003, BD / 2 - ESP - .0003, ESP + .0004), DENTRO, ao=.35)
for s in (-1, 1):
    placa(TC, g, 'papelao', [(-BW / 2 + ESP, s * (BD / 2 - ESP - .0003), ESP), (BW / 2 - ESP, s * (BD / 2 - ESP - .0003), ESP), (BW / 2 - ESP, s * (BD / 2 - ESP - .0003), BH - .003), (-BW / 2 + ESP, s * (BD / 2 - ESP - .0003), BH - .003)], DENTRO, n=(0, -s, 0), ao=.45)
    placa(TC, g, 'papelao', [(s * (BW / 2 - ESP - .0003), -BD / 2 + ESP, ESP), (s * (BW / 2 - ESP - .0003), BD / 2 - ESP, ESP), (s * (BW / 2 - ESP - .0003), BD / 2 - ESP, BH - .003), (s * (BW / 2 - ESP - .0003), -BD / 2 + ESP, BH - .003)], DENTRO, n=(-s, 0, 0), ao=.45)
# fita: descendo pelas laterais curtas (a de cima vai nas abas compridas)
FT = (.42, .25, .09)
for s in (-1, 1):
    box(TC, g, 'fita', (s * (BW / 2) - (.0008 if s > 0 else -.0008) - .0004, -.024, BH - .075), (s * (BW / 2) + (.0008 if s > 0 else -.0008) + .0004, .024, BH - .001), FT)
# alcas vazadas nas laterais curtas (furo escuro + borda cortada)
AH = BH - .075
for s in (-1, 1):
    pts = [(s * (BW / 2 + .0004), .042 * math.cos(t), AH + .013 * math.sin(t)) for t in np.linspace(0, 2 * PI, 24, endpoint=False)]
    pts = [(p[0], np.sign(p[1]) * min(abs(p[1]) + .02, .062) if abs(p[1]) > 1e-6 else 0, p[2]) for p in pts]
    placa(TC, g, 'escuro', pts, (.02, .015, .01), n=(s, 0, 0), ao=.1)
    pts2 = [(s * (BW / 2 + .0003), p[1] * 1.08, AH + (p[2] - AH) * 1.25) for p in pts]
    for i in range(len(pts)):
        j = (i + 1) % len(pts)
        placa(TC, g, 'papelao', [pts2[i], pts2[j], pts[j], pts[i]], CORTE, n=(s, 0, 0))
# aba comprida: dobradica no eixo x local, deitada para +y (fechada cobre metade da boca); meia fita por cima e borda cortada
def aba(g, L, W_, cor, fita=False):
    T = X()
    rbox(T, g, 'papelao', (-L / 2, 0, -.0015), (L / 2, W_, .0015), .0012, cor, n=2)
    box(T, g, 'papelao', (-L / 2 + .002, W_ - .0006, -.0016), (L / 2 - .002, W_ + .0002, .0016), CORTE)
    if fita:
        box(T, g, 'fita', (-L / 2 - .0008, W_ - .024, .0015), (L / 2 + .0008, W_ - .0004, .0023), FT)
        # ponta rasgada da fita na borda
        for i in range(9):
            x = -L / 2 + (i + .5) * L / 9
            box(T, g, 'fita', (x - .012, W_ - .0004, .0015), (x + .012, W_ + .0006 + .0015 * (i % 3), .0021), FT)
aba('obj:cx_abaL', BW - .004, BD / 2 - .0015, KR2, fita=True)
aba('obj:cx_abaC', BD - 2 * ESP - .004, BW / 2 - .06, KR2)
INFO['caixa2'] = dict(w=BW, d=BD, h=BH, esp=ESP, abaL=dict(L=BW - .004, W=BD / 2 - .0015), abaC=dict(L=BD - 2 * ESP - .004, W=BW / 2 - .06))

# =============================================================== balde (com espremedor) e alavanca do espremedor
# local: centro da base do balde (como na cena: P_balde em (0,0,0)), frente -y; espremedor em +y
bal = doLib(PC.P_balde)
def filtroBalde(c, m):
    if m == 'gloss': return None
    if c[0] > .160 and c[2] > .50: return 'obj:balde_alavanca'
    return 'obj:balde'
manda(bal, X(), None, filtroBalde)
INFO['balde'] = dict(eixo=[0, .17, .515], pega=[.192, .033, .835], aro=[0, -.215, .462], esfregao=[0, .10, .56], esp=[0, .215, .55])
# agua (superelipse em aneis, turva) e espuma; a cor da agua e mudada pelo jogo (suja)
def superelipse(rx, ry, e, k=64):
    t = np.linspace(0, 2 * PI, k, endpoint=False); c, s = np.cos(t), np.sin(t)
    return np.stack([rx * np.sign(c) * np.abs(c) ** e, ry * np.sign(s) * np.abs(s) ** e], 1)
zw = .255
ring = superelipse(.150, .218, .80)
V = [(0, 0, zw)]; C = [(.62, .66, .62)]
for a in (.25, .5, .75, .92, 1.0):
    for p in ring: V.append((p[0] * a, p[1] * a, zw)); C.append(tuple(np.array((.62, .66, .62)) * (1 - .30 * a) + rng.normal(0, .02, 3)))
k = len(ring); Fw = [(0, 1 + i, 1 + (i + 1) % k) for i in range(k)]
for r in range(4):
    for i in range(k):
        a, b = 1 + r * k + i, 1 + r * k + (i + 1) % k; c2, d = a + k, b + k; Fw += [(a, c2, d), (a, d, b)]
M('obj:balde_agua', 'agua').add(np.array(V), np.tile([0, 0, 1.], (len(V), 1)), np.clip(np.array(C), 0, 1), 1., Fw)
for i in range(120):
    t = rng.uniform(0, 2 * PI); rr = rng.uniform(.90, .99) if i < 95 else rng.uniform(.2, .8)
    c, s = math.cos(t), math.sin(t); x = .150 * np.sign(c) * abs(c) ** .8 * rr; y = .218 * np.sign(s) * abs(s) ** .8 * rr
    if i >= 95 and rng.random() < .4: continue
    sz = rng.uniform(.004, .011); g_ = rng.uniform(.50, .64)
    elipsoide(X(), 'obj:balde_espuma', 'espuma', (x, y, zw + .0008), (sz * 1.5, sz * rng.uniform(.8, 1.3), sz * .16), (g_, g_ * 1.01, g_ * .98), seg=9)
for i in range(30):
    t = rng.uniform(0, 2 * PI); rr = rng.uniform(.3, .97); c, s = math.cos(t), math.sin(t)
    x = .150 * np.sign(c) * abs(c) ** .8 * rr; y = .218 * np.sign(s) * abs(s) ** .8 * rr; b = rng.uniform(.0015, .0035)
    elipsoide(X(), 'obj:balde_espuma', 'bolha', (x, y, zw + b * .3), (b, b, b * .8), (.80, .84, .86), seg=8)
INFO['agua'] = dict(z=zw)

# =============================================================== esfregao
# cabo (com a bracadeira e a cinta dos fios): origem no centro da cabeca, cabo para +z (comprimento L)
# fios pendurados (no balde, carregando): mesma origem; fios no chao (esfregando): origem no chao, debaixo da cabeca, z para cima
Lc = 1.36
TE = X()
lathe(TE, 'obj:esfregao_cabo', 'madeira', [(.0125, .03 + q * Lc / 16) for q in range(17)], 14, (.62, .44, .24))
lathe(TE, 'obj:esfregao_cabo', 'plast', [(.0001, Lc + .07), (.0135, Lc + .068), (.0150, Lc + .05), (.0150, Lc - .02), (.0132, Lc - .03)], 14, (.62, .08, .06))
lathe(TE, 'obj:esfregao_cabo', 'plast', [(.013, .095), (.024, .075), (.030, .035), (.030, .002), (.026, -.006)], 18, (.70, .66, .18))
lathe(TE.sub(np.diag([1, .42, 1])), 'obj:esfregao_cabo', 'fio', [(.050, -.032), (.058, -.026), (.058, -.006), (.050, .000)], 24, (.55, .60, .50), ao=.9)
for i in range(420):
    a = rng.uniform(-1, 1); b = rng.uniform(-1, 1)
    if a * a + b * b > 1.0: a, b = a * .7, b * .7
    x0 = a * .050; y0 = b * .020; L = rng.uniform(.14, .22)
    sx = a * rng.uniform(.03, .11) + rng.normal(0, .014); sy = b * .07 + rng.normal(0, .02)
    nseg = 8; P = []; wob = rng.normal(0, .006, (nseg, 2)); ph = rng.uniform(0, 6.28)
    for j_ in range(nseg):
        t = j_ / (nseg - 1)
        P.append((x0 + sx * t ** .8 + .010 * math.sin(ph + 8 * t) * t + wob[j_, 0] * t, y0 + sy * t ** .7 + .010 * math.cos(ph + 6 * t) * t + wob[j_, 1] * t, -.022 - L * t * (1 - .12 * t)))
    base_ = np.array([.80, .76, .66]) * rng.uniform(.78, 1.0); tip = base_ * np.array([.52, .52, .50])
    Cc = np.array([base_ * (1 - t) + tip * t for t in np.linspace(0, 1, nseg) ** 1.6])
    tubo(TE, 'obj:esfregao_fios', 'fio', np.array(P), rng.uniform(.0042, .0058), 6, Cc, ao=.85, cap=True)
# fios espalhados no chao: saem da cinta (a ~5 cm do chao), descem e deitam em leque, com ondas
HZ = .052
for i in range(380):
    a = rng.uniform(-1, 1); b = rng.uniform(-1, 1)
    if a * a + b * b > 1.0: a, b = a * .7, b * .7
    x0 = a * .050; y0 = b * .020; ang = math.atan2(y0 * 2.2 + rng.normal(0, .3), x0 + rng.normal(0, .02)) + rng.normal(0, .35)
    L = rng.uniform(.13, .25); nseg = 9; P = []; ph = rng.uniform(0, 6.28); dw = rng.normal(0, .5)
    for j_ in range(nseg):
        t = j_ / (nseg - 1)
        r = .012 + L * t ** 1.1; aa = ang + dw * t * .5 + .18 * math.sin(ph + t * 7)
        z = HZ - .022 - (HZ - .022 - .0035) * min(1, t * 3.2) ** .7 + .0025 * math.sin(ph * 2 + t * 11) * t
        P.append((x0 + math.cos(aa) * r * (1.25 if abs(math.cos(aa)) > .7 else 1), y0 + math.sin(aa) * r * .85, z))
    base_ = np.array([.80, .76, .66]) * rng.uniform(.78, 1.0); tip = base_ * np.array([.55, .55, .52])
    Cc = np.array([base_ * (1 - t) + tip * t for t in np.linspace(0, 1, nseg) ** 1.4])
    tubo(X(), 'obj:esfregao_chao', 'fio', np.array(P), rng.uniform(.0040, .0056), 5, Cc, ao=.8, cap=True)
INFO['esfregao'] = dict(L=Lc, hz=HZ)

# =============================================================== carrinho de estoque (quadro sem rodas) e rodizio
car = doLib(PC.P_carrinho)
def filtroCar(c, m):
    # rodizios: abaixo das bandejas (z < .17) perto dos cantos
    if c[2] < .172 and abs(abs(c[0]) - (.46 - .07)) < .09 and abs(abs(c[1]) - (.29 - .055)) < .09: return None
    return 'obj:carrinho'
manda(car, X(), None, filtroCar)
def rodaLib(W, parte):
    PC.roda(W, 0, 0)
ro = doLib(rodaLib, parte=None)
r_ = .062
def filtroRoda(c, m):
    # pneu e cubo: perto do eixo (y=.028, z=r)
    if m in ('rub', 'pext') and math.hypot(c[1] - .028, c[2] - r_) < r_ + .004: return 'obj:roda_pneu'
    return 'obj:roda_garfo'
# o pneu fica com a origem no eixo para girar
manda(ro, X(np.eye(3), (0, 0, 0)), None, filtroRoda)
for k_ in list(OUT):
    if k_.startswith('obj:roda_pneu|'):
        m_ = OUT[k_]; m_.V = [v - np.array([0, .028, r_]) for v in m_.V]
INFO['carrinho'] = dict(X=.46, Y=.29, bandejas=[.205, .735], alca=[.565, 0, 1.005], rodas=[[sx * (.46 - .07), sy * (.29 - .055)] for sx in (-1, 1) for sy in (-1, 1)], eixo=[0, .028, r_], r=r_)

# =============================================================== pano de limpeza (flanela vermelha dobrada)
# local: centro, deitado no plano xy, frente +z; ~.15 x .11 dobrado
def pano(g):
    """flanela vermelha amassada na mao: dobrada em tres, com vincos e pontas soltas"""
    T = X(); n = 16; w, h = .135, .10
    for camada in range(3):
        Vv = []; Cc = []
        for j in range(n + 1):
            for i in range(n + 1):
                u = i / n - .5; v = j / n - .5
                vinco = .006 * math.sin(u * 13 + camada * 1.7 + v * 4) + .004 * math.cos(v * 17 - camada)
                bolha = .010 * math.exp(-((u - .15 * (camada - 1)) ** 2 + (v + .1) ** 2) * 9)
                borda = .006 * (abs(u) > .38) * math.sin(v * 21 + camada) + .007 * (abs(v) > .38) * math.cos(u * 19)
                z = camada * .0038 + vinco + bolha + borda + .006 * (u * u + v * v)
                Vv.append((u * w * (1 - .05 * camada) + .004 * math.sin(v * 11 + camada), v * h * (1 - .06 * camada) + .003 * math.cos(u * 9), z))
                q = .78 + .14 * rng.random(); lista = (int((u + .5) * 9 + camada) % 4 == 0) or (int((v + .5) * 9) % 4 == 0)
                Cc.append((.70 * q, .64 * q, .58 * q) if lista else (.56 * q, .06 * q, .05 * q))
        Ff = []
        for j in range(n):
            for i in range(n):
                k0 = j * (n + 1) + i; Ff += [(k0, k0 + 1, k0 + n + 2), (k0, k0 + n + 2, k0 + n + 1)]
        Vv = np.array(Vv); Ff_ = np.array(Ff)
        tri = Vv[Ff_]; fn = np.cross(tri[:, 1] - tri[:, 0], tri[:, 2] - tri[:, 0]); Nv = np.zeros_like(Vv)
        for q_ in range(3): np.add.at(Nv, Ff_[:, q_], fn)
        M(g, 'fio').add(T(Vv), T.n(un(Nv)), np.array(Cc), 1., Ff)
        M(g, 'fio').add(T(Vv - np.array([0, 0, .0012])), T.n(-un(Nv)), np.array(Cc) * .8, .8, Ff_[:, ::-1])
pano('obj:pano')
INFO['pano'] = dict(w=.135, h=.10)

# =============================================================== banheiro: ralo no chao e torneira de servico baixa (onde troca a agua)
RX, RY = 6.05, 17.95
lathe(X(np.eye(3), (RX, RY, F)), 'int', 'aco', [(.0001, .0012), (.068, .0012), (.075, .0005), (.078, -.0005)], 28, (.55, .56, .57))
for i in range(-4, 5):
    box(X(np.eye(3), (RX, RY, F)), 'int', 'escuro', (i * .013 - .0035, -.052 + abs(i) * .004, .0013), (i * .013 + .0035, .052 - abs(i) * .004, .0016), (.03, .03, .03), ao=.2)
# torneira de parede (bico para baixo) a 55 cm do chao, na parede do fundo do banheiro (y = 19.04)
TT = X(rotz(PI), (RX, 19.03, F + .55))
lathe(TT.sub(rotx(PI / 2)), 'int', 'cromo', [(.0001, 0), (.030, 0), (.030, .006), (.016, .010), (.014, .034)], 20, (.75, .75, .76))
tubo(TT, 'int', 'cromo', np.array([(0, .030, 0), (0, .140, 0), (0, .170, -.014), (0, .178, -.044)]), .0105, 14, (.75, .75, .76))
lathe(TT.sub(np.eye(3), (0, .178, -.044)), 'int', 'cromo', [(.0122, -.012), (.0122, .004), (.0001, .004)], 16, (.72, .72, .73))
INFO['torneira'] = dict(bico=[float(v) for v in TT((0, .178, -.058))], registro=[float(v) for v in TT((0, .060, .030))], ralo=[RX, RY])
# registro (gira quando abre): objeto proprio
TR = X()
lathe(TR, 'obj:registro', 'cromo', [(.0001, 0), (.008, 0), (.008, .016)], 12, (.75, .75, .76))
for a in range(4):
    R_ = rotz(a * PI / 2)
    tubo(X(R_), 'obj:registro', 'cromo', np.array([(0, 0, .016), (.026, 0, .019)]), .0045, 8, (.78, .78, .79))
    elipsoide(X(R_), 'obj:registro', 'cromo', (.027, 0, .019), (.0065, .0065, .0065), (.78, .78, .79), seg=10)
lathe(TR, 'obj:registro', 'plast', [(.0001, .022), (.007, .022), (.007, .024)], 12, (.75, .12, .10))

# =============================================================== lixeira do salao: tampa (cupula com a porta PUSH) e o saco
# local: centro da base da lixeira, como na cena (P_lixeira). A tampa sai inteira para tirar o saco
lix = doLib(PC.P_lixeira)
def filtroLix(c, m):
    if m == 'plast' and .74 < c[2] < .83: return 'obj:lix_borda'
    if c[2] > .832 or (m in ('paint',) and c[2] > .84): return 'obj:lix_tampa'
    return None
manda(lix, X(), None, filtroLix)
# saco cheio: plastico preto, cheio de volumes, com o no em cima (local: centro da base)
def sacoCheio(g, seed=4, h=.62, r=.22):
    R_ = np.random.default_rng(seed); nu, nv = 40, 26; V = []; Nn = []; C = []
    bumps = [(R_.uniform(0, 2 * PI), R_.uniform(.1, .9), R_.uniform(.05, .11), R_.uniform(.02, .05)) for _ in range(26)]
    for j in range(nv + 1):
        v = j / nv
        for i in range(nu + 1):
            a = i / nu * 2 * PI
            # perfil: fundo arredondado, barriga, gargalo torcido em cima
            if v < .82: rr = r * (math.sin(min(1, v / .18) * PI / 2) ** .6) * (1 - .25 * max(0, v - .55) / .27); z = h * .82 * v
            else: t = min(1., (v - .82) / .18); rr = r * .70 * max(0., 1 - t) ** 1.6 + .012; z = h * .82 + h * .18 * t
            for (ba, bv, bw, bd) in bumps:
                dd = math.atan2(math.sin(a - ba), math.cos(a - ba)); q = math.exp(-(dd / (bw * 4)) ** 2 - ((v - bv) / (bw * 1.4)) ** 2)
                rr += bd * q * (v < .82)
            rr += .004 * math.sin(a * 9 + v * 13) * (v < .82)
            V.append((rr * math.cos(a), rr * math.sin(a) * .92, z)); C.append((.030, .030, .034))
    V = np.array(V); Ff = []
    for j in range(nv):
        for i in range(nu):
            k0 = j * (nu + 1) + i; Ff += [(k0, k0 + 1, k0 + nu + 2), (k0, k0 + nu + 2, k0 + nu + 1)]
    Ff = np.array(Ff); tri = V[Ff]; fn = np.cross(tri[:, 1] - tri[:, 0], tri[:, 2] - tri[:, 0]); Nv = np.zeros_like(V)
    for q in range(3): np.add.at(Nv, Ff[:, q], fn)
    Nv = un(Nv); dot = (Nv * (V - np.array([0, 0, h * .4]))).sum(1); Nv[dot < 0] *= -1
    M(g, 'pvc').add(V, Nv, np.array(C), 1., Ff)
    # no: duas orelhas
    for s_ in (-1, 1):
        elipsoide(X(rotz(s_ * .5)), g, 'pvc', (s_ * .03, 0, h + .015), (.035, .012, .022), (.03, .03, .034), seg=10)
sacoCheio('obj:saco_cheio')
# boca da lixeira vazia com saco novo (mesma forma da borda, mais limpa, para depois da troca): usa lix_borda
INFO['lixeira'] = dict(p=[-12.62, 2.75], rz=PI / 2, boca=.83, saco_h=.62)
INFO['cacamba'] = dict(p=[-6.5, 26.2], rz=PI, alto=1.42)

D_ = {}
for k, m in OUT.items():
    if not m.V: continue
    D_[k + '|V'] = np.concatenate(m.V).astype(np.float32); D_[k + '|N'] = un(np.concatenate(m.N)).astype(np.float32)
    D_[k + '|C'] = np.clip(np.concatenate(m.C), 0, 1).astype(np.float32); D_[k + '|A'] = np.concatenate(m.A).astype(np.float32); D_[k + '|F'] = np.concatenate(m.F).astype(np.uint32)
np.savez_compressed('/home/claude/extras/out/etapa2.npz', **D_)
json.dump(INFO, open('/home/claude/extras/out/etapa2.json', 'w'), indent=0)
print({k: (sum(len(v) for v in m.V), sum(len(f) for f in m.F)) for k, m in OUT.items()})
