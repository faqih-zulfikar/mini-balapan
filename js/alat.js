// Alat bantu bentuk 3D: kotak bulat, penggabung bentuk, tekstur kanvas, dan bulu.
(function () {
  const T = THREE;
  if (T.ColorManagement) { T.ColorManagement.legacyMode = false; T.ColorManagement.enabled = true; }
  function acak(b) { return () => { b |= 0; b = b + 0x6D2B79F5 | 0; let t = Math.imul(b ^ b >>> 15, 1 | b); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function kotak(w, h, d, r = .3, seg = 2) {
    const n = seg * 2 + 1, g = new T.BoxGeometry(1, 1, 1, n, n, n), p = g.attributes.position, m = g.attributes.normal;
    r = Math.min(r, w / 2, h / 2, d / 2);
    const a = new T.Vector3(), q = new T.Vector3(), B = [w / 2 - r, h / 2 - r, d / 2 - r];
    const peta = (v, b) => { // ruas tengah membentang, ruas tepi menjadi lengkungan
      const i = Math.round((v + .5) * n); return i <= seg ? [-b, -1 + i / seg] : [b, (i - seg - 1) / seg];
    };
    for (let i = 0; i < p.count; i++) {
      const X = peta(p.getX(i), B[0]), Y = peta(p.getY(i), B[1]), Z = peta(p.getZ(i), B[2]);
      a.set(X[1], Y[1], Z[1]); if (a.lengthSq() < 1e-6) a.set(m.getX(i), m.getY(i), m.getZ(i)); a.normalize();
      q.set(X[0], Y[0], Z[0]).addScaledVector(a, r); p.setXYZ(i, q.x, q.y, q.z); m.setXYZ(i, a.x, a.y, a.z);
    }
    return g;
  }
  // bagian: [geometri, warna, x, y, z, rx, ry, rz, skala]. Hasilnya satu geometri berwarna.
  function gabung(bagian) {
    let nv = 0, ni = 0; const c = new T.Color(), M = new T.Matrix4(), E = new T.Euler(), Q = new T.Quaternion(), A = new T.Vector3(), S = new T.Vector3();
    for (const b of bagian) { nv += b[0].attributes.position.count; ni += b[0].index ? b[0].index.count : b[0].attributes.position.count; }
    const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), col = new Float32Array(nv * 3), uv = new Float32Array(nv * 2), idx = new Uint32Array(ni);
    let v = 0, k = 0;
    for (const [g0, w, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1] of bagian) {
      const g = g0.clone(); if (Array.isArray(s)) S.set(...s); else S.set(s, s, s);
      g.applyMatrix4(M.compose(A.set(x, y, z), Q.setFromEuler(E.set(rx, ry, rz)), S));
      const n = g.attributes.position.count; pos.set(g.attributes.position.array, v * 3); nor.set(g.attributes.normal.array, v * 3);
      if (g.attributes.uv) uv.set(g.attributes.uv.array, v * 2);
      if (g.attributes.color && w == null) col.set(g.attributes.color.array, v * 3);
      else { c.set(w == null ? '#fff' : w); for (let i = 0; i < n; i++) c.toArray(col, (v + i) * 3); }
      if (g.index) for (let i = 0; i < g.index.count; i++) idx[k++] = g.index.getX(i) + v; else for (let i = 0; i < n; i++) idx[k++] = i + v;
      v += n;
    }
    const o = new T.BufferGeometry();
    o.setAttribute('position', new T.BufferAttribute(pos, 3)); o.setAttribute('normal', new T.BufferAttribute(nor, 3));
    o.setAttribute('color', new T.BufferAttribute(col, 3)); o.setAttribute('uv', new T.BufferAttribute(uv, 2)); o.setIndex(new T.BufferAttribute(idx, 1));
    return o;
  }
  const putar = (titik, seg = 28) => new T.LatheGeometry(titik.map(p => new T.Vector2(p[0], p[1])), seg);
  function kanvas(w, h, f, opsi = {}) {
    const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h);
    const t = new T.CanvasTexture(c); t.encoding = opsi.data ? T.LinearEncoding : T.sRGBEncoding; t.anisotropy = 8;
    if (opsi.ulang) { t.wrapS = t.wrapT = T.RepeatWrapping; } return t;
  }
  function tulisan(teks, { w = 512, h = 128, latar = '#fff', warna = '#222', ukuran = 64, tepi, font = 'Arial Black, Arial' } = {}) {
    return kanvas(w, h, c => {
      c.fillStyle = latar; c.fillRect(0, 0, w, h); if (tepi) { c.strokeStyle = tepi; c.lineWidth = h * .08; c.strokeRect(h * .07, h * .07, w - h * .14, h - h * .14); }
      const b = String(teks).split('\n'); let u = ukuran; c.font = `900 ${u}px ${font}`;
      while (u > 8 && Math.max(...b.map(x => c.measureText(x).width)) > w * .88) { u -= 2; c.font = `900 ${u}px ${font}`; }
      c.fillStyle = warna; c.textAlign = 'center'; c.textBaseline = 'middle'; b.forEach((x, i) => c.fillText(x, w / 2, h / 2 + (i - (b.length - 1) / 2) * u * 1.1));
    });
  }
  let bintik;
  // Bulu: beberapa lapis kulit tipis berlubang yang makin jarang ke ujung.
  function bulu(geo, { panjang = 1.2, lapis = 10, ulang = 5, mat }) {
    bintik = bintik || kanvas(256, 256, (c, w) => {
      const r = acak(5), im = c.createImageData(w, w);
      for (let i = 0; i < w * w; i++) { const v = r() * 255; im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = v; im.data[i * 4 + 3] = 255; } c.putImageData(im, 0, 0);
    }, { ulang: true, data: true });
    const g = new T.Group(), dasar = new T.Mesh(geo, mat); dasar.castShadow = true; g.add(dasar);
    const p = geo.attributes.position, n = geo.attributes.normal;
    for (let k = 1; k <= lapis; k++) {
      const t = k / lapis, q = geo.clone(), a = new Float32Array(p.count * 3);
      for (let i = 0; i < p.count; i++) { a[i * 3] = p.getX(i) + n.getX(i) * panjang * t; a[i * 3 + 1] = p.getY(i) + n.getY(i) * panjang * t - panjang * .45 * t * t; a[i * 3 + 2] = p.getZ(i) + n.getZ(i) * panjang * t; }
      q.setAttribute('position', new T.BufferAttribute(a, 3));
      const m = mat.clone(); const am = bintik.clone(); am.needsUpdate = true; am.repeat.set(ulang, ulang * .6); m.alphaMap = am; m.alphaTest = .25 + t * .62; m.color.setScalar(.72 + t * .42); g.add(new T.Mesh(q, m));
    }
    return g;
  }
  window.ALAT = { acak, kotak, gabung, putar, kanvas, tulisan, bulu };
})();
