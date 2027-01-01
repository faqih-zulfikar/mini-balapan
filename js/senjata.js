// Senjata kantor: barang dari map dinas, proyektil, dan jebakan. Yang kena ditentukan di layar pemilik gokart.
(function () {
  const T = THREE, { gabung, kotak, kanvas } = ALAT, X = Math.PI / 2, sil = (a, b, h, n = 20) => new T.CylinderGeometry(a, b, h, n), bola = (r, a = 18, b = 12) => new T.SphereGeometry(r, a, b);
  const BARANG = [
    { id: 'nitro', nama: 'Kopi Hitam', ikon: '☕', ket: 'ngebut 2 detik' }, { id: 'perisai', nama: 'Perisai', ikon: '🛡', ket: 'menahan satu serangan' }, { id: 'surat', nama: 'Surat Teguran', ikon: '✉', ket: 'mengejar pembalap di depan' },
    { id: 'bola', nama: 'Gumpalan Revisi', ikon: '📄', ket: 'meluncur lurus' }, { id: 'paku', nama: 'Paku Payung', ikon: '📌', ket: 'jebakan di belakang' }, { id: 'tinta', nama: 'Tumpahan Tinta', ikon: '💧', ket: 'licin di belakang' }, { id: 'rapat', nama: 'Rapat Mendadak', ikon: '⏰', ket: 'semua lawan melambat' }];
  const NO = Object.fromEntries(BARANG.map((b, i) => [b.id, i])), PELUANG = [[1, 3, 0, 1, 4, 4, 0], [2, 2, 3, 3, 2, 2, 0], [3, 1, 4, 3, 1, 1, 1], [4, 1, 4, 2, 0, 0, 3]];
  const mat = new T.MeshStandardMaterial({ vertexColors: true, roughness: .55 });
  const GEO = {
    surat: gabung([[kotak(1.9, 1.3, .18, .06), '#fffdf2', 0, 0, 0, X], [new T.ConeGeometry(.95, .7, 3).scale(1, 1, .12), '#e7dcc0', 0, .12, -.2, X, 0, Math.PI], [sil(.24, .24, .1), '#c4161c', 0, .16, .05], ...[-1, 1].map(s => [kotak(1.1, .06, .8, .02, 1), '#ffd34d', s * 1.25, .05, -.1, 0, 0, s * .45])]),
    bola: gabung([[new T.IcosahedronGeometry(1.15, 1), '#fbfaf3'], ...Array.from({ length: 14 }, (_, i) => [kotak(.7, .05, .16, .01, 1), i % 2 ? '#d32f26' : '#5d6a78', Math.cos(i * 2.4) * Math.sqrt(1 - (1 - i / 7) ** 2) * 1.05, (1 - i / 7) * 1.05, Math.sin(i * 2.4) * Math.sqrt(1 - (1 - i / 7) ** 2) * 1.05, i, i * 2, 0])]),
    paku: gabung([[sil(.95, 1.15, .3), '#e02b2b', 0, .15, 0], [sil(.5, .7, .5), '#e02b2b', 0, .5, 0], [new T.ConeGeometry(.14, 1.5, 10), '#dfe5ea', 0, 1.45, 0], ...[[-1.5, .5, .6], [1.3, -.7, -.5]].flatMap(([x, z, a]) => [[sil(.6, .75, .25), '#ffc928', x, .14, z], [new T.ConeGeometry(.1, 1, 8), '#dfe5ea', x, .75, z]])]),
    tinta: (() => { const s = new T.Shape(); for (let i = 0; i <= 40; i++) { const a = i / 40 * 6.283, r = 2.7 * (1 + .16 * Math.sin(a * 4) + .09 * Math.sin(a * 7)); i ? s.lineTo(Math.cos(a) * r, Math.sin(a) * r) : s.moveTo(Math.cos(a) * r, Math.sin(a) * r); } return new T.ShapeGeometry(s, 2).rotateX(-X); })() };
  const mTinta = new T.MeshStandardMaterial({ color: '#1d2a8a', roughness: .05, envMapIntensity: 1.5 });
  const tJam = kanvas(128, 128, c => { c.fillStyle = '#e02b2b'; c.beginPath(); c.arc(64, 64, 60, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(64, 64, 48, 0, 7); c.fill(); c.strokeStyle = '#111'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(64, 28); c.lineTo(64, 66); c.lineTo(90, 78); c.stroke(); });
  // D: { scene, Z(), karts, punya(k), milik(k), celaka, percik, pesan, bunyi(k, nama), kirim(d), slot(k), urutan() }
  function buat(D) {
    let P = []; const pos = new T.Vector3(), jam = new Map();
    const buang = p => { D.scene.remove(p.m); P = P.filter(q => q !== p); };
    function muncul(j, id, pem, s, d, arah, tg, umur = 0) {
      const b = BARANG[j].id, m = new T.Mesh(GEO[b], b === 'tinta' ? mTinta : mat); m.castShadow = b !== 'tinta'; m.receiveShadow = b === 'tinta'; m.rotation.order = 'YXZ'; D.scene.add(m);
      const p = { j, b, id, pem, s, d, arah, tg, m, umur, v: b === 'surat' ? 74 : b === 'bola' ? (arah > 0 ? Math.max(60, pem.v + 30) : -24) : 0, vd: 0 }; P.push(p); if (!p.v && P.filter(q => !q.v).length > 16) buang(P.find(q => !q.v)); gambar(p, 0); return p;
    }
    function gambar(p, w) { const a = D.Z().di(p.s); D.Z().dunia(p.s, p.d, p.b === 'surat' ? 1.7 + Math.sin(w * 9) * .15 : p.b === 'bola' ? 1.15 : .08, p.m.position); p.m.rotation.set(p.b === 'bola' ? w * 9 * Math.sign(p.v) : -Math.atan(a.sl), a.th - (p.v ? Math.atan2(p.vd, p.v) : 0), p.b === 'surat' ? Math.sin(w * 12) * .25 : 0); }
    function beri(k) { if (k.barang) return false; const suka = D.suka && D.suka(k); if (suka) { k.barang = BARANG[NO[suka]]; k.tBarang = 2; return true; } const u = D.urutan().indexOf(k), w = PELUANG[Math.max(0, Math.min(3, u))]; let r = Math.random() * w.reduce((a, b) => a + b), i = 0; while ((r -= w[i]) > 0) i++; k.barang = BARANG[i]; k.tBarang = 1 + Math.random() * 3.5; return true; }
    function rapat(pem) { for (const k of D.karts) { if (k === pem || k.selesai) continue; if (D.milik(k)) { if (k.perisai > 0) { D.celaka(k, ''); continue; } k.lambat = 3.5 * SIFAT.dari(k).rapat; if (D.punya(k)) D.pesan('RAPAT MENDADAK! JALAN PELAN', '#ff8a5a'); } else k.lambat = 3.5 * SIFAT.dari(k).rapat; } if (D.punya(pem)) D.pesan('SEMUA LAWAN DIPANGGIL RAPAT!'); D.bunyi(null, 'rapat'); }
    function pakai(k, mundur) { // hanya dipanggil untuk gokart milik layar ini
      const b = k.barang; if (!b || k.pusing > 0) return; const lagi = Math.random() < SIFAT.dari(k).hemat; k.barang = lagi ? b : null; if (lagi) { k.tBarang = 2 + Math.random() * 3; if (D.punya(k)) D.pesan('PESAN LAGI! BARANG TIDAK HABIS', '#7fe9ff'); } const j = NO[b.id];
      if (b.id === 'nitro') { k.dorong = 2; k.nitro = Math.min(100, k.nitro + 20); D.bunyi(k, 'strip'); if (D.punya(k)) D.pesan('KOPI HITAM! NGEBUT', '#ffb27a'); return; }
      if (b.id === 'perisai') { k.perisai = SIFAT.dari(k).perisai; D.bunyi(k, 'perisai'); if (D.punya(k)) D.pesan('PERISAI AKTIF', '#7fe9ff'); return; }
      if (b.id === 'rapat') { rapat(k); D.kirim([1, D.slot(k), j, 0, 0, 0, 0, 0]); return; }
      const u = D.urutan(), i = u.indexOf(k), sasaran = b.id === 'surat' && i > 0 ? u[i - 1] : null, lempar = b.id === 'surat' || b.id === 'bola', arah = lempar && !(mundur && b.id === 'bola') ? 1 : -1;
      const id = Math.random() * 1e9 | 0, s = k.prog + (arah > 0 ? 3.4 : -3.6); muncul(j, id, k, s, k.d, arah, sasaran); D.bunyi(k, lempar ? 'lempar' : 'taruh'); D.kirim([1, D.slot(k), j, id, +s.toFixed(1), +k.d.toFixed(1), arah, sasaran ? D.slot(sasaran) : -1]);
    }
    function terima(d, kart) { const [kode, a, j, id, s, x, arah, tg] = d; if (kode === 1) { const k = kart(a); if (!k || !BARANG[j]) return; if (BARANG[j].id === 'rapat') return rapat(k); if (!GEO[BARANG[j].id]) return; const z = D.Z(); muncul(j, id, k, k.prog + z.selisih(s, k.prog), x, arah < 0 ? -1 : 1, tg >= 0 ? kart(tg) : null); if (Math.abs(z.selisih(s, D.aku().prog)) < 70) D.bunyi(null, 'lempar'); } else if (kode === 2) { const p = P.find(q => q.id === id); if (p) { ledak(p); buang(p); if (D.punya(p.pem) && kart(a) && kart(a) !== p.pem) { D.catat('kena'), D.momen('kena', p.pem, kart(a)), D.pesan('KENA! ' + D.nama(kart(a)).toUpperCase(), '#9dff8a'); D.bunyi(p.pem, 'ambil'); } } } }
    function ledak(p) { pos.copy(p.m.position); pos.y += .6; D.percik(pos, 18, p.b === 'tinta' ? '#4a5cff' : p.b === 'paku' ? '#ffd34d' : '#fff3d0', { terang: p.b !== 'tinta', v: 12, k: .5 }); }
    function langkah(dt, w) {
      const Z = D.Z(); for (const p of P.slice()) {
        p.umur += dt; if (p.umur > (p.b === 'surat' ? 7 : p.b === 'bola' ? 3.2 : 45)) { buang(p); continue; }
        if (p.v) { let ingin = 0; if (p.tg && !p.tg.selesai) { const j = p.tg.prog - p.s; p.v = Math.max(66, Math.min(95, p.tg.v + 24)); ingin = j > 0 ? p.tg.d - p.d : 0; p.sisa = j; if (j < -12) p.tg = null; } p.vd = Math.max(-16, Math.min(16, ingin * 4)); p.d = Math.max(-8, Math.min(8, p.d + p.vd * dt)); p.s += p.v * dt / Math.max(.4, 1 - Z.di(p.s).k * p.d); if (Math.random() < dt * 30) D.percik(p.m.position, 1, p.b === 'surat' ? '#ffb04a' : '#ffffff', { v: 2, k: .6, g: 0, h: .5, a: .5, terang: p.b === 'surat' }); }
        gambar(p, w);
        for (const k of D.karts) { if (!D.milik(k) || k.kebal > 0 || k.selesai || (k === p.pem && p.umur < (p.v > 0 ? 9 : 1))) continue; if (Math.abs(Z.selisih(p.s, k.prog)) > (p.v ? 2.9 : 2.5) || Math.abs(p.d - k.d) > (p.b === 'tinta' ? 2.9 : 2.2) || k.y > (p.v ? 2.6 : .7)) continue;
          if (p.b === 'tinta' && (k.p.terbang || !SIFAT.dari(k).licin)) continue; // terbang di atas genangan atau suka basah
          ledak(p); buang(p); D.kirim([2, D.slot(k), p.j, p.id, 0, 0, 0, 0]);
          if (p.b === 'tinta') { if (k.perisai > 0) D.celaka(k, ''); else { k.licin = 1.7 * SIFAT.dari(k).licin; k.v *= .72; if (D.punya(k)) D.momen('licin', k); if (D.punya(k)) D.pesan('LICIN! KENA TINTA', '#8f9cff'); D.bunyi(k, 'kena'); } } else D.celaka(k, { surat: 'KENA SURAT TEGURAN!', bola: 'KENA GUMPALAN REVISI!', paku: 'KEINJAK PAKU PAYUNG!' }[p.b], (Math.random() - .5) * 8);
          if (D.punya(p.pem) && k !== p.pem) { D.catat('kena'), D.momen('kena', p.pem, k), D.pesan('KENA! ' + D.nama(k).toUpperCase(), '#9dff8a'); D.bunyi(p.pem, 'ambil'); } break; } }
      for (const k of D.karts) { k.lambat = Math.max(0, (k.lambat || 0) - dt); let m = jam.get(k); if (k.lambat > 0 && !m) { m = new T.Sprite(new T.SpriteMaterial({ map: tJam, depthWrite: false })); m.scale.setScalar(1.7); m.position.y = 4.6; k.r.g.add(m); jam.set(k, m); } if (m) { m.visible = k.lambat > 0; m.material.rotation = Math.sin(w * 8) * .3; } }
    }
    function ai(k, dt) { // lawan komputer memakai barang dengan pertimbangan sederhana
      const b = k.barang; if (!b || k.udara) return; k.tBarang -= dt; if (k.tBarang > 0) return; const dpn = D.karts.some(o => o !== k && o.prog - k.prog > 4 && o.prog - k.prog < (b.id === 'bola' ? 38 : 120) && (b.id !== 'bola' || Math.abs(o.d - k.d) < 2.4)), blk = D.karts.some(o => o !== k && k.prog - o.prog > 5 && k.prog - o.prog < 45);
      if (b.id === 'perisai' ? P.some(p => p.tg === k || (p.v > 0 && p.pem !== k && k.prog - p.s > 0 && k.prog - p.s < 30)) || k.tBarang < -6 : b.id === 'paku' || b.id === 'tinta' ? blk || k.tBarang < -5 : b.id === 'nitro' || b.id === 'rapat' || dpn) pakai(k); else if (k.tBarang < -9) pakai(k);
    }
    const hindari = (k, t) => { for (const p of P) { if (p.v) continue; const j = D.Z().selisih(p.s, k.prog); if (j > 0 && j < 30 && Math.abs(t - p.d) < 3) t = p.d > 0 ? p.d - 4 : p.d + 4; } return t; };
    return { beri, pakai, terima, langkah, ai, hindari, kosongkan() { P.slice().forEach(buang); for (const m of jam.values()) m.visible = false; }, mengejar: k => P.find(p => p.tg === k && p.sisa > 0 && p.sisa < 110), get isi() { return P; } };
  }
  window.SENJATA = { BARANG, buat };
})();
