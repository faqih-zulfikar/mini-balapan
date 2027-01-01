// Ekspresi wajah dan gerak tangan pembalap. Tiap ekspresi adalah satu bentuk kecil yang ditukar saat balapan.
(function () {
  const T = THREE, { kotak } = ALAT, X = Math.PI / 2, bola = (r, a = 18, b = 12) => new T.SphereGeometry(r, a, b), sil = (a, b, h, n = 14) => new T.CylinderGeometry(a, b, h, n);
  const GELAP = '#1d1a18', MULUT = '#5a1018', LIDAH = '#ee6a72', KULIT = '#e2ad7f', R = .68;
  // alis: [naik, miring]. Miring positif = ujung dalam turun (galak), negatif = ujung dalam naik (sedih)
  const JENIS = { biasa: ['titik', .01, .06, 'senyum'], girang: ['lengkung', .08, -.12, 'tawa'], ngotot: ['tajam', -.05, .5, 'gigi'], kaget: ['bulat', .15, -.16, 'o'], pusing: ['silang', .05, -.4, 'lidah'], kesal: ['sayu', .03, -.5, 'cemberut'], jahil: ['lirik', 0, .3, 'seringai'] };
  // Sifat bawaan: raut yang paling sering muncul saat tidak terjadi apa-apa
  const KHAS = { staf: 'girang', ohim: 'girang', soleh: 'girang', tigo: 'kaget', ria: 'girang', profz: 'biasa', yuan: 'ngotot', leva: 'biasa', albert: 'biasa', zinni: 'ngotot', perwita: 'girang', dhoni: 'ngotot', donny: 'girang', mrx: 'kesal', danang: 'girang', azk4: 'jahil', mpus: 'jahil', kabag: 'ngotot', insp: 'ngotot', bidin: 'kaget', lastri: 'girang', togar: 'girang', jalu: 'ngotot', kecoa: 'jahil' };
  const HEWAN = { mpus: { ex: .27, ey: .08, ez: .5, er: .19, my: -.33, mz: .66, mw: .74, kulit: '#e8893a' }, bidin: { ex: .25, ey: .06, ez: .56, er: .19, my: -.3, mz: .71, mw: .72 }, lastri: { ex: .25, ey: 0, ez: .53, er: .18, my: -.33, mz: .66, mw: .68 }, togar: { ex: .37, ey: .53, ez: .34, er: .2, my: -.2, mz: .66, mw: 1.35 }, jalu: { ex: .27, ey: .03, ez: .5, er: .18, my: -.3, mz: .7, mw: 1, paruh: 1 }, kecoa: { ex: .23, ey: .14, ez: .34, er: .2, my: -.12, mz: .45, mw: .9, kulit: '#a65a20' } };
  function wajah(p, e) {
    const [mt, an, am, ml] = JENIS[e], o = [], h = HEWAN[p.id], lk = 1 + ((p.w || 1) - 1) * .28, D = (x, y, l = 0) => Math.sqrt(Math.max(.01, R * R - (x / lk) ** 2 - y * y)) + l;
    const kulit = h ? h.kulit || p.bulu : KULIT, ex = h ? h.ex : .225, ey = h ? h.ey : .04, r = h ? h.er : .155, pp = h ? .75 : .42, alis = h ? GELAP : p.rb === 'botak' ? '#4a4a4a' : p.rb === 'jilbab' ? '#2a1d16' : p.rambut === '#c9ced2' ? '#e4e8ea' : p.rambut;
    for (const s of [-1, 1]) {
      const x = s * ex, z = h ? h.ez : D(x, ey, -.04), ry = h ? 0 : s * .26, d = z + r * pp; // d: permukaan depan mata
      const putih = (px = 0, py = 0, k = .5) => o.push([bola(r), '#ffffff', x, ey, z, 0, ry, 0, [1, 1.08, pp]], [bola(r * k, 14, 10), GELAP, x + px * r, ey + py * r, d - r * .1, 0, ry, 0, [1, 1.05, .4]], [bola(r * .17, 8, 6), '#ffffff', x + px * r + r * .17, ey + py * r + r * .2, d + r * .12]);
      const kelopak = (t, rz) => o.push([new T.SphereGeometry(r * 1.13, 18, 9, 0, 6.283, 0, t), kulit, x, ey, z - r * .02, .5, ry, rz, [1, 1.1, pp * 1.12]]);
      if (mt === 'titik') { if (h) { putih(0, 0, .68); } else o.push([bola(.112, 16, 12), GELAP, x, ey, D(x, ey, -.03), 0, 0, 0, [1, 1.1, .6]], [bola(.038, 10, 8), '#fff', x + .04, ey + .045, D(x, ey, .03)], [bola(.018, 8, 6), '#fff', x - .035, ey - .04, D(x, ey, .035)]); }
      if (mt === 'bulat') putih(0, 0, .3);
      if (mt === 'tajam') { putih(-s * .16, -.06, .52); kelopak(1.02, s * .42); }
      if (mt === 'sayu') { putih(0, -.1, .55); kelopak(.95, s * -.4); }
      if (mt === 'lirik') { putih(.42, 0, .5); kelopak(s > 0 ? .8 : 1.15, 0); }
      if (mt === 'lengkung') { if (h) o.push([bola(r), kulit, x, ey, z, 0, 0, 0, [1.04, 1.08, pp]]); o.push([new T.TorusGeometry(r * .82, r * .24, 8, 16, Math.PI), GELAP, x, ey - r * .35, d + (h ? r * .22 : .03), h ? 0 : -.06, ry, 0, [1, .95, 1]]); }
      if (mt === 'silang') { if (h) o.push([bola(r), '#ffffff', x, ey, z, 0, 0, 0, [1.04, 1.08, pp]]); for (const q of [-1, 1]) o.push([kotak(r * 2, r * .42, .05, .02, 1), GELAP, x, ey, d + .03, 0, ry, q * .785]); }
      const sj = mt === 'lirik' && s > 0 ? .1 : 0, by = ey + (h ? r * 1.12 : .24) + an + sj; o.push([kotak(h ? .26 : .27, h ? .075 : .078, .08, .03, 1), alis, x * 1.04, by, (h ? h.ez + r * .95 : D(x, by, .055)), -.25, ry, s * (sj ? -.25 : am)]);
      if (e === 'girang' && !h && !p.pipi) o.push([bola(.1, 12, 8), '#ee8a72', s * .43, -.15, D(s * .43, -.15, -.05), 0, s * .6, 0, [1, .6, .5]]);
    }
    const my = h ? h.my : p.kumis ? -.33 : -.27, mz = h ? h.mz : D(0, my, .0), m = h ? h.mw : 1, rx = h ? .15 : .4, U = (g, w, x, y, z, rz = 0, sk = [1, 1, 1]) => o.push([g, w, x * m, my + y * m - Math.sin(rx) * z * .3, mz + z + y * m * Math.sin(rx) * .8, rx, 0, rz, sk.map(q => q * m)]), busur = (rr, t, a, w, y, atas, rz = 0, x = 0) => U(new T.TorusGeometry(rr, t, 8, 18, a), w, x, y, .02, (atas ? X : -X) - a / 2 + rz);
    const bibir = p.bibir ? '#c0304f' : GELAP, tb = p.bibir ? .04 : .032;
    if (!h && p.kumis) { const w = p.kumis === 1 ? p.rambut : p.kumis, n = e === 'girang' ? .03 : 0; for (const s of [-1, 1]) o.push([bola(.15, 14, 8), w, s * .1, -.17 + n, D(s * .1, -.17, 0), 0, 0, s * (e === 'kesal' || e === 'pusing' ? -.5 : e === 'girang' ? .35 : -.15), [1.1, .48, .55]]); }
    if (h && h.paruh) { const b = { tawa: .55, o: .7, lidah: .5, gigi: .18, seringai: .3 }[ml] || 0; if (b) o.push([new T.ConeGeometry(.15, .4, 12), '#e8921a', 0, -.16 - b * .2, .72, X + b], [bola(.11, 12, 8), MULUT, 0, -.16 - b * .08, .66, 0, 0, 0, [1, .9, .6]], [bola(.07, 10, 8), LIDAH, 0, -.17 - b * .12, .78, .3, 0, 0, [.8, .4, 1.5]]); }
    else if (ml === 'senyum') busur(.14, tb, 2.3, bibir, .11);
    else if (ml === 'tawa') { U(new T.SphereGeometry(.2, 22, 10, 0, 6.283, X, X), MULUT, 0, .09, -.02, 0, [1.15, 1.18, .5]); U(kotak(.38, .07, .09, .03, 1), '#ffffff', 0, .065, .03); U(bola(.1, 14, 10), LIDAH, 0, -.075, .03, 0, [1.05, .6, .5]); if (p.bibir) busur(.215, .03, 2.9, bibir, .085); }
    else if (ml === 'gigi') { U(kotak(.42, .19, .09, .07, 2), GELAP, 0, 0, 0); U(kotak(.36, .13, .1, .05, 2), '#ffffff', 0, 0, .015); U(kotak(.35, .016, .03, .005, 1), GELAP, 0, 0, .06); for (const q of [-.1, 0, .1]) U(kotak(.015, .12, .03, .005, 1), GELAP, q, 0, .06); }
    else if (ml === 'o') { U(bola(.14, 18, 12), p.bibir ? bibir : '#b8704e', 0, -.03, -.03, 0, [.92, 1.28, .5]); U(bola(.115, 18, 12), MULUT, 0, -.03, .01, 0, [.9, 1.3, .5]); U(bola(.07, 12, 8), LIDAH, 0, -.11, .04, 0, [1, .6, .5]); }
    else if (ml === 'lidah') { busur(.07, tb, 3, bibir, .0, true, 0, -.085); busur(.07, tb, 3, bibir, .03, false, 0, .05); U(bola(.095, 14, 10), LIDAH, .1, -.1, .03, .25, [.85, 1.35, .5]); U(kotak(.014, .12, .03, .005, 1), '#c04a54', .1, -.09, .08, .25); }
    else if (ml === 'cemberut') busur(.13, tb * 1.1, 2.3, bibir, -.1, true);
    else if (ml === 'seringai') { U(new T.SphereGeometry(.2, 20, 9, 0, 6.283, X, X), GELAP, .05, .08, -.02, .28, [1.15, .78, .5]); U(new T.SphereGeometry(.17, 20, 9, 0, 6.283, X, X), '#ffffff', .05, .07, .015, .28, [1.12, .68, .5]); }
    if (h && !h.paruh && p.id === 'kecoa' && ml !== 'gigi') o.push([kotak(.13, .12, .06, .02), '#fff', 0, -.15, .5]);
    const kx = (h ? .62 : R * lk) * .86; if (e === 'kesal' || e === 'kaget') o.push([bola(.085, 12, 10), '#8fdcff', kx, h ? .28 : .2, h ? .42 : .42, 0, 0, 0, [.8, 1.25, .7]], [new T.ConeGeometry(.06, .15, 10), '#8fdcff', kx, h ? .42 : .34, h ? .42 : .42]);
    if (e === 'pusing') for (let i = 0; i < 4; i++) { const a = i * 1.571; o.push([new T.OctahedronGeometry(.15), '#ffd447', Math.cos(a) * .85, 1.02, Math.sin(a) * .85, 0, a, 0, [.8, 1.15, .8]]); }
    return o;
  }
  // Tangan: setir, satu kepalan naik, dua tangan naik, atau memegang pipi. p.atas = tinggi bahu
  function tangan(p, pose) {
    const o = [], w = p.w || 1, A = p.atas, V = (...q) => new T.Vector3(...q), batang = (a, b, r0, r1, c) => { const d = b.clone().sub(a), l = d.length(); o.push([sil(r1, r0, l).applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize())), c, (a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2]); };
    for (const s of [-1, 1]) {
      const n = pose === 'dua' || pose === 'satu' && s > 0, bh = V(s * (.55 * w - .02), A - .3, -.28), sk = n ? V(s * (.55 * w + .42), A + .02, -.1) : pose === 'pipi' ? V(s * (.55 * w + .42), A - .42, .12) : V(s * (.55 * w + .2), A - .72, .02), tg = n ? V(s * (.55 * w + .5), A + .82, .06) : pose === 'pipi' ? V(s * .7, A + .2, .28) : V(s * .34, 1.66, .56);
      batang(bh, sk, .2, .19, p.baju); batang(sk, tg, .13, .12, KULIT); o.push([bola(.22), p.baju, bh.x, bh.y, bh.z], [bola(.19), p.baju, sk.x, sk.y, sk.z], [bola(n ? .23 : .19), KULIT, tg.x, tg.y, tg.z]);
    } return o;
  }
  window.RAUT = { wajah, tangan, JENIS: Object.keys(JENIS), KHAS, khas: k => KHAS[k.p.id] || 'biasa' };
})();
