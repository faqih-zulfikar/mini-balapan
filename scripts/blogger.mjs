// Membangun tema Blogger untuk ss-racing.blogspot.com. Seluruh game ditanam di tema;
// hanya three.js yang diambil dari jsDelivr (versi sama, dikunci dengan sidik SRI).
// Setiap kali game berubah: `node scripts/blogger.mjs`, lalu tempel ulang dist/tema-blogger.xml.
import { readFileSync, writeFileSync, mkdirSync, existsSync, copyFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const akar = join(dirname(fileURLToPath(import.meta.url)), '..'), baca = f => readFileSync(join(akar, f), 'utf8');
{ const k = join(akar, '../18. Ojol Rush/js/kontrol.js'); if (existsSync(k)) copyFileSync(k, join(akar, 'js/kontrol.js')); } // gambar keyboard: satu sumber untuk semua game
const sri = 'sha384-' + createHash('sha384').update(readFileSync(join(akar, 'js/three.min.js'))).digest('base64');
// three.js dimuat lewat elemen skrip biasa: browser boleh membatalkan skrip luar yang ditulis dengan document.write.
let kode = '';
const tubuh = baca('index.html').replace(/<!-- PWA[\s\S]*?<!-- \/PWA -->\s*/g, '').replace(/<script src="(js\/[^"]+)"><\/script>\s*/g, (_, f) => { if (/(bumper|lacak)\.js$/.test(f)) return '<script>' + baca(f) + '</script>'; /* keduanya jalan lebih dulu, tidak menunggu three.js */ if (!f.endsWith('three.min.js')) kode += baca(f) + '\n;'; return ''; }).replace(/media\/bumper\./g, 'https://faqih-zulfikar.github.io/ss-racing/media/bumper.'); // Blogger tidak bisa menyimpan video
const pemuat = `<script>function jalankanGame(){${kode.replace(/<\/script/gi, '<\\/script')}}
(function muat(i){var u=['https://cdn.jsdelivr.net/npm/three@0.149.0/build/three.min.js','https://unpkg.com/three@0.149.0/build/three.min.js'],s=document.createElement('script');
if(!u[i]){document.getElementById('muat').textContent='Gagal memuat. Periksa internet lalu muat ulang halaman.';return}
s.src=u[i];s.integrity='${sri}';s.crossOrigin='anonymous';s.onload=jalankanGame;s.onerror=function(){muat(i+1)};document.head.appendChild(s)})(0);</script>`;
const html = tubuh.replace('</body>', () => pemuat + '</body>');
if (/src="js\//.test(html)) throw new Error('Masih ada berkas js yang belum ditanam');
// Tanda < di-escape agar </script> tidak menutup skrip, dan ]]> dipecah agar CDATA utuh.
const muatan = JSON.stringify(html).replace(/</g, '\\u003c').replace(/]]>/g, ']]\\u003e').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
const tema = `<?xml version="1.0" encoding="UTF-8" ?>
<!DOCTYPE html>
<html b:css='false' b:js='false' b:defaultwidgetversion='2' b:layoutsVersion='3' b:responsive='true' expr:dir='data:blog.languageDirection' lang='id' xmlns='http://www.w3.org/1999/xhtml' xmlns:b='http://www.google.com/2005/gml/b' xmlns:data='http://www.google.com/2005/gml/data' xmlns:expr='http://www.google.com/2005/gml/expr'>
<head>
<meta charset='UTF-8'/>
<meta content='width=device-width, initial-scale=1' name='viewport'/>
<meta content='Sangat Segera Racing: Kalau bisa dipercepat, kenapa diperlambat?! Balap gokart 3D para PNS di meja kerja raksasa, Kompleks Kemenkeu, Monas, GBK, Simpang Semanggi, dan Kamar Mainan. Main sendiri atau bareng teman lewat kode ruang.' name='description'/>
<title>Sangat Segera Racing</title>
<b:skin><![CDATA[
body { margin: 0; font-family: system-ui, sans-serif; background: #2a1a10; color: #fff; }
#muatblog { min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 24px; text-align: center; font-size: 18px; }
#blogger { display: none; }
]]></b:skin>
</head>
<body>
<div id='muatblog'>Memuat Sangat Segera Racing…</div>
<div id='blogger'><b:section id='utama' showaddelement='no'/></div>
<script>
//<![CDATA[
(function () {
  var page = ${muatan};
  function tulis() { document.open(); document.write(page); document.close(); }
  if (document.readyState !== 'loading') tulis(); else document.addEventListener('DOMContentLoaded', tulis);
})();
//]]>
</script>
</body>
</html>
`;
mkdirSync(join(akar, 'dist'), { recursive: true }); writeFileSync(join(akar, 'dist', 'tema-blogger.xml'), tema);
// Halaman uji: isi yang sama tanpa penanda khusus Blogger
writeFileSync(join(akar, 'dist', 'uji-blogger.html'), tema.replace(/<\?xml[^>]*>\s*/, '').replace(/<b:skin><!\[CDATA\[/, '<style>').replace(/\]\]><\/b:skin>/, '</style>').replace(/<b:section[^>]*\/>/, ''));
console.log('dist/tema-blogger.xml siap (' + Math.round(Buffer.byteLength(tema) / 1024) + ' KB)');
