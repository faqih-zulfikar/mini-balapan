// Daftar sirkuit: jalur, letak rintangan, jalan pintas, dan tulisannya.
(function (G) {
  // petir = isi nitro; baris = letak deretan map dinas berisi barang (empat sebaris)
  const ambil = (petir, baris) => [...petir.map(a => ({ s: a[0], d: a[1], jenis: 'petir' })), ...baris.flatMap(s => [-6, -2, 2, 6].map(d => ({ s, d, jenis: 'kotak' })))];
  const MEJA = {
    id: 'meja', nama: 'Meja Kerja PNS', rekor: 'bl_meja_rekor',
    titik: [
      [0, 0, -140], [70, 0, -143], [140, 0, -135], [195, 0, -95], [195, 0, -35], [145, 0, 0], [85, 0, 2],
      [45, 0, 35], [65, 0, 78], [125, 2, 82], [185, 5, 95], [205, 5, 140], [165, 2, 178], [90, 0, 182],
      [0, 0, 172], [-85, 0, 180], [-165, 0, 165], [-200, 0, 115], [-170, 0, 65], [-105, 0, 50],
      [-75, 0, 10], [-105, 0, -28], [-165, 0, -38], [-198, 0, -80], [-165, 0, -125], [-80, 0, -140]],
    PINTAS: { a: 985, b: 1170, sekat: 10, lebar: 11 }, menu: { kam: 128, kart: 131, ke: 182, d: -10 },
    FITUR: {
      ramp: [{ s: 62, p: 9, t: 2.6, d: 0, l: 4.2 }, { s: 790, p: 9, t: 2.6, d: 1, l: 4.2 }, { s: 1560, p: 9, t: 2.6, d: -1, l: 4.2 }],
      strip: [{ s: 30, d: -5 }, { s: 345, d: 4 }, { s: 560, d: -4 }, { s: 770, d: 1 }, { s: 1030, d: 15 }, { s: 1085, d: 15 }, { s: 1200, d: -4 }, { s: 1535, d: -1 }],
      ambil: ambil([[135,-5],[300,0],[500,-5],[720,4],[960,-4],[1060,15],[1230,4],[1345,5],[1500,0]], [150, 470, 740, 1240, 1480]),
      kopi: [{ s: 590, d: 3.5, r: 3.4 }, { s: 700, d: -4.5, r: 3.2 }, { s: 1110, d: -3.5, r: 3.4 }, { s: 1400, d: 3, r: 3.2 }, { s: 1460, d: -4.5, r: 3 }],
      kucing: [{ s: 180, sisi: -1 }, { s: 1290, sisi: 1 }], stempel: [{ s: 365, d: -4.2 }, { s: 536, d: 4.2 }], pensil: [{ s: 885 }, { s: 930 }] },
    teks: { hantam: 'STEMPEL', kenaHantam: 'KENA STEMPEL REVISI!', guling: 'PENSIL MENGGELINDING: LOMPAT!', kenaGuling: 'KESANDUNG PENSIL!', licin: 'LICIN! KOPI TUMPAH', gerbang: 'GRAND PRIX MEJA KERJA', cap: 'REVISI' },
    warna: { tepi: '#d8322a', gerbang: '#c4161c', cairan: '#3a1a0a' }, moral: [[275, -1], [600, 1], [1390, -1]],
    papan: [['DILARANG NGEBUT\nDI JAM KERJA', 235, '#ffc928', '#1a1a1a'], ['SURAT MASUK', 440, '#2f8f5b', '#fff'], ['REVISI KE-17', 650, '#d8453a', '#fff'], ['HARAP ANTRE', 1470, '#2e66b8', '#fff']]
  };
  // Denah kompleks dalam meter (x ke timur, z ke selatan), diperbesar 4 kali supaya gokart terasa mungil.
  const SKALA = 4;
  const KEMENKEU = {
    id: 'kemenkeu', nama: 'Kompleks Kemenkeu', rekor: 'bl_kemenkeu_rekor', skala: SKALA, utara: true, // peta kecil: utara di atas
    titik: G.LINTASAN.sudut([[-17, -8], [-17, -67.5, 11], [20.4, -67.5, 12], [20.4, -24, 30], [17.4, -6, 30], [17.4, 40, 30], [20, 64.3, 7.5], [3, 63.2, 40], [-20, 62, 40], [-65.5, 62, 11], [-65.5, 13.8, 12], [-17, 13.8, 9]], SKALA),
    PINTAS: { a: 1180, b: 1365, sekat: 10, lebar: 11 }, menu: { kam: 18, kart: 21, ke: 72, d: 10 },
    FITUR: {
      ramp: [{ s: 140, p: 9, t: 2.6, d: 0, l: 4.2 }, { s: 605, p: 9, t: 2.6, d: 1, l: 4.2 }, { s: 1030, p: 9, t: 2.6, d: -1, l: 4.2 }],
      strip: [{ s: 25, d: -5 }, { s: 290, d: -4 }, { s: 585, d: 1 }, { s: 1005, d: -1 }, { s: 1230, d: 15 }, { s: 1285, d: 15 }, { s: 1395, d: 4 }, { s: 1545, d: 0 }],
      ambil: ambil([[110,-5],[260,0],[330,-5],[530,0],[690,4],[830,-4],[980,3],[1260,15],[1255,-4],[1480,3]], [235, 500, 720, 1120, 1450]),
      kopi: [{ s: 400, d: 3.5, r: 3.4 }, { s: 555, d: -4.5, r: 3.2 }, { s: 790, d: -4, r: 3.2 }, { s: 1215, d: -3.5, r: 3.4 }, { s: 1515, d: 4.5, r: 3 }],
      kucing: [{ s: 70, sisi: 1 }, { s: 1425, sisi: -1 }], stempel: [{ s: 455, d: -4.2 }, { s: 745, d: 4.2 }], pensil: [{ s: 915 }] },
    teks: { hantam: 'KOIN JATUH', kenaHantam: 'KEJATUHAN KOIN!', guling: 'KOIN MENGGELINDING: LOMPAT!', kenaGuling: 'KELINDAS KOIN!', licin: 'LICIN! GENANGAN AIR', gerbang: 'GRAND PRIX KEMENKEU', cap: 'AWAS!' },
    warna: { tepi: '#1f4f96', gerbang: '#173d73', cairan: '#4d7f9c' }, moral: [[300, -1], [870, -1], [1255, -1]],
    papan: [['DILARANG NGEBUT\nDI JAM KERJA', 235, '#ffc928', '#1a1a1a'], ['HEMAT ANGGARAN\nHEMAT NITRO', 365, '#2f8f5b', '#fff'], ['LAPOR SPT\nSEBELUM BALAPAN', 1160, '#173d73', '#ffd34d']]
  };
  // Monas: dari gerbang barat daya, memutari tugu di sisi timur, kembali lewat selatan.
  const MONAS = { id: 'monas', nama: 'Monas', rekor: 'bl_monas_rekor', utara: true,
    titik: G.LINTASAN.sudut([[-215, 70], [-215, -205, 50], [-5, -205, 38], [-5, -126, 36], [126, -126, 60], [126, 212, 50], [-215, 212, 55]]),
    PINTAS: { a: 845, b: 1012, sekat: 10, lebar: 11 }, menu: { kam: 128, kart: 131, ke: 182, d: 10 },
    FITUR: {
      ramp: [{ s: 60, p: 9, t: 2.6, d: 0, l: 4.2 }, { s: 755, p: 9, t: 2.6, d: -1, l: 4.2 }, { s: 1075, p: 9, t: 2.6, d: 1, l: 4.2 }],
      strip: [{ s: 25, d: -5 }, { s: 305, d: 4 }, { s: 590, d: 4 }, { s: 735, d: -1 }, { s: 895, d: 15 }, { s: 950, d: 15 }, { s: 1055, d: 1 }, { s: 1330, d: 0 }],
      ambil: ambil([[215, 4], [375, 0], [560, -4], [690, 4], [925, 15], [975, -3], [1180, -4], [1290, 3]], [145, 470, 640, 830, 1150]),
      kopi: [{ s: 260, d: -4, r: 3.2 }, { s: 500, d: 4, r: 3.2 }, { s: 815, d: 3.5, r: 3.2 }, { s: 1035, d: -4.5, r: 3.2 }, { s: 1260, d: 4, r: 3 }],
      kucing: [{ s: 180, sisi: 1 }, { s: 1200, sisi: 1 }], stempel: [{ s: 420, d: 4.2 }, { s: 700, d: -4.2 }], pensil: [{ s: 345 }] },
    teks: { hantam: 'WAJAN KERAK TELOR', kenaHantam: 'KETIBAN KERAK TELOR!', guling: 'LONTONG MENGGELINDING: LOMPAT!', kenaGuling: 'KELINDAS LONTONG!', licin: 'LICIN! ES TEH TUMPAH', gerbang: 'GRAND PRIX MONAS', cap: 'AWAS!' },
    warna: { tepi: '#c4161c', gerbang: '#c4161c', cairan: '#8a4a1a' }, moral: [[240, -1], [570, -1], [800, -1], [1110, -1]],
    papan: [['DILARANG NGEBUT\nDI JAM KERJA', 30, '#ffc928', '#1a1a1a'], ['ANTRE NAIK\nKE PUNCAK', 660, '#2f8f5b', '#fff'], ['JANGAN BERI\nMAKAN RUSA', 1290, '#2e66b8', '#fff']] };
  // GBK: satu garis lurus di dalam stadion, keluar lewat lorong timur, memutar di luar, masuk lagi lewat lorong barat.
  const GBK = { id: 'gbk', nama: 'Stadion GBK', rekor: 'bl_gbk_rekor', utara: true, skala: 2.6,
    titik: G.LINTASAN.sudut([[-30, 78], [110, 78, 43], [110, 0, 34], [300, 0, 42], [300, -150, 95], [170, -275, 95], [-170, -275, 95], [-300, -150, 95], [-300, 0, 42], [-110, 0, 34], [-110, 78, 43]]),
    PINTAS: { a: 690, b: 882, sekat: 10, lebar: 11 }, menu: { kam: 18, kart: 21, ke: 72, d: -10 },
    FITUR: {
      ramp: [{ s: 405, p: 9, t: 2.6, d: 0, l: 4.2 }, { s: 920, p: 9, t: 2.6, d: 1, l: 4.2 }, { s: 1372, p: 9, t: 2.6, d: 0, l: 4.2 }],
      strip: [{ s: 25, d: 5 }, { s: 265, d: -4 }, { s: 385, d: 0 }, { s: 745, d: 15 }, { s: 805, d: 15 }, { s: 900, d: 1 }, { s: 1075, d: -4 }, { s: 1352, d: 0 }, { s: 1540, d: 4 }],
      ambil: ambil([[100, 4], [225, -4], [360, 3], [520, -4], [640, 4], [775, 15], [835, -3], [1040, 4], [1265, -4], [1500, 4]], [145, 470, 660, 1120, 1290]),
      kopi: [{ s: 185, d: 4, r: 3 }, { s: 500, d: 4, r: 3.4 }, { s: 620, d: -4, r: 3.2 }, { s: 1185, d: 4, r: 3.4 }, { s: 1510, d: -4, r: 3 }],
      kucing: [{ s: 70, sisi: -1 }, { s: 1090, sisi: 1 }], stempel: [{ s: 565, d: -4.2 }, { s: 1240, d: 4.2 }], pensil: [{ s: 1015 }] },
    teks: { hantam: 'BOLA RAKSASA', kenaHantam: 'KETIBAN BOLA!', guling: 'GULUNGAN RUMPUT: LOMPAT!', kenaGuling: 'KELINDAS RUMPUT!', licin: 'LICIN! AIR MINUM TUMPAH', gerbang: 'GRAND PRIX SENAYAN', cap: 'GOL?' },
    warna: { tepi: '#d3221c', gerbang: '#c4161c', cairan: '#4d8fb0' }, moral: [[440, 1], [780, -1], [1160, 1]],
    papan: [['PARKIR PENUH\nSEJAK 2018', 610, '#2e66b8', '#fff'], ['TIKET HABIS\nCALO JUGA HABIS', 1000, '#d8453a', '#fff'], ['DILARANG NGEBUT\nDI JAM KERJA', 1215, '#ffc928', '#1a1a1a']] };
  // Simpang Semanggi: empat daun, dua jalan bersilang; jalur timur-barat melayang di atas.
  const daun = () => { const o = [], R = 60, a = 14, c = a + R, H = 15, mulus = x => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
    for (let i = 0; i < 4; i++) { const taruh = (x, z, y) => { for (let j = 0; j < i; j++) [x, z] = [z, -x]; o.push([x, y, z]); }, atas = i % 2, y0 = atas ? H : 0;
      for (const z of i ? [60, 30, 0, -30, -60] : [40, 20, 0, -30, -60]) taruh(a, z, y0); for (let k = 0; k <= 18; k++) { const f = k / 18, u = f * 4.712, t = mulus((f * 283 - 45) / 180); taruh(c - R * Math.cos(u), -c - R * Math.sin(u), atas ? H * (1 - t) : H * t); } }
    o.push([a, 0, 60]); return o; };
  const SEMANGGI = { id: 'semanggi', nama: 'Simpang Semanggi', rekor: 'bl_semanggi_rekor', utara: true, titik: daun(),
    PINTAS: { a: 140, b: 330, sekat: 10, lebar: 11 }, menu: { kam: 1566, kart: 1569, ke: 1618, d: 10 },
    FITUR: {
      ramp: [{ s: 405, p: 9, t: 2.6, d: 0, l: 4.2 }, { s: 825, p: 9, t: 2.6, d: -1, l: 4.2 }, { s: 1235, p: 9, t: 2.6, d: 1, l: 4.2 }],
      strip: [{ s: 20, d: 5 }, { s: 195, d: 15 }, { s: 255, d: 15 }, { s: 385, d: 0 }, { s: 640, d: -4 }, { s: 805, d: -1 }, { s: 1215, d: 1 }, { s: 1490, d: -4 }],
      ambil: ambil([[55, -4], [225, 15], [290, -3], [500, 4], [560, -4], [760, 4], [890, -4], [1090, 4], [1190, -4], [1420, 4], [1530, -3]], [95, 360, 710, 965, 1375]),
      kopi: [{ s: 245, d: -4, r: 3.2 }, { s: 675, d: 3.5, r: 3.2 }, { s: 1130, d: -4, r: 3.2 }, { s: 1455, d: 4, r: 3.2 }, { s: 1550, d: -4.5, r: 3 }],
      kucing: [{ s: 1005, sisi: 1 }, { s: 1618, sisi: 1 }], stempel: [{ s: 585, d: -4.2 }, { s: 1320, d: 4.2 }], pensil: [{ s: 925 }] },
    teks: { hantam: 'PAKET JATUH', kenaHantam: 'KETIBAN PAKET!', guling: 'BAN TRUK MENGGELINDING: LOMPAT!', kenaGuling: 'KELINDAS BAN TRUK!', licin: 'LICIN! TUMPAHAN OLI', gerbang: 'GRAND PRIX SEMANGGI', cap: 'COD!' },
    warna: { tepi: '#0b6b48', gerbang: '#0b6b48', cairan: '#23232b' }, moral: [[180, -1], [750, -1], [1010, -1], [1560, -1]],
    papan: [['SALAH KELUAR?\nPUTAR LAGI', 690, '#ffc928', '#1a1a1a'], ['GANJIL GENAP\nMAP GANJIL SAJA', 1060, '#2e66b8', '#fff'], ['MACET ADALAH\nUJIAN KESABARAN', 1500, '#d8453a', '#fff']] };
  // Kamar Mainan di malam hari: kereta mainan memotong lintasan di dua tempat, dan ada terowongan berlampu.
  const MAINAN = { id: 'mainan', nama: 'Kamar Mainan', rekor: 'bl_mainan_rekor', utara: true, malam: true, terowongan: [1245, 1322], rel: [150, 292, -30, 60, 28],
    titik: G.LINTASAN.sudut([[-290, 60], [-290, -190, 70], [-60, -190, 60], [-60, -20, 55], [90, -20, 55], [90, -220, 60], [300, -220, 65], [300, 210, 80], [80, 240, 62], [80, 100, 50], [-110, 100, 50], [-110, 240, 60], [-290, 240, 62]], .72),
    PINTAS: { a: 985, b: 1165, sekat: 10, lebar: 11 }, menu: { kam: 195, kart: 198, ke: 250, d: -10 },
    FITUR: {
      ramp: [{ s: 62, p: 9, t: 2.6, d: 0, l: 4.2 }, { s: 655, p: 9, t: 2.6, d: 0, l: 4.2 }, { s: 1440, p: 9, t: 2.6, d: 0, l: 4.2 }],
      strip: [{ s: 25, d: 5 }, { s: 235, d: 3 }, { s: 635, d: 0 }, { s: 805, d: 4 }, { s: 1035, d: 15 }, { s: 1090, d: 15 }, { s: 1250, d: -3 }, { s: 1420, d: 0 }, { s: 1560, d: -4 }],
      ambil: ambil([[110, -4], [320, 4], [500, -4], [690, 4], [890, 0], [1060, 15], [1120, -4], [1340, 4], [1530, 3]], [150, 390, 770, 1200, 1485]),
      kopi: [{ s: 205, d: 4, r: 3.2 }, { s: 480, d: -4, r: 3.2 }, { s: 1010, d: -3.5, r: 3.4 }, { s: 1225, d: 3.5, r: 3.2 }, { s: 1595, d: 4.5, r: 3 }],
      kucing: [{ s: 250, sisi: -1 }, { s: 1385, sisi: 1 }], stempel: [{ s: 440, d: -4.2 }, { s: 735, d: 4.2 }], pensil: [{ s: 570 }], kereta: [{ s: 854 }, { s: 944 }] },
    teks: { hantam: 'BALOK JATUH', kenaHantam: 'KETIBAN BALOK!', guling: 'KRAYON MENGGELINDING: LOMPAT!', kenaGuling: 'KELINDAS KRAYON!', licin: 'LICIN! SUSU TUMPAH', gerbang: 'GRAND PRIX MAINAN', cap: 'AWAS!' },
    warna: { tepi: '#7a3fd0', gerbang: '#5a2bb0', cairan: '#dfe6f5' }, moral: [[310, -1], [1130, -1], [1545, -1]],
    papan: [['JAM TIDUR\nDILARANG NGEBUT', 520, '#ffc928', '#1a1a1a'], ['AWAS\nKERETA MAINAN', 800, '#d8453a', '#fff'], ['BERESKAN MAINAN\nSEBELUM APEL', 1600, '#2f8f5b', '#fff']] };
  G.SIRKUIT = { MEJA, KEMENKEU, daftar: [MEJA, KEMENKEU, MONAS, GBK, SEMANGGI, MAINAN] };
})(typeof window === 'undefined' ? globalThis : window);
