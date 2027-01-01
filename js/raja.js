// Jurus para raja di duel Karier. Azk4: jebakan. Inspektur: surat. Pak Kabag: rapat dan perisai. MPUSakti: gelombang keris, sabetan samping, dan kesaktian.
(function () {
  const T = THREE, X = Math.PI / 2;
  // D: { scene, Z(), karts, aku(), senjata, pesan, celaka, percik, bunyi(n), momen, rasi(k): duel } ; duel: { k, jurus } atau null
  function buat(D) {
    let R = null, t = 6, siap = null, kilat = 0, goda = 0, jedaG = 0, ombak = []; const pos = new T.Vector3(), barang = id => SENJATA.BARANG.find(b => b.id === id), acak = (a, b) => a + Math.random() * (b - a);
    // Gelombang keris: bulan sabit biru rendah yang meluncur di jalan; dilompati atau dihindari
    const sh = new T.Shape(); sh.absarc(0, -2.1, 3.5, .55, Math.PI - .55, false); sh.absarc(0, -3.4, 4.1, Math.PI - .8, .8, true); const gO = new T.ShapeGeometry(sh, 24).rotateX(-X), bahan = (w, o) => new T.MeshBasicMaterial({ color: new T.Color(w).multiplyScalar(2.4), transparent: true, opacity: o, side: T.DoubleSide, depthWrite: false, blending: T.AdditiveBlending });
    const mO = bahan('#2a8cff', .9), mO2 = bahan('#9fe0ff', .5), sabit = new T.Mesh(new T.RingGeometry(2.1, 3.6, 30, 1, -1, 2).rotateX(-X), bahan('#4ab4ff', .85)); sabit.visible = false; D.scene.add(sabit);
    function lempar(k, a, geser = 0) { const arah = a.prog > k.prog ? 1 : -1, m = new T.Group(), b = new T.Mesh(gO, mO), c = new T.Mesh(gO, mO2); c.position.y = .5; c.scale.setScalar(.82); m.add(b, c); D.scene.add(m); ombak.push({ m, s: k.prog + arah * 4, d: k.d, ke: Math.max(-6, Math.min(6, a.d + geser)), arah, umur: 0, kena: false }); D.bunyi('keris'); }
    const buang = o => { D.scene.remove(o.m); ombak = ombak.filter(q => q !== o); };
    function kosong(r) { ombak.slice().forEach(buang); sabit.visible = false; R = r || null; t = 6.5; siap = null; kilat = goda = jedaG = 0; if (R) { R.k.godaan = 0; R.k.lb = R.jurus === 'sakti' ? .75 : 0; } }
    function pakai(k, id, mundur) { const b = barang(id), lama = k.barang; k.barang = b; D.senjata.pakai(k, mundur); if (!k.barang && lama && lama !== b) k.barang = lama; }
    function gerakOmbak(dt, w) { const Z = D.Z(), a = D.aku(); for (const o of ombak.slice()) { o.umur += dt; o.s += (o.arah > 0 ? Math.max(58, a.v + 20) : Math.min(14, a.v - 30)) * dt; // kecepatan relatif tetap supaya selalu sempat dilompati
      o.d += (o.ke - o.d) * Math.min(1, dt * 2.5); if (o.umur > 4.5) { buang(o); continue; } Z.dunia(o.s, o.d, .42, o.m.position); const q = Z.di(o.s); o.m.rotation.set(-Math.atan(q.sl) * 1, q.th + (o.arah > 0 ? Math.PI : 0), 0, 'YXZ'); o.m.scale.set(1 + Math.sin(w * 30) * .04, 1, 1); if (Math.random() < dt * 40) D.percik(o.m.position, 1, '#4ab4ff', { terang: true, v: 4, k: .35, h: .4, g: 2, sebar: 4 });
      if (!o.kena && !a.selesai && Math.abs(Z.selisih(o.s, a.prog)) < 1.9 && Math.abs(o.d - a.d) < 3.3) { o.kena = true; if (a.y < .5) { D.celaka(a, 'KENA GELOMBANG KERIS!', (Math.random() - .5) * 8); buang(o); } else { D.pesan('LOLOS DARI KERIS!', '#9dff8a'); a.nitro = Math.min(100, a.nitro + 12); } } } }
    function sakti(k, a, dt) {
      const Z = D.Z(), sel = a.prog - k.prog, dd = a.d - k.d; jedaG -= dt; k.godaan = goda = Math.max(0, goda - dt);
      if (goda <= 0 && jedaG <= 0) { const b = D.senjata.isi.find(p => p.b === 'bola' && p.pem !== k && Math.abs(Z.selisih(p.s, k.prog)) < 46); if (b) { goda = k.godaan = 3.2; jedaG = 10; siap = null; t = Math.max(t, 4); k.bolaD = b.d; D.pesan(D.nama(k).replace(/^Kun Coro$/, 'KUN CORO') + ' MENGEJAR GUMPALAN!', '#9dff8a'); D.bunyi('meong'); D.momen('godaan', a, k); } }
      if (goda > 0) { const b = D.senjata.isi.find(p => p.b === 'bola' && Math.abs(Z.selisih(p.s, k.prog)) < 60); if (b) k.bolaD = b.d; return; }
      if (siap) { siap.t -= dt; if (Math.random() < dt * 60) { Z.dunia(k.prog, k.d - 1, k.y + 3.6, pos); D.percik(pos, 1, '#4ab4ff', { terang: true, v: 5, k: .4, h: .4 }); }
        if (siap.t <= 0) { if (siap.j === 'ombak') { const n = siap.n; lempar(k, a, n > 1 ? 2.2 : 0); if (n > 1) { siap = { j: 'ombak', n: n - 1, t: .55 }; kilat = .45; return; } } else if (siap.j === 'sabet') { const s = siap.sisi; if (!a.selesai && Math.abs(sel) < 5.5 && dd * s > 0 && Math.abs(dd) < 7.5 && a.y < 1.6) D.celaka(a, 'KENA SABETAN KERIS!', s * 11); k.sisiS2 = s; D.bunyi('keris'); } else { k.dorong = 2.3; k.nitro = 100; D.bunyi('strip'); D.pesan(D.nama(k).replace(/^Kun Coro$/, 'KUN CORO') + ' MENGELUARKAN KESAKTIAN!', '#7fd0ff'); } kilat = .45; siap = null; t = acak(4.2, 6.5); } return; }
      t -= dt; if (Math.abs(sel) < 5 && Math.abs(dd) > 1.8 && Math.abs(dd) < 7 && t < 3) siap = { j: 'sabet', t: .7, sisi: Math.sign(dd) }; else if (t <= 0) { const j = Math.abs(sel); if (sel > 30) siap = { j: 'sakti', t: .6 }; else if (j > 7 && j < 75) siap = { j: 'ombak', t: .9, n: a.prog > D.Z().L * 2 ? 2 : 1 }; else t = 1; if (siap) D.bunyi('siap'); }
    }
    function langkah(dt, w) {
      gerakOmbak(dt, w); if (!R) return; const k = R.k, a = D.aku(); kilat = Math.max(0, kilat - dt);
      const kr = k.r.keris; if (kr) { const u = siap ? 1 : 0, q = kilat > 0 ? Math.sin((1 - kilat / .45) * Math.PI) : 0; kr.g.rotation.x += (-u * .5 + q * 1.5 - kr.g.rotation.x) * Math.min(1, dt * 16); kr.g.rotation.z = Math.sin(w * 2.2) * .05 + (siap && siap.j === 'sabet' ? siap.sisi * -.3 : 0); const g = 1 + Math.sin(w * 6) * .12 + u * .9 + q; kr.au.scale.set(g, 1 + u * .2, 1); kr.mB.color.set('#2a8cff').multiplyScalar(2.2 + u * 2.5 + q * 2); }
      sabit.visible = kilat > 0 && !!k.sisiS2; if (sabit.visible) { const q = D.Z().di(k.prog); D.Z().dunia(k.prog, k.d + k.sisiS2 * 1.2, k.y + 1.2, sabit.position); sabit.rotation.set(0, q.th - k.sisiS2 * X + (1 - kilat / .45) * 1.2 * k.sisiS2 - X, 0); sabit.material.opacity = kilat * 2; } else if (kilat <= 0) k.sisiS2 = 0;
      if (k.selesai || a.selesai || k.pusing > 0) { if (k.pusing > 0) siap = null; return; } if (R.jurus === 'sakti') return sakti(k, a, dt);
      t -= dt; if (t > 0) return; const sel = k.prog - a.prog; // positif: raja di depan
      if (R.jurus === 'jebakan') { if (sel > 4 && sel < 80) { pakai(k, Math.random() < .5 ? 'paku' : 'tinta'); k.r.raut('jahil'); t = acak(4.5, 7); } else if (sel < -8) { pakai(k, 'nitro'); t = acak(6, 8); } else t = .5; }
      else if (R.jurus === 'surat') { if (sel < -6) { pakai(k, 'surat'); t = acak(10, 13); } else if (sel > 5 && sel < 45) { pakai(k, 'bola', true); t = acak(6, 8); } else t = .5; }
      else { if (k.perisai <= 0 && Math.random() < .5) { pakai(k, 'perisai'); t = acak(4, 6); } else { pakai(k, 'rapat'); t = acak(10, 13); } }
    }
    function awas() { const a = D.aku(); for (const o of ombak) { const j = (a.prog - o.s) * o.arah; if (j > -1 && j < 75) return '⚡ GELOMBANG KERIS: LOMPAT!'; } if (!siap) return ''; return siap.j === 'sabet' ? (siap.sisi > 0 ? '◀ AWAS SABETAN DARI KIRI' : 'AWAS SABETAN DARI KANAN ▶') : siap.j === 'ombak' ? '⚡ KERISNYA MENYALA: SIAP LOMPAT' : ''; }
    return { langkah, kosong, awas, lempar, get duel() { return R; }, get siap() { return siap; }, get ombak() { return ombak; }, uji(s) { siap = s; }, get goda() { return goda; } };
  }
  window.RAJA = { buat };
})();
