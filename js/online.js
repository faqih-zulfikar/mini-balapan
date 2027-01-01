// Sambungan balapan online: kode ruang, daftar pemain, dan pesan antarpemain lewat server Kota Plat Merah (server/src/gokart.js).
(function () {
  const LOKAL = /^(localhost|127\.0\.0\.1)$/.test(location.hostname), SERVER = LOKAL ? 'ws://localhost:8787' : 'wss://kota-plat-merah.faqihzulfikar.workers.dev', HURUF = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const ALASAN = { 4003: 'Kamu sedang diblokir sementara.', 4004: 'Kode harus 5 huruf atau angka.', 4005: 'Ruang itu tidak ada. Periksa kodenya.', 4006: 'Ruang itu sedang balapan. Coba lagi setelah selesai.', 4009: 'Ruang sudah penuh (4 pemain).', 4010: 'Kode terpakai, coba lagi.' };
  let w = null, denyut = 0, kabar = () => { }; const O = { id: null, kode: '', tuan: null, orang: [], st: 0 };
  const kirim = m => { if (w && w.readyState === 1) w.send(JSON.stringify(m)); };
  function masuk(kode, baru, nama, ulang = 0) {
    putus(); if (location.protocol === 'file:') return kabar({ t: 'putus', s: 'Main bareng hanya bisa dari alamat internetnya: ss-racing.blogspot.com atau faqih-zulfikar.github.io/ss-racing.' }); kode = baru ? Array.from(crypto.getRandomValues(new Uint8Array(5)), b => HURUF[b % 32]).join('') : kode.trim().toUpperCase(); const s = w = new WebSocket(`${SERVER}/gokart?r=${encodeURIComponent(kode)}&d=gokart${baru ? '&baru=1' : ''}`);
    s.onopen = () => { if (s !== w) return s.close(); kirim({ t: 'halo', nm: nama }); denyut = setInterval(() => s.readyState === 1 && s.send('p'), 25000); };
    s.onmessage = e => { if (s !== w || e.data === 'q') return; let m; try { m = JSON.parse(e.data); } catch { return; } if (m.t === 'isi') { O.id = m.id; O.kode = m.kode; LACAK.catat('sambung', { m: 'mabar' }); } if (m.t === 'ruang') { O.tuan = m.tuan; O.orang = m.orang; O.st = m.st; O.sirkuit = m.sirkuit; O.tingkat = m.tingkat; } kabar(m); };
    s.onclose = e => { if (s !== w) return; clearInterval(denyut); w = null; if (e.code === 4010 && ulang < 4) return masuk('', true, nama, ulang + 1); const dulu = O.id; if (!dulu && !ALASAN[e.code]) LACAK.catat('gagalsambung', { m: 'mabar', c: e.code }); O.id = null; O.orang = []; kabar({ t: 'putus', s: ALASAN[e.code] || (dulu ? 'Sambungan ke ruang terputus.' : 'Belum bisa tersambung ke server balapan. Periksa internet, lalu coba lagi.') }); };
  }
  function putus() { clearInterval(denyut); const s = w; w = null; O.id = null; O.orang = []; if (s) s.close(); }
  window.ONLINE = { O, masuk, putus, kirim, dengar(f) { kabar = f; }, get tuanku() { return !!O.id && O.tuan === O.id; } };
})();
