'use strict';
// ===== Olhos vivos: as pálpebras piscam e o olhar se mexe =====
// O olho já é uma esfera atrás de pálpebras de verdade. Aqui a pálpebra desce girando em volta dele, os cílios vão junto e a esfera gira um pouco.
// Só trabalha fora da luta e só para quem está perto da câmera. Mexe em poucos pontos do rosto, sem desenho a mais.
// e: até onde vai a pálpebra; m e s: quanto ela desce do vão e a sobra para fechar bem
// contorno da abertura do olho, em milímetros a partir do centro dele, de 2 em 2 (de x = -14 até 18): b = borda de baixo, c = borda de cima
const OLHO_T = {
  homem: { b: [-3.5, -4.7, -5.2, -5.9, -6.4, -6.8, -7, -6.8, -6.6, -6.2, -5.4, -4.6, -3.8, -2.6, -.6, 1.8, 1], c: [-3.5, -1.4, -.2, .7, 1.6, 2.2, 2.8, 3.1, 3.2, 3.2, 3.2, 3.2, 3.2, 2.9, 2.4, 1.8, 1], R: 17.6, e: 14, m: .9, s: .035 },
  jovem: { b: [-6.8, -7.4, -7.6, -7.6, -7.6, -7.6, -7.8, -7.8, -7.8, -7.8, -7.4, -7.2, -6.8, -6.4, -5.4, -3.4, .6], c: [-2, -1.6, -1, -.4, .4, 1.2, 1.8, 2.2, 2.2, 2.4, 2.6, 2.6, 2.8, 2.8, 2.4, 1.8, .9], R: 18.6, e: 16, m: 1, s: .075 },
  mulher: { b: [-6, -6.6, -7, -7, -7.2, -7.2, -7.4, -7.4, -7.4, -7.4, -7, -6.8, -6.4, -5.8, -4.2, -.8, .4], c: [-2, -1.4, -1, -.4, .4, 1.2, 1.8, 2.2, 2.4, 2.4, 2.4, 2.4, 2.6, 2.6, 2, 1.2, .6], R: 17.8, e: 15.2, m: 1, s: .075 }
};
const Olhar = {
  ver: new Set(), vivos: new Set(),
  // pontos da pele ou dos cílios que acompanham a pálpebra. so: quando vem, vale só para esses pontos (cílios, que descem inteiros)
  lista(q, C, so) {
    const P = q.attributes.position, L = [], sm = (a, b, x) => suave(clamp((x - a) / (b - a))), T = C.T;
    for (let i = 0; i < P.count; i++) {
      const X = P.getX(i), s = X < 0 ? -1 : 1, x = (X * s - C.x) * 1e3, y = (P.getY(i) - C.y) * 1e3, z = (P.getZ(i) - C.z) * 1e3; if (x < -17 || x > 19 || y < -18 || y > 16 || z < 1 || z > 26 || so && !so.has(this.chave(P, i))) continue;
      const u = clamp((x + 14) / 2, 0, 15.999), k = u | 0, fora = 1 - sm(0, 3.5, Math.max(-T.e - x, x - T.e - 1.5)), yb = lerp(T.b[k], T.b[k + 1], u - k), yc = lerp(T.c[k], T.c[k + 1], u - k), r2 = T.R * T.R - x * x, ang = y => Math.atan2(y, Math.sqrt(Math.max(9, r2 - y * y))), ab = ang(yb), ac = ang(yc), vao = ac - ab, f = Math.atan2(y, z), cima = y > (yb + yc) / 2;
      const w = (so ? 1 : cima ? 1 - sm(.02, .46, f - ac) : 1 - sm(.02, .36, ab - f)) * fora * sm(1, 5, z), d = (cima ? -(vao * T.m + T.s) : vao * .1) * w; if (Math.abs(d) > .002) L.push(i, Math.hypot(y, z) * 1e-3, f, d);
    }
    return new Float32Array(L);
  },
  chave: (P, i) => Math.round(P.getX(i) * 1e4) + ',' + Math.round(P.getY(i) * 1e4) + ',' + Math.round(P.getZ(i) * 1e4),
  // os cílios moram na peça das sobrancelhas: separa pelos pedaços soltos, e fica com os que estão na altura do olho
  cilios(q, C) {
    const P = q.attributes.position, pai = {}, I = q.index.array, K = [], acha = k => { while (pai[k] !== k) k = pai[k] = pai[pai[k]]; return k; }; for (let i = 0; i < P.count; i++) { const k = K[i] = this.chave(P, i); pai[k] = k; }
    for (let i = 0; i < I.length; i += 3) { const a = acha(K[I[i]]); pai[acha(K[I[i + 1]])] = a; pai[acha(K[I[i + 2]])] = a; } const S = {}; for (const k in pai) { const s = S[acha(k)] || (S[acha(k)] = [0, 0]); s[0] += +k.split(',')[1] * 1e-4 - C.y; s[1]++; } return new Set(Object.keys(pai).filter(k => { const s = S[acha(k)]; return s[0] / s[1] < .0085; }));
  },
  prepara(M) {
    const q = M.geos.olhos; if (!q) return null; const P = q.attributes.position, a = [9, 9, 9], b = [-9, -9, -9]; for (let i = 0; i < P.count; i++) if (P.getX(i) > 0) [P.getX(i), P.getY(i), P.getZ(i)].forEach((v, j) => { a[j] = Math.min(a[j], v); b[j] = Math.max(b[j], v); });
    const r = (b[1] - a[1]) / 2, C = { x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, z: b[2] - r, r, T: OLHO_T[r < .0156 ? 'homem' : r < .017 ? 'mulher' : 'jovem'] }, N = q.attributes.normal;
    P.setUsage(THREE.DynamicDrawUsage); N.setUsage(THREE.DynamicDrawUsage); const O = { C, P0: Float32Array.from({ length: P.count * 3 }, (_, i) => P.array[i]), N0: N.array.slice(), t: rnd(.3, 2.5), b: 0, tb: -1, gx: 0, gy: 0, ax: 0, ay: 0, to: rnd(.2, 1.5), ux: 0, uy: 0 }, pele = M.geos.rosto || M.geos.corpo;
    if (pele.userData.fazBoca) pele.userData.fazBoca(); pele.attributes.position.setUsage(THREE.DynamicDrawUsage); O.LP = this.lista(pele, C); O.LC = M.acess && M.geos.sobrancelha ? this.lista(M.acess, C, this.cilios(M.geos.sobrancelha, C)) : null; return M.olhar = O;
  },
  // f: quanto a pálpebra fecha, de 0 a 1
  palpebra(q, O, f, L) { const D = q.userData; if (D.palp === f || f && Math.abs((D.palp || 0) - f) < .004) return; D.palp = f; const P = q.attributes.position, A = P.array, { y, z } = O.C; for (let j = 0; j < L.length; j += 4) { const i = L[j] * 3, a = L[j + 2] + L[j + 3] * f; A[i + 1] = y + Math.sin(a) * L[j + 1]; A[i + 2] = z + Math.cos(a) * L[j + 1]; } P.needsUpdate = true; },
  // gira as duas esferas: gx para os lados, gy para cima e para baixo
  gira(q, O, gx, gy) {
    if (O.ux === gx && O.uy === gy || (gx || gy) && Math.abs(O.ux - gx) + Math.abs(O.uy - gy) < .0015) return; O.ux = gx; O.uy = gy; const P = q.attributes.position, N = q.attributes.normal, C = O.C, s = Math.sin(gx), c = Math.cos(gx), S = Math.sin(-gy), K = Math.cos(gy);
    for (const [A, B, n] of [[P.array, O.P0, 0], [N.array, O.N0, 1]]) { const e = n ? N.itemSize : 3; for (let i = 0, j = 0; i < P.count; i++, j += e) { const cx = n ? 0 : O.P0[i * 3] < 0 ? -C.x : C.x, cy = n ? 0 : C.y, cz = n ? 0 : C.z, x = B[j] - cx, y = B[j + 1] - cy, z = B[j + 2] - cz, y2 = y * K - z * S, z2 = y * S + z * K; A[j] = cx + x * c + z2 * s; A[j + 1] = cy + y2; A[j + 2] = cz - x * s + z2 * c; } } P.needsUpdate = N.needsUpdate = true;
  },
  poe(r, f, gx, gy) { const M = r.m3d, O = M.olhar || this.prepara(M); if (!O) return; this.palpebra(M.geos.rosto || M.geos.corpo, O, f, O.LP); if (r.acess && O.LC) this.palpebra(r.acess.geometry, O, f, O.LC); this.gira(M.geos.olhos, O, gx, gy); }, // a peça de acessórios juntada começa igual à original: a mesma lista serve às duas
  // chamado quando o olho é desenhado: perto o bastante para alguém notar?
  viu(r, c) { if (J.modo === 'luta' || !r.olhos) return; const e = r.olhos.matrixWorld.elements, b = r.ossos[r.m3d.id.Head].matrixWorld.elements, d = Math.hypot(b[12] - c.position.x, b[13] - c.position.y, b[14] - c.position.z); if (d * Math.tan((c.fov || 45) * .00873) < 1.7 * r.esc) this.ver.add(r); },
  passo(dt) {
    if (!this.ver.size && !this.vivos.size) return; const ja = new Set();
    for (const r of this.ver) { const M = r.m3d; if (ja.has(M)) { const O = M.olhar; if (O) this.poe(r, O.f, O.gx, O.gy); continue; } ja.add(M); if (!M.olhar && !this.prepara(M)) continue; const O = M.olhar; this.vivos.add(r);
      // piscar: fecha rápido, abre um pouco mais devagar; às vezes pisca duas vezes
      O.t -= dt; if (O.t < 0 && O.tb < 0) { O.tb = 0; O.t = Math.random() < .16 ? .34 : rnd(1.9, 5.2); } let f = 0; if (O.tb >= 0) { O.tb += dt; const t = O.tb; f = t < .075 ? suave(t / .075) : t < .115 ? 1 : 1 - suave(clamp((t - .115) / .17)); if (t > .29) O.tb = -1; }
      // olhar: quase sempre ajustes pequenos; de vez em quando olha para o lado e volta
      O.to -= dt; if (O.to < 0) { if (Math.random() < .24 && !O.longe) { O.longe = 1; O.ax = rnd(.10, .17) * (Math.random() < .5 ? -1 : 1); O.ay = rnd(-.07, .04); O.to = rnd(.45, 1); if (Math.random() < .4 && O.tb < 0) O.t = 0; } else { O.longe = 0; O.ax = rnd(-.045, .045); O.ay = rnd(-.025, .025); O.to = rnd(.7, 2.3); } }
      O.gx = damp(O.gx, O.ax, 32, dt); O.gy = damp(O.gy, O.ay, 32, dt); O.f = Math.min(1, f + clamp(-O.gy * 1.6, -.05, .2) * (1 - f)); this.poe(r, O.f, O.gx, O.gy); }
    for (const r of this.vivos) if (!this.ver.has(r)) { this.vivos.delete(r); if (!ja.has(r.m3d)) { this.poe(r, 0, 0, 0); r.m3d.olhar.f = r.m3d.olhar.tb = 0; r.m3d.olhar.tb = -1; } } this.ver.clear();
  }
};
