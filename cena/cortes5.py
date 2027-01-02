# etapa 3: a gaveta do caixa vira objeto que se move (dyn:gaveta). as divisorias de dentro saem (a bandeja nova entra no lugar)
# roda uma vez so (marca H['cortes5'])
import struct, json, gzip, numpy as np, math
from scipy.spatial import cKDTree
raw = open('dados.bin', 'rb').read(); n = struct.unpack('<I', raw[:4])[0]; H = json.loads(raw[4:4 + n]); B = raw[4 + n:]
if H.get('cortes5'): print('ja cortado'); raise SystemExit
al = lambda k: (k + 3) & ~3
lib = np.load('/home/claude/assets/lib.npz'); L = lib['CashRegister_01|CashRegister_011_drawer|CashRegister_01'][:, :3].astype(float)
th = math.pi / 2 + .05; c, s = math.cos(th), math.sin(th); R = np.array([[c, -s, 0], [s, c, 0], [0, 0, 1.]]); C0 = np.array([6.98, 4.7, .15 + .98]); SC = .82
Lw = (L * SC) @ R.T + C0; Lt = Lw.reshape(-1, 3, 3); cen = Lt.mean(1); kd = cKDTree(cen)
Ll = L.reshape(-1, 3, 3)
mi = next(i for i, e in enumerate(H['mesh']) if e['m'] == 'M:CashRegister_01'); e = H['mesh'][mi]
k = 'm:%d' % mi; o, l = H['blobs'][k]; b = gzip.decompress(B[o:o + l]); nv = e['nv']; ni = e['ni']
p = 0; partes = []
def take(dt, cnt):
    global p; a = np.frombuffer(b[p:p + cnt * np.dtype(dt).itemsize], dt).copy(); partes.append((dt, a)); p = al(p + a.nbytes); return a
pos = take('<f4', nv * 3).reshape(-1, 3); uv = take('<f4', nv * 2); aN = take('i1', nv * 4); aC = take('u1', nv * 4)
if e['l'] == 'V': la = take('u1', nv * 4); lb = take('u1', nv * 4); ext = [la, lb]
else: u2 = take('<u2', nv * 2); ext = [u2]
I = take('<u4', ni).reshape(-1, 3)
Pb = np.stack([pos[:, 0], -pos[:, 2], pos[:, 1]], 1); cb = Pb[I].mean(1)
d, j = kd.query(cb); gav = d < .0015
# local (sem escala) de cada triangulo da gaveta para separar o miolo
loc = ((Pb - C0) @ R) / SC
ins = lambda q: (q[..., 0] > -.175) & (q[..., 0] < .215) & (q[..., 1] > -.432) & (q[..., 1] < -.150) & (q[..., 2] > .034) & (q[..., 2] < .126)
miolo = gav & ins(loc[I]).all(1)
move = gav & ~miolo
print('triangulos gaveta', int(gav.sum()), 'de', len(Lt), 'miolo', int(miolo.sum()), 'move', int(move.sum()))
# malha nova so com o que move
Im = I[move]; usa = np.unique(Im); mapa = -np.ones(nv, np.int64); mapa[usa] = np.arange(len(usa)); In = mapa[Im]
def pad(x): x = x.tobytes(); return x + b'\0' * ((-len(x)) % 4)
nb2 = pad(pos[usa].astype('<f4')) + pad(uv.reshape(-1, 2)[usa].astype('<f4')) + pad(aN.reshape(-1, 4)[usa]) + pad(aC.reshape(-1, 4)[usa])
if e['l'] == 'V': nb2 += pad(la.reshape(-1, 4)[usa]) + pad(lb.reshape(-1, 4)[usa])
else: nb2 += pad(u2.reshape(-1, 2)[usa])
nb2 += pad(In.astype('<u4'))
# a malha original sem a gaveta
I2 = I[~gav]; b2 = b[:p - 0]
ip = len(b) - al(ni * 4); b2 = b[:ip] + I2.astype('<u4').tobytes(); b2 += b'\0' * ((-len(b2)) % 4)
novo = {k: gzip.compress(b2, 7)}; e['ni'] = int(I2.size)
ne = dict(m=e['m'], z='dyn:gaveta', l=e['l'], nv=int(len(usa)), ni=int(In.size)); H['mesh'].append(ne); kn = 'm:%d' % (len(H['mesh']) - 1)
H['cortes5'] = dict(eixo=[float(R[0, 1]), float(R[1, 1]), 0.], curso=.188 * SC)
BL = []; off = 0; nb = {}
for kk, (o, l) in list(H["blobs"].items()) + [(kn, (0, 0))]:
    dd = gzip.compress(nb2, 7) if kk == kn else novo.get(kk, B[o:o + l]); pd = (-len(dd)) % 4; nb[kk] = (off, len(dd)); BL.append(dd + b'\0' * pd); off += len(dd) + pd
H['blobs'] = nb; h = json.dumps(H).encode(); h += b' ' * ((-len(h)) % 4); open('dados.bin', 'wb').write(struct.pack('<I', len(h)) + h + b''.join(BL)); print('ok', kn)
