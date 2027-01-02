// etapa 2 do roteiro: "faxina e prateleira". produtos que se movem (qualquer produto da loja sai e volta para o lugar),
// reposicao do corredor 3 (caixas do estoque, abrir, por nos espacos das etiquetas, girar de frente, lata amassada),
// limpeza (manchas, esfregao e balde com agua que suja, chao molhado com pegadas e escorregao, pano nos vidros, banheiro, lixo),
// carrinho de estoque com uma roda que range. tudo em coordenadas do blender (x, y, z para cima)
import * as THREE from 'three';
import * as SH from './shaders.js';

export async function criaEtapa2(o, A) {
  const { H, cop, her, P, cam, CM, CMd, doors, getA, ctl, TX, zones, mk, NILC, G, ext } = o;
  const I2 = H.etapa2; if (!I2 || !cop || !H.inst.nomes) return null;
  const { V3, cl, ss, dec, lerp, F, mb, ori, mistura, objeto, addParte, aplica, matE, plano, canvasTex, PAPEL, raioOBB, bloqueado, pega, alvoMao, A_, eye, vd, fw, rt, UP, corpo, polo, poloD, poloE, rodaSeq,
    CAIXAS, CX, C2, poeAbas, caixaChao, S, som, aviso, cumpre, lembra, feito, desenhaFolha, marca, desmarca, livre, livreP, B2T, fmt, angL, COISAS, G2, salvo, grava, prancheta, poseBraco, GRIP } = A;
  const { CX: CMX, cx0, cy0, CC } = CMd;
  const cmI = (x, y) => Math.floor((y - cy0) / CC) * CMX + Math.floor((x - cx0) / CC);
  const cmV = (x, y) => CM[cmI(x, y)];
  const TAU = Math.PI * 2, M4 = () => new THREE.Matrix4();
  const _m = M4(), _m2 = M4(), _m3 = M4(), _v = V3(0, 0, 0), _v2 = V3(0, 0, 0), _v3 = V3(0, 0, 0), _q = new THREE.Quaternion();
  let T = 0;  // relogio proprio (so anda com o jogo rodando)
  const tocar = (n, p, g = 0, op = {}) => { const Au = getA(); if (Au && Au.som) Au.som(n, p ? [p.x, p.z, -p.y] : null, { g, ref: op.ref || 1.2, taxa: op.taxa || 1, rev: op.rev, atraso: op.atraso }) };
  const ri = (a, b) => a + Math.random() * (b - a);
  const NOMES = H.inst.nomes, TP = cop.tpls, N = cop.N;
  const nomeDe = t => NOMES[t] || '';

  // ======================================================================== produtos que se movem
  // cada copia fixa (instancia) e uma "vaga": o lugar dela na prateleira. Pegar uma copia esconde a fixa e cria um produto que se move.
  const LOJA = (x, y, z) => x > -13 && x < 13 && y > -.2 && y < 14.93 && z > F + .02 && z < F + 2.1 && !(x > 2.1 && x < 3.86 && y > 11.0 && y < 11.8 && z < 1.06);
  const NAO = /^(caixa|engr|gas|saco|sacola|cx|doze|news|mag|ice|gelo|urso|re\d|bread)/;
  const tinfo = [];  // por template: centro, meias medidas, tipo de pegada, som
  for (const t of TP) {
    if (!t) continue; const lo = t.lo, hi = t.hi, w = hi[0] - lo[0], d = hi[1] - lo[1], h = hi[2] - lo[2], n = nomeDe(t.id);
    const cil = /^(can|la\d|ketchup|mostarda|picles|salsa|oleo|bot|beer|milk|g_|d_|exp)/.test(n) && Math.abs(w - d) < .025;
    const vidro = /^(picles|salsa|mostarda|ketchup|la(7|8|11|13)|g_|bot)/.test(n);
    const saco = /^(bag|sa\d|chip|towel)/.test(n);
    tinfo[t.id] = { c: [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, (lo[2] + hi[2]) / 2], hx: w / 2, hy: d / 2, hz: h / 2, w, d, h, cil, vidro, saco, pegavel: !NAO.test(n) && Math.max(w, d, h) < .34 && Math.min(w, d) > .012, n, r: Math.min(w, d) / 2 };
  }
  // grade de procura (copias pegaveis da loja)
  const GX0 = -13.1, GY0 = -.5, GS = .5, GW = 53, GH = 32, grade = Array.from({ length: GW * GH }, () => []);
  const pegavelK = new Uint8Array(N), cxK = new Float32Array(N * 3);
  for (let k = 0; k < N; k++) {
    const t = cop.tplDe(k); if (t < 0) continue; const ti = tinfo[t]; if (!ti || !ti.pegavel) continue; const m = cop.matDe(k);
    const x = m[0] * ti.c[0] + m[1] * ti.c[1] + m[2] * ti.c[2] + m[3], y = m[4] * ti.c[0] + m[5] * ti.c[1] + m[6] * ti.c[2] + m[7], z = m[8] * ti.c[0] + m[9] * ti.c[1] + m[10] * ti.c[2] + m[11];
    if (!LOJA(x, y, z)) continue; pegavelK[k] = 1; cxK[k * 3] = x; cxK[k * 3 + 1] = y; cxK[k * 3 + 2] = z;
    const r = Math.max(ti.hx, ti.hy, ti.hz); for (let gy = Math.floor((y - r - GY0) / GS); gy <= Math.floor((y + r - GY0) / GS); gy++) for (let gx = Math.floor((x - r - GX0) / GS); gx <= Math.floor((x + r - GX0) / GS); gx++) if (gx >= 0 && gy >= 0 && gx < GW && gy < GH) grade[gy * GW + gx].push(k);
  }
  // grade de luz: todas as copias dentro do predio (a luz gravada mais perto serve para o que se move)
  const LY0 = -.5, LH = 48, gradeL = Array.from({ length: GW * LH }, () => []), lxK = new Float32Array(N * 3);
  for (let k = 0; k < N; k++) { const m = cop.matDe(k); const x = m[3], y = m[7], z = m[11]; lxK[k * 3] = x; lxK[k * 3 + 1] = y; lxK[k * 3 + 2] = z; if (x < -13.1 || x > 13.1 || y < LY0 || y > 23.4) continue; const gx = Math.floor((x - GX0) / GS), gy = Math.floor((y - LY0) / GS); if (gx >= 0 && gy >= 0 && gx < GW && gy < LH) gradeL[gy * GW + gx].push(k) }
  // pilhas: copias pegaveis na mesma coluna (uma em cima da outra)
  const acima = new Int32Array(N).fill(-1), abaixo = new Int32Array(N).fill(-1);
  { const col = new Map(); for (let k = 0; k < N; k++) { if (!pegavelK[k]) continue; const m = cop.matDe(k); const key = Math.round(m[3] / .015) + ',' + Math.round(m[7] / .015); let L = col.get(key); if (!L) col.set(key, L = []); L.push(k) }
    for (const L of col.values()) { if (L.length < 2) continue; L.sort((a, b) => cop.matDe(a)[11] - cop.matDe(b)[11]); for (let i = 0; i < L.length - 1; i++) { const a = L[i], b = L[i + 1]; if (cop.matDe(b)[11] - cop.matDe(a)[11] < .35 && cop.tplDe(a) === cop.tplDe(b)) { acima[a] = b; abaixo[b] = a } } } }
  const m4De = (m, o_ = M4()) => o_.set(m[0], m[1], m[2], m[3], m[4], m[5], m[6], m[7], m[8], m[9], m[10], m[11], 0, 0, 0, 1);
  const deM4 = (M, m) => { const e = M.elements; m[0] = e[0]; m[1] = e[4]; m[2] = e[8]; m[3] = e[12]; m[4] = e[1]; m[5] = e[5]; m[6] = e[9]; m[7] = e[13]; m[8] = e[2]; m[9] = e[6]; m[10] = e[10]; m[11] = e[14]; return m };
  // raio do olho contra uma caixa local [lo, hi] na matriz M (devolve a distancia ou Infinity)
  const _ri = M4(), _o = V3(0, 0, 0), _d = V3(0, 0, 0);
  function raioCaixa(M, lo, hi, folga = 0) {
    _ri.copy(M).invert(); _o.copy(eye).applyMatrix4(_ri);
    // direcao sem normalizar: o parametro t fica em metros do mundo
    const e = _ri.elements, dx = e[0] * vd.x + e[4] * vd.y + e[8] * vd.z, dy = e[1] * vd.x + e[5] * vd.y + e[9] * vd.z, dz = e[2] * vd.x + e[6] * vd.y + e[10] * vd.z;
    const oo = [_o.x, _o.y, _o.z], dd = [dx, dy, dz]; let t0 = -1e9, t1 = 1e9;
    for (let i = 0; i < 3; i++) { const a0 = lo[i] - folga, b0 = hi[i] + folga; if (Math.abs(dd[i]) < 1e-9) { if (oo[i] < a0 || oo[i] > b0) return Infinity; continue } let a = (a0 - oo[i]) / dd[i], b = (b0 - oo[i]) / dd[i]; if (a > b) [a, b] = [b, a]; t0 = Math.max(t0, a); t1 = Math.min(t1, b); if (t0 > t1) return Infinity }
    return t1 < 0 ? Infinity : Math.max(t0, 0);
  }
  // sonda de luz: a copia fixa mais perto (a luz gravada daquele ponto)
  function sondaPerto(x, y, z, k0) {
    const gx = Math.floor((x - GX0) / GS), gy = Math.floor((y - LY0) / GS); let best = k0, bd = 1e9;
    for (let r = 1; r <= 4 && best === k0; r++) { for (let j = gy - r; j <= gy + r; j++) for (let i = gx - r; i <= gx + r; i++) { if (i < 0 || j < 0 || i >= GW || j >= LH) continue; for (const k of gradeL[j * GW + i]) { const d = (lxK[k * 3] - x) ** 2 + (lxK[k * 3 + 1] - y) ** 2 + (lxK[k * 3 + 2] - z) ** 2 * 3; if (d < bd) { bd = d; best = k } } } if (best !== k0 && bd < 9) break }
    return best < 0 ? 0 : best;
  }
  // vagas: o lugar de cada copia
  const VAGA = new Map();
  const vagaDe = k => { let v = VAGA.get(k); if (!v) { v = { k, t: cop.tplDe(k), M0: Float32Array.from(cop.matDe(k)), ocup: 'fixa', rep: false }; VAGA.set(k, v) } return v };
  const PROD = [];  // produtos que se movem
  function novoProduto(t, m, k) {
    const p = { t, m: Float32Array.from(m), k, sonda: k, onde: 'chao', vaga: null, giro: 0, oculto: false, ti: tinfo[t], v: V3(0, 0, 0), w: V3(0, 0, 0), dorme: 1, amassada: false };
    PROD.push(p); return p;
  }
  // tira a copia fixa da prateleira e vira produto que se move
  function soltaFixa(k) { const v = vagaDe(k); cop.esconde(k, 1); const p = novoProduto(v.t, v.M0, k); p.vaga = v; v.ocup = p; p.onde = 'vaga'; return p }
  const posDe = (m, o_ = V3(0, 0, 0)) => { const ti = tinfo[m.t]; const c = ti.c, a = m.m; return o_.set(a[0] * c[0] + a[1] * c[1] + a[2] * c[2] + a[3], a[4] * c[0] + a[5] * c[1] + a[6] * c[2] + a[7], a[8] * c[0] + a[9] * c[1] + a[10] * c[2] + a[11]) };

  // ======================================================================== lata amassada (malha propria, deformada)
  const AMS = { tpl: -1, meshes: [] };
  function criaAmassada(t) {
    const tp = TP[t]; if (!tp || !tp.geo.length) return; AMS.tpl = t; const ti = tinfo[t];
    const r = ti.r, cx_ = ti.c[0], cy_ = ti.c[1];
    // amassado: na frente, puxado para a esquerda, um pouco acima do meio; um vinco
    const ang = -Math.PI / 2 - .55, dx = Math.cos(ang), dy = Math.sin(ang), zc = ti.c[2] + ti.h * .12;
    for (const { a, mt } of tp.geo) {
      const g = new THREE.InstancedBufferGeometry(); const pos = a.position.array.slice(), nrm = a.aN.array.slice();
      for (let i = 0; i < pos.length / 3; i++) {
        const x = pos[i * 3] - cx_, y = pos[i * 3 + 1] - cy_, z = pos[i * 3 + 2]; const rr = Math.hypot(x, y); if (rr < r * .7) continue;
        const ca = (x * dx + y * dy) / (rr || 1), dz = (z - zc) / (ti.h * .32); const lat = Math.acos(cl(ca, -1, 1)) / .62;
        const f = Math.max(0, 1 - lat * lat - dz * dz); if (f <= 0) continue; const vinco = Math.exp(-((dz + lat * .4) ** 2) * 18) * .35;
        const fund = (f * f * (3 - 2 * f)) * .012 + vinco * f * .004; pos[i * 3] -= x / rr * fund; pos[i * 3 + 1] -= y / rr * fund;
        // normal inclina para fora da cova
        const nx = nrm[i * 4] / 127, ny = nrm[i * 4 + 1] / 127; const k_ = f * .9; let mx = nx + (-dz * 0) - x / rr * 0, my = ny;
        mx = nx * (1 - k_) + (lat * (y / rr) * .8) * k_; my = ny * (1 - k_) - (lat * (x / rr) * .8) * k_; const nz_ = nrm[i * 4 + 2] / 127 + dz * .8 * k_; const l = Math.hypot(mx, my, nz_) || 1;
        nrm[i * 4] = Math.round(mx / l * 127); nrm[i * 4 + 1] = Math.round(my / l * 127); nrm[i * 4 + 2] = Math.round(nz_ / l * 127); nrm[i * 4 + 3] = Math.round(nrm[i * 4 + 3] * (1 - .35 * f));
      }
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('uv', a.uv); g.setAttribute('aN', new THREE.BufferAttribute(nrm, 4, true)); g.setAttribute('aC', a.aC); g.setIndex(a.ix);
      const at = {}; for (const k of ['A', 'B', 'C']) at[k] = new THREE.InstancedBufferAttribute(new Float32Array(4), 4); at.D = new THREE.InstancedBufferAttribute(new Float32Array(1), 1);
      g.setAttribute('iA', at.A); g.setAttribute('iB', at.B); g.setAttribute('iC', at.C); g.setAttribute('iN', at.D); g.instanceCount = 1; g.boundingSphere = new THREE.Sphere(V3(0, 0, 0), 1e4);
      for (const ly of [4, 5]) { const m = new THREE.Mesh(g, mt); m.matrixAutoUpdate = false; m.frustumCulled = false; m.layers.set(ly); m.visible = false; cop.grupo.add(m); AMS.meshes.push({ m, at }) }
    }
  }
  function poeAmassada(p) {
    for (const { m, at } of AMS.meshes) {
      m.visible = !!p && !p.oculto; if (!p) continue;
      for (let q = 0; q < 4; q++) { at.A.array[q] = p.m[q]; at.B.array[q] = p.m[4 + q]; at.C.array[q] = p.m[8 + q] } at.D.array[0] = p.sonda;
      at.A.needsUpdate = at.B.needsUpdate = at.C.needsUpdate = at.D.needsUpdate = true;
    }
  }

  // ======================================================================== reposicao do corredor 3
  // gondola 3 (x = -4.8): os espacos que ja estavam vazios nas prateleiras 2 a 5 (sem sombra gravada embaixo) viram as vagas da reposicao,
  // cada uma com a sua etiqueta de preco nova. latas: duas de fundo e duas de altura por frente
  const TIPO = { k1: 'can6', k2: 'la9', k3: 'la10', k4: 'can9' };
  const PRECO = { k1: '0.89', k2: '1.29', k3: '1.09', k4: '0.79' };
  const tplPorNome = {}; for (const t of TP) if (t) tplPorNome[nomeDe(t.id)] = t.id;
  const REP = { vagas: [], porTipo: {}, total: 0, postos: 0, alinhado: false, bonus: false, etiquetas: [] };
  {
    const NV = [.42, .68, .93, 1.19];
    const FACES = [{ nome: 'oeste', x0: -5.32, x1: -4.94 }, { nome: 'leste', x0: -4.66, x1: -4.28 }];
    // rotacao e fileiras de cada face (pelas latas que ja estao la)
    for (const fc of FACES) { let k0 = -1; for (let k = 0; k < N; k++) { if (!pegavelK[k] || nomeDe(cop.tplDe(k)) !== 'can6') continue; const x = cxK[k * 3]; if (x > fc.x0 && x < fc.x1 && cxK[k * 3 + 2] > F + .4) { k0 = k; break } } const m = cop.matDe(k0); fc.R = [m[0], m[1], m[2], m[4], m[5], m[6], m[8], m[9], m[10]]; fc.xf = m[3]; fc.sx = Math.sign(-4.8 - m[3]) }
    // vaos livres de cada prateleira
    const VAOS = [];
    for (const fc of FACES) for (const lv of NV) {
      const occ = [];
      for (let k = 0; k < N; k++) { const t = cop.tplDe(k); if (t < 0) continue; const m = cop.matDe(k); if (!(m[3] > fc.x0 && m[3] < fc.x1 && m[7] > 3.9 && m[7] < 11.5 && m[11] > F + lv - .02 && m[11] < F + lv + .12)) continue; const ti = tinfo[t]; if (!ti) continue; const hw = Math.max(Math.abs(m[0] * ti.hx) + Math.abs(m[1] * ti.hy), Math.abs(m[4] * ti.hx) + Math.abs(m[5] * ti.hy)); const yc = m[4] * ti.c[0] + m[5] * ti.c[1] + m[7]; occ.push([yc - hw, yc + hw]) }
      occ.sort((a, b) => a[0] - b[0]); let y = 4.06;
      // montantes da gondola (a cada 1,23 m) tambem ocupam
      const mont = []; for (let q = 0; q <= 6; q++) { const ym = 4.0 + q * (7.4 / 6); mont.push([ym - .03, ym + .03]) } for (const m of mont) occ.push(m); occ.sort((a, b) => a[0] - b[0]);
      for (const [a, b] of occ) { if (a - y > .2) VAOS.push({ fc, lv, y0: y + .018, y1: a - .018 }); y = Math.max(y, b) } if (11.34 - y > .2) VAOS.push({ fc, lv, y0: y + .018, y1: 11.34 });
    }
    // prefere a face oeste e as prateleiras da altura do peito
    const pref = { .68: 0, .93: 1, .42: 2, 1.19: 3 };
    VAOS.sort((a, b) => (a.fc.nome === 'oeste' ? 0 : 10) + pref[a.lv] - ((b.fc.nome === 'oeste' ? 0 : 10) + pref[b.lv]) || (b.y1 - b.y0) - (a.y1 - a.y0));
    const precisa = {}; for (const c of CAIXAS) if (c.d.tipo) precisa[c.d.tipo] = (precisa[c.d.tipo] || 0) + c.d.n;
    let fake = N;
    for (const tp in TIPO) {
      const t = tplPorNome[TIPO[tp]], ti = tinfo[t]; REP.porTipo[tp] = { t, n: 0, postos: 0 }; if (!ti) continue; let falta = precisa[tp] || 0; const larg = ti.w + .007, alto = ti.h + .002;
      while (falta > 0) {
        // o vao que comporta mais (ou o que sobrou)
        const vi = VAOS.findIndex(v => v.y1 - v.y0 >= larg * 2); if (vi < 0) break; const vao = VAOS[vi]; const nF = Math.floor((vao.y1 - vao.y0) / larg); const porF = 4; const usarF = Math.min(nF, Math.ceil(falta / porF));
        const fc = vao.fc, R = fc.R; const yA = vao.y0 + (fc.sx > 0 ? 0 : 0);
        for (let f = 0; f < usarF; f++) {
          const yc = vao.y0 + larg * (f + .5); let abaixoV = [null, null];
          for (let h = 0; h < 2; h++) for (let r = 0; r < 2; r++) {
            if (falta <= 0) continue;
            // origem do modelo: o centro em y cai em yc
            const xo = fc.xf + fc.sx * r * (ti.d + .003), zo = F + vao.lv + .004 + h * alto;
            const M0 = new Float32Array([R[0], R[1], R[2], 0, R[3], R[4], R[5], 0, R[6], R[7], R[8], zo]);
            const cy = R[3] * ti.c[0] + R[4] * ti.c[1]; M0[7] = yc - cy; M0[3] = xo;
            const v = { k: fake++, t, M0, ocup: null, rep: tp, gerada: true, abaixoV: h ? abaixoV[r] : null, acimaV: null };
            if (h) abaixoV[r].acimaV = v; else abaixoV[r] = v;
            v.sonda = sondaPerto(xo, yc, zo + .1, 0); VAGA.set(v.k, v); REP.vagas.push(v); falta--; REP.porTipo[tp].n++;
          }
        }
        REP.etiquetas.push({ tp, fc, lv: vao.lv, y: vao.y0 + larg * .5, n: usarF });
        vao.y0 += usarF * larg + .03; if (vao.y1 - vao.y0 < .2) VAOS.splice(vi, 1);
      }
      // se a prateleira nao tem espaco, a caixa vem com menos
      if (falta > 0) for (const c of [...CAIXAS].reverse()) if (c.d.tipo === tp && falta > 0) { const q = Math.min(falta, c.d.n); c.d.n -= q; falta -= q }
    }
    REP.total = REP.vagas.length;
  }
  // conteudo das caixas: grade dentro da caixa, de baixo para cima
  for (const c of CAIXAS) {
    c.prods = []; if (!c.d.tipo) continue; const t = REP.porTipo[c.d.tipo].t, ti = tinfo[t]; if (!ti) continue;
    const iw = CX.w - .012, id = CX.d - .012, w = ti.w + .006, d = ti.d + .006, h = ti.h + .002;
    let nx = Math.max(1, Math.floor(iw / w)), ny = Math.max(1, Math.floor(id / d)); const nz = Math.max(1, Math.floor((CX.h - .012) / h));
    while (nx * ny * nz > c.d.n && nx > 1 && (nx - 1) * ny * nz >= c.d.n) nx--;
    while (nx * ny * nz > c.d.n && ny > 1 && nx * (ny - 1) * nz >= c.d.n) ny--;
    let i = 0;
    for (let z = 0; z < nz && i < c.d.n; z++) for (let y = 0; y < ny && i < c.d.n; y++) for (let x = 0; x < nx && i < c.d.n; x++, i++) {
      const L = new THREE.Matrix4().makeTranslation((x - (nx - 1) / 2) * (iw / nx) - ti.c[0], (y - (ny - 1) / 2) * (id / ny) - ti.c[1] + ri(-.004, .004), .0055 + z * h - (ti.c[2] - ti.hz));
      if (Math.random() < .5) L.premultiply(_m.makeRotationZ(ri(-.12, .12)));
      const p = novoProduto(t, new Float32Array(12), -1); p.onde = 'caixa'; p.cx = c; p.L = L; p.oculto = true; p.camada = z; c.prods.push(p);
    }
  }
  // a lata amassada: uma da primeira caixa de sopa, na camada de cima
  const amassada = (() => { const c = CAIXAS[0]; if (!c.prods || !c.prods.length) return null; const p = c.prods[c.prods.length - 3] || c.prods[c.prods.length - 1]; p.amassada = true; return p })();
  if (amassada) criaAmassada(amassada.t);
  const caixaDe = p => p.cx;
  function atualizaCaixa(c) {
    if (!c.prods) return; const s = c.M.elements[14];
    const mv = !c.sp || Math.abs(c.sp[0] - c.M.elements[12]) + Math.abs(c.sp[1] - c.M.elements[13]) > .3; if (mv) { c.sp = [c.M.elements[12], c.M.elements[13]]; c.sonda = sondaPerto(c.M.elements[12], c.M.elements[13], c.M.elements[14] + .3, c.sonda || 0) }
    for (const p of c.prods) { if (p.onde !== 'caixa') continue; _m.multiplyMatrices(c.M, p.L); deM4(_m, p.m); p.oculto = c.aberta < .25; p.sonda = c.sonda }
  }

  // ======================================================================== produtos caidos no chao (os da cena), cada um com o seu lugar vago na prateleira
  const CAIDOS = [];
  {
    const deitados = []; for (let k = 0; k < N; k++) { const t = cop.tplDe(k); if (t < 0) continue; const m = cop.matDe(k); if (m[11] < F + .10 && m[11] > F && Math.abs(m[10]) < .5 && m[3] > -9 && m[3] < -3 && m[7] > 5.5 && m[7] < 10.6) deitados.push(k) }
    for (const k of deitados) {
      const t = cop.tplDe(k), ti = tinfo[t]; if (!ti) continue; const m = cop.matDe(k);
      cop.esconde(k, 1); const p = novoProduto(t, m, k); p.onde = 'chao'; p.sonda = sondaPerto(m[3], m[7], F + .4, k); p.caido = true; CAIDOS.push(p);
      // o lugar dele: uma copia igual na prateleira mais perto (que nao seja da reposicao)
      let best = -1, bd = 1e9; for (let q = 0; q < N; q++) { if (!pegavelK[q] || cop.tplDe(q) !== t || acima[q] >= 0) continue; const v = VAGA.get(q); if (v && (v.rep || v.ocup !== 'fixa')) continue; const d = Math.hypot(cxK[q * 3] - m[3], cxK[q * 3 + 1] - m[7]) + Math.abs(cxK[q * 3 + 2] - (F + .9)) * .5; if (d < bd) { bd = d; best = q } }
      if (best >= 0) { const v = vagaDe(best); v.ocup = null; v.caido = p; cop.esconde(best, 1); p.casa = v }
    }
  }

  // ======================================================================== pegar, segurar e por (mao direita)
  const MAO = { p: null, lant: 0 };  // produto na mao
  const GRP = M4(), GRPi = M4();
  // pegada: mao direita pelo lado direito do produto, palma para dentro, dedos para tras, polegar para cima
  function gripProd(p, o_ = GRP) {
    const ti = p.ti, c = ti.c; const lado = ti.cil ? ti.r : ti.hx; const larg = ti.w > .14;
    const f = larg ? [0, 1, -.25] : [0, 1, 0], n = [-1, 0, larg ? .35 : 0];
    const palma = V3(c[0] + lado, c[1] + (larg ? 0 : .004), c[2] + (ti.h > .16 ? ti.hz * .25 : 0)); const F_ = V3(...f).normalize(), N_ = V3(...n).normalize();
    const p0 = palma.addScaledVector(F_, -.074).addScaledVector(N_, -.019);
    return o_.copy(pega([p0.x, p0.y, p0.z], f, n));
  }
  const curlDe = p => p.ti.cil ? cl(.95 - p.ti.r * 6, .35, .75) : (p.ti.saco ? .55 : .35);
  const poloMao = () => V3(0, 0, 0).copy(rt).multiplyScalar(.6).addScaledVector(UP, -.75).addScaledVector(fw, -.25);
  // na mao: na frente, a direita e abaixo do olhar, de pe, a frente virada para o jogador
  function poseNaMao(p, o_ = M4()) {
    const ti = p.ti, pit = cl(P.pit, -.9, .6);
    const c = eye.clone().addScaledVector(fw, .19 + Math.max(0, -pit) * .04).addScaledVector(rt, .13).addScaledVector(UP, -.27 + pit * .06);
    o_.makeBasis(rt, fw, UP); const off = V3(-ti.c[0], -ti.c[1], -ti.c[2]).applyMatrix4(_m3.makeBasis(rt, fw, UP)); return o_.setPosition(c.add(off));
  }
  const lanternaFora = () => { if (MAO.lantFora) return; MAO.lantFora = true; MAO.lant = ctl.flash; ctl.flash = 0; her.lanterna(false) };
  const lanternaVolta = () => { if (!MAO.lantFora) return; MAO.lantFora = false; if (!S.ambas) { ctl.flash = MAO.lant; her.lanterna(true) } };
  const maoLivre = () => !MAO.p && !S.ambas && !PANO.mao && !SACO.mao;
  // de onde pegar: se estiver longe, chega perto (sem atravessar nada); se estiver baixo, agacha
  function chegaPerto(c, dist = .52) {
    const dx = c.x - P.x, dy = c.y - P.y, d = Math.hypot(dx, dy); if (d <= dist + .05) return null;
    const ux = dx / d, uy = dy / d; for (let r = dist; r < d; r += .05) { const x = c.x - ux * r, y = c.y - uy * r; if (livreP(x, y)) return { x, y } } return null;
  }
  const agachaPara = z => cl((F + 1.0 - z) / .75, 0, 1);
  function animaPega(p, de, depois) {
    const c = posDe(p); const ir = chegaPerto(c, .58); const ag = agachaPara(c.z); const x0 = P.x, y0 = P.y, yaw0 = P.yaw, pit0 = P.pit, alvoYaw = Math.atan2(-(c.x - P.x), c.y - P.y);
    const G_ = gripProd(p, M4()); MAO.p = p; p.onde = 'mao'; lanternaFora(); S.trava = 1;
    const M0 = m4De(p.m);
    rodaSeq([
      { d: .30 + (ir ? .25 : 0) + ag * .25, f: k => { if (ir) { const e = ss(0, .8, k); P.x = lerp(x0, ir.x, e); P.y = lerp(y0, ir.y, e); corpo() } P.yaw = angL(yaw0, alvoYaw, ss(0, 1, k) * (Math.abs(angL(0, alvoYaw - yaw0, 1)) > .5 ? .6 : 0)); corpo(); P.crx = ag * ss(0, 1, k); A_.dobra = ag * .9 * ss(.1, 1, k); P.pit = lerp(pit0, cl(Math.atan2(c.z - eye.z, Math.hypot(c.x - eye.x, c.y - eye.y)), -1.2, .6), ss(0, 1, k) * .5); alvoMao('r', M0, G_, ss(.15, 1, k), poloMao(), curlDe(p) * ss(.6, 1, k), 0) } },
      { d: .30 + ag * .2, ini: () => { tocar(somPega(p), c, -6) }, f: k => { const h = poseNaMao(p, _m); mistura(M0, h, ss(0, 1, k), _m2); deM4(_m2, p.m); p.sonda = sondaPerto(_m2.elements[12], _m2.elements[13], _m2.elements[14], p.sonda); alvoMao('r', _m2, G_, 1, poloMao(), curlDe(p), 0); P.crx = ag * (1 - ss(0, .9, k)); A_.dobra = ag * .9 * (1 - ss(0, .8, k)) } },
    ], () => { S.trava = 0; P.crx = 0; A_.dobra = 0; GRP.copy(G_); GRPi.copy(G_).invert(); depois && depois() });
  }
  function pegaDaPrateleira(p) {
    if (p.vaga) { p.vaga.ocup = null; if (p.vaga.rep && p.ok) { REP.postos--; p.ok = false } } const de = p.vaga; p.vaga = null; p.giro = 0;
    if (p.amassada) AM.mexeu = true;
    animaPega(p, de);
  }
  function pegaDoChao(p) { p.dorme = 1; p.v.set(0, 0, 0); p.w.set(0, 0, 0); animaPega(p) }
  function pegaDaCaixa(p) { const c = p.cx; c.prods.splice(c.prods.indexOf(p), 1); p.cx = null; p.oculto = false; if (p.amassada) AM.mexeu = true; animaPega(p) }
  // por numa vaga (de frente, com um giro natural de quem poe rapido)
  function poeNaVaga(p, v, depois) {
    const ti = p.ti; v.ocup = p; p.vaga = v; const giro = p.amassada ? ri(-.35, .35) : ri(-.75, .75) * (Math.random() < .7 ? 1 : .35); p.giro = giro;
    const alvo = matVaga(v, giro, M4()); const c = V3(alvo.elements[12], alvo.elements[13], alvo.elements[14]); const cc = posDe({ t: p.t, m: deM4(alvo, new Float32Array(12)) });
    const ir = chegaPerto(cc, .62); const ag = agachaPara(cc.z), x0 = P.x, y0 = P.y; const M0 = m4De(p.m); const sobre_ = alvo.clone(); sobre_.elements[14] += .02; S.trava = 1;
    const rapido = eDown; const crx0 = P.crx, dob0 = A_.dobra;
    rodaSeq([
      { d: (rapido ? .22 : .32) + (ir ? .25 : 0) + ag * .12, f: k => { if (ir) { const e = ss(0, .8, k); P.x = lerp(x0, ir.x, e); P.y = lerp(y0, ir.y, e); corpo() } P.crx = lerp(crx0, ag, ss(0, 1, k)); A_.dobra = lerp(dob0, ag * .9, ss(.1, 1, k)); mistura(M0, sobre_, ss(0, 1, k), _m2); deM4(_m2, p.m); p.sonda = sondaPerto(_m2.elements[12], _m2.elements[13], _m2.elements[14], p.sonda); alvoMao('r', _m2, GRP, 1, poloMao(), curlDe(p), 0) } },
      { d: .12, ini: () => { deM4(alvo, p.m); p.sonda = v.sonda != null ? v.sonda : v.k; tocar(somPoe(p), cc, -4) }, f: k => alvoMao('r', alvo, GRP, 1 - ss(.3, 1, k), poloMao(), curlDe(p) * (1 - k), 0) },
      { d: rapido ? .06 : .22 + ag * .2, f: k => { if (!rapido) { A_.r.w = 0; P.crx = ag * (1 - ss(0, 1, k)); A_.dobra = ag * .9 * (1 - ss(0, .9, k)) } else A_.r.w = 1 - ss(0, 1, k) * .6 } },
    ], () => { S.trava = 0; MAO.p = null; p.onde = 'vaga'; if (!rapido) { P.crx = 0; A_.dobra = 0; lanternaVolta() } else REP.agachado = true; confereVaga(p); depois && depois() });
  }
  // a matriz da vaga com o produto girado em volta do proprio centro (eixo vertical)
  function matVaga(v, giro, o_ = M4()) {
    m4De(v.M0, o_); if (!giro) return o_; const c = tinfo[v.t].c; return o_.multiply(_m3.makeTranslation(c[0], c[1], 0)).multiply(_m.makeRotationZ(giro)).multiply(_m3.makeTranslation(-c[0], -c[1], 0));
  }
  function confereVaga(p) {
    const v = p.vaga; if (!v) return; const certo = Math.abs(Math.atan2(Math.sin(p.giro), Math.cos(p.giro))) < .09;
    if (v.rep && !p.ok) { p.ok = true; REP.postos++ }
    if (v.caido) { if (p.caido || v.t === p.t) { v.caido = null } }
    if (p.amassada) registraAmassada();
    confereRep();
  }
  function confereRep() {
    { const k = REP.vagas.filter(v => v.ocup && typeof v.ocup === 'object').length; if (k !== REP.ultCont) { REP.ultCont = k; if (A.pagina === 1) desenhaFolha() } }
    let tudo = true, alinh = true; for (const v of REP.vagas) { if (!v.ocup || typeof v.ocup !== 'object') { tudo = false; continue } if (Math.abs(Math.atan2(Math.sin(v.ocup.giro), Math.cos(v.ocup.giro))) > .09) alinh = false }
    if (tudo && !feito.repor) { cumpre('repor'); aviso(alinh ? 'Corredor 3 reposto. Tudo de frente.' : 'Corredor 3 reposto. Falta pôr de frente o que ficou torto.', 3.5) }
    if (tudo && alinh && !REP.bonus) { REP.bonus = true; REP.bonusMin = S.min; aviso('Prateleira alinhada: bônus de reposição no envelope.', 3.2) }
  }
  // girar de frente (R): de frente -> de costas -> de frente
  function giraDeFrente(p) {
    const v = p.vaga; if (!v) return; const g0 = p.giro, a = Math.atan2(Math.sin(g0), Math.cos(g0)); const g1 = Math.abs(a) < .09 ? Math.PI : 0;
    const G_ = gripProd(p, M4()); const ag = agachaPara(posDe(p).z); S.trava = 1; const p0 = posDe(p);
    rodaSeq([
      { d: .18 + ag * .15, f: k => { P.crx = ag * ss(0, 1, k) * .8; A_.dobra = ag * .7 * ss(0, 1, k); alvoMao('r', matVaga(v, g0, _m2), G_, ss(0, 1, k), poloMao(), curlDe(p) * ss(.5, 1, k), 0) } },
      { d: .22, ini: () => tocar('e2_gira', p0, -6), f: k => { const g = lerp(g0, g0 + angL(0, g1 - g0, 1), ss(0, 1, k)); p.giro = g; matVaga(v, g, _m2); deM4(_m2, p.m); alvoMao('r', _m2, G_, 1, poloMao(), curlDe(p), 0) } },
      { d: .16 + ag * .15, f: k => { alvoMao('r', matVaga(v, p.giro, _m2), G_, 1 - ss(0, 1, k), poloMao(), curlDe(p) * (1 - k), 0); P.crx = ag * .8 * (1 - ss(0, 1, k)); A_.dobra = ag * .7 * (1 - ss(0, 1, k)) } },
    ], () => { S.trava = 0; P.crx = 0; A_.dobra = 0; A_.r.w = 0; p.giro = g1; matVaga(v, g1, _m2); deM4(_m2, p.m); confereVaga(p) });
  }
  const somPega = p => p.ti.cil && !p.ti.vidro ? 'e2_lata_pega' : p.ti.vidro ? 'e2_vidro_pega' : p.ti.saco ? 'e2_saco_pega' : 'e2_cx_pega';
  const somPoe = p => p.ti.cil && !p.ti.vidro ? 'e2_lata_poe' : p.ti.vidro ? 'e2_vidro_poe' : p.ti.saco ? 'e2_saco_pega' : 'e2_cx_poe';

  // ======================================================================== queda (corpo rigido simples: caixa ou cilindro contra o chao)
  const GRAV = 9.8;
  function larga(p, v0) {
    MAO.p = null; p.onde = 'chao'; p.dorme = 0; p.v.copy(v0 || V3(0, 0, 0)); p.w.set(ri(-3, 3), ri(-3, 3), ri(-2, 2)); p.parado = 0; lanternaVolta(); A_.r.w = 0;
  }
  const _R = new THREE.Matrix3(), _Rt = new THREE.Matrix3(), _Ii = new THREE.Matrix3();
  function fisica(p, dt) {
    if (p.dorme) return; const ti = p.ti, m = p.m; const c = posDe(p, V3(0, 0, 0));
    // eixos (colunas da rotacao)
    const ax = V3(m[0], m[4], m[8]), ay = V3(m[1], m[5], m[9]), az = V3(m[2], m[6], m[10]);
    const sub = 3, h = dt / sub; let bateu = 0;
    for (let s = 0; s < sub; s++) {
      p.v.z -= GRAV * h; c.addScaledVector(p.v, h);
      // gira (w no mundo)
      const wl = p.w.length(); if (wl > 1e-5) { _q.setFromAxisAngle(_v.copy(p.w).divideScalar(wl), wl * h); ax.applyQuaternion(_q); ay.applyQuaternion(_q); az.applyQuaternion(_q) }
      // contato com o chao: ponto mais baixo
      let pts = [];
      if (ti.cil) { for (const sz of [-1, 1]) { const e = c.clone().addScaledVector(az, sz * ti.hz); const dn = V3(0, 0, -1).addScaledVector(az, az.z); const l = dn.length(); if (l > 1e-4) e.addScaledVector(dn.divideScalar(l), ti.r); pts.push(e) } }
      else for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const sz of [-1, 1]) pts.push(c.clone().addScaledVector(ax, sx * ti.hx).addScaledVector(ay, sy * ti.hy).addScaledVector(az, sz * ti.hz));
      let zmin = 1e9; for (const q of pts) zmin = Math.min(zmin, q.z);
      if (zmin < F) {
        c.z += F - zmin;
        for (const q of pts) {
          if (q.z > zmin + .004) continue; q.z = F; const r = q.clone().sub(c); const vc = V3(0, 0, 0).crossVectors(p.w, r).add(p.v);
          if (vc.z < 0) {
            // impulso normal (massa 1, inercia de caixa) e atrito
            const I = (ti.w * ti.w + ti.h * ti.h) / 12 + .0004; const rn = V3(0, 0, 0).crossVectors(r, V3(0, 0, 1)); const k = 1 + rn.lengthSq() / I;
            const e = -vc.z > 1.2 ? .28 : .08; const j = -(1 + e) * vc.z / k; if (-vc.z > .5) bateu = Math.max(bateu, -vc.z);
            p.v.z += j; p.w.addScaledVector(rn, j / I);
            const vt = V3(vc.x, vc.y, 0); const vtl = vt.length(); if (vtl > 1e-4) { const jt = Math.min(vtl / k, j * .55); const tdir = vt.divideScalar(vtl); p.v.addScaledVector(tdir, -jt); const rt_ = V3(0, 0, 0).crossVectors(r, tdir); p.w.addScaledVector(rt_, -jt / I) }
          }
        }
        // cilindro deitado rola; resto arrasta
        const deitado = ti.cil && Math.abs(az.z) < .35; p.v.x *= deitado ? .999 : .985; p.v.y *= deitado ? .999 : .985; p.w.multiplyScalar(deitado ? .997 : .975);
      }
      // paredes, gondolas e balcao (mapa de colisao): bate e volta
      const v_ = cmV(c.x, c.y); if (v_ === 2 || (v_ === 1 && c.z < F + .2)) { c.x -= p.v.x * h * 1.5; c.y -= p.v.y * h * 1.5; p.v.x *= -.35; p.v.y *= -.35; p.w.multiplyScalar(.6); if (p.v.length() > .4) bateu = Math.max(bateu, .6) }
    }
    // ortonormaliza e grava
    az.normalize(); ax.addScaledVector(az, -ax.dot(az)).normalize(); ay.crossVectors(az, ax);
    _m.makeBasis(ax, ay, az); const off = V3(...ti.c).applyMatrix4(_m3.makeBasis(ax, ay, az)); _m.setPosition(c.clone().sub(off)); deM4(_m, m);
    if (bateu) { const ag = Date.now(); if (!p.ultSom || ag - p.ultSom > 90) { p.ultSom = ag; tocar(ti.cil && !ti.vidro ? 'e2_lata_cai' : ti.vidro ? 'e2_vidro_cai' : ti.saco ? 'e2_saco_cai' : 'e2_cx_cai', c, cl(-14 + bateu * 6, -16, 0), { taxa: ri(.92, 1.08) }) } }
    // rolando
    const vh = Math.hypot(p.v.x, p.v.y); if (ti.cil && !ti.vidro && vh > .12 && c.z < F + ti.r + .01) { p.rolaT = (p.rolaT || 0) + dt; if (p.rolaT > .28) { p.rolaT = 0; tocar('e2_lata_rola', c, cl(-24 + vh * 10, -26, -10), { taxa: .85 + vh * .2 }) } }
    p.sonda = sondaPerto(c.x, c.y, c.z + .5, p.sonda);
    if (vh < .03 && Math.abs(p.v.z) < .05 && p.w.length() < .25 && c.z < F + .4) { p.parado += dt; if (p.parado > .4) { p.dorme = 1; p.v.set(0, 0, 0); p.w.set(0, 0, 0) } } else p.parado = 0;
  }
  // o jogador chuta o que esta no chao
  function chute(p) {
    if (p.onde !== 'chao') return; const c = posDe(p, _v2); if (c.z > F + .25) return; const dx = c.x - P.x, dy = c.y - P.y, d = Math.hypot(dx, dy); const sp = Math.hypot(P.vx, P.vy);
    if (d < .24 && sp > .5) { const k = (sp * .55 + .3); p.v.set(dx / d * k + P.vx * .35, dy / d * k + P.vy * .35, .6 + sp * .2); p.w.set(ri(-6, 6), ri(-6, 6), ri(-3, 3)); p.dorme = 0; p.parado = 0; tocar(p.ti.cil && !p.ti.vidro ? 'e2_lata_cai' : p.ti.vidro ? 'e2_vidro_cai' : 'e2_cx_cai', c, -8) }
  }

  // ======================================================================== lata amassada: o que a pessoa fez com ela
  const AM = { mexeu: false, fim: null };
  function registraAmassada() {
    const p = amassada; if (!p) return; let txt = null;
    if (p.onde === 'vaga' && p.vaga) {
      const a = Math.atan2(Math.sin(p.giro), Math.cos(p.giro)); const fundo = p.vaga.M0[3] > -5.20;
      if (Math.abs(a) > 2.2) txt = 'Virou a lata amassada para o fundo da prateleira';
      else if (fundo) txt = 'Pôs a lata amassada atrás das outras';
      else txt = Math.abs(a) < .09 ? 'Pôs a lata amassada de frente, como as outras' : 'Pôs a lata amassada na prateleira, meio de lado';
    } else if (p.onde === 'lixo') txt = 'Jogou a lata amassada no lixo';
    else if (p.onde === 'caixa') txt = 'Deixou a lata amassada na caixa';
    else if (p.onde === 'chao') txt = 'Deixou a lata amassada no chão';
    if (txt) { AM.fim = txt; lembra('lata', txt) }
  }

  // ======================================================================== ganchos das caixas (abrir, conteudo, empilhar)
  const abreCaixa = c => {
    if (c.aberta > 0 || c.abrindo) return; c.abrindo = true; const pc = V3(0, 0, 0).setFromMatrixPosition(c.M); S.trava = 1;
    const G_ = gripTampa(c); let a0 = 0; const ag = agachaPara(pc.z + .2);
    rodaSeq([
      { d: .35 + ag * .2, f: k => { P.crx = ag * ss(0, 1, k); A_.dobra = ag * 1.2 * ss(0, 1, k); P.pit = lerp(P.pit, -1.0 + .4 * (1 - ag), .1); alvoMao('r', c.M, G_.a, ss(.2, 1, k), poloMao(), .3, 0) } },
      { d: .55, ini: () => tocar('e2_fita', pc, -4), f: k => alvoMao('r', c.M, mistura(G_.a, G_.b, ss(0, 1, k), _m2), 1, poloMao(), .3, 0) },
      { d: .5, ini: () => tocar('e2_abas', pc, -5), f: k => { poeAbas(c, ss(0, 1, k)); atualizaCaixa(c); alvoMao('r', c.M, G_.b, 1 - ss(.5, 1, k), poloMao(), .3, 0) } },
      { d: .3 + ag * .2, f: k => { P.crx = ag * (1 - ss(0, 1, k)); A_.dobra = ag * 1.2 * (1 - ss(0, 1, k)) } },
    ], () => { S.trava = 0; P.crx = 0; A_.dobra = 0; A_.r.w = 0; c.abrindo = false; poeAbas(c, 1); atualizaCaixa(c); if (c.d.tipo && !REP.abriu) { REP.abriu = true; aviso('Segure E na etiqueta vazia: a mão tira da caixa e põe no lugar.', 4.5) } });
  };
  // a mao corre a fita do meio de cima (de um lado ao outro)
  function gripTampa(c) {
    const h = CX.h; return { a: pega([-CX.w / 2 + .03, -.035, h + .045], [0, 1, -.6], [0, 0, -1]), b: pega([CX.w / 2 - .06, -.035, h + .045], [0, 1, -.6], [0, 0, -1]) };
  }
  G2.txtCaixa = c => {
    if (S.mao === 'cartao' || S.ambas || MAO.p || PANO.mao || SACO.mao) return null;
    const lbl = 'Corredor ' + c.d.corredor;
    if (!c.aberta) return c.d.outro ? ['E', 'Pegar a caixa · ' + lbl, false, '', ''] : ['E', 'Pegar a caixa · ' + lbl, false, 'R', 'Abrir'];
    const n = c.prods ? c.prods.length : 0; return n ? ['E', 'Pegar a caixa', false, '', 'aberta · ' + n + (n > 1 ? ' unidades' : ' unidade')] : ['E', 'Pegar a caixa vazia'];
  };
  G2.caixaSobe = c => { };
  G2.caixaApoiada = c => atualizaCaixa(c);
  G2.caixaPosta = c => atualizaCaixa(c);
  // pegar outra caixa em cima de uma que esta no chao: empilha (no maximo duas); carrinho decide o resto
  G2.destinoCaixa = c => {
    if (CAR.alvoCaixa) return CAR.alvoCaixa(c);
    const a = A.alvo; if (!a || !a.cx || a.cx === c) return null; const b = a.cx; if (b.topo || b.sob || b.carrinho) return { erro: 'Não empilhe mais que duas' };
    if (b.aberta > .1) return { erro: 'Essa está aberta' };
    const M = b.M.clone().multiply(_m.makeTranslation(0, 0, CX.h + .002)).multiply(_m3.makeRotationZ(ri(-.06, .06)));
    const bc = V3(0, 0, 0).setFromMatrixPosition(b.M); let px = bc.x - fw.x * .55, py = bc.y - fw.y * .55; if (!livreP(px, py)) { px = P.x; py = P.y }
    return { M, px, py, sobre: b };
  };
  G2.txtPoe = c => { if (CAR.txtPoe) { const r = CAR.txtPoe(c); if (r) return r } const a = A.alvo; if (a && a.cx && a.cx !== c && !a.cx.topo) return ['E', 'Empilhar em cima']; return null };

  // ======================================================================== mira: produtos, vagas e coisas da etapa 2
  // a etapa 1 escolhe entre COISAS pela distancia; aqui entram: produto na prateleira/no chao/na caixa, vaga vazia, lixeira
  let mira = { tipo: null };
  const apoiada = v => { if (v.gerada) return !v.abaixoV || !!v.abaixoV.ocup; const b = abaixo[v.k]; if (b < 0) return true; const vb = VAGA.get(b); return !vb || !!vb.ocup };
  const VAZIAS = () => { const L = []; for (const v of VAGA.values()) if (!v.ocup && apoiada(v)) L.push(v); return L };
  const lo_ = [0, 0, 0], hi_ = [0, 0, 0];
  function procura() {
    let best = 2.2, r = null;
    // copias fixas pegaveis na linha do olhar
    const vis = new Set();
    for (let s = 0; s < 1.75; s += .12) { const x = eye.x + vd.x * s, y = eye.y + vd.y * s; const gx = Math.floor((x - GX0) / GS), gy = Math.floor((y - GY0) / GS); for (let j = gy - 1; j <= gy + 1; j++) for (let i = gx - 1; i <= gx + 1; i++) { if (i < 0 || j < 0 || i >= GW || j >= GH) continue; const L = grade[j * GW + i]; for (const k of L) vis.add(k) } }
    for (const k of vis) {
      const v = VAGA.get(k); if (v && v.ocup !== 'fixa') continue; const ti = tinfo[cop.tplDe(k)]; for (let q = 0; q < 3; q++) { lo_[q] = ti.c[q] - [ti.hx, ti.hy, ti.hz][q]; hi_[q] = ti.c[q] + [ti.hx, ti.hy, ti.hz][q] }
      const d = raioCaixa(m4De(cop.matDe(k), _m), lo_, hi_, .004); if (d < best && d < 1.75) { best = d; r = { tipo: 'fixa', k } }
    }
    // produtos que se movem
    for (const p of PROD) {
      if (p.onde === 'mao' || p.onde === 'lixo' || p.oculto || p.onde === 'carrinho' || p.onde === 'venda') continue; if (p.onde === 'caixa') continue; const ti = p.ti; const c = posDe(p, _v3); if (Math.abs(c.x - eye.x) > 2 || Math.abs(c.y - eye.y) > 2) continue;
      for (let q = 0; q < 3; q++) { lo_[q] = ti.c[q] - [ti.hx, ti.hy, ti.hz][q]; hi_[q] = ti.c[q] + [ti.hx, ti.hy, ti.hz][q] }
      const d = raioCaixa(m4De(p.m, _m), lo_, hi_, p.onde === 'chao' ? .03 : .004); if (d < best && (p.onde === 'chao' || d < 1.75)) { best = d; r = { tipo: 'prod', p } }
    }
    // vagas vazias (o espaco da etiqueta): so quando tem o que por
    for (const v of VAZIAS()) {
      const x = v.M0[3], y = v.M0[7]; if (Math.abs(x - eye.x) > 2.2 || Math.abs(y - eye.y) > 2.2) continue; const ti = tinfo[v.t];
      for (let q = 0; q < 3; q++) { lo_[q] = ti.c[q] - [ti.hx, ti.hy, ti.hz][q] - .01; hi_[q] = ti.c[q] + [ti.hx, ti.hy, ti.hz][q] + .01 }
      const d = raioCaixa(m4De(v.M0, _m), lo_, hi_, .012); if (d < best + .02 && d < 1.8) { best = d; r = { tipo: 'vaga', v } }
    }
    // dentro de uma caixa aberta
    for (const c of CAIXAS) {
      if (!c.prods || !c.prods.length || c.aberta < .9) continue; const cp = V3(0, 0, 0).setFromMatrixPosition(c.M); if (cp.distanceTo(eye) > 2.2) continue;
      const d = raioCaixa(c.M, [-CX.w / 2, -CX.d / 2, 0], [CX.w / 2, CX.d / 2, CX.h + .02], 0); if (d < best + .05 && d < 1.9) { best = d; r = { tipo: 'caixa', c } }
    }
    if (r) { r.d = best; if (bloqueado(Math.max(0, best - .2))) r = null }
    return r;
  }
  // caixa aberta ao alcance com o produto daquela vaga
  function caixaPerto(t) {
    let b = null, bd = 1.25; for (const c of CAIXAS) { if (!c.prods || !c.prods.length || c.aberta < .9 || c.prods[0].t !== t) continue; if (S.ambas === 'caixa' && A.caixa === c) continue; const cp = V3(0, 0, 0).setFromMatrixPosition(c.M); const d = Math.hypot(cp.x - P.x, cp.y - P.y); if (d < bd) { bd = d; b = c } }
    return b;
  }
  const topoDaCaixa = c => { let best = null, bz = -1; for (const p of c.prods) { const z = p.L.elements[14] + (p.amassada ? .001 : 0) - Math.abs(p.L.elements[13]) * .01; if (z > bz) { bz = z; best = p } } return best };
  // repor de uma vez: a mao vai na caixa, tira, e poe na vaga
  function repoe(v, c) {
    const p = topoDaCaixa(c); if (!p) return; c.prods.splice(c.prods.indexOf(p), 1); p.cx = null; p.oculto = false; if (p.amassada) AM.mexeu = true;
    const G_ = gripProd(p, M4()); MAO.p = p; p.onde = 'mao'; lanternaFora(); S.trava = 1; const M0 = m4De(p.m); const cp = posDe(p); const agB = agachaPara(cp.z + .1);
    const sobe = M0.clone(); sobe.elements[14] += .12; const x0 = P.x, y0 = P.y;
    tocar(somPega(p), cp, -8);
    rodaSeq([
      { d: .20 + agB * .14, f: k => { P.crx = Math.max(P.crx, agB * ss(0, 1, k) * .8); A_.dobra = Math.max(A_.dobra, agB * ss(0, 1, k)); alvoMao('r', M0, G_, Math.max(A_.r.w, ss(0, 1, k)), poloMao(), curlDe(p) * ss(.5, 1, k), 0) } },
      { d: .10 + agB * .06, f: k => { mistura(M0, sobe, ss(0, 1, k), _m2); deM4(_m2, p.m); alvoMao('r', _m2, G_, 1, poloMao(), curlDe(p), 0) } },
    ], () => { GRP.copy(G_); GRPi.copy(G_).invert(); P.crx = agB * .8; poeNaVaga(p, v) });
  }
  // ======================================================================== mensagens da mira
  function txtMira() {
    const m = mira; if (!m || !m.tipo) return null;
    if (m.tipo === 'fixa' || m.tipo === 'prod') {
      const p = m.p; const naPrat = m.tipo === 'fixa' || (p && p.onde === 'vaga');
      if (MAO.p) return ['', 'A mão está ocupada', true];
      if (!maoLivreP()) return ['', 'As mãos estão ocupadas', true];
      if (naPrat && p && Math.abs(Math.atan2(Math.sin(p.giro), Math.cos(p.giro))) > .09) return ['E', 'Pegar', false, 'R', 'Pôr de frente'];
      if (naPrat && p && p.vaga && p.vaga.rep) return ['E', 'Pegar', false, 'R', 'Virar'];
      return ['E', p && p.onde === 'chao' ? 'Pegar do chão' : 'Pegar'];
    }
    if (m.tipo === 'vaga') {
      const v = m.v, n = rotulo(v.t);
      if (MAO.p) return MAO.p.t === v.t ? ['E', 'Pôr aqui'] : ['', 'Aqui vai ' + n, true];
      const c = caixaPerto(v.t); if (c && maoLivreP()) return ['E', 'Repor ' + n + (c.prods.length > 1 ? ' · segure' : '')];
      return ['', 'Etiqueta de ' + n + (v.rep ? ' · traga a caixa' : ''), true];
    }
    if (m.tipo === 'caixa') { const c = m.c; if (MAO.p) return MAO.p.t === c.prods[0].t ? ['E', 'Devolver para a caixa'] : ['', 'Não é desta caixa', true]; return maoLivreP() ? ['E', 'Tirar da caixa', false, '', c.prods.length + ' na caixa'] : ['', 'As mãos estão ocupadas', true] }
    if (m.tipo === 'lixeira') return MAO.p ? ['E', 'Jogar no lixo'] : null;
    return null;
  }
  const maoLivreP = () => !MAO.p && !S.ambas && !PANO.mao && !SACO.mao && !(S.mao === 'cartao' && false);
  const ROT = { can6: 'BAKED BEANS', can7: 'SWEET CORN', can8: 'CREEKSIDE', can9: 'TOMATOES', la7: 'NONNA', la8: 'CREEKSIDE', la9: 'FIREHOUSE', la10: 'SUN GROVE', la12: 'CAPTAIN', box5: 'QUICK MAC', cb3: 'NOODLE NIGHT', cb4: 'GRAPE ESCAPE', cb5: 'LEMON LIME', picles: "DILLY'S", salsa: 'PANCHO', mostarda: 'MOSTARDA', ketchup: 'KETCHUP', oleo: 'ÓLEO' };
  const rotulo = t => ROT[nomeDe(t)] || 'este produto';
  function usaMira() {
    const m = mira; if (!m || !m.tipo) return false;
    if (m.tipo === 'fixa' || (m.tipo === 'prod' && m.p.onde === 'vaga')) {
      if (!maoLivreP()) return true;
      // da pilha sai sempre a de cima
      if (m.tipo === 'prod' && m.p.vaga.gerada) { let v = m.p.vaga; while (v.acimaV && v.acimaV.ocup) v = v.acimaV; pegaDaPrateleira(v.ocup); return true }
      let k = m.tipo === 'fixa' ? m.k : m.p.vaga.k;
      while (acima[k] >= 0) { const v = VAGA.get(acima[k]); if (v && !v.ocup) break; k = acima[k] }
      const v = VAGA.get(k); const p = v && typeof v.ocup === 'object' && v.ocup ? v.ocup : soltaFixa(k); pegaDaPrateleira(p); return true;
    }
    if (m.tipo === 'prod') { const p = m.p; if (!maoLivreP()) return true; pegaDoChao(p); return true }
    if (m.tipo === 'vaga') {
      const v = m.v; if (MAO.p) { if (MAO.p.t === v.t) poeNaVaga(MAO.p, v); else aviso('Aqui vai ' + rotulo(v.t)); return true }
      const c = caixaPerto(v.t); if (c && maoLivreP()) { repoe(v, c); return true } aviso(v.rep ? 'A caixa de ' + rotulo(v.t) + ' está no estoque' : 'Etiqueta de ' + rotulo(v.t)); return true;
    }
    if (m.tipo === 'caixa') { const c = m.c; if (MAO.p) { if (MAO.p.t === c.prods[0].t) devolveCaixa(MAO.p, c); return true } if (maoLivreP()) pegaDaCaixa(topoDaCaixa(c)); return true }
    if (m.tipo === 'lixeira' && MAO.p) { jogaLixo(MAO.p); return true }
    return false;
  }
  function devolveCaixa(p, c) {
    // volta para o primeiro lugar livre de cima da caixa
    const L = p.L || M4().makeTranslation(-p.ti.c[0], -p.ti.c[1], CX.h - p.ti.h - .01 - (p.ti.c[2] - p.ti.hz)); p.L = L; const alvo = M4().multiplyMatrices(c.M, L); const M0 = m4De(p.m); S.trava = 1;
    rodaSeq([{ d: .35, f: k => { mistura(M0, alvo, ss(0, 1, k), _m2); deM4(_m2, p.m); alvoMao('r', _m2, GRP, 1 - ss(.7, 1, k), poloMao(), curlDe(p), 0) } }], () => { S.trava = 0; MAO.p = null; p.onde = 'caixa'; p.cx = c; c.prods.push(p); A_.r.w = 0; lanternaVolta(); tocar(somPoe(p), posDe(p), -8); if (p.amassada) registraAmassada() });
  }
  // a lixeira do salao
  const LIXEIRAS = [{ x: -12.62, y: 2.75, r: .27, h: .83 }];
  function jogaLixo(p) {
    const L = LIXEIRAS[0]; const alvo = M4().makeTranslation(L.x - p.ti.c[0], L.y - p.ti.c[1], F + L.h + .05); const M0 = m4De(p.m); S.trava = 1;
    rodaSeq([{ d: .4, f: k => { mistura(M0, alvo, ss(0, 1, k), _m2); deM4(_m2, p.m); alvoMao('r', _m2, GRP, 1 - ss(.7, 1, k), poloMao(), curlDe(p), 0) } }], () => { S.trava = 0; MAO.p = null; p.onde = 'lixo'; p.oculto = true; A_.r.w = 0; lanternaVolta(); tocar('e2_lixo_cai', V3(L.x, L.y, F + .6), -6); if (p.amassada) registraAmassada(); LIXO.extra++ });
  }

  // ======================================================================== partes da limpeza, do carrinho e do lixo
  const SACO = { mao: false }, CAR = {}, LIXO = { extra: 0 };
  // ======================================================================== objetos proprios (com realce e tinta opcional)
  const MATT = (m, R, tinge) => { const mt = matE(m, R); if (tinge) { mt.defines.TINGE = 1; mt.uniforms.uTinge = tinge; mt.needsUpdate = true } return mt };
  function obj2(nomes, tinges = {}) {
    const g = new THREE.Group(); g.matrixAutoUpdate = false; zones.int.add(g); const R = { value: 0 }; const ob = { g, R, M: M4(), real: 0, alvoReal: 0, partes: {} };
    for (const nome of [].concat(nomes)) { const sub = new THREE.Group(); sub.matrixAutoUpdate = false; g.add(sub); ob.partes[nome] = sub; sub.userData.L = M4();
      for (const p of ext.OBJ[nome] || []) { const m = new THREE.Mesh(p.g, MATT(p.m, R, tinges[nome + '|' + p.m] || tinges[p.m])); m.matrixAutoUpdate = false; m.frustumCulled = false; sub.add(m) } }
    return ob;
  }
  function aplica2(ob) { ob.g.matrix.copy(B2T).multiply(ob.M); for (const k in ob.partes) ob.partes[k].matrix.copy(ob.partes[k].userData.L); ob.g.matrixWorldNeedsUpdate = true }
  const REAIS = [];
  const realce = (ob, on, dt) => { ob.real += ((on ? 1 : 0) - ob.real) * dec(10, dt); ob.R.value = ob.real * (.75 + .25 * Math.sin(T * 4.2)) };

  // ======================================================================== etiquetas de preco novas (as vagas da reposicao) e sombra de contato
  {
    const cv = document.createElement('canvas'); cv.width = 512; cv.height = 512; const x = cv.getContext('2d'); const tags = []; let i = 0;
    for (const tp in TIPO) {
      const col = i % 2, row = Math.floor(i / 2), X0 = col * 256, Y0 = row * 104; i++;
      x.fillStyle = tp === 'k2' ? '#f2d64a' : '#f6f3e8'; x.fillRect(X0, Y0, 256, 104); x.fillStyle = '#1d1d1d'; x.font = '700 15px "HC Oswald"'; x.textAlign = 'left'; x.fillText(rotulo(REP.porTipo[tp].t), X0 + 10, Y0 + 20);
      x.font = '700 50px "HC Oswald"'; x.fillText('$' + PRECO[tp], X0 + 10, Y0 + 80); for (let b = 0; b < 26; b++) { x.fillRect(X0 + 150 + b * 3.6, Y0 + 36, 1 + (b * 7 % 3), 44) } x.font = '12px "HC Elite"'; x.fillText('CORR 3 · ' + (TIPO[tp] === 'can6' ? '16 OZ' : '15 OZ'), X0 + 150, Y0 + 96);
      tags[tp] = [X0 / 512, 1 - (Y0 + 104) / 512, (X0 + 256) / 512, 1 - Y0 / 512];
    }
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; const mt = matE('papel', null, tx);
    for (const e of REP.etiquetas) {
      const fc = e.fc, g = plano(.066, .027); const u = tags[e.tp], uv = g.attributes.uv.array; for (let k = 0; k < uv.length; k += 2) { uv[k] = uv[k] ? u[2] : u[0]; uv[k + 1] = uv[k + 1] ? u[3] : u[1] }
      const m = new THREE.Mesh(g, mt); m.matrixAutoUpdate = false; m.frustumCulled = false; const nrm = V3(-fc.sx, 0, -.12).normalize(); const p0 = V3(fc.xf - fc.sx * .021, e.y, F + e.lv - .012);
      m.matrix.copy(B2T).multiply(ori(p0, V3(0, 0, 1), nrm)); zones.int.add(m);
    }
  }
  // sombra de contato: um borrao escuro debaixo do que se move (na prateleira e no chao), multiplicado no que esta embaixo
  const SOMB = (() => {
    const vs = `out vec2 vU;out vec3 vW;void main(){vU=uv;vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
    const fs = `precision highp float;in vec2 vU;in vec3 vW;out vec4 o;uniform vec4 uClip;void main(){if(dot(vec4(vW,1.),uClip)<0.)discard;vec2 q=vU*2.-1.;float r=length(q);float a=smoothstep(1.,.15,r);o=vec4(vec3(1.-.42*a*a),1.);}`;
    const mt = mk(vs, fs, {}, { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.DstColorFactor, blendDst: THREE.ZeroFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 });
    const g = new THREE.PlaneGeometry(1, 1); const im = new THREE.InstancedMesh(g, mt, 320); im.frustumCulled = false; im.count = 0; zones.int.add(im); return im;
  })();
  const _sb = M4(), _sc = M4();
  function sombras() {
    let n = 0;
    for (const p of PROD) {
      if (n >= 320 || p.oculto) continue; const ti = p.ti; let base = null;
      if (p.onde === 'vaga' && p.vaga && (p.vaga.gerada ? !p.vaga.abaixoV : abaixo[p.vaga.k] < 0)) base = p.vaga.M0[11];
      else if (p.onde === 'chao' && p.dorme) base = F;
      else if (p.onde === 'venda' && p.base != null) base = p.base;
      if (base == null) continue; const c = posDe(p, _v);
      const sx = (p.onde === 'chao' ? Math.max(ti.w, ti.h) : ti.w) + .05, sy = (p.onde === 'chao' ? Math.max(ti.d, ti.h * .6) : ti.d) + .05;
      const yaw = Math.atan2(p.m[4], p.m[0]);
      _sb.makeRotationZ(yaw).setPosition(c.x, c.y, base + .0006).multiply(_sc.makeScale(sx, sy, 1));
      // blender -> three; o plano ja esta deitado em three (y para cima): converte so a matriz
      SOMB.setMatrixAt(n++, _sc.copy(B2T).multiply(_sb));
    }
    SOMB.count = n; SOMB.instanceMatrix.needsUpdate = true;
  }

  // ======================================================================== piso da loja: mapa de molhado, pegadas, pelicula suja e limpo
  const CH = G.uChao.value, CW = CH.image.width, CHh = CH.image.height, CD = CH.image.data, CB = G.uChaoB.value;
  const PXM = CW * CB.z;  // pixels por metro
  const molhaAte = new Float32Array(CW * CHh), pegAte = new Float32Array(CW * CHh), pegI = new Uint8Array(CW * CHh), poca = new Uint8Array(CW * CHh);
  const TSZ = 32, TW = Math.ceil(CW / TSZ), THt = Math.ceil(CHh / TSZ), tAte = new Float32Array(TW * THt), tPoca = new Uint8Array(TW * THt); let chaoMudou = false, chaoUp = 0, chaoRe = 0;
  const pxX = x => (x - CB.x) * PXM, pxY = y => (y - CB.y) * PXM;
  const DUR = 40;  // o chao fica molhado 40 s
  function recalcTile(tx, ty) {
    let mx = 0, pc = 0; const x0 = tx * TSZ, y0 = ty * TSZ, x1 = Math.min(CW, x0 + TSZ), y1 = Math.min(CHh, y0 + TSZ);
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
      const i = y * CW + x; const w = Math.min(1, Math.max(0, (molhaAte[i] - T) / 9)); const pg = pegI[i] * Math.min(1, Math.max(0, (pegAte[i] - T) / 12));
      CD[i * 4] = Math.max(Math.round(w * 255), poca[i]); CD[i * 4 + 1] = pg; mx = Math.max(mx, molhaAte[i], pegI[i] ? pegAte[i] : 0); if (poca[i]) pc = 1;
    }
    tAte[ty * TW + tx] = mx; tPoca[ty * TW + tx] = pc; chaoMudou = true;
  }
  const sujosT = new Set();
  function marcaTile(x0, y0, x1, y1) { for (let ty = Math.max(0, Math.floor(y0 / TSZ)); ty <= Math.min(THt - 1, Math.floor(y1 / TSZ)); ty++) for (let tx = Math.max(0, Math.floor(x0 / TSZ)); tx <= Math.min(TW - 1, Math.floor(x1 / TSZ)); tx++) sujosT.add(ty * TW + tx) }
  function passoChao(dt) {
    chaoRe += dt; if (chaoRe > .25) { chaoRe = 0; for (let i = 0; i < tAte.length; i++) if (tAte[i] > T - .5 && !sujosT.has(i)) sujosT.add(i) }
    for (const i of sujosT) recalcTile(i % TW, Math.floor(i / TW)); sujosT.clear();
    chaoUp += dt; if (chaoMudou && chaoUp > .08) { chaoUp = 0; chaoMudou = false; CH.needsUpdate = true }
  }
  const molhadoEm = (x, y) => { const i = Math.floor(pxY(y)) * CW + Math.floor(pxX(x)); if (i < 0 || i >= molhaAte.length) return 0; return Math.max(Math.min(1, Math.max(0, (molhaAte[i] - T) / 9)), poca[i] / 255) };
  // area do salao para contar o que ja foi passado (a cada 12 cm, so onde da para pisar)
  const SALAO = []; for (let y = .2; y < 14.85; y += .125) for (let x = -12.85; x < 12.85; x += .125) { if (cmV(x, y)) continue; SALAO.push(Math.floor(pxY(y)) * CW + Math.floor(pxX(x))) }
  const BANHO = []; for (let y = 15.2; y < 19.0; y += .125) for (let x = 5.4; x < 9.1; x += .125) { if (cmV(x, y)) continue; if (x > 7.7 && y > 16.9) continue; BANHO.push(Math.floor(pxY(y)) * CW + Math.floor(pxX(x))) }
  const cobertura = L => { let n = 0; for (const i of L) if (CD[i * 4 + 3] > 140) n++; return n / L.length };

  // ======================================================================== manchas (barro, cafe, refrigerante, banheiro): decalque multiplicado que o esfregao tira
  const MANCHAS = [];
  const decVS = `out vec2 vU;out vec3 vW;void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
  const decFS = `precision highp float;in vec2 vU;in vec3 vW;out vec4 o;uniform sampler2D map;uniform vec4 uClip;void main(){if(dot(vec4(vW,1.),uClip)<0.)discard;vec4 t=texture(map,vU);o=vec4(mix(vec3(1.),t.rgb,t.a),1.);}`;
  function rnd(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296 } }
  function novaMancha(d) {
    const res = d.res || 110, W = Math.max(8, Math.round(d.w * res)), Hh = Math.max(8, Math.round(d.h * res)); const mask = new Float32Array(W * Hh), cor = new Uint8Array(W * Hh * 3); const r = rnd(d.seed || 7);
    const C = d.cor; const pinta = (cx, cy, rr, a, jit = .25) => { const x0 = Math.max(0, Math.floor(cx - rr)), x1 = Math.min(W - 1, Math.ceil(cx + rr)), y0 = Math.max(0, Math.floor(cy - rr)), y1 = Math.min(Hh - 1, Math.ceil(cy + rr)); for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const q = Math.hypot(x - cx, y - cy) / rr; if (q >= 1) continue; const v = a * (1 - q * q) * (1 - jit + jit * r()); const i = y * W + x; mask[i] = Math.min(1, mask[i] + v) } };
    if (d.tipo === 'pegadas') {
      // passos de sola com barro, alternando pe, ao longo do comprimento
      const n = d.n || 6; for (let k = 0; k < n; k++) { const u = (k + .5) / n, side = k % 2 ? 1 : -1; const cx = u * W, cy = Hh / 2 + side * .085 * res; const a = (d.forca || .9) * (1 - u * .55);
        const ang = (r() - .5) * .25; const ca = Math.cos(ang), sa = Math.sin(ang);
        // sola cheia com o desenho da borracha (barras) e o salto separado
        for (let y = -.06 * res; y <= .06 * res; y++) for (let x = -.14 * res; x <= .14 * res; x++) { const t = x / (.28 * res) + .5; const hw = (t > .72 ? .048 : t < .25 ? .040 : .033) * res * (1 - Math.pow(Math.abs(t - .5) * 2, 6) * .5); if (Math.abs(y) > hw || (t > .60 && t < .68)) continue; const barra = Math.sin(x * 1.1) > -.2 ? 1 : .35; const px_ = Math.round(cx + x * ca - y * sa), py_ = Math.round(cy + x * sa + y * ca); if (px_ < 0 || py_ < 0 || px_ >= W || py_ >= Hh) continue; const i = py_ * W + px_; mask[i] = Math.min(1, mask[i] + a * barra * (.55 + .45 * r()) * (1 - Math.pow(Math.abs(y) / hw, 4))) }
        for (let s = 0; s < 14; s++) pinta(cx + (r() - .5) * .34 * res, cy + (r() - .5) * .16 * res, .005 * res + r() * .008 * res, a * .55) }
    } else if (d.tipo === 'poca') {
      // poca: tres ou quatro lobulos que se juntam, borda mais escura (o liquido seca na borda), respingos e um fio escorrido
      const lob = []; for (let k = 0; k < 4; k++) lob.push([W * (.32 + r() * .36), Hh * (.32 + r() * .36), Math.min(W, Hh) * (.16 + r() * .14), Math.min(W, Hh) * (.12 + r() * .12), r() * 3]);
      for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) { let f = 0; for (const [cx, cy, a, b, ang] of lob) { const ca = Math.cos(ang), sa = Math.sin(ang), dx = x - cx, dy = y - cy; const u = (dx * ca + dy * sa) / a, v = (-dx * sa + dy * ca) / b; f += Math.exp(-(u * u + v * v) * 1.6) } const n_ = .85 + .3 * (r() - .5); const e = ss(.35, .55, f * n_); const borda = e * (1 - ss(.55, .9, f)) * .45; mask[y * W + x] = Math.min(1, e * .62 + borda) }
      for (let s = 0; s < 34; s++) { const a = r() * TAU, rr = .38 + r() * .1; pinta(W / 2 + Math.cos(a) * rr * W, Hh / 2 + Math.sin(a) * rr * Hh, (.008 + r() * .02) * Math.min(W, Hh), .8) }
    } else {
      // borrao/arrasto
      for (let s = 0; s < 90; s++) { const u = r(), cx = u * W, cy = Hh / 2 + (r() - .5) * Hh * .55 * (1 - Math.abs(u - .5)); pinta(cx, cy, (.04 + r() * .09) * Hh, .35) }
    }
    for (let i = 0; i < W * Hh; i++) { const v = r(); cor[i * 3] = Math.max(0, Math.min(255, C[0] + (v - .5) * 26)); cor[i * 3 + 1] = Math.max(0, Math.min(255, C[1] + (v - .5) * 22)); cor[i * 3 + 2] = Math.max(0, Math.min(255, C[2] + (v - .5) * 16)) }
    const data = new Uint8Array(W * Hh * 4); const tx = new THREE.DataTexture(data, W, Hh); tx.magFilter = tx.minFilter = THREE.LinearFilter; tx.colorSpace = THREE.SRGBColorSpace;
    const mt = mk(decVS, decFS, { map: { value: tx } }, { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.DstColorFactor, blendDst: THREE.ZeroFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -3 });
    const g = new THREE.PlaneGeometry(d.w, d.h); const m = new THREE.Mesh(g, mt); m.matrixAutoUpdate = false; m.frustumCulled = false; const Mb = M4().makeRotationZ(d.ang || 0).setPosition(d.x, d.y, F + .0012); m.matrix.copy(B2T).multiply(Mb); zones.int.add(m);
    let tot = 0; for (let i = 0; i < mask.length; i++) tot += mask[i];
    const st = { d, W, Hh, mask, cor, data, tx, m, Mb, inv: Mb.clone().invert(), tot, resto: 1, res: W / d.w, sujo: true, alfa: d.alfa || .85 };
    pintaMancha(st); MANCHAS.push(st);
    if (d.molhada) pocaDaMancha(st);
    return st;
  }
  function pintaMancha(st) { const { W, Hh, mask, cor, data } = st; for (let i = 0; i < W * Hh; i++) { data[i * 4] = cor[i * 3]; data[i * 4 + 1] = cor[i * 3 + 1]; data[i * 4 + 2] = cor[i * 3 + 2]; data[i * 4 + 3] = Math.round(Math.min(1, mask[i] * 1.6) * st.alfa * 255) } st.tx.needsUpdate = true }
  // poca: o mapa do piso fica brilhando (liquido) onde a mancha e forte
  function pocaDaMancha(st) {
    const { W, Hh, mask } = st; const p = V3(0, 0, 0); let bx0 = 1e9, by0 = 1e9, bx1 = -1, by1 = -1;
    for (let y = 0; y < Hh; y += 1) for (let x = 0; x < W; x += 1) { const v = mask[y * W + x]; p.set((x + .5) / W * st.d.w - st.d.w / 2, (y + .5) / Hh * st.d.h - st.d.h / 2, 0).applyMatrix4(st.Mb); const px = Math.floor(pxX(p.x)), py = Math.floor(pxY(p.y)); if (px < 0 || py < 0 || px >= CW || py >= CHh) continue; const i = py * CW + px; const val = v > .25 ? Math.round(Math.min(1, (v - .25) * 2) * 235) : 0; if (st.d.molhada) poca[i] = Math.max(poca[i] * 0, val); bx0 = Math.min(bx0, px); by0 = Math.min(by0, py); bx1 = Math.max(bx1, px); by1 = Math.max(by1, py) }
    if (bx1 >= 0) marcaTile(bx0, by0, bx1, by1);
  }

  // ======================================================================== balde, agua e esfregao
  const BI = I2.balde, CASA_B = { x: -1.0, y: 13.35, yaw: .4 };
  const tAgua = { value: new THREE.Vector4(1, 1, 1, 0) }, tFios = { value: new THREE.Vector4(1, 1, 1, 0) };
  const balde = obj2(['balde', 'balde_alavanca', 'balde_agua', 'balde_espuma'], { 'balde_agua|agua': tAgua });
  const esfregao = obj2(['esfregao_cabo', 'esfregao_fios', 'esfregao_chao'], { 'esfregao_fios|fio': tFios, 'esfregao_chao|fio': tFios, 'esfregao_cabo|fio': tFios });
  const BAL = { x: CASA_B.x, y: CASA_B.y, yaw: CASA_B.yaw, agua: .16, nivel: 1, alav: 0, mexeu: false, trocas: 0 };
  const ESF = { onde: 'balde', agua: .55, sujo: .12, fase: 0, lat: 0, ultLado: 0, cabeca: V3(0, 0, 0), antes: V3(0, 0, 0), yawF: 0, M: M4(), chao: M4(), metros: 0 };
  // limpa no mapa de colisao (por celula) o que estava gravado de um objeto que agora se move
  function limpaCM(cx, cy, yaw, hx, hy) { const r = Math.hypot(hx, hy) + CC; const c = Math.cos(-yaw), s_ = Math.sin(-yaw); const i0 = Math.floor((cx - r - cx0) / CC), i1 = Math.ceil((cx + r - cx0) / CC), j0 = Math.floor((cy - r - cy0) / CC), j1 = Math.ceil((cy + r - cy0) / CC);
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const x = cx0 + (i + .5) * CC - cx, y = cy0 + (j + .5) * CC - cy; const lx = c * x - s_ * y, ly = s_ * x + c * y; if (Math.abs(lx) < hx && Math.abs(ly) < hy) CM[j * CMX + i] = 0 } }
  // o balde tinha colisao gravada no mapa: limpa e marca de novo onde ele estiver
  limpaCM(CASA_B.x, CASA_B.y, CASA_B.yaw, .30, .36);
  const marcaBalde = () => marca(BAL.x, BAL.y, BAL.yaw, .21, .26, 1, 'balde');
  function poseBalde() {
    balde.M.makeRotationZ(BAL.yaw).setPosition(BAL.x, BAL.y, F);
    const L = balde.partes.balde_alavanca.userData.L; L.makeTranslation(0, BI.eixo[1], BI.eixo[2]).multiply(_m.makeRotationX(-BAL.alav * .55)).multiply(_m3.makeTranslation(0, -BI.eixo[1], -BI.eixo[2]));
    const sc = .80 + .20 * BAL.nivel; balde.partes.balde_agua.userData.L.makeTranslation(0, 0, (BAL.nivel - 1) * .17).multiply(_m.makeScale(sc, sc, 1)); balde.partes.balde_agua.visible = BAL.nivel > .03;
    balde.partes.balde_espuma.userData.L.copy(balde.partes.balde_agua.userData.L); balde.partes.balde_espuma.visible = BAL.agua < .42 && BAL.nivel > .5;
    // agua: de leitosa clara a marrom escura
    const s_ = ss(.08, .9, BAL.agua); tAgua.value.set(lerp(1, .38, s_), lerp(1, .30, s_), lerp(1, .20, s_), 1);
    aplica2(balde);
  }
  // esfregao descansando no espremedor
  function poseEsfBalde(o_ = ESF.M) { return o_.copy(balde.M).multiply(_m.makeTranslation(...BI.esfregao)).multiply(_m3.makeRotationX(.28)) }
  function poseEsfregao() {
    const noChao = ESF.onde === 'mao' && ESF.noChao;
    esfregao.partes.esfregao_fios.visible = !noChao; esfregao.partes.esfregao_chao.visible = noChao;
    esfregao.M.copy(ESF.M); if (noChao) { _m.copy(ESF.M).invert(); esfregao.partes.esfregao_chao.userData.L.multiplyMatrices(_m, ESF.chao) }
    // fios: molhados escurecem, sujos amarronzam
    const w = ESF.agua, s_ = ESF.sujo; tFios.value.set(lerp(1, .62, w) * lerp(1, .70, s_), lerp(1, .60, w) * lerp(1, .58, s_), lerp(1, .58, w) * lerp(1, .44, s_), 1);
    aplica2(esfregao);
  }
  poseBalde(); marcaBalde(); poseEsfBalde(); poseEsfregao();

  // ---- empunhadura do cabo: as duas maos, polegares para cima (como quem segura um rodo)
  // referencial do cabo: z = ao longo do cabo (para cima), x = direita do jogador (perpendicular), y = z x x
  const _cb = M4(), _ax = V3(0, 0, 0), _ay = V3(0, 0, 0), _az = V3(0, 0, 0);
  function quadroCabo(Mcabo, o_ = _cb) {
    _az.setFromMatrixColumn(Mcabo, 2).normalize(); _ax.copy(rt).addScaledVector(_az, -rt.dot(_az)).normalize(); _ay.crossVectors(_az, _ax); const p = V3(0, 0, 0).setFromMatrixPosition(Mcabo); return o_.makeBasis(_ax, _ay, _az).setPosition(p);
  }
  // s = distancia ao longo do cabo a partir da cabeca
  const gripCaboD = s => pega([.0125 + .019, -.074, s], [0, 1, 0], [-1, 0, 0]);  // direita: palma para a esquerda, dedos para a frente
  const gripCaboE = s => pega([-.0125 - .019, -.074, s], [0, 1, 0], [1, 0, 0]);  // esquerda: palma para a direita
  function maosCabo(Mcabo, sE, sD, wE = 1, wD = 1) {
    const Q = quadroCabo(Mcabo, M4());
    alvoMao('l', Q, gripCaboE(sE), wE, V3(0, 0, 0).copy(rt).multiplyScalar(-.6).addScaledVector(UP, -.7).addScaledVector(fw, -.25), .82, 0);
    alvoMao('r', Q, gripCaboD(sD), wD, V3(0, 0, 0).copy(rt).multiplyScalar(.6).addScaledVector(UP, -.75).addScaledVector(fw, -.25), .82, 0);
  }
  // pose de esfregar: cabeca no chao a frente (vai e volta de lado), cabo ate a altura da cintura
  const _q2 = V3(0, 0, 0);
  function poseEsfregar(dt, esfrega) {
    const pit = cl(P.pit, -1.3, .2); const D = cl(.92 + (pit + .55) * .9, .55, 1.15);
    if (esfrega) ESF.fase += dt * TAU / 1.05; const alvoLat = esfrega ? Math.sin(ESF.fase) * .30 : ESF.lat * .9; ESF.lat += (alvoLat - ESF.lat) * dec(esfrega ? 30 : 6, dt);
    const fr = esfrega ? Math.sin(ESF.fase * 2) * .06 : 0;
    const pe = V3(P.x, P.y, F).addScaledVector(fw, -.18);  // os pes ficam atras do olho
    const hd = pe.clone().addScaledVector(fw, D + fr).addScaledVector(rt, ESF.lat + .05);
    // cabo: da cabeca ate um ponto na frente da cintura
    const Q = eye.clone().addScaledVector(fw, .06).addScaledVector(rt, .03).addScaledVector(UP, -.62); const head = hd.clone(); head.z = F + I2.esfregao.hz;
    let dz = Q.clone().sub(head); let L = dz.length(); if (L > 1.32) { Q.copy(head).addScaledVector(dz.divideScalar(L), 1.32); L = 1.32 } else dz.divideScalar(L);
    const z = dz.clone(); const x = rt.clone().addScaledVector(z, -rt.dot(z)).normalize(); const y = V3(0, 0, 0).crossVectors(z, x);
    ESF.M.makeBasis(x, y, z).setPosition(head); ESF.L = L;
    // fios no chao: viram com o movimento
    const mv = hd.clone().sub(ESF.cabeca); const vel = Math.hypot(mv.x, mv.y) / Math.max(dt, 1e-3); if (vel > .05) { const yaw = Math.atan2(mv.y, mv.x) + Math.PI / 2; ESF.yawF = angL(ESF.yawF, yaw, dec(3, dt) * .35) }
    ESF.chao.makeRotationZ(ESF.yawF).setPosition(hd.x, hd.y, F + .001);
    ESF.antes.copy(ESF.cabeca); ESF.cabeca.copy(hd); ESF.noChao = true;
    return L;
  }
  // o esfregao passando: molha, limpa (ou espalha, com agua suja), deixa a pelicula, recolhe a sujeira
  function aplicaEsfregao(dt) {
    const a = ESF.antes, b = ESF.cabeca; const dist = Math.hypot(b.x - a.x, b.y - a.y); if (dist < .002 || dist > .5) return;
    ESF.metros += dist; const R0 = .17, w = ESF.agua; const molha = w > .12; const ef = cl(1 - (ESF.sujo - .35) / .3, 0, 1) * ss(.05, .3, w);
    const dep = Math.max(0, ESF.sujo - .32) * ss(.1, .3, w);
    // carimbos ao longo do caminho
    const n = Math.max(1, Math.ceil(dist / .05));
    for (let s = 1; s <= n; s++) {
      const cx = lerp(a.x, b.x, s / n), cy = lerp(a.y, b.y, s / n); const px = pxX(cx), py = pxY(cy), rp = R0 * PXM; const x0 = Math.max(0, Math.floor(px - rp)), x1 = Math.min(CW - 1, Math.ceil(px + rp)), y0 = Math.max(0, Math.floor(py - rp)), y1 = Math.min(CHh - 1, Math.ceil(py + rp));
      for (let y = y0; y <= y1; y++) for (let x = x0; x < x1; x++) {
        const q = Math.hypot(x - px, (y - py) * 1.2) / rp; if (q >= 1) continue; const i = y * CW + x; const k = 1 - q * q;
        if (molha) molhaAte[i] = Math.max(molhaAte[i], T + DUR * (.55 + .45 * Math.min(1, w * 1.4)) * (.7 + .3 * k));
        CD[i * 4 + 3] = Math.min(255, CD[i * 4 + 3] + Math.round(255 * k * ef * .35));
        const g = CD[i * 4 + 2]; if (dep > .01) CD[i * 4 + 2] = Math.min(200, g + Math.round(dep * 90 * k)); else if (g) CD[i * 4 + 2] = Math.max(0, g - Math.round(60 * k * ef));
        if (poca[i]) poca[i] = Math.max(0, poca[i] - Math.round(90 * k * ef));
        if (pegI[i]) pegI[i] = Math.max(0, pegI[i] - Math.round(120 * k));
      }
      marcaTile(x0, y0, x1, y1);
      // manchas
      for (const st of MANCHAS) {
        if (!st.sujo) continue; const pl = V3(cx, cy, F).applyMatrix4(st.inv); if (Math.abs(pl.x) > st.d.w / 2 + R0 || Math.abs(pl.y) > st.d.h / 2 + R0) continue;
        const mx = (pl.x / st.d.w + .5) * st.W, my = (pl.y / st.d.h + .5) * st.Hh, rr = R0 * st.res; let tirou = 0;
        for (let y = Math.max(0, Math.floor(my - rr)); y <= Math.min(st.Hh - 1, Math.ceil(my + rr)); y++) for (let x = Math.max(0, Math.floor(mx - rr)); x <= Math.min(st.W - 1, Math.ceil(mx + rr)); x++) {
          const q = Math.hypot(x - mx, y - my) / rr; if (q >= 1) continue; const i = y * st.W + x; const v = st.mask[i]; if (v <= 0) continue; const k = (1 - q * q);
          const t = Math.min(v, v * k * ef * .55 + k * ef * .05); st.mask[i] = v - t; tirou += t;
          // agua suja: a mancha espalha para o lado do movimento
          if (ef < .5 && Math.random() < .25) { const dx = Math.round((b.x - a.x) / dist * 3), dy = Math.round((b.y - a.y) / dist * 3); const j = Math.min(st.W - 1, Math.max(0, x + dx)) + Math.min(st.Hh - 1, Math.max(0, y + dy)) * st.W; st.mask[j] = Math.min(1, st.mask[j] + v * .12 * (1 - ef)) }
        }
        if (tirou > 0) { ESF.sujo = Math.min(1, ESF.sujo + tirou / st.tot * (st.d.peso || .45)); st.mexeu = true }
      }
    }
    // o pano seca e suja so de passar
    ESF.agua = Math.max(.02, ESF.agua - dist * .032); ESF.sujo = Math.min(1, ESF.sujo + dist * .004);
  }
  let manchaT = 0;
  function passoManchas(dt) {
    manchaT += dt; if (manchaT < .12) return; manchaT = 0;
    for (const st of MANCHAS) { if (!st.mexeu) continue; st.mexeu = false; let s = 0; for (let i = 0; i < st.mask.length; i++) s += st.mask[i]; st.resto = s / st.tot; pintaMancha(st); if (st.d.molhada) pocaDaMancha(st); if (st.resto < .04 && st.sujo) { st.sujo = false; for (let i = 0; i < st.mask.length; i++) st.mask[i] = 0; pintaMancha(st); if (st.d.molhada) pocaDaMancha(st); manchaLimpa(st) } }
  }
  function manchaLimpa(st) { tocar('e2_brilho', V3(st.d.x, st.d.y, F + .2), -18); confereLimpeza() }

  // ---- sequencias do esfregao
  const temMao = () => !MAO.p && !S.ambas && !PANO.mao && !SACO.mao;
  function guardaPrancheta(passos) {
    // se a prancheta esta na mao esquerda, vai para debaixo do braco antes
    if (S.mao !== 'prancheta') return; let prDe = null;
    passos.push({ d: .5, ini: () => { prDe = prancheta.M.clone(); S.lendo = 0; S.lendoAlvo = 0 }, f: k => { const b = poseBraco(_m); mistura(prDe, b, ss(0, 1, k), prancheta.M); aplica(prancheta); alvoMao('l', prancheta.M, mistura(A.gripPrancheta(), GRIP.pranchetaF, ss(0, .6, k), _m2), 1, poloE(true), 0, 0) } });
    passos.push({ d: .15, ini: () => { S.mao = null; S.pranchetaBraco = true; som('e1_papel', eye, -10, .6) }, f: k => { } });
  }
  function devolvePrancheta(passos) {
    if (!S.pranchetaBraco) return; let b0 = null;
    passos.push({ d: .25, ini: () => { b0 = poseBraco() }, f: k => alvoMao('l', poseBraco(_m), GRIP.pranchetaF, ss(0, 1, k), poloE(true), 0, 0) });
    passos.push({ d: .45, ini: () => { S.pranchetaBraco = false; b0 = poseBraco(); som('e1_papel', eye, -10, .6) }, f: k => { const h = A.posePrancheta(0, _m); mistura(b0, h, ss(0, 1, k), prancheta.M); aplica(prancheta); alvoMao('l', prancheta.M, mistura(GRIP.pranchetaF, A.gripPrancheta(), ss(.3, 1, k), _m2), 1, polo(), 0, 0) } });
    passos.push({ d: .01, fim: () => { S.mao = 'prancheta' } });
  }
  function pegaEsfregao() {
    if (S.mao === 'cartao') { aviso('Guarde o cartão antes'); return } if (!temMao()) { aviso('As mãos estão ocupadas'); return }
    const passos = []; guardaPrancheta(passos); S.trava = 1; lanternaFora();
    const de = poseEsfBalde(M4()); let L0 = 1.0;
    passos.push({ d: .45, ini: () => { S.ambas = 'esfregao'; ESF.onde = 'mao'; ESF.noChao = false }, f: k => { maosCabo(de, 1.05, .78, ss(0, 1, k), ss(.1, 1, k)) }, fim: () => tocar('e2_esf_pega', V3(BAL.x, BAL.y, F + .6), -6) });
    passos.push({ d: .55, f: k => { const sai = de.clone(); sai.elements[14] += .32 * ss(0, .6, k); poseEsfregar(1 / 60, false); mistura(sai, ESF.M, ss(.35, 1, k), _m2); ESF.M.copy(_m2); ESF.noChao = k > .8; maosCabo(ESF.M, lerp(1.05, ESF.L - .05, ss(0, 1, k)), lerp(.78, ESF.L - .36, ss(0, 1, k))); poseEsfregao() } });
    rodaSeq(passos, () => { S.trava = 0; ESF.noChao = true; if (!ESF.dica) { ESF.dica = true; aviso('Segure o botão esquerdo para esfregar. E no balde: molhar e torcer.', 5) } });
  }
  function devolveEsfregao(depois) {
    const passos = []; S.trava = 1; const de = ESF.M.clone(); const para = poseEsfBalde(M4()); const ac = para.clone(); ac.elements[14] += .30;
    passos.push({ d: .45, f: k => { mistura(de, ac, ss(0, 1, k), ESF.M); ESF.noChao = k < .2; maosCabo(ESF.M, lerp(ESF.L - .05, 1.05, ss(0, 1, k)), lerp(ESF.L - .36, .78, ss(0, 1, k))); poseEsfregao() } });
    passos.push({ d: .3, f: k => { mistura(ac, para, ss(0, 1, k), ESF.M); maosCabo(ESF.M, 1.05, .78, 1 - ss(.6, 1, k), 1 - ss(.5, 1, k)); poseEsfregao() }, fim: () => tocar('e2_esf_balde', V3(BAL.x, BAL.y, F + .5), -6) });
    devolvePrancheta(passos);
    rodaSeq(passos, () => { S.trava = 0; S.ambas = null; ESF.onde = 'balde'; ESF.noChao = false; A_.l.w = S.mao === 'prancheta' ? A_.l.w : 0; A_.r.w = 0; lanternaVolta(); BAL.mexeu = true; depois && depois() });
  }
  // molhar e torcer: mergulha, chacoalha, espreme na alavanca, volta ao chao
  function molhaTorce() {
    if (BAL.nivel < .25) { aviso('O balde está quase sem água'); return }
    const passos = []; S.trava = 1; const de = ESF.M.clone(); const B = poseBalde_M(); const fora = B.clone().multiply(_m.makeTranslation(0, -.02, .52)); const dentro = B.clone().multiply(_m.makeTranslation(0, -.02, .16));
    const esp = poseEsfBalde(M4()), espB = esp.clone(); espB.elements[14] -= .04;
    const ori_ = (M, Mp) => { const o_ = M4().extractRotation(de); return o_.setPosition(V3(0, 0, 0).setFromMatrixPosition(Mp)) };
    const sobre = ori_(de, fora), mergulho = ori_(de, dentro); const pc = V3(BAL.x, BAL.y, F + .3);
    passos.push({ d: .40, f: k => { mistura(de, sobre, ss(0, 1, k), ESF.M); ESF.noChao = k < .15; maosCabo(ESF.M, lerp(ESF.L - .05, 1.10, ss(0, 1, k)), lerp(ESF.L - .36, .80, ss(0, 1, k))); poseEsfregao() } });
    passos.push({ d: .30, ini: () => tocar('e2_molha', pc, -2), f: k => { mistura(sobre, mergulho, ss(0, 1, k), ESF.M); maosCabo(ESF.M, 1.10, .80); poseEsfregao() } });
    passos.push({ d: .45, ini: () => tocar('e2_agua_mexe', pc, -6), f: k => { const s_ = Math.sin(k * TAU * 2) * .035; ESF.M.copy(mergulho).multiply(_m.makeTranslation(s_, 0, Math.abs(s_) * .5)); maosCabo(ESF.M, 1.10, .80); poseEsfregao() }, fim: () => { BAL.agua = Math.min(1, BAL.agua + .02 + ESF.sujo * .26); BAL.nivel = Math.max(0, BAL.nivel - .035); ESF.sujo = Math.max(.04, BAL.agua * .72); ESF.agua = 1; poseBalde() } });
    passos.push({ d: .35, f: k => { mistura(mergulho, esp, ss(0, 1, k), ESF.M); maosCabo(ESF.M, 1.05, .78); poseEsfregao() } });
    // mao direita na alavanca: empurra para baixo (espreme), a esquerda segura o cabo
    const gAl = pega([BI.pega[0] + .022, BI.pega[1] - .06, BI.pega[2] + .04], [0, .6, -.8], [-.2, 0, -1]);
    passos.push({ d: .28, f: k => { maosCabo(ESF.M, 1.05, .78, 1, 1 - ss(0, .5, k)); const L = balde.partes.balde_alavanca.userData.L; alvoMao('r', _m2.multiplyMatrices(balde.M, L), gAl, ss(.3, 1, k), poloMao(), .7, 0) } });
    passos.push({ d: .55, ini: () => tocar('e2_torce', pc, -3), f: k => { BAL.alav = ss(0, 1, k); poseBalde(); ESF.M.copy(esp).multiply(_m.makeTranslation(0, 0, -.04 * ss(0, 1, k))); poseEsfregao(); maosCabo(ESF.M, 1.05, .78, 1, 0); const L = balde.partes.balde_alavanca.userData.L; alvoMao('r', _m2.multiplyMatrices(balde.M, L), gAl, 1, poloMao(), .7, 0) }, fim: () => { ESF.agua = .78 } });
    passos.push({ d: .28, ini: () => tocar('e2_pinga', pc, -12), f: k => { BAL.alav = 1 - ss(0, 1, k); poseBalde(); const L = balde.partes.balde_alavanca.userData.L; alvoMao('r', _m2.multiplyMatrices(balde.M, L), gAl, 1 - ss(.5, 1, k), poloMao(), .7, 0); maosCabo(ESF.M, 1.05, .78, 1, ss(.6, 1, k)) } });
    const volta = M4();
    passos.push({ d: .5, ini: () => { const pe = ESF.cabeca.clone(); poseEsfregar(1 / 60, false); volta.copy(ESF.M); ESF.cabeca.copy(pe) }, f: k => { mistura(esp, volta, ss(0, 1, k), ESF.M); ESF.noChao = k > .85; maosCabo(ESF.M, lerp(1.05, ESF.L - .05, ss(0, 1, k)), lerp(.78, ESF.L - .36, ss(0, 1, k))); poseEsfregao() } });
    rodaSeq(passos, () => { S.trava = 0; ESF.noChao = true; ESF.cabeca.copy(V3(0, 0, 0).setFromMatrixPosition(ESF.chao)); ESF.antes.copy(ESF.cabeca); if (BAL.agua > .62 && !BAL.avisou) { BAL.avisou = true; aviso('A água escureceu. Com água suja, a mancha só espalha. Troca no banheiro.', 5) } });
  }
  const poseBalde_M = () => M4().makeRotationZ(BAL.yaw).setPosition(BAL.x, BAL.y, F);

  // ---- empurrar o balde (o esfregao fica no espremedor, as maos no cabo)
  const EMP = { on: false, D: .62 };
  function empurraBalde() {
    if (S.mao === 'cartao') { aviso('Guarde o cartão antes'); return } if (!temMao()) { aviso('As mãos estão ocupadas'); return }
    const passos = []; guardaPrancheta(passos); S.trava = 1; lanternaFora(); desmarca('balde');
    passos.push({ d: .45, ini: () => { S.ambas = 'balde' }, f: k => { maosCabo(poseEsfBalde(M4()), 1.06, .88, ss(0, 1, k), ss(.1, 1, k)) } });
    rodaSeq(passos, () => { S.trava = 0; EMP.on = true; EMP.yaw0 = BAL.yaw - P.yaw; const d = Math.hypot(BAL.x - P.x, BAL.y - P.y); EMP.D = cl(d, .5, .85); EMP.lado = Math.atan2(BAL.y - P.y, BAL.x - P.x) - Math.atan2(fw.y, fw.x) });
  }
  function soltaBalde() {
    EMP.on = false; const passos = []; S.trava = 1;
    passos.push({ d: .35, f: k => maosCabo(poseEsfBalde(M4()), 1.06, .88, 1 - ss(0, 1, k), 1 - ss(0, 1, k)) });
    devolvePrancheta(passos);
    rodaSeq(passos, () => { S.trava = 0; S.ambas = null; A_.r.w = 0; if (S.mao !== 'prancheta') A_.l.w = 0; lanternaVolta(); marcaBalde(); tocar('e2_balde_para', V3(BAL.x, BAL.y, F + .2), -10); lembraBalde() });
  }
  let rodaT = 0, slosh = 0, pxAnt = 0, pyAnt = 0;
  function passoEmpurra(dt) {
    // o balde vai na frente; se nao couber, o jogador nao anda
    const ang = Math.atan2(fw.y, fw.x) + (EMP.lado || 0) * .0; const nx = P.x + Math.cos(ang) * EMP.D, ny = P.y + Math.sin(ang) * EMP.D, nyaw = P.yaw + (EMP.yaw0 || 0);
    const livreB = (x, y) => { for (let a = 0; a < TAU; a += .52) { if (cmV(x + Math.cos(a) * .25, y + Math.sin(a) * .25)) return false } return !cmV(x, y) };
    if (!livreB(nx, ny)) { P.x = pxAnt; P.y = pyAnt; P.vx *= .2; P.vy *= .2 }
    else { const mv = Math.hypot(nx - BAL.x, ny - BAL.y); BAL.x = nx; BAL.y = ny; BAL.yaw = nyaw; rodaT += mv; slosh += mv; if (rodaT > .55) { rodaT = 0; tocar('e2_balde_rodas', V3(BAL.x, BAL.y, F + .1), -14, { taxa: ri(.9, 1.1) }) } if (slosh > 1.4) { slosh = 0; tocar('e2_agua_mexe', V3(BAL.x, BAL.y, F + .3), -18) } BAL.mexeu = true }
    pxAnt = P.x; pyAnt = P.y; poseBalde(); poseEsfBalde(); poseEsfregao(); maosCabo(ESF.M, 1.06, .88);
  }
  function lembraBalde() {
    const z = A.zonaDe(BAL.x, BAL.y); const nm = { loja: 'no salão', fundos: 'no corredor dos fundos', estoque: 'no estoque', camara: 'na câmara fria', banheiro: 'no banheiro', escritorio: 'no escritório', fora: 'lá fora' }[z] || z;
    let onde = nm; if (z === 'loja') { if (BAL.x > -6.6 && BAL.x < -3.0 && BAL.y > 3.6 && BAL.y < 11.8) onde = 'no corredor 3'; else if (Math.hypot(BAL.x - CASA_B.x, BAL.y - CASA_B.y) < .5) onde = 'onde estava, no fundo do salão'; else if (BAL.y < 2.5) onde = 'perto da entrada' }
    BAL.ondeTxt = 'Estacionou o balde ' + onde; lembra('balde', BAL.ondeTxt);
  }
  // ---- trocar a agua no banheiro: despeja no ralo, enche na torneira baixa
  const TOR = I2.torneira; const registro = obj2(['registro']); registro.M.makeTranslation(...TOR.registro); aplica2(registro);
  const jato = (() => { const g = new THREE.CylinderGeometry(.0045, .006, 1, 10, 1, true); g.translate(0, -.5, 0); const m = new THREE.Mesh(g, MATT('agua', null)); m.matrixAutoUpdate = false; m.visible = false; zones.int.add(m); return m })();
  const pertoRalo = () => Math.hypot(BAL.x - TOR.ralo[0], BAL.y - TOR.ralo[1]) < 1.1 || Math.hypot(BAL.x - TOR.bico[0], BAL.y - TOR.bico[1]) < 1.1;
  function trocaAgua() {
    if (!temMao() && S.ambas !== 'balde') { aviso('As mãos estão ocupadas'); return }
    const passos = []; if (S.ambas !== 'balde') guardaPrancheta(passos); else EMP.on = false; S.trava = 1; lanternaFora(); desmarca('balde'); S.ambas = 'balde';
    const ralo = V3(TOR.ralo[0], TOR.ralo[1], F), bico = V3(...TOR.bico);
    // o balde vai para o lado do ralo, inclina (a agua desce), volta, vai para debaixo da torneira
    const x0 = BAL.x, y0 = BAL.y, yaw0 = BAL.yaw; const yawR = Math.atan2(-(ralo.x - x0), ralo.y - y0); const pr = { x: ralo.x - Math.sin(yawR) * -.30 * -1, y: ralo.y - Math.cos(yawR) * .30 };
    const pT = { x: bico.x, y: bico.y - .02, yaw: Math.PI };
    const bM = () => poseBalde();
    // de pe ao lado do balde
    const gD = pega([.235, .02, .43], [0, 1, -.3], [-1, 0, .2]), gE = pega([-.235, .02, .43], [0, 1, -.3], [1, 0, .2]);
    const maosBalde = (w = 1) => { alvoMao('r', balde.M, gD, w, poloMao(), .7, 0); alvoMao('l', balde.M, gE, w, V3(0, 0, 0).copy(rt).multiplyScalar(-.6).addScaledVector(UP, -.75), .7, 0) };
    let ag = 0;
    passos.push({ d: .7, f: k => { const e = ss(0, 1, k); BAL.x = lerp(x0, pr.x, e); BAL.y = lerp(y0, pr.y, e); BAL.yaw = angL(yaw0, yawR, e); bM(); poseEsfBalde(); poseEsfregao(); P.crx = ss(0, 1, k) * .7; A_.dobra = ss(0, 1, k) * 1.2; maosBalde(ss(.3, 1, k)) }, fim: () => tocar('e2_despeja', ralo, -2) });
    passos.push({ d: 1.6, f: k => { const inc = ss(0, .3, k) * (1 - ss(.85, 1, k)); balde.M.makeRotationZ(BAL.yaw).setPosition(BAL.x, BAL.y, F).multiply(_m.makeTranslation(0, -.25, 0)).multiply(_m3.makeRotationX(-inc * .95)).multiply(_m.makeTranslation(0, .25, inc * .05)); BAL.nivel = Math.max(0, 1 - ss(.15, .85, k)) * (BAL.nivel0 ?? (BAL.nivel0 = BAL.nivel)); const sc = .80 + .20 * BAL.nivel; balde.partes.balde_agua.userData.L.makeTranslation(0, 0, (BAL.nivel - 1) * .17).multiply(_m.makeScale(sc, sc, 1)); balde.partes.balde_espuma.visible = false; balde.partes.balde_agua.visible = BAL.nivel > .03; aplica2(balde); poseEsfBalde(); poseEsfregao(); maosBalde(1) }, fim: () => { BAL.nivel = 0; BAL.nivel0 = null; tocar('e2_ralo', ralo, -10) } });
    passos.push({ d: .8, f: k => { const e = ss(0, 1, k); BAL.x = lerp(pr.x, pT.x, e); BAL.y = lerp(pr.y, pT.y, e); BAL.yaw = angL(yawR, pT.yaw, e); bM(); poseEsfBalde(); poseEsfregao(); maosBalde(1 - ss(.7, 1, k)) } });
    // abre o registro (mao direita), enche, fecha
    const gR = pega([.0, -.045, .03], [0, 1, 0], [0, 0, -1]); const rM = () => registro.M;
    passos.push({ d: .35, f: k => { P.crx = .7 - ss(0, 1, k) * .3; alvoMao('r', rM(), gR, ss(0, 1, k), poloMao(), .6, 0) } });
    passos.push({ d: .35, ini: () => tocar('e2_registro', bico, -8), f: k => { registro.M.makeTranslation(...TOR.registro).multiply(_m.makeRotationZ(-ss(0, 1, k) * 2.4)); aplica2(registro); alvoMao('r', rM(), gR, 1, poloMao(), .6, 0) }, fim: () => { jato.visible = true; tocar('e2_enche', bico, -3) } });
    passos.push({ d: 3.0, f: k => { BAL.nivel = ss(0, 1, k); BAL.agua = lerp(BAL.agua, .05, ss(0, .3, k)); bM(); const topo = F + .255 + (BAL.nivel - 1) * .17; const L = bico.z - topo; jato.matrix.copy(B2T).multiply(_m.makeTranslation(bico.x, bico.y, bico.z)).multiply(_m3.makeRotationX(Math.PI / 2)).multiply(_m2.makeScale(1, Math.max(.02, L), 1)); alvoMao('r', rM(), gR, 1 - ss(0, .15, k) + ss(.85, 1, k), poloMao(), .6, 0) } });
    passos.push({ d: .35, ini: () => tocar('e2_registro', bico, -8), f: k => { registro.M.makeTranslation(...TOR.registro).multiply(_m.makeRotationZ(-(1 - ss(0, 1, k)) * 2.4)); aplica2(registro); alvoMao('r', rM(), gR, 1, poloMao(), .6, 0) }, fim: () => { jato.visible = false } });
    passos.push({ d: .4, f: k => { alvoMao('r', rM(), gR, 1 - ss(0, 1, k), poloMao(), .6, 0); P.crx = .4 * (1 - ss(0, 1, k)); A_.dobra = 1.2 * (1 - ss(0, 1, k)) } });
    rodaSeq(passos, () => { S.trava = 0; P.crx = 0; A_.dobra = 0; BAL.agua = .05; BAL.nivel = 1; BAL.avisou = false; BAL.trocas++; poseBalde(); S.ambas = null; A_.r.w = 0; A_.l.w = 0; lanternaVolta(); marcaBalde(); aviso('Água limpa.', 2); lembra('agua', 'Trocou a água do balde ' + (BAL.trocas > 1 ? BAL.trocas + ' vezes' : 'no banheiro')); BAL.mexeu = true;
      if (S.pranchetaBraco) { const pp = []; devolvePrancheta(pp); rodaSeq(pp, () => { }) } });
  }

  // ======================================================================== pegadas no molhado e escorregao
  const PE = { lado: 1, molhado: 0, dist: 0, ux: P.x, uy: P.y, corre: 0, caindo: false };
  function pegada(x, y, ang, forca) {
    // sola: frente larga, arco, salto
    const ca = Math.cos(ang), sa = Math.sin(ang); const pts = [];
    for (let i = 0; i < 26; i++) { const t = i / 25; if (t > .62 && t < .70) continue; const lx = (t - .5) * .27, w = t > .72 ? .046 : t < .25 ? .038 : .034; for (const s of [-1, -.5, 0, .5, 1]) pts.push([lx, s * w * .8]) }
    let bx0 = 1e9, by0 = 1e9, bx1 = -1, by1 = -1;
    for (const [lx, ly] of pts) { const wx = x + lx * ca - ly * sa, wy = y + lx * sa + ly * ca; const px = Math.floor(pxX(wx)), py = Math.floor(pxY(wy)); for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const i = (py + dy) * CW + px + dx; if (i < 0 || i >= pegI.length) continue; const v = Math.round(forca * 255 * (dx || dy ? .5 : 1)); if (v > pegI[i] || pegAte[i] < T) { pegI[i] = Math.max(v, pegAte[i] < T ? 0 : pegI[i]); pegAte[i] = T + DUR } } bx0 = Math.min(bx0, px - 1); by0 = Math.min(by0, py - 1); bx1 = Math.max(bx1, px + 1); by1 = Math.max(by1, py + 1) }
    marcaTile(bx0, by0, bx1, by1);
  }
  function passoPegadas(dt) {
    const dx = P.x - PE.ux, dy = P.y - PE.uy, d = Math.hypot(dx, dy); PE.ux = P.x; PE.uy = P.y; if (d > .5) return; PE.dist += d;
    const passo_ = P.correndo ? .95 : .62;
    if (PE.dist > passo_ / 2 && d > 0) {
      PE.dist = 0; PE.lado *= -1; const ang = Math.atan2(dy, dx); const fx = P.x - fw.x * .18 + Math.cos(ang + Math.PI / 2) * .09 * PE.lado, fy = P.y - fw.y * .18 + Math.sin(ang + Math.PI / 2) * .09 * PE.lado;
      const w = molhadoEm(fx, fy);
      if (w > .3) PE.molhado = 6; else if (PE.molhado > 0) { pegada(fx, fy, ang, .35 + PE.molhado / 6 * .55); PE.molhado-- }
    }
    // correr no molhado derruba
    const w0 = molhadoEm(P.x - fw.x * .18, P.y - fw.y * .18);
    if (P.correndo && w0 > .3 && Math.hypot(P.vx, P.vy) > 2.4) { PE.corre += dt; if (PE.corre > .12 && !PE.caindo && !A.seq) cai() } else PE.corre = 0;
  }
  function cai() {
    PE.caindo = true; PE.quedas = (PE.quedas || 0) + 1; const vx = P.vx, vy = P.vy; const pit0 = P.pit; S.trava = 2;
    // solta o que tiver na mao
    if (MAO.p) { const p = MAO.p; larga(p, V3(vx * .6, vy * .6, 1.2)); A.rodaSeq && null }
    if (ESF.onde === 'mao') largaEsfregao(V3(vx, vy, 0));
    if (EMP.on) { EMP.on = false; S.ambas = null; marcaBalde() }
    if (PANO.mao) PANO.solta && PANO.solta();
    tocar('e2_escorrega', V3(P.x, P.y, F + .1), -2);
    const yaw0 = P.yaw;
    rodaSeq([
      { d: .35, f: k => { P.x += vx * (1 - k) * .02; P.y += vy * (1 - k) * .02; P.pit = lerp(pit0, .9, ss(0, 1, k)); P.crx = ss(0, 1, k); A_.dobra = ss(0, 1, k) * .5; corpo() } },
      { d: .25, ini: () => { tocar('e2_queda', V3(P.x, P.y, F + .2), 2); lembra('queda', 'Escorregou no chão molhado às ' + fmt(S.min)) }, f: k => { P.pit = lerp(.9, -.6, ss(0, 1, k)) } },
      { d: 1.4, f: k => { P.pit = -.6 + Math.sin(k * 7) * .03 * (1 - k); P.crx = 1 } },
      { d: .9, f: k => { P.crx = 1 - ss(.2, 1, k); A_.dobra = .5 * (1 - ss(0, 1, k)); P.pit = lerp(-.6, -.15, ss(0, 1, k)) } },
    ], () => { S.trava = 0; P.crx = 0; A_.dobra = 0; PE.caindo = false; P.yaw = yaw0 });
  }
  function largaEsfregao(v) {
    // o esfregao cai deitado no chao
    ESF.onde = 'chao'; S.ambas = null; A_.l.w = 0; A_.r.w = 0; lanternaVolta();
    const ang = Math.atan2(fw.y, fw.x) + ri(-.6, .6); const h = V3(P.x + fw.x * .5, P.y + fw.y * .5, F + .03);
    const z = V3(Math.cos(ang), Math.sin(ang), .03).normalize(); const x = V3(0, 0, 1).cross(z).normalize(); const y = V3(0, 0, 0).crossVectors(z, x); ESF.M.makeBasis(x, y, z).setPosition(h); ESF.noChao = false; poseEsfregao();
    tocar('e2_esf_cai', h, -2);
  }
  function pegaEsfregaoChao() {
    if (!temMao()) { aviso('As mãos estão ocupadas'); return } const passos = []; guardaPrancheta(passos); S.trava = 1; lanternaFora(); const de = ESF.M.clone();
    passos.push({ d: .5, ini: () => { S.ambas = 'esfregao'; ESF.onde = 'mao' }, f: k => { P.crx = ss(0, 1, k) * .9; A_.dobra = ss(0, 1, k); maosCabo(de, .95, .70, ss(.2, 1, k), ss(.2, 1, k)) } });
    passos.push({ d: .55, f: k => { poseEsfregar(1 / 60, false); mistura(de, ESF.M, ss(0, 1, k), _m2); ESF.M.copy(_m2); ESF.noChao = k > .8; P.crx = .9 * (1 - ss(0, 1, k)); A_.dobra = 1 - ss(0, 1, k); maosCabo(ESF.M, lerp(.95, ESF.L - .05, ss(0, 1, k)), lerp(.70, ESF.L - .36, ss(0, 1, k))); poseEsfregao() } });
    rodaSeq(passos, () => { S.trava = 0; P.crx = 0; A_.dobra = 0; ESF.noChao = true });
  }

  // ======================================================================== limpeza: tarefas
  function confereLimpeza() {
    const sal = MANCHAS.filter(m => m.d.zona === 'salao'), ban = MANCHAS.filter(m => m.d.zona === 'banheiro');
    if (!feito.salao && sal.every(m => !m.sujo) && cobertura(SALAO) > .78) { cumpre('salao'); aviso('Salão passado. O piso brilha.', 3) }
    if (!feito.banheiro && ban.every(m => !m.sujo) && (!PIA || !PIA.suja) && cobertura(BANHO) > .6) cumpre('banheiro');
  }
  let limpT = 0;
  // ======================================================================== pano: vidros das geladeiras e pia do banheiro (esfregar com o mouse)
  const PANO = { mao: false, onde: 'balde', M: M4(), rub: null, uso: 0, molhado: .3 };
  const pano = obj2(['pano']);
  // fica dobrado em cima do espremedor, no canto
  const posePanoBalde = (o_ = PANO.M) => o_.copy(balde.M).multiply(_m.makeTranslation(-.105, .235, .552)).multiply(_m3.makeRotationZ(.35));
  const poseNaMaoPano = (o_ = M4()) => { const c = eye.clone().addScaledVector(fw, .25).addScaledVector(rt, .11).addScaledVector(UP, -.22); return o_.makeBasis(rt, fw, UP).setPosition(c) };
  // pegada do pano: mao direita por cima, palma para baixo, dedos para a frente
  const gripPano = pega([-.012, -.072, .03], [0, 1, -.15], [0, 0, -1]);
  const gripPanoI = gripPano.clone().invert();
  posePanoBalde(); pano.M.copy(PANO.M); aplica2(pano);
  // superficies que sujam: cada uma com uma mascara de sujeira (o pano tira)
  const SUP = [];
  const supVS = `out vec2 vU;out vec3 vW;void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
  const supFS = `precision highp float;in vec2 vU;in vec3 vW;out vec4 o;uniform sampler2D map;uniform vec4 uClip;uniform vec3 uCor;void main(){if(dot(vec4(vW,1.),uClip)<0.)discard;vec4 t=texture(map,vU);o=vec4(uCor*t.rgb,t.a);}`;
  function novaSup(d) {
    // d: { o, u, v (vetores do blender), w, h, res, tipo, n (normal), cor, mult }
    const W = Math.round(d.w * d.res), Hh = Math.round(d.h * d.res); const mask = new Float32Array(W * Hh); const r = rnd(d.seed || 3);
    const pinta = (cx, cy, rr, a, jit = .3) => { const x0 = Math.max(0, Math.floor(cx - rr)), x1 = Math.min(W - 1, Math.ceil(cx + rr)), y0 = Math.max(0, Math.floor(cy - rr)), y1 = Math.min(Hh - 1, Math.ceil(cy + rr)); for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const q = Math.hypot(x - cx, y - cy) / rr; if (q >= 1) continue; const i = y * W + x; mask[i] = Math.min(1, mask[i] + a * (1 - q * q) * (1 - jit + jit * r())) } };
    const res = d.res;
    for (const s of d.marcas) {
      if (s[0] === 'mao') { // mao espalmada: palma e cinco dedos
        const [, mx, my, ang, esc, a] = s; const ca = Math.cos(ang), sa = Math.sin(ang); const P_ = (lx, ly) => [(mx + (lx * ca - ly * sa) * esc) * res, (my + (lx * sa + ly * ca) * esc) * res];
        for (let i = 0; i < 26; i++) { const [x, y] = P_((r() - .5) * .075, (r() - .5) * .085 - .02); pinta(x, y, .018 * res * esc, a * .5) }
        const dedos = [[-.042, .05, .045], [-.02, .072, .055], [.004, .078, .058], [.027, .07, .052], [.05, .02, .04]];
        for (const [fx, fy, L] of dedos) for (let t = 0; t <= 1; t += .1) { const [x, y] = P_(fx + (fx > .04 ? .02 * t : 0), fy + L * t * (fx > .04 ? .5 : 1)); pinta(x, y, .0105 * res * esc, a * .55) }
      } else if (s[0] === 'arrasto') { const [, x0, y0, x1, y1, lg, a] = s; for (let t = 0; t <= 1; t += .02) pinta((x0 + (x1 - x0) * t) * res, (y0 + (y1 - y0) * t) * res + Math.sin(t * 9) * 2, lg * res * (.6 + .4 * r()), a * .35) }
      else if (s[0] === 'pingo') { const [, x0, y0, L, a] = s; for (let t = 0; t <= 1; t += .02) pinta(x0 * res + Math.sin(t * 5) * 1.2, (y0 - L * t) * res, .004 * res * (1.3 - t * .6), a * .7, .1) }
      else if (s[0] === 'nevoa') { const [, x0, y0, rx, ry, a] = s; for (let i = 0; i < 60; i++) pinta((x0 + (r() - .5) * 2 * rx) * res, (y0 + (r() - .5) * 2 * ry) * res, (.03 + r() * .05) * res, a * .18) }
      else if (s[0] === 'anel') { const [, x0, y0, rr, a] = s; for (let t = 0; t < 1; t += .015) { const an = t * TAU; pinta((x0 + Math.cos(an) * rr) * res, (y0 + Math.sin(an) * rr) * res, .006 * res, a * .5) } }
      else if (s[0] === 'pontos') { const [, x0, y0, rx, ry, n, a] = s; for (let i = 0; i < n; i++) pinta((x0 + (r() - .5) * 2 * rx) * res, (y0 + (r() - .5) * 2 * ry) * res, (.003 + r() * .006) * res, a, .2) }
    }
    const data = new Uint8Array(W * Hh * 4); const tx = new THREE.DataTexture(data, W, Hh); tx.magFilter = tx.minFilter = THREE.LinearFilter;
    const mult = !!d.mult;
    const mt = mult ? mk(decVS, decFS, { map: { value: tx } }, { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.DstColorFactor, blendDst: THREE.ZeroFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -3 })
      : mk(supVS, supFS, { map: { value: tx }, uCor: { value: V3(...(d.cor || [1, 1, 1])) } }, { transparent: true, depthWrite: false });
    const u = V3(...d.u).normalize(), v = V3(...d.v).normalize(), n = V3(...d.n).normalize(); const o_ = V3(...d.o);
    const g = new THREE.PlaneGeometry(d.w, d.h); const m = new THREE.Mesh(g, mt); m.matrixAutoUpdate = false; m.frustumCulled = false;
    const Mb = M4().makeBasis(u, v, n).setPosition(o_.clone().addScaledVector(u, d.w / 2).addScaledVector(v, d.h / 2).addScaledVector(n, d.off || .003)); m.matrix.copy(B2T).multiply(Mb); zones.int.add(m);
    let tot = 0; for (let i = 0; i < mask.length; i++) tot += mask[i];
    const st = { d, W, Hh, mask, data, tx, m, Mb, inv: Mb.clone().invert(), u, v, n, o: o_, tot, resto: 1, suja: true, mult, cor: d.corMarca || [205, 200, 188] };
    if (!mult) { st.gr = new Float32Array(W * Hh); for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) { const q = .55 + .45 * Math.sin(x * 1.7 + Math.sin(y * .9) * 2.2) * Math.sin(y * 1.3 + x * .2); st.gr[y * W + x] = .55 + .45 * q * r() + .25 * r() } }
    pintaSup(st); SUP.push(st); return st;
  }
  function pintaSup(st) {
    const { W, Hh, mask, data } = st; const c = st.cor;
    for (let i = 0; i < W * Hh; i++) { const a = Math.min(1, mask[i]); data[i * 4] = c[0]; data[i * 4 + 1] = c[1]; data[i * 4 + 2] = c[2]; data[i * 4 + 3] = st.mult ? Math.round(a * 170) : Math.round(Math.pow(a, 1.3) * 52 * (st.gr ? st.gr[i] : 1)) }
    st.tx.needsUpdate = true;
  }
  // vidros: sete portas das geladeiras com marca de mao, dedos, pingos e nevoa de quem abriu com a mao suja
  const GLS = (H.meta && H.meta.glass ? H.meta.glass : []).filter(g => g.k === 'cool');
  const SUJAS = [[2, 1], [5, 2], [6, 3], [9, 4], [13, 5], [14, 6], [17, 7]];
  for (const [gi, sd] of SUJAS) {
    const g = GLS[gi]; if (!g) continue; const w = g.u[0], h = g.v[2]; const r = rnd(sd * 31);
    const marcas = [['mao', w * (.25 + r() * .5), .95 + r() * .35, (r() - .5) * .5, 1, .9], ['mao', w * (.3 + r() * .4), .75 + r() * .3, (r() - .5) * .6, .95, .6], ['arrasto', w * .1, .85, w * .7, .9 + r() * .2, .03, .8], ['nevoa', w * .5, .55 + r() * .3, .18, .14, 1], ['pingo', w * (.2 + r() * .6), .7, .25, .8], ['pontos', w * .5, 1.0, .25, .3, 30, .7]];
    if (sd % 2) marcas.push(['mao', w * .7, 1.25, .3, .9, .7]);
    const st = novaSup({ o: [g.o[0], g.o[1], g.o[2]], u: [1, 0, 0], v: [0, 0, 1], n: [0, -1, 0], w, h, res: 170, marcas, seed: sd, cor: [1, 1, 1], corMarca: [178, 172, 160], off: .004, tipo: 'vidro' });
    st.zona = 'vidros';
  }
  // pia do banheiro: borra de sabao, pingos de agua secos, um anel de copo no tampo (z .84)
  let PIA = null;
  { const x0 = 5.352, y0 = 16.68; PIA = novaSup({ o: [x0 + .02, y0 + .02, F + .842], u: [0, 1, 0], v: [1, 0, 0], n: [0, 0, 1], w: 1.40, h: .44, res: 150, seed: 51, mult: true, corMarca: [150, 132, 104], off: .0015,
    marcas: [['arrasto', .05, .38, .6, .34, .04, .9], ['arrasto', .75, .36, 1.3, .38, .035, .8], ['pontos', .35, .2, .3, .15, 60, .9], ['pontos', 1.05, .2, .3, .15, 60, .9], ['anel', .62, .30, .035, 1], ['nevoa', .7, .36, .6, .05, 1.4], ['arrasto', .1, .05, 1.3, .07, .03, .6]] }); PIA.zona = 'banheiro'; PIA.suja = true }
  // esfregar: a mao (com o pano) fica no ponto da superficie; o mouse move o ponto
  const RUB = { st: null, p: V3(0, 0, 0), su: 0, sv: 0, vel: 0, somT: 0, dx: 0, dy: 0 };
  function supNaMira() {
    let best = 1.75, r = null;
    for (const st of SUP) {
      if (!st.suja) continue; const dn = vd.dot(st.n); if (dn > -.15) continue; const t = st.o.clone().sub(eye).dot(st.n) / dn; if (t < .15 || t > best) continue;
      const hit = eye.clone().addScaledVector(vd, t); const l = hit.clone().sub(st.o); const su = l.dot(st.u), sv = l.dot(st.v); if (su < -.02 || sv < -.02 || su > st.d.w + .02 || sv > st.d.h + .02) continue; best = t; r = { st, hit, su, sv, t };
    }
    return r;
  }
  function comecaRub(m) {
    RUB.st = m.st; RUB.su = m.su; RUB.sv = m.sv; RUB.vel = 0; RUB.t0 = T; S.trava = 2;
    // chega perto: o braco alcanca a superficie
    const st = m.st; let dx, dy; if (Math.abs(st.n.z) > .5) { dx = P.x - m.hit.x; dy = P.y - m.hit.y; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l } else { dx = st.n.x; dy = st.n.y }
    const alvo = { x: m.hit.x + dx * (Math.abs(st.n.z) > .5 ? .52 : .50), y: m.hit.y + dy * (Math.abs(st.n.z) > .5 ? .52 : .50) }; RUB.de = { x: P.x, y: P.y }; RUB.para = livreP(alvo.x, alvo.y) && Math.hypot(alvo.x - P.x, alvo.y - P.y) > .05 ? alvo : null;
    if (!PANO.dicaRub) { PANO.dicaRub = true; aviso('Mexa o mouse para esfregar.', 3) }
  }
  function fimRub() { if (!RUB.st) return; RUB.st = null; S.trava = 0 }
  function moveRub(dx, dy) {
    if (!RUB.st) return false; const st = RUB.st; const k = .0011;
    // a direita do jogador na tela vira a direcao da superficie mais parecida
    const du = st.n.z > .5 ? st.u.dot(rt) : (st.u.dot(rt) >= 0 ? 1 : -1), dv = st.n.z > .5 ? st.v.dot(fw) : 1; RUB.su = cl(RUB.su + dx * k * du, 0, st.d.w); RUB.sv = cl(RUB.sv - dy * k * dv, 0, st.d.h);
    RUB.vel += Math.hypot(dx, dy) * k; return true;
  }
  function passoRub(dt) {
    const st = RUB.st; if (!st) return;
    if (RUB.para) { const k = ss(0, .3, T - RUB.t0); P.x = lerp(RUB.de.x, RUB.para.x, k); P.y = lerp(RUB.de.y, RUB.para.y, k); if (k >= 1) RUB.para = null }
    const p = st.o.clone().addScaledVector(st.u, RUB.su).addScaledVector(st.v, RUB.sv);
    // pano encostado: plano da superficie, palma contra ela
    const n = st.n, u = st.u; const cM = M4().makeBasis(u, V3(0, 0, 0).crossVectors(n, u), n).setPosition(p.clone().addScaledVector(n, .004));
    PANO.M.copy(cM); pano.M.copy(cM); aplica2(pano);
    const gR = pega([0, -.074, .028], [0, 1, 0], [0, 0, -1]);
    alvoMao('r', cM, gR, 1, poloMao(), .25, 0);
    // tira a sujeira em volta do pano, mais quanto mais rapido
    const v = RUB.vel; RUB.vel = 0; const forca = cl(v * 9, 0, 1);
    if (forca > .01) {
      const mx = RUB.su * st.d.res, my = RUB.sv * st.d.res, rr = .085 * st.d.res; let tirou = 0;
      for (let y = Math.max(0, Math.floor(my - rr)); y <= Math.min(st.Hh - 1, Math.ceil(my + rr)); y++) for (let x = Math.max(0, Math.floor(mx - rr)); x <= Math.min(st.W - 1, Math.ceil(mx + rr)); x++) { const q = Math.hypot(x - mx, y - my) / rr; if (q >= 1) continue; const i = y * st.W + x; const a = st.mask[i]; if (!a) continue; const t = Math.min(a, (1 - q * q) * forca * .30); st.mask[i] = a - t; tirou += t }
      if (tirou) st.mexeu = true; PANO.uso += v;
      RUB.somT -= dt; if (RUB.somT <= 0) { RUB.somT = .11; tocar(st.d.tipo === 'vidro' ? 'e2_vidro_esfrega' : 'e2_pia_esfrega', p, cl(-22 + forca * 14, -22, -6), { taxa: .9 + forca * .25 }) }
    }
    supT += dt; if (supT > .1) { supT = 0; for (const s of SUP) if (s.mexeu) { s.mexeu = false; let sm = 0; for (let i = 0; i < s.mask.length; i++) sm += s.mask[i]; s.resto = sm / s.tot; pintaSup(s); if (s.resto < .05 && s.suja) { s.suja = false; s.mask.fill(0); pintaSup(s); tocar('e2_brilho', p, -14); supLimpa(s) } } }
  }
  let supT = 0;
  function supLimpa(s) {
    if (s.zona === 'vidros' && !feito.vidros && SUP.filter(q => q.zona === 'vidros').every(q => !q.suja)) { cumpre('vidros'); aviso('Vidros limpos.', 2.4) }
    if (s === PIA) { PIA.suja = false; confereLimpeza() }
    fimRub();
  }
  function pegaPano() {
    if (!temMao()) { aviso('As mãos estão ocupadas'); return } const de = PANO.M.clone(); S.trava = 1; lanternaFora();
    rodaSeq([{ d: .35, f: k => alvoMao('r', de, gripPano, ss(0, 1, k), poloMao(), .5, 0) }, { d: .35, ini: () => { PANO.mao = true; PANO.onde = 'mao'; tocar('e2_pano', V3(0, 0, 0).setFromMatrixPosition(de), -8) }, f: k => { const h = poseNaMaoPano(_m); mistura(de, h, ss(0, 1, k), PANO.M); pano.M.copy(PANO.M); aplica2(pano); alvoMao('r', PANO.M, gripPano, 1, poloMao(), .5, 0) } }],
      () => { S.trava = 0; if (!PANO.dica) { PANO.dica = true; aviso('Mire no vidro sujo e segure o botão esquerdo.', 4) } });
  }
  function devolvePano() {
    const de = PANO.M.clone(), para = posePanoBalde(M4()); S.trava = 1;
    rodaSeq([{ d: .45, f: k => { mistura(de, para, ss(0, 1, k), PANO.M); pano.M.copy(PANO.M); aplica2(pano); alvoMao('r', PANO.M, gripPano, 1 - ss(.7, 1, k), poloMao(), .5, 0) } }], () => { S.trava = 0; PANO.mao = false; PANO.onde = 'balde'; A_.r.w = 0; lanternaVolta(); tocar('e2_pano', V3(BAL.x, BAL.y, F + .5), -10) });
  }
  PANO.solta = () => { PANO.mao = false; PANO.onde = 'chao'; fimRub(); const h = V3(P.x + fw.x * .4, P.y + fw.y * .4, F + .004); PANO.M.makeRotationZ(ri(0, 6)).setPosition(h); pano.M.copy(PANO.M); aplica2(pano) };
  function pegaPanoChao() { pegaPano() }
  // ======================================================================== carrinho de estoque (uma roda torta que range)
  const CI = I2.carrinho, CASA_C = { x: 1.5, y: 20.62, yaw: .12 };
  const carrinho = obj2(['carrinho']);
  const RODAS = [];
  for (let i = 0; i < 4; i++) { const [rx, ry] = CI.rodas[i]; const gF = new THREE.Group(), gP = new THREE.Group(); gF.matrixAutoUpdate = gP.matrixAutoUpdate = false; carrinho.g.add(gF); carrinho.g.add(gP);
    for (const p of ext.OBJ.roda_garfo || []) { const m = new THREE.Mesh(p.g, MATT(p.m, carrinho.R)); m.matrixAutoUpdate = false; m.frustumCulled = false; gF.add(m) }
    for (const p of ext.OBJ.roda_pneu || []) { const m = new THREE.Mesh(p.g, MATT(p.m, carrinho.R)); m.matrixAutoUpdate = false; m.frustumCulled = false; gP.add(m) }
    RODAS.push({ x: rx, y: ry, gF, gP, giro: rx < 0 ? (ry > 0 ? .5 : -.5) : 0, rola: Math.random() * 6, livre: rx < 0, torta: rx < 0 && ry > 0 }) }
  const CAR_ = { x: CASA_C.x, y: CASA_C.y, yaw: CASA_C.yaw, on: false, slots: [null, null, null, null], dist: 0, somT: 0, rangeT: 0, carga: [] };
  // o que ja estava no carrinho: duas caixas da prateleira de baixo andam com ele; a de cima e os galoes saem
  { const ca = Math.cos(CASA_C.yaw), sa = Math.sin(CASA_C.yaw); const inv = M4().makeRotationZ(CASA_C.yaw).setPosition(CASA_C.x, CASA_C.y, F).invert();
    for (let k = 0; k < N; k++) { const m = cop.matDe(k); if (Math.hypot(m[3] - CASA_C.x, m[7] - CASA_C.y) > .6 || m[11] < F + .1 || m[11] > F + 1.1) continue; const n = nomeDe(cop.tplDe(k)); if (!/^cx/.test(n)) continue;
      cop.esconde(k, 1); if (m[11] > F + .6) continue; const p = novoProduto(cop.tplDe(k), m, k); p.onde = 'carrinho'; p.L = inv.clone().multiply(m4De(m)); p.sonda = k; p.ti = tinfo[p.t] || { c: [0, 0, 0], hx: .1, hy: .1, hz: .1, w: .2, d: .2, h: .2 }; CAR_.carga.push(p) } }
  limpaCM(CASA_C.x, CASA_C.y, CASA_C.yaw, .66, .40);
  const marcaCarrinho = () => marca(CAR_.x, CAR_.y, CAR_.yaw, .55, .33, 1, 'carrinho');
  const SLOTC = [[-.215, 0, .740, 0], [.215, 0, .740, 0], [-.215, 0, .740 + CX.h + .002, 1], [.215, 0, .740 + CX.h + .002, 1]];
  function poseCarrinho() {
    carrinho.M.makeRotationZ(CAR_.yaw).setPosition(CAR_.x, CAR_.y, F); aplica2(carrinho);
    for (const r of RODAS) { r.gF.matrix.makeTranslation(r.x, r.y, 0).multiply(_m.makeRotationZ(r.giro + (r.torta ? Math.sin(CAR_.dist * 9.5) * .22 : 0))); r.gP.matrix.copy(r.gF.matrix).multiply(_m.makeTranslation(...CI.eixo)).multiply(_m3.makeRotationX(r.rola)) }
    for (const p of CAR_.carga) { _m.multiplyMatrices(carrinho.M, p.L); deM4(_m, p.m) }
    for (let i = 0; i < 4; i++) { const c = CAR_.slots[i]; if (!c) continue; c.M.copy(carrinho.M).multiply(_m.makeTranslation(SLOTC[i][0], SLOTC[i][1], SLOTC[i][2])).multiply(_m3.makeRotationZ(c.giroC || 0)); aplica(c) }
  }
  poseCarrinho(); marcaCarrinho();
  // empurrar: as duas maos na manopla (y = +-.13), o carrinho na frente
  const gCarD = pega([CI.alca[0] + .045, -.13 - .02, CI.alca[2] + .045], [-.5, 0, -.85], [.15, 0, -1]), gCarE = pega([CI.alca[0] + .045, .13 + .02, CI.alca[2] + .045], [-.5, 0, -.85], [.15, 0, -1]);
  const maosCarrinho = (w = 1) => { alvoMao('r', carrinho.M, gCarD, w, poloMao(), .8, 0); alvoMao('l', carrinho.M, gCarE, w, V3(0, 0, 0).copy(rt).multiplyScalar(-.6).addScaledVector(UP, -.75).addScaledVector(fw, -.25), .8, 0) };
  const DCARR = .98;  // do olho ao centro do carrinho
  function empurraCarrinho() {
    if (S.mao === 'cartao') { aviso('Guarde o cartão antes'); return } if (!temMao()) { aviso('As mãos estão ocupadas'); return }
    const passos = []; guardaPrancheta(passos); S.trava = 1; lanternaFora(); desmarca('carrinho');
    // vai para tras da manopla
    const hx = Math.cos(CAR_.yaw), hy = Math.sin(CAR_.yaw); const tx = CAR_.x + hx * DCARR, ty = CAR_.y + hy * DCARR, tyaw = Math.atan2(hx, -hy);
    let x0, y0, yaw0; const vai = livreP(tx, ty);
    passos.push({ d: .55, ini: () => { x0 = P.x; y0 = P.y; yaw0 = P.yaw; S.ambas = 'carrinho' }, f: k => { if (vai) { const e = ss(0, 1, k); P.x = lerp(x0, tx, e); P.y = lerp(y0, ty, e); P.yaw = angL(yaw0, tyaw, e); corpo() } maosCarrinho(ss(.3, 1, k)) } });
    rodaSeq(passos, () => { S.trava = 0; CAR_.on = true; CAR_.px = P.x; CAR_.py = P.y; CAR_.pyaw = P.yaw; if (!CAR_.dica) { CAR_.dica = true; aviso('Uma das rodas está torta. Ela range.', 3) } });
  }
  function soltaCarrinho() {
    CAR_.on = false; const passos = []; S.trava = 1;
    passos.push({ d: .3, f: k => maosCarrinho(1 - ss(0, 1, k)) }); devolvePrancheta(passos);
    rodaSeq(passos, () => { S.trava = 0; S.ambas = null; A_.r.w = 0; if (S.mao !== 'prancheta') A_.l.w = 0; lanternaVolta(); marcaCarrinho(); tocar('e2_carrinho_para', V3(CAR_.x, CAR_.y, F + .3), -10); const no3 = CAR_.x > -6.6 && CAR_.x < -3.0 && CAR_.y > 3.6 && CAR_.y < 11.8; if (no3) lembra('carrinho', 'Trouxe o carrinho para o corredor 3') });
  }
  const livreCarro = (x, y, yaw) => { const c = Math.cos(yaw), s = Math.sin(yaw); for (let a = -1; a <= 1.001; a += .25) for (let b = -1; b <= 1.001; b += .5) { const lx = a * .52, ly = b * .32; if (cmV(x + c * lx - s * ly, y + s * lx + c * ly)) return false } return true };
  function passoCarrinho(dt) {
    // o carrinho fica na frente: manopla para o jogador
    const nyaw = P.yaw - Math.PI / 2, nx = P.x - Math.cos(nyaw) * DCARR, ny = P.y - Math.sin(nyaw) * DCARR;
    if (!livreCarro(nx, ny, nyaw)) { P.x = CAR_.px; P.y = CAR_.py; P.yaw = CAR_.pyaw; P.vx *= .2; P.vy *= .2; corpo(); if (!CAR_.bateu) { CAR_.bateu = true; tocar('e2_carrinho_bate', V3(CAR_.x, CAR_.y, F + .4), -8) } }
    else {
      CAR_.bateu = false; const dx = nx - CAR_.x, dy = ny - CAR_.y, mv = Math.hypot(dx, dy); const dyaw = angL(0, nyaw - CAR_.yaw, 1);
      // rodizios viram para onde o carrinho anda (no referencial dele)
      if (mv > .002) { const lx = dx * Math.cos(-CAR_.yaw) - dy * Math.sin(-CAR_.yaw), ly = dx * Math.sin(-CAR_.yaw) + dy * Math.cos(-CAR_.yaw); const dir = Math.atan2(ly, lx) - Math.PI / 2; for (const r of RODAS) if (r.livre) r.giro = angL(r.giro, dir, dec(5, dt)); for (const r of RODAS) r.rola += mv / CI.r }
      CAR_.x = nx; CAR_.y = ny; CAR_.yaw = nyaw; CAR_.dist += mv + Math.abs(dyaw) * .4;
      CAR_.somT += mv; if (CAR_.somT > .32) { CAR_.somT = 0; tocar('e2_carrinho_rola', V3(CAR_.x, CAR_.y, F + .1), -20, { taxa: ri(.92, 1.06) }) }
      CAR_.rangeT += mv + Math.abs(dyaw) * .25; if (CAR_.rangeT > ri(.55, .9)) { CAR_.rangeT = 0; tocar('e2_roda', V3(CAR_.x, CAR_.y, F + .1), -10, { taxa: ri(.88, 1.12) }); CAR_.rangeu = (CAR_.rangeu || 0) + 1 }
    }
    CAR_.px = P.x; CAR_.py = P.y; CAR_.pyaw = P.yaw; poseCarrinho(); maosCarrinho(1);
  }
  // caixas no carrinho: duas em cima, mais duas por cima delas
  function slotLivre() { for (let i = 0; i < 4; i++) if (!CAR_.slots[i] && (i < 2 || CAR_.slots[i - 2])) return i; return -1 }
  const _cm = M4();
  CAR.alvoCaixa = c => {
    const d = raioCaixa(carrinho.M, [-.52, -.33, 0], [.62, .33, 1.1], 0); if (d > 1.7) return null; const i = slotLivre(); if (i < 0) return { erro: 'O carrinho está cheio' };
    const M = carrinho.M.clone().multiply(_cm.makeTranslation(SLOTC[i][0], SLOTC[i][1], SLOTC[i][2])); c.giroC = ri(-.04, .04); M.multiply(_cm.makeRotationZ(c.giroC));
    // de onde por: do lado comprido do carrinho que esta mais perto
    const sy = (P.x - CAR_.x) * -Math.sin(CAR_.yaw) + (P.y - CAR_.y) * Math.cos(CAR_.yaw) > 0 ? 1 : -1; let px = CAR_.x - Math.sin(CAR_.yaw) * sy * .72 + Math.cos(CAR_.yaw) * SLOTC[i][0], py = CAR_.y + Math.cos(CAR_.yaw) * sy * .72 + Math.sin(CAR_.yaw) * SLOTC[i][0]; if (!livreP(px, py)) { px = P.x; py = P.y }
    return { M, px, py, carrinho: CAR_, slot: i };
  };
  CAR.txtPoe = c => { const d = raioCaixa(carrinho.M, [-.52, -.33, 0], [.62, .33, 1.1], 0); if (d > 1.7) return null; return slotLivre() < 0 ? ['', 'O carrinho está cheio', true] : ['E', 'Pôr no carrinho'] };
  G2.entraCarrinho = (c, dst) => { CAR_.slots[dst.slot] = c; c.carrinho = CAR_; c.slotC = dst.slot; tocar('e2_carrinho_carga', V3(CAR_.x, CAR_.y, F + .7), -8) };
  G2.saiCarrinho = c => { if (c.slotC != null) CAR_.slots[c.slotC] = null; c.carrinho = null; c.slotC = null };

  // ======================================================================== lixo: tampa, saco cheio, caçamba nos fundos, saco novo
  const LXI = I2.lixeira, LXM = M4().makeRotationZ(LXI.rz).setPosition(LXI.p[0], LXI.p[1], F);
  const tampa = obj2(['lix_tampa']), borda = obj2(['lix_borda']), saco = obj2(['saco_cheio']);
  const LIX = { estado: 'cheio', tampa: 'lixeira', saco: 'lixeira', M: M4() };  // estado: cheio -> sem saco -> novo
  Object.assign(LIXO, LIX);
  const poseTampa = () => { tampa.M.copy(LXM); aplica2(tampa) }; poseTampa();
  borda.M.copy(LXM); aplica2(borda);
  const poseSacoLixeira = o_ => (o_ || saco.M).copy(LXM).multiply(_m.makeTranslation(0, 0, .17)).multiply(_m3.makeScale(.98, .98, .98));
  poseSacoLixeira(); aplica2(saco); saco.g.visible = false;
  // saco na mao direita, pendurado pelo no
  const gSaco = pega([.0, -.075, .62 + .03 + .06], [0, .4, -1], [-1, 0, 0]); const gSacoI = gSaco.clone().invert();
  function poseSacoMao(o_ = M4()) { const c = eye.clone().addScaledVector(fw, .10).addScaledVector(rt, .30).addScaledVector(UP, -1.32); return o_.makeBasis(rt, fw, UP).setPosition(c) }
  function tiraSaco() {
    if (!temMao()) { aviso('As mãos estão ocupadas'); return } const passos = []; guardaPrancheta(passos); S.trava = 1; lanternaFora();
    const T0 = LXM.clone(); const T1 = M4().makeTranslation(LXI.p[0] + rt.x * -.45 - fw.x * .1, LXI.p[1] + rt.y * -.45 - fw.y * .1, F).multiply(_m.makeRotationZ(LXI.rz + .4));
    const gT = pega([.17, -.06, 1.02], [0, .4, -.9], [-1, 0, -.2]), gTE = pega([-.17, -.06, 1.02], [0, .4, -.9], [1, 0, -.2]);
    const pc = V3(LXI.p[0], LXI.p[1], F + .9);
    // as duas maos tiram a tampa e poem no chao do lado
    passos.push({ d: .45, f: k => { alvoMao('r', tampa.M, gT, ss(0, 1, k), poloMao(), .6, 0); alvoMao('l', tampa.M, gTE, ss(0, 1, k), V3(0, 0, 0).copy(rt).multiplyScalar(-.6).addScaledVector(UP, -.75), .6, 0) } });
    passos.push({ d: .8, ini: () => tocar('e2_tampa', pc, -4), f: k => { const up = T0.clone(); up.elements[14] += .25 * Math.sin(Math.PI * Math.min(1, k * 1.3)); mistura(up, T1, ss(.2, 1, k), tampa.M); aplica2(tampa); P.crx = ss(.4, 1, k) * .7; A_.dobra = ss(.4, 1, k) * .9; alvoMao('r', tampa.M, gT, 1, poloMao(), .6, 0); alvoMao('l', tampa.M, gTE, 1, V3(0, 0, 0).copy(rt).multiplyScalar(-.6).addScaledVector(UP, -.75), .6, 0) }, fim: () => { LIX.tampa = 'chao' } });
    // puxa o saco, da o no, segura pelo no
    passos.push({ d: .35, f: k => { P.crx = .7 * (1 - ss(0, 1, k)); A_.dobra = .9 * (1 - ss(0, 1, k)); alvoMao('l', tampa.M, gTE, 1 - ss(0, 1, k), V3(0, 0, 0).copy(rt).multiplyScalar(-.6).addScaledVector(UP, -.75), .6, 0); alvoMao('r', poseSacoLixeira(_m2), gSaco, ss(0, 1, k), poloMao(), .9, 0) }, fim: () => { saco.g.visible = true; borda.g.visible = false } });
    passos.push({ d: .7, ini: () => tocar('e2_saco_puxa', pc, -3), f: k => { const a = poseSacoLixeira(M4()); a.elements[14] += .62 * ss(0, 1, k); saco.M.copy(a); aplica2(saco); alvoMao('r', saco.M, gSaco, 1, poloMao(), .9, 0) } });
    passos.push({ d: .55, ini: () => tocar('e2_saco_no', pc, -6), f: k => { saco.M.elements[14] += Math.sin(k * 20) * .002; aplica2(saco); alvoMao('r', saco.M, gSaco, 1, poloMao(), .9, 0); alvoMao('l', saco.M, gSaco.clone().multiply(_m.makeTranslation(0, .01, -.02)).premultiply(_m3.makeRotationZ(Math.PI)), Math.sin(Math.PI * k), V3(0, 0, 0).copy(rt).multiplyScalar(-.6).addScaledVector(UP, -.75), .9, 0) } });
    const sobe = M4(); passos.push({ d: .45, ini: () => sobe.copy(saco.M), f: k => { mistura(sobe, poseSacoMao(_m2), ss(0, 1, k), saco.M); aplica2(saco); alvoMao('r', saco.M, gSaco, 1, poloMao(), .9, 0) } });
    devolvePrancheta(passos);
    rodaSeq(passos, () => { S.trava = 0; SACO.mao = true; LIX.estado = 'sem saco'; LIX.saco = 'mao'; if (!SACO.dica) { SACO.dica = true; aviso('A caçamba fica lá fora, pelos fundos.', 4) } });
  }
  const CAC = I2.cacamba, CACM = M4().makeRotationZ(CAC.rz).setPosition(CAC.p[0], CAC.p[1], 0);
  function jogaCacamba() {
    const de = saco.M.clone(); S.trava = 1; const alvo = CACM.clone().multiply(_m.makeTranslation(ri(-.5, .5), ri(-.2, .2), .55)).multiply(_m3.makeRotationZ(ri(0, 6)));
    const alto = CACM.clone().multiply(_m.makeTranslation(0, .55, 1.95));
    rodaSeq([
      { d: .45, f: k => { mistura(de, poseSacoMao(_m2).multiply(_m.makeTranslation(.05, -.25, .55)), ss(0, 1, k), saco.M); aplica2(saco); alvoMao('r', saco.M, gSaco, 1, poloMao(), .9, 0) } },
      { d: .35, ini: () => { de.copy(saco.M); tocar('e2_saco_joga', V3(0, 0, 0).setFromMatrixPosition(de), -4) }, f: k => { const a = M4(); mistura(de, alto, ss(0, 1, k), a); saco.M.copy(a); aplica2(saco); alvoMao('r', saco.M, gSaco, 1 - ss(.4, .8, k), poloMao(), .9 * (1 - k), 0) } },
      { d: .45, ini: () => { SACO.mao = false; A_.r.w = 0; de.copy(saco.M) }, f: k => { mistura(de, alvo, k * k, saco.M); aplica2(saco) }, fim: () => tocar('e2_cacamba', V3(CAC.p[0], CAC.p[1], 1.2), 0) },
    ], () => { S.trava = 0; LIX.saco = 'cacamba'; lanternaVolta(); lembra('lixo', 'Levou o lixo para a caçamba às ' + fmt(S.min)); if (LIX.estado === 'novo') cumpre('lixo'); else aviso('Falta pôr saco novo na lixeira.', 3) });
  }
  function sacoNovo() {
    if (!temMao()) { aviso('As mãos estão ocupadas'); return } const passos = []; guardaPrancheta(passos); S.trava = 1; lanternaFora();
    const pc = V3(LXI.p[0], LXI.p[1], F + .8); const gT = pega([.17, -.06, 1.02], [0, .4, -.9], [-1, 0, -.2]), gTE = pega([-.17, -.06, 1.02], [0, .4, -.9], [1, 0, -.2]);
    const gB = pega([.0, -.33, .80], [0, 1, -.4], [0, .3, -1]);
    passos.push({ d: .5, f: k => { P.crx = ss(0, 1, k) * .5; A_.dobra = ss(0, 1, k) * .9; alvoMao('r', LXM, gB, ss(0, 1, k), poloMao(), .5, 0) } });
    passos.push({ d: .9, ini: () => { tocar('e2_saco_abre', pc, -4); borda.g.visible = true }, f: k => { borda.M.copy(LXM).multiply(_m.makeTranslation(0, 0, .05 * (1 - ss(0, 1, k)))); aplica2(borda); alvoMao('r', LXM, gB.clone().premultiply(_m.makeRotationZ(Math.sin(k * 6) * .6)), 1, poloMao(), .5, 0) } });
    const T1 = tampa.M.clone();
    passos.push({ d: .45, f: k => { alvoMao('r', tampa.M, gT, ss(0, 1, k), poloMao(), .6, 0); alvoMao('l', tampa.M, gTE, ss(0, 1, k), V3(0, 0, 0).copy(rt).multiplyScalar(-.6).addScaledVector(UP, -.75), .6, 0) } });
    passos.push({ d: .7, f: k => { const up = LXM.clone(); up.elements[14] += .2 * Math.sin(Math.PI * k); mistura(T1, up, ss(0, 1, k), tampa.M); aplica2(tampa); P.crx = .5 * (1 - ss(.3, 1, k)); A_.dobra = .9 * (1 - ss(.3, 1, k)); alvoMao('r', tampa.M, gT, 1, poloMao(), .6, 0); alvoMao('l', tampa.M, gTE, 1, V3(0, 0, 0).copy(rt).multiplyScalar(-.6).addScaledVector(UP, -.75), .6, 0) }, fim: () => { tocar('e2_tampa', pc, -4); LIX.tampa = 'lixeira' } });
    passos.push({ d: .3, f: k => { alvoMao('r', tampa.M, gT, 1 - ss(0, 1, k), poloMao(), .6, 0); alvoMao('l', tampa.M, gTE, 1 - ss(0, 1, k), V3(0, 0, 0).copy(rt).multiplyScalar(-.6).addScaledVector(UP, -.75), .6, 0) } });
    devolvePrancheta(passos);
    rodaSeq(passos, () => { S.trava = 0; P.crx = 0; A_.dobra = 0; A_.r.w = 0; if (S.mao !== 'prancheta') A_.l.w = 0; lanternaVolta(); LIX.estado = 'novo'; if (LIX.saco === 'cacamba') cumpre('lixo') });
  }
  // ======================================================================== verso da prancheta: o que falta no corredor 3
  G2.folha2 = (x, PAPEL) => {
    const w = 1024, h = 1320; PAPEL(x, w, h, '#ece4cc', 9, .7); x.fillStyle = '#2a2622'; x.textAlign = 'left';
    x.font = '44px "HC Elite"'; x.fillText('REPOSIÇÃO', 80, 150); x.font = '30px "HC Elite"'; x.fillText('Segunda, 14/11/94 · noite', 80, 194);
    x.font = '34px "HC Elite"'; x.fillText('CORREDOR 3 — SOPAS E ENLATADOS', 80, 290); x.fillRect(80, 304, 860, 3);
    let y = 380; x.font = '31px "HC Elite"';
    const nomes = { k1: 'BAKED BEANS (feijão)', k2: 'FIREHOUSE (chili)', k3: 'SUN GROVE (fruta em calda)', k4: 'TOMATOES (tomate)' };
    for (const tp in TIPO) { const q = REP.porTipo[tp]; if (!q || !q.n) continue; const ok = REP.vagas.filter(v => v.rep === tp && v.ocup && typeof v.ocup === 'object').length; x.fillStyle = '#2a2622'; x.fillText(nomes[tp], 80, y); const s_ = String(q.n).padStart(3, ' '); x.fillText('.'.repeat(Math.max(2, 40 - nomes[tp].length)), 80 + x.measureText(nomes[tp]).width + 8, y); x.fillText(s_ + ' un', 820, y); if (ok >= q.n) { x.save(); x.strokeStyle = 'rgba(62,62,66,.85)'; x.lineWidth = 4; x.beginPath(); x.moveTo(76, y - 10); x.lineTo(960, y - 14); x.stroke(); x.restore() } y += 58 }
    y += 30; x.font = '28px "HC Elite"';
    for (const l of ['As caixas estão no estoque, com a etiqueta', 'CORREDOR 3. As de outros corredores ficam lá.', '', 'Produto no lugar da etiqueta de preço,', 'de frente. Prateleira alinhada: bônus no', 'envelope.', '', 'O que estiver no chão volta para o lugar', 'certo. Amassado não se vende.']) { x.fillText(l, 80, y); y += 40 }
    x.font = '70px "HC Patrao"'; x.fillStyle = 'rgba(28,36,100,.92)'; x.fillText('— O Patrão', 560, y + 70);
    x.font = '26px "HC Elite"'; x.fillStyle = 'rgba(42,38,34,.55)'; x.fillText('R: virar a folha', 80, 1270);
  };

  // ======================================================================== manchas da noite 1
  MANCHAS.length = 0;
  const BARRO = [96, 76, 54], CAFE = [74, 46, 26], REFRI = [150, 104, 48], SUJO = [118, 104, 82], AMAR = [168, 150, 92];
  novaMancha({ zona: 'salao', tipo: 'pegadas', x: 1.2, y: 1.5, w: 3.0, h: .5, ang: Math.atan2(2.6, -1.6), cor: BARRO, n: 9, seed: 11, forca: .95, peso: .5 });
  novaMancha({ zona: 'salao', tipo: 'pegadas', x: -1.6, y: 3.6, w: 2.2, h: .5, ang: Math.atan2(.9, -2.0), cor: BARRO, n: 6, seed: 12, forca: .6, peso: .35 });
  novaMancha({ zona: 'salao', tipo: 'poca', x: -11.70, y: 7.15, w: .95, h: .72, ang: .3, cor: CAFE, seed: 21, molhada: true, alfa: .78, peso: .5, res: 140 });
  novaMancha({ zona: 'salao', tipo: 'poca', x: -11.78, y: 9.35, w: .95, h: .7, ang: -.2, cor: REFRI, seed: 22, molhada: true, alfa: .55, peso: .45 });
  novaMancha({ zona: 'salao', tipo: 'arrasto', x: -2.4, y: 14.1, w: 1.6, h: .45, ang: .15, cor: SUJO, seed: 31, alfa: .7, peso: .4 });
  novaMancha({ zona: 'salao', tipo: 'arrasto', x: -6.1, y: 3.2, w: 1.2, h: .35, ang: 1.4, cor: BARRO, seed: 32, alfa: .65, peso: .35 });
  novaMancha({ zona: 'banheiro', tipo: 'poca', x: 6.72, y: 18.55, w: .7, h: .5, ang: 0, cor: AMAR, seed: 41, molhada: true, alfa: .5, peso: .4 });
  novaMancha({ zona: 'banheiro', tipo: 'pegadas', x: 6.65, y: 16.2, w: 1.6, h: .45, ang: Math.PI / 2 + .3, cor: SUJO, n: 5, seed: 42, forca: .7, peso: .35 });
  novaMancha({ zona: 'banheiro', tipo: 'arrasto', x: 7.2, y: 17.3, w: 1.4, h: .6, ang: .1, cor: SUJO, seed: 43, alfa: .55, peso: .4 });

  // ======================================================================== mira das coisas da limpeza
  function procura2(best0) {
    let best = best0, r = null;
    const tst = (M, lo, hi, tipo, f = 0, prio = 0) => { const d = raioCaixa(M, lo, hi, f); if (d - prio < best) { best = d - prio; r = { tipo, d } } };
    if (Math.hypot(BAL.x - eye.x, BAL.y - eye.y) < 2.4) {
      tst(balde.M, [-.21, -.27, 0], [.21, .33, .5], 'balde');
      if (ESF.onde === 'balde') tst(ESF.M, [-.03, -.03, .12], [.03, .03, 1.43], 'esfregao', .015, .04);
      if (PANO.onde === 'balde') tst(PANO.M, [-.08, -.06, -.01], [.08, .06, .03], 'pano', .025, .12);
    }
    if (ESF.onde === 'chao') tst(ESF.M, [-.03, -.03, -.25], [.03, .03, 1.43], 'esfregao', .03);
    if (PANO.onde === 'chao') tst(PANO.M, [-.08, -.06, -.01], [.08, .06, .03], 'pano', .03);
    if (Math.hypot(CAR_.x - eye.x, CAR_.y - eye.y) < 2.6 && !CAR_.on) { tst(carrinho.M, [.46, -.33, .80], [.68, .33, 1.08], 'carrinho', .02); if (!CAR_.slots.some(Boolean)) tst(carrinho.M, [-.52, -.33, .1], [.52, .33, .78], 'carrinho') }
    if (Math.hypot(LXI.p[0] - eye.x, LXI.p[1] - eye.y) < 2.4) tst(LXM, [-.27, -.27, 0], [.27, .27, 1.15], 'lixeira2');
    if (LIX.tampa === 'chao') tst(tampa.M, [-.27, -.27, .8], [.27, .27, 1.15], 'lixeira2');
    if (SACO.mao && Math.hypot(CAC.p[0] - eye.x, CAC.p[1] - eye.y) < 3) tst(CACM, [-.95, -.8, 0], [.95, .8, 1.45], 'cacamba');
    return r;
  }
  function txt2(m) {
    const livre = temMao();
    if (m.tipo === 'balde') {
      if (S.ambas === 'esfregao') return ['E', 'Molhar e torcer', false, 'R', 'Deixar no balde'];
      if (PANO.mao) return ['E', 'Deixar o pano no balde'];
      if (!livre) return ['', 'As mãos estão ocupadas', true];
      const sj = BAL.agua > .62 ? ' · água suja' : '';
      if (pertoRalo()) return ['E', 'Trocar a água' + sj, false, ESF.onde === 'balde' ? 'R' : '', 'Empurrar o balde'];
      if (ESF.onde === 'balde') return ['E', 'Pegar o esfregão' + sj, false, 'R', 'Empurrar o balde'];
      return ['', 'Balde' + sj, true];
    }
    if (m.tipo === 'esfregao') return livre ? ['E', 'Pegar o esfregão'] : ['', 'As mãos estão ocupadas', true];
    if (m.tipo === 'pano') return livre ? ['E', 'Pegar o pano'] : ['', 'As mãos estão ocupadas', true];
    if (m.tipo === 'carrinho') return livre ? ['E', 'Empurrar o carrinho'] : ['', 'As mãos estão ocupadas', true];
    if (m.tipo === 'lixeira2') {
      if (MAO.p) return ['E', 'Jogar no lixo'];
      if (SACO.mao) return ['', 'Esse saco vai para a caçamba', true];
      if (!livre) return ['', 'As mãos estão ocupadas', true];
      if (LIX.estado === 'cheio') return ['E', 'Tirar o saco cheio']; if (LIX.estado === 'sem saco') return ['E', 'Pôr saco novo']; return ['', 'Lixeira', true];
    }
    if (m.tipo === 'cacamba') return ['E', 'Jogar o saco na caçamba'];
    return null;
  }
  function usa2(m) {
    if (m.tipo === 'balde') {
      if (S.ambas === 'esfregao') { molhaTorce(); return true }
      if (PANO.mao) { devolvePano(); return true }
      if (!temMao()) return true; if (pertoRalo()) { trocaAgua(); return true } if (ESF.onde === 'balde') { pegaEsfregao(); return true } return true;
    }
    if (m.tipo === 'esfregao') { if (ESF.onde === 'balde') pegaEsfregao(); else pegaEsfregaoChao(); return true }
    if (m.tipo === 'pano') { pegaPano(); return true }
    if (m.tipo === 'carrinho') { empurraCarrinho(); return true }
    if (m.tipo === 'lixeira2') { if (MAO.p) { jogaLixo(MAO.p); return true } if (!temMao()) return true; if (LIX.estado === 'cheio') tiraSaco(); else if (LIX.estado === 'sem saco') sacoNovo(); return true }
    if (m.tipo === 'cacamba') { jogaCacamba(); return true }
    return false;
  }
  function r2(m) {
    if (m.tipo === 'balde') { if (S.ambas === 'esfregao') { devolveEsfregao(); return true } if (temMao() && ESF.onde === 'balde') { empurraBalde(); return true } }
    return false;
  }

  // ======================================================================== por quadro
  let eDown = false, rDown = false, lmb = false, fasAnt = 0;
  addEventListener('keyup', e => { if (e.code === 'KeyE') eDown = false; if (e.code === 'KeyR') rDown = false });
  let reaisT = 0;
  function passo(dt, ativo) {
    if (ativo) T += dt;
    for (const c of CAIXAS) if (c.prods && c.prods.length) atualizaCaixa(c);
    for (const p of PROD) { if (p.onde === 'chao') { if (ativo) { chute(p); fisica(p, Math.min(dt, 1 / 30)) } } }
    if (MAO.p && !A.seq) { const p = MAO.p; const h = poseNaMao(p, _m); deM4(h, p.m); p.sonda = sondaPerto(h.elements[12], h.elements[13], h.elements[14], p.sonda); alvoMao('r', h, GRP, 1, poloMao(), curlDe(p), 0) }
    if (PANO.mao && !A.seq && !RUB.st) { const h = poseNaMaoPano(_m); PANO.M.copy(h); pano.M.copy(h); aplica2(pano); alvoMao('r', PANO.M, gripPano, 1, poloMao(), .5, 0) }
    if (SACO.mao && !A.seq) { const h = poseSacoMao(_m); saco.M.copy(h); aplica2(saco); alvoMao('r', saco.M, gSaco, 1, poloMao(), .9, 0) }
    if (PANO.onde === 'balde') { posePanoBalde(); pano.M.copy(PANO.M); aplica2(pano) }
    if (ESF.onde === 'balde' && !A.seq) { poseEsfBalde(); poseEsfregao() }
    // esfregao na mao
    if (S.ambas === 'esfregao' && ESF.onde === 'mao' && !A.seq) {
      const esf = lmb && !S.trava && ativo; poseEsfregar(dt, esf); maosCabo(ESF.M, ESF.L - .05, ESF.L - .36); poseEsfregao(); if (ativo) aplicaEsfregao(dt);
      const c = Math.cos(ESF.fase); if (esf && Math.sign(c) !== Math.sign(fasAnt)) tocar(ESF.agua > .15 ? 'e2_esfrega' : 'e2_esfseco', ESF.cabeca.clone().setZ(F + .05), ESF.agua > .15 ? cl(-10 + ESF.agua * 6, -12, -4) : -14, { taxa: ri(.94, 1.06) }); fasAnt = c;
    }
    if (EMP.on && !A.seq) passoEmpurra(dt);
    if (CAR_.on && !A.seq) passoCarrinho(dt);
    if (RUB.st) { if (!lmb) fimRub(); else passoRub(dt) }
    if (ativo) { passoChao(dt); passoManchas(dt); if (!S.trava || PE.caindo) passoPegadas(dt) }
    limpT += dt; if (limpT > 1) { limpT = 0; confereLimpeza() }
    // mira
    mira = { tipo: null };
    const modo = S.ambas === 'esfregao' || EMP.on || CAR_.on || RUB.st;
    if (ativo && !A.seq && !S.trava && !S.fim && (!S.ambas || S.ambas === 'esfregao') && !EMP.on && !CAR_.on) {
      let r = S.ambas ? null : procura(); const r2_ = procura2(r ? r.d : 1.75); if (r2_) r = r2_;
      if (S.ambas === 'esfregao' && r && r.tipo !== 'balde') r = null;
      let dA = Infinity; if (r) for (const c of COISAS) { const d = c.dist() + (c.prio || 0); if (d < dA && !bloqueado(d)) dA = d }
      if (r && r.d < dA - .02) mira = r;
      if (MAO.p && !mira.tipo) for (const L of LIXEIRAS) { const d = raioCaixa(_m.makeTranslation(L.x, L.y, F), [-L.r, -L.r, 0], [L.r, L.r, L.h + .1], 0); if (d < 1.6) mira = { tipo: 'lixeira', d } }
      // pano: superficie suja na mira
      if (PANO.mao && !mira.tipo) { const s = supNaMira(); if (s) mira = { tipo: 'sup', s, d: s.t } }
    }
    // segurar E repoe sem parar: a mao procura a etiqueta vazia mais perto da mira
    if (ativo && eDown && !A.seq && !S.trava && !MAO.p && maoLivreP() && T - (REP.ultE || 0) > .05) {
      let v = mira.tipo === 'vaga' ? mira.v : null;
      if (!v && REP.tipoE != null) { let bd = .34; for (const q of VAZIAS()) { if (q.t !== REP.tipoE) continue; const c = posDe({ t: q.t, m: q.M0 }, _v); const d = c.clone().sub(eye); const t_ = d.dot(vd); if (t_ < .2 || t_ > 1.7) continue; const per = d.addScaledVector(vd, -t_).length(); if (per < bd) { bd = per; v = q } } }
      if (v) { const c = caixaPerto(v.t); if (c) { REP.tipoE = v.t; REP.ultE = T; repoe(v, c) } }
    }
    if (!eDown) { REP.tipoE = null; if (REP.agachado && !A.seq) { P.crx *= 1 - dec(6, dt); A_.dobra *= 1 - dec(6, dt); A_.r.w *= 1 - dec(8, dt); if (P.crx < .02 && A_.dobra < .02) { P.crx = 0; A_.dobra = 0; A_.r.w = 0; REP.agachado = false; lanternaVolta() } } }
    // segurar R poe de frente o que estiver torto perto da mira
    if (ativo && rDown && !A.seq && !S.trava && maoLivreP() && T - (REP.ultR || 0) > .05) {
      let alvo = null, bd = .3; for (const p of PROD) { if (p.onde !== 'vaga' || !p.vaga || !p.vaga.rep) continue; if (Math.abs(Math.atan2(Math.sin(p.giro), Math.cos(p.giro))) < .09) continue; const c = posDe(p, _v); const d = c.clone().sub(eye); const t_ = d.dot(vd); if (t_ < .2 || t_ > 1.6) continue; const per = d.addScaledVector(vd, -t_).length(); if (per < bd) { bd = per; alvo = p } }
      if (alvo && REP.rSeg) { REP.ultR = T; giraDeFrente(alvo, true) }
    }
    if (!rDown) REP.rSeg = false;
    // realces
    reaisT += dt; realce(balde, mira.tipo === 'balde', dt); realce(esfregao, mira.tipo === 'esfregao', dt); realce(pano, mira.tipo === 'pano', dt); realce(carrinho, mira.tipo === 'carrinho', dt); realce(tampa, mira.tipo === 'lixeira2', dt);
    cop.dinamicos(PROD); poeAmassada(amassada && amassada.onde !== 'lixo' ? amassada : null); sombras();
  }
  function depois() {
    if (MAO.p && !A.seq && her.E.mw.r > .97) { her.maoM('r', _m).multiply(GRPi); deM4(_m, MAO.p.m) }
    if (SACO.mao && !A.seq && her.E.mw.r > .97) { her.maoM('r', _m).multiply(gSacoI); saco.M.copy(_m); aplica2(saco) }
    if (PANO.mao && !A.seq && !RUB.st && her.E.mw.r > .97) { her.maoM('r', _m).multiply(gripPanoI); PANO.M.copy(_m); pano.M.copy(_m); aplica2(pano) }
  }
  function tecla(e) {
    if (e.code === 'KeyE' && !e.repeat) eDown = true;
    if (e.code === 'KeyR') {
      if (e.repeat) return true; rDown = true; if (A.seq || S.trava) return true;
      if (S.mao === 'prancheta' && S.lendo > .5) return false;
      if (EMP.on) { if (pertoRalo()) trocaAgua(); return true }
      if (mira.tipo && r2(mira)) return true;
      const a = A.alvo; if (!mira.tipo && a && a.cx && !a.cx.aberta && !S.ambas && !MAO.p) { if (a.cx.d.outro) aviso('É do corredor ' + a.cx.d.corredor + '. Fica no estoque.'); else abreCaixa(a.cx); return true }
      if (mira.tipo === 'prod' && mira.p.onde === 'vaga' && maoLivreP()) { giraDeFrente(mira.p); REP.rSeg = true; return true }
      if (mira.tipo === 'fixa' && maoLivreP()) { aviso('Esse já está de frente'); return true }
      return false;
    }
    if (e.code === 'KeyG' && !e.repeat && !A.seq && !S.trava) {
      if (MAO.p) { larga(MAO.p, V3(fw.x * .6, fw.y * .6, .2)); return true }
      if (S.ambas === 'esfregao') { largaEsfregao(V3(0, 0, 0)); return true }
      if (PANO.mao) { PANO.solta(); lanternaVolta(); A_.r.w = 0; return true }
    }
    if (e.code === 'KeyF' && (S.ambas || MAO.p || PANO.mao || SACO.mao)) { aviso('A mão da lanterna está ocupada'); return true }
    return false;
  }
  function usar() {
    if (EMP.on) { soltaBalde(); return true }
    if (CAR_.on) { soltaCarrinho(); return true }
    if (RUB.st) return true;
    if (mira.tipo) {
      if (['balde', 'esfregao', 'pano', 'carrinho', 'lixeira2', 'cacamba'].includes(mira.tipo)) return usa2(mira);
      if (mira.tipo === 'sup') return true;
      return usaMira();
    }
    if (S.ambas === 'esfregao') return true;
    if (MAO.p) { larga(MAO.p, V3(fw.x * .5 + vd.x * .4, fw.y * .5 + vd.y * .4, .1)); return true }
    return false;
  }
  function botao(b, down) {
    if (b !== 0) return false;
    if (S.ambas === 'esfregao') { lmb = down; return true }
    if (PANO.mao) { lmb = down; if (down && !RUB.st && !A.seq && !S.trava) { const s = supNaMira(); if (s) comecaRub(s); else aviso('Mire numa parte suja (vidro da geladeira, pia)', 2) } return true }
    return false;
  }
  function mouse(dx, dy) { if (RUB.st) { moveRub(dx, dy); return true } return false }
  function txtModo() {
    if (EMP.on) return pertoRalo() ? ['E', 'Soltar o balde', false, 'R', 'Trocar a água'] : ['E', 'Soltar o balde'];
    if (CAR_.on) return ['E', 'Soltar o carrinho'];
    if (RUB.st) return ['', RUB.st.d.tipo === 'vidro' ? 'Esfregando o vidro' : 'Esfregando a pia', false];
    const m = mira;
    if (m.tipo && ['balde', 'esfregao', 'pano', 'carrinho', 'lixeira2', 'cacamba'].includes(m.tipo)) return txt2(m);
    if (m.tipo === 'sup') return ['🖱', 'Segure e mexa o mouse: esfregar'];
    const t = txtMira(); if (t) return t;
    if (S.ambas === 'esfregao') { const s = ESF.agua < .15 ? 'o esfregão secou · molhe no balde' : BAL.agua > .62 && ESF.sujo > .5 ? 'água suja: a mancha espalha' : 'segure o botão esquerdo: esfregar'; return ['', s, ESF.agua < .15, 'G', 'Largar'] }
    if (MAO.p && !mira.tipo) return ['E', 'Largar no chão'];
    if (PANO.mao) return ['', 'Pano na mão · mire no que está sujo', true, 'G', 'Largar'];
    if (SACO.mao) return ['', 'Saco de lixo · caçamba nos fundos', true];
    return null;
  }
  function reinicia() { }
  const BONUS = 2.5;
  function resumo() {
    let h = '<div class="h">FAXINA E PRATELEIRA</div><ul>';
    h += `<li>· Corredor 3: ${REP.postos} de ${REP.total} no lugar${REP.bonus ? ` · alinhado (bônus de $${BONUS.toFixed(2)} no envelope)` : ''}</li>`;
    const sal = MANCHAS.filter(m => m.d.zona === 'salao'); h += `<li>· Salão: ${Math.round(cobertura(SALAO) * 100)}% passado · ${sal.filter(m => !m.sujo).length} de ${sal.length} manchas</li>`;
    const vd_ = SUP.filter(q => q.zona === 'vidros'); h += `<li>· Vidros: ${vd_.filter(q => !q.suja).length} de ${vd_.length} portas</li>`;
    const caidos = CAIDOS.filter(p => p.onde === 'vaga').length; h += `<li>· Do chão para a prateleira: ${caidos} de ${CAIDOS.length}</li>`;
    if (BAL.trocas) h += `<li>· Água do balde trocada ${BAL.trocas}x</li>`;
    if (PE.quedas) h += `<li>· Escorregou ${PE.quedas}x no molhado</li>`;
    h += '</ul>'; return h;
  }
  function dados() { return { repostos: REP.postos, total: REP.total, bonus: REP.bonus ? BONUS : 0, lata: AM.fim, balde: BAL.ondeTxt || null, salao: Math.round(cobertura(SALAO) * 100), quedas: PE.quedas || 0, trocas: BAL.trocas, carrinhoRangeu: CAR_.rangeu || 0 } }
  window.__E2 = { moveBalde: (x, y) => { desmarca('balde'); BAL.x = x; BAL.y = y; poseBalde(); poseEsfBalde(); poseEsfregao(); posePanoBalde(); marcaBalde() }, moveCarrinho: (x, y, yaw) => { desmarca("carrinho"); CAR_.x = x; CAR_.y = y; CAR_.yaw = yaw; poseCarrinho(); marcaCarrinho() }, cmV, supNaMira, RUB, raioCaixa, bloqueado, m4De, eye, vd, procura, procura2, acima, abaixo, VAZIAS, novoProduto, tplPorNome, caixaChao, atualizaCaixa, poeAbas, sondaPerto, PROD, VAGA, REP, CAIXAS, tinfo, nomeDe, cop, soltaFixa, larga, MAO, abreCaixa, mira: () => mira, AM, BAL, ESF, PANO, CAR_, LIX, SACO, MANCHAS, SUP, PIA, cobertura, SALAO, BANHO, molhadoEm, setLmb: v => lmb = v, PE, EMP, T: () => T, CAIDOS };
  // etapa 3 usa os mesmos produtos (o cliente tira da prateleira, o caixa passa no leitor)
  A.E2 = { cop, tinfo, pegavelK, cxK, grade, GX0, GY0, GS, GW, GH, acima, abaixo, VAGA, vagaDe, PROD, novoProduto, soltaFixa, posDe, m4De, deM4, sondaPerto, raioCaixa, gripProd, poseNaMao, curlDe, poloMao, tocar, somPega, somPoe, MAO, maoLivre, lanternaFora, lanternaVolta, chegaPerto, agachaPara, nomeDe, tplPorNome, larga, get SACO() { return SACO }, get PANO() { return PANO }, get EMP() { return EMP }, get CAR_() { return CAR_ } };
  return {
    passo, depois, tecla, usar, botao, mouse, txtModo, reinicia, resumo, dados,
    get trava() { return !!RUB.st }, get carrega() { return !!(EMP.on || CAR_.on) }, get vel() { return S.ambas === 'esfregao' ? .62 : EMP.on ? .7 : CAR_.on ? .78 : SACO.mao ? .9 : 1 }, get semCorrer() { return !!(S.ambas || EMP.on || CAR_.on) }, molhado: () => molhadoEm(P.x - fw.x * .18, P.y - fw.y * .18) > .3, get semMira() { return !!mira.tipo || EMP.on || CAR_.on || !!RUB.st },
  };
}
