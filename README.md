# Sangat Segera Racing

*Kalau bisa dipercepat, kenapa diperlambat?!* (sebelumnya bernama Balapan Lucu)

Gokart 3D, 3 putaran, 4 pembalap. Buka `index.html` di Chrome atau Edge (tidak perlu dipasang).

- Sirkuit: Meja Kerja PNS, Kompleks Kemenkeu, Monas, Stadion GBK, Simpang Semanggi, Kamar Mainan (rekor masing-masing terpisah).
- Pembalap: 18 tokoh PNS Fight Club, 4 hewan, dan Kun Coro si kecoa terbang (kebal genangan dan benda menggelinding, sedikit lebih lambat).
- Serangan: ambil map bertanda tanya, pakai dengan E. Tahan S lalu E untuk melempar Gumpalan Revisi ke belakang.
- Pesan moral dari PNS Fight Club tampil saat jeda, di hasil balapan, dan di papan tepi lintasan.
- Main Bareng: 2 sampai 4 pemain dengan kode ruang. Hanya dari Blogspot atau http://localhost, tidak dari berkas langsung.

Main langsung: https://faqih-zulfikar.github.io/ss-racing/ (tayang otomatis setiap push ke `main`).

## HP, tablet, dan pemasangan (PWA)

- Alur menu: Mode (Karier, Balapan Bebas, Mabar), Pembalap, lalu Peta Karier, Sirkuit, atau Ruang. Enter untuk lanjut, Esc untuk kembali, panah untuk memilih pembalap.
- Karier: 4 babak, 12 balapan; balapan terakhir tiap babak duel satu lawan satu. Masuk tiga besar untuk lanjut, duel harus menang. Hadiah: pangkat, warna gokart, dan MPUSakti sebagai pembalap. Kemajuan tersimpan di peramban (`bl_karier`).
- Menu dan balapan selalu mendatar sejak game dibuka; layar penuh aktif pada ketukan pertama. Gas jalan sendiri; tahan tepi kiri atau kanan layar untuk belok, tombol lain di kedua sisi. Ketuk tombol barang untuk melempar ke depan, tahan sebentar lalu lepas untuk ke belakang (Gumpalan Revisi).
- Dari alamat GitHub Pages game bisa dipasang dan dimainkan tanpa internet (kecuali Main Bareng). Android, Chrome, dan Edge: tombol Pasang di menu. iPhone dan iPad: Bagikan > Tambahkan ke Layar Utama. Tidak tersedia di Blogspot.
- `sw.js` dibuat oleh `scripts/pwa.mjs` dan dibuat ulang otomatis setiap kali tayang. Jangan diedit langsung.

## Server Main Bareng (tayang sejak 2027-01-01)

Main Bareng hanya diterima dari ss-racing.blogspot.com dan faqih-zulfikar.github.io (`ASAL_GOKART` di `wrangler.jsonc`). Ruangnya ada di `20. Kota Plat Merah/server/src/gokart.js` (satu server dengan Kota Plat Merah dan Ojol Rush). Uji di laptop: di folder server jalankan `npx wrangler dev --port 8787 --var UJI:1`, lalu `node uji/gokart.test.mjs`. Menayangkannya memperbarui server bersama, jadi selalu minta persetujuan dulu.

## Menayangkan di ss-racing.blogspot.com

1. `node scripts/blogger.mjs`
2. Buka `dist/tema-blogger.xml` di Notepad, salin semua isinya.
3. Blogger > ss-racing > Tema > panah di sebelah Sesuaikan > Edit HTML. Hapus semua, tempel, Simpan.

Ulangi setiap kali game berubah. `dist/uji-blogger.html` adalah halaman yang sama untuk dicoba di laptop.

## Berkas

- `js/sirkuit.js`: jalur, letak rintangan, jalan pintas, dan tulisan tiap sirkuit
- `js/lintasan.js`: hitungan kurva lintasan
- `js/arena.js`: lintasan, rintangan, dan suasana Meja Kerja
- `js/arena-kemenkeu.js`: suasana Kompleks Kemenkeu (langit, kota, benda raksasa)
- `js/arena-kota.js`, `js/landmark.js`: suasana Monas, GBK, Semanggi, dan alat bersama sirkuit luar ruang
- `js/senjata.js`: barang serangan; `js/online.js`: sambungan ruang; `js/pesan.js`: pesan moral dan gambarnya
- `js/kemenkeu.js`: bangunan kompleks, disalin dari folder 18 (asalnya folder 20, denah mengikuti foto udara yang diluruskan). Diubah sedikit: gedung utara digeser 6 m ke barat supaya lintasan muat
- `js/pegawai.js`, `js/karakter.js`: pembalap dan gokart
- `js/kontrol.js`: gambar keyboard setelah Mulai ditekan; salinan dari folder 18, labelnya ada di `js/main.js`
- `js/bumper.js`, `media/`: video pembuka sebelum menu. Videonya dibuat dengan `video/alat/rakit.js`; di Blogspot diambil dari GitHub Pages, jadi unggah ke GitHub dulu baru tempel temanya
- `js/lacak.js`: statistik anonim untuk Dasbor Game, bisa dimatikan pemain di menu dan layar jeda
- `js/tegak.js`: layar mendatar dan ukuran tombol sentuh; `js/pasang.js`: pemasangan PWA
- `js/suara.js`: suara dan musik
- `js/main.js`: fisika, lawan, kamera, tampilan, menu
- `js/karier.js`: 12 balapan Karier, cerita, bintang, pangkat, warna gokart; `js/raja.js`: jurus para raja
- `js/sorot.js`: foto momen terbaik setelah finis (pencatatan, sudut kamera, judul, simpan)
- `js/panggung.js`: panggung pemilihan pembalap; `js/foto-menu.js`: foto kartu menu
