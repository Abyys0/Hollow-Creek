// teste da etapa 1: carrega o jogo uma vez e roda um roteiro (arquivo .js com o corpo de uma funcao async no navegador)
const { chromium } = require('playwright'); const fs = require('fs');
(async () => {
  const roteiro = fs.readFileSync(process.argv[2], 'utf8'); const [w, h] = (process.argv[3] || '960x540').split('x').map(Number); const out = process.argv[4] || '/home/claude/shots'; fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: w, height: h } }); const log = []; p.on('console', m => log.push(m.type() + ': ' + m.text().replace(/\s+/g, ' ').slice(0, 800))); p.on('pageerror', e => log.push('ERR ' + e.message + ' ' + (e.stack || '').slice(0, 600)));
  const t = Date.now(); await p.goto((process.env.URL||'file:///mnt/user-data/outputs/Posto 24h/Posto 24h.html')+'#teste');
  try { await p.waitForFunction(() => document.body.classList.contains('pronto') && window.__J, null, { timeout: 280000 }) } catch (e) { log.push('TIMEOUT ' + await p.textContent('#lt')) }
  console.log('carregou', (Date.now() - t) / 1000);
  await p.evaluate(() => {
    const J = __J; window.__shots = []; window.__info = [];
    window.sim = (n, o = {}) => { const dt = o.dt || 1 / 30; for (let i = 0; i < n; i++) { J.G.uT.value += dt; J.step(dt); J.doorStep(dt); J.camera(dt); J.ext.passo(dt, J.P, J.cam); J.e1.passo(dt, true); J.her.on = true; J.her.passo(dt, J.P, J.cam, J.G.uFlashD.value, o.f || 0, J.inside(J.P.x, J.P.y), false); J.e1.depois(); const d = J.her.E.dEye, k = 1 - Math.exp(-dt * 20); J.P.dx += (d.x - J.P.dx) * k; J.P.dy += (d.y - J.P.dy) * k; J.P.dz += (d.z - J.P.dz) * k } };
    window.foto = (nome, o = {}) => {
      const fov = J.cam.fov, pos = J.cam.position.clone(), q = J.cam.quaternion.clone();
      if (o.tp) { Object.defineProperty(J.her.cabeca, 'visible', { get: () => true, set() { }, configurable: true }); const P = J.P, a = P.yaw + (o.tp[1] || 0), d = o.tp[0]; J.cam.position.set(P.x - Math.sin(a) * d, P.z + (o.tp[2] || 1.25), -(P.y + Math.cos(a) * d)); J.cam.lookAt(P.x + (o.tp[4] || 0), P.z + (o.tp[3] || .95), -(P.y + (o.tp[5] || 0))); J.cam.fov = o.fov || 46; J.cam.updateProjectionMatrix(); J.cam.updateMatrixWorld() }
      else if (o.cam) { J.cam.position.set(o.cam[0], o.cam[2], -o.cam[1]); J.cam.lookAt(o.ol[0], o.ol[2], -o.ol[1]); J.cam.fov = o.fov || fov; J.cam.updateProjectionMatrix(); J.cam.updateMatrixWorld() }
      J.set({ flash: o.f || 0, exp: o.e || (J.inside(J.P.x, J.P.y) ? ((J.P.y > 20 || (J.P.x > 3.1 && J.P.y > 15.1)) ? 2.15 : 1.9) : 1.6) }); J.scene.updateMatrixWorld(true); for (let i = 0; i < (o.n || 4); i++) J.render();
      __shots.push([nome, document.querySelector('#c').toDataURL('image/jpeg', .9)]);
      if (o.tp || o.cam) { delete J.her.cabeca.visible; J.her.cabeca.visible = false; J.cam.fov = fov; J.cam.updateProjectionMatrix(); J.cam.position.copy(pos); J.cam.quaternion.copy(q); J.cam.updateMatrixWorld() }
      const ui = { acao: document.querySelector('#e1-acao').textContent, on: document.querySelector('#e1-acao').classList.contains('on'), aviso: document.querySelector('#e1-aviso').textContent };
      __info.push(nome + ' | ' + JSON.stringify(ui));
    };
    window.tecla = (code, key) => J.e1.tecla({ code, key, preventDefault() { } });
    window.mira = (x, y, z) => { const P = J.P; const ex = P.x, ey = P.y, ez = P.z + P.eh; const dx = x - ex, dy = y - ey, dz = z - ez; P.yaw = Math.atan2(-dx, dy); P.pit = Math.atan2(dz, Math.hypot(dx, dy)) };
  });
  const t2 = Date.now();
  try { await p.evaluate('(async()=>{' + roteiro + '})()') } catch (e) { log.push('ROTEIRO ' + e.message) }
  console.log('roteiro', (Date.now() - t2) / 1000);
  await p.waitForTimeout(3500); await p.evaluate(() => { const m = document.querySelector('#menu'); if (m) m.style.display = 'none' }); await p.screenshot({ path: out + '/_final.png' });
  const S = await p.evaluate(() => __shots); for (const [n, d] of S) fs.writeFileSync(`${out}/${n}.jpg`, Buffer.from(d.split(',')[1], 'base64'));
  console.log((await p.evaluate(() => __info)).join('\n'));
  console.log([...new Set(log)].filter(l => !l.includes('GPU stall')).slice(0, 30).join('\n')); await b.close()
})();
