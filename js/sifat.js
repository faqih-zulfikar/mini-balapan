// Kemampuan khas tiap pembalap dan misi kecil saat balapan.
(function () {
  // maks: kecepatan puncak. belok: kelincahan. dorong: seberapa jauh terpental saat diseruduk. Sisanya pengali atau nilai pengganti.
  const DASAR = { maks: 1, belok: 1, dorong: 1, isi: 1, petir: 35, drift: 1, trik: 1, angin: 1, salip: .8, licin: 1, pulih: 1, rapat: 1, hemat: 0, perisai: 7, lompat: 7.4, mulai: 1, hadiah: 18, awal: 35, bekal: '', kucing: 0 };
  const CIRI = {
    staf: ['Semangat pagi: nitro awal hampir penuh', { awal: 85 }], ohim: ['Hafal jalan: paling lincah di tikungan, tetapi mudah terpental', { belok: 1.22, dorong: 1.35 }],
    soleh: ['Tahan banting: cepat bangkit setelah celaka', { pulih: 2.2 }], tigo: ['Sinyal kuat: ikut angin lebih kencang', { angin: 1.8 }],
    ria: ['Serba tahu: petir mengisi nitro lebih banyak', { petir: 60 }], profz: ['Berbobot: sulit terpental dan kencang di jalan lurus, kurang lincah', { dorong: .3, maks: 1.015, belok: .9 }],
    yuan: ['Jadwal rapi: Rapat Mendadak hanya sebentar', { rapat: .3, isi: 1.1 }], leva: ['Gaya sempurna: hadiah trik lebih besar', { trik: 1.7 }],
    albert: ['Sudah pengalaman: hampir tidak tergelincir', { licin: .25, dorong: .7 }], zinni: ['Purwarupa: paling kencang, tetapi mudah terpental', { maks: 1.025, dorong: 1.45 }],
    perwita: ['Berbasis data: semua nitro terisi 30% lebih banyak', { isi: 1.3 }], dhoni: ['Pesilat: hadiah serudukan hampir dua kali lipat', { hadiah: 34 }],
    donny: ['Proses mulus: dorongan drift lebih lama', { drift: 1.7 }], mrx: ['Pesan lagi: barang kadang tidak habis dipakai', { hemat: .4 }],
    danang: ['Pelayanan prima: perisai bertahan lebih lama', { perisai: 12 }], azk4: ['Licik: melesat lebih lama saat menyalip', { salip: 1.7 }],
    kabag: ['Punya wewenang: mulai balapan dengan perisai', { bekal: 'perisai' }], insp: ['Disegani: cakaran MPUSakti tidak mempan', { kucing: 1 }],
    bidin: ['Mungil: sangat lincah, sedikit lebih pelan', { belok: 1.28, maks: .99 }], lastri: ['Kaki pegas: lompatannya paling tinggi', { lompat: 10 }],
    togar: ['Suka basah: genangan dan tinta tidak terasa', { licin: 0 }], jalu: ['Bangun paling pagi: dorongan start lebih lama', { mulai: 2.4 }],
    mpus: ['Ilmu keris: nitro cepat terisi, sulit terpental, dan cakaran raksasa tidak mempan, tetapi kurang lincah', { isi: 1.2, dorong: .5, kucing: 1, belok: .9, maks: 1.01 }],
    kecoa: ['Terbang: kebal genangan dan benda menggelinding', {}] };
  const jadi = {}; for (const id in CIRI) jadi[id] = Object.assign({}, DASAR, CIRI[id][1]);
  const MISI = [['cincin', 'Lewati 2 cincin', 2], ['trik', 'Lakukan 2 trik di udara', 2], ['seruduk', 'Seruduk 2 lawan', 2], ['drift', 'Drift 3 kali', 3], ['petir', 'Ambil 3 petir', 3], ['pintas', 'Lewat jalan pintas', 1], ['angin', 'Salip setelah ikut angin', 1], ['kena', 'Kenai lawan dengan barang', 1], ['pimpin', 'Pimpin balapan 10 detik', 10], ['mulus', '20 detik tanpa celaka', 20]];
  const undi = n => { const a = MISI.slice(), o = []; while (o.length < n) o.push(a.splice(Math.random() * a.length | 0, 1)[0]); return o; };
  window.SIFAT = { dari: k => jadi[k.p.id] || DASAR, kata: id => (CIRI[id] || [''])[0], undi, MISI };
})();
