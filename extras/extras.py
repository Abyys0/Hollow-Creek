# objetos novos feitos em codigo: macanetas das portas, balde e esfregao, evaporador da camara fria
# saida: out/extras.npz  (cada malha: grupo|material -> V,N,C,A,F) e out/extras.json (pivos dos ventiladores)
import numpy as np, json, math, random
PI = math.pi
F = .15; H2 = F + 2.75
un = lambda v: v / (np.linalg.norm(v, axis=-1, keepdims=True) + 1e-12)
def rotz(a): c, s = math.cos(a), math.sin(a); return np.array([[c, -s, 0], [s, c, 0], [0, 0, 1.]])
def rotx(a): c, s = math.cos(a), math.sin(a); return np.array([[1., 0, 0], [0, c, -s], [0, s, c]])
def roty(a): c, s = math.cos(a), math.sin(a); return np.array([[c, 0, s], [0, 1., 0], [-s, 0, c]])

OUT = {}
class Malha:
    def __init__(s): s.V = []; s.N = []; s.C = []; s.A = []; s.F = []; s.n = 0
    def add(s, V, N, C, A, F):
        V = np.asarray(V, float); s.V.append(V); s.N.append(np.asarray(N, float)); C = np.asarray(C, float)
        s.C.append(np.broadcast_to(C, V.shape).copy() if C.ndim == 1 else C)
        A = np.asarray(A, float); s.A.append(np.broadcast_to(A, (len(V),)).copy() if A.ndim == 0 else A)
        s.F.append(np.asarray(F, int) + s.n); s.n += len(V)
def M(g, m):
    k = g + '|' + m
    if k not in OUT: OUT[k] = Malha()
    return OUT[k]

class X:  # transformacao corrente (R, t)
    def __init__(s, R=np.eye(3), t=(0, 0, 0)): s.R = np.asarray(R, float); s.t = np.asarray(t, float)
    def __call__(s, P): return np.asarray(P, float) @ s.R.T + s.t
    def n(s, N): return un(np.asarray(N, float) @ s.R.T)
    def sub(s, R=np.eye(3), t=(0, 0, 0)): return X(s.R @ R, s.R @ np.asarray(t, float) + s.t)

def box(T, g, m, a, b, col, ao=1.):
    a = np.array(a, float); b = np.array(b, float); V = []; N = []; Fc = []
    for ax in range(3):
        for sd in (0, 1):
            n = np.zeros(3); n[ax] = 1 if sd else -1; u, v = [i for i in range(3) if i != ax]
            q = []
            for (i, j) in ((0, 0), (1, 0), (1, 1), (0, 1)):
                p = np.zeros(3); p[ax] = b[ax] if sd else a[ax]; p[u] = (a[u], b[u])[i]; p[v] = (a[v], b[v])[j]; q.append(p)
            o = len(V); V += q; N += [n] * 4
            f = [(o, o + 1, o + 2), (o, o + 2, o + 3)]
            if np.dot(np.cross(q[1] - q[0], q[2] - q[0]), n) < 0: f = [(x[0], x[2], x[1]) for x in f]
            Fc += f
    M(g, m).add(T(V), T.n(N), col, ao, Fc)

def lathe(T, g, m, prof, seg, col, ao=1., ax='z', cap=False, a0=0, a1=2 * PI):
    """perfil [(r,h)] girando no eixo local"""
    prof = np.array(prof, float); k = len(prof); fech = abs(a1 - a0 - 2 * PI) < 1e-6; ns = seg if fech else seg + 1
    V = []; N = []
    d = np.gradient(prof, axis=0)
    for i in range(ns):
        t = a0 + (a1 - a0) * i / seg; c, s_ = math.cos(t), math.sin(t)
        for j in range(k):
            r, h = prof[j]; dr, dh = d[j]; nr, nh = dh, -dr; l = math.hypot(nr, nh) or 1; nr /= l; nh /= l
            V.append((r * c, r * s_, h)); N.append((nr * c, nr * s_, nh))
    Fc = []
    for i in range(seg):
        i2 = (i + 1) % ns if fech else i + 1
        for j in range(k - 1):
            a, b, c2, d2 = i * k + j, i2 * k + j, i2 * k + j + 1, i * k + j + 1; Fc += [(a, b, c2), (a, c2, d2)]
    V = np.array(V); N = np.array(N)
    if cap:
        for j, sg in ((0, -1), (k - 1, 1)):
            if prof[j][0] < 1e-6: continue
            o = len(V); V = np.vstack([V, [[0, 0, prof[j][1]]]]); N = np.vstack([N, [[0, 0, sg]]])
            ring = [i * k + j for i in range(ns)]
            for i in range(seg):
                a, b = ring[i], ring[(i + 1) % ns] if fech else ring[i + 1]
                Fc.append((o, a, b) if sg > 0 else (o, b, a))
    R = {'z': np.eye(3), 'x': roty(PI / 2), 'y': rotx(-PI / 2)}[ax]
    V = V @ R.T; N = N @ R.T
    # vira as faces se a orientacao saiu invertida (normal para dentro)
    F_ = np.array(Fc)
    tri = V[F_]; nn = np.cross(tri[:, 1] - tri[:, 0], tri[:, 2] - tri[:, 0]); dots = (nn * N[F_].mean(1)).sum(1)
    F_[dots < 0] = F_[dots < 0][:, ::-1]
    M(g, m).add(T(V), T.n(N), col, ao, F_)

def tubo(T, g, m, P, r, seg, col, ao=1., cap=True):
    P = np.asarray(P, float); k = len(P)
    r = np.broadcast_to(np.asarray(r, float), (k,))
    tg = un(np.gradient(P, axis=0)); n0 = np.cross(tg[0], [0, 0, 1.]);
    if np.linalg.norm(n0) < 1e-3: n0 = np.cross(tg[0], [1., 0, 0])
    n0 = un(n0); V = []; N = []; nprev = n0
    for i in range(k):
        n = nprev - tg[i] * np.dot(nprev, tg[i]); n = un(n); b = np.cross(tg[i], n); nprev = n
        for j in range(seg):
            t = 2 * PI * j / seg; d = n * math.cos(t) + b * math.sin(t); V.append(P[i] + d * r[i]); N.append(d)
    Fc = []
    for i in range(k - 1):
        for j in range(seg):
            a, b2, c2, d2 = i * seg + j, i * seg + (j + 1) % seg, (i + 1) * seg + (j + 1) % seg, (i + 1) * seg + j; Fc += [(a, d2, c2), (a, c2, b2)]
    V = np.array(V); N = np.array(N)
    if cap:
        for i, sg in ((0, -1), (k - 1, 1)):
            o = len(V); V = np.vstack([V, P[i]]); N = np.vstack([N, tg[i] * sg])
            for j in range(seg):
                a, b2 = i * seg + j, i * seg + (j + 1) % seg; Fc.append((o, b2, a) if sg > 0 else (o, a, b2))
    F_ = np.array(Fc); tri = V[F_]; nn = np.cross(tri[:, 1] - tri[:, 0], tri[:, 2] - tri[:, 0]); dots = (nn * N[F_].mean(1)).sum(1); F_[dots < 0] = F_[dots < 0][:, ::-1]
    C = np.asarray(col, float)
    if C.ndim == 2:
        C2 = np.repeat(C, seg, axis=0)
        if cap: C2 = np.vstack([C2, C[[0, -1]]])
        C = C2
    M(g, m).add(T(V), T.n(N), C, ao, F_)

def elipsoide(T, g, m, c, rr, col, seg=10, ao=1.):
    prof = [(math.sin(PI * i / 6), -math.cos(PI * i / 6)) for i in range(7)]
    S = np.diag(rr); T2 = T.sub(S, c)
    # normais de um elipsoide ~ escala inversa
    prof = np.array(prof); V = []; N = []
    for i in range(seg):
        t = 2 * PI * i / seg
        for j in range(7): r, h = prof[j]; V.append((r * math.cos(t), r * math.sin(t), h))
    V = np.array(V); N = un(V / np.array(rr) ** 2 * np.array(rr) ** 2 / np.array(rr)); Fc = []
    for i in range(seg):
        i2 = (i + 1) % seg
        for j in range(6): a, b, c2, d = i * 7 + j, i2 * 7 + j, i2 * 7 + j + 1, i * 7 + j + 1; Fc += [(a, b, c2), (a, c2, d)]
    F_ = np.array(Fc); W = T2(V); tri = W[F_]; nn = np.cross(tri[:, 1] - tri[:, 0], tri[:, 2] - tri[:, 0]); NN = T.n(V / np.array(rr)); dots = (nn * NN[F_].mean(1)).sum(1); F_[dots < 0] = F_[dots < 0][:, ::-1]
    M(g, m).add(W, NN, col, ao, F_)

def placa(T, g, m, P, col, n=None, ao=1.):
    """poligono convexo plano (lista de pontos) dos dois lados"""
    P = np.asarray(P, float); c = P.mean(0); nrm = un(np.cross(P[1] - P[0], P[2] - P[0])) if n is None else un(np.array(n, float))
    V = np.vstack([P, [c]]); k = len(P); Fc = [(k, i, (i + 1) % k) for i in range(k)]
    M(g, m).add(T(V), T.n(np.tile(nrm, (k + 1, 1))), col, ao, Fc)

# =============================================================== macanetas
ACO = (.66, .64, .60); ESC = (.05, .05, .055); LATAO = (.70, .55, .30)
def alavanca(T, g, lado, w, cor=ACO, m='aco'):
    """macaneta de alavanca: roseta, pescoco, alavanca virada para a dobradica, espelho da chave"""
    s = lado; y0 = .0225 * s
    hx = w - .075; hz = 1.0
    T2 = T.sub(np.eye(3), (hx, y0, hz))
    # roseta (disco) para fora em +y*s
    R = rotx(-PI / 2) if s > 0 else rotx(PI / 2)
    Tr = T2.sub(R)
    lathe(Tr, g, m, [(0, .0), (.0265, .0), (.0285, .002), (.0285, .006), (.026, .009), (.012, .0105), (.0095, .012)], 28, cor, ao=.9)
    # pescoco
    lathe(Tr, g, m, [(.0095, .011), (.0098, .030), (.0105, .040), (.0108, .046)], 18, cor)
    # alavanca: secao arredondada indo para -x (dobradica), com ponta voltando para a porta
    path = []
    for i in range(14):
        u = i / 13; x = -.005 - .118 * u; yy = .046 + .004 * math.sin(PI * u) - (.014 * max(0, (u - .82) / .18) ** 1.5)
        path.append((x, yy * s, -.002 * u))
    P = np.array(path); k = len(P)
    rr = np.array([.0105 - .002 * (i / 13) for i in range(k)])
    # secao achatada: escala z
    Ta = T2.sub(np.diag([1, 1, .78]))
    tubo(Ta, g, m, P, rr, 14, cor, cap=True)
    # espelho da chave (abaixo)
    T3 = T.sub(np.eye(3), (hx, y0, hz - .085)).sub(R)
    lathe(T3, g, m, [(0, 0), (.016, 0), (.0175, .002), (.0175, .005), (.012, .007), (0, .0075)], 22, cor, ao=.9)
    # buraco da chave (escuro)
    Tk = T.sub(np.eye(3), (hx, y0 + s * .0076, hz - .085))
    placa(Tk, g, 'escuro', [(-.0016, 0, -.007), (.0016, 0, -.007), (.0016, 0, .0015), (-.0016, 0, .0015)], ESC, n=(0, s, 0))
    elipsoide(Tk, g, 'escuro', (0, s * .0002, .003), (.0034, .0004, .0034), ESC, seg=10)

def puxador_camara(T, g, w):
    """trinco de camara fria: caixa cromada com puxador por fora, botao de seguranca por dentro"""
    m = 'cromo'; s = -1  # fora = lado -y local (onde fica a placa 'cooler only')
    hx = w - .085; y0 = .0225 * s
    box(T, g, m, (hx - .035, y0 - .045 * 1, .93), (hx + .045, y0, 1.13), (.70, .71, .72), ao=.85) if False else None
    # corpo do trinco
    Tb = T.sub(np.eye(3), (hx, y0, 1.03))
    box(Tb, g, m, (-.03, -.032, -.085), (.035, 0, .085), (.72, .73, .74), ao=.9)
    box(Tb, g, m, (-.026, -.036, -.075), (.031, -.032, .075), (.80, .80, .80))
    # puxador em U vertical
    P = [(-.005, -.036, .07), (-.005, -.085, .06), (-.005, -.098, .02), (-.005, -.098, -.09), (-.005, -.085, -.13), (-.005, -.036, -.14)]
    t = np.linspace(0, 1, 18); Pp = np.array(P); from scipy.interpolate import CubicSpline as CS
    cs = CS(np.linspace(0, 1, len(P)), Pp, axis=0); Q = cs(t)
    tubo(Tb, g, m, Q, .0115, 14, (.78, .78, .78))
    box(Tb, g, m, (-.02, -.036, -.155), (.012, 0, -.12), (.72, .73, .74), ao=.9)
    # dobradicas de camara (cromadas) no lado da dobradica
    for z in (.30, 1.75):
        Th = T.sub(np.eye(3), (.02, y0, z)); box(Th, g, m, (-.03, -.03, -.09), (.09, 0, .09), (.72, .73, .74), ao=.9)
        lathe(T.sub(np.eye(3), (-.005, y0 - .015, z - .1)), g, m, [(.014, 0), (.014, .2)], 14, (.75, .75, .75), cap=True)
    # dentro: botao de seguranca
    Ti = T.sub(np.eye(3), (hx, .0225, 1.03)).sub(rotx(-PI / 2))
    lathe(Ti, g, 'plast', [(0, 0), (.03, 0), (.03, .03), (.026, .036)], 20, (.04, .04, .045), cap=True)
    lathe(Ti.sub(np.eye(3), (0, 0, .036)), g, 'plast', [(.024, 0), (.024, .030), (.018, .042), (0, .045)], 20, (.62, .05, .04))

DOORS = [("func", (3.75, 15.05, F), 0, .9, 'aco'), ("men", (6.25, 15.05, F), 0, .8, 'latao'), ("women", (10.45, 15.05, F), 0, .8, 'latao'),
         ("camara", (3.15, 17.55, F), PI / 2, 1.0, 'camara'), ("estoque", (3.15, 21.25, F), PI / 2, .9, 'aco'), ("escr", (5.3, 20.35, F), PI / 2, .8, 'latao'),
         ("quadro", (-11.35, 20.05, F), 0, .9, 'aco'), ("saida", (3.75, 23.25, F), 0, .9, 'aco')]
REMOVE_HANDLES = []
for nm, o, D, w, tp in DOORS:
    T = X(rotz(D), o); g = 'dyn:' + nm
    if tp == 'camara': puxador_camara(T, g, w)
    else:
        for s in (-1, 1): alavanca(T, g, s, w, LATAO if tp == 'latao' else ACO, 'latao' if tp == 'latao' else 'aco')
    REMOVE_HANDLES.append(dict(n=nm, o=list(o), D=D, w=w))

# =============================================================== balde e esfregao
RB = rotz(.4); TB = X(RB, (-1.0, 13.35, F))
rng = np.random.default_rng(11)
# agua: superficie de superelipse, turva com produto (cinza azulado leitoso), quase espelhada
def superelipse(rx, ry, e, k=64):
    t = np.linspace(0, 2 * PI, k, endpoint=False); c, s = np.cos(t), np.sin(t)
    return np.stack([rx * np.sign(c) * np.abs(c) ** e, ry * np.sign(s) * np.abs(s) ** e], 1)
zw = .255
ring = superelipse(.150, .218, .80)
# malha em aneis para ter cor variando (mais sujo nas bordas)
V = [(0, 0, zw)]; C = [(.13, .14, .125)]
for a in (.25, .5, .75, .92, 1.0):
    for p in ring: V.append((p[0] * a, p[1] * a, zw)); C.append(tuple(np.array((.13, .14, .125)) * (1 - .35 * a) + np.array((.12, .10, .07)) * .35 * a + rng.normal(0, .004, 3)))
k = len(ring); Fw = [(0, 1 + i, 1 + (i + 1) % k) for i in range(k)]
for r in range(4):
    for i in range(k):
        a, b = 1 + r * k + i, 1 + r * k + (i + 1) % k; c2, d = a + k, b + k; Fw += [(a, c2, d), (a, d, b)]
M('int', 'agua').add(TB(np.array(V)), np.tile(TB.n([0, 0, 1]), (len(V), 1)), np.clip(np.array(C), 0, 1), 1., Fw)
# espuma do produto: tufos nas bordas e manchas flutuando, bolhas
for i in range(120):
    t = rng.uniform(0, 2 * PI); rr = rng.uniform(.90, .99) if i < 95 else rng.uniform(.2, .8)
    c, s = math.cos(t), math.sin(t); x = .150 * np.sign(c) * abs(c) ** .8 * rr; y = .218 * np.sign(s) * abs(s) ** .8 * rr
    if i >= 95 and rng.random() < .4: continue
    sz = rng.uniform(.004, .011)
    g_ = rng.uniform(.50, .64); elipsoide(TB, 'int', 'espuma', (x, y, zw + .0008), (sz * 1.5, sz * rng.uniform(.8, 1.3), sz * .16), (g_, g_ * 1.01, g_ * .98), seg=9)
for i in range(30):
    t = rng.uniform(0, 2 * PI); rr = rng.uniform(.3, .97); c, s = math.cos(t), math.sin(t)
    x = .150 * np.sign(c) * abs(c) ** .8 * rr; y = .218 * np.sign(s) * abs(s) ** .8 * rr; b = rng.uniform(.0015, .0035)
    elipsoide(TB, 'int', 'bolha', (x, y, zw + b * .3), (b, b, b * .8), (.80, .84, .86), seg=8)
# esfregao: cabeca cheia de fios de algodao, sujos e molhados nas pontas
TM = TB.sub(np.eye(3), (0, .10, .56))
# cinta da cabeca (faixa de tecido verde clara com costura)
lathe(TM.sub(np.diag([1, .42, 1])), 'int', 'fio', [(.050, -.032), (.058, -.026), (.058, -.006), (.050, .000)], 24, (.55, .60, .50), ao=.9)
for i in range(480):
    a = rng.uniform(-1, 1); b = rng.uniform(-1, 1)
    if a * a + b * b > 1.0: a, b = a * .7, b * .7
    x0 = a * .050; y0 = b * .020 + .04; L = rng.uniform(.14, .23)
    sx = a * rng.uniform(.03, .11) + rng.normal(0, .014); sy = b * .07 + rng.normal(0, .02)
    nseg = 9; P = []
    wob = rng.normal(0, .006, (nseg, 2)); ph = rng.uniform(0, 6.28)
    for j in range(nseg):
        t = j / (nseg - 1)
        x = x0 + sx * t ** .8 + .010 * math.sin(ph + 8 * t) * t + wob[j, 0] * t
        y = y0 + sy * t ** .7 + .010 * math.cos(ph + 6 * t) * t + wob[j, 1] * t
        z = -.022 - L * t * (1 - .12 * t)
        # fica dentro do espremedor (caixa local do balde y .03..0.30, x +-.13)
        yb = y + .10; x = min(.128, max(-.128, x)); yb = min(.205, max(.062, yb)); P.append((x, yb - .10, z))
    P = np.array(P)
    base_ = np.array([.80, .76, .66]) * rng.uniform(.78, 1.0)
    tip = base_ * np.array([.52, .52, .50])  # pontas molhadas/sujas
    C = np.array([base_ * (1 - t) + tip * t for t in np.linspace(0, 1, nseg) ** 1.6])
    tubo(TM, 'int', 'fio', P, rng.uniform(.0042, .0058), 6, C, ao=.85, cap=True)

# =============================================================== evaporador da camara fria
EX, EY = -4.2, 18.0; Z0, Z1 = 2.40, 2.84
BR = (.80, .82, .82); CINZA = (.22, .23, .24); ALU = (.72, .74, .76); GELO = (.90, .94, .97)
TE = X()
g = 'int'
# carcaca: chapa esmaltada com bordas dobradas
box(TE, g, 'esmalte', (EX - 1.05, EY - .37, Z0 + .02), (EX + 1.05, EY + .37, Z1), BR, ao=.95)
box(TE, g, 'esmalte', (EX - 1.07, EY - .385, Z1 - .03), (EX + 1.07, EY + .385, Z1 + .005), BR)
for sx in (-1, 1): box(TE, g, 'esmalte', (EX + sx * 1.05 - (.03 if sx > 0 else 0), EY - .38, Z0), (EX + sx * 1.05 + (0 if sx > 0 else .03), EY + .38, Z1), (.76, .78, .78))
# frente: grade escura com 3 ventiladores
yF = EY - .372
box(TE, g, 'plast', (EX - 1.0, yF - .006, Z0 + .04), (EX + 1.0, yF, Z1 - .04), CINZA, ao=.8)
FANS = []
for i, fx in enumerate((EX - .62, EX, EX + .62)):
    cz = (Z0 + Z1) / 2 + .01
    Tf = TE.sub(rotx(-PI / 2), (fx, yF - .006, cz))  # eixo local z -> -y do mundo (para fora)
    # aro e cone de ar
    lathe(Tf, g, 'plast', [(.185, 0), (.19, -.004), (.19, -.03), (.175, -.034), (.172, -.004)], 36, (.14, .145, .15), ao=.7)
    # grade de protecao: aneis e raios
    for r in (.055, .095, .135, .175):
        t = np.linspace(0, 2 * PI, 41); P = np.stack([r * np.cos(t), r * np.sin(t), np.full_like(t, -.036)], 1)
        tubo(Tf, g, 'aco', P, .0022, 5, (.75, .76, .77), cap=False)
    for k_ in range(8):
        a = k_ * PI / 4; P = np.array([(math.cos(a) * .02, math.sin(a) * .02, -.036), (math.cos(a) * .18, math.sin(a) * .18, -.036)])
        tubo(Tf, g, 'aco', P, .0022, 5, (.75, .76, .77))
    lathe(Tf.sub(np.eye(3), (0, 0, -.039)), g, 'aco', [(0, 0), (.024, 0), (.024, .004), (0, .005)], 18, (.7, .7, .72))
    # helice (gira no jogo): cubo + 5 pas
    gf = 'fan%d' % i
    Tp = X(np.eye(3), (0, 0, 0))
    lathe(Tp, gf, 'plast', [(0, -.022), (.03, -.02), (.034, -.005), (.034, .01)], 18, (.10, .10, .11), cap=True)
    for b in range(5):
        a = b * 2 * PI / 5; V = []; Fc = []
        for j in range(6):
            r = .036 + (.160 - .036) * j / 5; tw = .55 - .25 * j / 5; wdt = .045 + .03 * math.sin(PI * j / 5)
            for e in (-1, 1):
                ang = a + e * wdt / r; V.append((r * math.cos(ang), r * math.sin(ang), -.006 - e * math.sin(tw) * .012))
        for j in range(5): q = 2 * j; Fc += [(q, q + 1, q + 3), (q, q + 3, q + 2)]
        V = np.array(V); nn = un(np.cross(V[1] - V[0], V[2] - V[0])); N = np.tile(nn, (len(V), 1))
        M(gf, 'plast').add(V, N, (.12, .12, .13), .9, Fc); M(gf, 'plast').add(V, -N, (.12, .12, .13), .9, np.array(Fc)[:, ::-1])
    FANS.append(dict(g=gf, c=[float(fx), float(yF - .03), float(cz)], ax=[0, -1, 0]))
# fundo: serpentina de aletas de aluminio com gelo
yB = EY + .37
for i in range(150):
    x = EX - .98 + i * (1.96 / 149)
    box(TE, g, 'aluminio', (x - .0006, yB - .03, Z0 + .05), (x + .0006, yB + .004, Z1 - .05), ALU, ao=.75)
for z in np.linspace(Z0 + .08, Z1 - .08, 6):
    t = np.array([(EX - 1.0, yB - .015, z), (EX + 1.0, yB - .015, z)]); tubo(TE, g, 'cobre', t, .006, 8, (.75, .45, .25))
# gelo acumulado na parte de baixo da serpentina e nas curvas
for i in range(160):
    x = rng.uniform(EX - .98, EX + .98); z = Z0 + .05 + abs(rng.normal(0, .05)); s = rng.uniform(.008, .02)
    elipsoide(TE, g, 'gelo', (x, yB + .002, z), (s * 1.6, s * .7, s), GELO, seg=8)
# bandeja de degelo embaixo, com dreno
box(TE, g, 'esmalte', (EX - 1.08, EY - .40, Z0 - .035), (EX + 1.08, EY + .40, Z0 - .02), (.70, .72, .72), ao=.8)
for sx in (-1, 1): box(TE, g, 'esmalte', (EX - 1.08, EY + sx * .40 - (.012 if sx > 0 else 0), Z0 - .035), (EX + 1.08, EY + sx * .40 + (0 if sx > 0 else .012), Z0 + .02), (.70, .72, .72))
dr = np.array([(EX + .95, EY + .30, Z0 - .035), (EX + .95, EY + .30, Z0 - .09), (EX + .95, EY + .60, Z0 - .12), (EX + .95, 19.93, Z0 - .12), (EX + .95, 19.95, Z0 - .2), (EX + .95, 19.95, F + .1)])
tubo(TE, g, 'pvc', dr, .013, 12, (.80, .80, .78))
for z in np.arange(F + .4, Z0 - .2, .55): box(TE, g, 'aco', (EX + .93, 19.93, z - .01), (EX + .97, 19.995, z + .01), (.6, .6, .6))
# tirantes ate o teto
for sx in (-1, 1):
    for sy in (-1, 1):
        p = (EX + sx * .98, EY + sy * .30); tubo(TE, g, 'aco', [(p[0], p[1], Z1), (p[0], p[1], H2)], .0055, 8, (.55, .55, .56))
        lathe(X(np.eye(3), (p[0], p[1], Z1 + .005)), g, 'aco', [(.012, 0), (.012, .012)], 6, (.5, .5, .5), cap=True)
# linhas de refrigeracao: cobre + isolamento preto com gelo, saindo do lado e indo para a parede do fundo
lin = np.array([(EX - 1.07, EY + .2, 2.62), (EX - 1.22, EY + .2, 2.62), (EX - 1.3, EY + .3, 2.7), (EX - 1.3, EY + .6, 2.8), (EX - 1.3, 19.6, 2.82), (EX - 1.3, 19.97, 2.82)])
tubo(TE, g, 'borr', lin, .02, 12, (.04, .04, .045), ao=.8)
lin2 = lin + np.array([0, 0, -.09]); lin2[0, 2] = 2.53; lin2[1, 2] = 2.53
tubo(TE, g, 'cobre', lin2, .0075, 10, (.78, .47, .27))
for i in range(40):
    j = rng.integers(0, 3); u = rng.random(); p = lin[j] * (1 - u) + lin[j + 1] * u
    s = rng.uniform(.008, .016); elipsoide(TE, g, 'gelo', p + rng.normal(0, .01, 3), (s, s, s * .8), GELO, seg=7)
# placa de identificacao e parafusos
box(TE, g, 'aco', (EX + .55, yF - .009, Z1 - .075), (EX + .80, yF - .006, Z1 - .045), (.62, .62, .6))
for sx in (-1, 1):
    for sz in (Z0 + .07, Z1 - .07): lathe(X(rotx(PI / 2), (EX + sx * .99, yF - .006, sz)), g, 'aco', [(.006, 0), (.006, .003), (0, .004)], 8, (.55, .55, .55))
# pingentes de gelo pendurados na bandeja
for i in range(16):
    x = rng.uniform(EX - 1.0, EX + 1.0); l = rng.uniform(.02, .07)
    lathe(X(np.eye(3), (x, EY + rng.uniform(-.38, .38), Z0 - .035)), g, 'gelo', [(.006, 0), (.004, -l * .5), (0, -l)], 7, (.86, .92, .97))
# remover do pacote antigo: alca quadrada das portas, agua e fios do esfregao, evaporador velho, tiras fixas da cortina
CORTES = dict(
    handles=REMOVE_HANDLES,
    boxes=[
        dict(m='fab', box=[-1.25, 13.15, F + .30, -.75, 13.70, F + .62], why='fios do esfregao'),
        dict(m='gloss', box=[-1.25, 13.05, F + .24, -.75, 13.65, F + .30], why='agua do balde'),
        dict(m='*', box=[-5.36, 17.55, 2.36, -3.04, 18.46, 2.885], why='evaporador antigo'),
        dict(m='strip', box=[3.04, 17.5, F, 3.08, 18.6, F + 2.2], why='cortina fixa'),
    ])
D = {}
for k, m in OUT.items():
    if not m.V: continue
    D[k + '|V'] = np.concatenate(m.V).astype(np.float32); D[k + '|N'] = un(np.concatenate(m.N)).astype(np.float32)
    D[k + '|C'] = np.clip(np.concatenate(m.C), 0, 1).astype(np.float32); D[k + '|A'] = np.concatenate(m.A).astype(np.float32); D[k + '|F'] = np.concatenate(m.F).astype(np.uint32)
np.savez_compressed('/home/claude/extras/out/extras.npz', **D)
json.dump(dict(fans=FANS, cortes=CORTES, cortina=dict(x=3.06, y0=17.56, y1=18.55, z0=F + .08, z1=F + 2.12, n=7)), open('/home/claude/extras/out/extras.json', 'w'))
print({k: (len(m.V and np.concatenate(m.V)), sum(len(f) for f in m.F)) for k, m in OUT.items()})
