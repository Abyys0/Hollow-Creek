// objetos novos: macanetas das portas, balde e esfregao, evaporador da camara fria (com ventiladores girando),
// cortina de tiras de PVC que se abre no corpo, nevoa fria no chao da camara, ar gelado saindo do evaporador e o bafo do personagem
import * as THREE from 'three';
import * as SH from './shaders.js';
const V3 = (x, y, z) => new THREE.Vector3(x, y, z), u = v => ({ value: v });
export async function criaExtras({ H, blob, gun, TX, G, zones, mk, NILC, doors }) {
  const X = H.extras; if (!X) return { passo() {}, tri: 0 };
  const B2T = new THREE.Matrix4().set(1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, 0, 0, 1);
  // aspereza, metal, verniz, sujeira
  const MT = { aco: [.30, 1, 0, 0], latao: [.30, 1, 0, 0], cromo: [.10, 1, 0, 0], escuro: [.6, 0, 0, 0], plast: [.45, 0, .15, 0], agua: [.10, 0, .6, 0], espuma: [.8, 0, 0, 0], bolha: [.06, 0, 1, 0],
    fio: [.95, 0, 0, .6], papelao: [.88, 0, 0, .35], fita: [.32, 0, .45, 0], madeira: [.62, 0, .08, .2], papel: [.86, 0, 0, .1], pintado: [.36, 0, .30, 0], esmalte: [.42, 0, .35, .15], aluminio: [.32, 1, 0, 0], cobre: [.30, 1, 0, .2], gelo: [.45, 0, .6, 0], pvc: [.5, 0, .2, .2], borr: [.8, 0, 0, .3] };
  const EP = u(NILC), E0 = u(V3(0, 0, 0)), Z0 = u(0), cache = {};
  function mat(m) {
    if (cache[m]) return cache[m]; const d = {};
    if (['aco', 'latao', 'cromo', 'aluminio', 'cobre'].includes(m)) d.CROMO = 1; else if (['fio', 'esmalte', 'pvc', 'borr', 'espuma', 'madeira'].includes(m)) d.DETALHE = 1;
    return cache[m] = mk(SH.CVS, SH.CFS, { uMt: u(new THREE.Vector4(...(MT[m] || [.5, 0, 0, 0]))), uEm: E0, uPk: Z0, eP: EP, uSeta: Z0, det: u(TX.det), detn: u(TX.detn) }, { defines: d });
  }
  async function geo(e) {
    const b = await gun(blob(e.b)); let p = 0; const take = (T, n) => { const a = new T(b.buffer, b.byteOffset + p, n); p += a.byteLength; p = (p + 3) & ~3; return a };
    const n = e.nv, q = take(Uint16Array, n * 3), P = new Float32Array(n * 3); for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) P[i * 3 + k] = e.lo[k] + q[i * 3 + k] / 65535 * e.sz[k];
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('aN', new THREE.BufferAttribute(take(Int8Array, n * 4), 4, true)); g.setAttribute('aC', new THREE.BufferAttribute(take(Uint8Array, n * 4), 4, true));
    g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2)); g.setIndex(new THREE.BufferAttribute(take(Uint32Array, e.ni), 1)); g.computeBoundingSphere(); return g;
  }
  let tri = 0; const fans = [];
  const porNome = Object.fromEntries(doors.map(d => [d.n, d]));
  for (const e of X.m) {
    const m = new THREE.Mesh(await geo(e), mat(e.m)); m.matrixAutoUpdate = false; tri += e.ni / 3;
    if (e.g.startsWith('dyn:')) { const d = porNome[e.g.slice(4)]; if (!d) continue; m.matrix.copy(B2T); d.g.add(m) }
    else if (e.g.startsWith('fan')) { const f = X.fans[+e.g.slice(3)]; m.frustumCulled = false; zones.int.add(m); fans.push({ m, c: f.c, a: Math.random() * 6 }) }
    else { m.matrix.copy(B2T); zones.int.add(m) }
  }
  // etapa 1: relogio de ponto e porta-cartoes ficam no mundo; prancheta, caixa e ponteiros sao objetos que se movem
  const OBJ = {};
  for (const e of [...(H.etapa1 ? H.etapa1.m : []), ...(H.etapa2 ? H.etapa2.m : []), ...(H.etapa3 ? H.etapa3.m : [])]) {
    const g = await geo(e); tri += e.ni / 3;
    if (e.g === 'int') { const m = new THREE.Mesh(g, mat(e.m)); m.matrixAutoUpdate = false; m.matrix.copy(B2T); zones.int.add(m) }
    else if (e.g.startsWith('obj:')) (OBJ[e.g.slice(4)] || (OBJ[e.g.slice(4)] = [])).push({ g, m: e.m });
  }
  const Rm = new THREE.Matrix4().set(1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, 0, 0, 1), mT = new THREE.Matrix4(), mR = new THREE.Matrix4();
  // ---------------- cortina de tiras de PVC
  const CO = X.cortina, NS = CO.n, NK = 14, LW = .162, h0 = CO.z1, h1 = CO.z0, seg = (h0 - h1) / (NK - 1);
  const tiras = [];
  for (let s = 0; s < NS; s++) { const yc = CO.y0 + s * ((CO.y1 - CO.y0 - LW) / (NS - 1)) + LW / 2; const p = [], o = []; for (let k = 0; k < NK; k++) { p.push(V3(CO.x + (s % 2 ? .004 : -.004), yc, h0 - k * seg)); o.push(p[k].clone()) } tiras.push({ yc, p, o, r: p.map(q => q.clone()) }) }
  const NV = NS * NK * 2, cP = new Float32Array(NV * 3), cN = new Int8Array(NV * 4), cC = new Uint8Array(NV * 4), cU = new Float32Array(NV * 2), cI = [];
  for (let s = 0; s < NS; s++) for (let k = 0; k < NK; k++) for (let e = 0; e < 2; e++) { const i = (s * NK + k) * 2 + e; cC.set([150, 178, 186, 0], i * 4); cN[i * 4 + 3] = 127; cU[i * 2] = e; cU[i * 2 + 1] = k / (NK - 1) }
  for (let s = 0; s < NS; s++) for (let k = 0; k < NK - 1; k++) { const a = (s * NK + k) * 2; cI.push(a, a + 1, a + 3, a, a + 3, a + 2) }
  const cg = new THREE.BufferGeometry(); cg.setAttribute('position', new THREE.BufferAttribute(cP, 3)); cg.setAttribute('aN', new THREE.BufferAttribute(cN, 4, true)); cg.setAttribute('aC', new THREE.BufferAttribute(cC, 4, true)); cg.setAttribute('uv', new THREE.BufferAttribute(cU, 2)); cg.setIndex(cI);
  const PVCFS = SH.COMMON + `in vec3 vW,vN,vO,vP,vC;in float vA;in vec2 vU;out vec4 o;uniform samplerCube eA,eB,eP;uniform float uPk,uSimple;uniform vec4 uClip;
void main(){if(dot(vec4(vW,1.),uClip)<0.)discard;vec3 V=normalize(uCam-vW),N=normalize(vN);if(dot(N,V)<0.)N=-N;float nv=max(dot(N,V),0.);vec3 b=bl(vW);bool ins=inBld(b);vec3 R=reflect(-V,N);vec3 r=ins?textureLod(eB,R,2.).rgb:textureLod(eA,R,2.).rgb;float F=.04+.96*pow(1.-nv,5.);
 float n=texture(uNoise,vO*vec3(1.1,1.1,.35)).r*.6+texture(uNoise,vO*vec3(9.,9.,2.)).r*.4;float suj=smoothstep(.35,1.,n)+smoothstep(.25,0.,vU.y)*.0+smoothstep(.82,1.,vU.y)*.35+smoothstep(.12,.0,min(vU.x,1.-vU.x))*.25;
 vec3 A=airLight(b,ins);vec3 tint=vec3(.55,.70,.75);vec3 c=r*F*.9+A*tint*(.34+suj*.30);float a=.40+suj*.22+F*.45;
 if(uFlash.x>0.){vec3 l=normalize(uFlashP-vW);vec3 fl=flashAt(vW);c+=fl*(pow(max(dot(reflect(-l,N),V),0.),300.)*1.6+tint*.10);}
 o=vec4(c*a,clamp(a,0.,1.));if(uSimple>.5)o.rgb*=.8;}`;
  const cm = mk(SH.CVS, PVCFS, { uMt: u(new THREE.Vector4(.3, 0, 0, 0)), uEm: E0, uPk: Z0, eP: EP, uSeta: Z0 }, { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor });
  const cort = new THREE.Mesh(cg, cm); cort.matrixAutoUpdate = false; cort.matrix.copy(B2T); cort.frustumCulled = false; cort.renderOrder = 6; cort.layers.set(1); zones.int.add(cort);
  const _a = V3(), _b = V3(), _n = V3(), _w = V3();
  function cortina(dt, P, ativo) {
    const n = 3, h = Math.min(dt, 1 / 30) / n, cx = P.x, cy = P.y, R = .30, zp = P.z;
    if (ativo) for (let it = 0; it < n; it++) for (const t of tiras) {
      for (let k = 1; k < NK; k++) { const p = t.p[k], o = t.o[k]; _a.copy(p).sub(o).multiplyScalar(.93); o.copy(p); p.add(_a); p.z -= 9.8 * h * h;
        // volta devagar para o lugar (peso do PVC)
        p.x += (t.r[k].x - p.x) * .010; p.y += (t.r[k].y - p.y) * .016 }
      for (let q = 0; q < 6; q++) {
        t.p[0].copy(t.r[0]);
        for (let k = 0; k < NK - 1; k++) { const a = t.p[k], b = t.p[k + 1]; _a.copy(b).sub(a); const l = _a.length() || 1e-6, d = (l - seg) / l; if (k > 0) { a.addScaledVector(_a, d * .5); b.addScaledVector(_a, -d * .5) } else b.addScaledVector(_a, -d) }
        // corpo do personagem: cilindro que afasta as tiras para os lados
        for (let k = 1; k < NK; k++) { const p = t.p[k]; if (p.z < zp - .05 || p.z > zp + 1.85) continue; const dx = p.x - cx, dy = p.y - cy, d = Math.hypot(dx, dy); if (d < R) { const s = d < 1e-4 ? 1 : R / d; p.x = cx + (d < 1e-4 ? R : dx * s); p.y = cy + (d < 1e-4 ? 0 : dy * s) } }
        for (let k = 1; k < NK; k++) { const p = t.p[k]; if (p.z < h1 - .02) p.z = h1 - .02 }
      }
    }
    // malha: largura da tira perpendicular ao proprio corpo da tira
    let i = 0;
    for (const t of tiras) for (let k = 0; k < NK; k++) {
      const p = t.p[k]; _a.copy(t.p[Math.min(NK - 1, k + 1)]).sub(t.p[Math.max(0, k - 1)]).normalize();
      _w.set(p.x - t.r[k].x, p.y - t.r[k].y, 0); const off = _w.length();
      // a tira gira um pouco quando e empurrada para o lado
      const ang = Math.max(-1.1, Math.min(1.1, (p.x - t.r[k].x) * 3.0 * Math.sign(p.y - t.r[k].y || 1))); _w.set(-Math.sin(ang) * .0, Math.cos(ang), Math.sin(ang) * .0);
      _w.set(Math.sin(ang), Math.cos(ang), 0); _w.addScaledVector(_a, -_w.dot(_a)).normalize(); _n.crossVectors(_a, _w).normalize();
      for (let e = -1; e <= 1; e += 2) { cP[i * 3] = p.x + _w.x * LW * .5 * e; cP[i * 3 + 1] = p.y + _w.y * LW * .5 * e; cP[i * 3 + 2] = p.z + _w.z * LW * .5 * e; cN[i * 4] = _n.x * 127; cN[i * 4 + 1] = _n.y * 127; cN[i * 4 + 2] = _n.z * 127; i++ }
    }
    cg.attributes.position.needsUpdate = true; cg.attributes.aN.needsUpdate = true; cg.computeBoundingSphere();
  }
  // ---------------- nevoa e ar frio (sprites que sempre olham para a camera, iluminados pelo volume de luz da sala)
  const NP = 90, iC = new Float32Array(NP * 3), iS = new Float32Array(NP * 4);
  const ig = new THREE.InstancedBufferGeometry(); ig.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); ig.setIndex([0, 1, 2, 0, 2, 3]);
  ig.setAttribute('iC', new THREE.InstancedBufferAttribute(iC, 3)); ig.setAttribute('iS', new THREE.InstancedBufferAttribute(iS, 4)); ig.instanceCount = NP;
  const NVS = '#define VERTICE\n' + SH.COMMON + `in vec3 iC;in vec4 iS;out vec3 vL;out vec2 vQ;out float vA,vR;
void main(){vec3 R=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),U=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);float c=cos(iS.z),s=sin(iS.z);vec2 q=vec2(c*position.x-s*position.y,s*position.x+c*position.y);vec3 w=iC+(R*q.x+U*q.y)*iS.x;vec3 b=bl(iC);bool ins=inBld(b);vL=min(airLight(b,ins),vec3(3.))+vec3(.004,.006,.008);vQ=position.xy;vR=iS.z;vec4 v=viewMatrix*vec4(w,1.);float dz=-v.z;vA=iS.y*smoothstep(.15,.9,dz);gl_Position=projectionMatrix*v;}`;
  const NFS = SH.COMMON + `in vec3 vL;in vec2 vQ;in float vA,vR;out vec4 o;void main(){float r=length(vQ);if(r>1.)discard;float n=texture(uNoise,vec3(vQ*.35+vR*.13,vR*.07+uT*.01)).r*.7+texture(uNoise,vec3(vQ*.9,vR+uT*.02)).r*.3;float a=pow(1.-r,1.6)*smoothstep(.25,.8,n)*vA;o=vec4(vL*vec3(.80,.90,1.)*a*.9,a);}`;
  const nm = mk(NVS, NFS, {}, { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor });
  const neb = new THREE.Mesh(ig, nm); neb.frustumCulled = false; neb.renderOrder = 7; neb.layers.set(1); zones.int.add(neb);
  // caixa da camara fria (mundo blender)
  const CX0 = -12.9, CX1 = 3.0, CY0 = 15.15, CY1 = 19.95, FZ = .15;
  const dentro = (x, y) => x > CX0 && x < CX1 && y > CY0 && y < CY1;
  const P_ = []; const R_ = Math.random;
  // 0..39: nevoa baixa que passeia; 40..69: ar frio caindo do evaporador; 70..89: bafo
  for (let i = 0; i < NP; i++) P_.push({ p: V3(), v: V3(), t: 0, vida: 1, sz: 1, al: 0, rot: R_() * 6, tipo: i < 40 ? 0 : i < 70 ? 1 : 2, ativo: false });
  function nasce(q) {
    if (q.tipo === 0) { q.p.set(CX0 + .6 + R_() * (CX1 - CX0 - 1.2), CY0 + .5 + R_() * (CY1 - CY0 - 1), FZ + .12 + R_() * .35); q.v.set((R_() - .5) * .05, (R_() - .5) * .04, 0); q.vida = 14 + R_() * 10; q.sz = .9 + R_() * 1.1; q.al = .07 + R_() * .05 }
    else if (q.tipo === 1) { q.p.set(-4.2 + (R_() - .5) * 1.9, 17.55, 2.45 + R_() * .25); q.v.set((R_() - .5) * .04, -.18 - R_() * .12, -.05); q.vida = 5 + R_() * 3; q.sz = .25 + R_() * .2; q.al = .10 + R_() * .06 }
    q.t = 0; q.ativo = true; q.rot = R_() * 6;
  }
  let bafo = 2.5;
  const fwd = V3();
  function nevoa(dt, P, cam, perto, ins) {
    let j = 0;
    for (const q of P_) {
      if (q.tipo < 2) { if (perto && (!q.ativo || q.t > q.vida)) nasce(q); }
      if (q.ativo) {
        q.t += dt; q.p.addScaledVector(q.v, dt);
        if (q.tipo === 1) { q.v.z -= .03 * dt; q.v.multiplyScalar(1 - .25 * dt); q.sz += dt * .18; if (q.p.z < FZ + .25) { q.p.z = FZ + .25; q.v.z = 0 } }
        if (q.tipo === 2) { q.v.multiplyScalar(1 - 1.6 * dt); q.v.z += .05 * dt; q.sz += dt * .16 }
        if (q.tipo === 0) { q.p.x += Math.sin(G.uT.value * .07 + q.rot) * .01 * dt; if (q.p.x < CX0 + .4 || q.p.x > CX1 - .4) q.v.x *= -1; if (q.p.y < CY0 + .4 || q.p.y > CY1 - .4) q.v.y *= -1 }
        const u_ = q.t / q.vida, f = Math.min(1, u_ * 4) * Math.min(1, (1 - u_) * 3);
        if (u_ >= 1) q.ativo = false;
        iC[j * 3] = q.p.x; iC[j * 3 + 1] = q.p.z; iC[j * 3 + 2] = -q.p.y; iS[j * 4] = q.sz; iS[j * 4 + 1] = q.ativo && (perto || q.tipo === 2) ? q.al * Math.max(0, f) : 0; iS[j * 4 + 2] = q.rot + q.t * (q.tipo === 2 ? .4 : .03);
      } else { iS[j * 4 + 1] = 0 }
      j++;
    }
    // bafo do personagem quando esta dentro da camara (sai da boca, a frente da camera)
    if (ins) { bafo -= dt; if (bafo < 0) { bafo = 2.8 + R_() * 1.6; cam.getWorldDirection(fwd); let k = 0; for (const q of P_) { if (q.tipo !== 2 || q.ativo || k > 3) continue; k++; q.p.set(cam.position.x + fwd.x * .16, -cam.position.z - fwd.z * .16, cam.position.y - .07 + fwd.y * .16); q.v.set(fwd.x * .55 + (R_() - .5) * .08, -fwd.z * .55 + (R_() - .5) * .08, fwd.y * .3 - .03); q.t = -k * .05; q.vida = 1.5 + R_() * .5; q.sz = .05 + R_() * .03; q.al = .22 + R_() * .08; q.ativo = true } } } else bafo = Math.min(bafo, 1.2);
    ig.attributes.iC.needsUpdate = true; ig.attributes.iS.needsUpdate = true;
  }
  function passo(dt, P, cam) {
    const perto = P.x > CX0 - 2 && P.x < CX1 + 4 && P.y > CY0 - 3 && P.y < CY1 + 2;
    neb.visible = perto; cort.visible = perto || Math.hypot(P.x - 3.1, P.y - 18) < 12;
    if (perto) for (const f of fans) { f.a += dt * 14; mR.makeRotationZ(f.a); mT.makeTranslation(f.c[0], f.c[1], f.c[2]); f.m.matrix.copy(B2T).multiply(mT).multiply(Rm).multiply(mR) }
    if (cort.visible) cortina(dt, P, Math.hypot(P.x - 3.06, P.y - 18.05) < 1.6);
    nevoa(dt, P, cam, perto, dentro(P.x, P.y));
  }
  cortina(1 / 60, { x: 99, y: 99, z: 0 }, true); for (const f of fans) { mT.makeTranslation(f.c[0], f.c[1], f.c[2]); f.m.matrix.copy(B2T).multiply(mT).multiply(Rm) }
  return { passo, tri, cort, neb, OBJ, mat, MT, B2T };
}
