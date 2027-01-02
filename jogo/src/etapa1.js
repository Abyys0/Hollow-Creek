// etapa 1 do roteiro: "maos". olhar e interagir; pegar, usar e largar; cartao de ponto e relogio de ponto; prancheta com as tarefas;
// horario do turno (20 min reais = 6 h de loja); caixa do estoque para o corredor 3; fim do turno; apelido, cracha em quatro faixas e habitos
// tudo em coordenadas do blender (x, y, z para cima). B2T leva para o three (x, z, -y)
import * as THREE from 'three';
import * as SH from './shaders.js';
import { criaEtapa2 } from './etapa2.js';
import { criaEtapa3 } from './etapa3.js';
import fElite from '../node_modules/@fontsource/special-elite/files/special-elite-latin-400-normal.woff2';
import fGrace from '../node_modules/@fontsource/covered-by-your-grace/files/covered-by-your-grace-latin-400-normal.woff2';
import fReenie from '../node_modules/@fontsource/reenie-beanie/files/reenie-beanie-latin-400-normal.woff2';
import fOsw from '../node_modules/@fontsource/oswald/files/oswald-latin-500-normal.woff2';
import fOsw7 from '../node_modules/@fontsource/oswald/files/oswald-latin-700-normal.woff2';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z), u = v => ({ value: v });
const cl = (x, a, b) => Math.max(a, Math.min(b, x)), ss = (a, b, x) => { x = cl((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x) }, dec = (k, dt) => 1 - Math.exp(-dt * k);
const lerp = (a, b, t) => a + (b - a) * t;
const F = .15;
const ARMAZ = 'hc24.etapa1';

export async function criaEtapa1(o) {
  const { H, ext, her, TX, G, zones, mk, NILC, P, key, cam, CM, CMd, doors, getA, ctl, look, ground } = o;
  const I = H.etapa1; if (!I || !ext.OBJ) return null;
  // ---------------------------------------------------------------- fontes
  for (const [n, b, w] of [['HC Elite', fElite, 400], ['HC Grafite', fGrace, 400], ['HC Patrao', fReenie, 400], ['HC Oswald', fOsw, 500], ['HC Oswald', fOsw7, 700]]) {
    try { const f = new FontFace(n, b, { weight: String(w) }); await f.load(); document.fonts.add(f) } catch (e) { console.warn('fonte', n, e) }
  }
  const B2T = ext.B2T;
  // ---------------------------------------------------------------- materiais (cada objeto tem o seu, para poder acender o realce)
  const G2 = {};  // ganchos que a etapa 2 preenche
  const MT = ext.MT;
  function matE(m, real, tex, extra = {}) {
    const d = { REALCE: 1 };
    if (['aco', 'latao', 'cromo', 'aluminio', 'cobre'].includes(m)) d.CROMO = 1; else if (['fio', 'esmalte', 'pvc', 'borr', 'espuma', 'madeira'].includes(m)) d.DETALHE = 1;
    const un = { uMt: u(new THREE.Vector4(...(MT[m] || [.5, 0, 0, 0]))), uEm: u(V3(0, 0, 0)), uPk: u(0), eP: u(NILC), uSeta: u(0), det: u(TX.det), detn: u(TX.detn), uRealce: real || u(0) };
    if (tex) { un.map = u(tex); d.MAPA = 1; if (extra.recorte) d.RECORTE = '.5' }
    return mk(SH.CVS, SH.CFS, un, { defines: d });
  }
  // quadrado de textura no plano xy local (normal +z), w x h, centrado
  function plano(w, h, cor = [228, 224, 214], ao = 1, n = 1) {
    const g = new THREE.BufferGeometry(), P_ = [], U = [], N = [], C = [], ix = [];
    for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) { const a = i / n, b = j / n; P_.push((a - .5) * w, (b - .5) * h, 0); U.push(a, b); N.push(0, 0, 127, Math.round(ao * 127)); C.push(...cor, 255) }
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const k = j * (n + 1) + i; ix.push(k, k + 1, k + n + 2, k, k + n + 2, k + n + 1) }
    g.setAttribute('position', new THREE.Float32BufferAttribute(P_, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
    g.setAttribute('aN', new THREE.BufferAttribute(new Int8Array(N), 4, true)); g.setAttribute('aC', new THREE.BufferAttribute(new Uint8Array(C), 4, true)); g.setIndex(ix); g.computeBoundingSphere(); return g;
  }
  function disco(r, seg = 48) {
    const g = new THREE.BufferGeometry(), P_ = [0, 0, 0], U = [.5, .5], N = [0, 0, 127, 127], C = [255, 255, 255, 255], ix = [];
    for (let i = 0; i <= seg; i++) { const t = i / seg * Math.PI * 2; P_.push(Math.cos(t) * r, Math.sin(t) * r, 0); U.push(.5 + .5 * Math.cos(t), .5 + .5 * Math.sin(t)); N.push(0, 0, 127, 127); C.push(255, 255, 255, 255); if (i) ix.push(0, i, i + 1) }
    g.setAttribute('position', new THREE.Float32BufferAttribute(P_, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
    g.setAttribute('aN', new THREE.BufferAttribute(new Int8Array(N), 4, true)); g.setAttribute('aC', new THREE.BufferAttribute(new Uint8Array(C), 4, true)); g.setIndex(ix); g.computeBoundingSphere(); return g;
  }
  function canvasTex(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.flipY = true; return { c, x: c.getContext('2d'), t } }
  // objeto que se move: grupo com as malhas do pacote + pecas extras (texturas)
  const todos = [];
  function objeto(nome, partes = []) {
    const R = u(0), g = new THREE.Group(); g.matrixAutoUpdate = false; zones.int.add(g);
    for (const p of ext.OBJ[nome] || []) { const m = new THREE.Mesh(p.g, matE(p.m, R)); m.matrixAutoUpdate = false; m.frustumCulled = false; g.add(m) }
    const ob = { nome, g, R, M: new THREE.Matrix4(), partes: [], real: 0, alvoReal: 0 };
    for (const q of partes) addParte(ob, q);
    todos.push(ob); return ob;
  }
  function addParte(ob, q) { const m = new THREE.Mesh(q.geo, matE(q.mat || 'papel', ob.R, q.tex, { recorte: q.recorte })); m.matrixAutoUpdate = false; m.frustumCulled = false; m.userData.L = q.L || new THREE.Matrix4(); ob.g.add(m); ob.partes.push(m); return m }
  const _m = new THREE.Matrix4(), _m2 = new THREE.Matrix4(), _v = V3(0, 0, 0), _v2 = V3(0, 0, 0), _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _s = V3(1, 1, 1);
  function aplica(ob) { ob.g.matrix.copy(B2T).multiply(ob.M); for (const m of ob.g.children) m.matrix.copy(m.userData.L || _m.identity()); ob.g.matrixWorldNeedsUpdate = true }
  for (const ob of []) aplica(ob);
  // matriz a partir de posicao e eixos (x, y, z = colunas)
  const mb = (p, x, y, z, o = new THREE.Matrix4()) => o.makeBasis(x, y, z).setPosition(p);
  const ori = (p, yv, zv, o) => { const z = zv.clone().normalize(), x = V3(0, 0, 0).crossVectors(yv, z).normalize(), y = V3(0, 0, 0).crossVectors(z, x); return mb(p, x, y, z, o) };
  function mistura(A, B, t, o) { const pa = V3(0, 0, 0), pb = V3(0, 0, 0), qa = new THREE.Quaternion(), qb = new THREE.Quaternion(); A.decompose(pa, qa, _s); B.decompose(pb, qb, _s); pa.lerp(pb, t); qa.slerp(qb, t); return (o || new THREE.Matrix4()).compose(pa, qa, V3(1, 1, 1)) }

  // ---------------------------------------------------------------- estado salvo (apelido e habitos)
  let salvo = {}; try { salvo = JSON.parse(localStorage.getItem(ARMAZ) || '{}') } catch (e) { salvo = {} }
  const grava = () => { try { localStorage.setItem(ARMAZ, JSON.stringify(salvo)) } catch (e) { } };

  // ---------------------------------------------------------------- texturas desenhadas
  const PAPEL = (x, w, h, base, seed, sujo = .5) => {
    x.fillStyle = base; x.fillRect(0, 0, w, h); let s = seed * 9301 + 49297; const R = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(${R() < .5 ? '90,70,40' : '255,250,235'},${.025 + R() * .04})`; const r = 1 + R() * 3; x.fillRect(R() * w, R() * h, r, r) }
    const g = x.createRadialGradient(w / 2, h / 2, Math.min(w, h) * .2, w / 2, h / 2, Math.max(w, h) * .75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(90,60,20,${.18 * sujo})`); x.fillStyle = g; x.fillRect(0, 0, w, h);
    return R;
  };
  const DIAS = ['SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB', 'DOM'];
  const fmt = m => { m = Math.floor(((m % 1440) + 1440) % 1440); return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0') };
  // cartao de ponto: 512 x 1114 (8,5 x 18,5 cm)
  function desenhaCartao(T, c) {
    const x = T.x, w = T.c.width, h = T.c.height;
    const R = PAPEL(x, w, h, c.papel || '#e9dfc2', c.seed || 1, c.velho ? 1.6 : .6);
    if (c.velho) { x.fillStyle = 'rgba(150,110,40,.18)'; x.fillRect(0, 0, w, h); for (let i = 0; i < 7; i++) { x.fillStyle = `rgba(110,70,20,${.05 + R() * .08})`; x.beginPath(); x.ellipse(R() * w, R() * h, 20 + R() * 70, 14 + R() * 50, R() * 3, 0, 7); x.fill() } }
    const ink = c.velho ? 'rgba(60,50,40,.75)' : '#3b2f2a', azul = c.velho ? 'rgba(40,60,90,.55)' : '#29426a';
    x.fillStyle = ink; x.font = '700 40px "HC Oswald"'; x.textAlign = 'center'; x.fillText('CARTÃO DE PONTO', w / 2, 62);
    x.font = '500 22px "HC Oswald"'; x.fillText('HOLLOW CREEK 24H · GAS & GROCERY', w / 2, 94);
    x.textAlign = 'left'; x.font = '500 24px "HC Oswald"'; x.fillText('Nº', 28, 148); x.fillText('NOME', 28, 204); x.fillText('SEMANA ATÉ', 28, 258);
    x.strokeStyle = ink; x.lineWidth = 2; for (const [y, a] of [[152, 70], [208, 104], [262, 170]]) { x.beginPath(); x.moveTo(a, y); x.lineTo(w - 28, y); x.stroke() }
    x.font = '30px "HC Elite"'; x.fillStyle = '#26211e'; x.fillText(c.num || '', 76, 146); x.fillText(c.semana || '', 176, 256);
    if (c.nome) { if (c.mao) { x.font = '52px "HC Grafite"'; x.fillStyle = 'rgba(60,60,64,.88)'; x.fillText(c.nome, 112, 204) } else { x.font = '30px "HC Elite"'; x.fillText(c.nome, 112, 200) } }
    // tabela
    const y0 = 300, rh = 92, cx = [28, 130, 318, w - 28];
    x.lineWidth = 2.5; x.strokeRect(cx[0], y0, cx[3] - cx[0], rh * 7 + 52);
    x.font = '500 24px "HC Oswald"'; x.textAlign = 'center'; x.fillText('DIA', (cx[0] + cx[1]) / 2, y0 + 36); x.fillText('ENTRADA', (cx[1] + cx[2]) / 2, y0 + 36); x.fillText('SAÍDA', (cx[2] + cx[3]) / 2, y0 + 36);
    x.beginPath(); x.moveTo(cx[0], y0 + 52); x.lineTo(cx[3], y0 + 52); for (const a of [cx[1], cx[2]]) { x.moveTo(a, y0); x.lineTo(a, y0 + rh * 7 + 52) } x.stroke();
    x.lineWidth = 1.2; for (let i = 1; i < 7; i++) { x.beginPath(); x.moveTo(cx[0], y0 + 52 + i * rh); x.lineTo(cx[3], y0 + 52 + i * rh); x.stroke() }
    x.font = '500 26px "HC Oswald"'; for (let i = 0; i < 7; i++) x.fillText(DIAS[i], (cx[0] + cx[1]) / 2, y0 + 52 + i * rh + 56);
    // carimbos: tinta roxa do relogio (vermelha quando atrasado)
    for (const e of c.reg || []) {
      const yy = y0 + 52 + e.d * rh + 60;
      for (const [k, v] of [['e', e.e], ['s', e.s]]) {
        if (v == null) continue; const xx = k === 'e' ? (cx[1] + cx[2]) / 2 : (cx[2] + cx[3]) / 2;
        x.save(); x.translate(xx + (R() - .5) * 8, yy + (R() - .5) * 6); x.rotate((R() - .5) * .03);
        const tinta = (k === 'e' ? e.ev : e.sv) ? 'rgba(170,30,34,' : 'rgba(78,44,110,'; x.font = '31px "HC Elite"'; x.fillStyle = tinta + (c.velho ? .45 : .82) + ')';
        x.fillText(DIAS[e.d].slice(0, 2) + ' ' + v, 0, 0); x.fillStyle = tinta + '.10)'; x.fillText(DIAS[e.d].slice(0, 2) + ' ' + v, 1.5, 1); x.restore();
        if (e.raspado && k === 's') { x.save(); x.strokeStyle = 'rgba(235,225,200,.95)'; x.lineWidth = 3; for (let i = 0; i < 40; i++) { const a = xx - 80 + R() * 160, b = yy - 34 + R() * 44; x.beginPath(); x.moveTo(a, b); x.lineTo(a + 6 + R() * 22, b + (R() - .5) * 6); x.stroke() } x.fillStyle = 'rgba(200,185,150,.45)'; x.fillRect(xx - 84, yy - 36, 168, 48); x.restore() }
      }
    }
    x.textAlign = 'left'; x.font = '500 22px "HC Oswald"'; x.fillStyle = ink; x.fillText('TOTAL DE HORAS', 28, h - 86); x.beginPath(); x.moveTo(214, h - 90); x.lineTo(w - 28, h - 90); x.stroke();
    x.font = '18px "HC Elite"'; x.fillText('Bata o ponto na entrada e na saída. Cartão rasurado não vale.', 28, h - 42);
    if (c.obs) { x.font = '34px "HC Grafite"'; x.fillStyle = azul; x.save(); x.translate(250, h - 140); x.rotate(-.06); x.fillText(c.obs, 0, 0); x.restore() }
    // furinhos e dobra
    x.fillStyle = 'rgba(40,30,20,.35)'; x.beginPath(); x.arc(w / 2, 18, 7, 0, 7); x.fill();
    T.t.needsUpdate = true;
  }
  function desenhaVerso(T, seed, velho) { const x = T.x, w = T.c.width, h = T.c.height; PAPEL(x, w, h, '#e3d8ba', seed, velho ? 1.6 : .7); x.fillStyle = 'rgba(70,58,46,.55)'; x.font = '700 30px "HC Oswald"'; x.textAlign = 'center'; x.fillText('2ª SEMANA', w / 2, 60); x.lineWidth = 1.5; x.strokeStyle = 'rgba(70,58,46,.4)'; x.strokeRect(28, 90, w - 56, h - 180); if (velho) { x.fillStyle = 'rgba(120,80,30,.16)'; x.fillRect(0, 0, w, h) } T.t.needsUpdate = true }

  // ---------------------------------------------------------------- pessoas e cartoes
  const CW = .085, CH = .185;
  const geoC = plano(CW, CH), geoV = plano(CW, CH);
  const PESS = [
    { id: 'walker', rot: 'Walker', nome: 'WALKER', num: '001', semana: '16/09/1979', velho: true, papel: '#d8c393', seed: 3, onde: 'folga', bolso: 0, reg: [{ d: 0, e: '23:59', s: '06:00' }, { d: 1, e: '23:58', s: '06:00' }, { d: 2, e: '23:59', s: '06:01' }, { d: 3, e: '23:57', s: '--:--', raspado: true }] },
    { id: 'daniel', rot: 'Daniel Holt', nome: 'DANIEL HOLT', num: '187', semana: '27/10/1991', papel: '#e2d6b4', seed: 7, onde: 'folga', bolso: 2, reg: [{ d: 0, e: '23:56', s: '06:03' }, { d: 1, e: '00:12', ev: true, s: '06:00' }, { d: 4, e: '23:58' }], obs: 'rádio do carro?' },
    { id: 'mary', rot: 'Mary Ann', nome: 'MARY ANN COLE', num: '402', semana: '06/11/1994', papel: '#ebe1c4', seed: 11, onde: 'servico', bolso: 4, reg: [{ d: 0, e: '23:57', s: '06:02' }, { d: 1, e: '23:58', s: '06:01' }, { d: 2, e: '23:58' }] },
    { id: 'jog', nome: '', num: '411', semana: '20/11/1994', papel: '#efe6cb', seed: 19, onde: 'folga', bolso: 3, reg: [], mao: true },
  ];
  const RACK = { folga: I.rack_folga, servico: I.rack_servico };
  const ocup = { folga: [0, 0, 0, 0, 0], servico: [0, 0, 0, 0, 0] };
  for (const p of PESS) {
    p.tx = canvasTex(512, 1114); p.tv = canvasTex(256, 557);
    const Lf = new THREE.Matrix4().makeTranslation(0, 0, .0003), Lb = new THREE.Matrix4().makeRotationY(Math.PI).setPosition(0, 0, -.0003);
    p.ob = objeto('', [{ geo: geoC, tex: p.tx.t, L: Lf, mat: 'papel' }, { geo: geoV, tex: p.tv.t, L: Lb, mat: 'papel' }]);
    desenhaCartao(p.tx, p); desenhaVerso(p.tv, p.seed, p.velho); ocup[p.onde][p.bolso] = p;
  }
  const jog = PESS[3];
  // pose do cartao parado no bolso do porta-cartoes: em pe, encostado, com o pe dentro do bolso
  function poseBolso(rk, k, o) {
    const b = RACK[rk].bolsos[k], p = V3(b.p[0] + .0008, b.p[1], b.p[2] + CH / 2);
    // frente do cartao para +x (corredor), topo para cima, levemente inclinado para a parede
    return ori(p, V3(-.012, 0, 1), V3(1, 0, .012), o);
  }
  for (const p of PESS) { poseBolso(p.onde, p.bolso, p.ob.M); aplica(p.ob) }

  // ---------------------------------------------------------------- relogio de ponto: mostrador, plaqueta, ponteiros, cabecalhos
  const RP = I.relogio_ponto, RL = I.relogio_loja, PT = I.ponto;
  const dial = canvasTex(512, 512);
  {
    const x = dial.x; x.fillStyle = '#ece6d6'; x.fillRect(0, 0, 512, 512); const c = 256;
    const g = x.createRadialGradient(c, c, 60, c, c, 256); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(80,60,30,.22)'); x.fillStyle = g; x.fillRect(0, 0, 512, 512);
    x.strokeStyle = '#1d1b19'; for (let i = 0; i < 60; i++) { const a = i / 60 * Math.PI * 2, r0 = i % 5 ? 232 : 214; x.lineWidth = i % 5 ? 3 : 8; x.beginPath(); x.moveTo(c + Math.sin(a) * r0, c - Math.cos(a) * r0); x.lineTo(c + Math.sin(a) * 246, c - Math.cos(a) * 246); x.stroke() }
    x.fillStyle = '#1d1b19'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '700 50px "HC Oswald"';
    for (let i = 1; i <= 12; i++) { const a = i / 12 * Math.PI * 2; x.fillText(String(i), c + Math.sin(a) * 178, c - Math.cos(a) * 178 + 2) }
    x.font = '500 22px "HC Oswald"'; x.fillStyle = '#9a2420'; for (let i = 13; i <= 24; i++) { const a = (i - 12) / 12 * Math.PI * 2; x.fillText(String(i === 24 ? '00' : i), c + Math.sin(a) * 128, c - Math.cos(a) * 128) }
    x.fillStyle = '#3a3532'; x.font = '500 20px "HC Oswald"'; x.fillText('KEYSTONE', c, c + 70); x.font = '14px "HC Elite"'; x.fillText('TIME RECORDER CO.', c, c + 94);
    dial.t.needsUpdate = true;
  }
  const placa = canvasTex(512, 76);
  { const x = placa.x; const g = x.createLinearGradient(0, 0, 0, 76); g.addColorStop(0, '#c9c4b8'); g.addColorStop(.5, '#f1efe8'); g.addColorStop(1, '#a8a398'); x.fillStyle = g; x.fillRect(0, 0, 512, 76); x.fillStyle = '#1e2a3a'; x.fillRect(6, 6, 500, 64); x.fillStyle = '#e8dcb8'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '700 34px "HC Oswald"'; x.fillText('K E Y S T O N E', 256, 30); x.font = '500 16px "HC Oswald"'; x.fillText('ENTRADA  ·  SAÍDA', 256, 56); placa.t.needsUpdate = true }
  const relPonto = objeto('', []);
  {
    const c = V3(...I.ponto_mostrador.c), n = V3(...I.ponto_mostrador.n);
    addParte(relPonto, { geo: disco(I.ponto_mostrador.r), tex: dial.t, mat: 'plast', L: ori(c, V3(0, 0, 1), n) });
    const pc = V3(...I.ponto_placa.c); addParte(relPonto, { geo: plano(I.ponto_placa.w, I.ponto_placa.h), tex: placa.t, mat: 'plast', L: ori(pc, V3(0, 0, 1), V3(1, 0, 0)) });
    for (const rk of ['folga', 'servico']) {
      const t = canvasTex(256, 96), x = t.x; x.fillStyle = '#d9d2bf'; x.fillRect(0, 0, 256, 96); x.strokeStyle = '#2a2a26'; x.lineWidth = 4; x.strokeRect(5, 5, 246, 86); x.fillStyle = '#262420'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '700 36px "HC Oswald"'; x.fillText(rk === 'folga' ? 'DE FOLGA' : 'EM SERVIÇO', 128, 50); t.t.needsUpdate = true;
      const cc = V3(...RACK[rk].cab); cc.x += .0015; addParte(relPonto, { geo: plano(.118, .044), tex: t.t, mat: 'papel', L: ori(cc, V3(0, 0, 1), V3(1, 0, 0)) });
    }
    relPonto.M.identity(); aplica(relPonto);
  }
  // matriz base do ponteiro: x = direita no mostrador, z = para cima, y = para dentro (contra a frente)
  function baseMostrador(R0, esc) {
    const p = V3(...R0.p), f = V3(...R0.frente).normalize(), up = V3(0, 0, 1);
    // x = da esquerda para a direita de quem olha; y = -frente; z = cima
    const y = f.clone().negate(), x = V3(0, 0, 0).crossVectors(y, up).normalize();
    return { p, x, y, z: up, esc };
  }
  const MOST = [baseMostrador(RL, RL.esc), baseMostrador(RP, RP.esc)];
  MOST[0].ob = ['horaB', 'minutoB', 'segundo'].map(n => objeto(n)); MOST[1].ob = ['hora', 'minuto', 'segundo'].map(n => objeto(n));
  function poePonteiros(m, hh, mm, sg) {
    const angs = [(hh % 12 + mm / 60) / 12, (mm % 60) / 60, sg / 60];
    m.ob.forEach((ob, i) => {
      const a = angs[i] * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
      // gira em torno do eixo y (normal do mostrador): +z vai para a direita (x) no sentido horario
      const X = m.x.clone().multiplyScalar(c).addScaledVector(m.z, -s), Z = m.z.clone().multiplyScalar(c).addScaledVector(m.x, s);
      const p = m.p.clone().addScaledVector(m.y, -(i * .0016 + .0008) * m.esc);
      mb(p, X.multiplyScalar(m.esc), m.y.clone().multiplyScalar(m.esc), Z.multiplyScalar(m.esc), ob.M); aplica(ob);
    });
  }

  // ---------------------------------------------------------------- prancheta e folha de tarefas
  const PQ = I.prancheta;
  const folha = canvasTex(1024, 1320);
  const TAREFAS = [
    { id: 'ponto', curto: 'ponto de entrada', txt: 'Bater o ponto na entrada.' },
    { id: 'regras', curto: 'folha de regras lida', txt: 'Ler a folha de regras do corredor dos fundos.' },
    { id: 'repor', curto: 'corredor 3 reposto', txt: 'Repor o corredor 3. A lista está atrás desta folha.' },
    { id: 'salao', curto: 'pano no salão', txt: 'Passar o pano no salão, dos fundos até a entrada.' },
    { id: 'vidros', curto: 'vidros das geladeiras', txt: 'Limpar os vidros das geladeiras.' },
    { id: 'banheiro', curto: 'banheiro limpo', txt: 'Banheiro: pia e chão.' },
    { id: 'lixo', curto: 'lixo na caçamba', txt: 'Lixo do salão para a caçamba dos fundos.' },
    { id: 'saida', curto: 'ponto de saída', txt: 'Bater o ponto na saída. Às 6h, nem antes, nem depois.' },
  ];
  const feito = {}, ordem = []; let pagina = 0;
  function desenhaFolha() {
    if (pagina === 1 && G2.folha2) { G2.folha2(folha.x, PAPEL); folha.t.needsUpdate = true; return }
    const x = folha.x, w = 1024, h = 1320; const R = PAPEL(x, w, h, '#f1ead6', 5, .5);
    x.fillStyle = '#2a2622'; x.textAlign = 'left'; x.font = '44px "HC Elite"'; x.fillText('HOLLOW CREEK 24H', 80, 150); x.font = '30px "HC Elite"'; x.fillText('GAS & GROCERY  ·  RT. 9', 80, 194);
    // folha cheia (etapa 2): tudo mais junto para caber
    const cp = TAREFAS.length > 4, FS = cp ? 27 : 31, LH = cp ? 36 : 44, GAP = cp ? 42 : 84, CB = cp ? 32 : 40;
    x.font = (cp ? 31 : 34) + 'px "HC Elite"'; x.fillText('TURNO DA NOITE  —  NOITE 1', 80, cp ? 252 : 270); x.fillText('SEGUNDA, 14 DE NOVEMBRO DE 1994', 80, cp ? 292 : 316);
    const yf = cp ? 360 : 392; x.font = (cp ? 30 : 32) + 'px "HC Elite"'; x.fillText('Funcionário:', 80, yf); x.strokeStyle = '#2a2622'; x.lineWidth = 2; x.beginPath(); x.moveTo(cp ? 296 : 310, yf + 6); x.lineTo(944, yf + 6); x.stroke();
    if (salvo.apelido) { x.font = (cp ? 58 : 64) + 'px "HC Grafite"'; x.fillStyle = 'rgba(58,58,62,.9)'; x.fillText(salvo.apelido, cp ? 316 : 330, yf) }
    x.fillStyle = '#2a2622'; x.font = (cp ? 30 : 32) + 'px "HC Elite"'; x.fillText('Tarefas de hoje:', 80, cp ? 436 : 480);
    let y = cp ? 500 : 556;
    for (let i = 0; i < TAREFAS.length; i++) {
      const t = TAREFAS[i]; x.strokeStyle = '#2a2622'; x.lineWidth = 3; x.strokeRect(86, y - CB + 6, CB, CB);
      x.fillStyle = '#2a2622'; x.font = FS + 'px "HC Elite"';
      // quebra de linha
      const pal = t.txt.split(' '); let ln = '', yy = y, n = 0;
      for (const p of pal) { const tt = ln ? ln + ' ' + p : p; if (x.measureText(tt).width > 760 && ln) { x.fillText(ln, 140, yy); ln = p; yy += LH; n++ } else ln = tt } x.fillText(ln, 140, yy);
      if (feito[t.id]) {
        const k = CB / 40; x.save(); x.strokeStyle = 'rgba(62,62,66,.88)'; x.lineWidth = 7 * k; x.lineCap = 'round'; x.beginPath(); x.moveTo(90, y - 14 * k); x.quadraticCurveTo(90 + 10 * k, y - 2 * k, 90 + 16 * k, y + 6 * k); x.quadraticCurveTo(90 + 32 * k, y - 30 * k, 90 + 56 * k, y - 58 * k); x.stroke();
        x.font = (cp ? 34 : 38) + 'px "HC Grafite"'; x.fillStyle = 'rgba(70,70,74,.8)'; x.fillText(fmt(feito[t.id]), 860, y); x.restore();
      }
      y = yy + GAP + (cp ? 0 : 0);
    }
    x.fillStyle = '#2a2622'; x.font = (cp ? 26 : 29) + 'px "HC Elite"'; y += cp ? 6 : 10;
    for (const l of cp ? ['Ninguém sai antes das seis. A loja não fecha.', 'O cartão fica no relógio. A prancheta volta para o gancho.'] : ['Ninguém sai antes das seis. A loja não fecha.', 'O cartão fica no relógio. A prancheta volta', 'para o gancho.']) { x.fillText(l, 80, y); y += cp ? 36 : 42 }
    x.font = (cp ? 70 : 78) + 'px "HC Patrao"'; x.fillStyle = 'rgba(28,36,100,.92)'; x.fillText('— O Patrão', 560, y + (cp ? 52 : 70));
    // marca de grampo e de dedo
    x.fillStyle = 'rgba(60,60,60,.5)'; x.fillRect(470, 30, 84, 5); x.fillStyle = 'rgba(90,70,40,.06)'; x.beginPath(); x.ellipse(880, 1180, 70, 90, .4, 0, 7); x.fill();
    folha.t.needsUpdate = true;
  }
  const fc = PQ.folha;
  const prancheta = objeto('prancheta', [{ geo: plano(fc.w, fc.h, [255, 255, 255], 1, 2), tex: folha.t, mat: 'papel', L: new THREE.Matrix4().makeTranslation(...fc.c) }]);
  desenhaFolha();
  // pendurada no gancho: o furo da argola no gancho, a folha virada para o corredor
  const GAN = V3(...I.gancho.p);
  function posePendurada(o) {
    const furo = V3(...PQ.furo); const M = ori(V3(0, 0, 0), V3(0, 0, 1), V3(1, 0, .085), o || new THREE.Matrix4());
    // M leva local para mundo sem translacao; posicao = gancho - M*furo
    const f = furo.clone().applyMatrix4(M); M.setPosition(GAN.x - f.x + .004, GAN.y - f.y, GAN.z - f.z); return M;
  }
  posePendurada(prancheta.M); aplica(prancheta);

  // ---------------------------------------------------------------- caixas de papelao do estoque (etapa 2: varias, cada uma com a sua etiqueta; as abas abrem)
  const CX = I.caixa, C2 = H.etapa2 && H.etapa2.caixa2, temAbas = !!(C2 && ext.OBJ.cx_corpo);
  const lado = canvasTex(256, 150);
  {
    const y = lado.x; y.fillStyle = 'rgba(0,0,0,0)'; y.clearRect(0, 0, 256, 150); y.fillStyle = 'rgba(40,24,14,.82)'; y.textAlign = 'center'; y.font = '700 30px "HC Oswald"'; y.fillText('ESTE LADO', 128, 44); y.fillText('PARA CIMA', 128, 80);
    for (const ax of [74, 182]) { y.beginPath(); y.moveTo(ax, 96); y.lineTo(ax - 22, 124); y.lineTo(ax - 8, 124); y.lineTo(ax - 8, 146); y.lineTo(ax + 8, 146); y.lineTo(ax + 8, 124); y.lineTo(ax + 22, 124); y.closePath(); y.fill() } lado.t.needsUpdate = true;
  }
  function desenhaEtiqueta(x, d) {
    PAPEL(x, 512, 333, '#f3efe4', 23 + (d.semente || 0), .3); x.strokeStyle = '#1b1b1b'; x.lineWidth = 5; x.strokeRect(8, 8, 496, 317); x.fillStyle = '#1b1b1b'; x.textAlign = 'left';
    x.font = '700 30px "HC Oswald"'; x.fillText('HOLLOW CREEK 24H · ESTOQUE', 24, 48); x.fillRect(8, 62, 496, 4);
    x.font = '700 96px "HC Oswald"'; x.fillText('CORREDOR ' + d.corredor, 24, 160); x.font = '500 34px "HC Oswald"';
    let t = d.linha; while (x.measureText(t).width > 466 && x.font.indexOf('22px') < 0) { const n = parseInt(x.font.match(/(\d+)px/)[1]) - 2; x.font = `500 ${n}px "HC Oswald"`; if (n <= 22) break } x.fillText(t, 24, 212);
    x.font = '26px "HC Elite"'; x.fillText('LOTE ' + (d.lote || '11-94') + '  ·  CONFERIDO:', 24, 268); x.font = '46px "HC Patrao"'; x.fillStyle = 'rgba(28,36,100,.9)'; x.fillText(d.conf || 'R.', 380, 272);
    for (let i = 0; i < 34; i++) { x.fillStyle = '#1b1b1b'; const ww = 2 + ((i + (d.semente || 0)) * 7 % 5); x.fillRect(24 + i * 9, 290, ww, 26) }
  }
  const caixaChao = (x, y, yaw, o, z = F) => (o || new THREE.Matrix4()).makeRotationZ(yaw).setPosition(x, y, z);
  // abas: 0 fechada, 1 aberta (as compridas abrem primeiro, depois as curtas)
  const _rx = new THREE.Matrix4(), _rz = new THREE.Matrix4();
  function poeAbas(ob, a) {
    if (!ob.abas) return; ob.aberta = a; const W = C2.w, D = C2.d, Hh = C2.h, E = C2.esp, aL = ss(0, .6, a), aC = ss(.35, 1, a);
    for (const f of ob.abas) {
      const H_ = f.L || (f.L = new THREE.Matrix4());
      if (f.k === 0) H_.makeTranslation(0, -D / 2 + .0015, Hh - .0015).multiply(_rx.makeRotationX(aL * (Math.PI - .42)));
      else if (f.k === 1) H_.makeTranslation(0, D / 2 - .0015, Hh - .0015).multiply(_rz.makeRotationZ(Math.PI)).multiply(_rx.makeRotationX(aL * (Math.PI - .50)));
      else if (f.k === 2) H_.makeTranslation(-W / 2 + E, 0, Hh - .0045).multiply(_rz.makeRotationZ(-Math.PI / 2)).multiply(_rx.makeRotationX(aC * (Math.PI - .62)));
      else H_.makeTranslation(W / 2 - E, 0, Hh - .0045).multiply(_rz.makeRotationZ(Math.PI / 2)).multiply(_rx.makeRotationX(aC * (Math.PI - .56)));
      for (const m of f.ms) m.userData.L = H_;
    }
    aplica(ob);
  }
  const CAIXAS = [];
  function novaCaixa(d) {
    const ob = objeto(temAbas ? 'cx_corpo' : 'caixa', []); ob.d = d; ob.id = 'cx' + CAIXAS.length; ob.aberta = 0; ob.sob = null; ob.topo = null; ob.carrinho = null;
    const etq = canvasTex(512, 333); desenhaEtiqueta(etq.x, d); etq.t.needsUpdate = true; ob.etq = etq;
    for (const e of CX.etiqueta) addParte(ob, { geo: plano(e.w, e.h), tex: etq.t, mat: 'papel', L: ori(V3(...e.c), V3(0, 0, 1), V3(...e.n)) });
    for (const e of CX.lado) addParte(ob, { geo: plano(e.w, e.h), tex: lado.t, mat: 'papelao', L: ori(V3(...e.c), V3(0, 0, 1), V3(...e.n)), recorte: true });
    if (temAbas) { ob.abas = []; for (const [nome, k] of [['cx_abaL', 0], ['cx_abaL', 1], ['cx_abaC', 2], ['cx_abaC', 3]]) ob.abas.push({ k, ms: ext.OBJ[nome].map(p => addParte(ob, { geo: p.g, mat: p.m })) }) }
    ob.ini = { ...d.onde }; CAIXAS.push(ob); return ob;
  }
  // as caixas: a do corredor 3 da etapa 1 continua a primeira (mesmo lugar)
  // corredor 3: as que repoem; as outras sao de outros corredores (achar a certa pela etiqueta)
  const PI2 = Math.PI / 2;
  const DEFCX = [
    { corredor: 3, linha: 'SOPAS E ENLATADOS · 24 UN', tipo: 'k1', n: 24, onde: { x: -.25, y: 21.72, yaw: PI2 + .07 }, conf: 'R.' },
    { corredor: 3, linha: 'SOPAS E ENLATADOS · 24 UN', tipo: 'k1', n: 24, onde: { x: -.27, y: 21.24, yaw: PI2 - .04 }, conf: 'R.', semente: 3, lote: '11-94' },
    { corredor: 3, linha: 'CHILI FIREHOUSE · 24 UN', tipo: 'k2', n: 24, onde: { sobre: 1, giro: .05 }, conf: 'R.', semente: 5, lote: '10-94' },
    { corredor: 3, linha: 'FRUTAS EM CALDA · 24 UN', tipo: 'k3', n: 24, onde: { x: -.24, y: 22.20, yaw: PI2 + .03 }, conf: 'D.H.', semente: 7, lote: '11-94' },
    { corredor: 3, linha: 'TOMATE EM LATA · 18 UN', tipo: 'k4', n: 18, onde: { x: -.26, y: 20.76, yaw: PI2 - .06 }, conf: 'R.', semente: 9, lote: '09-94' },
    { corredor: 1, linha: 'BISCOITOS E SALGADINHOS · 12 UN', outro: true, onde: { sobre: 3, giro: -.04 }, conf: 'M.A.', semente: 11, lote: '11-94' },
    { corredor: 5, linha: 'PRODUTOS DE LIMPEZA · 6 UN', outro: true, onde: { x: -.86, y: 21.02, yaw: PI2 + .11 }, conf: 'R.', semente: 13, lote: '08-94' },
    { corredor: 2, linha: 'CAFÉ E MATINAIS · 12 UN', outro: true, onde: { sobre: 4, giro: .06 }, conf: 'D.H.', semente: 15, lote: '11-94' },
  ];
  for (const d of DEFCX) novaCaixa(d);
  let caixa = CAIXAS[0];
  const CX0 = DEFCX[0].onde;
  // posicao inicial de cada caixa (no chao ou em cima de outra)
  function caixaInicial(ob) {
    const w = ob.ini; ob.sob = null; ob.topo = null; ob.carrinho = null; poeAbas(ob, 0);
    if (w.sobre != null) { const b = CAIXAS[w.sobre]; ob.sob = b; b.topo = ob; ob.M.copy(b.M).multiply(new THREE.Matrix4().makeTranslation(0, 0, CX.h + .002)).multiply(new THREE.Matrix4().makeRotationZ(w.giro || 0)); ob.chao = null }
    else { caixaChao(w.x, w.y, w.yaw, ob.M); ob.chao = { x: w.x, y: w.y, yaw: w.yaw } }
    aplica(ob);
  }
  for (const ob of CAIXAS) if (ob.ini.sobre == null) caixaInicial(ob);
  for (const ob of CAIXAS) if (ob.ini.sobre != null) caixaInicial(ob);
  // mapa de colisao: a caixa no chao e o relogio de ponto viram obstaculo
  const { CX: CMX, cx0, cy0, CC } = CMd; const guardado = new Map();
  function marca(cx, cy, yaw, hw, hd, v, id) {
    const c = Math.cos(yaw), s = Math.sin(yaw), r = Math.hypot(hw, hd);
    const L = []; for (let y = cy - r; y <= cy + r; y += CC) for (let x = cx - r; x <= cx + r; x += CC) { const dx = x - cx, dy = y - cy, lx = c * dx + s * dy, ly = -s * dx + c * dy; if (Math.abs(lx) <= hw && Math.abs(ly) <= hd) { const i = Math.floor((y - cy0) / CC) * CMX + Math.floor((x - cx0) / CC); L.push([i, CM[i]]); if (CM[i] < v) CM[i] = v } }
    guardado.set(id, L);
  }
  function desmarca(id) { const L = guardado.get(id); if (!L) return; for (let k = L.length - 1; k >= 0; k--) CM[L[k][0]] = L[k][1]; guardado.delete(id) }
  const livre = (cx, cy, yaw, hw, hd) => { const c = Math.cos(yaw), s = Math.sin(yaw); for (let a = -1; a <= 1.001; a += .25) for (let b = -1; b <= 1.001; b += .25) { const lx = a * hw, ly = b * hd, x = cx + c * lx - s * ly, y = cy + s * lx + c * ly; const i = Math.floor((y - cy0) / CC) * CMX + Math.floor((x - cx0) / CC); if (CM[i]) return false } return true };
  marca(PT.p[0] + PT.D / 2, PT.p[1], 0, PT.D / 2 + .01, PT.W / 2, 2, 'ponto');
  for (const ob of CAIXAS) if (ob.chao) marca(ob.chao.x, ob.chao.y, ob.chao.yaw, CX.w / 2, CX.d / 2, 2, ob.id);

  // ---------------------------------------------------------------- cracha: apelido em quatro faixas de fita de rotular
  const ACS = TX.h_acess; let crachaBase = null;
  async function cracha(nome) {
    try {
      // a textura ja foi enviada para a placa e a imagem original fechada: decodifica de novo uma vez
      if (!crachaBase) crachaBase = await createImageBitmap(new Blob([o.blob('t:h_acess')], { type: 'image/webp' }), { imageOrientation: 'flipY', premultiplyAlpha: 'none', colorSpaceConversion: 'none' });
      const im = crachaBase; const W = im.width, Hh = im.height, k = W / 2048;
      const c = document.createElement('canvas'); c.width = W; c.height = Hh; const x = c.getContext('2d');
      x.drawImage(crachaBase, 0, 0);
      // a imagem ja vem invertida em y: desenha de cabeca para baixo
      x.save(); x.translate(0, Hh); x.scale(1, -1);
      const x0 = 391 * k, x1 = 1222 * k, y0 = 1759 * k, y1 = 1967 * k;
      x.fillStyle = 'rgb(226,221,206)'; x.fillRect(x0 - 6 * k, y0 - 6 * k, x1 - x0 + 12 * k, y1 - y0 + 12 * k);
      const N = (nome || '').toUpperCase(); const wT = x1 - x0, hT = (y1 - y0) * .78, yc = (y0 + y1) / 2;
      // texto inteiro numa fita, depois cortado em 4 pedacos com folga entre eles
      const fita = document.createElement('canvas'); fita.width = Math.ceil(wT); fita.height = Math.ceil(hT); const f = fita.getContext('2d');
      f.fillStyle = '#141518'; f.fillRect(0, 0, fita.width, fita.height); const gr = f.createLinearGradient(0, 0, 0, fita.height); gr.addColorStop(0, 'rgba(255,255,255,.10)'); gr.addColorStop(.12, 'rgba(255,255,255,0)'); gr.addColorStop(.88, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(255,255,255,.08)'); f.fillStyle = gr; f.fillRect(0, 0, fita.width, fita.height);
      let fs = hT * .62; f.font = `700 ${fs}px "HC Oswald"`; const sp = N.length > 1 ? Math.min(hT * .22, (wT * .86 - f.measureText(N).width) / (N.length - 1)) : 0; let tw = f.measureText(N).width + sp * (N.length - 1);
      if (tw > wT * .9) { fs *= wT * .9 / tw; f.font = `700 ${fs}px "HC Oswald"`; tw = wT * .9 }
      let cx = (wT - tw) / 2; f.textBaseline = 'middle';
      for (const ch of N) { f.fillStyle = 'rgba(0,0,0,.6)'; f.fillText(ch, cx + 2 * k, hT / 2 + 3 * k); f.fillStyle = 'rgba(236,236,230,.95)'; f.fillText(ch, cx, hT / 2); cx += f.measureText(ch).width + sp }
      const pw = wT / 4, gap = 9 * k; let s = 7;
      for (let i = 0; i < 4; i++) { s = (s * 9301 + 49297) % 233280; const r = (s / 233280 - .5); x.save(); x.translate(x0 + pw * i + pw / 2, yc + r * 6 * k); x.rotate(r * .035); x.fillStyle = 'rgba(0,0,0,.25)'; x.fillRect(-pw / 2 + gap / 2 + 2 * k, -hT / 2 + 3 * k, pw - gap, hT); x.drawImage(fita, pw * i + gap / 2, 0, pw - gap, hT, -pw / 2 + gap / 2, -hT / 2, pw - gap, hT); x.restore() }
      x.restore(); ACS.image = c; ACS.needsUpdate = true;
    } catch (e) { console.warn('cracha', e) }
  }
  if (salvo.apelido) { jog.nome = salvo.apelido; desenhaCartao(jog.tx, jog); cracha(salvo.apelido) }

  // ---------------------------------------------------------------- interface (mira, acao, avisos, nome, fim do turno)
  const css = document.createElement('style');
  css.textContent = `#e1-mira{position:fixed;left:50%;top:50%;width:6px;height:6px;margin:-3px 0 0 -3px;border-radius:50%;background:rgba(240,232,214,.85);box-shadow:0 0 4px rgba(0,0,0,.8);opacity:0;transition:opacity .25s,transform .25s;pointer-events:none;z-index:20}
#e1-mira.on{opacity:.9}#e1-mira.perto{transform:scale(1.5)}
#e1-acao{position:fixed;left:0;right:0;top:calc(50% + 34px);text-align:center;font:500 17px "HC Oswald",Oswald,sans-serif;letter-spacing:.06em;color:#efe6d2;text-shadow:0 1px 4px #000,0 0 12px rgba(0,0,0,.8);opacity:0;transition:opacity .2s;pointer-events:none;z-index:20}
#e1-acao.on{opacity:1}#e1-acao .k2{margin-left:22px}#e1-acao .k{display:inline-block;min-width:22px;padding:1px 6px;margin-right:9px;border:1px solid rgba(239,230,210,.75);border-radius:3px;font-weight:700;background:rgba(0,0,0,.35)}#e1-acao .off{opacity:.55}
#e1-aviso{position:fixed;left:0;right:0;bottom:12%;text-align:center;font:400 19px "HC Elite",monospace;color:#e8dcc0;text-shadow:0 1px 5px #000;opacity:0;transition:opacity .6s;pointer-events:none;z-index:20}#e1-aviso.on{opacity:1}
#e1-nome{position:fixed;inset:0;display:none;align-items:center;justify-content:center;background:rgba(0,0,0,.55);z-index:30}#e1-nome.on{display:flex}
#e1-nome .c{width:min(560px,86vw);padding:30px 36px 26px;background:#ebe2c6;box-shadow:0 14px 50px rgba(0,0,0,.7);color:#2b2520;font:400 20px "HC Elite",monospace;transform:rotate(-1.2deg)}
#e1-nome .t{font:700 30px "HC Oswald",sans-serif;letter-spacing:.05em}#e1-nome .s{margin:6px 0 20px;font-size:16px;opacity:.75}
#e1-nome .l{display:flex;align-items:baseline;gap:12px;border-bottom:2px solid #2b2520;padding-bottom:2px}#e1-nome .v{flex:1;min-height:62px;font:400 58px "HC Grafite",cursive;color:#3c3c40;white-space:nowrap;overflow:hidden}
#e1-nome .v i{display:inline-block;width:2px;height:44px;background:#3c3c40;margin-left:2px;animation:e1p 1s steps(2) infinite}@keyframes e1p{50%{opacity:0}}#e1-nome .d{margin-top:16px;font-size:15px;opacity:.7}
#e1-fim{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;background:#000;opacity:0;pointer-events:none;transition:opacity 2.4s;z-index:40;color:#ddd2b8;font:400 20px "HC Elite",monospace}
#e1-fim.on{opacity:1;pointer-events:auto}#e1-fim .c{width:min(620px,88vw);max-height:94vh;overflow:auto;line-height:1.45;font-size:clamp(14px,2.1vh,19px)}#e1-fim h2{font:700 clamp(28px,5vh,44px) "HC Oswald",sans-serif;letter-spacing:.12em;margin:0 0 6px;color:#efe4c8}
#e1-fim .d{opacity:.65;margin-bottom:2.2vh}#e1-fim .h{margin:2vh 0 .6vh;font-size:16px;opacity:.6;letter-spacing:.08em}#e1-fim li{list-style:none}#e1-fim ul{padding:0;margin:0}
#e1-fim button{margin-top:3vh;font:500 18px "HC Oswald",sans-serif;letter-spacing:.08em;padding:9px 26px;background:#a81f18;border:1px solid #d1402f;color:#fff2d8;cursor:pointer}`;
  document.head.appendChild(css);
  const div = (id, h = '') => { const d = document.createElement('div'); d.id = id; d.innerHTML = h; document.body.appendChild(d); return d };
  const uiMira = div('e1-mira'), uiAcao = div('e1-acao'), uiAviso = div('e1-aviso'), uiNome = div('e1-nome', '<div class="c"><div class="t">CARTÃO DE PONTO Nº 411</div><div class="s">Escreva seu nome no cartão. Pode ser um apelido: é o que vai no crachá.</div><div class="l"><span>NOME</span><div class="v"></div></div><div class="d">Enter confirma · Backspace apaga</div></div>'), uiFim = div('e1-fim', '<div class="c"></div>');
  let avisoT = 0; const aviso = (t, d = 2.6) => { uiAviso.textContent = t; uiAviso.classList.add('on'); avisoT = d };
  let acaoTxt = '';
  const mostraAcao = (k, t, off, k2, t2) => { const h = t ? (k ? `<span class="k">${k}</span>` : '') + `<span class="${off ? 'off' : ''}">${t}</span>` + (k2 ? `<span class="k k2">${k2}</span><span>${t2}</span>` : '') : ''; if (h !== acaoTxt) { acaoTxt = h; if (h) uiAcao.innerHTML = h; uiAcao.classList.toggle('on', !!h) } };

  // ---------------------------------------------------------------- som
  const som = (n, p, g = 0, ref = 1.2) => { const A = getA(); if (A && A.som) A.som(n, p ? [p.x, p.z, -p.y] : null, { g, ref }) };

  // ---------------------------------------------------------------- tempo do turno
  // minutos depois da meia-noite; comeca 23:50. 1 s real = 18 s de loja. para as 6:00 (suspende)
  const S = { min: -10, rodando: false, comecou: false, fim: false, seg: 0, segAc: 0, trava: 0, mao: null, ambas: null, lendo: 0, lendoAlvo: 0, cxDeitada: false, zonas: {}, lant: 0, lantT: 0, acoes: [], regrasT: 0 };
  const SEIS = 360;
  const horas = () => { const m = ((S.min % 1440) + 1440) % 1440; return [Math.floor(m / 60), m % 60] };  // minuto com fracao

  // ---------------------------------------------------------------- olhar: raio contra caixas orientadas
  const eye = V3(0, 0, 0), vd = V3(0, 0, 0), _w = new THREE.Vector3();
  function olho() { eye.set(cam.position.x, -cam.position.z, cam.position.y); cam.getWorldDirection(_w); vd.set(_w.x, -_w.z, _w.y).normalize() }
  function raioOBB(M, hx, hy, hz) {
    // M: matriz do objeto; caixa no espaco local centrada na origem de M
    _m.copy(M).invert(); const o = eye.clone().applyMatrix4(_m), d = vd.clone().transformDirection(_m); const sc = V3(0, 0, 0).setFromMatrixScale(M);
    const h = [hx, hy, hz]; let t0 = -1e9, t1 = 1e9; const oo = [o.x, o.y, o.z], dd = [d.x, d.y, d.z];
    for (let i = 0; i < 3; i++) { if (Math.abs(dd[i]) < 1e-9) { if (Math.abs(oo[i]) > h[i]) return Infinity; continue } let a = (-h[i] - oo[i]) / dd[i], b = (h[i] - oo[i]) / dd[i]; if (a > b) [a, b] = [b, a]; t0 = Math.max(t0, a); t1 = Math.min(t1, b); if (t0 > t1) return Infinity }
    if (t1 < 0) return Infinity; const pl = V3(0, 0, 0).copy(d).multiplyScalar(Math.max(t0, 0)).applyMatrix4(M.clone().setPosition(0, 0, 0)); return pl.length();
  }
  // bloqueado por parede (mapa de colisao alto) ou porta fechada antes de chegar em t
  function bloqueado(t) {
    const h = Math.hypot(vd.x, vd.y); if (h < 1e-4) return false; const dx = vd.x / h, dy = vd.y / h, L = t * h - .14;
    for (let s = .05; s < L; s += CC * .8) { const x = eye.x + dx * s, y = eye.y + dy * s, i = Math.floor((y - cy0) / CC) * CMX + Math.floor((x - cx0) / CC); if (CM[i] === 2) return true }
    for (const d of doors) { if (d.t !== 'swing' && d.t !== 'lock') continue; if ((d.o || 0) > .12 && d.t !== 'lock') continue; const ax = d.p[0], ay = d.p[1], bx = ax + d.L[0], by = ay + d.L[1]; const ex = dx * L, ey = dy * L, den = ex * (by - ay) - ey * (bx - ax); if (Math.abs(den) < 1e-9) continue; const ta = ((ax - eye.x) * (by - ay) - (ay - eye.y) * (bx - ax)) / den, tb = ((ax - eye.x) * ey - (ay - eye.y) * ex) / den; if (ta > 0 && ta < 1 && tb >= 0 && tb <= 1) return true }
    return false;
  }

  // ---------------------------------------------------------------- pegadas: como cada coisa fica na mao (mao no espaco do objeto)
  // p = pulso, f = direcao dos dedos, n = palma (para fora da palma)
  const pega = (p, f, n) => { const F_ = V3(...f).normalize(), N_ = V3(...n); N_.addScaledVector(F_, -N_.dot(F_)).normalize(); const Z = V3(0, 0, 0).crossVectors(F_, N_); return mb(V3(...p), F_, N_, Z) };
  // p = pulso (origem do osso da mao), f = para onde apontam os dedos, n = para fora da palma.
  // mao esquerda: o polegar fica do lado n x f; mao direita: do lado f x n (conferido com o esqueleto)
  // pinca: no esqueleto, as pontas do polegar e do indicador ficam uma na frente da outra na direcao dos dedos
  // (polegar ~5,6 cm e indicador ~12,7 cm a frente do pulso, os dois ~8,5 cm para o lado do polegar e ~4 cm para o lado da palma).
  // entao a borda fina entra entre os dois quando os dedos apontam atraves do objeto: polegar de um lado, indicador e medio do outro
  const pinca = (q, f, n, t, zf = .090) => { const F_ = V3(...f).normalize(), N_ = V3(...n).normalize(), T_ = V3(...t).normalize(); const p = V3(...q).addScaledVector(F_, -zf).addScaledVector(T_, -.085).addScaledVector(N_, -.040); return pega([p.x, p.y, p.z], f, n) };
  const GRIP = {
    // cartao: pinca na borda esquerda, acima da parte que entra no relogio; polegar na frente, indicador e medio atras
    cartao: pinca([-.033, .030, 0], [0, 0, -1], [1, 0, 0], [0, 1, 0]),
    // prancheta lendo: pinca na borda esquerda, polegar na margem da frente, dedos por tras da placa
    prancheta: pinca([-PQ.w / 2 + .012, -.040, 0], [0, 0, -1], [1, 0, 0], [0, 1, 0]),
    // prancheta baixa: pinca na borda de cima, a mao por fora, a placa pendurada
    pranchetaB: pinca([0, PQ.h / 2 - .014, 0], [0, 0, 1], [0, -1, 0], [-1, 0, 0]),
    // prancheta pela borda da frente: para encaixar e tirar de debaixo do braco
    pranchetaF: pinca([PQ.w / 2 - .012, -.020, 0], [0, 0, 1], [-1, 0, 0], [0, 1, 0]),
    // caixa: palmas nos cantos de baixo, dedos sob a base (ao longo da aresta), polegar subindo pela lateral
    caixaE: pega([-CX.w / 2 - .016, -.075, -.016], [0, 1, -.08], [.70, 0, .70]),
    caixaD: pega([CX.w / 2 + .016, -.075, -.016], [0, 1, -.08], [-.70, 0, .70]),
    // caixa no chao: mesma mao, sem passar por baixo do chao (os dedos encaixam na aresta)
    caixaEc: pega([-CX.w / 2 - .022, -.135, .048], [0, 1, -.30], [.86, 0, .50]),
    caixaDc: pega([CX.w / 2 + .022, -.135, .048], [0, 1, -.30], [-.86, 0, .50]),
  };
  const GI = {}; for (const k in GRIP) GI[k] = GRIP[k].clone().invert();
  const A_ = her.alvo;
  function alvoMao(s, objM, grip, w, pole, curl, pol = 0) {
    const a = A_[s]; _m2.multiplyMatrices(objM, grip); a.p.setFromMatrixPosition(_m2); a.f.setFromMatrixColumn(_m2, 0).normalize(); a.n.setFromMatrixColumn(_m2, 1).normalize(); a.pole.copy(pole); a.w = w; a.curl = curl; a.polegar = pol;
  }
  // referencia do corpo (yaw) a partir da camera
  const fw = V3(0, 0, 0), rt = V3(0, 0, 0), UP = V3(0, 0, 1);
  function corpo() { fw.set(-Math.sin(P.yaw), Math.cos(P.yaw), 0); rt.set(Math.cos(P.yaw), Math.sin(P.yaw), 0) }
  // poses de segurar (relativas a camera/corpo)
  function poseCartao(ler, o) {
    const pit = P.pit, dv = V3(0, 0, 0).copy(fw).multiplyScalar(Math.cos(pit)).addScaledVector(UP, Math.sin(pit));
    const pA = eye.clone().addScaledVector(fw, .16).addScaledVector(rt, -.19).addScaledVector(UP, -.66);
    const pB = eye.clone().addScaledVector(dv, .235).addScaledVector(rt, .012).addScaledVector(UP, -.055);
    const p = pA.lerp(pB, ler);
    const nA = V3(0, 0, 0).copy(fw).multiplyScalar(-.35).addScaledVector(UP, .85).addScaledVector(rt, .30), nB = dv.clone().negate().addScaledVector(UP, .2);
    const n = nA.lerp(nB, ler).normalize(); const up = V3(0, 0, 0).copy(fw).multiplyScalar(.6).addScaledVector(UP, .4).lerp(UP.clone().addScaledVector(dv, -.2), ler).normalize();
    return ori(p, up, n, o);
  }
  function posePrancheta(ler, o) {
    const pit = cl(P.pit, -.9, .5), dv = V3(0, 0, 0).copy(fw).multiplyScalar(Math.cos(pit)).addScaledVector(UP, Math.sin(pit));
    // baixa: em pe ao lado da coxa esquerda, folha virada para a perna
    const pA = eye.clone().addScaledVector(fw, .10).addScaledVector(rt, -.25).addScaledVector(UP, -.86);
    const MA = ori(pA, UP.clone().addScaledVector(fw, .06), rt.clone().addScaledVector(fw, .12));
    const pB = eye.clone().addScaledVector(dv, .27).addScaledVector(UP, -.065).addScaledVector(rt, -.005);
    const MB = ori(pB, UP.clone().addScaledVector(dv, -.25 * Math.cos(pit)).normalize(), dv.clone().negate().addScaledVector(UP, .18));
    return mistura(MA, MB, ss(0, 1, ler), o);
  }
  function poseCaixaMao(o) {
    const pit = cl(P.pit, -1, .6), k = pit * .10; const p = eye.clone().addScaledVector(fw, .25 + Math.max(0, -pit) * .03).addScaledVector(UP, -.54 + k);
    // perto de parede: a caixa vem para mais perto do corpo e sobe um pouco
    let liv = .52; for (let r = .2; r < .52; r += .03) { const x = eye.x + fw.x * r, y = eye.y + fw.y * r; const i = Math.floor((y - cy0) / CC) * CMX + Math.floor((x - cx0) / CC); if (CM[i] === 2) { liv = r; break } }
    p.addScaledVector(fw, -Math.max(0, .48 - liv) * .6); p.z += Math.max(0, .48 - liv) * .3;
    return mb(p, rt.clone(), fw.clone(), UP.clone(), o);
  }
  // o jogador cabe ali? (raio do corpo)
  const livreP = (x, y) => { for (let a = 0; a < 6.28; a += .785) { const xx = x + Math.cos(a) * .22, yy = y + Math.sin(a) * .22, i = Math.floor((yy - cy0) / CC) * CMX + Math.floor((xx - cx0) / CC); if (CM[i]) return false } const i = Math.floor((y - cy0) / CC) * CMX + Math.floor((x - cx0) / CC); return !CM[i] };
  const angL = (a, b, t) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * t;
  const DCX = .20;
  // ---------------------------------------------------------------- animacoes (sequencias com passos de tempo)
  let seq = null;
  const rodaSeq = (passos, fim) => { seq = { passos, i: 0, t: 0, fim }; if (passos[0].ini) passos[0].ini() };
  function passoSeq(dt) {
    if (!seq) return; const p = seq.passos[seq.i]; seq.t += dt; let k = cl(seq.t / p.d, 0, 1); if (p.ate && seq.t > (p.min || .12) && p.ate()) k = 1; p.f && p.f(k, dt);
    if (k >= 1) { p.fim && p.fim(); seq.i++; seq.t = 0; if (seq.i >= seq.passos.length) { const f = seq.fim; seq = null; f && f() } else { const q = seq.passos[seq.i]; q.ini && q.ini() } }
  }

  // ---------------------------------------------------------------- tarefas
  function cumpre(id) {
    if (feito[id]) return; feito[id] = S.min || .001; ordem.push(id); desenhaFolha();
    if (S.mao === 'prancheta' || id === 'ponto') som('e1_lapis', eye, -4, .8);
    const t = TAREFAS.find(t => t.id === id); if (t && id !== 'saida') aviso('✓ ' + t.curto, 2.4);
  }

  // ---------------------------------------------------------------- coisas para olhar e usar
  // cada uma: dist() (Infinity se nao), txt() -> [tecla, texto, desligado], usa()
  const ALCANCE = 1.8;
  const cartaoM = p => p.ob.M;
  const COISAS = [];
  // cartoes no porta-cartoes
  for (const p of PESS) COISAS.push({
    ob: p.ob, dist: () => (p.onde === 'mao' || p.onde === 'relogio') ? Infinity : raioOBB(cartaoM(p), CW / 2 + .004, CH / 2, .006),
    txt: () => { if (S.ambas) return ['', 'As mãos estão ocupadas', true]; if (S.mao && S.mao !== 'cartao') return ['', p === jog ? 'Pendure a prancheta antes' : 'A outra mão está ocupada', true]; if (S.mao === 'cartao') return ['', 'Você já está com um cartão', true]; return ['E', p === jog ? 'Pegar seu cartão' : 'Ler o cartão de ' + p.rot] },
    usa: () => pegaCartao(p),
  });
  // relogio de ponto
  const MPonto = new THREE.Matrix4().makeRotationZ(Math.PI / 2).setPosition(PT.p[0] + PT.D / 2, PT.p[1], PT.p[2] + (PT.h0 + PT.H / 2));
  COISAS.push({
    ob: null, dist: () => raioOBB(MPonto, PT.W / 2 + .01, PT.D / 2 + .01, PT.H / 2 + .02),
    txt: () => {
      if (S.mao !== 'cartao' || segurando !== jog) return ['', S.mao === 'cartao' ? 'Este cartão não é o seu' : (jog.entrada == null ? 'Relógio de ponto · pegue seu cartão' : (S.min >= SEIS ? 'Relógio de ponto · pegue seu cartão para sair' : 'Relógio de ponto')), true];
      if (jog.entrada == null) return ['E', 'Bater o ponto · entrada'];
      if (jog.saida != null) return ['', 'O turno já foi fechado', true];
      if (S.min < SEIS) return ['', 'Saída só às 6h · agora são ' + fmt(S.min), true];
      return ['E', 'Bater o ponto · saída'];
    },
    usa: () => { if (S.mao === 'cartao' && segurando === jog && (jog.entrada == null || (S.min >= SEIS && jog.saida == null))) bater() },
  });
  // bolsos dos porta-cartoes (guardar o cartao que esta na mao)
  for (const rk of ['folga', 'servico']) {
    const R0 = RACK[rk], b0 = R0.bolsos[0], b4 = R0.bolsos[4];
    const M = new THREE.Matrix4().makeRotationZ(Math.PI / 2).setPosition(b0.p[0] + .015, R0.y, (b0.z + b4.z) / 2 + .02);
    COISAS.push({
      ob: null, prio: -.05, dist: () => S.mao === 'cartao' ? raioOBB(M, R0.w / 2 + .01, .03, (b4.z - b0.z) / 2 + .12) : Infinity,
      txt: () => { const p = segurando; if (p !== jog) return p.onde0 === rk ? ['E', 'Devolver o cartão'] : ['', 'Esse cartão fica no outro porta-cartões', true]; if (rk === 'folga') return jog.entrada == null || jog.saida != null ? ['E', 'Guardar em DE FOLGA'] : ['', 'Você está em serviço', true]; return jog.entrada != null && jog.saida == null ? ['E', 'Guardar em EM SERVIÇO'] : ['', jog.entrada == null ? 'Bata o ponto antes' : 'O turno acabou', true] },
      usa: () => guardaCartao(rk),
    });
  }
  // prancheta
  COISAS.push({
    ob: prancheta, dist: () => S.mao === 'prancheta' || S.ambas ? Infinity : raioOBB(prancheta.M.clone().multiply(new THREE.Matrix4().makeTranslation(0, 0, .005)), PQ.w / 2, PQ.h / 2 + .03, .02),
    txt: () => S.ambas ? ['', 'As mãos estão ocupadas', true] : S.mao === 'cartao' ? ['', 'Guarde o cartão antes', true] : ['E', 'Pegar a prancheta'],
    usa: () => pegaPrancheta(),
  });
  COISAS.push({
    ob: null, dist: () => S.mao === 'prancheta' && !S.ambas ? Math.min(raioOBB(new THREE.Matrix4().makeRotationZ(Math.PI / 2).setPosition(GAN.x + .02, GAN.y, GAN.z - .16), .14, .06, .2), Infinity) : Infinity,
    txt: () => ['E', 'Pendurar a prancheta'], usa: () => penduraPrancheta(),
  });
  // caixas (no chao, em cima de outra ou no carrinho)
  for (const cx of CAIXAS) COISAS.push({
    ob: cx, cx, dist: () => (S.ambas === 'caixa' && caixa === cx) || seq || cx.topo ? Infinity : raioOBB(cx.M.clone().multiply(new THREE.Matrix4().makeTranslation(0, 0, CX.h / 2)), CX.w / 2 + .02, CX.d / 2 + .02, CX.h / 2 + .02),
    txt: () => { if (G2.txtCaixa) { const r = G2.txtCaixa(cx); if (r) return r } return S.mao === 'cartao' ? ['', 'Guarde o cartão antes', true] : S.ambas ? ['', 'As mãos estão ocupadas', true] : ['E', 'Pegar a caixa'] },
    usa: () => pegaCaixa(cx),
  });
  let alvoAt = null, segurando = null;

  // ---------------------------------------------------------------- acoes
  function pegaCartao(p) {
    const de = p.ob.M.clone(); segurando = p; p.onde0 = p.onde; ocup[p.onde][p.bolso] = 0; p.onde = 'mao'; S.mao = 'cartao'; S.lendoAlvo = p === jog ? 0 : 1; som('e1_cartao_bolso', V3().setFromMatrixPosition(de), -2);
    rodaSeq([{ d: .32, f: k => { alvoMao('l', de, GRIP.cartao, ss(0, 1, k), polo(), 0, 0) } }, { d: .38, f: k => { const h = poseCartao(S.lendo, _m); mistura(de, h, ss(0, 1, k), p.ob.M); aplica(p.ob); alvoMao('l', p.ob.M, GRIP.cartao, 1, polo(), 0, 0) } }],
      () => { if (p === jog && !salvo.apelido) abreNome(); else if (p === jog && !jog.nome) { jog.nome = salvo.apelido; desenhaCartao(jog.tx, jog) } });
  }
  function guardaCartao(rk) {
    const p = segurando; let k = ocup[rk].findIndex(x => !x); if (p !== jog && p.onde0 === rk && !ocup[rk][p.bolso]) k = p.bolso; if (k < 0) { aviso('Não tem bolso livre'); return }
    const de = p.ob.M.clone(), para = poseBolso(rk, k); const acima = para.clone(); acima.elements[14] += .09;
    S.trava = 1; som('e1_cartao_bolso', V3().setFromMatrixPosition(para), -2);
    rodaSeq([{ d: .36, f: q => { mistura(de, acima, ss(0, 1, q), p.ob.M); aplica(p.ob); alvoMao('l', p.ob.M, GRIP.cartao, 1, polo(), 0, 0) } },
      { d: .22, f: q => { mistura(acima, para, ss(0, 1, q), p.ob.M); aplica(p.ob); alvoMao('l', p.ob.M, GRIP.cartao, 1 - ss(.5, 1, q), polo(), 0, 0) } }],
      () => { p.onde = rk; p.bolso = k; ocup[rk][k] = p; segurando = null; S.mao = null; A_.l.w = 0; S.trava = 0; S.lendo = S.lendoAlvo = 0; if (p === jog) { if (rk === 'servico') lembra('cartao_bolso', 'Guardou o cartão no bolso ' + (k + 1) + ' de EM SERVIÇO') } });
  }
  function bater() {
    const p = jog, de = p.ob.M.clone(); const fe = V3(...I.ponto_fenda.p);
    // cartao em pe sobre a fenda, frente para o corredor; desce 7 cm dentro do relogio
    const sobre = ori(V3(fe.x, fe.y, fe.z + CH / 2 + .012), V3(0, 0, 1), V3(1, 0, 0)); const dentro = sobre.clone(); dentro.elements[14] -= .075; const fundo = dentro.clone(); fundo.elements[14] -= .012;
    const saida = jog.entrada != null; S.trava = 1;
    // fica de frente para o relogio, a um palmo do alcance (o braco esquerdo chega sem esticar)
    const px = PT.p[0] + PT.D + .36, py = PT.p[1] - .07, x0 = P.x, y0 = P.y, yaw0 = P.yaw, pit0 = P.pit, vai = livreP(px, py);
    // a pinca nao solta: a mao acompanha o cartao enquanto ele entra, e carimbado e volta
    const segue = (M, a = 0) => alvoMao('l', M, GRIP.cartao, 1, polo(), a, 0);
    rodaSeq([
      { d: .55, f: q => { if (vai) { const e = ss(0, .8, q); P.x = lerp(x0, px, e); P.y = lerp(y0, py, e); P.yaw = angL(yaw0, Math.PI / 2, e); P.pit = lerp(pit0, -.25, e); corpo() } mistura(de, sobre, ss(0, 1, q), p.ob.M); aplica(p.ob); segue(p.ob.M) } },
      { d: .26, ini: () => som('e1_cartao_entra', fe, -2), f: q => { mistura(sobre, dentro, ss(0, 1, q), p.ob.M); aplica(p.ob); segue(p.ob.M) } },
      { d: .30, ini: () => { som('e1_ponto', fe, 0, 1.6); p.onde = 'relogio' }, f: q => { mistura(dentro, fundo, ss(0, 1, q), p.ob.M); aplica(p.ob); segue(p.ob.M) } },
      { d: .40, ini: () => { const m = Math.floor(Math.max(S.min, -720)); const r = p.reg[0] || (p.reg[0] = { d: 0 }); if (!saida) { r.e = fmt(m); r.ev = m > 0; p.entrada = m } else { r.s = fmt(m); p.saida = m } desenhaCartao(p.tx, p) }, f: q => segue(p.ob.M) },
      { d: .30, f: q => { mistura(fundo, dentro, ss(0, 1, q), p.ob.M); aplica(p.ob); segue(p.ob.M) } },
      { d: .26, ini: () => som('e1_cartao_sai', fe, -3), f: q => { mistura(dentro, sobre, ss(0, 1, q), p.ob.M); aplica(p.ob); segue(p.ob.M) } },
      { d: .45, f: q => { const h = poseCartao(0, _m); mistura(sobre, h, ss(0, 1, q), p.ob.M); aplica(p.ob); segue(p.ob.M) } },
    ], () => {
      p.onde = 'mao'; S.trava = 0;
      if (!saida) { cumpre('ponto'); salvo.entradas = (salvo.entradas || 0) + 1; grava(); aviso(p.entrada > 0 ? 'Entrada ' + fmt(p.entrada) + ' · atrasado' : 'Entrada ' + fmt(p.entrada)) }
      else { cumpre('saida'); fimTurno() }
    });
  }
  function pegaPrancheta() {
    const de = prancheta.M.clone(), baixo = de.elements[14] < F + .9, de0 = V3(0, 0, 0).setFromMatrixPosition(de); S.pranchetaBraco = false; S.mao = 'prancheta'; S.lendo = 0; S.lendoAlvo = 0; S.trava = 1; som('e1_prancheta_pega', de0, -2);
    const pit0 = P.pit;
    rodaSeq([
      { d: baixo ? .6 : .34, f: k => { if (baixo) { P.crx = ss(0, .8, k); A_.dobra = .85 * ss(.1, .9, k); P.pit = lerp(pit0, -.9, ss(0, 1, k) * .5) } alvoMao('l', de, GRIP.prancheta, ss(.1, 1, k), polo(), 0, 0) } },
      { d: baixo ? .6 : .45, f: k => { const h = posePrancheta(S.lendo, _m); mistura(de, h, ss(0, 1, k), prancheta.M); aplica(prancheta); alvoMao('l', prancheta.M, mistura(GRIP.prancheta, gripPrancheta(), ss(.2, 1, k), _grp2), 1, polo(), 0, 0); if (baixo) { P.crx = 1 - ss(.2, 1, k); A_.dobra = .85 * (1 - ss(0, .8, k)) } } }],
      () => { S.trava = 0; P.crx = 0; A_.dobra = 0; if (!S.leuPrancheta) { aviso('Q ou botão direito: ler a prancheta', 4) } });
  }
  const _grp2 = new THREE.Matrix4();
  // prancheta debaixo do braco esquerdo: entre as costelas e o braco, presilha para cima, presa ao tronco (osso spine_03)
  function poseBraco(o) {
    const i = her.B.spine_03, q = her.Rq[i], p = her.Pg[i];
    const X = V3(0, -1, .35).normalize().applyQuaternion(q), Y = V3(.06, .35, 1).normalize().applyQuaternion(q), Z = V3(0, 0, 0).crossVectors(X, Y).normalize(); Y.crossVectors(Z, X);
    const c = V3(.170, -.085, -.090).applyQuaternion(q).add(p); return mb(c, X, Y, Z, o || new THREE.Matrix4());
  }
  const contato = () => { const L = her.Pg[her.B.hand_l], R = her.Pg[her.B.hand_r]; return L.distanceTo(A_.l.p) < .035 && R.distanceTo(A_.r.p) < .035 };
  const poloE = (aperta) => V3(0, 0, 0).copy(rt).multiplyScalar(aperta ? -.12 : -.55).addScaledVector(UP, -.8).addScaledVector(fw, aperta ? -.35 : -.25);
  function penduraPrancheta() {
    const de = prancheta.M.clone(), para = posePendurada(); S.trava = 1; S.lendoAlvo = 0;
    rodaSeq([{ d: .5, f: k => { mistura(de, para, ss(0, 1, k), prancheta.M); aplica(prancheta); alvoMao('l', prancheta.M, gripPrancheta(), 1 - ss(.7, 1, k), polo(), 0, 0) } }], () => { S.mao = null; A_.l.w = 0; S.trava = 0; S.lendo = 0; som('e1_prancheta_pendura', GAN, -2); lembra('prancheta', 'Pendurou a prancheta de volta') });
  }
  const gripPrancheta = () => { _m2.copy(GRIP.pranchetaB); return mistura(GRIP.pranchetaB, GRIP.prancheta, ss(.15, .85, S.lendo), _grp) };
  const _grp = new THREE.Matrix4();
  const polo = () => V3(0, 0, 0).copy(rt).multiplyScalar(-.55).addScaledVector(UP, -.8).addScaledVector(fw, -.2);
  const poloD = () => V3(0, 0, 0).copy(rt).multiplyScalar(.55).addScaledVector(UP, -.8).addScaledVector(fw, -.2);
  // caixa: pega do chao (agacha e curva), carrega com as duas maos, poe no chao onde estiver olhando
  function pegaCaixa(cx) {
    if (S.mao === 'cartao') { aviso('Guarde o cartão antes'); return }
    if (S.ambas) { aviso('As mãos estão ocupadas'); return }
    if (cx) caixa = cx; const zc = caixa.M.elements[14] - F, alta = cl((zc - .05) / .55, 0, 1), cAg = 1 - alta;
    const comPr = S.mao === 'prancheta'; S.lendoAlvo = 0;
    aviso(comPr ? 'Prancheta debaixo do braço. Sem lanterna com as duas mãos ocupadas.' : 'Sem lanterna com as duas mãos ocupadas.', 3.4);
    S.trava = 1; S.ambas = 'caixa'; lanternaAntes = ctl.flash; ctl.flash = 0; her.lanterna(false); desmarca(caixa.id); if (caixa.sob) { caixa.sob.topo = null; caixa.sob = null } if (caixa.carrinho && G2.saiCarrinho) G2.saiCarrinho(caixa);
    const c = V3(0, 0, 0).setFromMatrixPosition(caixa.M), Y = V3(0, 0, 0).setFromMatrixColumn(caixa.M, 1); Y.z = 0; Y.normalize();
    let sN = (P.x - c.x) * Y.x + (P.y - c.y) * Y.y > 0 ? Y.clone() : Y.clone().negate(); let alvo = V3(c.x + sN.x * DCX, c.y + sN.y * DCX, 0);
    if (!livreP(alvo.x, alvo.y)) { sN.negate(); alvo.set(c.x + sN.x * DCX, c.y + sN.y * DCX, 0); if (!livreP(alvo.x, alvo.y)) { sN.set(P.x - c.x, P.y - c.y, 0).normalize(); alvo.set(c.x + sN.x * DCX, c.y + sN.y * DCX, 0); if (!livreP(alvo.x, alvo.y)) alvo.set(P.x, P.y, 0) } }
    const yaw1 = Math.atan2(sN.x, -sN.y), rx = Math.cos(yaw1), ry = Math.sin(yaw1);
    // a caixa e simetrica: vira o referencial 180 graus para o x dela apontar para a direita do jogador
    if (caixa.M.elements[0] * rx + caixa.M.elements[1] * ry < 0) { caixa.M.multiply(new THREE.Matrix4().makeRotationZ(Math.PI)); aplica(caixa) }
    const de = caixa.M.clone(); let pit0 = P.pit, x0 = P.x, y0 = P.y, yaw0 = P.yaw;
    const passos = [];
    if (comPr) {
      // 1) parado: a mao esquerda leva a prancheta para debaixo do braco e solta
      let prDe = null;
      passos.push({ d: .55, ini: () => { prDe = prancheta.M.clone(); S.lendo = 0 }, f: k => { const b = poseBraco(_m); mistura(prDe, b, ss(0, 1, k), prancheta.M); aplica(prancheta); alvoMao('l', prancheta.M, mistura(gripPrancheta(), GRIP.pranchetaF, ss(0, .6, k), _grp2), 1, poloE(true), 0, 0) } });
      passos.push({ d: .22, ini: () => { S.mao = null; S.pranchetaBraco = true; som('e1_papel', eye, -10, .6) }, f: k => { alvoMao('l', poseBraco(_m), GRIP.pranchetaF, 1 - ss(0, 1, k), poloE(true), 0, 0) } });
    }
    // 2) chega perto do lado comprido, vira de frente, agacha e curva; as maos vao aos cantos de baixo
    passos.push({ d: .70, ini: () => { pit0 = P.pit; x0 = P.x; y0 = P.y; yaw0 = P.yaw; S.mao = null }, f: k => { const e = ss(0, .75, k); P.x = lerp(x0, alvo.x, e); P.y = lerp(y0, alvo.y, e); P.yaw = angL(yaw0, yaw1, e); corpo(); P.crx = ss(.1, 1, k) * cAg; A_.dobra = ss(.2, 1, k) * 1.75 * (.35 + .65 * cAg); P.pit = lerp(pit0, -.95 + .5 * alta, ss(0, 1, k) * .7); maosCaixa(de, ss(.45, 1, k), 1, S.pranchetaBraco) } });
    // 3) so levanta quando as duas maos encostaram
    passos.push({ d: .6, min: .15, ate: contato, f: k => maosCaixa(de, 1, 1, S.pranchetaBraco), fim: () => som('e1_caixa_pega', V3(0, 0, 0).setFromMatrixPosition(de), -1) });
    // 4) levanta junto ao corpo
    passos.push({ d: .70, ini: () => { S.caixaSegue = true; G2.caixaSobe && G2.caixaSobe(caixa) }, f: k => { const h = poseCaixaMao(_m); mistura(de, h, ss(0, 1, k), caixa.M); aplica(caixa); P.crx = cAg * (1 - ss(.25, 1, k)); A_.dobra = 1.75 * (.35 + .65 * cAg) * (1 - ss(0, .85, k)); P.pit = lerp(P.pit, -.35, .04); maosCaixa(caixa.M, 1, 1 - ss(0, .35, k), S.pranchetaBraco) } });
    rodaSeq(passos, () => { S.trava = 0; P.crx = 0; A_.dobra = 0; caixa.chao = null; S.caixaSegue = true; lembra('caixa_pega', 'Pegou a caixa às ' + fmt(S.min)) });
  }
  let lanternaAntes = 0; const _ge = new THREE.Matrix4(), _gd = new THREE.Matrix4(), gUsoE = new THREE.Matrix4(), gUsoD = new THREE.Matrix4();
  function maosCaixa(M, w, chao = 0, aperta = false) {
    const ge = chao > 0 ? mistura(GRIP.caixaE, GRIP.caixaEc, chao, _ge) : GRIP.caixaE, gd = chao > 0 ? mistura(GRIP.caixaD, GRIP.caixaDc, chao, _gd) : GRIP.caixaD; gUsoE.copy(ge); gUsoD.copy(gd); alvoMao('l', M, ge, w, aperta ? poloE(true) : V3(0, 0, 0).copy(rt).multiplyScalar(-.55).addScaledVector(UP, -.75).addScaledVector(fw, -.25), .55, 0); alvoMao('r', M, gd, w, V3(0, 0, 0).copy(rt).multiplyScalar(.55).addScaledVector(UP, -.75).addScaledVector(fw, -.25), .55, 0) }
  function poeCaixa() {
    // onde: em cima de outra caixa / no carrinho (etapa 2) ou o ponto do chao que esta na mira (ate 1,3 m), senao logo a frente
    const dst = G2.destinoCaixa ? G2.destinoCaixa(caixa) : null;
    let x, y, yaw, para, px, py;
    if (dst) { if (dst.erro) { aviso(dst.erro); return } para = dst.M.clone(); x = para.elements[12]; y = para.elements[13]; yaw = Math.atan2(para.elements[1], para.elements[0]); px = dst.px; py = dst.py }
    else {
      x = eye.x + fw.x * DCX; y = eye.y + fw.y * DCX;
      if (vd.z < -.12) { const t = (eye.z - F) / -vd.z, hx = vd.x * t, hy = vd.y * t, hd = Math.hypot(hx, hy); if (hd > .35 && hd < 1.3) { x = eye.x + hx; y = eye.y + hy } }
      yaw = P.yaw;
      if (!livre(x, y, yaw, CX.w / 2 + .02, CX.d / 2 + .02)) { aviso('Não cabe aqui'); return }
      // de onde o jogador poe: meio metro atras do ponto
      px = x - fw.x * DCX; py = y - fw.y * DCX; if (!livreP(px, py)) { px = P.x; py = P.y; const d = Math.hypot(x - px, y - py); if (d < .42 || d > .75) { aviso('Chegue mais perto'); return } }
      para = caixaChao(x, y, yaw);
    }
    const zc = para.elements[14] - F, alta = cl((zc - .05) / .55, 0, 1), cAg = 1 - alta;
    const de = caixa.M.clone(); const pit0 = P.pit, x0 = P.x, y0 = P.y; S.trava = 1; const br = S.pranchetaBraco;
    const passos = [
      // desce junto ao corpo; perto do apoio as maos trocam para a pegada da aresta
      { d: .80, f: k => { S.caixaSegue = k < .82; const e = ss(0, .6, k); P.x = lerp(x0, px, e); P.y = lerp(y0, py, e); corpo(); P.crx = ss(0, .8, k) * cAg; A_.dobra = 1.75 * ss(.1, .9, k) * (.35 + .65 * cAg); P.pit = lerp(pit0, -.9 + .45 * alta, ss(0, 1, k) * .6); const h = poseCaixaMao(_m2); const de2 = mistura(de, h, 1 - ss(0, .3, k)); mistura(de2, para, ss(.2, 1, k), caixa.M); aplica(caixa); maosCaixa(caixa.M, 1, ss(.6, 1, k), br) } },
      // apoiada: so agora solta
      { d: .16, ini: () => {
        S.caixaSegue = false; caixa.M.copy(para); aplica(caixa); som('e1_caixa_poe', V3(x, y, F + zc + .1), 0);
        if (dst) { caixa.chao = null; if (dst.sobre) { caixa.sob = dst.sobre; dst.sobre.topo = caixa } if (dst.carrinho && G2.entraCarrinho) G2.entraCarrinho(caixa, dst) }
        else { marca(x, y, yaw, CX.w / 2, CX.d / 2, 2, caixa.id); caixa.chao = { x, y, yaw } }
        G2.caixaApoiada && G2.caixaApoiada(caixa);
      }, f: k => maosCaixa(caixa.M, 1, 1, br) },
      { d: .55, f: k => { maosCaixa(caixa.M, 1 - ss(0, .6, k), 1, br); P.crx = cAg * (1 - ss(.25, 1, k)); A_.dobra = 1.75 * (.35 + .65 * cAg) * (1 - ss(0, .85, k)) } },
    ];
    if (br) {
      // a mao esquerda tira a prancheta de debaixo do braco e volta a segurar
      let b0 = null;
      passos.push({ d: .25, ini: () => { b0 = poseBraco() }, f: k => alvoMao('l', poseBraco(_m), GRIP.pranchetaF, ss(0, 1, k), poloE(true), 0, 0) });
      passos.push({ d: .50, ini: () => { S.pranchetaBraco = false; b0 = poseBraco(); som('e1_papel', eye, -10, .6) }, f: k => { const h = posePrancheta(0, _m); mistura(b0, h, ss(0, 1, k), prancheta.M); aplica(prancheta); alvoMao('l', prancheta.M, mistura(GRIP.pranchetaF, gripPrancheta(), ss(.3, 1, k), _grp2), 1, polo(), 0, 0) } });
    }
    rodaSeq(passos, () => {
      S.trava = 0; P.crx = 0; A_.dobra = 0; A_.r.w = 0; S.ambas = null; ctl.flash = lanternaAntes; her.lanterna(true);
      if (br) { S.mao = 'prancheta'; S.pranchetaBraco = false } else A_.l.w = 0;
      const no3 = x > -6.6 && x < -3.0 && y > 3.6 && y < 11.8;
      if (caixa === CAIXAS[0]) lembra('caixa', 'Deixou a caixa ' + (dst && dst.carrinho ? 'no carrinho' : no3 ? 'no corredor 3' : 'longe do corredor 3') + (dst ? '' : ', ' + ladoGondola(x, y, yaw)));
      if (no3 && caixa.d.corredor === 3) cumpre('caixa');
      G2.caixaPosta && G2.caixaPosta(caixa, dst);
    });
  }
  const ladoGondola = (x, y, yaw) => { const a = ((yaw % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2); const reta = Math.min(Math.abs(Math.sin(a)), Math.abs(Math.cos(a))) < .17; return (reta ? 'alinhada' : 'torta') + (Math.abs(Math.sin(a)) > .7 ? ', com a etiqueta para a gôndola' : ', com a etiqueta para o fundo da loja') };
  // habitos: ate tres acoes reconheciveis por turno (a ultima de cada tipo vale)
  function lembra(tipo, txt) { const i = S.acoes.findIndex(a => a.tipo === tipo); const a = { tipo, txt, min: Math.round(S.min) }; if (i >= 0) S.acoes[i] = a; else S.acoes.push(a) }

  // ---------------------------------------------------------------- nome (so na primeira vez)
  let nomeAberto = false, nomeTxt = '';
  function abreNome() { nomeAberto = true; nomeTxt = ''; uiNome.classList.add('on'); desNome(); S.trava = 2; S.lendoAlvo = 1 }
  function desNome() { uiNome.querySelector('.v').innerHTML = nomeTxt.replace(/[<>&]/g, '') + '<i></i>' }
  function fechaNome() {
    nomeAberto = false; uiNome.classList.remove('on'); S.trava = 0; S.lendoAlvo = 0; const n = nomeTxt.trim().replace(/\s+/g, ' ');
    salvo.apelido = n; grava(); jog.nome = n; desenhaCartao(jog.tx, jog); desenhaFolha(); cracha(n); som('e1_escreve', eye, -6, .6);
  }

  // ---------------------------------------------------------------- fim do turno
  function fimTurno() {
    S.fim = true;
    // habitos deste turno
    let zz = null, mx = 0; for (const k in S.zonas) if (S.zonas[k] > mx) { mx = S.zonas[k]; zz = k }
    const t = { data: '1994-11-14', noite: 1, entrada: jog.entrada, saida: jog.saida, ordem: ordem.slice(), acoes: S.acoes.slice(-4), etapa2: e2 && e2.dados ? e2.dados() : null, zonas: Object.fromEntries(Object.entries(S.zonas).map(([k, v]) => [k, Math.round(v)])), zonaConfortavel: zz, lanterna: S.lantT > 0 ? Math.round(S.lant / S.lantT * 100) : 0, caixa: CAIXAS[0].chao };
    (salvo.turnos || (salvo.turnos = [])).push(t); if (salvo.turnos.length > 12) salvo.turnos.shift(); grava();
    setTimeout(() => {
      const nm = { loja: 'no salão', fundos: 'no corredor dos fundos', estoque: 'no estoque', camara: 'na câmara fria', escritorio: 'no escritório', banheiro: 'no banheiro', fora: 'no pátio das bombas' };
      const li = TAREFAS.map(x => `<li>${feito[x.id] ? '✓' : '✗'}&nbsp; ${x.txt}</li>`).join('');
      const ac = t.acoes.map(a => `<li>· ${a.txt}</li>`).join('') + (zz ? `<li>· Ficou mais tempo ${nm[zz] || zz}</li>` : ''); const ex2 = e2 && e2.resumo ? e2.resumo() : '';
      uiFim.querySelector('.c').innerHTML = `<h2>FIM DO TURNO</h2><div class="d">Segunda, 14 de novembro de 1994 · ${salvo.apelido || ''}</div><div>Entrada ${fmt(jog.entrada)} &nbsp;·&nbsp; Saída ${fmt(jog.saida)}</div><div class="h">TAREFAS</div><ul>${li}</ul>${ex2}<div class="h">O POSTO GUARDOU</div><ul>${ac}</ul><button id="e1-volta">Voltar ao menu</button>`;
      uiFim.classList.add('on'); document.exitPointerLock && document.exitPointerLock();
      uiFim.querySelector('#e1-volta').onclick = () => { if (e2) { location.reload(); return } uiFim.classList.remove('on'); reinicia(); o.menu && o.menu() };
    }, 2600);
  }

  // ---------------------------------------------------------------- recomeca a noite (sem recarregar a pagina)
  function reinicia() {
    seq = null; her.lanterna(true); S.pranchetaBraco = false; S.caixaSegue = false; S.min = -10; S.rodando = false; S.comecou = false; S.fim = false; S.trava = 0; S.mao = null; S.ambas = null; S.lendo = S.lendoAlvo = 0; S.zonas = {}; S.lant = S.lantT = 0; S.acoes = []; S.regrasT = 0;
    for (const k in feito) delete feito[k]; ordem.length = 0; segurando = null; A_.l.w = A_.r.w = 0; A_.dobra = 0; P.crx = 0;
    ocup.folga.fill(0); ocup.servico.fill(0);
    for (const p of PESS) { if (p === jog) { p.onde = 'folga'; p.bolso = 3; p.reg = []; p.entrada = p.saida = null; p.nome = salvo.apelido || '' } else { p.onde = p.onde0 || p.onde; } ocup[p.onde][p.bolso] = p; poseBolso(p.onde, p.bolso, p.ob.M); aplica(p.ob); desenhaCartao(p.tx, p) }
    posePendurada(prancheta.M); aplica(prancheta); for (const ob of CAIXAS) desmarca(ob.id); for (const ob of CAIXAS) if (ob.ini.sobre == null) caixaInicial(ob); for (const ob of CAIXAS) if (ob.ini.sobre != null) caixaInicial(ob); for (const ob of CAIXAS) if (ob.chao) marca(ob.chao.x, ob.chao.y, ob.chao.yaw, CX.w / 2, CX.d / 2, 2, ob.id); caixa = CAIXAS[0]; desenhaFolha(); e2 && e2.reinicia();
  }
  // primeira vez que entra no jogo: chega pela porta dos fundos
  function comeca(chegada) {
    if (S.comecou) return; S.comecou = true; S.rodando = true;
    if (chegada) { look([4.22, 22.62], [4.05, 18.6, 1.62]); const A = getA(); A && A.latch && A.latch([4.2, 1.2, -23.25], 'saida') }
    aviso(salvo.apelido ? 'Noite 1. Bata o ponto, ' + salvo.apelido + '.' : 'Noite 1. Bata o ponto.', 4.5);
  }

  // ---------------------------------------------------------------- teclas
  function tecla(e) {
    if (nomeAberto) {
      e.preventDefault && e.preventDefault(); if (e.repeat && e.code !== 'Backspace') return true;
      if (e.code === 'Enter' || e.code === 'NumpadEnter') { if (nomeTxt.trim().length >= 2) fechaNome(); else { uiNome.querySelector('.d').textContent = 'Pelo menos duas letras · Enter confirma'; } return true }
      if (e.code === 'Backspace') { nomeTxt = nomeTxt.slice(0, -1); desNome(); return true }
      if (e.code === 'Escape') return false;
      if (e.key && e.key.length === 1 && /[\p{L}\p{N} .'-]/u.test(e.key) && nomeTxt.length < 14) { nomeTxt += e.key; desNome(); som('e1_escreve', eye, -8, .6) }
      return true;
    }
    if (S.fim) return e.code !== 'Escape';
    if (e2 && e2.tecla(e)) return true;
    if ((e.code === 'KeyR') && !e.repeat && S.mao === 'prancheta' && S.lendo > .5 && G2.folha2) { pagina = 1 - pagina; desenhaFolha(); som('e1_papel', eye, -5, .6); return true }
    if (e.code === 'KeyE' && !e.repeat) { usar(); return true }
    if ((e.code === 'KeyQ') && !e.repeat) { if (S.mao === 'prancheta' && !S.ambas) { S.lendoAlvo = S.lendoAlvo > .5 ? 0 : 1; if (S.lendoAlvo) { som('e1_papel', eye, -6, .6); S.leuPrancheta = true; if (G2.folha2 && !S.dicaVerso) { S.dicaVerso = true; aviso('R vira a folha: a lista de reposição está atrás.', 4) } } } else if (S.mao === 'cartao') S.lendoAlvo = S.lendoAlvo > .5 ? 0 : 1; return true }
    if (e.code === 'KeyF' && S.ambas) { aviso('As duas mãos estão na caixa'); return true }
    if (e.code === 'F2') { e.preventDefault && e.preventDefault(); if (S.comecou && !S.fim) { S.min = Math.min(SEIS, S.min + 60); aviso('[teste] relógio adiantado: ' + fmt(S.min)) } return true }
    return false;
  }
  function botao(b, down) { if (e2 && e2.botao(b, down)) return true; if (b === 2) { if (S.mao === 'prancheta' && !S.ambas) { S.lendoAlvo = down ? 1 : 0; if (down) { som('e1_papel', eye, -6, .6); S.leuPrancheta = true } } else if (S.mao === 'cartao' && down) S.lendoAlvo = S.lendoAlvo > .5 ? 0 : 1; return true } return false }
  function usar() {
    if (seq || S.trava) return;
    if (e2 && e2.usar()) return;
    if (S.ambas === 'caixa') { poeCaixa(); return }
    if (alvoAt) { const [k, t, off] = alvoAt.txt(); if (k && !off) alvoAt.usa(); else if (t) aviso(t, 1.8); return }
  }

  // ---------------------------------------------------------------- por quadro
  let tt = 0, ultSeg = -1;
  const zonaDe = (x, y) => { if (!(Math.abs(x) < 13.05 && y > 0 && y < 23.25)) return 'fora'; if (y < 15.05) return 'loja'; if (x < -11 || (x < 3.2 && y > 20.1)) return 'estoque'; if (x < 3.2) return 'camara'; if (x > 5.3 && y > 19.1) return 'escritorio'; if (x > 5.3) return 'banheiro'; return 'fundos' };
  function passo(dt, ativo) {
    olho(); corpo(); tt += dt;
    if (avisoT > 0) { avisoT -= dt; if (avisoT <= 0) uiAviso.classList.remove('on') }
    // tempo
    if (S.rodando && ativo && !S.fim) { S.min = Math.min(SEIS, S.min + dt * .3); const z = zonaDe(P.x, P.y); S.zonas[z] = (S.zonas[z] || 0) + dt; S.lantT += dt; if (ctl.flash) S.lant += dt }
    const [hh, mm] = horas(); const sg = Math.floor(performance.now() / 1000) % 60;
    if (sg !== ultSeg) { ultSeg = sg; const d = Math.hypot(P.x - RL.p[0], P.y - RL.p[1]); if (ativo && d < 9) som('e1_tic', V3(...RL.p), -4 - d * 1.5, 1.4); }
    for (const m of MOST) poePonteiros(m, hh, mm, sg);
    // ler a folha de regras (olhar de perto por 3 s)
    if (ativo && !feito.regras && S.comecou) { for (const R0 of [[5.235, 18.6, F + 1.54], [12.97, 1.75, F + 1.58]]) { const dx = R0[0] - eye.x, dy = R0[1] - eye.y, dz = R0[2] - eye.z, d = Math.hypot(dx, dy, dz); if (d < 1.7 && (dx * vd.x + dy * vd.y + dz * vd.z) / d > .93 && !bloqueado(d)) { S.regrasT += dt; if (S.regrasT > 3) cumpre('regras'); break } } }
    // ler a prancheta / cartao
    S.lendo += (S.lendoAlvo - S.lendo) * dec(S.lendoAlvo > S.lendo ? 6.5 : 7.5, dt);
    passoSeq(dt);
    // o que esta segurando segue a pose (as maos vao junto)
    if (!seq) {
      if (S.mao === 'cartao' && segurando) { poseCartao(S.lendo, segurando.ob.M); aplica(segurando.ob); alvoMao('l', segurando.ob.M, GRIP.cartao, 1, polo(), 0, 0) }
      else if (S.mao === 'prancheta' && !S.ambas) { posePrancheta(S.lendo, prancheta.M); aplica(prancheta); alvoMao('l', prancheta.M, gripPrancheta(), 1, polo(), 0, 0) }
      if (S.ambas === 'caixa') { poseCaixaMao(caixa.M); aplica(caixa); maosCaixa(caixa.M, 1, 0, S.pranchetaBraco) }
      else if (!S.mao) { A_.l.w = 0; A_.r.w = 0 }
      if (S.ambas !== 'caixa') A_.r.w = 0;
    }
    if (e2) e2.passo(dt, ativo);
    // prancheta debaixo do braco enquanto carrega a caixa
    // (a prancheta debaixo do braco e posta depois do corpo, em depois())
    // mira: o que esta na frente e ao alcance
    alvoAt = null; let best = ALCANCE;
    if (ativo && !seq && !S.trava && !S.fim && !(e2 && e2.semMira)) {
      for (const c of COISAS) { const d = c.dist(); if (d + (c.prio || 0) < best && !bloqueado(d)) { best = d + (c.prio || 0); alvoAt = c } }
    }
    let txt = null;
    if (e2 && e2.txtModo && !seq && (txt = e2.txtModo())) { }
    else if (S.ambas === 'caixa' && !seq) txt = (G2.txtPoe && G2.txtPoe(caixa)) || ['E', 'Pôr a caixa no chão'];
    else if (alvoAt) txt = alvoAt.txt();
    if (txt && ativo) mostraAcao(txt[0], txt[1], txt[2], txt[3], txt[4]); else mostraAcao(null, null);
    uiMira.classList.toggle('on', !!alvoAt && ativo); uiMira.classList.toggle('perto', !!alvoAt && !(txt && txt[2]));
    for (const ob of todos) { ob.alvoReal = alvoAt && alvoAt.ob === ob ? 1 : 0; ob.real += (ob.alvoReal - ob.real) * dec(10, dt); ob.R.value = ob.real * (.75 + .25 * Math.sin(tt * 4.2)) }
  }
  // depois do corpo: o cartao e a prancheta ficam exatamente na mao (onde o braco conseguiu chegar)
  // visualizacao temporaria dos eixos (window.__eixos = true): verde = dedos, vermelho = palma, azul = polegar (mao real);
  // amarelo = palma pedida no encaixe, branco = do pulso pedido ate o real
  let eix = null;
  function eixos() {
    if (!window.__eixos) { if (eix) eix.visible = false; return }
    if (!eix) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(2 * 3 * 16), 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(2 * 3 * 16), 3)); eix = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ vertexColors: true, depthTest: false, transparent: true })); eix.frustumCulled = false; eix.renderOrder = 999; G && zones.int.add(eix) }
    eix.visible = true; const P_ = eix.geometry.attributes.position.array, C_ = eix.geometry.attributes.color.array; let k = 0;
    const L = (a, b, c) => { for (const v of [a, b]) { P_[k * 3] = v.x; P_[k * 3 + 1] = v.z; P_[k * 3 + 2] = -v.y; C_[k * 3] = c[0]; C_[k * 3 + 1] = c[1]; C_[k * 3 + 2] = c[2]; k++ } };
    for (const s_ of ['l', 'r']) {
      const M = her.maoM(s_, new THREE.Matrix4()), o = V3(0, 0, 0).setFromMatrixPosition(M), f = V3(0, 0, 0).setFromMatrixColumn(M, 0), n = V3(0, 0, 0).setFromMatrixColumn(M, 1), t = s_ === 'l' ? V3(0, 0, 0).crossVectors(n, f) : V3(0, 0, 0).crossVectors(f, n);
      L(o, o.clone().addScaledVector(f, .09), [0, 1, 0]); L(o, o.clone().addScaledVector(n, .06), [1, 0, 0]); L(o, o.clone().addScaledVector(t, .05), [0, .4, 1]);
      const a = A_[s_]; if (a.w > .01) { L(a.p, a.p.clone().addScaledVector(a.n, .05), [1, 1, 0]); L(a.p, o, [1, 1, 1]) } else { L(o, o, [0, 0, 0]); L(o, o, [0, 0, 0]) }
    }
    while (k < 32) { P_[k * 3] = P_[k * 3 + 1] = P_[k * 3 + 2] = 0; k++ }
    eix.geometry.attributes.position.needsUpdate = true; eix.geometry.attributes.color.needsUpdate = true;
  }
  function depois() {
    eixos(); e2 && e2.depois();
    if (S.pranchetaBraco) { poseBraco(prancheta.M); aplica(prancheta) }
    if (S.ambas === 'caixa' && S.caixaSegue && her.E.mw.l > .95 && her.E.mw.r > .95) { const Lm = her.maoM('l', new THREE.Matrix4()).multiply(_m2.copy(gUsoE).invert()), Rm = her.maoM('r', new THREE.Matrix4()).multiply(_m2.copy(gUsoD).invert()); mistura(Lm, Rm, .5, caixa.M); aplica(caixa) }
    if (seq) return;
    if (S.mao === 'cartao' && segurando && A_.l.w > .99 && her.E.mw.l > .97) { her.maoM('l', _m).multiply(GI.cartao); segurando.ob.M.copy(_m); aplica(segurando.ob) }
    else if (S.mao === 'prancheta' && !S.ambas && her.E.mw.l > .97) { her.maoM('l', _m).multiply(_m2.copy(gripPrancheta()).invert()); prancheta.M.copy(_m); aplica(prancheta) }
  }
  function pausa(p) { if (nomeAberto) uiNome.classList.toggle('on', !p); if (p) { mostraAcao(null, null); uiMira.classList.remove('on') } }
  { const sb = document.querySelector('#sub'); if (sb) sb.textContent = 'Noite 1 · Segunda, 14 de novembro de 1994' }
  // ---------------------------------------------------------------- etapa 2 (faxina e prateleira)
  const api = { V3, cl, ss, dec, lerp, F, mb, ori, mistura, objeto, addParte, aplica, matE, plano, disco, canvasTex, PAPEL, raioOBB, bloqueado, pega, pinca, alvoMao, A_, eye, vd, fw, rt, UP, corpo, polo, poloD, poloE, contato, rodaSeq,
    get seq() { return seq }, get alvo() { return alvoAt }, get caixa() { return caixa }, CAIXAS, CX, C2, poeAbas, caixaChao, S, som, aviso, mostraAcao, cumpre, lembra, TAREFAS, feito, desenhaFolha, get pagina() { return pagina }, set pagina(v) { pagina = v },
    marca, desmarca, livre, livreP, DCX, B2T, fmt, angL, horas, COISAS, G2, GRIP, poseBraco, posePrancheta, gripPrancheta, prancheta, todos, get lanternaAntes() { return lanternaAntes }, set lanternaAntes(v) { lanternaAntes = v }, zonaDe, SEIS, salvo, grava, ladoGondola, uiMira };
  let e2 = null;
  try { e2 = await criaEtapa2(o, api) } catch (er) { console.error('etapa2', er && er.stack || er) }
  // etapa 3 (Ray entra na loja): por cima da etapa 2 (os ganchos da 3 vem primeiro)
  try { if (e2) e2 = await criaEtapa3(o, api, e2) } catch (er) { console.error('etapa3', er && er.stack || er) }
  return { api, passo, depois, tecla, botao, comeca, pausa, reinicia, S, get trava() { return S.trava || nomeAberto || !!(e2 && e2.trava) }, get carrega() { return !!S.ambas || !!(e2 && e2.carrega) }, get vel() { return e2 ? e2.vel : 1 }, get semCorrer() { return !!(e2 && e2.semCorrer) }, molhado: () => !!(e2 && e2.molhado()), mouse: (x, y) => !!(e2 && e2.mouse(x, y)), get e2() { return e2 }, feito, salvo, cracha, PESS, caixa, prancheta, COISAS, poeCaixa, pegaCaixa, get alvo() { return alvoAt } };
}
