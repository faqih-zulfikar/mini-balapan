// Foto momen terbaik. Saat balapan hanya keadaan gokart yang dicatat (ringan); fotonya baru dibuat setelah finis, dari sudut yang bagus.
(function () {
  const T = THREE, jepit = (x, a, b) => Math.min(b, Math.max(a, x)), $ = i => document.getElementById(i), FW = 1280, FH = 720, KH = 888;
  // jenis: [nilai, tunda, stiker, judul, keterangan, raut pelaku a, raut lawan b, sudut kamera]. {a} dan {b} diganti nama.
  const JENIS = {
    cakar: [92, .1, 'MIAW!', ['DIPANGGIL MPUSakti', 'RAPAT EMPAT MATA DENGAN ATASAN'], '{a} dicakar tanpa surat pemberitahuan', ['kaget', 'pipi'], null, 'kucing'],
    keris: [95, .12, 'ZRAAAT!', ['KERISNYA ASLI, SAKITNYA JUGA', 'DITEGUR DENGAN PUSAKA'], '{a} kena keris pusaka', ['kaget', 'pipi'], null, 'dekat'],
    godaan: [93, .5, 'MEONG?', ['SEKTI, TAPI TETAP KUCING', 'RUNTUH OLEH SELEMBAR KERTAS'], '{b} lupa diri melihat Gumpalan Revisi', null, ['girang', ''], 'korban'],
    raja: [120, .05, 'MENANG!', ['RAJA TUMBANG HARI INI', 'KURSINYA SUDAH KOSONG'], '{a} mengalahkan {b}', ['girang', 'dua'], ['kesal', ''], 'finis'],
    kereta: [88, .08, 'TUUUT!', ['KETINGGALAN? MALAH KETEMU KERETA', 'JADWAL KERETA TIDAK BISA DINEGO'], '{a} lupa menengok kanan kiri', ['kaget', 'pipi'], null, 'rel'],
    hantam: [82, .1, 'BRUK!', ['BERKAS DITOLAK SEMENTARA', 'REVISI JATUH DARI ATAS'], '{a} berdiri di tempat yang salah', ['kaget', 'pipi'], null, 'jatuh'],
    jepit: [84, .12, 'GENCET!', ['ANGGARAN MEPET, BADAN IKUT MEPET'], '{a} kejepit tepi jalan', ['pusing', ''], ['jahil', 'satu'], 'lebar'],
    seruduk: [76, .05, 'BRAK!', ['MUTASI TANPA SURAT TUGAS', 'GESER SEDIKIT, INI JALUR SAYA', 'PENATAAN PEGAWAI'], '{a} menggeser {b}', ['jahil', 'satu'], ['kaget', 'pipi'], 'berdua'],
    diseruduk: [58, .06, 'ADUH!', ['KORBAN MUTASI MENDADAK', 'DIGESER SEBELUM SIAP'], '{a} disenggol {b}', ['kaget', 'pipi'], ['jahil', 'satu'], 'berdua'],
    kena: [78, .16, 'KENA!', ['SURAT SUDAH DITERIMA', 'PAKET SAMPAI TUJUAN', 'DISPOSISI TEPAT SASARAN'], '{b} menerima kiriman dari {a}', null, ['pusing', ''], 'korban'],
    surat: [66, .16, 'DUAR!', ['DITEGUR SECARA TERTULIS', 'SURATNYA SAMPAI, ORANGNYA JUGA'], '{a} kena Surat Teguran', ['pusing', ''], null, 'dekat'],
    revisi: [64, .16, 'PLOK!', ['REVISI KE-17', 'KATANYA INI REVISI TERAKHIR'], '{a} kena Gumpalan Revisi', ['pusing', ''], null, 'dekat'],
    paku: [62, .16, 'CUSS!', ['TEMUAN PEMERIKSAAN LAPANGAN'], '{a} menginjak Paku Payung', ['pusing', ''], null, 'dekat'],
    guling: [65, .14, 'GEDUBRAK!', ['TERSANDUNG HAL SEPELE', 'LUPA LOMPAT'], '{a} terguling di jalan', ['pusing', ''], null, 'lebar'],
    licin: [50, .25, 'SREEET!', ['KEBIJAKAN YANG LICIN'], '{a} menari di atas tumpahan', ['kaget', 'pipi'], null, 'dekat'],
    tahan: [56, .05, 'TING!', ['KEBAL KRITIK', 'SUDAH ADA DASAR HUKUMNYA'], 'Perisai {a} bekerja dengan baik', ['jahil', 'satu'], null, 'dekat'],
    trik: [68, 0, 'WUSSS!', ['LAPORAN SELESAI, SALTO DULU', 'AKROBAT ANGGARAN', 'NAIK PANGKAT SECARA HARFIAH'], '{a} terbang tanpa uang dinas', ['girang', 'dua'], null, 'udara'],
    cincin: [66, .03, 'HUP!', ['LOLOS SELEKSI ADMINISTRASI', 'MASUK LEWAT JALUR RESMI'], '{a} melewati cincin dengan mulus', ['girang', 'dua'], null, 'udara'],
    salip: [46, .9, 'DADAH!', ['DULUAN YA, ADA RAPAT', 'NAIK PERINGKAT TANPA DIKLAT'], '{a} menyalip {b}', ['girang', 'satu'], ['kesal', ''], 'berdua'],
    drift: [44, .05, 'CIIIT!', ['BELOK HALUS SEPERTI JAWABAN HUMAS'], 'Drift sempurna dari {a}', ['ngotot', ''], null, 'dekat'],
    ngebut: [34, .5, 'NGENG!', ['MENGEJAR JAM ABSEN', 'DIKEJAR TENGGAT'], '{a} tancap gas', ['girang', ''], null, 'dekat'],
    mulai: [8, .9, 'GAS!', ['HARI KERJA DIMULAI'], '{a} berangkat dari garis start', ['ngotot', ''], null, 'dekat'],
    juara: [96, .05, 'JUARA!', ['NAIK PANGKAT HARI INI', 'PEGAWAI TELADAN BULAN INI'], '{a} finis paling depan', ['girang', 'dua'], ['kesal', ''], 'finis'],
    finis: [30, .05, 'SAMPAI!', ['YANG PENTING ABSEN PULANG', 'SELAMAT SAMPAI TUJUAN'], '{a} menyentuh garis finis', ['girang', 'satu'], null, 'finis']
  };
  // D: { scene, karts, Z(), F(), arena(), senjata, aku(), nama(k), gambar, ukur, kanvas, percik, partikel(dt), bersihkan(), waktu(), jam(), putaran(), sirkuit(), sembunyi: [benda], siap() }
  function buat(D) {
    let antre = [], kand = {}, tugas = [], hasil = [], jeda = 0, lihat = -1, putaran = 0; const cm = new T.PerspectiveCamera(50, FW / FH, .1, 1400), p = new T.Vector3(), q = new T.Vector3(), v = new T.Vector3();
    const salin = (o, a) => { o.position.copy(a[0]); o.rotation.copy(a[1]); }, ambil = o => [o.position.clone(), o.rotation.clone()];
    function potret() {
      const F = D.F(); return { w: D.waktu(), jam: D.jam(), lap: D.putaran(), kuc: F.kucing.map(k => [k.t, k.kep.rotation.y]), y: F.stempel.map(k => k.y), mati: F.ambil.map(a => a.mati), P: D.senjata.isi.map(o => [o.m.geometry, o.m.material, ...ambil(o.m)]),
        K: D.karts.map(k => { const r = k.r; return { k, g: ambil(r.g), isi: ambil(r.isi), por: ambil(r.poros), dal: ambil(r.dalam), kep: ambil(r.kepala), tb: r.terbang && r.terbang.simpan && r.terbang.simpan(), e: r.rautKini, ps: r.poseKini, lihat: r.g.visible, api: k.pakaiN || k.dorong > 0, mA: r.mA.color.clone(), per: k.perisai > 0, s: k.prog, d: k.d, y: k.y }; }) };
    }
    const relDekat = A => D.F().kereta.reduce((a, b) => Math.abs(D.Z().selisih(a.s, A.s)) < Math.abs(D.Z().selisih(b.s, A.s)) ? a : b);
    function terapkan(s, foto, j) {
      const F = D.F(); s.kuc.forEach((a, i) => { F.kucing[i].t = a[0]; F.kucing[i].kep.rotation.y = a[1]; }); s.mati.forEach((m, i) => { F.ambil[i].mati = m; }); s.y.forEach((y, i) => { F.stempel[i].y = y; });
      if (foto) { const ulang = w => D.arena().gerak(0, w, { s: D.Z().bungkus(s.K.find(a => a.k === D.aku()).s), v: 0, menu: false, jam: null, tanpaKucing: D.tanpaKucing() }); ulang(s.w); if (j === 'kereta') { const A = s.K.find(a => a.k === D.aku()), q = relDekat(A); let w = s.w; for (let i = 0; i < 90 && q.ada; i++) ulang(w -= .05); ulang(w + .17); } F.kucing.forEach(k => { k.mulai = k.brak = false; if (j !== 'cakar' && k.t >= 0) { k.cakar.rotation.x = -.35; k.cakar.position.z = 3; } }); }
      for (const a of s.K) { const r = a.k.r; salin(r.g, a.g); salin(r.isi, a.isi); salin(r.poros, a.por); salin(r.dalam, a.dal); salin(r.kepala, a.kep); if (a.tb && r.terbang.pasang) r.terbang.pasang(a.tb); r.kepala.scale.set(1, 1, 1); r.raut(a.e); r.pose(a.ps || 'setir'); r.g.visible = foto || a.lihat; r.perisai.visible = a.per; r.mA.color.copy(a.mA); if (foto) r.api.forEach(f => { f.visible = a.api; f.scale.set(1.25, 1.25, 1.15); }); }
    }
    // ---- Pencatatan saat balapan ----
    function momen(j, a, b, o = {}) { const J = JENIS[j]; if (!J || !D.siap() && !o.paksa || antre.some(x => x.j === j)) return; const nilai = J[0] + (o.tambah || 0) + Math.random() * 7; if (kand[j] && kand[j].nilai >= nilai) return; antre.push({ j, a, b, nilai, t: o.tunda == null ? J[1] : o.tunda, o }); }
    function langkah(dt) { if (!antre.length) return; for (const x of antre) x.t -= dt; for (const x of antre.filter(x => x.t <= 0)) kand[x.j] = Object.assign(x, { s: potret() }); antre = antre.filter(x => x.t > 0); }
    function kosong() { antre = []; kand = {}; tugas = []; hasil.forEach(h => h.url && URL.revokeObjectURL(h.url)); hasil = []; tutup(); $('sorot').innerHTML = ''; }
    function pilih() { // tiga momen terbaik, tidak berdempetan, lalu diurutkan menurut waktu
      for (const x of antre) kand[x.j] = Object.assign(x, { s: potret() }); antre = []; const u = Object.values(kand).sort((a, b) => b.nilai - a.nilai), r = []; for (const jr of [1.5, 0]) for (const x of u) if (r.length < 3 && !r.includes(x) && r.every(y => Math.abs(y.s.jam - x.s.jam) >= jr)) r.push(x);
      r.sort((a, b) => a.s.jam - b.s.jam); tugas = r.slice(); hasil = r.map(x => { const J = JENIS[x.j], n = t => t.replace('{a}', D.nama(x.a)).replace('{b}', x.b ? D.nama(x.b) : 'lawan'); return { j: x.j, judul: J[3][Math.random() * J[3].length | 0], ket: n(J[4]) + (x.j === 'juara' || x.j === 'finis' || x.j === 'raja' ? '' : ', putaran ' + x.s.lap) }; }); tugas.forEach((x, i) => { x.h = hasil[i]; }); jeda = 8; kand = {}; gambarUbin();
    }
    // ---- Pembuatan foto setelah finis ----
    function sudut(x) {
      const Z = D.Z(), J = JENIS[x.j][7], cari = k => x.s.K.find(a => a.k === k), A = cari(J === 'korban' ? x.b : x.a), B = J === 'korban' ? null : x.b && cari(x.b), C = (s, d, y, s1, d1, y1, f, miring = 0) => { for (const r of D.F().ramp) { const j = Z.selisih(r.s, A.s); if (A.y < 1.2 && j > -r.p && j < s - A.s + 1) y = Math.max(y, r.t + 2); } Z.dunia(s, d, y, cm.position); Z.dunia(s1, d1, y1, q); cm.up.set(0, 1, 0); cm.lookAt(q); cm.rotateZ(miring); cm.fov = f; cm.updateProjectionMatrix(); cm.updateMatrixWorld(true); };
      const sisi = A.d > 0 ? -1 : 1; let main = [A];
      if (J === 'kucing') { const k = D.F().kucing.reduce((a, b) => Math.abs(Z.selisih(a.s, A.s)) < Math.abs(Z.selisih(b.s, A.s)) ? a : b), s0 = A.s + Z.selisih(k.s, A.s); A.s = s0 + 7.5; A.d = -k.sisi * 3.4; Z.dunia(A.s, A.d, 1.1, A.k.r.g.position); A.g[0] = A.k.r.g.position.clone(); C(A.s + 8.6, -k.sisi * 6.6, 1.7, A.s - 4, k.sisi * 1.6, 5.6, 74, k.sisi * .06); } // gokart terpental tepat di depan cakar
      else if (J === 'berdua' && B && Math.abs(B.s - A.s) < 12) { const s = Math.max(A.s, B.s), m = (A.d + B.d) / 2, l = Math.abs(A.d - B.d); C(s + 6.2 + l * .35, jepit(m + sisi * 1.6, -7.4, 15), 2.1 + Math.max(A.y, B.y) * .95, (A.s + B.s) / 2 - .5, m, Math.max(A.y, B.y) + 1.75, 47, sisi * .05); main = [A, B]; }
      else if (J === 'udara') C(A.s + 6.9, jepit(A.d + sisi * 1.9, -7.4, 15), A.y + 1.1, A.s, A.d, A.y + 1.35, 56, sisi * .11);
      else if (J === 'rel') { const k = relDekat(A).arah; C(A.s + 10, jepit(A.d + k * 3, -7.4, 15), 2.6, A.s - 1, A.d - k * 2.6, 3, 62, k * .05); }
      else if (J === 'jatuh') { const k = D.F().stempel.reduce((a, b) => Math.abs(Z.selisih(a.s, A.s)) < Math.abs(Z.selisih(b.s, A.s)) ? a : b); A.s += Z.selisih(k.s, A.s) + 7.5; A.d = k.d * .8; Z.dunia(A.s, A.d, .9, A.k.r.g.position); A.g[0] = A.k.r.g.position.clone(); C(A.s + 8.2, jepit(A.d + sisi * 3.6, -7.4, 15), 2.3, A.s - 3, A.d - sisi * .4, 3.5, 66, sisi * .06); } // terpental tepat di depan benda jatuh
      else if (J === 'finis') C(A.s + 7.4, jepit(A.d + sisi * 2, -7.4, 15), 1.3 + A.y * .95, A.s - 2, A.d - sisi * .8, 2.5, 58, sisi * .04);
      else if (J === 'lebar') C(A.s + 8.4, jepit(A.d + sisi * 3.6, -7.4, 15), 2.5 + A.y * .95, A.s, A.d - sisi * .6, A.y + 2.1, 56, sisi * .06);
      else C(A.s + 5.8, jepit(A.d + sisi * 2.7, -7.4, 15), 1.75 + A.y * .95, A.s - .3, A.d, A.y + 1.7, 50, sisi * .07);
      return main;
    }
    const diTengah = (o, s) => { v.copy(s).sub(cm.position); const l = v.lengthSq(), t = q.copy(o).sub(cm.position).dot(v) / l; return t < .93 && q.copy(cm.position).addScaledVector(v, jepit(t, 0, 1)).distanceTo(o); }; // jarak benda ke garis pandang, false bila di belakang subjek
    function foto(x) {
      const kini = potret(), J = JENIS[x.j], sb = []; for (const o of [...D.sembunyi, ...D.senjata.isi.map(a => a.m)]) { sb.push([o, o.visible]); o.visible = false; }
      terapkan(x.s, true, x.j); const ttp = x.s.P.map(([g, m, a, b]) => { const o = new T.Mesh(g, m); o.rotation.order = 'YXZ'; o.position.copy(a); o.rotation.copy(b); o.castShadow = true; D.scene.add(o); return o; }), main = sudut(x), [A, B] = main, halang = (o, r) => main.some(m => { const t = diTengah(o, q.copy(m.g[0]).clone()); return t !== false && t < r; });
      for (const a of x.s.K) { if (a.y > 1.2) a.k.r.isi.rotation.x = .1; const r = a.k.r, e = a.k === x.a ? J[5] : a.k === x.b ? J[6] : a.e === 'pusing' ? null : ['kaget', 'pipi']; if (e) { r.raut(e[0]); r.pose(e[1] || 'setir'); } if (!main.includes(a) && (p.copy(a.g[0]).distanceTo(cm.position) < 6.5 || halang(p.setY(p.y + 1.3), 2.9))) r.g.visible = false; }
      const J7 = { keris: 1, seruduk: 1, diseruduk: 1, jepit: 1, hantam: 1, guling: 1, kereta: 1, cakar: 1, kena: 1, surat: 1, revisi: 1, paku: 1, tahan: 1 }[x.j]; for (const a of main) { const r = a.k.r; const ud = x.j === 'trik' || x.j === 'cincin'; if (ud) { const px = Math.abs(r.poros.rotation.x) > .05; r.isi.rotation.set(.1, 0, 0); r.poros.rotation.set(px ? .55 : .15, px ? .25 : .75, px ? .2 : -.38); } else if (x.j === 'cakar' || x.j === 'hantam') r.poros.rotation.set(.1, .6, .28); else r.poros.rotation.set(0, a.k === x.a && J7 && x.j !== 'seruduk' && x.j !== 'tahan' || r.rautKini === 'pusing' ? .5 : 0, 0); r.g.updateMatrixWorld(true); p.copy(cm.position); r.isi.worldToLocal(p); const h = Math.atan2(p.x, p.z) - (r.poros.rotation.y || 0); r.kepala.rotation.set(-.05, Math.abs(h) > 2 ? 0 : jepit(h, -.9, .9) * .8, r.rautKini === 'pusing' ? .25 : a.k === x.a ? .1 : -.1); r.kepala.scale.setScalar(1.06); } // wajah menoleh ke kamera
      for (const b of D.F().ambil) if (halang(b.g.position, 3)) b.g.visible = false; if (x.j !== 'guling') for (const b of D.F().pensil) if (b.o.visible && b.o.position.distanceTo(cm.position) < 16) { b.o.visible = false; sb.push([b.o, true]); } if (x.j !== 'hantam') for (const b of D.F().stempel) if (b.o.visible && halang(b.o.position, 7)) { b.o.visible = false; sb.push([b.o, true]); }
      D.bersihkan(); p.copy(B ? A.g[0].clone().lerp(B.g[0], .5) : A.g[0]); p.y += .7; if (J7) { D.percik(p, 34, x.j === 'tahan' ? '#5fe0ff' : '#ffb02e', { terang: true, v: 17, k: .42, h: .7, sebar: 2 }); D.percik(p, 12, '#fff1dc', { v: 9, k: 1.5, a: .35, h: .7, g: 2, sebar: 3 }); } if (x.j === 'juara' || x.j === 'finis' || x.j === 'raja') for (const w of ['#ffd447', '#ff5a4a', '#4ac0ff', '#6fe07a']) D.percik(p, 22, w, { v: 16, vy: 5, k: .36, h: 1, a: .95, sebar: 7, y: 2 }); if (x.j === 'licin' || x.j === 'drift') D.percik(p, 24, '#f2e8d6', { v: 9, k: 1.1, a: .5, sebar: 3, y: -.5 }); D.partikel(.1);
      const sun = D.arena().sun, kuat = sun.intensity; D.arena().cahaya(A.g[0].x, 0, A.g[0].z); v.copy(cm.position).sub(A.g[0]).setY(0).normalize(); sun.position.copy(sun.target.position).add(p.set(v.x * 125 - v.z * 70, 120, v.z * 125 + v.x * 70)); if (D.malam()) sun.intensity = kuat * 2.1; // cahaya dari arah kamera supaya wajah terlihat
      D.ukur(FW, FH, 1); D.gambar(D.scene, cm, FH * .9); sun.intensity = kuat;
      const c = document.createElement('canvas'); c.width = FW; c.height = KH; kartu(c.getContext('2d'), x, J[2]);
      for (const o of ttp) D.scene.remove(o); for (const [o, l] of sb) o.visible = l; D.bersihkan(); terapkan(kini, false); D.ukur();
      c.toBlob(b => { if (!b || !hasil.includes(x.h)) return; x.h.blob = b; x.h.url = URL.createObjectURL(b); gambarUbin(); if (lihat >= 0) buka(lihat); }, 'image/jpeg', .9);
    }
    function kartu(c, x, st) { // foto + stiker suara ala komik + pita judul
      c.drawImage(D.kanvas, 0, 0, FW, FH); c.textBaseline = 'middle'; c.textAlign = 'center'; c.lineJoin = 'round'; const F = '"Arial Black",Impact,sans-serif', pas = (t, n, w, g = '') => { do c.font = g + '900 ' + n + 'px ' + F; while (c.measureText(t).width > w && (n -= 2) > 16); };
      c.save(); c.translate(1058, 126); c.rotate(.12); c.beginPath(); for (let i = 0; i < 28; i++) { const a = i / 28 * 6.2832, r = i % 2 ? .78 : 1 + (i * 7 % 5) * .03; c.lineTo(Math.cos(a) * 196 * r, Math.sin(a) * 108 * r); } c.closePath(); c.fillStyle = '#ffd023'; c.strokeStyle = '#1d1a18'; c.lineWidth = 9; c.stroke(); c.fill(); pas(st, 66, 270, 'italic '); c.lineWidth = 12; c.strokeStyle = '#fff'; c.strokeText(st, 0, 4); c.fillStyle = '#d3271d'; c.fillText(st, 0, 4); c.restore();
      c.fillStyle = '#7a1a12'; c.fillRect(0, FH, FW, KH - FH); c.fillStyle = '#ffc928'; c.fillRect(0, FH, FW, 9); c.textAlign = 'left'; pas(x.h.judul, 52, 900, 'italic '); c.fillText(x.h.judul, 40, FH + 66); c.fillStyle = '#fff'; c.font = '700 29px "Trebuchet MS",sans-serif'; c.fillText(x.h.ket, 42, FH + 124, 900); c.textAlign = 'right'; c.fillStyle = '#ffc928'; pas('SANGAT SEGERA RACING', 30, 300, 'italic '); c.fillText('SANGAT SEGERA RACING', FW - 36, FH + 68); c.fillStyle = '#ffe9b8'; c.font = '700 24px "Trebuchet MS",sans-serif'; c.fillText(D.sirkuit(), FW - 36, FH + 112, 290);
    }
    function cetak() { if (!tugas.length || jeda-- > 0) return; jeda = 5; const x = tugas.shift(); try { foto(x); } catch (e) { console.error('foto momen', e); hasil = hasil.filter(h => h !== x.h); D.ukur(); gambarUbin(); } } // satu foto per beberapa bingkai supaya layar hasil tetap lancar
    // ---- Tampilan: ubin di papan hasil dan foto besar ----
    function gambarUbin() { $('sorot').innerHTML = hasil.map((h, i) => `<button data-f="${i}" ${h.url ? '' : 'disabled'}>${h.url ? `<img src="${h.url}" alt="">` : '<i>Mencetak foto…</i>'}<b></b></button>`).join(''); $('sorot').querySelectorAll('b').forEach((b, i) => { b.textContent = hasil[i].judul; }); }
    const nama = h => 'ss-racing-' + h.j + '.jpg', berkas = h => new File([h.blob], nama(h), { type: 'image/jpeg' });
    function buka(i) { const h = hasil[i]; if (!h || !h.url) return; lihat = i; $('fGambar').src = h.url; $('fGambar').alt = h.judul + '. ' + h.ket; $('fNo').textContent = (i + 1) + ' / ' + hasil.length; $('foto').hidden = false; let b = false; try { b = TEGAK.HP && navigator.canShare && navigator.canShare({ files: [berkas(h)] }); } catch { } $('fBagi').hidden = !b; }
    function tutup() { lihat = -1; $('foto').hidden = true; $('fGambar').removeAttribute('src'); }
    const geser = n => { if (!hasil.length) return; for (let i = 1; i <= hasil.length; i++) { const j = (lihat + n * i + hasil.length * i) % hasil.length; if (hasil[j].url) return buka(j); } };
    $('sorot').onclick = e => { const b = e.target.closest('button'); if (b) { buka(+b.dataset.f); b.blur(); } }; $('fTutup').onclick = tutup; $('fKiri').onclick = () => geser(-1); $('fKanan').onclick = () => geser(1); $('foto').onclick = e => { if (e.target === $('foto')) tutup(); };
    $('fSimpan').onclick = () => { const h = hasil[lihat]; if (!h) return; const a = document.createElement('a'); a.href = h.url; a.download = nama(h); document.body.append(a); a.click(); a.remove(); }; $('fBagi').onclick = async () => { try { await navigator.share({ files: [berkas(hasil[lihat])], title: 'Sangat Segera Racing' }); } catch { } };
    return { momen, langkah, kosong, pilih, cetak, geser, tutup, get terbuka() { return lihat >= 0; }, get hasil() { return hasil; }, get kandidat() { return kand; }, JENIS };
  }
  window.SOROT = { buat };
})();
