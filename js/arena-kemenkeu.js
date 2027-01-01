// Suasana sirkuit Kompleks Kantor Pusat Kemenkeu: kompleks (js/kemenkeu.js) diperbesar 4 kali,
// langit dan kota Jakarta di kejauhan, serta koin, gepokan uang, dan celengan raksasa.
(function () {
  const X = Math.PI / 2;
  function aspal(c, w, h) {
    const r = ALAT.acak(8); c.fillStyle = '#434a54'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 9000; i++) { c.fillStyle = r() < .5 ? 'rgba(20,24,30,.28)' : 'rgba(190,196,205,.14)'; c.fillRect(r() * w, r() * h, 2, 2); }
    for (let i = 0; i < 40; i++) { c.strokeStyle = 'rgba(15,18,22,.22)'; c.lineWidth = 2 + r() * 4; const x = r() * w, y = r() * h; c.beginPath(); c.moveTo(x, y); c.lineTo(x + r() * 10 - 5, y + 80 + r() * 160); c.stroke(); }
    c.fillStyle = '#f3c02c'; c.fillRect(14, 0, 13, h); c.fillRect(w - 27, 0, 13, h); c.fillStyle = 'rgba(255,255,255,.8)'; for (let i = 0; i < 4; i++) c.fillRect(w / 2 - 5, i * 256 + 30, 10, 130);
  }
  function bangun({ T, Z, SK, scene, renderer, suasana, kanan, banyak, mKusam, mKilap, mutu }) {
    const { acak, kotak, gabung, kanvas } = ALAT, R = acak(21), S = SK.skala, sil = (a, b, h, n = 28) => new T.CylinderGeometry(a, b, h, n), bola = (r, a = 20, b = 14) => new T.SphereGeometry(r, a, b), p = new T.Vector3();

    // ---- Langit, kota di kejauhan, dan pantulan ----
    KOTA.langit({ scene, renderer, suasana });
    const datar = (w, d, warna, x, y, z, ry = 0) => { const m = new T.Mesh(new T.PlaneGeometry(w, d).rotateX(-X), new T.MeshStandardMaterial({ color: warna, roughness: .95 })); m.position.set(x, y, z); m.rotation.y = ry; m.receiveShadow = true; scene.add(m); return m; };
    datar(2300, 2300, '#8fa078', 0, -1.2, 0);
    datar(330 * S, 15 * S, '#565c64', 0, -.14, -70 * S); datar(15 * S, 330 * S, '#565c64', -81 * S, -.7, 0); datar(18 * S, 330 * S, '#565c64', 82 * S, -.7, 0, .256); datar(15 * S, 330 * S, '#565c64', 33 * S, -.6, 84 * S, -1.13);
    { // gedung kota di sekeliling
      const jendela = kanvas(128, 256, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); const r = acak(4); for (let y = 0; y < 16; y++) for (let x = 0; x < 8; x++) { const v = 90 + r() * 70 | 0; c.fillStyle = `rgb(${v},${v + 22},${v + 38})`; c.fillRect(x * 16 + 3, y * 16 + 3, 10, 10); } });
      const n = 110, m = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), new T.MeshStandardMaterial({ map: jendela, roughness: .7 }), n), o = new T.Object3D(), c = new T.Color(); let i = 0;
      while (i < n) { const a = R() * 6.283, j = 470 + R() * 480, t = 30 + R() * R() * 190; o.position.set(Math.cos(a) * j, t / 2 - 1, Math.sin(a) * j); if (Math.abs(o.position.x + 320) < 70 || Math.abs(o.position.z + 280) < 70) continue; o.rotation.y = R() * .5; o.scale.set(38 + R() * 46, t, 38 + R() * 46); o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.setColorAt(i++, c.set(['#e9e4d8', '#cfd8dd', '#d8c9b4', '#b8c7d2', '#efece4'][R() * 5 | 0])); } m.frustumCulled = false; scene.add(m);
      const monas = new T.Mesh(gabung([[sil(34, 20, 14, 4), '#efeae0', 0, 22, 0, 0, X / 2], [sil(5, 12, 190, 4), '#f6f2ea', 0, 110, 0, 0, X / 2], [sil(13, 9, 7, 4), '#efeae0', 0, 205, 0, 0, X / 2], [bola(8), '#f2b21c', 0, 219, 0, 0, 0, 0, [1, 1.5, 1]]]), mKilap); monas.position.set(-800, 0, -40); scene.add(monas);
    }

    // ---- Koridor lintasan dibersihkan dari pohon, tiang, dan tepi taman ----
    const M = 380, peta = new Uint8Array(4 * M * M), tandai = (s, d, n) => { Z.dunia(s, d, 0, p); const a = Math.round(p.x) + M, b = Math.round(p.z) + M; if (a >= 0 && b >= 0 && a < 2 * M && b < 2 * M) { const i = b * 2 * M + a; if (peta[i] < n) peta[i] = n; } };
    for (let s = 0; s < Z.L; s += .5) { const k = kanan(s); for (let d = -13; d <= k + 4; d += .6) tandai(s, d, d > -10.6 && d < k + 1.6 ? 2 : 1); }
    const di = (x, z) => peta[(Math.round(z * S) + M) * 2 * M + Math.round(x * S) + M] || 0, kucing = [], kotakBuang = [[-64.5, -53.4, 52, 62.6], [17, 23.7, -19, -11]];
    for (const k of SK.FITUR.kucing) { Z.dunia(k.s, k.sisi * 27, 0, p); const x = p.x / S, z = p.z / S; kotakBuang.push([x - 5.4, x + 5.4, z - 5.4, z + 5.4]); kucing.push([x, z]); }
    const dibuang = (x, z) => kotakBuang.some(k => x > k[0] && x < k[1] && z > k[2] && z < k[3]);
    const K = KEMENKEU(T, mutu === 0), g = K.bangun(a => !di(a[0], a[1]) && !kucing.some(k => Math.hypot(k[0] - a[0], k[1] - a[1]) < 10) && !dibuang(a[0], a[1])); g.updateMatrixWorld(true);
    const hapus = []; g.traverse(o => {
      if (!o.isMesh || o.isInstancedMesh) return; const a = o.geometry.attributes.position;
      if (o.geometry.index || a.count <= 6) { o.geometry.computeBoundingSphere(); if (o.geometry.boundingSphere.radius < 12) { p.copy(o.geometry.boundingSphere.center).applyMatrix4(o.matrixWorld); if (p.y > .055 && p.y < 3.3 && di(p.x, p.z) > 1 || dibuang(p.x, p.z)) hapus.push(o); } return; }
      const pakai = []; for (let i = 0; i < a.count; i += 3) { p.set((a.getX(i) + a.getX(i + 1) + a.getX(i + 2)) / 3, (a.getY(i) + a.getY(i + 1) + a.getY(i + 2)) / 3, (a.getZ(i) + a.getZ(i + 1) + a.getZ(i + 2)) / 3).applyMatrix4(o.matrixWorld); if (p.y > .055 && (p.y < 3.3 && di(p.x, p.z) > 1 || dibuang(p.x, p.z))) continue; pakai.push(i); }
      if (pakai.length * 3 === a.count) return; if (!pakai.length) { hapus.push(o); return; }
      for (const n in o.geometry.attributes) { const q = o.geometry.attributes[n], u = q.itemSize, b = new Float32Array(pakai.length * 3 * u); pakai.forEach((i, j) => b.set(q.array.subarray(i * u, (i + 3) * u), j * 3 * u)); o.geometry.setAttribute(n, new T.BufferAttribute(b, u)); } o.geometry.boundingSphere = null;
    }); hapus.forEach(o => o.parent.remove(o));
    g.scale.setScalar(S); g.position.y = -.3; scene.add(g);

    // ---- Benda raksasa bertema keuangan ----
    const koin = (y, r = 4, t = 1.1, w = '#e9b32b', x = 0, z = 0) => [[sil(r, r, t, 36), w, x, y + t / 2, z], [sil(r * .8, r * .8, t + .12, 32), '#ffd75e', x, y + t / 2, z]];
    const tumpuk = n => { const b = []; for (let i = 0; i < n; i++) b.push(...koin(i * 1.25, 4, 1.15, i % 2 ? '#d99e1f' : '#f0bd35', (R() - .5) * .7, (R() - .5) * .7)); return gabung(b); };
    const gepok = (() => { const b = []; for (let i = 0; i < 3; i++) { const y = i * 3.1, r = (R() - .5) * .3, w = ['#d9686a', '#5f8fce', '#6aa874'][i]; b.push([kotak(15, 2.8, 7.4, .25, 1), '#f3eee2', 0, y + 1.45, 0, 0, r], [kotak(15.1, .25, 7.5, .1, 1), w, 0, y + 2.85, 0, 0, r], [kotak(3, 3, 7.7, .15, 1), '#fff8d8', 0, y + 1.5, 0, 0, r], [sil(1.9, 1.9, .2, 24), '#fff3da', 5, y + 2.95, 0, 0, r]); } return gabung(b); })();
    const celengan = (() => { const w = '#ef8fa6', b = [[bola(5, 30, 20), w, 0, 6.2, 0, 0, 0, 0, [1, .9, 1.25]], [sil(1.9, 2.2, 1.8), '#e87892', 0, 6.2, 6.6, X], [kotak(.5, .3, 3, .1, 1), '#5b2633', 0, 10.68, 0], [new T.TorusGeometry(1, .3, 8, 18), w, 0, 7, -6.5]]; for (const s of [-1, 1]) { b.push([new T.ConeGeometry(1.5, 2.6, 4), '#e87892', s * 2.7, 10.6, 3.2, .3, 0, -s * .3], [bola(.62), '#1d1216', s * 2, 7.8, 5.4], [bola(.22), '#fff', s * 1.9, 8.1, 5.95], [bola(.4), '#8c3a50', s * .7, 6.2, 7.5]); for (const z of [-3, 3]) b.push([sil(1.2, 1.1, 3), '#e87892', s * 2.6, 1.5, z]); } return gabung(b); })();
    const kalkulator = (() => { const b = [[kotak(10, 2, 15, .7), '#2f3a48', 0, 1, 0], [kotak(8.4, .5, 3, .2), '#b9d6a4', 0, 2, -5]]; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) b.push([kotak(1.7, .8, 1.7, .25, 1), i === 3 ? '#ff8a2b' : '#f0f0ea', -3.2 + i * 2.15, 2.1, -1.6 + j * 2.3]); return gabung(b); })();
    const JENIS = [['koin9', 4.8, tumpuk(9)], ['gepok', 8.6, gepok], ['celengan', 7.4, celengan], ['koin4', 4.8, tumpuk(4)], ['kalk', 9, kalkulator], ['koin14', 4.8, tumpuk(14)]], L = JENIS.map(() => []), ada = [];
    const H = K.halang().map(h => [h.x0 * S, h.x1 * S, h.z0 * S, h.z1 * S]), B = K.bulat();
    const coba = (x, z, j, k) => {
      const r = JENIS[j][1] * k; if (Z.jarak(x, z) < 11.5 + r || dibuang(x / S, z / S)) return; for (const h of H) if (Math.hypot(Math.max(h[0] - x, 0, x - h[1]), Math.max(h[2] - z, 0, z - h[3])) < r + 1) return;
      for (const b of B) if (!di(b.x, b.z) && Math.hypot(b.x * S - x, b.z * S - z) < r + b.r * S + 1) return; for (const a of ada) if (Math.hypot(a[0] - x, a[1] - z) < a[2] + r + 7) return;
      for (let i = 0; i < 12; i++) if (di((x + Math.cos(i * .524) * r) / S, (z + Math.sin(i * .524) * r) / S)) return; ada.push([x, z, r]); L[j].push({ x, y: -.25, z, k, ry: R() * 6.283 }); return true; };
    let u = 0; for (let s = 14; s < Z.L; s += 9) for (const q of [-1, 1]) { const j = u % JENIS.length, k = .8 + R() * .35; Z.dunia(s, q > 0 ? kanan(s) + 4 + JENIS[j][1] * k : -13.4 - JENIS[j][1] * k, 0, p); if (coba(p.x, p.z, j, k)) u++; }
    JENIS.forEach((j, i) => L[i].length && banyak(j[2], mKilap, L[i]));
    // tiang untuk gerbang mulai (panjang > 10) dan koin yang menggelinding
    const guling = (w, n = 9, r = 1) => { if (n > 10) return gabung([[sil(r, r, n), w, 0, n / 2, 0], [bola(r * 1.5), '#ffd34d', 0, n + .8, 0]]); const b = []; for (let i = 0; i < 9; i++) b.push([sil(r, r, n / 9 - .12, 24), i % 2 ? '#d99e1f' : '#f5c23a', 0, (i + .5) * n / 9, 0], [sil(r * .9, r * .9, n / 9, 20), '#a87512', 0, (i + .5) * n / 9, 0], [kotak(r * 1.9, .1, .3, .04, 1), '#8a5a0c', 0, (i + 1) * n / 9 - .03, 0]); return gabung(b); };
    return { hantam: tumpuk(6), guling };
  }
  window.KEMENKEU_ARENA = { aspal, bangun };
})();
