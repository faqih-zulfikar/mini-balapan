// Balapan di HP dan tablet selalu mendatar, mengikuti cara Ojol Rush (folder 18, js/tegak.js):
// coba layar penuh lalu kunci mendatar; kalau peramban menolak (misalnya iPhone) dan layar masih tegak, isi layarnya yang diputar.
// Kelas pada body: pendek dan sempit untuk layar kecil, mungil untuk HP mendatar. --u = ukuran tombol (1 di HP, sampai 1,4 di tablet).
window.TEGAK = (() => {
  const HP = matchMedia('(pointer:coarse)').matches, wrap = document.getElementById('wrap'), B = document.body.classList; let mau = false, ukur = null, punya = false;
  function pasang() { wrap.classList.toggle('putar', mau && innerHeight > innerWidth); const w = wrap.clientWidth, h = wrap.clientHeight; B.toggle('sempit', w <= 820 && h > 480); B.toggle('pendek', h <= 700); B.toggle('mungil', h <= 480); wrap.style.setProperty('--u', Math.max(.86, Math.min(1.4, Math.min(w, h) / 390)).toFixed(3)); }
  const segar = () => { pasang(); if (ukur) ukur(); };
  async function kunci() { try { const d = document.documentElement; if (!document.fullscreenElement && d.requestFullscreen) { await d.requestFullscreen({ navigationUI: 'hide' }); punya = true; } } catch { } if (!mau) return lepas(); try { await screen.orientation.lock('landscape'); } catch { } segar(); }
  function lepas() { try { screen.orientation.unlock(); } catch { } if (punya && document.fullscreenElement) document.exitFullscreen().catch(() => { }); punya = false; }
  function mendatar(b, f) { if (f) ukur = f; if (!HP || b === mau) return; mau = b; if (b) kunci(); else lepas(); segar(); }
  addEventListener('resize', pasang); pasang();
  return { HP, mendatar, get lebar() { return wrap.clientWidth; }, get tinggi() { return wrap.clientHeight; } };
})();
