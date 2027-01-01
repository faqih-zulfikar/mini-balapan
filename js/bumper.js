// Bumper pembuka: video singkat sebelum menu. Dimuat sebelum three.js supaya sudah tampil selagi game disiapkan.
// Tombol MASUK SEGERA (atau Enter dan Spasi) menutupnya lalu memperlihatkan menu yang biasa.
// Video dibuat oleh video/alat/rakit.js (window.BUMPER); gambar terakhirnya media/bumper.jpg dipakai bila video tidak bisa diputar.
window.BUMPER = (() => {
  const $ = i => document.getElementById(i), el = $('bumper'), v = $('bVideo'), ok = $('bMasuk'), sb = $('bSuara'), r = { buka: false };
  let lewati = location.hash === '#uji'; try { if (sessionStorage.getItem('bl_masuk')) { lewati = true; sessionStorage.removeItem('bl_masuk'); } } catch { } // baru saja dimuat ulang karena ada versi baru
  if (!el || lewati) { el && el.remove(); return r; }
  r.buka = true; el.hidden = false;
  const tanda = () => { sb.hidden = el.classList.contains('usai'); sb.textContent = v.muted ? '🔇 Nyalakan suara' : '🔊 Matikan suara'; }, usai = () => { el.classList.add('usai'); tanda(); };
  function tutup() {
    if (!r.buka) return; r.buka = false; LACAK.catat('masuk', { dtk: Math.round(v.currentTime || 0), usai: el.classList.contains('usai') ? 1 : 0 }); removeEventListener('keydown', kunci, true); v.pause(); el.classList.add('pergi'); window.SUARA && SUARA.mulai();
    setTimeout(() => { v.removeAttribute('src'); v.load(); el.remove(); }, 380);
  }
  // Tombol lain ditahan supaya menu di baliknya tidak ikut bereaksi.
  function kunci(e) { if (e.ctrlKey || e.metaKey || e.altKey || e.key === 'Tab' || /^F\d/.test(e.key)) return; e.stopImmediatePropagation(); if (e.key !== 'Enter' && e.key !== ' ') return; if (document.activeElement === sb) return; e.preventDefault(); if (!e.repeat) tutup(); }
  addEventListener('keydown', kunci, true); ok.onclick = tutup; v.onended = usai; v.onerror = () => { v.hidden = true; usai(); };
  sb.onclick = () => { v.muted = !v.muted; tanda(); if (v.paused) v.play().catch(() => { }); };
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) { v.hidden = true; usai(); return r; }
  // Peramban biasanya menolak video bersuara sebelum ada ketukan; kalau ditolak, putar tanpa suara.
  v.src = v.dataset.src; v.muted = false; v.play().then(tanda, () => { if (!r.buka || v.error) return; v.muted = true; tanda(); v.play().catch(() => { if (r.buka) { v.hidden = true; usai(); } }); });
  return r;
})();
