// PWA: daftarkan pekerja luring dan tawarkan pemasangan. Berkas ini tidak ikut ke tema Blogger.
(function () {
  if (!('serviceWorker' in navigator) || !/^https?:$/.test(location.protocol)) return;
  const lama = !!navigator.serviceWorker.controller; navigator.serviceWorker.register('sw.js').catch(() => { });
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (lama && BL.st === 'menu' && !ONLINE.O.id) { if (!BUMPER.buka) try { sessionStorage.setItem('bl_masuk', '1'); } catch { } location.reload(); }; }); // versi baru langsung dipakai selama masih di menu
  let tawar = null; const b = document.getElementById('pasang');
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); tawar = e; b.hidden = false; }); addEventListener('appinstalled', () => { b.hidden = true; });
  b.onclick = async () => { if (!tawar) return; tawar.prompt(); await tawar.userChoice; tawar = null; b.hidden = true; };
})();
