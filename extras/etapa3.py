# etapa 3 (Ray entra na loja): o caixa
#  leitor de codigo de barras no balcao, console das bombas, bandeja da gaveta (notas com presilhas e moedas),
#  presilha das notas, moedas (1, 5, 10 e 25 centavos), sacola de papel aberta e dobrada, carteira do Ray
# saida: out/etapa3.npz (mesmo formato de extras.npz) e out/etapa3.json
# grupos: 'int' = fixo no mundo (coordenadas do blender); 'obj:<nome>' = objeto que se move (coordenadas locais)
import numpy as np, json, math, sys
src = open('/home/claude/extras/extras.py').read()
exec(src[:src.index('# =============================================================== macanetas')])
e1 = open('/home/claude/extras/etapa1.py').read()
exec(e1[e1.index('def rbox'):e1.index('# ====', e1.index('def rbox'))])
rng = np.random.default_rng(1994)
INFO = {}
CT = F + .98  # tampo do balcao
lin = lambda c: tuple((np.array(c, float) / 255.) ** 2.2)

def faixa(T, g, m, curva, x0, x1, col, ao=1., nx=1):
    """curva [(y,z)] varrida no eixo x de x0 a x1 (normais da curva, lado de cima/dentro)"""
    C = np.asarray(curva, float); k = len(C); d = np.gradient(C, axis=0); V = []; N = []
    for i in range(nx + 1):
        x = x0 + (x1 - x0) * i / nx
        for j in range(k): V.append((x, C[j, 0], C[j, 1])); n = np.array([0, -d[j, 1], d[j, 0]]); N.append(n / (np.linalg.norm(n) + 1e-12))
    Fc = []
    for i in range(nx):
        for j in range(k - 1): a, b = i * k + j, (i + 1) * k + j; Fc += [(a, b, b + 1), (a, b + 1, a + 1)]
    V = np.array(V); N = np.array(N); F_ = np.array(Fc); tri = V[F_]; nn = np.cross(tri[:, 1] - tri[:, 0], tri[:, 2] - tri[:, 0]); dd = (nn * N[F_].mean(1)).sum(1); F_[dd < 0] = F_[dd < 0][:, ::-1]
    M(g, m).add(T(V), T.n(N), col, ao, F_)

# =============================================================== leitor de codigo de barras (de balcao, 1994)
# local: x ao longo do balcao (y do mundo), -y para o jogador (+x do mundo), z para cima
SC_P = (7.13, 4.10, CT); SC_RZ = PI / 2
T = X(rotz(SC_RZ), SC_P); g = 'int'
CAR = lin((38, 38, 42)); CAR2 = lin((24, 24, 27)); BOR = lin((16, 16, 18))
SW, SD, SH = .25, .165, .034
rbox(T, g, 'plast', (-SW / 2, -SD / 2, 0), (SW / 2, SD / 2, SH), .011, CAR, n=4)
# pezinhos de borracha
for sx in (-1, 1):
    for sy in (-1, 1): box(T, g, 'borr', (sx * .10 - .012, sy * .06 - .012, -.001), (sx * .10 + .012, sy * .06 + .012, .002), BOR)
# moldura da janela (aco escovado) e o vidro escuro, um pouco abaixo do topo
GW, GD = .135, .088
for a, b in (((-GW / 2 - .012, -GD / 2 - .012), (GW / 2 + .012, -GD / 2)), ((-GW / 2 - .012, GD / 2), (GW / 2 + .012, GD / 2 + .012)), ((-GW / 2 - .012, -GD / 2), (-GW / 2, GD / 2)), ((GW / 2, -GD / 2), (GW / 2 + .012, GD / 2))):
    box(T, g, 'aco', (a[0], a[1], SH - .0005), (b[0], b[1], SH + .0015), lin((150, 150, 152)))
box(T, g, 'plast', (-GW / 2, -GD / 2, SH - .004), (GW / 2, GD / 2, SH - .003), lin((10, 4, 4)), ao=.6)
INFO['leitor'] = dict(p=list(SC_P), rz=SC_RZ, vidro=[GW, GD, SH - .0025], alto=SH)
# faixa de borracha na frente (onde se apoia o pulso) e o led
box(T, g, 'borr', (-SW / 2 + .02, -SD / 2 - .002, .010), (SW / 2 - .02, -SD / 2 + .001, .018), BOR)
lathe(T.sub(rotx(PI / 2), (.085, -SD / 2 - .0005, .024)), g, 'plast', [(.0035, 0), (.0035, .0012), (1e-4, .0016)], 10, lin((60, 160, 60)), cap=True)
# cabo enrolado indo para o caixa (pela lateral direita)
P = [(SW / 2 - .01, .03, .012), (SW / 2 + .03, .035, .006), (SW / 2 + .09, .05, .004), (SW / 2 + .16, .07, .004), (SW / 2 + .24, .06, .006), (SW / 2 + .30, .03, .02), (SW / 2 + .33, .015, .05)]
tubo(T, g, 'borr', P, .0032, 8, BOR)

# =============================================================== console das bombas (Gilbarco de balcao)
CO_P = (7.17, 5.27, CT); CO_RZ = PI / 2
T = X(rotz(CO_RZ), CO_P)
CW, CD, H0, H1 = .22, .15, .032, .078  # largura, fundo, altura na frente e atras
BEG = lin((182, 176, 160)); BEG2 = lin((150, 144, 128)); PAINEL = lin((30, 32, 34))
# corpo: perfil inclinado (frente baixa para o jogador em -y)
prof = [(-CD / 2, 0), (CD / 2, 0), (CD / 2, H1), (-CD / 2 + .012, H0 + .004), (-CD / 2, H0)]
for sx in (-1, 1):
    Q = [(sx * CW / 2, y, z) for y, z in prof]; placa(T, g, 'plast', Q, BEG2, n=(sx, 0, 0))
for i in range(len(prof)):
    a, b = prof[i], prof[(i + 1) % len(prof)]; e = np.array([0, b[0] - a[0], b[1] - a[1]]); n = np.array([0, e[2], -e[1]])
    if np.dot(n, np.array([0, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - H0 / 2])) < 0: n = -n
    placa(T, g, 'plast', [(-CW / 2, a[0], a[1]), (CW / 2, a[0], a[1]), (CW / 2, b[0], b[1]), (-CW / 2, b[0], b[1])], BEG, n=n)
# painel inclinado escuro (o desenho com os visores vem do jogo) e teclas
ang = math.atan2(H1 - H0 - .004, CD - .012); up = np.array([0, -math.sin(ang), math.cos(ang)]); ax_ = np.array([0, math.cos(ang), math.sin(ang)])
o0 = np.array([0, -CD / 2 + .012, H0 + .004]) + up * .0012
pc = lambda u, v: o0 + np.array([u, 0, 0]) + ax_ * v
L_ = math.hypot(CD - .012, H1 - H0 - .004)
placa(T, g, 'plast', [pc(-CW / 2 + .012, .010), pc(CW / 2 - .012, .010), pc(CW / 2 - .012, L_ - .010), pc(-CW / 2 + .012, L_ - .010)], PAINEL, n=up)
INFO['console'] = dict(p=list(CO_P), rz=CO_RZ, w=CW - .024, h=L_ - .020, c=list(pc(0, L_ / 2) + up * .0004), up=list(up), ax=list(ax_))
# quatro teclas quadradas (uma por bomba) na parte baixa do painel, e duas de funcao
TECLAS = []
for i in range(4):
    u = -.072 + i * .048; c = pc(u, .028) + up * .0012
    Tk = X(T.R @ np.column_stack([[1, 0, 0], ax_, up]), T(c))
    rbox(Tk, g, 'plast', (-.0145, -.011, 0), (.0145, .011, .007), .002, lin((205, 200, 185)), n=2)
    TECLAS.append(list(T(c)))
INFO['console']['teclas'] = TECLAS
# pe de borracha e o cabo saindo por tras
for sx in (-1, 1):
    for sy in (-1, 1): box(T, g, 'borr', (sx * .09 - .01, sy * .055 - .01, -.001), (sx * .09 + .01, sy * .055 + .01, .002), BOR)
tubo(T, g, 'borr', [(-.06, CD / 2 - .01, .02), (-.06, CD / 2 + .02, .01), (-.08, CD / 2 + .05, .004), (-.14, CD / 2 + .06, .004)], .003, 8, BOR)

# =============================================================== bandeja da gaveta (se move com a gaveta)
# local = o referencial do caixa em metros, gaveta aberta: x para a direita do jogador, -y para o jogador, z para cima
# dentro: x -.1435 .. .1763, y -.354 .. -.123, fundo z .035
g = 'obj:bandeja'; T = X()
X0, X1, Y0, Y1, Z0 = -.1435, .1763, -.354, -.123, .035
PR = lin((20, 20, 22)); PR2 = lin((34, 34, 37))
YM = -.290  # divisa entre moedas (frente) e notas (fundo)
box(T, g, 'plast', (X0, YM + .003, Z0), (X1, Y1, Z0 + .003), PR, ao=.75)
# divisorias das notas (4 casas de .08)
WN = (X1 - X0) / 4
for i in range(1, 4):
    x = X0 + WN * i; rbox(T, g, 'plast', (x - .0018, YM, Z0), (x + .0018, Y1 - .002, Z0 + .045), .0012, PR2, n=2)
rbox(T, g, 'plast', (X0, YM - .002, Z0), (X1, YM + .003, Z0 + .052), .0015, PR2, n=2)
# moedas: 5 conchas com o fundo curvo (frente para o jogador)
WM = (X1 - X0) / 5
curva = [(Y0 + .004 + (YM - Y0 - .006) * t, Z0 + .006 + .028 * (1 - math.sin(PI * t)) ** 1.6 * (1.15 if t < .5 else .7)) for t in np.linspace(0, 1, 12)]
for i in range(5):
    x0 = X0 + WM * i + .002; x1 = X0 + WM * (i + 1) - .002
    faixa(T, g, 'plast', curva, x0, x1, PR, ao=.7, nx=2)
    if i: rbox(T, g, 'plast', (X0 + WM * i - .002, Y0, Z0), (X0 + WM * i + .002, YM, Z0 + .040), .0012, PR2, n=2)
# borda frontal da bandeja (aba para puxar)
rbox(T, g, 'plast', (X0, Y0 - .001, Z0), (X1, Y0 + .004, Z0 + .046), .0015, PR2, n=2)
INFO['bandeja'] = dict(notas=[[X0 + WN * (i + .5), (YM + Y1) / 2, Z0 + .003] for i in range(4)], wn=WN, dn=Y1 - YM,
                       moedas=[[X0 + WM * (i + .5), (Y0 + YM) / 2, Z0 + .006] for i in range(5)], wm=WM, dm=YM - Y0,
                       ordemN=[20, 10, 5, 1], ordemM=[0, 25, 10, 5, 1], curso=.154, reg=dict(p=[6.98, 4.7, CT], rz=PI / 2 + .05))
# presilha de arame com rolete (uma por casa de nota): local, articulada no fundo (y = 0), apontando para -y
g = 'obj:presilha'; T = X()
AR = lin((170, 170, 168))
for sx in (-1, 1): tubo(T, g, 'aco', [(sx * .026, 0, 0), (sx * .026, -.02, -.004), (sx * .022, -.045, -.010), (sx * .018, -.062, -.013)], .0016, 6, AR)
tubo(T, g, 'aco', [(-.026, 0, 0), (.026, 0, 0)], .0022, 8, AR)
lathe(T.sub(roty(PI / 2), (0, -.064, -.013)), g, 'plast', [(.0058, -.022), (.0064, -.020), (.0064, .020), (.0058, .022)], 14, lin((30, 30, 32)), cap=True, ax='z')
box(T, g, 'aco', (-.006, -.004, -.004), (.006, .004, .004), AR)
INFO['presilha'] = dict(piv=[0, -.118, Z0 + .022], comp=.064)

# =============================================================== moedas (raio e espessura reais)
MOEDAS = {1: (.009525, .00152, 'cobre', lin((150, 88, 52))), 5: (.010605, .00195, 'aco', lin((150, 150, 146))), 10: (.008955, .00135, 'aco', lin((162, 162, 160))), 25: (.012130, .00175, 'aco', lin((158, 158, 154)))}
for v, (r, t, m, c) in MOEDAS.items():
    g = 'obj:moeda%d' % v; T = X()
    prof = [(1e-4, t * .80), (r * .55, t * .84), (r * .80, t * .80), (r * .86, t * .97), (r * .93, t), (r, t * .88), (r, t * .12), (r * .93, 0), (r * .86, t * .03), (r * .80, t * .20), (r * .55, t * .16), (1e-4, t * .20)]
    lathe(T, g, m, prof, 28, c)
INFO['moedas'] = {str(v): dict(r=r, t=t) for v, (r, t, m, c) in MOEDAS.items()}

# =============================================================== sacola de papel (aberta) e dobrada
KR = lin((176, 132, 88)); KR2 = lin((150, 110, 70)); KRD = lin((120, 86, 54))
BW_, BD_, BH_ = .18, .11, .30
g = 'obj:saco'; T = X()
def parede(T, g, p0, du, dv, nu, nv, col, n, bojo=.004, ao=1., borda=None):
    V = []; N = []; Fc = []
    for i in range(nu + 1):
        for j in range(nv + 1):
            u, v = i / nu, j / nv; b = bojo * math.sin(PI * u) * (math.sin(PI * min(1, v * 1.2)) if v < .9 else .9)
            z = borda(u) if (borda and j == nv) else 0
            p = np.array(p0) + np.array(du) * u + np.array(dv) * v + np.array(n) * b + np.array([0, 0, z]); V.append(p); N.append(n)
    for i in range(nu):
        for j in range(nv): a, b = i * (nv + 1) + j, (i + 1) * (nv + 1) + j; Fc += [(a, b, b + 1), (a, b + 1, a + 1)]
    V = np.array(V); F_ = np.array(Fc); tri = V[F_]; nn = np.cross(tri[:, 1] - tri[:, 0], tri[:, 2] - tri[:, 0]); dd = nn @ np.array(n, float); F_[dd < 0] = F_[dd < 0][:, ::-1]
    M(g, 'papel').add(T(V), T.n(np.array(N, float)), col, ao, F_)
    # lado de dentro (mais escuro)
    F2 = F_[:, ::-1]; M(g, 'papel').add(T(V - np.array(n) * .0006), T.n(-np.array(N, float)), KRD, ao * .55, F2)
serra = lambda u: .0035 * abs(((u * 26) % 1) - .5) * 2 - .0018
parede(T, g, (-BW_ / 2, -BD_ / 2, 0), (BW_, 0, 0), (0, 0, BH_), 12, 10, KR, (0, -1, 0), borda=serra)
parede(T, g, (BW_ / 2, BD_ / 2, 0), (-BW_, 0, 0), (0, 0, BH_), 12, 10, KR, (0, 1, 0), borda=serra)
# laterais com a prega (dobra para dentro no meio)
for sx in (-1, 1):
    for h in (0, 1):
        y0 = -BD_ / 2 if h == 0 else 0; y1 = 0 if h == 0 else BD_ / 2
        V = [(sx * BW_ / 2, y0, 0), (sx * (BW_ / 2 - (.0 if h == 0 else .012)), y1, 0), (sx * (BW_ / 2 - (.0 if h == 0 else .012)), y1, BH_), (sx * BW_ / 2, y0, BH_)]
        if h == 0: V = [(sx * BW_ / 2, y0, 0), (sx * (BW_ / 2 - .012), y1, 0), (sx * (BW_ / 2 - .012), y1, BH_), (sx * BW_ / 2, y0, BH_)]
        else: V = [(sx * (BW_ / 2 - .012), y0, 0), (sx * BW_ / 2, y1, 0), (sx * BW_ / 2, y1, BH_), (sx * (BW_ / 2 - .012), y0, BH_)]
        V = np.array(V); n = un(np.cross(V[1] - V[0], V[2] - V[0])); n = n if n[0] * sx > 0 else -n
        placa(T, g, 'papel', V, KR2, n=n); placa(T, g, 'papel', V - n * .0006, KRD, n=-n, ao=.5)
box(T, g, 'papel', (-BW_ / 2, -BD_ / 2, 0), (BW_ / 2, BD_ / 2, .002), KR2, ao=.6)
INFO['saco'] = dict(w=BW_, d=BD_, h=BH_)
# dobrada (chata), com as pregas aparecendo
g = 'obj:saco_dob'; T = X()
rbox(T, g, 'papel', (-BW_ / 2, -.0015, 0), (BW_ / 2, .0015, BH_ + .02), .0012, KR, n=2)
box(T, g, 'papel', (-BW_ / 2 + .006, -.0021, .02), (BW_ / 2 - .006, -.0014, .14), KR2)
for sx in (-1, 1): box(T, g, 'papel', (sx * (BW_ / 2 - .012) - .0006, -.0022, .0), (sx * (BW_ / 2 - .012) + .0006, -.0016, BH_ + .02), KRD)
# pilha de sacolas dobradas no balcao (cada uma deitada) - fixa; a de cima e um objeto
PI_P = (7.15, 3.33, CT); g = 'int'; T = X(rotz(PI / 2), PI_P)
for i in range(14):
    a = rng.uniform(-.03, .03); dx, dy = rng.uniform(-.004, .004, 2)
    Tk = T.sub(rotz(a) @ rotx(-PI / 2), (dx, dy + (BH_ + .02) / 2 - .16, .0032 * i + .0016))
    rbox(Tk, g, 'papel', (-BW_ / 2, -.0015, 0), (BW_ / 2, .0015, BH_ + .02), .0012, KR if i % 3 else KR2, n=2)
INFO['pilha'] = dict(p=list(PI_P), rz=PI / 2, topo=CT + .0032 * 14 + .002, n=14)
INFO['lugarSaco'] = dict(p=[7.12, 3.72, CT], rz=PI / 2)

# =============================================================== carteira do Ray (duas metades, dobradica em x = 0)
CU = lin((72, 44, 26)); CU2 = lin((52, 30, 18)); CUD = lin((36, 22, 14))
for nome, sx in (('cart_a', -1), ('cart_b', 1)):
    g = 'obj:' + nome; T = X()
    rbox(T, g, 'madeira', (min(0, sx * .108), -.044, 0), (max(0, sx * .108), .044, .0045), .002, CU, n=3)
    box(T, g, 'madeira', (min(0, sx * .104) + (.004 if sx > 0 else 0), -.040, .0045), (max(0, sx * .104) - (.004 if sx < 0 else 0), .040, .0052), CU2)
    # costura
    for y in (-.041, .041): box(T, g, 'fio', (min(0, sx * .105), y - .0006, .0046), (max(0, sx * .105), y + .0006, .0050), lin((150, 130, 100)))
    if sx > 0:  # bolsos de cartao
        for k in range(3): box(T, g, 'madeira', (.012, -.040 + k * .012, .0052 + k * .0006), (.100, -.028 + k * .012, .0058 + k * .0006), CUD if k % 2 else CU2)
INFO['carteira'] = dict(w=.108, d=.088)

D_ = {}
for k, m in OUT.items():
    if not m.V: continue
    D_[k + '|V'] = np.concatenate(m.V).astype(np.float32); D_[k + '|N'] = un(np.concatenate(m.N)).astype(np.float32)
    D_[k + '|C'] = np.clip(np.concatenate(m.C), 0, 1).astype(np.float32); D_[k + '|A'] = np.concatenate(m.A).astype(np.float32); D_[k + '|F'] = np.concatenate(m.F).astype(np.uint32)
np.savez_compressed('/home/claude/extras/out/etapa3.npz', **D_)
json.dump(INFO, open('/home/claude/extras/out/etapa3.json', 'w'), indent=0)
print({k: (sum(len(v) for v in m.V), sum(len(f) for f in m.F)) for k, m in OUT.items()})
