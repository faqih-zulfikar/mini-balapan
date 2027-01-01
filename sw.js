// Dibuat oleh scripts/pwa.mjs. Jangan diedit langsung.
// Halaman dan skripnya selalu diambil dari satu simpanan yang sama, supaya versi lama dan baru tidak tercampur.
const CACHE = 'balapan-lucu-f6fbd362df', INTI = ["index.html","manifest.webmanifest","js/alat.js","js/arena-kemenkeu.js","js/arena-kota.js","js/arena-mainan.js","js/arena.js","js/bumper.js","js/foto-menu.js","js/karakter.js","js/karier.js","js/kemenkeu.js","js/kontrol.js","js/lacak.js","js/landmark.js","js/lintasan.js","js/main.js","js/online.js","js/panggung.js","js/pasang.js","js/pegawai.js","js/pesan.js","js/raja.js","js/raut.js","js/senjata.js","js/sifat.js","js/sirkuit.js","js/sorot.js","js/suara.js","js/tegak.js","js/three.min.js","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","media/bumper.jpg"];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(INTI.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('balapan-lucu-') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url), akar = new URL('./', self.location).pathname; if (r.method !== 'GET' || u.origin !== location.origin) return;
  const kunci = r.mode === 'navigate' && (u.pathname === akar || u.pathname === akar + 'index.html') ? 'index.html' : r;
  e.respondWith(caches.open(CACHE).then(c => c.match(kunci, { ignoreSearch: true })).then(k => k || fetch(r)));
});
