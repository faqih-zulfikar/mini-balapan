// Menulis sw.js dengan versi dari isi berkas. GitHub Actions menjalankannya setiap kali tayang, jadi tidak bisa lupa.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const akar = join(dirname(fileURLToPath(import.meta.url)), '..'), isi = d => readdirSync(join(akar, d)).sort().map(f => d + '/' + f);
const berkas = ['index.html', 'manifest.webmanifest', ...isi('js'), ...isi('icons'), 'media/bumper.jpg'], h = createHash('sha256'); for (const f of berkas) h.update(f).update(readFileSync(join(akar, f)));
writeFileSync(join(akar, 'sw.js'), `// Dibuat oleh scripts/pwa.mjs. Jangan diedit langsung.
// Halaman dan skripnya selalu diambil dari satu simpanan yang sama, supaya versi lama dan baru tidak tercampur.
const CACHE = 'balapan-lucu-${h.digest('hex').slice(0, 10)}', INTI = ${JSON.stringify(berkas)};
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(INTI.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('balapan-lucu-') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url), akar = new URL('./', self.location).pathname; if (r.method !== 'GET' || u.origin !== location.origin) return;
  const kunci = r.mode === 'navigate' && (u.pathname === akar || u.pathname === akar + 'index.html') ? 'index.html' : r;
  e.respondWith(caches.open(CACHE).then(c => c.match(kunci, { ignoreSearch: true })).then(k => k || fetch(r)));
});
`); console.log('sw.js siap,', berkas.length, 'berkas');
