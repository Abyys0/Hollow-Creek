# etapa 1: tira do pacote os ponteiros fixos do relogio da loja (os novos giram com a hora do turno)
import struct, json, gzip, numpy as np, math
raw = open('dados.bin', 'rb').read(); n = struct.unpack('<I', raw[:4])[0]; H = json.loads(raw[4:4 + n]); B = raw[4 + n:]
al = lambda k: (k + 3) & ~3; novo = {}; tot = {}
F = .15; ct = F + .98
def rz(a): c, s = math.cos(a), math.sin(a); return np.array([[c, -s, 0], [s, c, 0], [0, 0, 1.]])
# prancheta: caixa no espaco local da peca (girada PI/2+.3 em (7.02, 3.0))
RP = rz(-(math.pi / 2 + .3)); OP = np.array([7.02, 3.0, ct])
# relogio: girado -PI/2 em (12.99, 2.55, F+2.55)
RW = rz(math.pi / 2); OW = np.array([12.99, 2.55, F + 2.55])
for mi, e in enumerate(H['mesh']):
    if e['z'].startswith('dyn:'): continue
    k = 'm:%d' % mi; o, l = H['blobs'][k]; b = gzip.decompress(B[o:o + l]); nv = e['nv']; ni = e['ni']
    P = np.frombuffer(b[:nv * 12], '<f4').reshape(-1, 3); Pb = np.stack([P[:, 0], -P[:, 2], P[:, 1]], 1); ip = len(b) - al(ni * 4); I = np.frombuffer(b[ip:ip + ni * 4], '<u4').reshape(-1, 3)
    c = Pb[I].mean(1)
    if not len(c): continue
    if np.abs(c[:, 0] - 7.02).min() > 1 and np.abs(c[:, 0] - 12.99).min() > 1: continue
    L = (c - OP) @ RP.T
    q = np.zeros(len(c), bool)  # a prancheta do balcao fica (tem a sombra gravada na luz e a folha de NOITES)
    W = (c - OW) @ RW.T
    q |= (W[:, 1] > -.0318) & (W[:, 1] < -.0247) & (np.hypot(W[:, 0], W[:, 2]) < .1365)
    if q.any():
        I2 = I[~q]; tot[k + ' ' + e['m'] + ' ' + e['z']] = int(q.sum()); b2 = b[:ip] + I2.astype('<u4').tobytes(); b2 += b'\0' * ((-len(b2)) % 4); novo[k] = gzip.compress(b2, 7); e['ni'] = int(I2.size)
print(tot)
if novo:
    BL = []; off = 0; nb = {}
    for k, (o, l) in H['blobs'].items():
        d = novo.get(k, B[o:o + l]); pad = (-len(d)) % 4; nb[k] = (off, len(d)); BL.append(d + b'\0' * pad); off += len(d) + pad
    H['blobs'] = nb; h = json.dumps(H).encode(); h += b' ' * ((-len(h)) % 4); open('dados.bin', 'wb').write(struct.pack('<I', len(h)) + h + b''.join(BL))
