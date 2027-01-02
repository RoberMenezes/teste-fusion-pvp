'use strict';
// ===== A boca acompanha a voz nas cenas =====
// Os rostos já vêm com lábios de verdade e um vão atrás deles. Aqui o queixo gira e os lábios se separam, conforme o volume da fala.
// Só trabalha nas cenas e só no rosto de quem fala; na luta não faz nada. Mexe em poucos pontos do rosto, sem desenho a mais.
const BOCA_L = { a: [1, 0], e: [.72, -.35], i: [.48, -.6], o: [.78, .7], u: [.42, 1], m: [.06, .1], b: [.06, .1], p: [.06, .1], f: [.2, 0], v: [.2, 0] }; // quanto cada som abre e quanto junta os lábios
// y: altura do fundo do vão atrás dos lábios; l: metade da largura; c e k: onde os lábios se encostam (altura contando do vão, profundidade contando da frente)
const BOCA_T = { homem: { y: 1.6237, l: .0258, c: -.002, k: .004 }, jovem: { y: 1.6347, l: .0265, c: .002, k: .0085 }, mulher: { y: 1.5825, l: .0265, c: .002, k: .0085 } };
// tipo de boca, altura do fim do queixo e quanto clarear a cor da pele para o dente sair branco. Quem usa máscara ou capacete fica de fora
const BOCAS = { void: ['homem', 1.565, [1.5, 2.8, 3.2]], arauto: ['homem', 1.5727, [1.9, 4.6, 6.9]], espectro: ['homem', 1.5708, [1.6, 3.5, 4.6]], neal: ['homem', 1.567, [1.4, 2.7, 3.2]], zuckie: ['homem', 1.565, [2.1, 3, 2.8]], imperador: ['homem', 1.5727, [1.8, 4.1, 5.7]], gelc: ['homem', 1.5708, [1.9, 3.3, 3.3]], cientista: ['homem', 1.5727, [1.6, 3.6, 4.6]], felix: ['homem', 1.5727, [1.6, 3.4, 4.4]], fraslayer: ['homem', 1.5698, [1.6, 3.7, 4.9]], lang: ['homem', 1.5727, [1.8, 4.6, 6.7]], max: ['homem', 1.5766, [1.6, 3.7, 5.1]], peter: ['homem', 1.5737, [1.6, 3.7, 5.1]], viraka: ['homem', 1.5708, [1.7, 3.7, 4.9]], fern: ['homem', 1.5766, [2.4, 6.5, 8.3]], megafire: ['jovem', 1.5871, [1.2, 2.3, 2.9]], elfo: ['jovem', 1.5871, [1.2, 2.3, 3]], mago: ['jovem', 1.5871, [1.2, 2.3, 3]], elastico: ['jovem', 1.5871, [1.2, 2.3, 3]], moto: ['jovem', 1.5871, [1.2, 2.3, 3]], light: ['jovem', 1.5871, [1.7, 4.1, 6.6]], fernfire: ['homem', 1.5766, [2.4, 6.5, 8.3]], reverso: ['jovem', 1.5871, [1.2, 2.3, 2.9]], garraveloz: ['jovem', 1.5871, [1.2, 2.3, 2.9]], lightblade: ['jovem', 1.5871, [1.2, 2.3, 2.9]], shurick: ['mulher', 1.538, [6.3, 25.1, 30]], glilda: ['mulher', 1.538, [1.6, 3.6, 4.7]], hyneon: ['mulher', 1.5354, [1.5, 3.1, 4]], lila: ['mulher', 1.5354, [1.4, 3, 3.4]], lix: ['mulher', 1.5354, [1.5, 3, 3.8]], mira: ['mulher', 1.5354, [1.6, 3.6, 4.7]] };
const Boca = {
  ab: 0, bi: 0, at: null,
  // só anota; o preparo é feito aos poucos com o menu aberto, ou na hora em que o personagem for falar
  fila: [], olhos: [],
  cria(M) { const k = Object.keys(M3D).find(k => M3D[k] === M || M.de && M3D[k] === M.de), b = k && BOCAS[k.split('-')[0]], q = M.geos.rosto || M.geos.corpo; if (M.geos.olhos && !M.geos.mascara) { this.olhos.push(M); if (!this.tm) this.tm = setTimeout(() => this.aos(), 1500); } if (!b || !q || q.userData.fazBoca || q.userData.boca) return; q.userData.fazBoca = () => { q.userData.fazBoca = null; try { q.dispose(); this.prepara(q, Object.assign({ q: b[1], d: b[2] }, BOCA_T[b[0]])); } catch (e) { console.warn('boca', k, e); } }; this.fila.push(q); if (!this.tm) this.tm = setTimeout(() => this.aos(), 1500); },
  aos() { this.tm = 0; if (J.modo === 'menu' && !J.tapado) { let q; while ((q = this.fila.shift()) && !q.userData.fazBoca); if (q) q.userData.fazBoca(); else { let M; while ((M = this.olhos.shift()) && M.olhar); if (M) Olhar.prepara(M); } } if (this.fila.length || this.olhos.length) this.tm = setTimeout(() => this.aos(), 250); },
  // q: a forma do rosto ou do corpo inteiro; o: as medidas
  prepara(q, o) {
    const ys = o.y, xc = o.l, P0 = q.attributes.position, n0 = P0.count, PX = new Float32Array(n0), PY = new Float32Array(n0), PZ = new Float32Array(n0), NA = new Uint8Array(n0), fr = new Float32Array(12).fill(-9), bi = x => Math.min(11, Math.abs(x) / xc * 10 | 0);
    for (let i = 0; i < n0; i++) { PX[i] = P0.getX(i); PY[i] = P0.getY(i); PZ[i] = P0.getZ(i); NA[i] = Math.abs(PX[i]) < xc * 1.6 && Math.abs(PY[i] - ys) < .026 && PZ[i] > .045 ? 1 : 0; }
    { const X = q.index.array, T = 8; for (let i = 0; i < X.length; i++) { const a = X[i], b = X[i % 3 === 2 ? i - 2 : i + 1], ya = PY[a] - ys, yb = PY[b] - ys; if (Math.abs(ya) > .03 || Math.abs(yb) > .03 || PZ[a] < .045) continue; for (let k = 0; k < T; k++) { const t = k / T; if (Math.abs(lerp(ya, yb, t)) < .009) { const n = bi(lerp(PX[a], PX[b], t)); fr[n] = Math.max(fr[n], lerp(PZ[a], PZ[b], t)); } } } } // mede também ao longo das linhas: na malha leve há poucos pontos
    const frente = x => { const u = clamp(Math.abs(x) / xc * 10 - .5, 0, 10.99), a = u | 0; return lerp(fr[a], fr[Math.min(11, a + 1)], u - a); };
    // dentes de cima: uma faixa curva, escondida dentro dos lábios fechados
    const nx = 14, V = [], I = [], lg = xc * .74; for (let i = 0; i <= nx; i++) { const x = lerp(-lg, lg, i / nx), z = frente(x) - o.k - .0045 - .004 * (x / lg) ** 2, yb = ys + o.c + .0009 + .0012 * (x / lg) ** 2; for (const y of [yb + .008, yb]) V.push(x, y, z); if (i < nx) { const a = n0 + i * 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }
    const feitos = {}, nd = V.length / 3, mais = (nome, f) => { feitos[nome] = 1; const a = q.attributes[nome], z = a.itemSize, v = new a.array.constructor(a.array.length + nd * z); v.set(a.array); for (let i = 0; i < nd; i++) for (let j = 0; j < z; j++) v[(n0 + i) * z + j] = f(i, j); q.setAttribute(nome, new THREE.BufferAttribute(v, z, a.normalized)); };
    let pc = 0, d0 = 9; for (let i = 0; i < n0; i++) { const d = Math.hypot(PX[i], PY[i] - ys - .002, PZ[i] - fr[0]); if (d < d0) { d0 = d; pc = i; } } // ponto do lábio de onde vêm a cor de base e o osso
    const S = q.attributes.skinIndex, W = q.attributes.skinWeight, U = q.attributes.uv; mais('position', (i, j) => V[i * 3 + j]); mais('normal', (i, j) => j === 2 ? 1 : 0); mais('uv', (i, j) => U.array[pc * 2 + j]); mais('skinIndex', (i, j) => S.array[pc * 4 + j]); mais('skinWeight', (i, j) => W.array[pc * 4 + j]); mais('mat', (i, j) => [.25, 0, 0][j]); const de = o.d; mais('color', (i, j) => de[j]); for (const k in q.attributes) if (!feitos[k]) mais(k, (i, j) => q.attributes[k].array[pc * q.attributes[k].itemSize + j]);
    const X = new (n0 + nd > 65535 ? Uint32Array : Uint16Array)(q.index.count + I.length); X.set(q.index.array); X.set(I, q.index.count); q.setIndex(new THREE.BufferAttribute(X, 1));
    // qual ponto é do lábio de cima (1) e qual é do de baixo (2): vale o lábio mais perto, medindo sobre a pele
    const id = {}, qm = new Int32Array(n0), viz = [], lado = []; let m = 0;
    const na = i => NA[i], X0 = q.index.array;
    for (let i = 0; i < n0; i++) { if (!na(i)) { qm[i] = -1; continue; } const k = Math.round(PX[i] * 2e4) + ',' + Math.round(PY[i] * 2e4) + ',' + Math.round(PZ[i] * 2e4); qm[i] = id[k] === undefined ? (viz[m] = [], lado[m] = 0, id[k] = m++) : id[k]; }
    for (let i = 0; i < X0.length - I.length; i += 3) for (const [a, b] of [[0, 1], [1, 2], [2, 0]]) { const u = X0[i + a], v = X0[i + b]; if (!na(u) || !na(v)) continue; const d = Math.hypot(PX[u] - PX[v], PY[u] - PY[v], PZ[u] - PZ[v]); viz[qm[u]].push(qm[v], d); viz[qm[v]].push(qm[u], d); }
    const dist = new Float32Array(m).fill(9), F = []; for (let i = 0; i < n0; i++) { const e = PY[i] - ys; if (na(i) && Math.abs(e) > .0085 && Math.abs(PX[i]) < xc && frente(PX[i]) - PZ[i] < .009) { dist[qm[i]] = 0; lado[qm[i]] = e > 0 ? 1 : 2; F.push(qm[i]); } }
    for (let h = 0; h < F.length; h++) { const u = F[h], V2 = viz[u]; for (let k = 0; k < V2.length; k += 2) { const e = dist[u] + V2[k + 1]; if (e < dist[V2[k]] - 1e-7) { dist[V2[k]] = e; lado[V2[k]] = lado[u]; F.push(V2[k]); } } }
    // quanto cada ponto segue o queixo
    const P = q.attributes.position, N = q.attributes.normal, K = q.attributes.color, L = [], sm = (a, b, x) => suave(clamp((x - a) / (b - a)));
    for (let i = 0; i < n0; i++) {
      const y = P.getY(i); if (y < o.q - .03 || y > ys + .05 || Math.abs(P.getX(i)) > .1) continue; const x = P.getX(i), z = P.getZ(i), ax = Math.abs(x) / xc, d = frente(x) - z, jan = .0085 - .0036 * ax, perto = Math.abs(y - ys) < .0115 && ax < 1 && d < .035;
      if (perto) { const e = (Math.abs(y - ys) < jan ? 1 : 1 - sm(.1, .5, N.getZ(i))) * sm(o.k - .0005, o.k + .006, d) * (1 - sm(.6, .9, ax) * (1 - sm(o.k + .006, o.k + .012, d)) * sm(.1, .5, N.getZ(i))); if (e) K.setXYZ(i, lerp(1, .20, e), lerp(1, .035, e), lerp(1, .035, e)); }
      const linha = ys + (.088 - z) * .30, s = linha - y; // da boca até a junta do queixo, perto da orelha
      let w = sm(-.016, .030, s) * sm(-.005, .030, z) * sm(o.q - .020, o.q + .007, y), lab = 0; const c = ax < 1 ? Math.sqrt(1 - ax * ax) : 0;
      if (c) { const ld = qm[i] < 0 ? 0 : lado[qm[i]], baixo = ld ? ld - 1 : y < ys ? 1 : 0, r = Math.abs(y - ys); w = lerp(w, baixo, c * (baixo === 1 ? 1 : 1 - sm(.012, .03, r))); if (baixo === 0) w -= .10 * c * (1 - sm(.006, .018, r)); }
      lab = (1 - sm(.010, .024, Math.abs(y - ys))) * (1 - sm(1.1, 1.7, ax)) * sm(.05, .07, z); if (Math.abs(w) > .002 || lab > .002) L.push(i, w, lab);
    }
    for (let i = 1; i < nd; i += 2) L.push(n0 + i, .20, 0); // os dentes descem um pouco quando a boca abre
    q.userData.boca = { L: new Float32Array(L), base: P.array.slice(), a: 0, b: 0, hy: ys + .0285 }; let lo = 1e9, hi = 0; for (let k = 0; k < L.length; k += 3) { lo = Math.min(lo, L[k]); hi = Math.max(hi, L[k]); } P.setUsage(THREE.DynamicDrawUsage); P.updateRange = { offset: lo * 3, count: (hi - lo + 1) * 3 };
  },
  poe(q, a, b) { // a: abertura de 0 a 1; b: lábios juntos (+) ou esticados (-)
    const o = q.userData.boca; if (!o || Math.abs(o.a - a) < .002 && Math.abs(o.b - b) < .004) return; o.a = a; o.b = b; const P = q.attributes.position, A = P.array, B = o.base, L = o.L, hy = o.hy, hz = .012;
    for (let k = 0; k < L.length; k += 3) { const i = L[k] * 3, g = a * .135 * L[k + 1], c = Math.cos(g), s = Math.sin(g), y = B[i + 1] - hy, z = B[i + 2] - hz, m = b * L[k + 2]; A[i] = B[i] * (1 - m * (b > 0 ? .20 : .10)); A[i + 1] = hy + y * c - z * s; A[i + 2] = hz + y * s + z * c + (b > 0 ? m * .0035 : 0); }
    P.needsUpdate = true;
  },
  acha(id) { const u = id && unid(id), M = u && u.rig && u.rig.m3d || M3D[id] || M3D[id + '-fogo'], G3 = M && M.geos; if (!G3) return null; for (const q of [G3.rosto, G3.corpo]) if (q) { if (q.userData.fazBoca) q.userData.fazBoca(); if (q.userData.boca) return q; } return null; },
  curva(o) { if (o.env) return o.env; const d = o.b.getChannelData(0), p = o.b.sampleRate / 60, n = Math.ceil(d.length / p), E = new Float32Array(n), T = new Float32Array(n); for (let i = 0; i < n; i++) { let s = 0, c = 0; for (let j = i * p | 0, f = Math.min(d.length, (i + 1.5) * p); j < f; j++, c++) s += d[j] * d[j]; E[i] = Math.sqrt(s / (c || 1)); } const m = [...E].sort((a, b) => b - a)[n * .12 | 0] || .1; let t = 0; for (let i = 0; i < n; i++) { E[i] = clamp(E[i] / m, 0, 1.25); T[i] = t += E[i] > .12 ? 1 : 0; } return o.env = { E, T, t }; },
  letras(f) { return f.sons || (f.sons = [...f.texto.toLowerCase().normalize('NFD').replace(/[^a-z]/g, '')]); },
  passo(dt) {
    const f = J.modo === 'cine' ? Falas.at : null, g = f ? f === this.f ? this.g : this.g = this.acha(f.id) : null;
    if (this.at && this.at !== g) { this.poe(this.at, 0, 0); this.ab = this.bi = 0; } this.at = g; if (!g) return; let v = 0, k = 0;
    if (f !== this.f) { this.f = f; this.t = 0; this.som = Voz.at !== this.ja ? Voz.at : null; this.ja = Voz.at; } const s = this.som; // só vale o som que começou com esta fala
    this.t += dt;
    if (s && s.o) { const c = this.curva(s.o), i = (Som.ctx.currentTime - s.t0 - (Som.ctx.outputLatency || 0) + .03) * 60 | 0; if (i >= 0 && i < c.E.length) { v = c.E[i]; k = c.T[i] / (c.t || 1); } }
    else { const d = Math.max(.6, f.texto.length * .058); k = this.t / d; if (k < 1) v = .55 + .45 * Math.sin(this.t * 31) * Math.sin(this.t * 11.3); else k = 1; } // sem gravação: segue o tempo da legenda
    const L = this.letras(f), x = k * (L.length - 1), l = L[Math.round(x)], r = BOCA_L[l] || [.38, 0], a = v < .10 ? 0 : Math.pow(v, .8) * r[0];
    this.ab = damp(this.ab, Math.min(a, 1), a > this.ab ? 30 : 19, dt); this.bi = damp(this.bi, v < .1 ? 0 : r[1], 13, dt); this.poe(g, this.ab, this.bi);
  }
};
