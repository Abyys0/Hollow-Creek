# etapa 2: tira do pacote o balde, o esfregao e o carrinho do estoque gravados na cena (agora sao objetos que se movem)
# roda uma vez so (marca H['cortes2'])
import struct, json, gzip, numpy as np, math
raw = open('dados.bin', 'rb').read(); n = struct.unpack('<I', raw[:4])[0]; H = json.loads(raw[4:4 + n]); B = raw[4 + n:]
if H.get('cortes2'): print('ja cortado'); raise SystemExit
al = lambda k: (k + 3) & ~3; novo = {}; tot = {}
F = .15
def rz(a): c, s = math.cos(a), math.sin(a); return np.array([[c, -s, 0], [s, c, 0], [0, 0, 1.]])
REG = [
    # (centro, angulo, caixa local [x0,y0,z0,x1,y1,z1], materiais)
    ((-1.0, 13.35, F), .4, [-.245, -.31, .0005, .245, .37, 1.96], {'plast', 'metal', 'rub', 'paint', 'pext', 'gloss', 'fab'}),
    ((1.5, 20.62, F), .12, [-.53, -.315, .0005, .63, .315, 1.04], {'metal', 'pext', 'rub', 'q_sig', 'M:multi_cleaner_5_litre'}),
]
for mi, e in enumerate(H['mesh']):
    if e['z'].startswith('dyn:'): continue
    if not any(e['m'] in r[3] for r in REG): continue
    k = 'm:%d' % mi; o, l = H['blobs'][k]; b = gzip.decompress(B[o:o + l]); nv = e['nv']; ni = e['ni']
    P = np.frombuffer(b[:nv * 12], '<f4').reshape(-1, 3); Pb = np.stack([P[:, 0], -P[:, 2], P[:, 1]], 1); ip = len(b) - al(ni * 4); I = np.frombuffer(b[ip:ip + ni * 4], '<u4').reshape(-1, 3)
    if not len(I): continue
    q = np.zeros(len(I), bool)
    for c0, a, bx, mats in REG:
        if e['m'] not in mats: continue
        # todos os vertices do triangulo dentro da caixa local
        L = (Pb - np.array(c0)) @ rz(a)  # (p - c) R  == R^T (p - c)
        dentro = (L[:, 0] > bx[0]) & (L[:, 0] < bx[3]) & (L[:, 1] > bx[1]) & (L[:, 1] < bx[4]) & (L[:, 2] > bx[2]) & (L[:, 2] < bx[5])
        q |= dentro[I].all(1)
    if q.any():
        I2 = I[~q]; tot[k + ' ' + e['m'] + ' ' + e['z']] = int(q.sum()); b2 = b[:ip] + I2.astype('<u4').tobytes(); b2 += b'\0' * ((-len(b2)) % 4); novo[k] = gzip.compress(b2, 7); e['ni'] = int(I2.size)
print(tot)
H['cortes2'] = True
BL = []; off = 0; nb = {}
for k, (o, l) in H['blobs'].items():
    d = novo.get(k, B[o:o + l]); pad = (-len(d)) % 4; nb[k] = (off, len(d)); BL.append(d + b'\0' * pad); off += len(d) + pad
H['blobs'] = nb; h = json.dumps(H).encode(); h += b' ' * ((-len(h)) % 4); open('dados.bin', 'wb').write(struct.pack('<I', len(h)) + h + b''.join(BL))
