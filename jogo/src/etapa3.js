// etapa 3 (Ray entra na loja): andar, escolher, pagar. caixa com troco.
// o motorista sai da animacao gravada depois de fechar o tanque, atravessa o patio, entra pela porta automatica,
// pega o cafe moido no corredor 2 (e as vezes um salgadinho), poe tudo no balcao e espera.
// o jogador passa cada produto no leitor (um bipe por produto), soma a bomba 3 no console, aperta TOTAL,
// pega o dinheiro do balcao, registra (a gaveta abre com o sino), guarda as notas, separa o troco na gaveta,
// entrega o troco, destaca o recibo, ensaca e poe a sacola no balcao. Ray pega e volta para a caminhonete.
// troco a menos: ele reclama e espera; troco a mais: sai do salario. a gaveta prende no ultimo centimetro.
import * as THREE from 'three';
import * as SH from './shaders.js';

export async function criaEtapa3(o, A, e2) {
  const { H, blob, gun, zones, P, cli, dyn, getA, ground, CM, CMd, doors, her, ext, mk, TX, NILC } = o;
  const { V3, cl, ss, dec, lerp, F, mb, mistura, objeto, aplica, matE, plano, canvasTex, raioOBB, bloqueado, pega, pinca, alvoMao, A_, eye, vd, fw, rt, UP, corpo, polo, poloD, rodaSeq, S, aviso, mostraAcao, cumpre, TAREFAS, feito, desenhaFolha, COISAS, B2T, horas, salvo, grava } = A;
  const E2 = A.E2; const I3 = H.etapa3; if (!I3 || !E2) return e2;
  const PI = Math.PI, CT = F + .98, M4 = () => new THREE.Matrix4(), Q4 = () => new THREE.Quaternion();
  const u = v => ({ value: v }), R0 = u(0), ri = (a, b) => a + Math.random() * (b - a), esc = L => L[Math.floor(Math.random() * L.length)];
  const volta = a => Math.atan2(Math.sin(a), Math.cos(a));
  const Au = () => getA();
  const tocar = (n, p, g = 0, op = {}) => { const a = Au(); if (a && a.som) a.som(n, p ? [p.x, p.z !== undefined ? p.z : CT, -(p.y)] : null, { g, ref: op.ref || 1.2, taxa: op.taxa || 1, rev: op.rev, atraso: op.atraso || 0 }) };
  const $m = M4(), $m2 = M4(), $m3 = M4(), $v = V3(0, 0, 0), $v2 = V3(0, 0, 0), $v3 = V3(0, 0, 0), $q = Q4();
  const grupo = () => { const g = new THREE.Group(); g.matrixAutoUpdate = false; zones.int.add(g); return g };
  const malha = (g, mat, pai) => { const m = new THREE.Mesh(g, mat); m.matrixAutoUpdate = false; m.frustumCulled = false; (pai || zones.int).add(m); return m };
  const poeM = (obj, M) => { obj.matrix.copy(B2T).multiply(M); obj.matrixWorldNeedsUpdate = true };
  const fmt$ = v => '$' + (Math.round(v * 100) / 100).toFixed(2), cents = v => Math.round(v * 100);
  const txtValor = c => c >= 100 ? '$' + (c / 100).toFixed(2) : c + '¢';

  // ======================================================================== interface: legenda e troco
  const css = document.createElement('style'); css.textContent = `
#e3-leg{position:fixed;left:8%;right:8%;bottom:20%;text-align:center;font:400 21px "HC Elite",monospace;color:#f2ead6;text-shadow:0 1px 4px #000,0 0 10px rgba(0,0,0,.9);opacity:0;transition:opacity .35s;pointer-events:none;z-index:21}
#e3-leg.on{opacity:1}#e3-leg b{font-weight:400;color:#d9b98a;letter-spacing:.08em;margin-right:10px}
#e3-troco{position:fixed;left:0;right:0;top:calc(50% + 64px);text-align:center;font:500 15px "HC Oswald",Oswald,sans-serif;letter-spacing:.07em;color:#e8dcc0;text-shadow:0 1px 4px #000;opacity:0;transition:opacity .2s;pointer-events:none;z-index:20}
#e3-troco.on{opacity:.92}#e3-troco .ok{color:#9fe0a8}#e3-troco .mais{color:#f0b080}`; document.head.appendChild(css);
  const uiLeg = document.createElement('div'); uiLeg.id = 'e3-leg'; document.body.appendChild(uiLeg);
  const uiTroco = document.createElement('div'); uiTroco.id = 'e3-troco'; document.body.appendChild(uiTroco);
  let legT = 0; const legenda = (t, d = 3.2) => { uiLeg.innerHTML = '<b>RAY</b>' + t; uiLeg.classList.add('on'); legT = d };

  // ======================================================================== tarefa na prancheta
  if (!TAREFAS.find(t => t.id === 'caixa')) { const i = TAREFAS.findIndex(t => t.id === 'regras'); TAREFAS.splice(i + 1, 0, { id: 'caixa', curto: 'primeira venda', txt: 'Atender o cliente no caixa.' }); desenhaFolha() }

  // ======================================================================== caixa registradora: referencial
  const REG = I3.bandeja.reg, RZ = REG.rz, RC = Math.cos(RZ), RS = Math.sin(RZ);
  const regW = (x, y, z, o_ = V3(0, 0, 0)) => o_.set(REG.p[0] + RC * x - RS * y, REG.p[1] + RS * x + RC * y, REG.p[2] + z);
  const MREG = M4().makeRotationZ(RZ).setPosition(REG.p[0], REG.p[1], REG.p[2]);
  const CURSO = I3.bandeja.curso;
  const GAV = { o: 0, alvo: 0, trava: false, M: M4(), dx: 0, dy: 0 };
  const gavG = dyn && dyn.gaveta; if (gavG) { gavG.matrixAutoUpdate = false; zones.int.add(gavG) }
  // M da gaveta: referencial do caixa deslocado para dentro quando fecha
  function poseGaveta() {
    const k = (1 - GAV.o) * CURSO; GAV.M.copy(MREG).multiply($m.makeTranslation(0, k, 0));
    const dx = -RS * k, dy = RC * k; if (gavG) { gavG.matrix.makeTranslation(dx, 0, -dy); gavG.matrixWorldNeedsUpdate = true }
    bandeja.M.copy(GAV.M); aplica(bandeja); poeM(conteudo, GAV.M);
    for (let i = 0; i < 4; i++) { const pr = presilhas[i]; pr.M.copy(GAV.M).multiply($m.makeTranslation(NOTAS_C[i][0], I3.presilha.piv[1], I3.presilha.piv[2])).multiply($m2.makeRotationX(pr.ang)); aplica(pr) }
  }

  // ======================================================================== dinheiro: texturas das notas (impressas aqui, estilo 1994)
  const NOTA_W = .156, NOTA_H = .0663, NOME = { 1: 'ONE', 5: 'FIVE', 10: 'TEN', 20: 'TWENTY', 50: 'FIFTY' };
  function desenhaNota(v, frente) {
    const T = canvasTex(512, 218), x = T.x, w = 512, h = 218; const R = (s => () => (s = (s * 9301 + 49297) % 233280) / 233280)(v * 7 + (frente ? 1 : 3));
    x.fillStyle = frente ? '#dcdcc6' : '#d2dcc6'; x.fillRect(0, 0, w, h);
    // fibras e manchas do papel
    for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(${R() < .5 ? '170,40,40' : '40,60,170'},${.05 + R() * .08})`; x.fillRect(R() * w, R() * h, 1 + R() * 3, 1) }
    const verde = frente ? '#1e3b2b' : '#27553a', tinta = frente ? '#1b1d1b' : verde;
    // moldura trabalhada
    x.strokeStyle = tinta; x.lineWidth = 3; x.strokeRect(10, 10, w - 20, h - 20); x.lineWidth = 1; x.strokeRect(16, 16, w - 32, h - 32);
    for (let i = 0; i < 120; i++) { const t = i / 120 * Math.PI * 2; x.beginPath(); x.ellipse(w / 2, h / 2, w / 2 - 20 - 4 * Math.sin(t * 9), h / 2 - 20 - 4 * Math.cos(t * 7), 0, t, t + .05); x.stroke() }
    x.fillStyle = tinta; x.textAlign = 'center'; x.textBaseline = 'middle';
    if (frente) {
      // retrato no oval (gravura: linhas finas)
      x.save(); x.beginPath(); x.ellipse(w / 2, h / 2 + 2, 52, 66, 0, 0, Math.PI * 2); x.fillStyle = '#e8e6d4'; x.fill(); x.clip();
      for (let yy = h / 2 - 70; yy < h / 2 + 72; yy += 2.2) { x.strokeStyle = 'rgba(30,30,28,.55)'; x.lineWidth = .8; x.beginPath(); x.moveTo(w / 2 - 60, yy); x.lineTo(w / 2 + 60, yy + 3); x.stroke() }
      x.fillStyle = 'rgba(25,25,22,.72)'; x.beginPath(); x.ellipse(w / 2, h / 2 - 12, 22, 28, 0, 0, Math.PI * 2); x.fill(); x.beginPath(); x.ellipse(w / 2, h / 2 + 48, 44, 30, 0, 0, Math.PI * 2); x.fill(); x.restore();
      x.strokeStyle = tinta; x.lineWidth = 2.5; x.beginPath(); x.ellipse(w / 2, h / 2 + 2, 52, 66, 0, 0, Math.PI * 2); x.stroke();
      x.font = '600 15px "HC Elite",Georgia,serif'; x.fillText('FEDERAL RESERVE NOTE', w / 2, 30); x.font = '700 17px Georgia,serif'; x.fillText('THE UNITED STATES OF AMERICA', w / 2, 48);
      x.font = '700 18px Georgia,serif'; x.fillText(NOME[v] + (v === 1 ? ' DOLLAR' : ' DOLLARS'), w / 2, h - 30);
      // selo verde (direita) e preto (esquerda), numeros de serie
      x.strokeStyle = '#2d6a45'; x.lineWidth = 2; for (let i = 0; i < 22; i++) { const t = i / 22 * Math.PI * 2; x.beginPath(); x.moveTo(w - 128 + Math.cos(t) * 14, h / 2 + 20 + Math.sin(t) * 14); x.lineTo(w - 128 + Math.cos(t) * 24, h / 2 + 20 + Math.sin(t) * 24); x.stroke() }
      x.fillStyle = '#2d6a45'; x.beginPath(); x.arc(w - 128, h / 2 + 20, 12, 0, 7); x.fill();
      x.fillStyle = tinta; x.beginPath(); x.arc(128, h / 2 + 8, 22, 0, 7); x.fill(); x.fillStyle = '#dcdcc6'; x.font = '700 20px Georgia,serif'; x.fillText('B', 128, h / 2 + 9);
      x.fillStyle = '#2d6a45'; x.font = '700 14px "Courier New",monospace'; const sn = 'B ' + String(Math.floor(R() * 9e7 + 1e7)) + ' ' + 'ACDE'[Math.floor(R() * 4)]; x.fillText(sn, 112, 62); x.fillText(sn, w - 112, h - 52);
      x.fillStyle = tinta; x.font = '700 34px Georgia,serif'; for (const [px, py] of [[44, 42], [w - 44, 42], [44, h - 40], [w - 44, h - 40]]) x.fillText(String(v), px, py);
    } else {
      x.fillStyle = '#e3e8d8'; x.beginPath(); x.ellipse(w / 2, h / 2, 110, 62, 0, 0, Math.PI * 2); x.fill(); x.strokeStyle = verde; x.lineWidth = 2; x.stroke();
      for (let yy = h / 2 - 50; yy < h / 2 + 52; yy += 3) { x.strokeStyle = 'rgba(39,85,58,.45)'; x.lineWidth = 1; x.beginPath(); x.moveTo(w / 2 - 95, yy); x.lineTo(w / 2 + 95, yy); x.stroke() }
      x.fillStyle = verde; x.font = '700 18px Georgia,serif'; x.fillText('THE UNITED STATES OF AMERICA', w / 2, 30); x.font = '700 15px Georgia,serif'; x.fillText('IN GOD WE TRUST', w / 2, h / 2 - 48);
      x.font = '700 26px Georgia,serif'; x.fillText(NOME[v], w / 2, h - 28); x.font = '700 44px Georgia,serif'; x.fillText(String(v), 52, h / 2); x.fillText(String(v), w - 52, h / 2);
    }
    // gasta: dobras e sujeira nas bordas
    const gr = x.createRadialGradient(w / 2, h / 2, 60, w / 2, h / 2, w / 1.6); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(70,60,40,.28)'); x.fillStyle = gr; x.fillRect(0, 0, w, h);
    x.strokeStyle = 'rgba(255,255,255,.18)'; x.lineWidth = 2; x.beginPath(); x.moveTo(w * .5 + 8, 0); x.lineTo(w * .5 - 4, h); x.stroke(); x.strokeStyle = 'rgba(0,0,0,.08)'; x.beginPath(); x.moveTo(w * .5 + 10, 0); x.lineTo(w * .5 - 2, h); x.stroke();
    T.t.needsUpdate = true; return T.t;
  }
  const TEXN = {}; for (const v of [1, 5, 10, 20, 50]) TEXN[v] = { f: desenhaNota(v, true), c: desenhaNota(v, false) };
  const MATN = {}; for (const v in TEXN) MATN[v] = { f: matE('papel', R0, TEXN[v].f), c: matE('papel', R0, TEXN[v].c) };
  const MATB = matE('papel', R0); const GEON = plano(NOTA_W, NOTA_H, [255, 255, 255], 1, 2);
  // nota solta: frente e verso (no plano xy local, frente para +z)
  function novaNota(v) {
    const g = grupo(); const f = malha(GEON, MATN[v].f, g); const c = malha(GEON, MATN[v].c, g); c.matrix.makeRotationY(PI).setPosition(0, -.00025, 0);
    f.matrix.identity(); return { tipo: 'nota', v, g, M: M4(), vis: true };
  }
  // moedas (malha do pacote; cada moeda e uma copia)
  const MOEDA_OBJ = {}; for (const v of [1, 5, 10, 25]) MOEDA_OBJ[v] = (ext.OBJ['moeda' + v] || [])[0];
  const MATM = { aco: matE('aco', R0), cobre: matE('cobre', R0) };
  const matMoeda = v => v === 1 ? MATM.cobre : MATM.aco;
  function novaMoeda(v) { const g = grupo(); const q = MOEDA_OBJ[v]; if (q) malha(q.g, matMoeda(v), g).matrix.identity(); return { tipo: 'moeda', v, g, M: M4(), vis: true } }
  const POOL = { nota: {}, moeda: {} };
  function pega$(tipo, v) { const L = (POOL[tipo][v] = POOL[tipo][v] || []); const d = L.pop() || (tipo === 'nota' ? novaNota(v) : novaMoeda(v)); d.g.visible = true; return d }
  function solta$(d) { d.g.visible = false; (POOL[d.tipo][d.v] = POOL[d.tipo][d.v] || []).push(d) }
  const poe$ = d => poeM(d.g, d.M);
  // geometria mesclada (pilhas de moedas na concha)
  function mescla(geo, Ms) {
    const pA = geo.attributes.position.array, nA = geo.attributes.aN.array, cA = geo.attributes.aC.array, ix = geo.index.array, n = pA.length / 3, k = Ms.length;
    const P_ = new Float32Array(n * 3 * k), N_ = new Int8Array(n * 4 * k), C_ = new Uint8Array(n * 4 * k), U_ = new Float32Array(n * 2 * k), I_ = new Uint32Array(ix.length * k); const nm = new THREE.Matrix3();
    for (let j = 0; j < k; j++) {
      const e = Ms[j].elements; nm.setFromMatrix4(Ms[j]);
      for (let i = 0; i < n; i++) {
        const x = pA[i * 3], y = pA[i * 3 + 1], z = pA[i * 3 + 2], o_ = (j * n + i);
        P_[o_ * 3] = e[0] * x + e[4] * y + e[8] * z + e[12]; P_[o_ * 3 + 1] = e[1] * x + e[5] * y + e[9] * z + e[13]; P_[o_ * 3 + 2] = e[2] * x + e[6] * y + e[10] * z + e[14];
        const a = nA[i * 4] / 127, b = nA[i * 4 + 1] / 127, c = nA[i * 4 + 2] / 127; const q = nm.elements; let X = q[0] * a + q[3] * b + q[6] * c, Y = q[1] * a + q[4] * b + q[7] * c, Z = q[2] * a + q[5] * b + q[8] * c; const l = Math.hypot(X, Y, Z) || 1;
        N_[o_ * 4] = Math.round(X / l * 127); N_[o_ * 4 + 1] = Math.round(Y / l * 127); N_[o_ * 4 + 2] = Math.round(Z / l * 127); N_[o_ * 4 + 3] = nA[i * 4 + 3];
        for (let q_ = 0; q_ < 4; q_++) C_[o_ * 4 + q_] = cA[i * 4 + q_];
      }
      for (let i = 0; i < ix.length; i++) I_[j * ix.length + i] = ix[i] + j * n;
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P_, 3)); g.setAttribute('aN', new THREE.BufferAttribute(N_, 4, true)); g.setAttribute('aC', new THREE.BufferAttribute(C_, 4, true)); g.setAttribute('uv', new THREE.BufferAttribute(U_, 2)); g.setIndex(new THREE.BufferAttribute(I_, 1)); g.computeBoundingSphere(); return g;
  }

  // ======================================================================== bandeja, presilhas e o conteudo da gaveta
  const bandeja = objeto('bandeja'); bandeja.R.value = 0;
  const NOTAS_C = I3.bandeja.notas, MOEDAS_C = I3.bandeja.moedas, ORDN = I3.bandeja.ordemN, ORDM = I3.bandeja.ordemM, WN = I3.bandeja.wn, DN = I3.bandeja.dn, WM = I3.bandeja.wm, DMo = I3.bandeja.dm;
  const presilhas = []; for (let i = 0; i < 4; i++) { const p_ = objeto('presilha'); p_.ang = 0; p_.alvo = 0; presilhas.push(p_) }
  const conteudo = grupo();
  // fundo inicial do caixa (US$ 162,50 em notas e moedas)
  const GAVETA = { n: { 20: 2, 10: 5, 5: 10, 1: 30 }, m: { 25: 40, 10: 50, 5: 40, 1: 50 } };
  const totalGaveta = () => { let c = 0; for (const v in GAVETA.n) c += GAVETA.n[v] * v * 100; for (const v in GAVETA.m) c += GAVETA.m[v] * v; return c };
  const pilhas = {}, piles = {};
  const EDGE = matE('papel', R0); const geoLado = new THREE.BoxGeometry(1, 1, 1); { const n = geoLado.attributes.position.count, N_ = new Int8Array(n * 4), C_ = new Uint8Array(n * 4); const nr = geoLado.attributes.normal.array; for (let i = 0; i < n; i++) { N_[i * 4] = nr[i * 3] * 127; N_[i * 4 + 1] = nr[i * 3 + 1] * 127; N_[i * 4 + 2] = nr[i * 3 + 2] * 127; N_[i * 4 + 3] = 90; C_[i * 4] = 208; C_[i * 4 + 1] = 212; C_[i * 4 + 2] = 196; C_[i * 4 + 3] = 255 } geoLado.setAttribute('aN', new THREE.BufferAttribute(N_, 4, true)); geoLado.setAttribute('aC', new THREE.BufferAttribute(C_, 4, true)) }
  // pilha de notas: corpo (papel visto de lado), a nota de cima com textura e duas um pouco tortas logo abaixo
  function montaPilha(i) {
    const v = ORDN[i], n = GAVETA.n[v], c = NOTAS_C[i]; let P_ = pilhas[v]; if (!P_) { P_ = pilhas[v] = { g: new THREE.Group(), sem: 1 }; P_.g.matrixAutoUpdate = false; conteudo.add(P_.g); P_.top = []; for (let k = 0; k < 3; k++) { const m = new THREE.Mesh(GEON, MATN[v].f); m.matrixAutoUpdate = false; m.frustumCulled = false; P_.g.add(m); P_.top.push(m) } P_.lado = new THREE.Mesh(geoLado, EDGE); P_.lado.matrixAutoUpdate = false; P_.lado.frustumCulled = false; P_.g.add(P_.lado) }
    const esp = .00028, h = Math.max(0, n) * esp, R_ = (s => () => (s = (s * 9301 + 49297) % 233280) / 233280)(v * 13 + n);
    // nota deitada ao longo da casa (comprimento no eixo y da gaveta), frente para cima, topo virado para o jogador
    for (let k = 0; k < 3; k++) { const m = P_.top[k]; m.visible = n > k; if (!m.visible) continue; const z = c[2] + h - k * esp * 2.5 + .0002; m.matrix.makeRotationZ(PI / 2 + (R_() - .5) * (k ? .07 : .03)).setPosition(c[0] + (R_() - .5) * .004, c[1] + (R_() - .5) * .005, z) }
    P_.lado.visible = n > 1; P_.lado.matrix.makeScale(NOTA_H - .002, NOTA_W - .003, Math.max(.0001, h - .0003)).setPosition(c[0], c[1], c[2] + h / 2);
  }
  // concha de moedas: pilha desarrumada (cada moeda uma copia)
  function montaConcha(i) {
    const v = ORDM[i]; const c = MOEDAS_C[i]; if (!v) return; const n = Math.min(60, GAVETA.m[v]); const q = MOEDA_OBJ[v]; if (!q) return;
    let m = piles[v]; if (m && m.n === n) return; if (m) { conteudo.remove(m.m); m.m.geometry.dispose() }
    const R_ = (s => () => (s = (s * 9301 + 49297) % 233280) / 233280)(v * 31 + 7); const Ms = []; const r = I3.moedas[String(v)].r, t = I3.moedas[String(v)].t;
    const W = WM * .5 - r - .003, D = DMo * .5 - r - .006;
    for (let k = 0; k < n; k++) { const lay = Math.floor(k / 6), px = c[0] + (R_() * 2 - 1) * W, py = c[1] + (R_() * 2 - 1) * D * .8 - .004; const curva = .012 * (1 - Math.cos(PI * (py - (c[1] - DMo / 2)) / DMo)) * 0; const z = c[2] + t * lay * .9 + curva + .001 + (R_() * .0008); Ms.push(M4().makeRotationFromEuler(new THREE.Euler((R_() - .5) * .35, (R_() - .5) * .35, R_() * 6.28)).setPosition(px, py, z)) }
    if (!n) { piles[v] = { n: 0, m: new THREE.Object3D() }; return }
    const mm = new THREE.Mesh(mescla(q.g, Ms), matMoeda(v)); mm.matrixAutoUpdate = false; mm.frustumCulled = false; conteudo.add(mm); piles[v] = { n, m: mm };
  }
  // rolos de moeda (papel) na primeira concha: so enfeite
  { const g_ = new THREE.CylinderGeometry(.0135, .0135, .06, 14); g_.rotateZ(PI / 2); const n = g_.attributes.position.count, N_ = new Int8Array(n * 4), C_ = new Uint8Array(n * 4); const nr = g_.attributes.normal.array; for (let i = 0; i < n; i++) { N_[i * 4] = nr[i * 3] * 127; N_[i * 4 + 1] = nr[i * 3 + 1] * 127; N_[i * 4 + 2] = nr[i * 3 + 2] * 127; N_[i * 4 + 3] = 110; C_[i * 4] = i % 7 < 3 ? 190 : 170; C_[i * 4 + 1] = 120; C_[i * 4 + 2] = 80; C_[i * 4 + 3] = 255 } g_.setAttribute('aN', new THREE.BufferAttribute(N_, 4, true)); g_.setAttribute('aC', new THREE.BufferAttribute(C_, 4, true));
    const c = MOEDAS_C[0]; for (let k = 0; k < 3; k++) { const m = new THREE.Mesh(g_, matE('papel', R0)); m.matrixAutoUpdate = false; m.frustumCulled = false; m.matrix.makeRotationZ(PI / 2 + (k - 1) * .06).setPosition(c[0] + (k - 1) * .0185, c[1] - .004, c[2] + .014); conteudo.add(m) } }
  const refazGaveta = () => { for (let i = 0; i < 4; i++) montaPilha(i); for (let i = 1; i < 5; i++) montaConcha(i) };
  refazGaveta(); poseGaveta();

  // ======================================================================== visores (VFD verde), console das bombas, leitor, recibo
  // material que acende (visores): cor do mapa * uEm, mais um pouco da luz da cena
  const matEm = (tex, k = 1) => mk(SH.CVS, SH.CFS, { uMt: u(new THREE.Vector4(.25, 0, .6, 0)), uEm: u(V3(k, k, k)), uPk: u(0), eP: u(NILC), uSeta: u(0), det: u(TX.det), detn: u(TX.detn), uRealce: R0, map: u(tex) }, { defines: { MAPA: 1, EMITE: 1 } });
  function painel(w, h, pw, ph, pos, xa, ya) {
    const T = canvasTex(pw, ph); const m = new THREE.Mesh(plano(w, h, [255, 255, 255], 1), matEm(T.t, 1)); m.material.side = THREE.FrontSide; m.matrixAutoUpdate = false; m.frustumCulled = false; zones.int.add(m);
    const M = M4(); const za = V3(0, 0, 0).crossVectors(xa, ya).normalize(); M.makeBasis(xa, ya, za).setPosition(pos); poeM(m, M); return { T, m, M };
  }
  // material emissivo simples (o shader da cena acende pelo uEm * mapa)
  function acende(pn, k) { const un = pn.m.material.uniforms; if (un.uEm) un.uEm.value.setScalar(k) }
  // visor do operador (de frente para o jogador) e o do cliente (em cima, para tras): posicoes no referencial do caixa
  const VIS = { op: null, cli: null, txt: ['', ''], total: null };
  {
    const xa = V3(RC, RS, 0), dn = V3(-RS, RC, 0);
    const yaO = V3(0, 0, 1).multiplyScalar(Math.cos(.5)).addScaledVector(dn, Math.sin(.5)).normalize();
    VIS.op = painel(.16, .032, 512, 102, regW(.03, window.__VO ? __VO[0] : -.078, window.__VO ? __VO[1] : .487), xa, yaO);
    const xb = xa.clone().multiplyScalar(-1), yaC = V3(0, 0, 1).multiplyScalar(Math.cos(.25)).addScaledVector(dn, -Math.sin(.25)).normalize();
    VIS.cli = painel(.15, .03, 512, 102, regW(-.004, window.__VC ? __VC[0] : .128, window.__VC ? __VC[1] : .468), xb, yaC);
  }
  function escreveVisor(l1, l2) {
    const k = l1 + '|' + l2; if (k === VIS.k) return; VIS.k = k;
    for (const pn of [VIS.op, VIS.cli]) {
      const x = pn.T.x, w = pn.T.c.width, h = pn.T.c.height; x.fillStyle = '#04100d'; x.fillRect(0, 0, w, h);
      x.font = `700 ${Math.round(h * .40)}px "Courier New",monospace`; x.textBaseline = 'middle'; x.shadowColor = '#3cf0b4'; x.shadowBlur = 10; x.fillStyle = '#7dffd2';
      x.textAlign = 'left'; x.fillText(l1, w * .04, h * .3); x.textAlign = 'right'; x.fillText(l2, w * .96, h * .72); x.shadowBlur = 0;
      // grade do vfd
      x.fillStyle = 'rgba(0,0,0,.35)'; for (let i = 0; i < w; i += 4) x.fillRect(i, 0, 1, h); pn.T.t.needsUpdate = true; acende(pn, .9);
    }
  }
  // console das bombas: quatro blocos, cada um com o numero e o valor
  const CON = I3.console; const CONp = painel(CON.w, CON.h, 512, 330, V3(...CON.c).applyAxisAngle(V3(0, 0, 1), CON.rz).add(V3(...CON.p)).addScaledVector(V3(...CON.up).applyAxisAngle(V3(0, 0, 1), CON.rz), .0008), V3(Math.cos(CON.rz), Math.sin(CON.rz), 0), V3(...CON.ax).applyAxisAngle(V3(0, 0, 1), CON.rz));
  const BOMBAS = [{ n: 1, st: 'livre' }, { n: 2, st: 'livre' }, { n: 3, st: 'livre', v: 0, gal: 0 }, { n: 4, st: 'livre' }];
  let conPisca = 0, conK = '';
  function desenhaConsole(t) {
    const pis = Math.floor(t * 2) % 2; const k = BOMBAS.map(b => b.st + (b.v || 0).toFixed(2) + (b.st === 'espera' ? pis : '')).join('|'); if (k === conK) return; conK = k;
    const x = CONp.T.x, w = 512, h = 330; x.fillStyle = '#1c1e20'; x.fillRect(0, 0, w, h); x.fillStyle = '#c9c2ae'; x.font = '600 20px Oswald,Arial Narrow,sans-serif'; x.textAlign = 'left'; x.fillText('GILBARCO  ·  PUMP CONTROL', 18, 30);
    for (let i = 0; i < 4; i++) {
      const b = BOMBAS[i], bx = 14 + i * 124, by = 46; x.fillStyle = '#2a2c2f'; x.fillRect(bx, by, 112, 150); x.fillStyle = '#c9c2ae'; x.font = '700 26px Oswald,Arial Narrow,sans-serif'; x.textAlign = 'center'; x.fillText(String(b.n), bx + 56, by + 28);
      x.fillStyle = '#080604'; x.fillRect(bx + 8, by + 44, 96, 44); x.font = '700 30px "Courier New",monospace'; x.shadowColor = '#ff4020'; x.shadowBlur = 8;
      let s = '', cor = '#ff5a30'; if (b.st === 'abast') s = (b.v || 0).toFixed(2); else if (b.st === 'espera') { s = pis ? (b.v || 0).toFixed(2) : ''; } else if (b.st === 'somada') { s = (b.v || 0).toFixed(2); cor = '#ffb040' } else s = '--.--';
      x.fillStyle = cor; x.fillText(s, bx + 56, by + 68); x.shadowBlur = 0;
      x.fillStyle = b.st === 'espera' ? (pis ? '#ff3020' : '#3a1008') : b.st === 'abast' ? '#30d040' : '#20261e'; x.beginPath(); x.arc(bx + 56, by + 112, 9, 0, 7); x.fill();
      x.fillStyle = '#8c8676'; x.font = '500 15px Oswald,Arial Narrow,sans-serif'; x.fillText(b.st === 'abast' ? 'ABASTECENDO' : b.st === 'espera' ? 'PAGAR' : b.st === 'somada' ? 'NA VENDA' : 'LIVRE', bx + 56, by + 138);
    }
    x.fillStyle = '#8c8676'; x.font = '500 16px Oswald,Arial Narrow,sans-serif'; x.textAlign = 'left'; x.fillText('APERTE O NÚMERO PARA SOMAR NA VENDA', 18, 226); x.fillText('$3.19 / GAL  REGULAR', 18, 252);
    CONp.T.t.needsUpdate = true; acende(CONp, .55);
  }
  // luz vermelha do leitor (janela): um quadrado que brilha; pisca forte no bipe
  const LEI = I3.leitor; const leiT = canvasTex(128, 96); { const x = leiT.x; x.fillStyle = '#000'; x.fillRect(0, 0, 128, 96); x.strokeStyle = 'rgba(255,40,30,.9)'; x.lineWidth = 2; for (let i = 0; i < 7; i++) { x.beginPath(); x.moveTo(10, 10 + i * 12); x.lineTo(118, 86 - i * 12); x.stroke() } for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(12 + i * 26, 8); x.lineTo(12 + i * 26, 88); x.stroke() } leiT.t.needsUpdate = true }
  const LEIp = (() => { const m = new THREE.Mesh(plano(LEI.vidro[0], LEI.vidro[1], [255, 255, 255], 1), new THREE.MeshBasicMaterial({ map: leiT.t, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, color: new THREE.Color(1, .25, .2) })); m.matrixAutoUpdate = false; m.frustumCulled = false; m.renderOrder = 7; zones.int.add(m); const M = M4().makeRotationZ(LEI.rz).setPosition(LEI.p[0], LEI.p[1], LEI.p[2] + LEI.vidro[2] + .0006); poeM(m, M); return { m, M } })();
  let leiFlash = 0;
  const LEIc = V3(LEI.p[0], LEI.p[1], LEI.p[2] + LEI.alto);

  // recibo: fita de papel saindo da impressora do caixa
  const REC_W = .057, REC = { on: false, L: 0, alvoL: 0, T: canvasTex(256, 1024), m: null, solto: false, M: M4(), linhas: [] };
  { const g = new THREE.PlaneGeometry(1, 1); g.translate(0, -.5, 0); const n = g.attributes.position.count, N_ = new Int8Array(n * 4), C_ = new Uint8Array(n * 4).fill(255); for (let i = 0; i < n; i++) { N_[i * 4 + 2] = 127; N_[i * 4 + 3] = 127 } g.setAttribute('aN', new THREE.BufferAttribute(N_, 4, true)); g.setAttribute('aC', new THREE.BufferAttribute(C_, 4, true));
    REC.m = new THREE.Mesh(g, matE('papel', R0, REC.T.t)); REC.m.matrixAutoUpdate = false; REC.m.frustumCulled = false; REC.m.visible = false; zones.int.add(REC.m); REC.m.material.side = THREE.DoubleSide }
  const RECslot = regW(window.__RS ? __RS[0] : .255, window.__RS ? __RS[1] : -.115, window.__RS ? __RS[2] : .53), RECdir = V3(-RS, RC, 0).multiplyScalar(-1);
  function desenhaRecibo(L) {
    const x = REC.T.x, w = 256, h = 1024; x.fillStyle = '#f3f0e6'; x.fillRect(0, 0, w, h); x.fillStyle = '#2b2a36'; x.textAlign = 'left'; x.font = '15px "Courier New",monospace';
    let y = 24; const ln = (a, b = '', c) => { x.textAlign = c ? 'center' : 'left'; x.fillText(a, c ? w / 2 : 10, y); if (b) { x.textAlign = 'right'; x.fillText(b, w - 10, y) } y += 19 };
    ln('HOLLOW CREEK 24H', '', 1); ln('GAS & GROCERY - RT. 9', '', 1); ln('HOLLOW CREEK, PA', '', 1); y += 6; ln(L.data, L.hora); ln('CAIXA 01  OPER ' + (salvo.apelido || '----').toUpperCase().slice(0, 8)); y += 6;
    for (const it of L.itens) ln(it.nome.slice(0, 17), it.preco.toFixed(2)); y += 4; ln('SUBTOTAL', L.sub.toFixed(2)); ln('TAX 6%', L.tax.toFixed(2)); x.font = 'bold 17px "Courier New",monospace'; ln('TOTAL', L.total.toFixed(2)); x.font = '15px "Courier New",monospace';
    ln('CASH', L.rec.toFixed(2)); ln('CHANGE', L.troco.toFixed(2)); y += 10; ln('THANK YOU', '', 1); ln('COME BACK ANYTIME', '', 1); REC.alt = y + 14; REC.T.t.needsUpdate = true;
  }
  function poeRecibo() {
    if (!REC.on) { REC.m.visible = false; return }
    if (!REC.solto) { const L = Math.max(.001, REC.L); const x = V3(RC, RS, 0), g = V3(0, 0, 1).multiplyScalar(.85).addScaledVector(V3(RS, -RC, 0), .52 + L * 1.2).normalize(); const y = g.clone().multiplyScalar(-1), z = V3(0, 0, 0).crossVectors(x, y); REC.M.makeBasis(x, y, z).setPosition(RECslot).multiply($m.makeScale(REC_W, L, 1)); }
    REC.m.visible = true; const tex = REC.T.t; const fr = Math.min(1, REC.L / .19); const hh = (REC.solto ? 1 : fr) * (REC.alt || 400) / 1024; tex.repeat.set(1, -hh); tex.offset.set(0, 1); poeM(REC.m, REC.M);
  }

  // ======================================================================== sacolas
  const SAC = I3.saco, LUGAR_S = I3.lugarSaco;
  const sacoObj = objeto('saco'), sacoDob = objeto('saco_dob'); sacoObj.g.visible = false; sacoDob.g.visible = false;
  const SACO3 = { onde: null, M: M4(), itens: [], alvo: 0 };  // onde: null | 'mao' | 'balcao' | 'entregue' | 'ray'
  const M_LUGAR_S = M4().makeRotationZ(LUGAR_S.rz).setPosition(LUGAR_S.p[0], LUGAR_S.p[1], LUGAR_S.p[2]);
  const PILHA = I3.pilha;

  // ======================================================================== estado da venda
  const PRECO = { coffee: [3.49, 'NITE SHIFT COFFEE'], bag0: [1.29, "CRISPO'S CHIPS"], bag1: [1.29, 'RANCHERO NACHO'], bag2: [1.29, 'PUFFEEZ CHEESE'], bag4: [1.29, 'SOUR CREEK CHIPS'], bag5: [1.39, 'KETTLE KING'], bag6: [1.39, 'INFERNO TORTILLA'], sa0: [.99, 'BIG TOP POPCORN'], sa1: [.89, "NUTSY'S PEANUTS"], sa2: [1.19, 'TRAIL BOSS MIX'], sa4: [2.49, 'OLD HICKORY JERKY'], sa5: [1.19, 'MOON BALLS'], sa6: [.99, 'HOG HEAVEN RINDS'], sa7: [.99, 'CLOUD 9 MALLOWS'], sa8: [1.29, 'EL TORITO CHIPS'], sa10: [1.49, 'DELTA BLUE KETTLE'] };
  const precoDe = p => { const n = p.ti.n.replace(/_\d+$/, ''); return PRECO[n] || [1.29, n.toUpperCase()] };
  const V = { on: false, itens: [], linhas: [], bomba: null, totalOk: false, pago: [], pagoC: 0, recebido: [], registrado: false, trocoC: 0, troco: [], trocoDado: 0, trocoOk: false, reclamou: 0, saco: false, entregue: false, n: 0, erros: { menos: 0, mais: 0 }, descontoC: 0, historico: [] };
  const totais = () => { let sub = 0, tax = 0, comb = 0; for (const l of V.linhas) { if (l.bomba) comb += l.preco; else { sub += l.preco } } tax = Math.round(sub * 6) / 100; return { sub: Math.round((sub + comb) * 100) / 100, tax, total: Math.round((sub + comb + tax) * 100) / 100 } };
  const maoT = { itens: [] };  // dinheiro na mao esquerda do jogador
  const somaMao = () => maoT.itens.reduce((s, d) => s + (d.tipo === 'nota' ? d.v * 100 : d.v), 0);
  let primeira = !salvo.caixaFeito;

  // ======================================================================== o corpo do Ray fora da animacao gravada
  // mesmo esqueleto do motorista: ciclos de parado e andando (feitos para ele), tronco que dobra, cabeca que olha e maos em IK
  const LJ = cli.LJ, NB = cli.NB, PR = cli.PR, HD = cli.HD, B = cli.NMi;
  const CI = {}; for (const n of ['parado', 'anda']) { const c = H.npc.cic[n]; CI[n] = { n: c.n, p: c.p, q: new Int16Array((await gun(blob('n:rq_' + n))).buffer) } }
  const RQ = Array.from({ length: NB }, () => Q4()), PG = Array.from({ length: NB }, () => V3(0, 0, 0)), SM = new Float32Array(NB * 4), pel = V3(0, 0, 0);
  function soma(c, f, w) { if (w < .0005) return; f = ((f % c.n) + c.n) % c.n; const i = f | 0, j = (i + 1) % c.n, k = f - i, a = i * NB * 4, b = j * NB * 4, q = c.q; for (let o_ = 0; o_ < NB * 4; o_ += 4) { const x0 = q[a + o_], y0 = q[a + o_ + 1], z0 = q[a + o_ + 2], w0 = q[a + o_ + 3]; const x1 = q[b + o_], y1 = q[b + o_ + 1], z1 = q[b + o_ + 2], w1 = q[b + o_ + 3]; const s = x0 * x1 + y0 * y1 + z0 * z1 + w0 * w1 < 0 ? -1 : 1; const x = x0 * (1 - k) + x1 * k * s, y = y0 * (1 - k) + y1 * k * s, z = z0 * (1 - k) + z1 * k * s, v = w0 * (1 - k) + w1 * k * s; const l = w / Math.hypot(x, y, z, v) * (SM[o_] * x + SM[o_ + 1] * y + SM[o_ + 2] * z + SM[o_ + 3] * v < 0 ? -1 : 1); SM[o_] += x * l; SM[o_ + 1] += y * l; SM[o_ + 2] += z * l; SM[o_ + 3] += v * l } const p = c.p[i], r = c.p[j]; pel.x += w * (p[0] * (1 - k) + r[0] * k); pel.y += w * (p[1] * (1 - k) + r[1] * k); pel.z += w * (p[2] * (1 - k) + r[2] * k) }
  const filho = Array.from({ length: NB }, () => []); PR.forEach((p, i) => p >= 0 && filho[p].push(i));
  const ramo = r => { const L = [], f = i => { L.push(i); filho[i].forEach(f) }; f(typeof r === 'string' ? B[r] : r); return L };
  const eZ = V3(0, 0, 1), eX = V3(1, 0, 0), Bl = M4();
  const base = (d, p, o_) => { const x = $v.copy(d).normalize(), y = $v2.copy(p).addScaledVector(x, -p.dot(x)).normalize(), z = $v3.crossVectors(x, y); return o_.makeBasis(x, y, z) };
  function fk() { const ip = B.pelvis; PG[ip].copy(pel); for (let j = 0; j < NB; j++) { if (j === ip) continue; const p = PR[j]; if (p < 0) PG[j].copy(HD[j]).sub(HD[ip]).applyQuaternion(RQ[j]).add(PG[ip]); else PG[j].copy(HD[j]).sub(HD[p]).applyQuaternion(RQ[p]).add(PG[p]) } }
  const ACIMA = {}; const gira = (nm, ax, a) => { if (!a) return; $q.setFromAxisAngle(ax, a); for (const i of ACIMA[nm] || (ACIMA[nm] = ramo(nm))) RQ[i].premultiply($q) };
  // lados (braco, mao e dedos) para o IK
  const LADO = {};
  for (const s of ['l', 'r']) {
    const ua = B['upperarm_' + s], la = B['lowerarm_' + s], ha = B['hand_' + s]; const c0 = HD[la].clone().sub(HD[ua]), p0 = HD[ha].clone().sub(HD[la]), n0 = V3(0, 0, 0).crossVectors(HD[ha].clone().sub(HD[ua]), c0).normalize();
    const ia = M4().copy(base(c0, n0, Bl)).transpose(), ib = M4().copy(base(p0, n0, Bl)).transpose();
    const F0 = HD[B['middle_01_' + s]].clone().sub(HD[ha]).normalize(); const pn = V3(0, 0, 0); for (const d of ['index', 'middle', 'ring']) { const a = HD[B[d + '_01_' + s]], c = HD[B[d + '_03_' + s]], e_ = c.clone().sub(a); pn.add(e_.addScaledVector(F0, -e_.dot(F0))) } pn.addScaledVector(F0, -pn.dot(F0)).normalize();
    const hb = M4().copy(base(F0, pn, Bl)).transpose(); const lat = V3(0, 0, 0).crossVectors(F0, pn).normalize();
    LADO[s] = { ua, la, ha, a: c0.length(), b: p0.length(), ia, ib, hb, F0, pn, lat, mao: ramo(ha).slice(1), dedos: ['index', 'middle', 'ring', 'pinky'].map(d => [1, 2, 3].map(k => B[d + '_0' + k + '_' + s])), pol: [2, 3].map(k => B['thumb_0' + k + '_' + s]) };
  }
  const R2 = {}; const ramo2 = i => R2[i] || (R2[i] = (() => { const L = [], f = j => { filho[j].forEach(c => { L.push(c); f(c) }) }; f(i); return L })());
  function giraP(i, q, piv) { RQ[i].premultiply(q); for (const k of ramo2(i)) { RQ[k].premultiply(q); PG[k].sub(piv).applyQuaternion(q).add(piv) } }
  const _q2 = Q4(), _q3 = Q4(), _mm = M4();
  function ik(s, w, T) {
    const L = LADO[s]; if (w < .002) return; const so = PG[L.ua];
    _mm.copy(base(T.f, T.n, Bl)).multiply(L.hb); _q2.setFromRotationMatrix(_mm); const hq = RQ[L.ha].clone().slerp(_q2, w);
    const mw = PG[L.ha].clone().lerp(T.p, w); const d = mw.clone().sub(so); const LL = Math.min(d.length(), (L.a + L.b) * .997); d.normalize(); mw.copy(so).addScaledVector(d, LL);
    const x = (L.a * L.a - L.b * L.b + LL * LL) / (2 * LL), h = Math.sqrt(Math.max(0, L.a * L.a - x * x));
    const po = T.pole.clone().addScaledVector(d, -T.pole.dot(d)); if (po.lengthSq() < 1e-6) po.set(0, 0, -1).addScaledVector(d, -d.z); po.normalize(); const p0 = PG[L.la].clone().sub(so); p0.addScaledVector(d, -p0.dot(d)); if (p0.lengthSq() > 1e-8) { p0.normalize(); po.lerp(p0, 1 - w).normalize() }
    const co = so.clone().addScaledVector(d, x).addScaledVector(po, h); const nr = V3(0, 0, 0).crossVectors(d, po).normalize();
    _mm.copy(base(co.clone().sub(so), nr, Bl)).multiply(L.ia); const ru = Q4().setFromRotationMatrix(_mm); _mm.copy(base(mw.clone().sub(co), nr, Bl)).multiply(L.ib); const rl0 = Q4().setFromRotationMatrix(_mm);
    const ax = mw.clone().sub(co).normalize(); _q2.copy(hq).multiply(_q3.copy(rl0).invert()); if (_q2.w < 0) { _q2.x *= -1; _q2.y *= -1; _q2.z *= -1; _q2.w *= -1 } const ta = 2 * Math.atan2(_q2.x * ax.x + _q2.y * ax.y + _q2.z * ax.z, _q2.w); _q3.setFromAxisAngle(ax, volta(ta) * .5); const rl = _q3.clone().multiply(rl0);
    const hv = RQ[L.ha].clone().invert(); for (const i of L.mao) RQ[i].premultiply(hv).premultiply(hq);
    RQ[L.ua].slerp(ru, w); RQ[L.la].slerp(rl, w); RQ[L.ha].copy(hq);
    PG[L.la].copy(HD[L.la]).sub(HD[L.ua]).applyQuaternion(RQ[L.ua]).add(so); PG[L.ha].copy(HD[L.ha]).sub(HD[L.la]).applyQuaternion(RQ[L.la]).add(PG[L.la]);
    for (const i of L.mao) { const p = PR[i]; PG[i].copy(HD[i]).sub(HD[p]).applyQuaternion(RQ[p]).add(PG[p]) }
    const cu = T.curl * w; if (Math.abs(cu) > .001) { const la_ = L.lat.clone().applyQuaternion(RQ[L.ha]).normalize(); const ks = [.55, .85, .65]; for (const ch of L.dedos) for (let j = 0; j < 3; j++) { $q.setFromAxisAngle(la_, cu * ks[j]); giraP(ch[j], $q, PG[ch[j]].clone()) } }
    const cp = (T.pol || 0) * w; if (Math.abs(cp) > .001) { const fa = L.F0.clone().applyQuaternion(RQ[L.ha]).normalize(); for (const j of L.pol) { $q.setFromAxisAngle(fa, cp * (s === 'l' ? -1 : 1)); giraP(j, $q, PG[j].clone()) } }
  }
  function maoM(s, o_) { const L = LADO[s]; $v.copy(L.F0).applyQuaternion(RQ[L.ha]); $v2.copy(L.pn).applyQuaternion(RQ[L.ha]); $v3.crossVectors($v, $v2); return (o_ || M4()).makeBasis($v, $v2, $v3).setPosition(PG[L.ha]) }
  // estado do corpo
  const RAY = { x: 0, y: 0, z: 0, yaw: 0, v: 0, fase: 0, ocio: 0, anda: 0, gira: 0, dobra: 0, dobraA: 0, olhar: { w: 0, a: 0, p: V3(0, 0, 0), yaw: 0, pit: 0 }, mao: {}, dentro: false, zAlvo: 0 };
  for (const s of ['l', 'r']) RAY.mao[s] = { w: 0, a: 0, p: V3(0, 0, 0), f: V3(0, 0, -1), n: V3(1, 0, 0), pole: V3(0, 0, -1), curl: .2, pol: 0, M: M4() };
  const HEADO = V3(0, -.11, .08);  // dos olhos a partir da cabeca (local de repouso)
  function poseRay(dt) {
    SM.fill(0); pel.set(0, 0, 0); const wa = RAY.anda;
    soma(CI.parado, RAY.ocio * CI.parado.n, 1 - wa); soma(CI.anda, RAY.fase * CI.anda.n, wa);
    for (let i = 0; i < NB; i++) RQ[i].set(SM[i * 4], SM[i * 4 + 1], SM[i * 4 + 2], SM[i * 4 + 3]).normalize();
    // tronco dobra para a frente (alcancar o balcao, a prateleira); quadril vai um pouco para tras
    const db = RAY.dobraA; if (db > .002) { gira('spine_01', eX, db * .50); gira('spine_02', eX, db * .30); gira('spine_03', eX, db * .20); pel.y += db * .05; pel.z -= db * .025 }
    fk();
    // cabeca: olha para o alvo (no referencial local), pescoco leva uma parte
    const ol = RAY.olhar; if (ol.a > .002) {
      const cy = Math.cos(-(RAY.yaw + PI)), sy = Math.sin(-(RAY.yaw + PI)); const tx = ol.p.x - RAY.x, ty = ol.p.y - RAY.y; const lx = cy * tx - sy * ty, ly = sy * tx + cy * ty; const lz = ol.p.z - RAY.z;
      const hp_ = PG[B.head]; const dx = lx - hp_.x, dy = ly - hp_.y, dz = lz - (hp_.z + .08);
      const f_ = V3(0, -1, 0).applyQuaternion(RQ[B.head]); let yw = Math.atan2(dx, -dy) - Math.atan2(f_.x, -f_.y); yw = volta(yw); const pt = Math.atan2(dz, Math.hypot(dx, dy)) - Math.asin(cl(f_.z, -1, 1));
      const k = ol.a * ol.a * (3 - 2 * ol.a); ol.yaw += (cl(yw, -1.25, 1.25) * k - ol.yaw) * dec(9, dt); ol.pit += (cl(pt, -.7, .5) * k - ol.pit) * dec(9, dt);
    } else { ol.yaw *= 1 - dec(6, dt); ol.pit *= 1 - dec(6, dt) }
    if (Math.abs(ol.yaw) + Math.abs(ol.pit) > .001) {
      gira('spine_03', eZ, ol.yaw * .18); gira('neck_01', eZ, ol.yaw * .32); gira('head', eZ, ol.yaw * .50); fk();
      const f_ = V3(0, -1, 0).applyQuaternion(RQ[B.head]); const lat = V3(0, 0, 0).crossVectors(f_, eZ).normalize(); gira('neck_01', lat, ol.pit * .35); gira('head', lat, ol.pit * .65); fk();
    }
    // para o mundo (blender)
    $q.setFromAxisAngle(eZ, RAY.yaw + PI); for (let i = 0; i < NB; i++) { RQ[i].premultiply($q); PG[i].applyQuaternion($q); PG[i].x += RAY.x; PG[i].y += RAY.y; PG[i].z += RAY.z }
    for (const s of ['l', 'r']) { const m = RAY.mao[s]; m.a += (m.w - m.a) * dec(m.w > m.a ? (m.rap || 7) : 6, dt); const w = m.a * m.a * (3 - 2 * m.a); ik(s, w, m) }
    for (let i = 0; i < NB; i++) { LJ.Qs[i * 4] = RQ[i].x; LJ.Qs[i * 4 + 1] = RQ[i].y; LJ.Qs[i * 4 + 2] = RQ[i].z; LJ.Qs[i * 4 + 3] = RQ[i].w }
    LJ.Ps.copy(PG[B.pelvis]); LJ.dentro = RAY.dentro; LJ.respira = !RAY.dentro;
  }

  // ======================================================================== caminhos (grade de .1 m a partir do mapa de colisao, com folga do corpo)
  const { CX, cx0, cy0, CC } = CMd; const GX0 = -14, GY0 = -14, GS = .1, GWd = 280, GHd = 300;
  const livreG = new Uint8Array(GWd * GHd), livreM = new Uint8Array(GWd * GHd);
  {
    const bl = new Uint8Array(GWd * GHd); const k = Math.round(GS / CC);
    for (let j = 0; j < GHd; j++) for (let i = 0; i < GWd; i++) { const x0 = GX0 + i * GS, y0 = GY0 + j * GS; const a = Math.floor((x0 - cx0) / CC), b = Math.floor((y0 - cy0) / CC); let b_ = 0; for (let q = 0; q < k && !b_; q++) for (let r = 0; r < k; r++) if (CM[(b + q) * CX + a + r]) { b_ = 1; break } bl[j * GWd + i] = b_ }
    // folga: distancia ate o obstaculo mais perto (em celulas)
    for (let j = 0; j < GHd; j++) for (let i = 0; i < GWd; i++) { let ok = 1; for (let q = -1; q <= 1 && ok; q++) for (let r = -1; r <= 1; r++) { const jj = j + q, ii = i + r; if (jj < 0 || ii < 0 || jj >= GHd || ii >= GWd || bl[jj * GWd + ii]) { ok = 0; break } } livreM[j * GWd + i] = ok }
    const R_ = 3; for (let j = 0; j < GHd; j++) for (let i = 0; i < GWd; i++) { let ok = 1; for (let q = -R_; q <= R_ && ok; q++) for (let r = -R_; r <= R_; r++) { if (q * q + r * r > R_ * R_ + 1) continue; const jj = j + q, ii = i + r; if (jj < 0 || ii < 0 || jj >= GHd || ii >= GWd || bl[jj * GWd + ii]) { ok = 0; break } } livreG[j * GWd + i] = ok }
  }
  const celula = (x, y) => [Math.floor((x - GX0) / GS), Math.floor((y - GY0) / GS)];
  let obst = [];  // obstaculos do momento: caixas {x,y,hx,hy,yaw} (a picape, o jogador)
  function livreXY(x, y) {
    const [i, j] = celula(x, y); if (i < 0 || j < 0 || i >= GWd || j >= GHd || !livreG[j * GWd + i]) return false;
    for (const b of obst) { const c = Math.cos(b.yaw), s = Math.sin(b.yaw), dx = x - b.x, dy = y - b.y, lx = c * dx + s * dy, ly = -s * dx + c * dy; if (Math.abs(lx) < b.hx && Math.abs(ly) < b.hy) return false } return true;
  }
  const livreEst = (x, y) => { const [i, j] = celula(x, y); return i >= 0 && j >= 0 && i < GWd && j < GHd && !!livreM[j * GWd + i] };
  function vista(ax, ay, bx, by) { const d = Math.hypot(bx - ax, by - ay), n = Math.ceil(d / .05); for (let i = 1; i < n; i++) { const t = i / n; if (!livreXY(ax + (bx - ax) * t, ay + (by - ay) * t)) return false } return true }
  function caminho(ax, ay, bx, by) {
    // A* 8 vizinhos; o ponto final pode estar perto de obstaculo (procura a celula livre mais perto)
    const N = GWd * GHd, g = new Float32Array(N).fill(1e9), vem = new Int32Array(N).fill(-1), fechado = new Uint8Array(N);
    const livreC = k => { const i = k % GWd, j = (k / GWd) | 0; return livreXY(GX0 + (i + .5) * GS, GY0 + (j + .5) * GS) };
    const perto = (x, y) => { const [i, j] = celula(x, y); for (let r = 0; r < 14; r++) for (let q = -r; q <= r; q++) for (let p = -r; p <= r; p++) { if (Math.max(Math.abs(p), Math.abs(q)) !== r) continue; const ii = i + p, jj = j + q; if (ii < 0 || jj < 0 || ii >= GWd || jj >= GHd) continue; const k = jj * GWd + ii; if (livreC(k)) return k } return -1 };
    const s0 = perto(ax, ay), s1 = perto(bx, by); if (s0 < 0 || s1 < 0) return null;
    const hx = s1 % GWd, hy = (s1 / GWd) | 0; const hh = k => { const dx = Math.abs(k % GWd - hx), dy = Math.abs(((k / GWd) | 0) - hy); return Math.max(dx, dy) + .414 * Math.min(dx, dy) };
    const heap = [[hh(s0), s0]]; g[s0] = 0; let it = 0;
    const push = e => { heap.push(e); let i = heap.length - 1; while (i) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break;[heap[p], heap[i]] = [heap[i], heap[p]]; i = p } };
    const pop = () => { const t = heap[0], l = heap.pop(); if (heap.length) { heap[0] = l; let i = 0; for (; ;) { const a = 2 * i + 1, b = a + 1; let m = i; if (a < heap.length && heap[a][0] < heap[m][0]) m = a; if (b < heap.length && heap[b][0] < heap[m][0]) m = b; if (m === i) break;[heap[m], heap[i]] = [heap[i], heap[m]]; i = m } } return t };
    while (heap.length && it++ < 90000) {
      const [, k] = pop(); if (fechado[k]) continue; fechado[k] = 1; if (k === s1) break; const i = k % GWd, j = (k / GWd) | 0;
      for (let q = -1; q <= 1; q++) for (let p = -1; p <= 1; p++) { if (!p && !q) continue; const ii = i + p, jj = j + q; if (ii < 0 || jj < 0 || ii >= GWd || jj >= GHd) continue; const n = jj * GWd + ii; if (fechado[n] || !livreC(n)) continue; if (p && q && (!livreC(j * GWd + ii) || !livreC(jj * GWd + i))) continue; const c = g[k] + (p && q ? 1.414 : 1); if (c < g[n]) { g[n] = c; vem[n] = k; push([c + hh(n), n]) } }
    }
    if (vem[s1] < 0 && s1 !== s0) return null;
    const L = []; for (let k = s1; k >= 0; k = vem[k]) { L.push([GX0 + (k % GWd + .5) * GS, GY0 + (((k / GWd) | 0) + .5) * GS]); if (k === s0) break } L.reverse(); L[0] = [ax, ay]; L.push([bx, by]);
    // puxa o barbante (corta os cantos quando da para ver)
    const S_ = [L[0]]; let i = 0; while (i < L.length - 1) { let j = L.length - 1; while (j > i + 1 && !vista(L[i][0], L[i][1], L[j][0], L[j][1])) j--; S_.push(L[j]); i = j } return S_;
  }
  // portas automaticas da frente: passar so com elas abertas
  const portaE = doors.find(d => d.n === 'E'), portaD = doors.find(d => d.n === 'D');
  const portaAberta = () => (!portaE || portaE.o > .8) && (!portaD || portaD.o > .8);

  // ======================================================================== o Ray: o que ele faz (roteiros em geradores: cada yield e um quadro)
  const lar = (x, y, z) => { const c = Math.cos(RAY.yaw + PI), s = Math.sin(RAY.yaw + PI); return V3(RAY.x + c * x - s * y, RAY.y + s * x + c * y, RAY.z + z) };  // local do corpo -> mundo (frente = -y, esquerda = +x)
  const dirL = (x, y, z) => { const c = Math.cos(RAY.yaw + PI), s = Math.sin(RAY.yaw + PI); return V3(c * x - s * y, s * x + c * y, z) };
  const yawPara = (x, y) => Math.atan2(-(x - RAY.x), y - RAY.y);
  const perto = (x, y, d) => Math.hypot(x - RAY.x, y - RAY.y) < d;
  const SEG = { l: null, r: null };  // o que cada mao segura: {M (objeto no mundo), Gi (inversa da pegada), poe(M)}
  let falaT = 0;
  function fala(t, d) { legenda(t, d || Math.max(2.4, t.length * .075)); falaT = d || 2.6 }
  function olha(p, w = 1) { RAY.olhar.w = w; if (p) RAY.olhar.p.copy(p) }
  function solta(s) { const m = RAY.mao[s]; m.w = 0; m.rap = 0 }
  function alvo(s, M, G, curl = .35, pole, rap) { const m = RAY.mao[s]; $m.multiplyMatrices(M, G); m.p.setFromMatrixPosition($m); m.f.setFromMatrixColumn($m, 0).normalize(); m.n.setFromMatrixColumn($m, 1).normalize(); m.pole.copy(pole || (s === 'l' ? dirL(.8, .35, -.6) : dirL(-.8, .35, -.6))).normalize(); m.curl = curl; m.w = 1; m.rap = rap || 0 }
  const gripCaixaR = (p, s) => { const ti = p.ti, c = ti.c, g = s === 'l' ? 1 : -1; return pega([c[0] - g * (ti.hx + .026), c[1] + .055, c[2] + ti.hz * .12], [0, -1, -.2], [g, 0, 0]) };
  // espera (segundos)
  function* espera(t) { while (t > 0) t -= yield }
  // virar no lugar
  function* vira(yw, rap = 1) {
    for (; ;) { const dt = yield; const e = volta(yw - RAY.yaw); if (Math.abs(e) < .03) { RAY.gira = 0; return } const w = cl(e * 5, -2.4 * rap, 2.4 * rap); RAY.yaw += Math.abs(w * dt) > Math.abs(e) ? e : w * dt; RAY.gira = Math.abs(e) > .12 ? 1 : 0; RAY.fase += Math.abs(w) * dt * .16 }
  }
  // andar ate um ponto (desvia do que esta no mapa, da picape e do jogador; espera a porta abrir)
  function* andaAte(x, y, yf, op = {}) {
    let Pt = null, idx = 1, parado = 0, licenca = false, replan = 0;
    const planeja = comJog => { obst = []; const c = cli.c; if (cli.st.on) obst.push({ x: c[27], y: c[28], hx: 2.95, hy: 1.3, yaw: c[26] }); if (comJog) obst.push({ x: P.x, y: P.y, hx: .45, hy: .45, yaw: 0 }); const fora0 = RAY.y < -.05, fora1 = y < -.05;
      if (fora0 !== fora1) { const a = fora0 ? [2.0, -.9] : [2.0, .9], b = fora0 ? [2.0, .9] : [2.0, -.9]; const L1 = caminho(RAY.x, RAY.y, a[0], a[1]) || [[RAY.x, RAY.y], a], L2 = caminho(b[0], b[1], x, y) || [b, [x, y]]; Pt = L1.concat(L2) }
      else Pt = caminho(RAY.x, RAY.y, x, y) || [[RAY.x, RAY.y], [x, y]]; idx = 1; RAY.dbg = { Pt, alvo: [x, y] } };
    planeja(false); const vmax = op.v || 1.02;
    for (; ;) {
      const dt = yield; replan -= dt;
      let tx = Pt[idx][0], ty = Pt[idx][1]; const last = idx === Pt.length - 1; const dF = Math.hypot(x - RAY.x, y - RAY.y);
      if (!last) { const px_ = Pt[idx - 1][0], py_ = Pt[idx - 1][1], sx = tx - px_, sy = ty - py_; const passou = (tx - RAY.x) * sx + (ty - RAY.y) * sy < 0; if (Math.hypot(tx - RAY.x, ty - RAY.y) < .4 || passou) { idx++; continue } }
      if (last && dF < .06) break;
      // cenoura: um pouco a frente no trecho
      let ax = tx, ay = ty; if (!last) { const d = Math.hypot(tx - RAY.x, ty - RAY.y); if (d < .7) { const nx = Pt[idx + 1][0], ny = Pt[idx + 1][1]; const k = (.7 - d) / .7 * .6; ax = lerp(tx, nx, k); ay = lerp(ty, ny, k) } }
      const yd = yawPara(ax, ay), e = volta(yd - RAY.yaw); RAY.dbg.idx = idx; RAY.dbg.e = e;
      let vt = vmax * (Math.abs(e) > 1.1 ? .05 : 1 - Math.abs(e) * .6) * Math.min(1, dF * 1.3 + .12); if (last) vt = Math.min(vt, Math.max(.12, dF * 1.6)) * (Math.abs(e) > .6 ? .3 : 1);
      // a porta: so passa aberta
      const fwx = -Math.sin(RAY.yaw), fwy = Math.cos(RAY.yaw);
      for (const s of [.35, .8]) { const px = RAY.x + fwx * s, py = RAY.y + fwy * s; if (px > .3 && px < 3.7 && Math.abs(py) < .32 && !portaAberta()) vt = 0 }
      // o jogador na frente
      const jx = P.x - RAY.x, jy = P.y - RAY.y, jd = Math.hypot(jx, jy), fr = jx * fwx + jy * fwy, lat = Math.abs(-jx * fwy + jy * fwx);
      if (jd < 1.05 && fr > 0 && lat < .55) { vt = Math.min(vt, Math.max(0, (jd - .62) * 1.2)); parado += dt; olha(V3(P.x, P.y, P.z + 1.55), 1); if (parado > 1.3 && !licenca) { licenca = true; fala('Com licença.', 1.8) } if (parado > 1.6 && replan <= 0) { planeja(true); replan = 1.2; parado = 0 } } else { parado = Math.max(0, parado - dt * 2); if (!op.olhar) RAY.olhar.w = 0 }
      RAY.v += (vt - RAY.v) * dec(vt > RAY.v ? 3.2 : 6, dt);
      const w = cl(e * 4.2, -2.6, 2.6); RAY.yaw = volta(RAY.yaw + w * dt * (RAY.v > .05 ? 1 : .6));
      let nx = RAY.x + fwx * RAY.v * dt, ny = RAY.y + fwy * RAY.v * dt; if (!livreEst(nx, ny) && livreEst(RAY.x, RAY.y)) { if (livreEst(nx, RAY.y)) ny = RAY.y; else if (livreEst(RAY.x, ny)) nx = RAY.x; else { nx = RAY.x; ny = RAY.y; RAY.v *= .5 } }
      RAY.x = nx; RAY.y = ny; RAY.fase += RAY.v * dt / 1.32; if (RAY.v < .05 && Math.abs(e) > .2) RAY.fase += Math.abs(w) * dt * .12;
    }
    RAY.v = 0; if (yf !== undefined && yf !== null) yield* vira(yf);
  }
  // pegar um produto da prateleira (solta da vaga e vira produto que se move)
  function* pegaProduto(k, s) {
    const v = E2.vagaDe(k); if (v.ocup !== 'fixa') return null; const p = E2.soltaFixa(k); p.onde = 'venda'; p.vaga = null; v.ocup = null;
    const M0 = E2.m4De(p.m); const G = gripCaixaR(p, s); const Gi = G.clone().invert(); const c = E2.posDe(p);
    olha(c, 1); RAY.dobra = cl((RAY.z + 1.12 - c.z) * 1.1, 0, .6) + .08;
    const pole = s === 'l' ? dirL(.9, .2, -.5) : dirL(-.9, .2, -.5);
    alvo(s, M0, G, .15, pole); RAY.mao[s].rap = 5; yield* espera(.55);
    alvo(s, M0, G, E2.curlDe(p) * .9, pole); tocar(E2.somPega(p), c, -10); yield* espera(.18);
    // puxa da prateleira e traz para o corpo
    const carrega = () => Mcarga(p, s);
    SEG[s] = { p, Gi, tipo: 'prod' };
    const t0 = .65; let t = 0; while (t < t0) { t += yield; const k_ = ss(0, 1, t / t0); const Mc = carrega(); mistura(M0, Mc, k_, $m2); alvo(s, $m2, G, E2.curlDe(p), pole); RAY.dobra = lerp(RAY.dobra, 0, k_ * .2) }
    RAY.dobra = 0; olha(null, 0); return p;
  }
  // segurando: a mao fica no lugar de carregar (o produto na frente da barriga)
  function Mcarga(p, s) { const g = s === 'l' ? 1 : -1; const pw = lar(g * .14, -.27, 1.02 + .012 * Math.sin(RAY.fase * PI * 2)); return M4().makeBasis(dirL(1, 0, 0), dirL(0, 1, 0), V3(0, 0, 1)).setPosition(pw).multiply($m3.makeTranslation(-p.ti.c[0], -p.ti.c[1], -p.ti.c[2])) }
  function segura(s) {
    const o_ = SEG[s]; if (!o_ || o_.tipo !== 'prod') return; const p = o_.p;
    const Mc = Mcarga(p, s);
    alvo(s, Mc, o_.Gi.clone().invert(), E2.curlDe(p), s === 'l' ? dirL(.9, .3, -.5) : dirL(-.9, .3, -.5));
  }
  // por no balcao (de pe, frente para o caixa)
  const M_balcao = (p, x, y, giro = 0) => { const th = PI / 2 + giro, c = Math.cos(th), s = Math.sin(th), ti = p.ti; const lx = ti.c[0], ly = ti.c[1], lz = ti.c[2] - ti.hz; return M4().makeRotationZ(th).setPosition(x - (c * lx - s * ly), y - (s * lx + c * ly), CT - lz + .0005) };
  function* poeNoBalcao(s, x, y) {
    const o_ = SEG[s]; if (!o_) return; const p = o_.p; const G = o_.Gi.clone().invert(); const M1 = M_balcao(p, x, y, ri(-.15, .15)); const M0 = E2.m4De(p.m);
    olha(V3(x, y, CT), 1); RAY.dobra = .22; const pole = s === 'l' ? dirL(.9, .2, -.6) : dirL(-.9, .2, -.6);
    const acima = M1.clone(); acima.elements[14] += .05; let t = 0; while (t < .6) { t += yield; const k = ss(0, 1, t / .6); mistura(M0, acima, k, $m2); alvo(s, $m2, G, E2.curlDe(p), pole) }
    t = 0; while (t < .22) { t += yield; const k = ss(0, 1, t / .22); mistura(acima, M1, k, $m2); alvo(s, $m2, G, E2.curlDe(p), pole) }
    SEG[s] = null; E2.deM4(M1, p.m); p.base = CT; p.sonda = E2.sondaPerto(x, y, CT + .1, p.sonda); tocar('e3_balcao', V3(x, y, CT), -6);
    alvo(s, M1, G, .1, pole); yield* espera(.12); solta(s); RAY.dobra = 0; return p;
  }

  // escolha das compras (so o que esta na frente e no alto, ao alcance)
  function escolhe(filtro, yMin, yMax, xFace) {
    const menorX = xFace > -9, col = {};
    for (let k = 0; k < E2.pegavelK.length; k++) { if (!E2.pegavelK[k]) continue; const x = E2.cxK[k * 3], y = E2.cxK[k * 3 + 1], z = E2.cxK[k * 3 + 2]; if (Math.abs(x - xFace) > .3 || y < yMin || y > yMax || z < 1.0 || z > 1.2) continue; const v = E2.vagaDe(k); if (v.ocup !== 'fixa' || E2.acima[k] >= 0) continue; const n = E2.tinfo[v.t].n; if (!filtro(n)) continue;
      const key = Math.round(y / .07) + '_' + Math.round(z / .1), c = col[key]; if (!c || (menorX ? x < c.x : x > c.x)) col[key] = { k, x, y, z, n } }
    const F_ = Object.values(col); return F_.length ? esc(F_) : null;
  }
  // o roteiro de uma visita
  const BALCAO = { x: 6.16, y: 4.2, yaw: -PI / 2 }, SPOT_A = [[6.73, 4.06], [6.72, 4.38]], SPOT_D = [6.76, 4.12], SPOT_E = [6.79, 4.0];
  const VOLTA = { x: 0, y: 0, yaw: 0 };
  let RAYon = false, roteiroIt = null, visitas = 0;
  function* roteiro() {
    visitas++; V.espera = null;
    // saindo do lado do tanque ate a porta, e dentro ate o corredor 2
    const cafe = escolhe(n => n === 'coffee', 4.2, 8.6, -8.0);
    const chips = Math.random() < .75 || visitas === 1 || !cafe ? escolhe(n => /^(bag[0-6]|sa(0|1|2|4|5|6|7|8|10))_/.test(n), 4.5, 10.2, -9.55) : null;
    const compras = [];
    if (cafe) { yield* andaAte(-8.6, cafe.y, -PI / 2, { v: 1.0 }); const p = yield* pegaProduto(cafe.k, 'r'); if (p) compras.push(p) }
    if (chips) { if (cafe) yield* andaAte(-8.92, chips.y, PI / 2, { v: .8 }); else yield* andaAte(-8.92, chips.y, PI / 2); const p = yield* pegaProduto(chips.k, 'l'); if (p) compras.push(p) }
    yield* andaAte(BALCAO.x, BALCAO.y, BALCAO.yaw, { v: 1.0 });
    // no balcao: poe as coisas, cumprimenta
    const postos = []; if (SEG.r) postos.push(yield* poeNoBalcao('r', SPOT_A[0][0], SPOT_A[0][1])); if (SEG.l) postos.push(yield* poeNoBalcao('l', SPOT_A[1][0], SPOT_A[1][1]));
    abreVenda(postos.filter(Boolean));
    olha(V3(P.x, P.y, P.z + 1.55), 1); fala(visitas === 1 ? 'Boa noite. A bomba três é minha.' : esc(['Noite. A três, filho.', 'Bomba três. E isso aqui.', 'Só isso e a gasolina.']));
    // espera o total
    yield* esperaCaixa(() => V.totalOk);
    // paga
    yield* paga();
    // espera o troco (se tem) e a sacola
    for (; ;) {
      if (V.trocoC > 0 && V.trocoDado < V.trocoC) { yield* estendeMao(); continue }
      if (!V.entregue) { yield* esperaCaixa(() => V.entregue || (V.trocoC > 0 && V.trocoDado < V.trocoC)); continue }
      break;
    }
    // pega a sacola e vai embora
    if (SACO3.onde === 'entregue') yield* pegaSaco();
    const bem = V.trocoDado === V.trocoC && (V.reciboNoSaco || !V.itens.length) && !V.reclamou;
    fechaVenda(bem);
    olha(V3(P.x, P.y, P.z + 1.55), 1);
    if (visitas === 1) { fala('Vocês trocam de funcionário rápido.', 3.2); yield* espera(3.3); if (bem) { fala('Moço, se a moça do outro turno voltar, diz que o pai dela passou.', 4.6); yield* espera(4.4) } }
    else { fala(esc(['Boa noite.', 'Obrigado, filho.', 'Até amanhã.']), 2); yield* espera(1.2) }
    olha(null, 0);
    yield* andaAte(VOLTA.x, VOLTA.y, VOLTA.yaw, { v: 1.0 });
    yield* espera(.15);
  }
  // esperando no balcao: olha o jogador, o visor, tamborila os dedos, chama se demora
  function* esperaCaixa(pronto) {
    let t = 0, prox = 2, falou1 = false, falou2 = false, dedos = 0;
    while (!pronto()) {
      const dt = yield; t += dt; prox -= dt;
      const perto_ = P.x > 7.3 && Math.abs(P.y - 4.5) < 2.4 && P.y > 1.5;
      if (perto_) { olha(V3(P.x, P.y, P.z + 1.55), 1); t = Math.min(t, 20) } else if (prox < 0) { prox = ri(2.5, 5); olha(esc([V3(7.6, 2.5, 1.6), V3(0, 2, 1.6), V3(6.98, 4.7, 1.6), V3(2, -.5, 1.4), V3(10, 7, 2.2)]), 1) }
      if (!perto_ && t > 42 && !falou1) { falou1 = true; fala('Oi? Tem alguém aí?', 2.4); tocar('e3_dedos', V3(6.62, 4.3, CT), -2) }
      if (!perto_ && t > 110 && !falou2) { falou2 = true; fala('Tô sem pressa, filho.', 2.4) }
      if (!perto_ && t > 25) { dedos -= dt; if (dedos < 0) { dedos = ri(9, 16); yield* tamborila() } }
      if (V.queixa) { const q = V.queixa; V.queixa = null; yield* reclama(q) }
    }
  }
  function* tamborila() { const p0 = V3(6.64, 4.34, CT + .03); alvo('r', M4().makeBasis(V3(1, 0, -.15).normalize(), V3(0, 0, -1), V3(0, 1, 0)).setPosition(p0), pega([0, 0, 0], [1, 0, 0], [0, 1, 0]), .35); yield* espera(.5); tocar('e3_dedos', p0, -4); yield* espera(1.2); solta('r') }
  function* reclama(q) {
    if (q.tipo === 'bomba') { olha(V3(8.4, -11, 1.2), 1); fala('Tem a gasolina também. Bomba três.', 2.8); yield* espera(1.2) }
    else if (q.tipo === 'item') { const c = E2.posDe(q.p); olha(c, 1); alvo('r', M4().makeBasis(V3(1, 0, -.4).normalize(), V3(0, 0, -1), V3(0, 1, 0)).setPosition(c.clone().add(V3(-.09, 0, .07))), pega([0, 0, 0], [1, 0, 0], [0, 1, 0]), .5); fala('E esse aqui?', 2); yield* espera(1.1); solta('r') }
    else if (q.tipo === 'falta') { fala('Faltou ' + txtValor(q.c) + '.', 2.4); yield* espera(.8) }
    else if (q.tipo === 'troco') { fala('E o meu troco?', 2.2); yield* espera(.6) }
  }
  // carteira: duas metades (a de tras fica presa, a outra abre)
  const cartA = objeto('cart_a'), cartB = objeto('cart_b'); cartA.g.visible = cartB.g.visible = false;
  const CART = { on: false, ab: 0, M: M4() };
  function poeCarteira() {
    cartA.g.visible = cartB.g.visible = CART.on; if (!CART.on) return;
    cartA.M.copy(CART.M); aplica(cartA); cartB.M.copy(CART.M).multiply($m.makeRotationY(-CART.ab * 2.6)); aplica(cartB);
  }
  // pagar: tira a carteira do bolso de tras, conta as notas no balcao, moedas do bolso da frente, guarda a carteira
  function* paga() {
    const tot = cents(totais().total); let notas = [], moedas = [];
    // quanto da: notas que cobrem o total; as vezes junta os centavos para o troco sair redondo
    let resto = tot; const ns = [20, 20, 20, 20, 10, 5, 1]; let dado = 0;
    while (dado < tot) { const falta = tot - dado; let v = 20; if (falta <= 100 && Math.random() < .5) v = 1; else if (falta <= 500 && Math.random() < .4) v = 5; else if (falta <= 1000 && Math.random() < .4) v = 10; notas.push(v); dado += v * 100 }
    const cts = tot % 100; if (cts && Math.random() < .45) { let c = cts; for (const v of [25, 10, 5, 1]) while (c >= v) { moedas.push(v); c -= v } dado += cts; if (notas.length && dado - notas[notas.length - 1] * 100 >= tot) { dado -= notas.pop() * 100 } }
    notas.sort((a, b) => b - a);
    // mao direita no bolso de tras
    olha(lar(-.1, -.35, .9), .7); alvo('r', M4().makeBasis(dirL(0, 0, -1), dirL(-1, 0, 0), dirL(0, 1, 0)).setPosition(lar(-.13, .13, .98)), pega([0, 0, 0], [1, 0, 0], [0, 1, 0]), .5, dirL(-.6, .8, 0)); RAY.mao.r.rap = 5;
    yield* espera(.55); tocar('e3_carteira', lar(0, 0, 1), -8);
    // carteira na frente, aberta para cima
    CART.on = true; const Mw = () => M4().makeBasis(dirL(1, 0, 0), dirL(0, 1, 0), V3(0, 0, 1)).multiply($m.makeRotationX(-.5)).setPosition(lar(-.02, -.33, 1.12));
    const Gr = pega([-.11, -.005, .006], [0, -1, 0].map(q => q), [0, 0, 1]);
    let t = 0; const Mp = () => maoM('r').multiply(Gr.clone().invert());
    while (t < .6) { t += yield; const k = ss(0, 1, t / .6); CART.M.copy(mistura(Mp(), Mw(), k)); alvo('r', CART.M, Gr, .55, dirL(-.8, .4, -.5)) }
    olha(lar(0, -.35, 1.1), 1); t = 0; while (t < .35) { t += yield; CART.ab = ss(0, 1, t / .35); CART.M.copy(Mw()); alvo('r', CART.M, Gr, .55, dirL(-.8, .4, -.5)) }
    tocar('e3_carteira', lar(0, -.3, 1.1), -9);
    // a esquerda tira as notas uma a uma e poe no balcao, em leque
    V.pago = []; V.pagoC = 0;
    for (let i = 0; i < notas.length; i++) {
      const v = notas[i]; const d = pega$('nota', v); d.M.copy(CART.M).multiply($m.makeTranslation(.055, 0, .012)).multiply($m2.makeRotationZ(PI / 2)); poe$(d);
      const Gl = pinca([-.06, 0, 0], [1, 0, 0], [0, 0, -1], [0, 1, 0], .06);
      alvo('l', d.M, Gl, .4, dirL(.8, .4, -.5)); yield* espera(.38);
      const alvoM = M4().makeRotationZ(RZ + PI / 2 + (i - (notas.length - 1) / 2) * .09 + ri(-.04, .04)).setPosition(SPOT_D[0] + ri(-.01, .01), SPOT_D[1] + (i - (notas.length - 1) / 2) * .02, CT + .0004 + i * .0003);
      const de = d.M.clone(); t = 0; tocar('e3_nota', lar(.1, -.3, 1.1), -8);
      olha(V3(SPOT_D[0], SPOT_D[1], CT), 1); RAY.dobra = .25;
      while (t < .55) { t += yield; const k = ss(0, 1, t / .55); mistura(de, alvoM, k, d.M); d.M.elements[14] += Math.sin(PI * k) * .06; poe$(d); alvo('l', d.M, Gl, .4, dirL(.8, .4, -.5)) }
      V.pago.push(d); V.pagoC += v * 100; solta('l'); yield* espera(.08);
    }
    t = 0; while (t < .3) { t += yield; CART.ab = 1 - ss(0, 1, t / .3); CART.M.copy(Mw()); alvo('r', CART.M, Gr, .55, dirL(-.8, .4, -.5)) } tocar('e3_carteira', lar(0, -.3, 1.1), -10);
    // guarda a carteira
    t = 0; const Mb = M4().makeBasis(dirL(0, 0, -1), dirL(-1, 0, 0), dirL(0, 1, 0)).setPosition(lar(-.13, .13, .98)).multiply(Gr.clone().invert());
    const Mf = CART.M.clone(); while (t < .55) { t += yield; const k = ss(0, 1, t / .55); CART.M.copy(mistura(Mf, Mb, k)); alvo('r', CART.M, Gr, .55, dirL(-.6, .8, -.2)) } CART.on = false; solta('r'); RAY.dobra = 0;
    // moedas do bolso da frente
    if (moedas.length) {
      alvo('r', M4().makeBasis(dirL(0, 0, -1), dirL(1, 0, 0), dirL(0, -1, 0)).setPosition(lar(-.16, -.08, .93)), pega([0, 0, 0], [1, 0, 0], [0, 1, 0]), .6, dirL(-.8, .3, -.2)); yield* espera(.6); tocar('e3_punhado', lar(-.15, -.1, .95), -12);
      const ds = moedas.map(v => pega$('moeda', v)); olha(V3(SPOT_D[0], SPOT_D[1] + .1, CT), 1); RAY.dobra = .25;
      const alvoC = V3(SPOT_D[0] - .02, SPOT_D[1] + .13, CT + .003); alvo('r', M4().makeBasis(V3(0, 1, 0), V3(0, 0, 1), V3(1, 0, 0)).setPosition(alvoC.clone().add(V3(-.05, 0, .06))), pega([0, 0, 0], [1, 0, 0], [0, 1, 0]), .7);
      for (const d of ds) { d.g.visible = false } yield* espera(.55);
      ds.forEach((d, i) => { const r = I3.moedas[String(d.v)]; d.M.makeRotationZ(ri(0, 6)).setPosition(alvoC.x + ri(-.025, .025), alvoC.y + ri(-.03, .03), CT + r.t * .5 + i * .0002); d.g.visible = true; poe$(d); V.pago.push(d); V.pagoC += d.v });
      tocar('e3_mbalcao', alvoC, -6); yield* espera(.25); solta('r'); RAY.dobra = 0;
    }
    olha(V3(P.x, P.y, P.z + 1.55), 1); fala('Tá aqui.', 1.6); V.pagou = true; if (primeira) aviso('Pegue o dinheiro do balcão (E).', 3);
  }
  // mao estendida (palma para cima) esperando o troco; recebe, confere, guarda no bolso
  const RAYmao = { on: false, M: M4(), itens: [] };
  function* estendeMao() {
    const p0 = V3(SPOT_D[0] - .09, SPOT_D[1] + .06, CT + .035);
    const Mh = M4().makeBasis(V3(1, 0, 0), V3(0, 0, 1), V3(0, -1, 0)).setPosition(p0); RAYmao.M.copy(Mh); RAYmao.on = true; V.trocoNovo = false;
    alvo('l', Mh, pega([0, 0, 0], [1, 0, 0], [0, 1, 0]), .12, dirL(.9, .3, -.6)); RAY.dobra = .12;
    yield* esperaCaixa(() => V.trocoNovo || V.entregue && V.trocoDado >= V.trocoC);
    if (!V.trocoNovo) { RAYmao.on = false; solta('l'); return }
    V.trocoNovo = false;
    // fecha a mao, confere olhando, guarda
    const L = RAYmao.itens; RAY.mao.l.curl = .85; yield* espera(.35);
    const Mv = () => M4().makeBasis(dirL(0, -1, 0), V3(0, 0, 1), dirL(-1, 0, 0)).setPosition(lar(.12, -.32, 1.18));
    let t = 0; const M0 = Mh.clone(); while (t < .5) { t += yield; RAYmao.M.copy(mistura(M0, Mv(), ss(0, 1, t / .5))); alvo('l', RAYmao.M, pega([0, 0, 0], [1, 0, 0], [0, 1, 0]), .5 - .35 * ss(0, 1, t / .5), dirL(.9, .3, -.6)) }
    olha(lar(.12, -.32, 1.18), 1); tocar(L.some(d => d.tipo === 'nota') ? 'e3_conta' : 'e3_punhado', lar(.1, -.3, 1.15), -12); yield* espera(1.1);
    if (V.trocoDado < V.trocoC) { V.reclamou = (V.reclamou || 0) + 1; olha(V3(P.x, P.y, P.z + 1.55), 1); yield* reclama({ tipo: 'falta', c: V.trocoC - V.trocoDado }); yield* espera(.3) }
    else if (V.trocoDado === V.trocoC) { olha(V3(P.x, P.y, P.z + 1.55), 1); fala(esc(['Certinho.', 'Obrigado.']), 1.6) }
    // guarda no bolso da frente
    t = 0; const M1 = RAYmao.M.clone(); const Mb = M4().makeBasis(dirL(0, 0, -1), dirL(-1, 0, 0), dirL(0, -1, 0)).setPosition(lar(.16, -.08, .93));
    while (t < .55) { t += yield; RAYmao.M.copy(mistura(M1, Mb, ss(0, 1, t / .55))); alvo('l', RAYmao.M, pega([0, 0, 0], [1, 0, 0], [0, 1, 0]), .7, dirL(.8, .3, -.2)) }
    tocar('e3_punhado', lar(.15, -.1, .95), -14); for (const d of L) solta$(d); RAYmao.itens = []; RAYmao.on = false; solta('l'); RAY.dobra = 0;
  }
  // a sacola: pega pela boca com a esquerda, leva pendurada
  const gSacoRay = pega([0, -.002, SAC.h + .02], [0, 0, -1], [0, 1, 0]);
  function* pegaSaco() {
    const M0 = SACO3.M.clone(); olha(V3(SPOT_E[0], SPOT_E[1], CT + .15), 1); RAY.dobra = .2;
    alvo('l', M0, gSacoRay, .2, dirL(.9, .3, -.6)); RAY.mao.l.rap = 5; yield* espera(.6); alvo('l', M0, gSacoRay, .75, dirL(.9, .3, -.6)); tocar('e3_saco_pega', V3(SPOT_E[0], SPOT_E[1], CT), -8); yield* espera(.2);
    SACO3.onde = 'ray'; SEG.l = { tipo: 'saco', Gi: gSacoRay.clone().invert() };
    let t = 0; while (t < .5) { t += yield; const k = ss(0, 1, t / .5); const Mh = M4().makeBasis(dirL(1, 0, 0), dirL(0, 1, 0), V3(0, 0, 1)).setPosition(lar(.24, -.04, .62)); alvo('l', mistura(M0, Mh, k), gSacoRay, .75, dirL(.9, .3, -.6)) }
    RAY.dobra = 0;
  }
  function carregaSaco() { if (!SEG.l || SEG.l.tipo !== 'saco') return; const sw = Math.sin(RAY.fase * PI * 2) * .06 * RAY.anda; const Mh = M4().makeBasis(dirL(1, 0, 0), dirL(0, 1, 0), V3(0, 0, 1)).multiply($m.makeRotationX(sw)).setPosition(lar(.24, -.04 + sw * .4, .60)); alvo('l', Mh, gSacoRay, .75, dirL(.9, .3, -.6)) }
  // as coisas que as maos do Ray seguram (depois que o corpo ja foi posto)
  function seguraCoisas() {
    for (const s of ['l', 'r']) {
      const o_ = SEG[s]; if (!o_) continue; const Hm = maoM(s);
      if (o_.tipo === 'prod') { const M = Hm.multiply(o_.Gi); E2.deM4(M, o_.p.m); const e = M.elements; o_.p.sonda = E2.sondaPerto(e[12], e[13], e[14], o_.p.sonda); o_.p.base = null }
      else if (o_.tipo === 'saco') { SACO3.M.copy(Hm.multiply(o_.Gi)) }
    }
    if (CART.on) { /* a carteira segue o alvo (ja esta na mao) */ poeCarteira() } else poeCarteira();
    if (RAYmao.on || RAYmao.itens.length) { const Hm = maoM('l'); RAYmao.itens.forEach((d, i) => { d.M.copy(Hm).multiply($m.makeTranslation(.085, .012 + i * .0012, (i % 3 - 1) * .008)).multiply($m2.makeRotationX(-PI / 2)).multiply($m3.makeRotationZ(PI / 2 + (i - 1) * .12)); poe$(d) }) }
  }
  // comeco e fim da visita (chamados pelo cliente)
  LJ.entra = () => {
    // pose inicial = a gravada no instante da troca
    const Ps = LJ.Ps, q = Q4(LJ.Qs[B.pelvis * 4], LJ.Qs[B.pelvis * 4 + 1], LJ.Qs[B.pelvis * 4 + 2], LJ.Qs[B.pelvis * 4 + 3]); const f_ = V3(0, -1, 0).applyQuaternion(q);
    RAY.yaw = Math.atan2(-f_.x, f_.y); RAY.x = Ps.x; RAY.y = Ps.y; RAY.z = ground(Ps.x, Ps.y); RAY.v = 0; RAY.anda = 0; RAY.dobra = RAY.dobraA = 0; RAY.mix = 1; RAY.mixQ = Float32Array.from(LJ.Qs); RAY.mixP = Ps.clone();
    // a pose em que ele tem de estar para a gravacao continuar
    cli.le(cli.TS + LJ.T1); const qv = Q4(cli.Q[B.pelvis * 4], cli.Q[B.pelvis * 4 + 1], cli.Q[B.pelvis * 4 + 2], cli.Q[B.pelvis * 4 + 3]); const fv = V3(0, -1, 0).applyQuaternion(qv); VOLTA.x = cli.c[0]; VOLTA.y = cli.c[1]; VOLTA.yaw = Math.atan2(-fv.x, fv.y); cli.le(cli.TS + LJ.T0);
    SEG.l = SEG.r = null; CART.on = false; RAYmao.on = false; RAYmao.itens = []; RAY.olhar.w = RAY.olhar.a = 0; BOMBAS.pago = false; RAYon = true; roteiroIt = roteiro(); roteiroIt.next();
  };
  function fimVisita() { RAYon = false; roteiroIt = null; SEG.l = SEG.r = null; for (const s of ['l', 'r']) { RAY.mao[s].w = 0; RAY.mao[s].a = 0 } poseRay(1 / 60); LJ.on = false; cli.st.t = cli.TS + LJ.T1; LJ.mix = 1; if (SACO3.onde === 'ray') { SACO3.onde = null; sacoObj.g.visible = false; for (const p of SACO3.itens) { p.oculto = true; p.onde = 'lixo' } SACO3.itens = [] } RAY.dentro = false }
  LJ.pose = dt => {
    if (!RAYon) return;
    const r = roteiroIt.next(dt); if (r.done) { fimVisita(); return }
    // andar / parado
    const alvoA = Math.max(ss(.04, .55, RAY.v), RAY.gira ? .42 : 0); RAY.anda += (alvoA - RAY.anda) * dec(RAY.v > .04 ? 7 : 5, dt); RAY.ocio += dt / 6.5;
    RAY.dobraA += (RAY.dobra - RAY.dobraA) * dec(4.5, dt); RAY.olhar.a += (RAY.olhar.w - RAY.olhar.a) * dec(3.2, dt);
    RAY.zAlvo = ground(RAY.x, RAY.y); RAY.z += (RAY.zAlvo - RAY.z) * dec(9, dt); RAY.dentro = RAY.y > .05 && Math.abs(RAY.x) < 13;
    for (const s of ['l', 'r']) if (SEG[s] && SEG[s].tipo === 'prod' && !RAY.mao[s].fixo) segura(s);
    carregaSaco();
    if (falaT > 0) falaT -= dt;
    poseRay(dt);
    // na troca: mistura a pose gravada com a nova (meio segundo)
    if (RAY.mix > 0) { RAY.mix = Math.max(0, RAY.mix - dt / .5); const k = RAY.mix * RAY.mix * (3 - 2 * RAY.mix); for (let j = 0; j < NB; j++) { $q.set(LJ.Qs[j * 4], LJ.Qs[j * 4 + 1], LJ.Qs[j * 4 + 2], LJ.Qs[j * 4 + 3]); _q2.set(RAY.mixQ[j * 4], RAY.mixQ[j * 4 + 1], RAY.mixQ[j * 4 + 2], RAY.mixQ[j * 4 + 3]); $q.slerp(_q2, k); LJ.Qs[j * 4] = $q.x; LJ.Qs[j * 4 + 1] = $q.y; LJ.Qs[j * 4 + 2] = $q.z; LJ.Qs[j * 4 + 3] = $q.w } LJ.Ps.lerp(RAY.mixP, k) }
    // passos dentro da loja (no ladrilho) e no asfalto
    const ph = RAY.fase * 2; if (Math.floor(ph) !== RAY.ultPasso && RAY.anda > .3) { RAY.ultPasso = Math.floor(ph); const pe = PG[B[Math.floor(ph) % 2 ? 'ball_l' : 'ball_r']]; tocar(RAY.dentro ? 'pe_piso' : 'pe_asf', pe, RAY.dentro ? -14 : -11, { taxa: .82 + Math.random() * .08 }) }
  };

  // ======================================================================== a venda
  function abreVenda(postos) {
    V.on = true; V.itens = postos.map(p => ({ p, nome: precoDe(p)[1], preco: precoDe(p)[0], reg: false, onde: 'balcao' })); V.linhas = []; V.totalOk = false; V.pago = []; V.pagoC = 0; V.pagou = false; V.registrado = false; V.trocoC = 0; V.trocoDado = 0; V.trocoNovo = false; V.entregue = false; V.reciboNoSaco = false; V.reclamou = 0; V.queixa = null; V.bombaReg = false; V.guardado = false; V.pagou = false; V.recebido = []; V.recebidoC = 0; RAYmao.itens = []; V.aberta = performance.now();
    escreveVisor('CAIXA 01', '0.00');
    if (primeira) aviso('Cliente no caixa. Passe cada produto no leitor (E).', 4);
  }
  function fechaVenda(bem) {
    const t = totais(); V.historico.push({ min: Math.round(S.min), total: t.total, troco: V.trocoC / 100, dado: V.trocoDado / 100, bem });
    if (V.trocoDado > V.trocoC) { V.erros.mais++; V.descontoC += V.trocoDado - V.trocoC } if (V.reclamou) V.erros.menos++;
    V.n++; if (!feito.caixa) cumpre('caixa'); if (primeira) { primeira = false; salvo.caixaFeito = true; grava() }
    BOMBAS[2].st = 'livre'; BOMBAS[2].v = 0; BOMBAS.pago = true; V.on = false; V.itens = []; escreveVisor('OBRIGADO', 'VOLTE SEMPRE'); setTimeout(() => { if (!V.on) escreveVisor('HOLLOW CREEK', '24H') }, 6000);
    if (REC.on && !REC.solto) { REC.on = false }
  }
  const itemDoProd = p => V.itens.find(i => i.p === p);
  const faltaRegistrar = () => V.itens.find(i => !i.reg);
  function linha(nome, preco, bomba) { V.linhas.push({ nome, preco, bomba }); const t = totais(); escreveVisor(nome.slice(0, 13), fmt$(preco).slice(1)); setTimeout(() => { if (V.on && !V.totalOk) escreveVisor('SUBTOTAL', t.sub.toFixed(2)) }, 1400) }

  // ======================================================================== o jogador no caixa: maos e pegadas
  const maoLivre = () => E2.maoLivre() && !A.seq && !S.trava && !S.mao;
  const polR = () => V3(0, 0, 0).copy(rt).multiplyScalar(.6).addScaledVector(UP, -.75).addScaledVector(fw, -.25);
  // mao esquerda com o dinheiro: palma para cima na frente do peito
  const MAOE = { w: 0, M: M4() };
  function poseMaoE() { const p = eye.clone().addScaledVector(fw, .33).addScaledVector(rt, -.13).addScaledVector(UP, -.42); MAOE.M.makeBasis(fw.clone(), V3(0, 0, 1), V3(0, 0, 0).crossVectors(fw, V3(0, 0, 1))).setPosition(p); return MAOE.M }
  const gMaoE = pega([0, 0, 0], [1, 0, 0], [0, 1, 0]);
  function poeDinheiroMaoE() {
    if (!maoT.itens.length) return; const Hm = her.maoM('l', $m); const n = maoT.itens.length;
    maoT.itens.forEach((d, i) => { if (d.tipo === 'nota') d.M.copy(Hm).multiply($m2.makeTranslation(.075, .018 + i * .0009, -.01 + (i - n / 2) * .004)).multiply($m3.makeRotationX(-PI / 2)).multiply(new THREE.Matrix4().makeRotationZ((i - n / 2) * .07)); else d.M.copy(Hm).multiply($m2.makeTranslation(.06 + (i % 3) * .012, .016 + Math.floor(i / 3) * .002, -.012 + (i % 2) * .01)).multiply($m3.makeRotationX(-PI / 2)); poe$(d) });
  }
  // dedo no botao (tecla do caixa, do console)
  const gAponta = pega([-.11, 0, .035], [1, 0, -.35], [0, 0, -1]);
  function aperta(pos, quando, som_ = 'e3_tecla', g = -6) {
    const Mk = M4().makeBasis(fw.clone(), V3(0, 0, 0).crossVectors(UP, fw), UP.clone()).setPosition(pos);
    S.trava = 1; rodaSeq([
      { d: .28, f: k => alvoMao('r', Mk.clone().setPosition(pos.clone().addScaledVector(UP, .02 * (1 - k))), gAponta, ss(0, 1, k), polR(), .55, 0) },
      { d: .10, ini: () => { tocar(som_, pos, g); quando && quando() }, f: k => alvoMao('r', Mk.clone().setPosition(pos.clone().addScaledVector(UP, -.004 * Math.sin(PI * k))), gAponta, 1, polR(), .55, 0) },
      { d: .22, f: k => { A_.r.w = 1 - ss(0, 1, k) } },
    ], () => { S.trava = 0; A_.r.w = 0 });
  }
  // passar um produto no leitor: mao pega, passa sobre a janela (bipe), poe na sacola (ou ao lado, se nao tem sacola aberta)
  function passaNoLeitor(it) {
    const p = it.p; const G = E2.gripProd(p, M4()); const M0 = E2.m4De(p.m); S.trava = 1; it.onde = 'mao'; p.base = null;
    const sobre = M4().makeRotationZ(PI / 2 + .25).setPosition(LEIc.x - .0, LEIc.y, LEIc.z + .055).multiply($m3.makeTranslation(-p.ti.c[0], -p.ti.c[1], -(p.ti.c[2] - p.ti.hz)));
    const sobre2 = sobre.clone(); sobre2.elements[13] -= .03; sobre2.elements[12] += .0;
    const dest = destinoItem(p); let bip = false;
    rodaSeq([
      { d: .34, f: k => alvoMao('r', M0, G, ss(0, 1, k), polR(), E2.curlDe(p) * ss(.5, 1, k), 0) },
      { d: .42, ini: () => tocar(E2.somPega(p), E2.posDe(p), -8), f: k => { const e = ss(0, 1, k); const M = mistura(M0, sobre, e); M.elements[14] += Math.sin(PI * e) * .12; E2.deM4(M, p.m); p.sonda = E2.sondaPerto(M.elements[12], M.elements[13], M.elements[14], p.sonda); alvoMao('r', M, G, 1, polR(), E2.curlDe(p), 0) } },
      { d: .26, f: k => { const M = mistura(sobre, sobre2, k); E2.deM4(M, p.m); alvoMao('r', M, G, 1, polR(), E2.curlDe(p), 0); if (!bip && k > .35) { bip = true; registra(it) } } },
      { d: .42, f: k => { const e = ss(0, 1, k); const M = mistura(sobre2, dest.M, e); M.elements[14] += Math.sin(PI * e) * .09; E2.deM4(M, p.m); alvoMao('r', M, G, 1, polR(), E2.curlDe(p), 0) } },
      { d: .2, ini: () => { E2.deM4(dest.M, p.m); p.base = dest.base; it.onde = dest.onde; if (dest.onde === 'saco') { SACO3.itens.push(p); tocar('e3_saco_poe', dest.pos, -6) } else tocar(E2.somPoe(p), dest.pos, -8) }, f: k => { A_.r.w = 1 - ss(0, 1, k) } },
    ], () => { S.trava = 0; A_.r.w = 0; dicas() });
  }
  function registra(it) {
    it.reg = true; leiFlash = 1; tocar('e3_bip', LEIc, -4); linha(it.nome, it.preco);
  }
  // onde o produto vai depois do bipe: dentro da sacola aberta (lado a lado) ou ao lado do caixa
  function destinoItem(p) {
    if (SACO3.onde === 'balcao') { const i = SACO3.itens.length; const lx = (i % 2 ? .045 : -.045) + ri(-.008, .008), ly = ri(-.012, .012); const M = SACO3.M.clone().multiply($m.makeTranslation(lx, ly, .003)).multiply($m2.makeRotationZ(ri(-.2, .2) + (p.ti.w > .15 ? 0 : 0))).multiply($m3.makeTranslation(-p.ti.c[0], -p.ti.c[1], -(p.ti.c[2] - p.ti.hz))); const pos = V3(M.elements[12], M.elements[13], M.elements[14]); return { M, onde: 'saco', base: null, pos } }
    const n = V.itens.filter(i => i.onde === 'espera').length; const x = 7.06 + (n % 2) * .0, y = 4.42 - n * .0; const M = M4().makeRotationZ(PI / 2 + ri(-.2, .2)).setPosition(x, y + n * -.0, CT).multiply($m3.makeTranslation(-p.ti.c[0], -p.ti.c[1], -(p.ti.c[2] - p.ti.hz)));
    if (n) M.premultiply($m.makeTranslation(-.0, -.0, 0)).elements[12] -= n * .01;
    return { M, onde: 'espera', base: CT, pos: V3(x, y, CT) };
  }
  function poeNaSacola(it) {
    const p = it.p; const G = E2.gripProd(p, M4()); const M0 = E2.m4De(p.m); const dest = destinoItem(p); S.trava = 1; it.onde = 'mao';
    rodaSeq([
      { d: .3, f: k => alvoMao('r', M0, G, ss(0, 1, k), polR(), E2.curlDe(p) * ss(.5, 1, k), 0) },
      { d: .45, f: k => { const e = ss(0, 1, k); const M = mistura(M0, dest.M, e); M.elements[14] += Math.sin(PI * e) * .16; E2.deM4(M, p.m); alvoMao('r', M, G, 1, polR(), E2.curlDe(p), 0) } },
      { d: .2, ini: () => { E2.deM4(dest.M, p.m); it.onde = dest.onde; p.base = null; SACO3.itens.push(p); tocar('e3_saco_poe', dest.pos, -6) }, f: k => { A_.r.w = 1 - ss(0, 1, k) } },
    ], () => { S.trava = 0; A_.r.w = 0; dicas() });
  }
  // console: soma a bomba na venda
  function somaBomba() {
    const b = BOMBAS[2]; const tk = V3(...CON.teclas[2]);
    aperta(tk, () => { b.st = 'somada'; V.bombaReg = true; linha('PUMP 3  14.206G', b.v, true); setTimeout(() => tocar('e3_console', tk, -6), 90) }, 'e3_tecla', -10);
  }
  // teclas do caixa: o lugar onde o dedo bate (TOTAL e DINHEIRO ficam a direita do teclado)
  const TECLA_TOTAL = regW(.135, -.175, .36), TECLA_DIN = regW(.135, -.178, .33);
  function total() {
    const f = faltaRegistrar(); const t = totais();
    aperta(TECLA_TOTAL, () => {
      tocar('e3_total', TECLA_TOTAL, -6);
      if (f) { escreveVisor('SUBTOTAL', t.sub.toFixed(2)); V.queixa = { tipo: 'item', p: f.p }; return }
      if (!V.bombaReg) { escreveVisor('SUBTOTAL', t.sub.toFixed(2)); V.queixa = { tipo: 'bomba' }; return }
      V.totalOk = true; escreveVisor('TOTAL', t.total.toFixed(2)); if (primeira) aviso('Ray vai pagar. Espere o dinheiro no balcão.', 3);
    }, 'e3_tecla', -6);
  }
  // pegar o dinheiro do balcao (vai para a mao esquerda)
  function pegaDinheiro() {
    const L = V.pago.slice(); V.pago = []; V.recebido = L; S.trava = 1; const c = V3(SPOT_D[0], SPOT_D[1], CT);
    const Mk = M4().makeBasis(fw.clone(), V3(0, 0, 0).crossVectors(UP, fw), UP.clone()).setPosition(c.clone().add(V3(0, 0, .02)));
    const gP = pinca([0, 0, 0], [1, 0, -.6], [0, 0, -1], [0, 1, 0], .07);
    rodaSeq([
      { d: .38, f: k => alvoMao('r', Mk, gP, ss(0, 1, k), polR(), .45, 0) },
      { d: .16, ini: () => tocar(L.some(d => d.tipo === 'moeda') ? 'e3_punhado' : 'e3_nota', c, -8), f: k => { } },
      { d: .45, f: k => { const e = ss(0, 1, k); const H_ = her.maoM('r', M4()); for (const d of L) { d.M.copy(mistura(d.M, H_.clone().multiply($m.makeTranslation(.08, 0, 0)).multiply($m2.makeRotationX(-PI / 2)), e * .35)); poe$(d) } alvoMao('r', Mk.clone().setPosition(eye.clone().addScaledVector(fw, .33).addScaledVector(UP, -.38)), gP, 1, polR(), .5, 0) } },
    ], () => { for (const d of L) maoT.itens.push(d); S.trava = 0; A_.r.w = 0; dicas() });
  }
  // tecla de dinheiro: registra o valor recebido, a gaveta abre com o sino, o recibo imprime
  function registraDinheiro() {
    const t = totais(); const rec = somaMao();
    aperta(TECLA_DIN, () => {
      tocar('e3_total', TECLA_DIN, -6); V.registrado = true; V.recebidoC = rec; V.trocoC = Math.max(0, rec - cents(t.total));
      escreveVisor('TROCO', (V.trocoC / 100).toFixed(2)); abreGaveta();
      const [hh, mm] = horas(); desenhaRecibo({ data: '11/14/94', hora: String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0'), itens: V.linhas.map(l => ({ nome: l.nome, preco: l.preco })), sub: t.sub, tax: t.tax, total: t.total, rec: rec / 100, troco: V.trocoC / 100 });
      REC.on = true; REC.solto = false; REC.L = 0; REC.alvoL = .19; tocar('e3_impressora', RECslot, -8, { atraso: .35 });
    }, 'e3_tecla', -6);
  }
  function abreGaveta() { GAV.alvo = 1; GAV.trava = false; tocar('e3_gaveta_abre', regW(0, -.3, .06), -2) }
  function fechaGaveta() {
    if (GAV.o > .08 && !GAV.trava) { GAV.alvo = .07; GAV.trava = true; empurra(() => tocar('e3_gaveta_trava', regW(0, -.25, .06), -4)); return }
    GAV.alvo = 0; GAV.trava = false; empurra(() => tocar('e3_gaveta_fecha', regW(0, -.2, .06), -2));
  }
  function empurra(quando) {
    const f = regW(.02, -.27 - (GAV.o - .05) * CURSO * 0, .07); const p0 = regW(.02, -.451 + (1 - GAV.o) * CURSO, .075); const Mk = M4().makeBasis(fw.clone(), V3(0, 0, 0).crossVectors(UP, fw), UP.clone()).setPosition(p0);
    const gE = pega([-.03, 0, .02], [1, 0, -.2], [1, 0, 0]); S.trava = 1;
    rodaSeq([{ d: .24, f: k => alvoMao('r', Mk, gE, ss(0, 1, k), polR(), .2, 0) }, { d: .14, ini: () => quando && quando(), f: k => { } }, { d: .2, f: k => { A_.r.w = 1 - ss(0, 1, k) } }], () => { S.trava = 0; A_.r.w = 0 });
  }
  // guardar o dinheiro recebido: cada nota na sua casa, moedas nas conchas
  function guarda() {
    const L = maoT.itens.slice(); maoT.itens = []; S.trava = 1; let i = 0; const passos = [];
    for (const d of L) {
      const slot = d.tipo === 'nota' ? ORDN.indexOf(d.v) : ORDM.indexOf(d.v); const c = d.tipo === 'nota' ? NOTAS_C[slot] : MOEDAS_C[slot]; if (slot < 0) continue;
      const Mk = () => GAV.M.clone().multiply($m.makeTranslation(c[0], c[1], c[2] + .02));
      passos.push({ d: .2, ini: () => { if (d.tipo === 'nota') { presilhas[slot].alvo = 1 } }, f: k => { const M = Mk(); d.M.copy(mistura(d.M, M.clone().multiply($m2.makeRotationZ(PI / 2)), ss(0, 1, k))); poe$(d); alvoMao('r', d.M, gP2, 1, polR(), .45, 0) } });
      passos.push({ d: .1, ini: () => { solta$(d); if (d.tipo === 'nota') { GAVETA.n[d.v]++; montaPilha(slot); presilhas[slot].alvo = 0; tocar('e3_presilha', regW(c[0], c[1], .05), -10); tocar('e3_nota', regW(c[0], c[1], .05), -10) } else { GAVETA.m[d.v]++; montaConcha(slot); tocar('e3_tilim', regW(c[0], c[1], .05), -8) } }, f: k => { } });
    }
    passos.push({ d: .18, f: k => { A_.r.w = 1 - ss(0, 1, k) } });
    rodaSeq(passos, () => { S.trava = 0; A_.r.w = 0; V.guardado = true; dicas() });
  }
  const gP2 = pinca([0, 0, 0], [1, 0, -.5], [0, 0, -1], [0, 1, 0], .07);
  // tirar uma nota ou uma moeda da gaveta (para o troco)
  function tiraDaGaveta(tipo, slot) {
    const v = tipo === 'nota' ? ORDN[slot] : ORDM[slot]; if (!v) return; const cnt = tipo === 'nota' ? GAVETA.n[v] : GAVETA.m[v]; if (cnt <= 0) { aviso('Acabou ' + (tipo === 'nota' ? 'a nota de $' + v : 'a moeda de ' + v + '¢'), 1.6); return }
    const c = tipo === 'nota' ? NOTAS_C[slot] : MOEDAS_C[slot]; const d = pega$(tipo, v); S.trava = 1;
    if (tipo === 'nota') { GAVETA.n[v]--; presilhas[slot].alvo = 1 } else GAVETA.m[v]--;
    const M0 = GAV.M.clone().multiply($m.makeTranslation(c[0], c[1], c[2] + (tipo === 'nota' ? GAVETA.n[v] * .00028 + .001 : .008))).multiply($m2.makeRotationZ(PI / 2)); d.M.copy(M0); poe$(d);
    if (tipo === 'nota') montaPilha(slot); else montaConcha(slot);
    rodaSeq([
      { d: .22, f: k => alvoMao('r', M0, gP2, ss(0, 1, k), polR(), .45, 0) },
      { d: .08, ini: () => { tocar(tipo === 'nota' ? 'e3_nota' : 'e3_tilim', regW(c[0], c[1], .05), -9); if (tipo === 'nota') tocar('e3_presilha', regW(c[0], c[1], .05), -12) }, f: k => { } },
      { d: .26, f: k => { const H_ = her.maoM('l', M4()).multiply($m.makeTranslation(.075, .02, 0)).multiply($m2.makeRotationX(-PI / 2)); d.M.copy(mistura(M0, H_, ss(0, 1, k))); poe$(d); alvoMao('r', d.M, gP2, 1, polR(), .45, 0) } },
    ], () => { maoT.itens.push(d); if (tipo === 'nota') presilhas[slot].alvo = 0; S.trava = 0; A_.r.w = 0 });
  }
  function devolveUltima() {
    const d = maoT.itens[maoT.itens.length - 1]; if (!d || !V.guardado) return; maoT.itens.pop(); const slot = d.tipo === 'nota' ? ORDN.indexOf(d.v) : ORDM.indexOf(d.v); if (slot < 0) { maoT.itens.push(d); return }
    if (d.tipo === 'nota') { GAVETA.n[d.v]++; montaPilha(slot); tocar('e3_nota', regW(NOTAS_C[slot][0], NOTAS_C[slot][1], .05), -10) } else { GAVETA.m[d.v]++; montaConcha(slot); tocar('e3_tilim', regW(MOEDAS_C[slot][0], MOEDAS_C[slot][1], .05), -9) } solta$(d);
  }
  // entregar o troco na mao do Ray
  function daTroco() {
    const L = maoT.itens.slice(); maoT.itens = []; S.trava = 1; const alvoP = RAYmao.M.clone();
    rodaSeq([
      { d: .45, f: k => { const e = ss(0, 1, k); L.forEach((d, i) => { d.M.copy(mistura(d.M, alvoP.clone().multiply($m.makeTranslation(.085, .014 + i * .001, (i % 3 - 1) * .008)).multiply($m2.makeRotationX(-PI / 2)), e * .5)); poe$(d) }) } },
      { d: .12, ini: () => { tocar(L.some(d => d.tipo === 'nota') ? 'e3_nota' : 'e3_punhado', alvoP.elements.slice(12, 15).reduce((a, v, i) => (a[['x', 'y', 'z'][i]] = v, a), V3(0, 0, 0)), -8) }, f: k => { } },
    ], () => { RAYmao.itens.push(...L); V.trocoDado += L.reduce((s, d) => s + (d.tipo === 'nota' ? d.v * 100 : d.v), 0); V.trocoNovo = true; S.trava = 0; dicas() });
  }
  // recibo: destaca e vai para a sacola (ou fica no balcao para o Ray)
  function destacaRecibo() {
    S.trava = 1; const p0 = V3(0, 0, 0).setFromMatrixPosition(REC.M); tocar('e3_rasga', RECslot, -8);
    REC.solto = true; const M0 = REC.M.clone(); const dest = SACO3.onde === 'balcao' ? SACO3.M.clone().multiply($m.makeTranslation(0, .02, SAC.h * .85)).multiply($m2.makeRotationX(-PI / 2 + .3)).multiply($m3.makeScale(REC_W, REC.L, 1)) : M4().makeRotationZ(RZ).multiply($m2.makeRotationX(-PI / 2)).setPosition(SPOT_D[0] + .03, SPOT_D[1] - .12, CT + .002).multiply($m3.makeScale(REC_W, REC.L, 1));
    rodaSeq([{ d: .5, f: k => { REC.M.copy(mistura(M0, dest, ss(0, 1, k))).multiply($m.makeScale(REC_W, REC.L, 1)); REC.M.copy(mistura(M0, dest, ss(0, 1, k))) } }], () => { REC.M.copy(dest); if (SACO3.onde === 'balcao') { REC.on = false; V.reciboNoSaco = true; tocar('e3_saco_poe', p0, -12) } S.trava = 0 });
  }
  // sacola: tira da pilha (abre com um tranco) e poe no lugar ao lado do leitor
  function pegaSacola() {
    S.trava = 1; const Mp = M4().makeRotationZ(PILHA.rz).setPosition(PILHA.p[0], PILHA.p[1], PILHA.topo); const Mdob0 = Mp.clone().multiply($m.makeRotationX(-PI / 2)).multiply($m2.makeTranslation(0, -.0015, -(SAC.h + .02) / 2));
    const gS = pinca([0, 0, SAC.h + .02], [0, 0, -1], [0, 1, 0], [1, 0, 0], .06);
    sacoDob.g.visible = true; sacoDob.M.copy(Mdob0); aplica(sacoDob);
    const Mar = () => { const p = eye.clone().addScaledVector(fw, .42).addScaledVector(UP, -.18); return M4().makeBasis(V3(0, 0, 0).crossVectors(fw, UP).multiplyScalar(-1), fw.clone().multiplyScalar(-1), UP.clone()).setPosition(p.x, p.y, p.z - SAC.h / 2) };
    rodaSeq([
      { d: .35, f: k => alvoMao('r', Mdob0, gS, ss(0, 1, k), polR(), .6, 0) },
      { d: .35, ini: () => tocar('e3_saco_pega', V3(PILHA.p[0], PILHA.p[1], CT), -10), f: k => { sacoDob.M.copy(mistura(Mdob0, Mar(), ss(0, 1, k))); aplica(sacoDob); alvoMao('r', sacoDob.M, gS, 1, polR(), .6, 0) } },
      { d: .22, ini: () => { tocar('e3_saco_abre', eye.clone().addScaledVector(fw, .4), -4); sacoDob.g.visible = false; sacoObj.g.visible = true }, f: k => { sacoObj.M.copy(Mar()).multiply($m.makeRotationX(Math.sin(k * PI * 2) * .12 * (1 - k))); aplica(sacoObj); alvoMao('r', sacoObj.M, gS, 1, polR(), .6, 0) } },
      { d: .4, f: k => { sacoObj.M.copy(mistura(Mar(), M_LUGAR_S, ss(0, 1, k))); aplica(sacoObj); alvoMao('r', sacoObj.M, gS, 1, polR(), .6, 0) } },
      { d: .18, ini: () => { SACO3.onde = 'balcao'; SACO3.M.copy(M_LUGAR_S); tocar('e3_saco_poe', V3(...LUGAR_S.p), -10) }, f: k => { A_.r.w = 1 - ss(0, 1, k) } },
    ], () => { S.trava = 0; A_.r.w = 0; dicas() });
  }
  // entregar: a sacola vai para o outro lado do balcao, na frente do Ray
  function entrega() {
    S.trava = 1; const M0 = SACO3.M.clone(); const M1 = M4().makeRotationZ(PI / 2 + ri(-.1, .1)).setPosition(SPOT_E[0], SPOT_E[1], CT); const gS = pinca([0, 0, SAC.h + .005], [0, 0, -1], [0, 1, 0], [1, 0, 0], .06); SACO3.onde = 'mao';
    rodaSeq([
      { d: .32, f: k => alvoMao('r', M0, gS, ss(0, 1, k), polR(), .7, 0) },
      { d: .6, ini: () => tocar('e3_saco_pega', V3(...LUGAR_S.p), -9), f: k => { const e = ss(0, 1, k); SACO3.M.copy(mistura(M0, M1, e)); SACO3.M.elements[14] += Math.sin(PI * e) * .1; alvoMao('r', SACO3.M, gS, 1, polR(), .7, 0) } },
      { d: .2, ini: () => { SACO3.onde = 'entregue'; SACO3.M.copy(M1); tocar('e3_balcao', V3(SPOT_E[0], SPOT_E[1], CT), -8); V.entregue = true; if (V.trocoC > 0 && V.trocoDado < V.trocoC) V.queixa = { tipo: 'troco' } }, f: k => { A_.r.w = 1 - ss(0, 1, k) } },
    ], () => { S.trava = 0; A_.r.w = 0 });
  }
  // dicas da primeira venda (uma de cada vez, so quando muda a etapa)
  let dicaUlt = '';
  function dicas() {
    if (!primeira || !V.on) return; let d = '';
    if (faltaRegistrar()) d = ''; else if (!V.bombaReg) d = 'A gasolina: console das bombas, à direita do caixa. Bomba 3 (E).'; else if (!V.totalOk) d = 'Tudo passado. Aperte TOTAL no caixa (E).';
    else if (maoT.itens.length && !V.registrado) d = 'Com o dinheiro na mão: E no caixa registra e abre a gaveta.'; else if (V.registrado && !V.guardado && maoT.itens.length) d = 'Guarde o dinheiro na gaveta (E).';
    else if (V.guardado && V.trocoDado < V.trocoC) d = 'Troco: ' + fmt$(V.trocoC / 100) + '. Tire da gaveta (E) e entregue na mão dele. R devolve.';
    else if (V.registrado && SACO3.onde == null && V.itens.length) d = 'Pegue uma sacola na pilha, à esquerda do leitor (E).'; else if (SACO3.onde === 'balcao' && V.itens.some(i => i.onde !== 'saco')) d = 'Ponha tudo na sacola (E).';
    else if (SACO3.onde === 'balcao') d = 'Entregue a sacola no balcão, na frente dele (E).';
    if (d && d !== dicaUlt) { dicaUlt = d; aviso(d, 4) }
  }

  // ======================================================================== mira: o que o jogador pode usar no caixa
  const caixaM = (cx, cy, cz, yaw = 0) => M4().makeRotationZ(yaw).setPosition(cx, cy, cz);
  const noBalcaoJog = () => P.x > 7.2 && P.y > 1.6 && P.y < 7.2;
  const mira3 = { t: null };
  function mira() {
    mira3.t = null; if (A.seq || S.trava || !noBalcaoJog()) return; let best = 1.6;
    const tenta = (d, t) => { if (d < best) { best = d; mira3.t = t } };
    // produtos da venda no balcao (passar no leitor) e os que esperam a sacola
    for (const it of V.itens) { if (it.onde !== 'balcao' && it.onde !== 'espera') continue; const p = it.p; const M = E2.m4De(p.m); M.multiply($m.makeTranslation(p.ti.c[0], p.ti.c[1], p.ti.c[2])); tenta(raioOBB(M, p.ti.hx + .012, p.ti.hy + .012, p.ti.hz + .01), { k: 'item', it }) }
    // console
    { const M = M4().makeRotationZ(CON.rz).setPosition(CON.p[0], CON.p[1], CON.p[2] + .04); tenta(raioOBB(M, .12, .085, .05), { k: 'console' }) }
    // caixa (teclado)
    { const M = M4().makeRotationZ(RZ).setPosition(...regW(.08, -.12, .3).toArray()); tenta(raioOBB(M, .2, .09, .16), { k: 'caixa' }) }
    // dinheiro no balcao
    if (V.pago.length) { const M = caixaM(SPOT_D[0], SPOT_D[1] + .04, CT + .01); tenta(raioOBB(M, .09, .14, .025), { k: 'din' }) }
    // gaveta: casas, conchas e a frente
    if (GAV.o > .5) {
      for (let i = 0; i < 4; i++) { const c = NOTAS_C[i]; const M = GAV.M.clone().multiply($m.makeTranslation(c[0], c[1], c[2] + .01)); tenta(raioOBB(M, WN / 2 - .002, DN / 2, .02) - .01, { k: 'nota', slot: i }) }
      for (let i = 1; i < 5; i++) { const c = MOEDAS_C[i]; const M = GAV.M.clone().multiply($m.makeTranslation(c[0], c[1], c[2] + .01)); tenta(raioOBB(M, WM / 2 - .002, DMo / 2, .02) - .01, { k: 'moeda', slot: i }) }
    }
    if (GAV.o > .04) { const M = GAV.M.clone().multiply($m.makeTranslation(.016, -.452, .065)); tenta(raioOBB(M, .19, .02, .055), { k: 'gavfrente' }) }
    // mao do Ray (troco)
    if (RAYmao.on && maoT.itens.length && V.guardado) { const M = RAYmao.M.clone().multiply($m.makeTranslation(.05, .03, 0)); tenta(raioOBB(M, .12, .08, .08) - .05, { k: 'ray' }) }
    // recibo
    if (REC.on && !REC.solto && REC.L > .15) { const M = REC.M.clone().multiply($m.makeTranslation(0, -.5, 0)); const sc = V3(0, 0, 0).setFromMatrixScale(REC.M); const M2 = M.clone().multiply($m2.makeScale(1 / sc.x, 1 / sc.y, 1)); tenta(raioOBB(M2, REC_W / 2 + .01, REC.L / 2 + .01, .02), { k: 'recibo' }) }
    // pilha de sacolas e a sacola aberta
    if (SACO3.onde == null) { const M = M4().makeRotationZ(PILHA.rz).setPosition(PILHA.p[0], PILHA.p[1], CT + .02); tenta(raioOBB(M, .1, .17, .04), { k: 'pilha' }) }
    if (SACO3.onde === 'balcao') { const M = SACO3.M.clone().multiply($m.makeTranslation(0, 0, SAC.h / 2)); tenta(raioOBB(M, SAC.w / 2 + .01, SAC.d / 2 + .01, SAC.h / 2), { k: 'saco' }) }
  }
  function txtMira() {
    const t = mira3.t; if (!t) return null; const livre = maoLivre(), din = maoT.itens.length > 0;
    if (t.k === 'item') { const it = t.it; if (it.onde === 'espera') return SACO3.onde === 'balcao' ? ['E', 'Pôr na sacola'] : [null, 'Falta abrir uma sacola', true]; if (!V.on) return null; return livre && !din ? ['E', 'Passar no leitor'] : ['E', 'Passar no leitor', true] }
    if (t.k === 'console') { const b = BOMBAS[2]; if (b.st === 'espera' && V.on) return ['E', 'Somar a bomba 3 · ' + fmt$(b.v)]; if (b.st === 'abast') return [null, 'Bomba 3 abastecendo', true]; if (b.st === 'somada') return [null, 'Bomba 3 já está na venda', true]; return [null, 'Console das bombas', true] }
    if (t.k === 'caixa') { if (!V.on) return [null, 'Caixa registradora', true]; if (din && !V.registrado) return ['E', 'Dinheiro · ' + fmt$(somaMao() / 100) + ' · abre a gaveta']; if (!V.totalOk) return ['E', 'TOTAL']; if (V.registrado && GAV.o < .5) return ['E', 'Abrir a gaveta']; return [null, 'Total ' + fmt$(totais().total), true] }
    if (t.k === 'din') return livre || din ? ['E', 'Pegar o dinheiro · ' + fmt$(V.pagoC / 100)] : [null, 'Mãos ocupadas', true];
    if (t.k === 'nota' || t.k === 'moeda') {
      if (din && !V.guardado && V.registrado) return ['E', 'Guardar o dinheiro na gaveta'];
      const v = t.k === 'nota' ? ORDN[t.slot] : ORDM[t.slot]; const txt = t.k === 'nota' ? 'Pegar uma nota de $' + v : 'Pegar ' + v + '¢';
      if (!V.registrado || !V.guardado) return [null, t.k === 'nota' ? 'Notas de $' + v + ' · ' + GAVETA.n[v] : 'Moedas de ' + v + '¢ · ' + GAVETA.m[v], true];
      return maoT.itens.length ? ['E', txt, false, 'R', 'Devolver a última'] : ['E', txt];
    }
    if (t.k === 'gavfrente') { if (din && V.registrado && !V.guardado) return ['E', 'Guardar o dinheiro na gaveta']; return ['E', GAV.trava ? 'Empurrar de novo (trilho preso)' : 'Fechar a gaveta'] }
    if (t.k === 'ray') return ['E', 'Dar o troco · ' + fmt$(somaMao() / 100)];
    if (t.k === 'recibo') return ['E', 'Destacar o recibo'];
    if (t.k === 'pilha') return livre && !din ? ['E', 'Pegar uma sacola'] : ['E', 'Pegar uma sacola', true];
    if (t.k === 'saco') { const falta = V.itens.filter(i => i.onde !== 'saco'); if (!V.on) return null; if (falta.length) return [null, 'Falta pôr na sacola', true]; if (!V.registrado) return [null, 'Receba o pagamento antes', true]; return livre && !din ? ['E', 'Entregar a sacola'] : [null, 'Entregar a sacola', true] }
    return null;
  }
  function usa() {
    const t = mira3.t; if (!t) return false; const tx = txtMira(); if (!tx) return false; if (!tx[0] || tx[2]) { if (tx[1]) aviso(tx[1], 1.6); return true }
    const din = maoT.itens.length > 0;
    switch (t.k) {
      case 'item': if (t.it.onde === 'espera') poeNaSacola(t.it); else passaNoLeitor(t.it); break;
      case 'console': somaBomba(); break;
      case 'caixa': if (din && !V.registrado) registraDinheiro(); else if (!V.totalOk) total(); else if (V.registrado && GAV.o < .5) { aperta(TECLA_DIN, () => abreGaveta()) } break;
      case 'din': pegaDinheiro(); break;
      case 'nota': case 'moeda': if (din && !V.guardado && V.registrado) guarda(); else tiraDaGaveta(t.k, t.slot); break;
      case 'gavfrente': if (din && V.registrado && !V.guardado) guarda(); else fechaGaveta(); break;
      case 'ray': daTroco(); break;
      case 'recibo': destacaRecibo(); break;
      case 'pilha': pegaSacola(); break;
      case 'saco': entrega(); break;
    }
    return true;
  }

  // ======================================================================== por quadro
  let tempo = 0, chegadaLib = -1;
  function passo(dt, ativo) {
    tempo += dt; if (legT > 0) { legT -= dt; if (legT <= 0) uiLeg.classList.remove('on') }
    // o cliente so chega depois do ponto batido (e da um tempo)
    if (feito.ponto && chegadaLib < 0) chegadaLib = tempo + 10; LJ.segura = !(chegadaLib >= 0 && tempo > chegadaLib); LJ.quer = true;
    // bomba 3 (a do Ray) no console
    const st = cli.st, ts = st.t - cli.TS, b = BOMBAS[2];
    if (st.t < 0) BOMBAS.pago = false;
    if (st.on && !LJ.on && ts > 22.7 && ts < 34.7) { b.st = 'abast'; b.v = Math.min(14.206, (ts - 22.7) / 12 * 14.206) * 3.19 } else if (st.on && ts >= 34.7 && ts < 70 && !BOMBAS.pago && (b.st === 'abast' || b.st === 'livre')) { b.st = 'espera'; b.v = Math.round(14.206 * 3.19 * 100) / 100 }
    if (LJ.on && b.st === 'livre' && !V.on && RAYon && !V.n_) { }
    desenhaConsole(tempo);
    // a gaveta anda (abre com a mola, fecha com a mao); presilhas
    const vg = GAV.alvo > GAV.o ? 4.2 : 3.2; GAV.o += cl(GAV.alvo - GAV.o, -dt * vg, dt * vg);
    for (const pr of presilhas) pr.ang += (pr.alvo * .9 - pr.ang) * dec(14, dt);
    poseGaveta();
    // luz do leitor
    leiFlash = Math.max(0, leiFlash - dt * 5); LEIp.m.material.color.setRGB(1, .25, .2).multiplyScalar(.12 + .06 * Math.sin(tempo * 40) + leiFlash * 1.4);
    // recibo saindo
    if (REC.on && !REC.solto && REC.L < REC.alvoL) REC.L = Math.min(REC.alvoL, REC.L + dt * .13); poeRecibo();
    // sacola: segue (no balcao, na mao, com o Ray) e leva os produtos de dentro
    sacoObj.g.visible = !!SACO3.onde; if (SACO3.onde) { sacoObj.M.copy(SACO3.M); aplica(sacoObj); SACO3.itens.forEach((p, i) => { const lx = (i % 2 ? .045 : -.045), M = SACO3.M.clone().multiply($m.makeTranslation(lx, (i % 3 - 1) * .01, .003)).multiply($m3.makeTranslation(-p.ti.c[0], -p.ti.c[1], -(p.ti.c[2] - p.ti.hz))); if (SACO3.onde === 'ray' || SACO3.onde === 'mao' || SACO3.onde === 'entregue') { E2.deM4(M, p.m); p.sonda = E2.sondaPerto(M.elements[12], M.elements[13], M.elements[14] + .1, p.sonda); p.base = null } }) }
    if (SACO3.onde === 'entregue' && !RAYon) SACO3.onde = null;
    // o que o Ray segura
    if (RAYon) seguraCoisas(); else { CART.on = false; poeCarteira() }
    if (V.on && !V.itens.length && V.registrado && V.trocoDado >= V.trocoC) V.entregue = true;
    if (V.on && ativo) dicas();
    // troco: quanto tem na mao
    const mostraTroco = V.on && V.registrado && V.guardado && V.trocoDado < V.trocoC && noBalcaoJog();
    if (mostraTroco) { const m = somaMao(), f = V.trocoC - V.trocoDado; uiTroco.innerHTML = 'TROCO ' + fmt$(f / 100) + ' &nbsp;·&nbsp; NA MÃO <span class="' + (m === f ? 'ok' : m > f ? 'mais' : '') + '">' + fmt$(m / 100) + '</span>'; uiTroco.classList.add('on') } else uiTroco.classList.remove('on');
    mira();
  }
  function depois() {
    // mao esquerda com o dinheiro
    if (maoT.itens.length) { poseMaoE(); alvoMao('l', MAOE.M, gMaoE, 1, polo(), .25, 0); poeDinheiroMaoE() } else if (MAOE.tinha) A_.l.w = 0; MAOE.tinha = maoT.itens.length > 0;
    for (const d of V.pago) poe$(d);
    E2.cop.dinamicos(E2.PROD);
  }

  // ======================================================================== por cima da etapa 2
  const W = {
    passo(dt, ativo) { passo(dt, ativo); e2.passo(dt, ativo) },
    depois() { e2.depois(); depois() },
    tecla(e) {
      if (e.code === 'KeyR' && !e.repeat && mira3.t && (mira3.t.k === 'nota' || mira3.t.k === 'moeda' || mira3.t.k === 'gavfrente' || mira3.t.k === 'ray') && maoT.itens.length && V.guardado && !A.seq && !S.trava) { devolveUltima(); return true }
      if (e.code === 'KeyG' && maoT.itens.length) { aviso('Guarde o dinheiro na gaveta ou entregue ao cliente', 1.8); return true }
      return e2.tecla(e);
    },
    usar() { if (mira3.t && !A.seq && !S.trava && usa()) return true; if (maoT.itens.length) { aviso('As mãos estão com o dinheiro', 1.4); return true } return e2.usar() },
    botao(b, down) { return e2.botao(b, down) }, mouse(x, y) { return e2.mouse(x, y) },
    txtModo() { const t = txtMira(); if (t && mira3.t) return t; return e2.txtModo ? e2.txtModo() : null },
    reinicia() { e2.reinicia && e2.reinicia() },
    resumo() {
      const r = e2.resumo ? e2.resumo() : ''; if (!V.n && !V.historico.length) return r;
      const it = [`<li>· ${V.n} ${V.n === 1 ? 'venda' : 'vendas'} no caixa</li>`]; if (V.erros.menos) it.push(`<li>· Troco a menos ${V.erros.menos}x (o cliente reclamou)</li>`); if (V.descontoC) it.push(`<li>· Troco a mais: ${fmt$(V.descontoC / 100)} descontados do salário</li>`);
      return r + `<div class="h">CAIXA</div><ul>${it.join('')}</ul>`;
    },
    dados() { const d = e2.dados ? e2.dados() : {}; return Object.assign(d || {}, { caixa: { vendas: V.n, historico: V.historico, menos: V.erros.menos, mais: V.erros.mais, descontoC: V.descontoC, gaveta: totalGaveta(), gavetaAberta: GAV.o > .05 } }) },
    get trava() { return e2.trava }, get carrega() { return e2.carrega }, get vel() { return e2.vel }, get semCorrer() { return e2.semCorrer }, molhado: () => e2.molhado(),
    get semMira() { return !!mira3.t || e2.semMira },
  };
  escreveVisor('HOLLOW CREEK', '24H'); desenhaConsole(0);
  const pontoM = M => V3(0, 0, 0).setFromMatrixPosition(M);
  const pontos = () => ({ nota: i => pontoM(GAV.M.clone().multiply($m.makeTranslation(NOTAS_C[i][0], NOTAS_C[i][1] - .03, NOTAS_C[i][2] + .01))), moeda: i => pontoM(GAV.M.clone().multiply($m.makeTranslation(MOEDAS_C[i][0], MOEDAS_C[i][1], MOEDAS_C[i][2] + .008))), frente: pontoM(GAV.M.clone().multiply($m.makeTranslation(.016, -.455, .065))), recibo: pontoM(REC.M.clone().multiply($m.makeTranslation(0, -.5, 0))), saco: pontoM(SACO3.M.clone().multiply($m.makeTranslation(0, 0, SAC.h * .6))), pilha: V3(PILHA.p[0], PILHA.p[1], CT + .03), caixa: regW(.08, -.15, .32), din: V3(SPOT_D[0], SPOT_D[1] + .02, CT + .005), ray: pontoM(RAYmao.M.clone().multiply($m.makeTranslation(.06, .03, 0))), console: V3(...CON.teclas[2]) });
  window.__E3 = { pontos, V, RAY, GAV, GAVETA, BOMBAS, SACO3, REC, maoT, mira3, LJ, SEG, RAYmao, totais, usa, txtMira, caminho, get roteiro() { return roteiroIt } };
  return W;
}
