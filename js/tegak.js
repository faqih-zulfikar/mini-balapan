// Di HP dan tablet seluruh game mendatar sejak dibuka (menu dan balapan), mengikuti cara Ojol Rush (folder 18, js/tegak.js):
// layar yang masih tegak langsung diputar isinya; pada ketukan pertama dicoba layar penuh lalu dikunci mendatar.
// Kalau peramban menolak (misalnya iPhone), isi layar tetap diputar sampai HP-nya dimiringkan.
// Kelas pada body: pendek dan sempit untuk layar kecil, mungil untuk HP mendatar. --u = ukuran tombol (1 di HP, sampai 1,4 di tablet).
window.TEGAK = (() => {
  const HP = matchMedia('(pointer:coarse)').matches, wrap = document.getElementById('wrap'), B = document.body.classList; let ukur = null, sibuk = false;
  function pasang() { wrap.classList.toggle('putar', HP && innerHeight > innerWidth); const w = wrap.clientWidth, h = wrap.clientHeight; B.toggle('sempit', w <= 820 && h > 480); B.toggle('pendek', h <= 700); B.toggle('mungil', h <= 480); wrap.style.setProperty('--u', Math.max(.86, Math.min(1.4, Math.min(w, h) / 390)).toFixed(3)); }
  async function kunci() { // harus dipanggil dari ketukan; kalau tidak, peramban menolak dan tampilan tetap memakai putaran
    if (!HP || sibuk) return; sibuk = true; try { const d = document.documentElement; if (!document.fullscreenElement && d.requestFullscreen) await d.requestFullscreen({ navigationUI: 'hide' }); } catch { }
    try { await screen.orientation.lock('landscape'); } catch { } sibuk = false; pasang(); if (ukur) ukur(); }
  addEventListener('resize', pasang); pasang(); if (HP) addEventListener('pointerup', kunci, { once: true });
  return { HP, kunci, dengar(f) { ukur = f; }, get putar() { return wrap.classList.contains('putar'); }, get lebar() { return wrap.clientWidth; }, get tinggi() { return wrap.clientHeight; } };
})();
