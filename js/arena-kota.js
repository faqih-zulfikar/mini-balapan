// Suasana sirkuit Monas, GBK, dan Simpang Semanggi, serta alat bersama untuk semua sirkuit luar ruang (KOTA).
(function () {
  const X = Math.PI / 2, T = THREE, { acak, kotak, gabung, kanvas, tulisan } = ALAT;
  const sil = (a, b, h, n = 28, o = false) => new T.CylinderGeometry(a, b, h, n, 1, o), bola = (r, a = 20, b = 14) => new T.SphereGeometry(r, a, b);

  // ---- Langit, kabut, dan pantulan ----
  function langit({ scene, renderer, suasana }, { atas = '#3f8fd6', tengah = '#9fd0ef', bawah = '#e6f0ee', kabut = '#cfe0e8', awan = 'rgba(255,255,255,.5)', benih = 31, siluet = ['#b9cfdc', '#9fb9ca'] } = {}) {
    const t = kanvas(2048, 512, (c, w, h) => {
      const r = acak(benih), g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, atas); g.addColorStop(.55, tengah); g.addColorStop(.8, bawah); g.addColorStop(1, bawah); c.fillStyle = g; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 26; i++) { const x = r() * w, y = 90 + r() * 190, l = 40 + r() * 70; for (let j = 0; j < 14; j++) { const a = x + (r() - .5) * l * 2, b = y + (r() - .5) * 20, q = 14 + r() * 24; for (const o of [0, -w, w]) { const d = c.createRadialGradient(a + o, b, 0, a + o, b, q); d.addColorStop(0, awan); d.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = d; c.fillRect(a + o - q, b - q, q * 2, q * 2); } } }
      siluet.forEach((w1, i) => { c.fillStyle = w1; for (let j = 0; j < 90 + i * 20; j++) { const q = 14 + r() * r() * (105 - i * 35); c.fillRect(r() * w, 430 - q, 9 + r() * 22, q + 90); } }); });
    const kubah = new T.Mesh(new T.CylinderGeometry(1150, 1150, 900, 64, 1, true), new T.MeshBasicMaterial({ map: t, side: T.BackSide, fog: false })); kubah.position.y = 290; scene.add(kubah);
    const tutup = new T.Mesh(new T.CircleGeometry(1150, 48).rotateX(X), new T.MeshBasicMaterial({ color: atas, fog: false })); tutup.position.y = 739; scene.add(tutup);
    suasana.fog = new T.Fog(kabut, 260, 1300); suasana.background = new T.Color(tengah);
    const e = new T.Scene(); e.background = new T.Color('#7fa9c6'); const k = (c, i, x, y, z, w, h) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(i), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); e.add(m); };
    k('#bfe0ff', 1.5, 0, 11, 0, 24, 24); k('#fff2d6', 7, 6, 8, -6, 4, 4); k('#eef6ff', 1.6, -10, 4, 4, 9, 5); k('#8b8f86', 1, 0, -8, 0, 30, 30);
    const pm = new T.PMREMGenerator(renderer); suasana.environment = pm.fromScene(e, .04).texture; pm.dispose();
  }
  const datar = (scene, w, d, warna, x, y, z, ry = 0) => { const m = new T.Mesh(new T.PlaneGeometry(w, d).rotateX(-X), new T.MeshStandardMaterial({ color: warna, roughness: .95 })); m.position.set(x, y, z); m.rotation.y = ry; m.receiveShadow = true; scene.add(m); return m; };
  let tJendela;
  function gedung(scene, R, n, dekat, jauh, lewati, tinggi = 190) { // gedung kota di sekeliling
    tJendela = tJendela || kanvas(128, 256, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); const r = acak(4); for (let y = 0; y < 16; y++) for (let x = 0; x < 8; x++) { const v = 90 + r() * 70 | 0; c.fillStyle = `rgb(${v},${v + 22},${v + 38})`; c.fillRect(x * 16 + 3, y * 16 + 3, 10, 10); } });
    const m = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), new T.MeshStandardMaterial({ map: tJendela, roughness: .7 }), n), o = new T.Object3D(), c = new T.Color(); let i = 0, j = 0;
    while (i < n && j++ < n * 30) { const a = R() * 6.283, q = dekat + R() * (jauh - dekat), t = 30 + R() * R() * tinggi; o.position.set(Math.cos(a) * q, t / 2 - 1, Math.sin(a) * q); if (lewati(o.position.x, o.position.z)) continue; o.rotation.y = R() * .5; o.scale.set(38 + R() * 46, t, 38 + R() * 46); o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.setColorAt(i++, c.set(['#e9e4d8', '#cfd8dd', '#d8c9b4', '#b8c7d2', '#efece4'][R() * 5 | 0])); } m.count = i; m.frustumCulled = false; scene.add(m);
  }

  // ---- Peta koridor lintasan: 2 = aspal dan pembatas, 1 = sangat dekat, 0 = bebas ----
  function koridor({ Z, SK, kanan }) {
    const M = 400, peta = new Uint8Array(4 * M * M), p = new T.Vector3(), tandai = (s, d, n) => { Z.dunia(s, d, 0, p); const a = Math.round(p.x) + M, b = Math.round(p.z) + M; if (a >= 0 && b >= 0 && a < 2 * M && b < 2 * M) { const i = b * 2 * M + a; if (peta[i] < n) peta[i] = n; } };
    for (let s = 0; s < Z.L; s += .5) { const k = kanan(s); for (let d = -13; d <= k + 4; d += .6) tandai(s, d, d > -10.6 && d < k + 1.6 ? 2 : 1); }
    const di = (x, z) => { const a = Math.round(x) + M, b = Math.round(z) + M; return a < 0 || b < 0 || a >= 2 * M || b >= 2 * M ? 0 : peta[b * 2 * M + a]; };
    const lingkar = (x, z, r) => { for (let q = r; q > 0; q -= 3) for (let i = 0; i < 16; i++) if (di(x + Math.cos(i * .393) * q, z + Math.sin(i * .393) * q)) return true; return !!di(x, z); };
    const jaga = []; for (const k of SK.FITUR.kucing) { Z.dunia(k.s, k.sisi * 28, 0, p); jaga.push([p.x, p.z, 22]); } for (const [s, q] of SK.moral || []) { Z.dunia(s, q * 19, 0, p); jaga.push([p.x, p.z, 10]); }
    const dijaga = (x, z, r = 0) => jaga.some(j => Math.hypot(j[0] - x, j[1] - z) < j[2] + r);
    return { di, lingkar, dijaga, jaga };
  }
  // Membuang segitiga bangunan yang menjorok ke aspal (satuan dunia, mulai dari setinggi ambang sampai atap)
  function bersihkan(g, J, ambang = .2, atap = 12) {
    g.updateMatrixWorld(true); const p = new T.Vector3(); g.traverse(o => { if (!o.isMesh || o.isInstancedMesh || o.geometry.index) return; const a = o.geometry.attributes.position, pakai = [];
      for (let i = 0; i < a.count; i += 3) { p.set((a.getX(i) + a.getX(i + 1) + a.getX(i + 2)) / 3, (a.getY(i) + a.getY(i + 1) + a.getY(i + 2)) / 3, (a.getZ(i) + a.getZ(i + 1) + a.getZ(i + 2)) / 3).applyMatrix4(o.matrixWorld); if (p.y > ambang && p.y < atap && J.di(p.x, p.z) > 1) continue; pakai.push(i); }
      if (pakai.length * 3 === a.count) return; for (const n in o.geometry.attributes) { const q = o.geometry.attributes[n], u = q.itemSize, b = new Float32Array(pakai.length * 3 * u); pakai.forEach((i, j) => b.set(q.array.subarray(i * u, (i + 3) * u), j * 3 * u)); o.geometry.setAttribute(n, new T.BufferAttribute(b, u)); } o.geometry.boundingSphere = null; });
  }
  function pohon(scene, K, J, R, n, skala, calon) { // calon: () => [x, z]; memakai pohon dari Kompleks Kemenkeu
    const P = []; for (let i = 0; i < n * 8 && P.length < n; i++) { const [x, z] = calon(i), k = .8 + R() * .5; if (J.lingkar(x, z, 5) || J.dijaga(x, z, 7) || P.some(q => Math.hypot(q[0] * skala - x, q[1] * skala - z) < 11)) continue; P.push([x / skala, z / skala, k]); } const g = K.tanam(P, []); g.scale.setScalar(skala); scene.add(g); return P.map(q => [q[0] * skala, q[1] * skala, 3]);
  }
  // Benda raksasa di tepi lintasan. JENIS: [jari-jari, geometri]
  function sebar({ Z, kanan, banyak, mKilap }, J, R, JENIS, halang, y = -.2, jeda = 9) {
    const L = JENIS.map(() => []), ada = [], p = new T.Vector3(); let u = 0;
    for (let s = 14; s < Z.L; s += jeda) for (const q of [-1, 1]) { const j = u % JENIS.length, k = .85 + R() * .35, r = JENIS[j][0] * k; if (Z.di(s).y > .4) continue; Z.dunia(s, q > 0 ? kanan(s) + 4 + r : -13.4 - r, 0, p);
      if (J.lingkar(p.x, p.z, r) || J.dijaga(p.x, p.z, r) || ada.some(a => Math.hypot(a[0] - p.x, a[1] - p.z) < a[2] + r + 12) || halang.some(a => Math.hypot(a[0] - p.x, a[1] - p.z) < a[2] + r)) continue; ada.push([p.x, p.z, r]); L[j].push({ x: p.x, y, z: p.z, k, ry: R() * 6.283 }); u++; }
    JENIS.forEach((j, i) => L[i].length && banyak(j[1], mKilap, L[i]));
  }
  const tiang = (w, n, r) => gabung([[sil(r, r, n), w, 0, n / 2, 0], [bola(r * 1.5), '#ffd34d', 0, n + .8, 0]]); // tiang gerbang mulai
  const baris = (isi, n = 9) => { const b = []; for (let i = 0; i < n; i++) b.push(...isi(i, (i + .5) * 9 / n, 9 / n)); return gabung(b); };

  // ---- Benda khas ----
  const ondel = (baju, muka) => { const b = [[sil(3, 4.4, 9), baju, 0, 4.5, 0], [sil(3.1, 3.1, 1.2), '#f2c94c', 0, 8.6, 0], [sil(3.9, 4.1, .8), '#f2c94c', 0, 2.5, 0], [bola(2.5), muka, 0, 11, 0, 0, 0, 0, [1, 1.1, .95]], [sil(2.7, 2.7, .7), '#f2c94c', 0, 12.6, 0]];
    for (const s of [-1, 1]) b.push([bola(.55), '#fff', s * .9, 11.4, 2.05], [bola(.28), '#111', s * .9, 11.4, 2.5], [kotak(1.1, .25, .2, .08), '#111', s * .9, 12.1, 2.2, 0, 0, s * -.15], [sil(.55, .7, 5), baju, s * 3.3, 6.4, 0, 0, 0, s * .35], [bola(.75), muka, s * 4.2, 4, 0]); b.push([new T.TorusGeometry(.8, .22, 8, 16, 2.8), '#c4161c', 0, 10.3, 2.2, .2, 0, 3.3], [kotak(2, .5, .2, .1), '#111', 0, 10.45, 2.35]);
    for (let i = 0; i < 16; i++) { const a = i * .393, w = ['#e8452e', '#ffc928', '#2fa35c', '#ff7fb0', '#2e7bd6'][i % 5]; b.push([sil(.09, .09, 4.2, 5), '#2fa35c', Math.cos(a) * 2.2, 14.6, Math.sin(a) * 2.2, Math.sin(a) * .4, 0, -Math.cos(a) * .4], [bola(.5, 8, 6), w, Math.cos(a) * 3.1, 16.6, Math.sin(a) * 3.1]); } return gabung(b); };
  const rusa = () => { const c = '#b57a45', b = [[bola(3, 24, 16), c, 0, 6.6, 0, 0, 0, 0, [.8, .8, 1.5]], [sil(.9, 1.3, 4.4), c, 0, 9.6, 3.9, .5], [bola(1.5), c, 0, 11.8, 5.2, .3, 0, 0, [.8, .85, 1.3]], [bola(.4), '#1d1410', 0, 11.5, 7], [bola(.9), '#fff', 0, 7.6, -4.4]]; for (const s of [-1, 1]) { for (const z of [-2.8, 2.6]) b.push([sil(.42, .32, 5, 10), '#9a6538', s * 1.3, 2.5, z]); b.push([bola(.28), '#111', s * .95, 12.2, 5.9], [new T.ConeGeometry(.5, 1.5, 8), c, s * 1.5, 12.9, 4.6, 0, 0, -s * 1], [sil(.16, .24, 3.4, 7), '#e8d6b0', s * 1.2, 14.4, 4.3, -.2, 0, -s * .35], [sil(.12, .18, 1.9, 7), '#e8d6b0', s * 1.9, 15, 4.9, .7, 0, -s * .5], [sil(.12, .18, 1.9, 7), '#e8d6b0', s * 2.2, 16.1, 4.1, -.4, 0, -s * .9]); } for (let i = 0; i < 12; i++) b.push([bola(.32, 8, 6), '#f4e2c0', (i % 2 ? 1 : -1) * 2.05, 7.6 + Math.sin(i * 2) * .5, -3 + i * .5]); return gabung(b); };
  const bolaSepak = (r, y) => { const b = [[bola(r, 30, 22), '#f7f7f5', 0, y, 0]], i = new T.IcosahedronGeometry(1, 0).attributes.position, ada = []; for (let k = 0; k < i.count; k++) { const v = [i.getX(k), i.getY(k), i.getZ(k)]; if (ada.some(a => Math.hypot(a[0] - v[0], a[1] - v[1], a[2] - v[2]) < .1)) continue; ada.push(v); b.push([new T.SphereGeometry(r * 1.012, 10, 4, 0, 6.283, 0, .36), '#17191d', 0, y, 0, Math.atan2(v[2], v[1]), 0, -Math.asin(v[0])]); } return b; };
  const kerucut = () => gabung([[kotak(6, .6, 6, .2), '#e8581e', 0, .3, 0], [new T.ConeGeometry(2.3, 8, 24), '#f26a22', 0, 4.4, 0], [sil(1.02, 1.62, 1.9), '#fff', 0, 4.5, 0]]);
  const paket = () => gabung([[kotak(7, 5.6, 7, .25, 1), '#c08a52', 0, 2.8, 0], [kotak(7.05, 5.7, 1.2, .1, 1), '#e3c187', 0, 2.8, 0], [kotak(3, 1.6, .1, .03, 1), '#fff', -1.4, 2.2, 3.5], [kotak(4.6, 3.6, 4.6, .2, 1), '#d09a5f', .6, 7.5, .4, 0, .4], [kotak(4.65, 3.7, .9, .1, 1), '#e8452e', .6, 7.5, .4, 0, .4]]);
  const ban = (n = 4) => { const b = []; for (let i = 0; i < n; i++) b.push([new T.TorusGeometry(2.7, 1.05, 12, 28), i % 2 ? '#2b2e35' : '#1f2228', (i % 3 - 1) * .2, 1 + i * 2, 0, X]); return gabung(b); };
  const helm = (w) => gabung([[new T.SphereGeometry(4.4, 30, 18, 0, 6.283, 0, 1.95), w, 0, 2.8, 0], [new T.TorusGeometry(4.1, .35, 8, 30), '#222', 0, 1.3, 0, X], [new T.SphereGeometry(4.52, 24, 10, .5, 2.15, 1.05, .62), '#1c2a38', 0, 2.8, 0], [kotak(.9, .3, 7, .1), '#fff', 0, 7.1, -.3]]);
  const piala = () => gabung([[putarPiala(), '#f0bd35', 0, 2.4, 0], [kotak(5, 2.6, 5, .3), '#3a2a20', 0, 1.3, 0], [kotak(3, 1, .1, .04), '#f2d27a', 0, 1.4, 2.55], [new T.TorusGeometry(1.7, .35, 10, 20), '#e0a828', -3.7, 8.4, 0, 0, 0, 0, [1, 1.3, 1]], [new T.TorusGeometry(1.7, .35, 10, 20), '#e0a828', 3.7, 8.4, 0, 0, 0, 0, [1, 1.3, 1]]]);
  const putarPiala = () => ALAT.putar([[0, 0], [1.9, 0], [1.6, .6], [.6, 1.2], [.6, 3], [2.4, 4.2], [3.5, 6], [3.8, 9], [3.4, 9], [3, 6.4], [0, 5]], 30);
  const peluit = () => gabung([[sil(3, 3, 3, 30), '#e8452e', 0, 3, 0, 0, 0, X], [kotak(3, 1.8, 6, .3), '#e8452e', 0, 5, 3.6], [kotak(1.4, .3, 1.6, .05), '#222', 0, 5.9, 1.6], [new T.TorusGeometry(.9, .22, 8, 18), '#ccc', 0, 3, -3.7, 0, X]]);

  // ================= MONAS =================
  function monas(A) {
    const { Z, scene, mutu, banyak, mKusam, mKilap } = A, R = acak(41), J = koridor(A), K = KEMENKEU(T, mutu === 0), b = K.bahanNyata(), std = o => new T.MeshStandardMaterial(o);
    const marmer = kanvas(256, 256, (c, w, h) => { const r = acak(3); c.fillStyle = '#e9e5da'; c.fillRect(0, 0, w, h); for (let i = 0; i < 2400; i++) { c.fillStyle = r() < .5 ? 'rgba(120,110,95,.1)' : 'rgba(255,255,255,.2)'; c.fillRect(r() * w, r() * h, 3, 3); } c.strokeStyle = 'rgba(110,100,85,.4)'; for (let i = 0; i <= 256; i += 64) { c.strokeRect(0, i, w, 64); c.strokeRect(i, 0, 64, h); } }, { ulang: true });
    Object.assign(b, { marmer: std({ map: marmer, roughness: .45 }), terasmonas: std({ map: marmer, color: '#d9cba8', roughness: .7 }), putihpolos: std({ color: '#f1eee6', roughness: .6 }), hitampolos: std({ color: '#23262b', roughness: .5 }), f_ubin: std({ color: '#c9bda6', roughness: .85 }), emas: std({ color: '#ffbf2e', metalness: .85, roughness: .22, emissive: '#a86400', emissiveIntensity: .35 }) }); Object.assign(K.SKALA, { marmer: 8, terasmonas: 8 });
    langit(A, { atas: '#2f86d8', tengah: '#a5d8f2', bawah: '#f3efe0', benih: 77 }); datar(scene, 2300, 2300, '#7fa35c', 0, -.7, 0);
    for (const [w, d, x, z] of [[230, 230, 0, 0]]) datar(scene, w, d, '#cdbfa4', x, -.45, z); for (const [w, d, x, z] of [[40, 900, 0, 0], [900, 40, 0, 0]]) datar(scene, w, d, '#c7b28d', x, -.55, z);
    for (const [w, d, x, z] of [[1500, 46, 0, -300], [1500, 46, 0, 300], [46, 1500, -310, 0], [46, 1500, 250, 0]]) datar(scene, w, d, '#565c64', x, -.4, z);
    const g = LANDMARK(T, K, mutu === 0).monas(); g.scale.setScalar(1.35); g.position.y = -.5; scene.add(g); bersihkan(g, J);
    gedung(scene, R, 90, 430, 950, (x, z) => Math.abs(z + 300) < 60 || Math.abs(z - 300) < 60 || Math.abs(x + 310) < 60 || Math.abs(x - 250) < 60);
    // kubah putih besar di timur laut dan gereja berujung tiga, sebagai latar
    { const m = new T.Mesh(gabung([[kotak(110, 34, 80, 1), '#eef0ee', 0, 17, 0], [new T.SphereGeometry(34, 40, 20, 0, 6.283, 0, 1.57), '#f7f8f6', 0, 34, 0], [sil(.6, 1, 18, 8), '#dfe3e3', 0, 76, 0], [sil(3, 4, 96, 12), '#f2f3f1', 74, 48, 30], ...[-44, -22, 0, 22, 44].map(x => [kotak(4, 34, 84, .5), '#d5dad8', x, 17, 0])]), mKusam); m.position.set(330, 0, -400); m.castShadow = true; scene.add(m); }
    { const t = new T.Mesh(new T.CircleGeometry(20, 48).rotateX(-X), std({ color: '#4fa9d4', roughness: .05, envMapIntensity: 1.6 })); t.position.set(-60, -.3, -165); scene.add(t); const q = new T.Mesh(new T.TorusGeometry(20, 1, 8, 48).rotateX(X), std({ color: '#e5ddc8' })); q.position.set(-60, 0, -165); scene.add(q); }
    const halang = [[0, 0, 84], [-60, -165, 24]], P = pohon(scene, K, J, R, mutu ? 130 : 60, 3.6, () => { for (; ;) { const x = (R() - .5) * 620, z = (R() - .5) * 560; if (Math.hypot(x, z) > 104 && Math.hypot(x + 60, z + 165) > 30 && Math.abs(Math.abs(z) - 300) > 34 && Math.abs(x + 310) > 34 && Math.abs(x - 250) > 34) return [x, z]; } });
    sebar(A, J, R, [[5.5, ondel('#c4161c', '#d8402f')], [6.5, rusa()], [5.5, ondel('#1f8f6a', '#fff3e2')], [6, kerucut()]], [...halang, ...P], -.5, 12);
    return { hantam: gabung([[ALAT.putar([[0, 0], [3.2, 0], [4.2, 1.6], [4.35, 1.6], [3.4, -.1], [0, -.3]], 32), '#2b2c31', 0, .4, 0], [sil(3.9, 3.4, .5), '#e3a13a', 0, 1.6, 0], ...Array.from({ length: 26 }, (_, i) => [bola(.32, 7, 5), ['#f6e7c3', '#8a4a1c', '#f0c25a'][i % 3], Math.cos(i * 2.4) * Math.sqrt(i / 26) * 3.3, 1.95, Math.sin(i * 2.4) * Math.sqrt(i / 26) * 3.3]), [sil(.35, .45, 5, 10), '#8a5a32', 0, 1.6, 6.4, X]]),
      guling: (w, n = 9, r = 1) => n > 10 ? tiang(w, n, r) : gabung([[sil(r, r, 7.2, 20), '#4f8f3a', 0, 4.5, 0], [sil(r, .3, 1, 20), '#3f7a2e', 0, .5, 0], [sil(.3, r, 1, 20), '#3f7a2e', 0, 8.5, 0], ...[2, 3.6, 5.4, 7].map(y => [new T.TorusGeometry(r * 1.01, .07, 6, 22), '#e8d9a0', 0, y, 0, X]), [kotak(.5, 7, .1, .02, 1), '#6aa84f', 0, 4.5, r * .98]]) };
  }

  // ================= STADION GBK =================
  function gbk(A) {
    const { Z, SK, scene, mutu, banyak, mKusam } = A, S = SK.skala, R = acak(52), J = koridor(A), K = KEMENKEU(T, mutu === 0), b = K.bahanNyata(), std = o => new T.MeshStandardMaterial(Object.assign({ roughness: .75 }, o)), dua = { side: T.DoubleSide };
    const bintik = (c1, c2, n = 2000) => kanvas(256, 256, (c, w, h) => { const r = acak(6); c.fillStyle = c1; c.fillRect(0, 0, w, h); c.fillStyle = c2; for (let i = 0; i < n; i++) c.fillRect(r() * w, r() * h, 2, 2); }, { ulang: true });
    const rumput = kanvas(512, 512, (c, w, h) => { const r = acak(2); for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#3f9a3a' : '#57b34c'; c.fillRect(i * 64, 0, 64, h); } for (let i = 0; i < 9000; i++) { c.fillStyle = 'rgba(20,70,20,.14)'; c.fillRect(r() * w, r() * h, 1, 4); } }, { ulang: true });
    const kursi = kanvas(256, 64, (c, w, h) => { const r = acak(5); c.fillStyle = '#7d1411'; c.fillRect(0, 0, w, h); for (let i = 0; i < 16; i++) { c.fillStyle = '#c9231d'; c.fillRect(i * 16 + 2, 18, 12, 40); if (r() < .72) { c.fillStyle = ['#e2ad7f', '#c98f5e', '#8a5a38'][r() * 3 | 0]; c.beginPath(); c.arc(i * 16 + 8, 14, 6, 0, 7); c.fill(); c.fillStyle = ['#fff', '#e8452e', '#ffc928', '#2e7bd6', '#2fa35c', '#222'][r() * 6 | 0]; c.fillRect(i * 16 + 2, 20, 12, 22); } } }, { ulang: true });
    Object.assign(b, { lapangan: std({ map: rumput }), lintasan: std({ map: bintik('#b5452f', 'rgba(70,20,10,.25)') }), marka: std({ color: '#f4f4ee' }), kanopi: std({ color: '#dfeef5', transparent: true, opacity: .35, ...dua }), kursi: std({ map: kursi, ...dua }), f_beton: std({ map: bintik('#bdb8ad', 'rgba(60,55,45,.14)'), ...dua }), kuninggbk: std({ color: '#e0aa18' }), gbkkrem: std({ color: '#e6dcc2', ...dua }), logam: std({ color: '#aeb6bb', metalness: .6, roughness: .35, ...dua }), merahbendera: std({ color: '#d3221c' }), gbktiang: std({ color: '#f3eee0' }), f_gelap: std({ color: '#33363b' }), krawang: std({ color: '#d8cfb6', ...dua }), merahbata: std({ color: '#b04a2e', ...dua }), gbkatap: std({ color: '#c2c8ca', metalness: .25, roughness: .5, ...dua }), lampu: std({ color: '#fff', emissive: '#fff6d8', emissiveIntensity: 2.2 }), biruStasiun: std({ color: '#2b5fae' }), putihpolos: std({ color: '#f1efe8', ...dua }), hitampolos: std({ color: '#22252a' }) }); Object.assign(K.SKALA, { lapangan: 17, lintasan: 4, f_beton: 8 });
    langit(A, { atas: '#3b7fd0', tengah: '#aee0f5', bawah: '#fff1d8', benih: 12 }); datar(scene, 2300, 2300, '#7f9c64', 0, -1.1, 0); { const m = new T.Mesh(new T.CircleGeometry(375, 72).rotateX(-X), std({ color: '#b9b3a5', roughness: .95 })); m.position.y = -.75; m.receiveShadow = true; scene.add(m); }
    { const m = new T.Mesh(new T.CircleGeometry(1, 64).rotateX(-X), std({ color: '#6fae55' })); m.scale.set(245, 1, 219); m.position.y = -.6; scene.add(m); }
    const g = LANDMARK(T, K, mutu < 2).stadion(); g.scale.setScalar(S); g.position.y = -.35; scene.add(g); bersihkan(g, J, .1, 15);
    gedung(scene, R, 100, 520, 1000, () => false, 230);
    const P = pohon(scene, K, J, R, mutu ? 110 : 50, 3.6, () => { const a = R() * 6.283, q = 290 + R() * 190; return [Math.cos(a) * q * 1.05, Math.sin(a) * q]; }).filter(Boolean);
    const dalam = [[0, 0, 238]]; sebar(A, J, R, [[4.8, gabung(bolaSepak(4.4, 4.4))], [5, piala()], [5, peluit()], [5, kerucut()]], [...dalam, ...P], -.6, 11);
    // benda di tepi lapangan
    banyak(gabung(bolaSepak(4.4, 4.4)), mKusam, [[-40, 10, 1.5], [62, -34, 1], [-70, -44, .9]].map(([x, z, k]) => ({ x, y: -.2, z, k, ry: x })));
    for (const [t, x, w] of [['AYO PNS!', -60, '#c4161c'], ['INTEGRITAS FC', 0, '#173d73'], ['SEMANGAT PAGI', 60, '#0b6b48']]) { const m = new T.Mesh(new T.BoxGeometry(44, 5, .6), new T.MeshStandardMaterial({ map: tulisan(t, { latar: w, warna: '#fff', w: 1024, h: 116, ukuran: 84 }), roughness: .6 })); m.position.set(x, 2.3, 55); m.castShadow = true; scene.add(m); }
    const roll = (w, n = 9, r = 1) => n > 10 ? tiang(w, n, r) : gabung([[sil(r, r, 9, 24), '#4f9a3a', 0, 4.5, 0], ...[0, 1].flatMap(i => [[new T.TorusGeometry(r * .7, .1, 6, 20), '#7a5230', 0, i * 9, 0, X], [new T.TorusGeometry(r * .35, .1, 6, 16), '#7a5230', 0, i * 9, 0, X]]), ...Array.from({ length: 40 }, (_, i) => [new T.ConeGeometry(.08, .3, 4), i % 2 ? '#6cc04f' : '#3f8a30', Math.cos(i * 2.4) * r, .2 + i * .22, Math.sin(i * 2.4) * r, Math.sin(i * 2.4) * X, 0, -Math.cos(i * 2.4) * X])]);
    return { hantam: gabung(bolaSepak(4.1, 4.1)), guling: roll };
  }

  // ================= SIMPANG SEMANGGI =================
  function semanggi(A) {
    const { Z, scene, mutu, banyak, mKusam, mKilap } = A, R = acak(63), J = koridor(A), K = KEMENKEU(T, mutu === 0), std = o => new T.MeshStandardMaterial(Object.assign({ roughness: .85 }, o)), p = new T.Vector3();
    langit(A, { atas: '#4a86c8', tengah: '#bfdcec', bawah: '#f6e6cc', benih: 91, siluet: ['#b3c6d3', '#93abbd'] }); datar(scene, 2300, 2300, '#86a06c', 0, -.9, 0); datar(scene, 64, 2000, '#565c64', 0, -.45, 0);
    const beton = [], kot = (w, h, d, c, x, y, z, ry = 0) => beton.push([new T.BoxGeometry(w, h, d), c, x, y, z, 0, ry]);
    // jalan layang timur-barat di luar daun, pengisi tengah, pagar, dan tiang
    for (const s of [-1, 1]) { kot(420, 1.4, 47, '#9a9c9c', s * 312, 13.6, 0); datar(scene, 420, 45, '#565c64', s * 312, 14.34, 0); for (const q of [-1, 1]) kot(420, 2, .8, '#c9c6bc', s * 312, 15, q * 23); for (let x = 150; x < 520; x += 46) { kot(5, 13, 5, '#a9a69c', s * x, 6.5, -12); kot(5, 13, 5, '#a9a69c', s * x, 6.5, 12); } } kot(200, 1.2, 8.4, '#9a9c9c', 0, 14.2, 0);
    for (const s of [-1, 1]) { kot(.8, 2, 470, '#c9c6bc', s * 32, .6, 375 * 1); kot(.8, 2, 470, '#c9c6bc', s * 32, .6, -375); } for (const x of [-62, -36, 36, 62]) for (const z of [-14, 14]) if (!J.lingkar(x, z, 0) || Math.abs(z) === 14) kot(5, 13.6, 8, '#a9a69c', x, 6.6, z);
    for (let s = 0; s < Z.L; s += 24) { const a = Z.di(s); if (a.y < 4.5 || Math.hypot(a.x, a.z) < 84) continue; kot(4.5, a.y - 1, 4.5, '#a9a69c', a.x, (a.y - 1) / 2 - .5, a.z, a.th); kot(17, 1.2, 4, '#9a9c9c', a.x, a.y - 1.9, a.z, a.th); }
    // simpang susun: dua lengkung tinggi yang mengelilingi daun
    for (const [rx, rz, y, a0, a1] of [[222, 205, 31, .35, 3.35], [222, 205, 31, 3.5, 6.5]]) { const n = 60; let lx, lz; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n, x = Math.cos(a) * rx, z = Math.sin(a) * rz; if (i) { const l = Math.hypot(x - lx, z - lz) + 1.2, ry = Math.atan2(x - lx, z - lz), mx = (x + lx) / 2, mz = (z + lz) / 2; kot(19, 1.6, l, '#b5b6b2', mx, y, mz, ry); for (const q of [-1, 1]) kot(.7, 2, l, '#dcd9cf', mx + Math.cos(ry) * 9.3 * q, y + 1.6, mz - Math.sin(ry) * 9.3 * q, ry); if (i % 5 === 2 && Math.abs(mx) > 42 && Math.abs(mz) > 32) { kot(5, y, 5, '#a9a69c', mx, y / 2 - .8, mz, ry); kot(16, 2, 5, '#a9a69c', mx, y - 1.6, mz, ry); } } lx = x; lz = z; } }
    { const g = gabung(beton), m = new T.Mesh(g, mKusam); m.castShadow = m.receiveShadow = true; scene.add(m); }
    // menara kaca di sekeliling simpang
    { const N = new K.Nyata(), S = 3.4; for (const [x, z, w, d, h, c] of [[-82, -86, 20, 16, 52, 'kacabiru'], [84, -84, 18, 18, 62, 'kacagelap'], [86, 82, 22, 15, 44, 'kacabiru'], [-86, 84, 17, 17, 58, 'kacagelap'], [-112, -46, 15, 18, 38, 'kacagelap'], [112, -44, 16, 16, 46, 'kacabiru'], [-46, -112, 18, 14, 42, 'kacabiru'], [46, 114, 16, 16, 50, 'kacagelap']]) { N.kc = c; K.gedungPita(N, x, z, w, d, h, { dinding: h > 48 ? 'panel' : 'putih', lt: 2.6, t: 2.1 }); } const g = N.jadi(); g.scale.setScalar(S); g.position.y = -.9; scene.add(g); }
    gedung(scene, R, 110, 480, 1000, (x, z) => Math.abs(x) < 90 || Math.abs(z) < 90, 260);
    for (const [t, x, z, ry] of [['SEMANGGI', 0, -215, 0], ['JL. JEND. SUDIRMAN', 0, 190, 0], ['JL. GATOT SUBROTO', -190, 0, X]]) { const m = new T.Mesh(new T.BoxGeometry(34, 5.4, .6), new T.MeshStandardMaterial({ map: tulisan(t, { w: 1024, h: 162, latar: '#0b6b48', warna: '#fff', tepi: '#fff', ukuran: 96 }) })), y = ry ? 30 : 15; m.position.set(x, y, z); m.rotation.y = ry; scene.add(m); for (const s of [-1, 1]) { const q = new T.Mesh(sil(.5, .5, y + 2, 10), mKusam); q.position.set(x + (ry ? 0 : s * 18), y / 2, z + (ry ? s * 18 : 0)); scene.add(q); } }
    const P = pohon(scene, K, J, R, mutu ? 130 : 60, 3.4, i => { if (i % 2) { const a = R() * 6.283, q = R() * 42; return [(R() < .5 ? -1 : 1) * 74 + Math.cos(a) * q, (R() < .5 ? -1 : 1) * 74 + Math.sin(a) * q]; } for (; ;) { const x = (R() - .5) * 520, z = (R() - .5) * 520; if (Math.abs(x) > 42 && Math.abs(z) > 34 && Math.hypot(x, z) > 170 && Math.abs(Math.hypot(x / 222, z / 205) - 1) > .08) return [x, z]; } });
    sebar(A, J, R, [[5.4, paket()], [5, helm('#1fa34a')], [4.2, ban()], [4.4, kerucut()], [5, helm('#f2b01e')]], P, -.6, 10);
    return { hantam: gabung([[kotak(7.6, 6.6, 7.6, .25, 1), '#c08a52', 0, 3.3, 0], [kotak(7.66, 6.68, 1.3, .1, 1), '#e3c187', 0, 3.3, 0], [kotak(3.4, 1.9, .1, .03, 1), '#ffffff', -1.5, 2.6, 3.8], [kotak(2, .5, .12, .03, 1), '#e02b2b', 2.2, 5, 3.8]]),
      guling: (w, n = 9, r = 1) => n > 10 ? tiang(w, n, r) : baris((i, y, t) => [[sil(r, r, t * .72, 24), '#23262c', 0, y, 0], [sil(r * .84, r * .84, t, 20), '#14161a', 0, y, 0], [kotak(r * 2.03, t * .3, .2, .03, 1), '#3a3e46', 0, y, 0], [sil(r * .5, r * .5, t * 1.02, 16), '#c9ced6', 0, y, 0]], 5) };
  }
  window.KOTA = { langit, datar, gedung, koridor, bersihkan, pohon, sebar, monas, gbk, semanggi };
})();
