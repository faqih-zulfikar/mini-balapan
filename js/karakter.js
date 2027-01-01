// Gokart rakitan alat kantor berpelat merah, pembalap hewan, dan kecoa terbang (tanpa gokart).
(function () {
  const T = THREE, { kotak, gabung, kanvas, tulisan } = ALAT;
  const PEMBALAP = [
    { id: 'bidin', nama: 'Bidin', jenis: 'Hamster', jabatan: 'Staf Arsip', kart: '#e8502e', aksen: '#ffc53d', bulu: '#d99a55', perut: '#fff0d8', syal: '#e02b2b', helm: '#1f6f8b', plat: 'B 1 DIN' },
    { id: 'lastri', nama: 'Lastri', jenis: 'Kelinci', jabatan: 'Bendahara', kart: '#7b4fc9', aksen: '#ff9ec4', bulu: '#f3e3d0', perut: '#ffffff', syal: '#ffcf33', helm: '#d8477f', plat: 'B 4 YAR' },
    { id: 'togar', nama: 'Togar', jenis: 'Kodok', jabatan: 'Humas', kart: '#1aa39a', aksen: '#f5f0e0', bulu: '#67b53c', perut: '#e9f2b0', syal: '#ff7a1a', helm: '#f0f0f0', plat: 'B 3 RITA' },
    { id: 'jalu', nama: 'Jalu', jenis: 'Ayam Jago', jabatan: 'Apel Pagi', kart: '#2f62c9', aksen: '#ffd447', bulu: '#f7f2e8', perut: '#ffffff', syal: '#19b37a', helm: '#c92a2a', plat: 'B 5 UBUH' },
    { id: 'kecoa', nama: 'Kun Coro', jenis: 'Kecoa Terbang', jabatan: 'Penghuni gudang arsip. Kebal genangan dan benda menggelinding', kart: '#8a4a1a', aksen: '#ffc53d', syal: '#2b66b8', plat: 'B 18 CORO', terbang: 1 },
    { id: 'mpus', nama: 'MPUSakti', jenis: 'Kucing Oren', jabatan: 'Penjaga stempel kenaikan pangkat', kart: '#33245c', aksen: '#ffc53d', bulu: '#e8893a', perut: '#fff3e2', syal: '#2b66b8', plat: 'B 1 SAKTI', rahasia: 1 }]; // urutan dipakai server: tambah pembalap hanya di akhir
  PEMBALAP.forEach(p => { p.hewan = 1; }); PEMBALAP.unshift(...PEGAWAI.PEGAWAI); // pegawai dulu, hewan sebagai tambahan
  const bola = (r, a = 20, b = 14) => new T.SphereGeometry(r, a, b), sil = (a, b, h, n = 18) => new T.CylinderGeometry(a, b, h, n);
  const X = Math.PI / 2;
  const catM = new T.MeshStandardMaterial({ vertexColors: true, roughness: .32, metalness: .08, envMapIntensity: 1.1 });
  // Arsiran dua nada seperti gambar Fight Club: sisi terang dan sisi teduh dengan batas tegas.
  const nada = new T.DataTexture(new Uint8Array([104, 104, 104, 150, 255, 255, 255, 255]), 8, 1, T.RedFormat); nada.minFilter = nada.magFilter = T.NearestFilter; nada.needsUpdate = true;
  const toon = o => new T.MeshToonMaterial(Object.assign({ gradientMap: nada, color: '#c4c0bd' }, o)), lembutM = toon({ vertexColors: true });
  const gRoda = gabung([[new T.TorusGeometry(.42, .24, 12, 22), '#23252b', 0, 0, 0, 0, X], [sil(.36, .36, .36), '#e9edf0', 0, 0, 0, 0, 0, X], [sil(.24, .24, .44), '#26d0ce', 0, 0, 0, 0, 0, X], [sil(.1, .1, .5), '#fff', 0, 0, 0, 0, 0, X]]);
  function badan(p) {
    return gabung([
      [kotak(1.9, .42, 3.5, .2), p.kart, 0, .55, .05], [kotak(1.25, .5, 1.4, .24), p.kart, 0, .82, 1.15, .14], [kotak(.5, .12, 1.3, .05), p.aksen, 0, 1.08, 1.12, .14],
      [kotak(2.3, .26, .45, .12), p.aksen, 0, .5, 1.95], [kotak(.5, .55, 1.5, .22), p.kart, -1.05, .72, -.1], [kotak(.5, .55, 1.5, .22), p.kart, 1.05, .72, -.1],
      [kotak(.52, .1, 1.1, .04), p.aksen, -1.05, 1, -.1], [kotak(.52, .1, 1.1, .04), p.aksen, 1.05, 1, -.1],
      [kotak(1.3, .62, .3, .14), '#2b2f3a', 0, 1, -.98, -.15], [kotak(1.7, .62, .7, .18), '#434955', 0, .85, -1.45],
      [kotak(2.3, .22, .35, .1), '#d5dae0', 0, .5, -1.95], [kotak(.14, .4, .3, .05), '#2b2f3a', -.95, 1.1, -1.7], [kotak(.14, .4, .3, .05), '#2b2f3a', .95, 1.1, -1.7],
      // sayap belakang dari penggaris kayu
      [kotak(2.7, .13, .6, .05), '#f0b24a', 0, 1.32, -1.8, .18], ...[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map(i => [new T.BoxGeometry(.04, .03, i % 5 ? .2 : .36), '#4a2d10', i * .23, 1.38, -1.96, .18]),
      [sil(.2, .25, .6), '#c9ced6', -.72, .62, -1.95, X], [sil(.2, .25, .6), '#c9ced6', .72, .62, -1.95, X], [sil(.14, .14, .62), '#111', -.72, .62, -1.97, X], [sil(.14, .14, .62), '#111', .72, .62, -1.97, X],
      [bola(.17), '#fff6c8', -.75, .68, 2.05], [bola(.17), '#fff6c8', .75, .68, 2.05], [new T.TorusGeometry(.3, .06, 8, 18), '#222', 0, 1.46, .64, -.6],
      [kotak(.34, .16, .08, .04), '#ff3131', -.85, .78, -1.83], [kotak(.34, .16, .08, .04), '#ff3131', .85, .78, -1.83],
      [sil(.07, .07, 2.5), '#555', 0, .45, 1.2, 0, 0, X], [sil(.07, .07, 2.5), '#555', 0, .5, -1.2, 0, 0, X]]);
  }
  function orang(p) {
    if (p.manusia) return PEGAWAI.orang(p).map(q => q.length ? gabung(q) : null);
    const b = [[bola(.56), p.bulu, 0, 1.45, -.3, 0, 0, 0, [1, 1.1, .9]], [bola(.42), p.perut, 0, 1.42, -.02, 0, 0, 0, [1, 1.1, .8]],
      [bola(.17), p.bulu, -.38, 1.5, .4], [bola(.17), p.bulu, .38, 1.5, .4], [sil(.13, .15, .75), p.bulu, -.45, 1.55, .08, 1.35], [sil(.13, .15, .75), p.bulu, .45, 1.55, .08, 1.35]];
    const k = [[bola(.62, 24, 18), p.bulu, 0, 0, 0, 0, 0, 0, [1.08, .95, 1]]];
    const helm = () => k.push([new T.SphereGeometry(.68, 24, 12, 0, 6.283, 0, 1.45), p.helm, 0, .1, -.06, -.16], [new T.TorusGeometry(.66, .05, 8, 28), p.aksen, 0, .18, -.05, X - .16], [kotak(.18, .06, 1.05, .03), p.aksen, 0, .78, -.1, -.12],
      [new T.TorusGeometry(.17, .05, 8, 16), '#3a2a1c', -.2, .5, .45, -.7], [new T.TorusGeometry(.17, .05, 8, 16), '#3a2a1c', .2, .5, .45, -.7], [sil(.15, .15, .05), '#8fe6ff', -.2, .5, .45, .87], [sil(.15, .15, .05), '#8fe6ff', .2, .5, .45, .87]);
    if (p.id === 'bidin') { helm(); k.push([bola(.3), p.perut, -.26, -.2, .42], [bola(.3), p.perut, .26, -.2, .42], [bola(.08), '#e0607a', 0, -.04, .68], [kotak(.16, .14, .05, .02), '#fff', 0, -.34, .68]);
      for (const s of [-1, 1]) k.push([bola(.26), p.bulu, s * .58, .5, -.1, 0, 0, 0, [1, 1, .45]], [bola(.18), '#f2a0a0', s * .58, .5, -.02, 0, 0, 0, [1, 1, .45]]); b.push([bola(.14), p.bulu, 0, 1.2, -.9]); }
    if (p.id === 'lastri') { helm(); k.push([bola(.2), '#fff', -.12, -.22, .5], [bola(.2), '#fff', .12, -.22, .5], [bola(.07), '#ff7d9c', 0, -.1, .66], [kotak(.18, .18, .05, .02), '#fff', 0, -.38, .62]);
      for (const s of [-1, 1]) k.push([bola(.2, 16, 14), p.bulu, s * .3, 1.15, -.1, -.1, 0, -s * .18, [1, 3.4, .55]], [bola(.12, 12, 12), '#ffb3c7', s * .31, 1.15, 0, -.1, 0, -s * .18, [1, 3.9, .5]]); b.push([bola(.25), '#fff', 0, 1.2, -.85]); }
    if (p.id === 'togar') { helm(); for (const s of [-1, 1]) { k.push([bola(.26), p.bulu, s * .36, .5, .22]); k.push([bola(.1), '#f08a7a', s * .5, -.12, .4]); } k.push([bola(.48), p.perut, 0, -.22, .2, 0, 0, 0, [1.15, .6, 1]]); }
    if (p.id === 'jalu') { helm(); k.push([new T.ConeGeometry(.2, .5, 14), '#ffb01f', 0, -.08, .78, X], [bola(.13), '#e02b2b', -.09, -.32, .6, 0, 0, 0, [.8, 1.4, .7]], [bola(.13), '#e02b2b', .09, -.32, .6, 0, 0, 0, [.8, 1.4, .7]]);
      for (let i = 0; i < 4; i++) k.push([bola(.2), '#e8242b', 0, .9 - i * .06, .28 - i * .26, 0, 0, 0, [.5, 1.3, .9]]); ['#1d8f6a', '#e8502e', '#ffc53d', '#2f62c9', '#7b4fc9'].forEach((w, i) => b.push([bola(.16), w, (i - 2) * .17, 1.75, -1.05, .7, 0, -(i - 2) * .25, [.7, 3.4, .5]])); }
    if (p.id === 'mpus') return mpus(p, b, k);
    return [gabung(b), gabung(k)];
  }
  // MPUSakti: kucing oren berikat kepala batik. Tangan kanannya (dibuat terpisah) memegang keris bercahaya biru.
  function mpus(p, b, k) {
    const tua = '#b9541c', put = p.perut, kd = []; b.splice(2, 4, [bola(.17), put, .38, 1.5, .4], [sil(.13, .16, .75), p.bulu, .45, 1.55, .08, 1.35]); for (let i = 0; i < 3; i++) b.push([new T.TorusGeometry(.5 - i * .03, .05, 6, 24, 3.6), tua, 0, 1.75 - i * .26, -.33, X, 0, 2.65 + Math.PI, [1, .95, 1]]);
    const ekor = new T.CatmullRomCurve3([[0, 1.1, -.8], [.5, 1.2, -1.5], [.75, 2, -1.75], [.45, 2.75, -1.6], [.75, 3.2, -1.5]].map(q => new T.Vector3(...q))); b.push([new T.TubeGeometry(ekor, 26, .15, 10), p.bulu], [bola(.2), put, .75, 3.22, -1.5]); for (const t of [.3, .5, .7, .86]) { const q = ekor.getPoint(t); b.push([bola(.175, 14, 10), tua, q.x, q.y, q.z, 0, 0, 0, [1, .5, 1]]); }
    k[0] = [bola(.66, 30, 22), p.bulu, 0, 0, 0, 0, 0, 0, [1.14, .96, 1]];
    for (const s of [-1, 1]) { k.push([new T.ConeGeometry(.25, .5, 16), p.bulu, s * .43, .66, -.05, -.1, 0, -s * .34, [1, 1, .6]], [bola(.23, 16, 12), put, s * .15, -.24, .5, 0, 0, 0, [1, .8, .8]], [new T.ConeGeometry(.16, .4, 10), put, s * .68, -.22, .08, 0, 0, -s * 2, [1, 1, .6]], [new T.ConeGeometry(.13, .34, 10), p.bulu, s * .72, -.03, .02, 0, 0, -s * 1.7, [1, 1, .6]]); kd.push([new T.ConeGeometry(.15, .34, 14), '#f5a79a', s * .42, .66, .07, -.1, 0, -s * .34, [1, 1, .45]]);
      for (let i = 0; i < 3; i++) kd.push([sil(.012, .016, .8, 5), '#ffffff', s * .62, -.14 - i * .09, .5, 0, s * -.3, X + s * (i - 1) * -.16]); for (let i = 0; i < 2; i++) kd.push([bola(.15, 12, 8), tua, s * .66, .16 - i * .2, .18, 0, s * .3, 0, [.35, .3, 1.1]]); }
    k.push([bola(.16), put, 0, -.37, .44]); kd.push([bola(.085), '#ef7c86', 0, -.1, .7, 0, 0, 0, [1.25, .8, .8]]);
    k.push([new T.TorusGeometry(.63, .13, 10, 34), '#3a2413', 0, .36, -.02, X - .12, 0, 0, [1.08, 1, 1.15]], [bola(.15), '#3a2413', 0, .42, -.72], [new T.ConeGeometry(.12, .5, 10), '#3a2413', .17, .26, -.84, .5, 0, 2.6, [1, 1, .5]], [new T.ConeGeometry(.12, .5, 10), '#3a2413', -.17, .26, -.84, .5, 0, -2.6, [1, 1, .5]]); // ikat kepala batik
    for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283; kd.push([new T.OctahedronGeometry(.055), '#ffc53d', Math.sin(a) * .8, .37 - Math.cos(a) * .09, Math.cos(a) * .75 - .02, 0, a, 0]); } kd.push([new T.OctahedronGeometry(.11), '#4ab4ff', 0, .33, .79, 0, 0, 0, [1, 1.2, .6]]);
    return [gabung(b), gabung(k), null, gabung(kd)];
  }
  // Keris berlekuk di tangan kanan; cahaya birunya dari bahan yang menyala dan selubung halus, tanpa lampu tambahan.
  function buatKeris(p) {
    const g = new T.Group(), kr = new T.Group(), sh = new T.Shape(), kiri = [], n = 44; g.position.set(-.5, 1.78, -.15); for (let i = 0; i <= n; i++) { const t = i / n, x = Math.sin(t * 22) * .085 * (1 - t * .35), l = .15 * Math.pow(1 - t, .6) + .008; kiri.push([x - l, t * 1.9]); i ? sh.lineTo(x + l, t * 1.9) : sh.moveTo(x + l, 0); } kiri.reverse().forEach(q => sh.lineTo(...q));
    const gb = new T.ExtrudeGeometry(sh, { depth: .05, bevelEnabled: false }).translate(0, 0, -.025), mB = new T.MeshBasicMaterial({ color: new T.Color('#2a8cff').multiplyScalar(2.6) }), bl = new T.Mesh(gb, mB); bl.position.y = .22; kr.add(bl);
    const au = new T.Mesh(new T.PlaneGeometry(1.5, 3.1), new T.MeshBasicMaterial({ color: '#2a8cff', transparent: true, opacity: .55, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide, map: kanvas(64, 128, c => { const q = c.createRadialGradient(32, 32, 2, 32, 32, 31); q.addColorStop(0, '#fff'); q.addColorStop(.35, '#777'); q.addColorStop(1, '#000'); c.fillStyle = q; c.setTransform(1, 0, 0, 2, 0, 0); c.fillRect(0, 0, 64, 64); }) })); au.position.y = 1.1; kr.add(au);
    const gg = gabung([[kotak(.5, .1, .16, .04), '#ffc53d', 0, .2, 0], [sil(.07, .09, .42), '#6b3a1c', 0, -.04, 0, 0, 0, .12], [bola(.12), '#6b3a1c', .03, -.27, .04]]); kr.add(new T.Mesh(gg, catM));
    const ar = gabung([[sil(.14, .17, .72), p.bulu, -.18, .2, .1, .3, 0, .5], [bola(.2), p.perut, -.36, .5, .22], [new T.TorusGeometry(.17, .05, 8, 18), '#ffc53d', -.28, .37, .17, X + .3, .5, 0]]), am = new T.Mesh(ar, lembutM); am.castShadow = true; g.add(am, garis(ar, .035)); kr.position.set(-.36, .56, .24); kr.rotation.set(.16, 0, .2); g.add(kr);
    return { g, kr, au, mB };
  }
  // Garis tepi tebal seperti gambar Fight Club: kulit luar gelap yang hanya terlihat dari sisi belakang.
  const mGaris = new T.MeshBasicMaterial({ color: '#1a110b', side: T.BackSide });
  function garis(geo, tebal) { const g = new T.BufferGeometry(), p = geo.attributes.position, n = geo.attributes.normal, a = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { a[i * 3] = p.getX(i) + n.getX(i) * tebal; a[i * 3 + 1] = p.getY(i) + n.getY(i) * tebal; a[i * 3 + 2] = p.getZ(i) + n.getZ(i) * tebal; } g.setAttribute('position', new T.BufferAttribute(a, 3)); g.setIndex(geo.index); return new T.Mesh(g, mGaris); }
  function kecoa(p) { // badan, kepala, rincian badan, rincian kepala, dan sayap
    const c1 = '#7d3f14', c2 = '#a65a20', c3 = '#5a2b0c', b = [[bola(.72, 30, 20), c1, 0, .1, -.35, -.08, 0, 0, [.95, .6, 1.95]], [bola(.66, 26, 18), c2, 0, .3, .75, .1, 0, 0, [1.05, .62, .85]]], bd = [], k = [[bola(.5, 26, 18), c2, 0, 0, 0, 0, 0, 0, [1.08, .95, .9]]], kd = [];
    for (let i = 0; i < 5; i++) bd.push([new T.TorusGeometry(.66 - i * .07, .035, 6, 26), c3, 0, .09, -.35 - i * .24, 0, 0, 0, [1, .62, 1]]); bd.push([bola(.3), '#f0c98a', 0, .58, .8, .2, 0, 0, [1.3, .3, .8]]);
    const kaki = (x, z, a) => { const c = new T.CatmullRomCurve3([[x * .5, -.1, z], [x * 1.15, -.15, z + a * .2], [x * 1.3, -.7, z + a * .5], [x * 1.45, -.95, z + a * .75]].map(q => new T.Vector3(...q))); b.push([new T.TubeGeometry(c, 12, .065, 7), c3]); }; for (const s of [-1, 1]) { kaki(s, .7, .5); kaki(s, 0, -.1); kaki(s, -.7, -.7); }
    for (const s of [-1, 1]) { kd.push([new T.TubeGeometry(new T.CatmullRomCurve3([[s * .14, .4, .1], [s * .4, 1, .3], [s * .9, 1.25, .2], [s * 1.3, 1.1, -.3]].map(q => new T.Vector3(...q))), 20, .032, 6), c3]); }
    k.push([sil(.33, .36, .32, 20), '#17171b', 0, .5, -.06, -.12]); // peci
    return [gabung(b), gabung(k), gabung(bd), gabung(kd)];
  }
  function buatKecoa(p, dalam, tambah) {
    const naik = new T.Group(); naik.position.y = 1.5; dalam.add(naik); const [b, k, bd, kd] = kecoa(p), isi = (g, m, o = naik) => { const q = new T.Mesh(g, m); q.castShadow = true; o.add(q); return q; }; isi(b, catM); naik.add(garis(b, .035)); isi(bd, catM);
    const kepala = new T.Group(); kepala.position.set(0, .55, 1.45); naik.add(kepala); isi(k, lembutM, kepala); kepala.add(garis(k, .032)); isi(kd, lembutM, kepala);
    const mS = new T.MeshStandardMaterial({ color: '#ffd9a0', transparent: true, opacity: .5, side: T.DoubleSide, roughness: .2, emissive: '#7a4a10', emissiveIntensity: .25, depthWrite: false }), sh = new T.Shape(); sh.moveTo(0, 0); sh.bezierCurveTo(.5, .9, 2.4, 1, 2.9, .1); sh.bezierCurveTo(2.7, -.7, .9, -.9, 0, 0);
    const gS = new T.ShapeGeometry(sh, 10).rotateX(-X), gP = gabung([[bola(.5, 20, 14), '#93501d', 0, 0, -.85, 0, 0, 0, [.72, .2, 2]]]), sayap = [];
    for (const s of [-1, 1]) { const a = new T.Group(); a.position.set(s * .28, .62, .35); const m = new T.Mesh(gS, mS); m.scale.x = s; m.rotation.y = s * .25; a.add(m); naik.add(a); sayap.push({ a, s }); const e = new T.Group(); e.position.set(s * .25, .55, .45); e.rotation.set(.35, s * -.75, 0); isi(gP, catM, e); e.add(garis(gP, .03)); naik.add(e); }
    return { kepala, sayap, naik };
  }
  // Kun Coro wujud sakti (khusus Karier): tegak saat bersiap dan menang, rebah meluncur saat balapan; berzirah tembaga bergaris emas, berpeci dengan antena panjang, sayap emas bagai jubah, dan bersarung.
  const PV = 1.7;
  function buatSakti(p, dalam) {
    const naik = new T.Group(); naik.position.y = .15; dalam.add(naik); const sosok = new T.Group(); sosok.position.y = PV; naik.add(sosok); const rangka = new T.Group(); rangka.position.y = -PV; sosok.add(rangka); // sosok berputar di pinggang
    const c1 = '#9c4f1b', c2 = '#c8722a', c3 = '#4a230b', E = '#ffc53d', b = [], bd = [], k = [], kd = [], V = a => new T.Vector3(...a), btg = (o, a, e, r0, r1, w) => { a = V(a); e = V(e); const d = e.clone().sub(a), l = d.length(); o.push([sil(r1, r0, l).applyQuaternion(new T.Quaternion().setFromUnitVectors(V([0, 1, 0]), d.normalize())), w, (a.x + e.x) / 2, (a.y + e.y) / 2, (a.z + e.z) / 2]); };
    b.push([bola(.6, 28, 20), c1, 0, 2.12, 0, .1, 0, 0, [1.12, .95, .8]], [bola(.47, 24, 18), c2, 0, 1.62, .02, 0, 0, 0, [1, .95, .8]], [kotak(.92, .52, .3, .14), c2, 0, 2.22, .36, -.14], [kotak(.5, .3, .2, .09), c1, 0, 1.86, .36, .06]);
    b.push([sil(.46, .6, .72, 26), '#1f4f8f', 0, 1.08, 0], [new T.TorusGeometry(.47, .08, 8, 28), E, 0, 1.43, 0, X]); for (const y of [.82, 1.04, 1.26]) bd.push([new T.TorusGeometry(.575 - (y - .8) * .2, .022, 6, 30), '#e8f0ff', 0, y, 0, X]); for (let i = 0; i < 10; i++) { const a = i * .6283; bd.push([kotak(.035, .7, .03, .01, 1), i % 2 ? '#e8f0ff' : '#d8392f', Math.sin(a) * .545, 1.08, Math.cos(a) * .545, -Math.cos(a) * .19, 0, Math.sin(a) * .19]); } // sarung kotak-kotak
    for (let i = 0; i < 3; i++) bd.push([new T.TorusGeometry(.44 - i * .015, .024, 6, 26, 2.6), E, 0, 1.86 - i * .15, .03, X, 0, .27, [1.03, .82, 1]]); bd.push([new T.OctahedronGeometry(.13), '#ffe28a', 0, 2.24, .55, 0, 0, 0, [1, 1.3, .6]]);
    const sikap = [0, 1].map(lc => { const B = b.slice(), BD = bd.slice(), q = new T.Group(); anggota(B, BD, lc); isiM(gabung(B), catM, q, .035); isiM(gabung(BD), catM, q); q.visible = !lc; rangka.add(q); return q; });
    function anggota(b, bd, lc) { for (const s of [-1, 1]) { b.push([bola(.33, 20, 14), c1, s * .76, 2.42, -.02, 0, 0, s * -.3, [1.1, .8, 1]], [new T.ConeGeometry(.13, .46, 12), c3, s * 1.06, 2.66, -.05, 0, 0, s * -.95]); bd.push([new T.TorusGeometry(.33, .04, 8, 24), E, s * .78, 2.36, -.02, X, s * .3, 0]);
      if (lc) { // tangan rapat ke belakang, kaki lurus dengan satu lutut sedikit ditekuk
        btg(b, [s * .76, 2.32, 0], [s * 1.08, 1.74, -.2], .17, .15, c2); btg(b, [s * 1.08, 1.74, -.2], [s * 1.02, 1.12, -.3], .14, .17, c1); b.push([bola(.17), c2, s * 1.08, 1.74, -.2], [bola(.21), c3, s * 1.01, 1.02, -.3]); bd.push([new T.TorusGeometry(.165, .035, 8, 18), E, s * 1.03, 1.25, -.28, X, 0, 0]); btg(b, [s * .5, 1.72, .22], [s * .6, 1.2, .46], .06, .045, c3);
        const [l, t] = s < 0 ? [[s * .3, .34, .26], [s * .27, -.22, -.16]] : [[s * .25, .26, 0], [s * .2, -.5, -.1]]; btg(b, [s * .25, .9, 0], l, .2, .16, c2); btg(b, l, t, .17, .12, c1); b.push([kotak(.24, .5, .2, .09), c3, t[0], t[1] - .2, t[2] - .03, .14]); bd.push([bola(.12), E, l[0], l[1], l[2] + .14]); continue; }
      btg(b, [s * .76, 2.32, 0], [s * 1.02, 1.82, -.1], .17, .15, c2); btg(b, [s * 1.02, 1.82, -.1], [s * .66, 1.5, .34], .14, .17, c1); b.push([bola(.17), c2, s * 1.02, 1.82, -.1], [bola(.2), c3, s * .62, 1.46, .38]); bd.push([new T.TorusGeometry(.165, .035, 8, 18), E, s * .74, 1.57, .25, .9, s * -.9, 0]); // bertolak pinggang
      btg(b, [s * .5, 1.72, .22], [s * .86, 1.28, .62], .06, .045, c3); // kaki serangga kecil di pinggang
      btg(b, [s * .25, .9, 0], [s * .34, .5, .22], .2, .16, c2); btg(b, [s * .34, .5, .22], [s * .3, -.05, -.2], .17, .12, c1); b.push([kotak(.26, .2, .5, .09), c3, s * .3, -.12, -.1, .5]); bd.push([bola(.12), E, s * .34, .52, .34]); } }
    const leher = new T.Group(); leher.position.set(0, 2.66, .08); rangka.add(leher); const kepala = new T.Group(); kepala.position.set(0, .36, .04); leher.add(kepala); k.push([bola(.5, 28, 20), c2, 0, 0, 0, 0, 0, 0, [1.06, .97, .9]], [sil(.34, .38, .34, 24), '#17171b', 0, .5, -.06, -.12]); kd.push([new T.TorusGeometry(.385, .035, 8, 28), E, 0, .38, -.04, X - .12], [new T.OctahedronGeometry(.09), '#ffe28a', 0, .5, .33]);
    for (const s of [-1, 1]) { k.push([new T.ConeGeometry(.12, .5, 12), c1, s * .5, -.06, -.05, -.5, 0, s * -2, [1, 1, .6]]); kd.push([new T.TubeGeometry(new T.CatmullRomCurve3([[s * .16, .42, .1], [s * .32, .95, -.1], [s * .5, 1.15, -.8], [s * .72, .95, -1.6], [s * .8, .45, -2.3]].map(V)), 30, .038, 7), c3], [bola(.07), E, s * .8, .45, -2.3]); }
    isiM(gabung(k), lembutM, kepala, .032); isiM(gabung(kd), lembutM, kepala);
    const mS = new T.MeshBasicMaterial({ color: new T.Color('#ffb52e').multiplyScalar(1.25), transparent: true, opacity: .5, side: T.DoubleSide, depthWrite: false }), mU = new T.LineBasicMaterial({ color: '#fff0b8', transparent: true, opacity: .8 }), sayap = []; for (const [pj, tb, ry, rx, y] of [[3, 1, .75, .25, 2.5], [2.4, .8, 1.15, -.5, 2.15]]) { const sh = new T.Shape(); sh.moveTo(0, 0); sh.bezierCurveTo(pj * .15, tb, pj * .8, tb * 1.05, pj, .05); sh.bezierCurveTo(pj * .9, -tb * .75, pj * .3, -tb * .85, 0, 0); const gS = new T.ShapeGeometry(sh, 14).rotateX(-X), ur = new T.BufferGeometry().setFromPoints([-.5, -.2, .15, .5].flatMap(q => Array.from({ length: 8 }, (_, i) => [i, i + 1].map(j => new T.Vector3(j / 8 * pj * .88, .01, -q * tb * Math.sin(j / 8 * 2.6) * .9))).flat()));
      for (const s of [-1, 1]) { const a = new T.Group(); a.position.set(s * .2, y, -.42); const m = new T.Group(); m.add(new T.Mesh(gS, mS), new T.LineSegments(ur, mU)); m.scale.x = s; m.rotation.set(rx, s * ry, 0, 'YXZ'); a.add(m); rangka.add(a); sayap.push({ a, s }); } }
    const mR = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide, uniforms: { t: { value: 0 }, a: { value: 0 } }, vertexShader: 'varying vec3 n,v,p;void main(){vec4 m=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-m.xyz;p=position;gl_Position=projectionMatrix*m;}',
      fragmentShader: 'varying vec3 n,v,p;uniform float t,a;void main(){float x=1.-abs(dot(normalize(n),normalize(v))),f=pow(x,1.5)*(1.-smoothstep(.6,.97,x))*1.9,s=atan(p.y,p.x),g=.55+.45*sin(s*9.+sin(p.z*3.+t*16.)*1.3)*sin(s*5.-t*7.+p.z*2.);float e=smoothstep(-1.,-.15,p.z);gl_FragColor=vec4(mix(vec3(1.,.38,.05),vec3(1.,.8,.3),e)*f*g*e*a*1.05,1.);}' });
    const aura = new T.Mesh(new T.SphereGeometry(1, 36, 24), mR); aura.scale.set(1.55, 1.15, 3.1); aura.position.set(0, 1.75, -.55); aura.visible = false; naik.add(aura); // selubung angin: runcing di depan, memudar ke belakang
    const S = { kepala, sayap, naik, sakti: 1, amp: .2, dasar: .22, u: 0, p: 0, g: 0, n: 0, r: 0, z: 0,
      atur() { const m = S.g > 0 ? 1 - S.g : 0; sosok.rotation.set(S.p, S.z, S.r + m * m * (3 - 2 * m) * 6.2832, 'ZXY'); leher.rotation.x = S.p > 0 ? -S.p * .86 : .35 * Math.min(1, -S.p); sikap[0].visible = S.u < .4; sikap[1].visible = !sikap[0].visible; S.dasar = .22 - S.u * .62; aura.visible = S.n > .02; mR.uniforms.a.value = S.n; },
      // u: 0 tegak, 1 meluncur; nitro: lebih rebah, aura penuh, dan berguling sekali; kena: telentang seperti kecoa terbalik
      gaya(dt, w, u, nitro, kena, miring) { const h = Math.min(1, dt * 7); if (nitro && !S.ln && u && !kena) S.g = 1; S.ln = nitro; S.g = Math.max(0, S.g - dt / .6); S.u += ((kena ? 1 : u) - S.u) * h; S.p += ((kena ? -1.3 : u * (nitro ? 1.42 : 1.2) + Math.sin(w * 2.1) * .03) - S.p) * Math.min(1, dt * (kena ? 12 : 6)); S.z = kena ? Math.sin(w * 26) * .2 : S.z * (1 - h); S.r += ((miring || 0) * 2.2 - S.r) * h; S.n += ((u && !kena ? nitro ? 1 : .1 : 0) - S.n) * h; mR.uniforms.t.value = w; S.atur(); },
      simpan() { return [S.u, S.p, S.g, S.n, S.r, S.z]; }, pasang(a) { [S.u, S.p, S.g, S.n, S.r, S.z] = a; S.atur(); } }; return S;
  }
  const isiM = (g, m, o, t) => { const q = new T.Mesh(g, m); q.castShadow = true; o.add(q); if (t) o.add(garis(g, t)); return q; };
  function buat(p) {
    const g = new T.Group(), isi = new T.Group(); g.add(isi); // g = posisi di lintasan, isi = miring dan trik
    const poros = new T.Group(); poros.position.y = .9; isi.add(poros); const dalam = new T.Group(); dalam.position.y = -.9; poros.add(dalam);
    const tambah = (geo, m, x = 0, y = 0, z = 0) => { const o = new T.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = true; dalam.add(o); return o; };
    let kepala, terbang = null; const tubuh = []; // tubuh: bagian yang disembunyikan saat kamera FPV
    if (p.terbang) { terbang = p.sakti ? buatSakti(p, dalam) : buatKecoa(p, dalam, tambah); kepala = terbang.kepala; }
    else {
      const gK = badan(p), [gb, gk, gbd, gkd, kain] = orang(p); const n0 = dalam.children.length; if (kain) { tambah(kain, toon({ map: PEGAWAI.batik(p) })); dalam.add(garis(kain, .05)); } const n1 = dalam.children.length; tambah(gK, catM); dalam.add(garis(gK, .03)); tambah(gb, lembutM); dalam.add(garis(gb, p.manusia ? .05 : .036)); if (gbd) tambah(gbd, lembutM); if (p.manusia) tubuh.push(...dalam.children.slice(n0, n1), ...dalam.children.slice(n1 + 2));
      kepala = new T.Group(); kepala.position.set(0, p.manusia ? p.atas + .52 : 2.28, -.2); dalam.add(kepala); for (const q of [gk, gkd]) if (q) { const m = new T.Mesh(q, lembutM); m.castShadow = true; kepala.add(m); } kepala.add(garis(gk, p.manusia ? .055 : .035));
    }
    const roda = [[-1.2, .6, 1.25], [1.2, .6, 1.25], [-1.25, .64, -1.25], [1.25, .64, -1.25]].map((r, i) => { const a = new T.Group(); a.position.set(...r); const o = new T.Mesh(gRoda, catM); o.castShadow = true; if (i > 1) o.scale.set(1.25, 1.06, 1.06); a.add(o); if (!terbang) dalam.add(a); return { a, o }; });
    const plat = new T.Mesh(new T.PlaneGeometry(.95, .36), new T.MeshStandardMaterial({ map: tulisan(p.plat, { w: 256, h: 96, latar: '#c4161c', warna: '#fff', ukuran: 56, tepi: '#fff' }), roughness: .5 })); plat.position.set(0, .93, -1.84); plat.rotation.y = Math.PI; if (terbang) plat.position.set(0, 1.2, -2); if (!p.sakti) dalam.add(plat);
    if (p.cap) { const [s, w] = p.cap, c = new T.Mesh(new T.PlaneGeometry(.92, .46), new T.MeshBasicMaterial({ transparent: true, depthWrite: false, map: kanvas(256, 128, x => { x.font = '900 100px Arial Black,Arial'; while (x.measureText(s).width > 236) x.font = '900 ' + (parseInt(x.font.split(' ')[1]) - 4) + 'px Arial Black,Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = w; x.fillText(s, 128, 68); }) })); c.position.set(0, p.atas - .46, -.775); c.rotation.y = Math.PI; dalam.add(c); tubuh.push(c); } // tulisan punggung
    const mS = new T.MeshStandardMaterial({ color: new T.Color(p.syal || '#fff').multiplyScalar(.78), roughness: .9 }), syal = []; let induk = dalam;
    const leher = new T.Mesh(new T.TorusGeometry(.38, .14, 10, 20), mS); leher.rotation.x = X; leher.position.set(0, 1.86, -.25); if (terbang) { leher.position.set(0, 1.95, 1.15); leher.rotation.x = 0; } if (!p.manusia && !p.sakti) { dalam.add(leher); tubuh.push(leher); } // pegawai memakai kerah, bukan syal
    if (!p.manusia && !p.sakti) for (let i = 0; i < 6; i++) { const q = new T.Group(); q.position.set(i ? 0 : .22, i ? 0 : terbang ? 2.35 : 1.9, i ? -.36 : terbang ? .9 : -.55); const m = new T.Mesh(kotak(.42 - i * .02, .07, .42, .03, 1), mS); m.position.z = -.18; m.castShadow = true; q.add(m); induk.add(q); induk = q; syal.push(q); if (!i) tubuh.push(q); }
    const mA = new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .9, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false });
    const gA = new T.ConeGeometry(.24, 2.2, 14, 1, true); gA.translate(0, 1.1, 0); gA.rotateX(-X);
    const api = [-.72, .72].map(x => { const a = new T.Mesh(gA, mA); a.position.set(terbang ? x * .5 : x, terbang ? 1.5 : .62, -2.2); if (p.sakti) a.position.set(x * .36, 1.25, -2.2); dalam.add(a); const b = new T.Mesh(gA, mA.clone()); b.scale.set(.5, .5, .6); a.add(b); return a; });
    const perisai = new T.Mesh(new T.SphereGeometry(2.7, 32, 22), new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: { value: 0 }, a: { value: 1 } },
      vertexShader: 'varying vec3 n,v,p;void main(){vec4 m=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-m.xyz;p=position;gl_Position=projectionMatrix*m;}',
      fragmentShader: 'varying vec3 n,v,p;uniform float t,a;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.4);float w=.5+.5*sin(p.y*3.+p.x*2.+t*5.);vec3 c=mix(vec3(.2,.75,1.),vec3(.9,.55,1.),w*.5);float s=smoothstep(.965,1.,dot(normalize(n),normalize(vec3(-.4,.7,.6))));gl_FragColor=vec4(c*(.6+f*1.7)+s,(.08+f*.85+s)*a);}' }));
    perisai.position.y = 1.3; perisai.visible = false; g.add(perisai);
    // Wajah dan tangan: bentuknya ditukar sesuai ekspresi, dibuat sekali lalu disimpan
    const wajah = new T.Mesh(new T.BufferGeometry(), lembutM), simpan = {}; kepala.add(wajah); let lengan = null, tepiL = null;
    if (p.manusia) { lengan = new T.Mesh(new T.BufferGeometry(), lembutM); lengan.castShadow = true; tepiL = new T.Mesh(lengan.geometry, mGaris); dalam.add(lengan, tepiL); }
    let keris = null; if (p.id === 'mpus') { keris = buatKeris(p); dalam.add(keris.g); const c = gabung([[kotak(1.5, .3, .8, .14), '#8f1d2c', 0, 1.36, -1.45], [sil(.2, .24, .34), '#c4161c', 0, 1.66, -1.45], [sil(.07, .1, .34), '#6b3a1c', 0, 1.96, -1.45], [bola(.15), '#6b3a1c', 0, 2.16, -1.45]]); tambah(c, catM); dalam.add(garis(c, .03)); } // stempel kenaikan pangkat di atas bantal
    const r = { g, isi, poros, dalam, kepala, keris,
      fpv(ya) { kepala.visible = !ya; for (const o of tubuh) o.visible = !ya; if (!ya) r.putarSetir(0); },
      putarSetir(s) { if (!lengan) return; const a = s * .42; for (const o of [lengan, tepiL]) { o.rotation.z = a; o.position.set(1.46 * Math.sin(a), 1.46 * (1 - Math.cos(a)), 0); } },
      roda, syal, api, mA, perisai, p, terbang, rautKini: '', poseKini: '', kepalaY: kepala.position.y,
      raut(e) { if (e === r.rautKini) return false; r.rautKini = e; wajah.geometry = simpan[e] = simpan[e] || gabung(RAUT.wajah(p, e)); return true; },
      pose(n) { if (!lengan || n === r.poseKini) return; r.poseKini = n; const q = simpan['t' + n] = simpan['t' + n] || (() => { const a = gabung(RAUT.tangan(p, n)); return [a, garis(a, .05).geometry]; })(); lengan.geometry = q[0]; tepiL.geometry = q[1]; } };
    r.raut('biasa'); r.pose('setir'); return r;
  }
  window.KARAKTER = { PEMBALAP, buat };
})();
