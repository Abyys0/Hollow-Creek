# etapa 1 (maos): relogio de ponto com porta-cartoes, gancho da prancheta, prancheta com lapis, caixa de papelao do corredor 3,
# ponteiros do relogio da loja e do relogio de ponto
# saida: out/etapa1.npz (mesmo formato de extras.npz) e out/etapa1.json
# grupos: 'int' = fixo no mundo (coordenadas do blender); 'obj:<nome>' = objeto que se move (coordenadas locais)
import numpy as np, json, math
src = open('/home/claude/extras/extras.py').read()
exec(src[:src.index('# =============================================================== macanetas')])
rng = np.random.default_rng(1994)
ESC = (.035, .035, .038)

def rbox(T, g, m, a, b, r, col, n=4, ao=1.):
    """caixa de cantos arredondados (malha continua, normais suaves)"""
    a = np.array(a, float); b = np.array(b, float); c = (a + b) / 2; h = (b - a) / 2 - r
    V = []; N = []; F_ = []
    for ax in range(3):
        for sd in (-1, 1):
            u, v = [i for i in range(3) if i != ax]; o = len(V)
            for i in range(n + 1):
                for j in range(n + 1):
                    p = np.zeros(3); p[ax] = sd; p[u] = -1 + 2 * i / n; p[v] = -1 + 2 * j / n
                    # distribui mais pontos perto da borda
                    q = p.copy(); q[u] = np.sign(p[u]) * abs(p[u]) ** .55; q[v] = np.sign(p[v]) * abs(p[v]) ** .55
                    w = (b - a) / 2 * q; ins = np.clip(w, -h, h); d = w - ins; l = np.linalg.norm(d)
                    nn = d / l if l > 1e-9 else p * 0 + np.eye(3)[ax] * sd
                    V.append(c + ins + nn * r); N.append(nn)
            for i in range(n):
                for j in range(n):
                    k0 = o + i * (n + 1) + j; F_ += [(k0, k0 + n + 1, k0 + n + 2), (k0, k0 + n + 2, k0 + 1)]
    V = np.array(V); N = np.array(N); F_ = np.array(F_)
    tri = V[F_]; nn = np.cross(tri[:, 1] - tri[:, 0], tri[:, 2] - tri[:, 0]); d = (nn * N[F_].mean(1)).sum(1); F_[d < 0] = F_[d < 0][:, ::-1]
    M(g, m).add(T(V), T.n(N), col, ao, F_)

def extr(T, g, m, poly, th, col, ao=1., ax=1):
    """poligono convexo no plano xz, espessura th no eixo y (centrado)"""
    P = np.asarray(poly, float); k = len(P)
    for sd in (-1, 1):
        Q = [(p[0], sd * th / 2, p[1]) for p in P]
        placa(T, g, m, Q, col, n=(0, sd, 0), ao=ao)
    for i in range(k):
        p0 = P[i]; p1 = P[(i + 1) % k]; e = p1 - p0; nn = np.array([e[1], 0, -e[0]]); nn /= np.linalg.norm(nn) + 1e-12
        if np.dot(nn, np.array([p0[0] - P[:, 0].mean(), 0, p0[1] - P[:, 1].mean()])) < 0: nn = -nn
        placa(T, g, m, [(p0[0], -th / 2, p0[1]), (p1[0], -th / 2, p1[1]), (p1[0], th / 2, p1[1]), (p0[0], th / 2, p0[1])], col, n=nn, ao=ao)

def parafuso(T, g, p, eixo, r=.0042, col=(.5, .5, .5), m='aco'):
    R = {'+x': roty(PI / 2), '-x': roty(-PI / 2), '+y': rotx(-PI / 2), '-y': rotx(PI / 2), '+z': np.eye(3)}[eixo]
    Tp = T.sub(R, p); lathe(Tp, g, m, [(0, .0012), (r * .55, .0011), (r, .0005), (r, 0)], 10, col, cap=False)
    box(Tp, g, 'escuro', (-r * .8, -.0004, .0010), (r * .8, .0004, .00125), ESC)

F = .15
INFO = {}
# =============================================================== relogio de ponto (parede oeste do corredor dos fundos)
# local: frente para -y, costas encostadas na parede em y=0, z=0 no meio da altura
PX, PY, PZ = 3.272, 19.90, F + 1.17
TP = X(rotz(PI / 2), (PX, PY, PZ))
BEGE = (.36, .325, .255); BEGE2 = (.30, .27, .21); CROMO = (.80, .80, .80)
W2, D, H0, H1 = .115, .150, -.170, .165
# chapa de montagem atras
box(TP, 'int', 'aco', (-.115, -.004, -.17), (.115, 0, .165), (.30, .30, .30), ao=.6)
# corpo (gabinete esmaltado bege, cantos redondos)
rbox(TP, 'int', 'pintado', (-W2, -D, H0), (W2, -.004, H1), .016, BEGE, n=6, ao=.95)
# moldura frontal levemente saliente em volta do mostrador (parte de cima)
rbox(TP, 'int', 'pintado', (-W2 + .010, -D - .006, -.010), (W2 - .010, -D + .01, H1 - .010), .009, BEGE2, n=4)
# aro cromado do mostrador
DZ = .078; RD = .070
TD = TP.sub(rotx(PI / 2), (0, -D - .006, DZ))
lathe(TD, 'int', 'cromo', [(RD - .004, -.0005), (RD + .004, .000), (RD + .006, .004), (RD + .004, .010), (RD - .002, .012), (RD - .006, .0095), (RD - .006, .005)], 48, CROMO, ao=.9)
# fundo do mostrador (o desenho vem por textura no jogo, por cima)
lathe(TD, 'int', 'plast', [(0, .0012), (RD - .005, .0012)], 40, (.75, .73, .68), cap=False)
INFO['ponto_mostrador'] = dict(c=[float(v) for v in TP((0, -D - .006 - .0062, DZ))], r=RD - .006, n=[1, 0, 0])
# garganta do cartao no topo: guia cromada com rasgo escuro
yg = -D * .62
rbox(TP, 'int', 'cromo', (-.060, yg - .017, H1 - .004), (.060, yg + .017, H1 + .010), .004, CROMO, n=3)
box(TP, 'int', 'escuro', (-.050, yg - .0035, H1 + .0035), (.050, yg + .0035, H1 + .0106), ESC, ao=.2)
# abas inclinadas (funil) do rasgo
for s in (-1, 1):
    placa(TP, 'int', 'cromo', [(-.052, yg + s * .0036, H1 + .0106), (.052, yg + s * .0036, H1 + .0106), (.056, yg + s * .010, H1 + .0102), (-.056, yg + s * .010, H1 + .0102)], CROMO, n=(0, s * .5, 1))
INFO['ponto_fenda'] = dict(p=[float(v) for v in TP((0, yg, H1 + .010))])
# painel de baixo: porta da fita com fechadura e grade de ventilacao
rbox(TP, 'int', 'pintado', (-W2 + .014, -D - .004, H0 + .018), (W2 - .014, -D + .01, -.024), .006, BEGE, n=3)
for i in range(9):
    z = H0 + .036 + i * .0075
    box(TP, 'int', 'escuro', (-.068, -D - .0045, z), (.012, -D - .003, z + .003), ESC, ao=.3)
# fechadura
TL = TP.sub(rotx(PI / 2), (.065, -D - .004, H0 + .060))
lathe(TL, 'int', 'cromo', [(0, .0055), (.0085, .0055), (.0095, .0035), (.0095, 0)], 18, CROMO)
box(TP, 'int', 'escuro', (.0643, -D - .0105, H0 + .0555), (.0657, -D - .0095, H0 + .0645), ESC)
# janela da fita (mostra a fita roxa la dentro)
box(TP, 'int', 'escuro', (.028, -D - .0045, H0 + .092), (.090, -D - .003, H0 + .110), (.05, .02, .07), ao=.4)
# plaqueta da marca: o texto vem por textura
INFO['ponto_placa'] = dict(c=[float(v) for v in TP((0, -D - .0047, -.043))], w=.140, h=.020)
# chave seletora ENTRADA/SAIDA na lateral direita (do jogador)
TS_ = TP.sub(roty(PI / 2), (W2, -D * .5, -.10))
lathe(TS_, 'int', 'cromo', [(0, .012), (.006, .012), (.008, .006), (.008, 0)], 14, CROMO)
box(TP, 'int', 'escuro', (W2 + .010, -D * .5 - .003, -.122), (W2 + .016, -D * .5 + .003, -.092), (.12, .02, .02))
# parafusos da frente
for x, z in ((-W2 + .026, H0 + .028), (W2 - .026, H0 + .028), (-W2 + .026, -.036), (W2 - .026, -.036)):
    parafuso(TP, 'int', (x, -D - .0045, z), '-y', r=.0035)
# fio de forca: sai por baixo, desce pela parede ate a tomada
cabo = [(.08, -.05, H0 + .002), (.085, -.045, H0 - .04), (.09, -.012, H0 - .10), (.092, -.008, H0 - .30), (.094, -.008, H0 - .45), (.094, -.008, -.81)]
P_ = np.array(cabo); tt = np.linspace(0, 1, 40); Pc = np.stack([np.interp(tt * (len(P_) - 1), np.arange(len(P_)), P_[:, i]) for i in range(3)], 1)
tubo(TP, 'int', 'borr', Pc, .0032, 8, (.03, .03, .03), cap=True)
# grampos do fio
for z in (H0 - .22, H0 - .45):
    box(TP, 'int', 'plast', (.087, -.013, z - .004), (.101, -.003, z + .004), (.55, .55, .52))
# tomada (espelho bege velho)
TT = TP.sub(np.eye(3), (.094, 0, -.85))
rbox(TT, 'int', 'plast', (-.036, -.008, -.058), (.036, 0, .058), .004, (.48, .44, .36), n=3)
for z in (.022, -.018):
    box(TT, 'int', 'escuro', (-.008, -.0084, z - .009), (-.0055, -.0078, z + .009), ESC); box(TT, 'int', 'escuro', (.0055, -.0084, z - .009), (.008, -.0078, z + .009), ESC)
lathe(TT.sub(rotx(PI / 2), (0, -.0082, .002)), 'int', 'plast', [(0, 0), (.0035, 0), (.0035, .0015)], 8, (.6, .6, .58), cap=True)
# plugue entrando na tomada de cima
rbox(TT, 'int', 'plast', (-.014, -.030, .006), (.014, -.008, .038), .004, (.05, .05, .05), n=2)

# =============================================================== porta-cartoes (dois, um de cada lado do relogio)
# bolsos em escada: o de baixo fica mais afastado da parede, assim o topo de cada cartao aparece por cima da frente do bolso de cima
VERDE = (.12, .14, .115)
for nome, y in (('folga', 19.29), ('servico', 20.51)):
    TR = X(rotz(PI / 2), (PX, y, 0))
    w = .064; z0 = F + 1.00; S = .105; PHt = .10
    box(TR, 'int', 'esmalte', (-w, -.006, z0 - PHt - .02), (w, 0, z0 + 4 * S + .16), VERDE, ao=.8)
    bolsos = []
    for k in range(5):
        z = z0 + k * S; d = .016 + (4 - k) * .011
        box(TR, 'int', 'esmalte', (-w, -d - .0025, z - PHt), (w, -d, z), VERDE, ao=.9)
        lathe(TR.sub(roty(PI / 2), (-w, -d - .0012, z)), 'int', 'esmalte', [(.0022, 0), (.0022, 2 * w)], 8, VERDE, cap=False)
        box(TR, 'int', 'esmalte', (-w, -d, z - PHt - .0025), (w, -.006, z - PHt), VERDE, ao=.5)
        for s_ in (-1, 1): box(TR, 'int', 'esmalte', (s_ * w - .0012, -d - .0025, z - PHt), (s_ * w + .0012, -.006, z - .004), VERDE, ao=.8)
        bolsos.append(dict(p=[float(v) for v in TR((0, -d + .0045, z - PHt + .001))], z=float(z), d=float(d)))
    box(TR, 'int', 'esmalte', (-w, -.010, z0 + 4 * S + .105), (w, -.006, z0 + 4 * S + .155), VERDE)
    INFO['rack_' + nome] = dict(bolsos=bolsos, cab=[float(v) for v in TR((0, -.0102, z0 + 4 * S + .13))], y=y, w=2 * w)
    for zz in (z0 - PHt - .01, z0 + 4 * S + .095):
        parafuso(TR, 'int', (0, -.0062, zz), '-y', r=.003)

# =============================================================== gancho da prancheta (a direita do porta-cartoes de servico)
GY, GZ = 20.86, F + 1.64
TG = X(rotz(PI / 2), (PX, GY, GZ))
lathe(TG.sub(rotx(PI / 2), (0, 0, 0)), 'int', 'aco', [(0, .0), (.009, 0), (.009, .003), (.003, .0045)], 12, (.45, .43, .40))
gp = [(0, -.003, 0), (0, -.016, -.002), (0, -.024, .002), (0, -.026, .010)]
tubo(TG, 'int', 'aco', np.array(gp), .0022, 8, (.5, .48, .45))
INFO['gancho'] = dict(p=[float(v) for v in TG((0, -.020, -.001))])

# =============================================================== prancheta (local: centro da placa, frente +z, topo +y)
g = 'obj:prancheta'; TQ = X()
PW, PH = .228, .318
rbox(TQ, g, 'madeira', (-PW / 2, -PH / 2, -.0022), (PW / 2, PH / 2, .0022), .0018, (.17, .085, .035), n=3, ao=1.)
# prendedor: base cromada rebitada, alavanca curva, mola
CL = (.78, .78, .78); yc = PH / 2 - .028
rbox(TQ, g, 'cromo', (-.050, yc - .015, .0022), (.050, yc + .015, .0042), .0015, CL, n=2)
for x in (-.036, .036):
    lathe(TQ.sub(np.eye(3), (x, yc + .006, .0042)), g, 'cromo', [(0, .0016), (.0035, .0014), (.0042, 0)], 10, (.7, .7, .7), cap=False)
# alavanca: chapa dobrada (perfil em arco) + furo de pendurar
for i in range(10):
    u0 = i / 10; u1 = (i + 1) / 10
    def pt(u, x): ang = .15 + 1.25 * u; return (x, yc + .004 - .040 * math.cos(ang) + .040 * math.cos(.15), .0042 + .020 * math.sin(ang) - .020 * math.sin(.15) + .004)
    a0 = pt(u0, -.046); a1 = pt(u0, .046); b1 = pt(u1, .046); b0 = pt(u1, -.046)
    placa(TQ, g, 'cromo', [a0, a1, b1, b0], CL)
# mordente (borda que aperta o papel)
box(TQ, g, 'cromo', (-.046, yc - .018, .0040), (.046, yc - .013, .0062), CL)
# argola de pendurar
TA = TQ.sub(np.eye(3), (0, yc + .028, .010))
pts = [(.008 * math.cos(t), .008 * math.sin(t) + .002, 0) for t in np.linspace(0, 2 * PI, 17)]
tubo(TA, g, 'cromo', np.array(pts), .0016, 6, CL, cap=False)
INFO['prancheta'] = dict(w=PW, h=PH, folha=dict(c=[0, -.012, .0026], w=.214, h=.276), furo=[0, yc + .030, .010])
# lapis amarelo preso no prendedor
g2 = 'obj:prancheta'; TLp = TQ.sub(rotz(-PI / 2 + .10) @ roty(PI / 2), (.040, yc - .006, .0105))
L0 = .165
prof = [(.0036, 0)] + [(.0036, .002)]
lathe(TLp, g2, 'esmalte', [(.0036, .006), (.0036, L0 - .030)], 6, (.62, .40, .02), cap=False)
lathe(TLp, g2, 'aluminio', [(.0037, L0 - .030), (.0039, L0 - .028), (.0039, L0 - .019), (.0037, L0 - .017)], 12, (.62, .62, .60), cap=False)
lathe(TLp, g2, 'borr', [(.0035, L0 - .017), (.0035, L0 - .006), (.0030, L0 - .001), (0, L0)], 12, (.55, .20, .20), cap=False)
lathe(TLp, g2, 'madeira', [(.0036, .006), (.0012, -.010)], 12, (.55, .38, .20), cap=False)
lathe(TLp, g2, 'escuro', [(.0012, -.010), (0, -.0145)], 8, (.05, .05, .06), cap=False)

# =============================================================== caixa de papelao do corredor 3 (local: centro da base, frente -y)
g = 'obj:caixa'; TC = X()
BW, BD, BH = .42, .30, .26
KR = (.37, .245, .125); KR2 = (.32, .21, .105)
rbox(TC, g, 'papelao', (-BW / 2, -BD / 2, 0), (BW / 2, BD / 2, BH - .004), .004, KR, n=5)
# abas de cima: duas metades com fresta no meio
for s in (-1, 1):
    a = (-BW / 2 + .002, 0, BH - .006); b = (BW / 2 - .002, s * (BD / 2 - .0015), BH + .0005)
    lo = np.minimum(a, b); hi = np.maximum(a, b); lo[1] += .0018 if s > 0 else 0; hi[1] -= .0018 if s < 0 else 0
    box(TC, g, 'papelao', lo, hi, KR2)
box(TC, g, 'escuro', (-BW / 2 + .004, -.0018, BH - .0055), (BW / 2 - .004, .0018, BH - .0045), (.04, .03, .02), ao=.2)
# fita adesiva marrom: no meio de cima e descendo pelas laterais curtas
FT = (.42, .25, .09)
box(TC, g, 'fita', (-BW / 2 - .0008, -.024, BH + .0005), (BW / 2 + .0008, .024, BH + .0013), FT)
for s in (-1, 1):
    box(TC, g, 'fita', (s * (BW / 2) - (.0008 if s > 0 else -.0008) - .0004, -.024, BH - .075), (s * (BW / 2) + (.0008 if s > 0 else -.0008) + .0004, .024, BH + .0013), FT)
# alcas vazadas nas laterais curtas (onde as maos entram)
AH = BH - .075
for s in (-1, 1):
    pts = [(s * (BW / 2 + .0004), .042 * math.cos(t), AH + .013 * math.sin(t)) for t in np.linspace(0, 2 * PI, 24, endpoint=False)]
    pts = [(p[0], np.sign(p[1]) * min(abs(p[1]) + .02, .062) if abs(p[1]) > 1e-6 else 0, p[2]) for p in pts]
    placa(TC, g, 'escuro', pts, (.02, .015, .01), n=(s, 0, 0), ao=.1)
    # aba dobrada para dentro (borda clara do papelao cortado)
    pts2 = [(s * (BW / 2 + .0003), p[1] * 1.08, AH + (p[2] - AH) * 1.25) for p in pts]
    for i in range(len(pts)):
        j = (i + 1) % len(pts)
        placa(TC, g, 'papelao', [pts2[i], pts2[j], pts[j], pts[i]], (.42, .30, .17), n=(s, 0, 0))
INFO['caixa'] = dict(w=BW, d=BD, h=BH, alca=[BW / 2, 0, AH],
                     etiqueta=[dict(c=[0, -BD / 2 - .0009, .125], n=[0, -1, 0], w=.20, h=.13), dict(c=[0, BD / 2 + .0009, .125], n=[0, 1, 0], w=.20, h=.13)],
                     lado=[dict(c=[-.10, -BD / 2 - .0008, .055], n=[0, -1, 0], w=.12, h=.07), dict(c=[.10, BD / 2 + .0008, .055], n=[0, 1, 0], w=.12, h=.07)])

# =============================================================== ponteiros (local: pivo na origem, apontando +z, espessura em y; frente -y)
def ponteiro(g, L, w, cauda, th, col, ponta='losango', m='esmalte'):
    T = X()
    extr(T, g, m, [(-w / 2, -cauda), (w / 2, -cauda), (w * .32, L * .80), (-w * .32, L * .80)], th, col)
    if ponta == 'losango':
        extr(T, g, m, [(0, L * .66), (w * 1.35, L * .82), (0, L), (-w * 1.35, L * .82)], th, col)
    else:
        extr(T, g, m, [(-w * .32, L * .78), (w * .32, L * .78), (0, L)], th, col)
    lathe(T.sub(rotx(PI / 2)), g, m, [(0, -th / 2 - .0004), (w * 1.4, -th / 2 - .0004), (w * 1.4, th / 2 + .0004), (0, th / 2 + .0004)], 14, col)
PRETO = (.025, .025, .028)
ponteiro('obj:hora', .072, .0085, .016, .0012, PRETO)
ponteiro('obj:minuto', .104, .0062, .018, .0012, PRETO)
CREME = (.78, .74, .62)
ponteiro('obj:horaB', .072, .0085, .016, .0012, CREME)
ponteiro('obj:minutoB', .104, .0062, .018, .0012, CREME)
# segundos: fino, vermelho, com contrapeso
T = X()
extr(T, 'obj:segundo', 'esmalte', [(-.0011, -.034), (.0011, -.034), (.0006, .128), (-.0006, .128)], .0008, (.45, .02, .02))
lathe(T.sub(rotx(PI / 2), (0, 0, -.026)), 'obj:segundo', 'esmalte', [(0, -.0005), (.0045, -.0005), (.0045, .0005), (0, .0005)], 12, (.45, .02, .02))
lathe(T.sub(rotx(PI / 2), (0, -.0012, 0)), 'obj:segundo', 'cromo', [(0, -.0012), (.0028, -.0012), (.0030, 0), (.0018, .0012), (0, .0014)], 12, (.7, .7, .7))
# relogio da loja: pivo do mostrador (mundo) e frente
TW = X(rotz(-PI / 2), (12.99, 2.55, F + 2.55))
INFO['relogio_loja'] = dict(p=[float(v) for v in TW((0, -.0256, 0))], frente=[float(v) for v in TW.n([0, -1, 0])], esc=1.0, dy=.0016)
INFO['relogio_ponto'] = dict(p=[float(v) for v in TP((0, -D - .006 - .0075, DZ))], frente=[float(v) for v in TP.n([0, -1, 0])], esc=.66, dy=.0016)
INFO['ponto'] = dict(p=[PX, PY, PZ], frente=[1, 0, 0], W=2 * W2, D=D, H=H1 - H0, h0=H0)

D_ = {}
for k, m in OUT.items():
    if not m.V: continue
    D_[k + '|V'] = np.concatenate(m.V).astype(np.float32); D_[k + '|N'] = un(np.concatenate(m.N)).astype(np.float32)
    D_[k + '|C'] = np.clip(np.concatenate(m.C), 0, 1).astype(np.float32); D_[k + '|A'] = np.concatenate(m.A).astype(np.float32); D_[k + '|F'] = np.concatenate(m.F).astype(np.uint32)
np.savez_compressed('/home/claude/extras/out/etapa1.npz', **D_)
json.dump(INFO, open('/home/claude/extras/out/etapa1.json', 'w'), indent=0)
print({k: (sum(len(v) for v in m.V), sum(len(f) for f in m.F)) for k, m in OUT.items()})
