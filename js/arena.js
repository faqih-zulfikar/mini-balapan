// Arena: lintasan, rintangan, dan suasana tiap sirkuit. Suasana luar ruang ada di arena-kemenkeu.js dan arena-kota.js.
(function () {
  const T = THREE, { acak, kotak, gabung, putar, kanvas, tulisan, bulu } = ALAT, X = Math.PI / 2;
  const sil = (a, b, h, n = 24, o = false) => new T.CylinderGeometry(a, b, h, n, 1, o), bola = (r, a = 20, b = 14) => new T.SphereGeometry(r, a, b);
  const mulus = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  function buat(induk, renderer, SK, mutu) {
    const Z = LINTASAN.buat(SK.titik), { FITUR, PINTAS } = SK, meja_ = SK.id === 'meja', scene = new T.Group(); induk.add(scene);
    const kanan = s => 9 + PINTAS.lebar * mulus(PINTAS.a, PINTAS.a + 26, s) * (1 - mulus(PINTAS.b - 26, PINTAS.b, s));
    const diSekat = s => s > PINTAS.a + 30 && s < PINTAS.b - 30, suasana = {};
    const R = acak(77), bergerak = [];
    const std = (o) => new T.MeshStandardMaterial(Object.assign({ vertexColors: true, roughness: .7 }, o));
    // Serat halus di permukaan benda, dan lantai yang mengilap tidak merata seperti habis dipel
    const DERAU = 'float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float dr(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}';
    const bubuh = (m, kunci, vs, fs, akhir = '') => { m.onBeforeCompile = s => { s.vertexShader = 'varying vec3 vT;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n' + vs); s.fragmentShader = 'varying vec3 vT;\n' + DERAU + '\n' + s.fragmentShader.replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n' + fs).replace('#include <dithering_fragment>', '#include <dithering_fragment>\n' + akhir); }; m.customProgramCacheKey = () => kunci; return m; };
    const serat = (m, k) => mutu > 1 ? bubuh(m, 'serat' + k, 'vT=position;', `{float n=dr(vT.xy*vec2(.9,4.)+vT.z*1.3)*.5+dr(vT.zy*6.+vT.x*5.)*.3+dr(vT.xz*.35+vT.y*.2)*.4;diffuseColor.rgb*=mix(1.,.62+n*.64,${k.toFixed(2)});roughnessFactor=clamp(roughnessFactor+(n-.6)*.3,.05,1.);}`) : m;
    const kilap = (m, k) => bubuh(m, 'kilap' + k, 'vT=(modelMatrix*vec4(position,1.)).xyz;', 'float gK=smoothstep(.25,.75,dr(vT.xz*.07)*.65+dr(vT.xz*.31)*.35);diffuseColor.rgb*=1.-.3*gK;roughnessFactor*=1.-.45*gK;', `gl_FragColor.a=1.-${k.toFixed(2)}*(.4+.6*gK);`);
    const mKusam = std({ roughness: .82 }), mKilap = std({ roughness: .2, envMapIntensity: 1.2 }), mDaun = std({ roughness: .5, side: T.DoubleSide }); serat(mKusam, .6); serat(mKilap, .28); serat(mDaun, .5);
    const mesh = (g, m, x = 0, y = 0, z = 0, ry = 0) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); o.rotation.y = ry; o.castShadow = o.receiveShadow = true; scene.add(o); return o; };
    const pasang = (o, s, d, y = 0) => { const a = Z.di(s); Z.dunia(s, d, y, o.position); o.rotation.order = 'YXZ'; o.rotation.set(-Math.atan(a.sl), a.th, 0); return o; };

    // ---- Meja dan ruangan kantor ----
    if (meja_) {
    const kayu = kanvas(1024, 1024, (c, w) => {
      const r = acak(3); for (let i = 0; i < 4; i++) {
        c.fillStyle = ['#a8683a', '#b27142', '#9d5f34', '#ad6c3d'][i]; c.fillRect(0, i * 256, w, 256);
        for (let j = 0; j < 150; j++) { const y = i * 256 + r() * 256, f = r() * 9; c.strokeStyle = r() > .5 ? 'rgba(70,32,10,.16)' : 'rgba(255,205,150,.10)'; c.lineWidth = .6 + r() * 2.4; c.beginPath(); for (let x = 0; x <= w; x += 32) c.lineTo(x, Math.min(i * 256 + 254, Math.max(i * 256 + 2, y + Math.sin(x / w * 6.283 + f) * 6))); c.stroke(); }
        c.fillStyle = 'rgba(40,18,6,.6)'; c.fillRect(0, i * 256, w, 3);
      } }, { ulang: true }); kayu.repeat.set(6, 5);
    const meja = new T.Mesh(kotak(760, 24, 640, 8), kilap(new T.MeshStandardMaterial({ map: kayu, roughness: .55, envMapIntensity: .55 }), .5));
    { const g = meja.geometry, p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / 760 + .5, p.getZ(i) / 640 + .5); }
    meja.position.set(0, -12.5, 15); meja.receiveShadow = true; scene.add(meja);
    const ruang = kanvas(1536, 384, (c, w, h) => {
      const r = acak(9), g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#f2dcb4'); g.addColorStop(.62, '#d9b988'); g.addColorStop(1, '#6d4a30'); c.fillStyle = g; c.fillRect(0, 0, w, h);
      for (let k = 0; k < 4; k++) { const x = k * 384;
        for (let j = 0; j < 2; j++) { const a = x + 20 + j * 92; c.fillStyle = '#fff'; c.fillRect(a - 6, 64, 88, 150); const q = c.createLinearGradient(0, 70, 0, 208); q.addColorStop(0, '#cfefff'); q.addColorStop(.6, '#f7ffe8'); q.addColorStop(1, '#8fc46a'); c.fillStyle = q; c.fillRect(a, 70, 76, 138); c.fillStyle = 'rgba(88,160,70,.75)'; for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(a + r() * 76, 175 + r() * 30, 8 + r() * 9, 0, 7); c.fill(); } c.fillStyle = '#fff'; c.fillRect(a + 35, 70, 5, 138); c.fillRect(a, 132, 76, 4); }
        c.fillStyle = '#7f93a0'; c.fillRect(x + 220, 130, 60, 150); c.fillStyle = '#62757f'; for (let i = 0; i < 4; i++) { c.fillRect(x + 224, 136 + i * 36, 52, 30); c.fillStyle = '#dfe8ec'; c.fillRect(x + 242, 146 + i * 36, 16, 4); c.fillStyle = '#62757f'; }
        c.fillStyle = '#7a4a28'; c.fillRect(x + 292, 110, 76, 172); for (let i = 0; i < 4; i++) { c.fillStyle = '#4e2d17'; c.fillRect(x + 297, 116 + i * 41, 66, 35); for (let j = 0; j < 9; j++) { c.fillStyle = ['#c0392b', '#2471a3', '#1e8449', '#d4ac0d', '#eee', '#7d3c98'][r() * 6 | 0]; c.fillRect(x + 299 + j * 7, 121 + i * 41 + r() * 5, 6, 30); } }
        c.fillStyle = '#3d8b40'; for (let i = 0; i < 16; i++) { c.beginPath(); c.ellipse(x + 206 + r() * 20, 222 + r() * 44, 5, 20, r() * 2 - 1, 0, 7); c.fill(); }
        c.fillStyle = '#fff8dc'; c.beginPath(); c.ellipse(x + 190, 26, 46, 9, 0, 0, 7); c.fill(); }
      c.fillStyle = '#5b3a22'; c.fillRect(0, 282, w, 16);
    }); ruang.wrapS = T.RepeatWrapping;
    const dinding = new T.Mesh(new T.CylinderGeometry(900, 900, 620, 64, 1, true), new T.MeshBasicMaterial({ map: ruang, side: T.BackSide, fog: false })); dinding.position.y = 150; scene.add(dinding);
    const lantai = new T.Mesh(new T.CircleGeometry(900, 48), new T.MeshBasicMaterial({ color: '#6b4a33', fog: false })); lantai.rotation.x = -X; lantai.position.y = -160; scene.add(lantai);
    const atap = new T.Mesh(new T.CircleGeometry(900, 48), new T.MeshBasicMaterial({ color: '#f4e2c0', fog: false })); atap.rotation.x = X; atap.position.y = 459; scene.add(atap);
    // Lingkungan pantulan
    { const e = new T.Scene(); e.background = new T.Color('#8a6a4c'); const k = (c, i, x, y, z, w, h) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(i), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); e.add(m); };
      k('#fff3d8', 7, 8, 6, -8, 8, 7); k('#d8efff', 4, -10, 5, 2, 9, 6); k('#fff', 3, 0, 11, 0, 9, 9); k('#ffcf9a', 1.6, 3, 3, 11, 12, 5); k('#5d3a22', 1, 0, -8, 0, 30, 30);
      const pm = new T.PMREMGenerator(renderer); suasana.environment = pm.fromScene(e, .04).texture; pm.dispose(); }
    }

    // ---- Lintasan: alas potong kertas ----
    const alas = kanvas(512, 1024, (c, w, h) => {
      if (!meja_) return (SK.malam ? MAINAN.alas : KEMENKEU_ARENA.aspal)(c, w, h);
      c.fillStyle = '#1d5a5a'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(190,240,220,.20)'; c.lineWidth = 1.5;
      for (let i = 0; i <= 18; i++) { c.beginPath(); c.moveTo(i * w / 18, 0); c.lineTo(i * w / 18, h); c.stroke(); } for (let i = 0; i < 36; i++) { c.globalAlpha = i % 6 ? 1 : 2; c.beginPath(); c.moveTo(0, i * h / 36); c.lineTo(w, i * h / 36); c.stroke(); }
      const r = acak(8); for (let i = 0; i < 90; i++) { c.strokeStyle = 'rgba(8,35,35,.22)'; c.lineWidth = 1 + r() * 2; const x = r() * w, y = r() * h; c.beginPath(); c.moveTo(x, y); c.lineTo(x + r() * 20 - 10, y + 40 + r() * 120); c.stroke(); }
      c.fillStyle = '#ffc928'; c.fillRect(14, 0, 15, h); c.fillRect(w - 29, 0, 15, h); c.fillStyle = 'rgba(255,255,255,.75)'; for (let i = 0; i < 4; i++) c.fillRect(w / 2 - 5, i * 256 + 30, 10, 130);
    }, { ulang: true });
    const pita = (kiriF, kananF, yAtas, m, a = 0, b = Z.L, n = 1100, sisi = true) => {
      const tutup = b - a >= Z.L - 1, pos = [], uv = [], ix = [], p = new T.Vector3();
      for (let i = 0; i <= n; i++) { const s = a + (b - a) * i / n, k = kiriF(s), q = kananF(s);
        for (const [d, y] of sisi ? [[k - .9, -99], [k - .5, yAtas], [q + .5, yAtas], [q + .9, -99]] : [[k, yAtas], [q, yAtas]]) { Z.dunia(s, d, y, p); pos.push(p.x, y < -9 ? (p.y + 99 > 2.5 ? p.y + 97.4 : -.7) : p.y, p.z); uv.push((d + 9) / 18, s / (Z.L / 40)); } }
      const w = sisi ? 4 : 2; for (let i = 0; i < n; i++) for (let j = 0; j < w - 1; j++) { const q = i * w + j; ix.push(q, q + w, q + 1, q + 1, q + w, q + w + 1); }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); const o = new T.Mesh(g, m); o.receiveShadow = true; scene.add(o); return o; };
    pita(() => -9, () => 9, 0, kilap(new T.MeshStandardMaterial({ map: alas, roughness: .5, side: T.DoubleSide }), meja_ ? .85 : .7));
    pita(() => 8, s => Math.max(8.5, kanan(s)), -.03, new T.MeshStandardMaterial({ color: meja_ ? '#c08a4a' : '#8a5a48', roughness: .7, side: T.DoubleSide }), PINTAS.a, PINTAS.b, 160);

    // Instansi: satu bentuk dipakai berkali-kali
    const o3 = new T.Object3D(); o3.rotation.order = 'YXZ';
    function banyak(geo, mat, daftar, bayang = true) { if (mat.vertexColors && !geo.attributes.color) geo = gabung([[geo, '#fff']]); const m = new T.InstancedMesh(geo, mat, daftar.length), c = new T.Color();
      daftar.forEach((q, i) => { o3.position.set(q.x, q.y || 0, q.z); o3.rotation.set(q.rx || 0, q.ry || 0, q.rz || 0); o3.scale.setScalar(q.k || 1); o3.updateMatrix(); m.setMatrixAt(i, o3.matrix); m.setColorAt(i, c.set(q.w || '#fff')); });
      m.castShadow = bayang; m.receiveShadow = true; m.frustumCulled = false; scene.add(m); return m; }
    // Pembatas merah putih
    { const d = [], n = Math.round(Z.L / 3.4 / 2) * 2, p = new T.Vector3(); for (let i = 0; i < n; i++) { const s = i * Z.L / n, a = Z.di(s), w = i % 2 ? (meja_ ? '#f6f1e4' : '#d9d9d4') : SK.warna.tepi; for (const q of [-9.5, kanan(s) + .5]) { Z.dunia(s, q, .15, p); d.push({ x: p.x, y: p.y, z: p.z, ry: a.th, rx: -Math.atan(a.sl), w }); } } banyak(kotak(.9, .8, 3.3, .3, 1), mKilap, d, false); }
    // Sekat jalan pintas: penghapus karet, dan lengkung odner di atasnya
    { const d = [], p = new T.Vector3(); let i = 0; for (let s = PINTAS.a + 30; s < PINTAS.b - 30; s += 4.2) { Z.dunia(s, PINTAS.sekat, .8, p); d.push({ x: p.x, y: p.y, z: p.z, ry: Z.di(s).th, w: i++ % 2 ? '#f5f5f5' : meja_ ? '#3a7bd5' : '#f08a24' }); } banyak(kotak(1.3, 2.2, 4, .35), mKusam, d);
      const g = gabung([[kotak(.9, 9, 5, .2), '#fff', -5.2, 4.5, 0], [kotak(.9, 9, 5, .2), '#fff', 5.2, 4.5, 0], [kotak(11.4, .9, 5, .2), '#fff', 0, 9, 0], [kotak(3, .1, 2.2, .04), '#fffbe8', 0, 9.48, 0], [new T.TorusGeometry(.5, .14, 8, 16), '#ddd', -5.7, 2, 0, 0, X]]);
      const l = []; i = 0; for (let s = PINTAS.a + 55; s < PINTAS.a + 135; s += meja_ ? 7.4 : 16) { Z.dunia(s, 15.6, 0, p); l.push({ x: p.x, y: p.y, z: p.z, ry: Z.di(s).th, w: ['#27509b', '#b5332e', '#2b7a4b', '#d19a22'][i++ % 4] }); } banyak(g, mKusam, l);
      const t = mesh(new T.BoxGeometry(11.5, 2.4, .5), new T.MeshStandardMaterial({ map: tulisan('JALAN PINTAS ➜', { latar: '#ffc928', warna: '#1a1a1a', tepi: '#1a1a1a' }) })); pasang(t, PINTAS.a + 49, 15.6, 11); t.rotation.y += Math.PI; }

    // ---- Benda raksasa ----
    const kertas = ['#fffdf5', '#f4efe0', '#fff'], map3 = ['#d8453a', '#2f8f5b', '#2e66b8', '#e9b32b'];
    let tambahan, taruh = {}, stempelG, pensilG, ada = [];
    if (meja_) {
    const berkas = (n, w, d) => { const b = []; let y = 0; for (let i = 0; i < n; i++) { const m = R() < .4, t = m ? .7 : 1.1 + R() * 1.4; b.push([kotak(w + (m ? 1 : 0), t, d + (m ? 1 : 0), .2, 1), m ? map3[R() * 4 | 0] : kertas[R() * 3 | 0], R() - .5, y + t / 2, R() - .5, 0, (R() - .5) * .22]); y += t; } return gabung(b); };
    const gelas = gabung([[putar([[0, 0], [5.6, 0], [6.3, .5], [7, 4], [7.2, 14.5], [7.5, 15], [7.2, 15.3], [6.7, 14.6], [6.5, 12.6]], 36), '#fff'], [sil(6.6, 6.6, .2, 32), '#3b1c0c', 0, 12.8, 0], [new T.TorusGeometry(4, 1, 12, 24, Math.PI), '#fff', 6.8, 8, 0, 0, 0, -X], [sil(7.16, 7.1, 1, 36, true), '#ffe9a8', 0, 11.6, 0], [sil(7.1, 7.02, .5, 36, true), '#ffe9a8', 0, 3.6, 0]]);
    const odner = (() => { const b = []; for (let i = 0; i < 4; i++) { const x = (i - 1.5) * 6.2, w = map3[(i + 2) % 4], r = i === 3 ? -.14 : 0, h = 23; b.push([kotak(5.8, h, 17, .4), w, x - (r ? .6 : 0), h / 2, 0, 0, 0, r]); for (const s of [-1, 1]) b.push([kotak(4, 8, .2, .08), '#fffbe8', x, 15, s * 8.55, 0, 0, r], [kotak(3, .5, .1, .04), '#555', x, 16.5, s * 8.7, 0, 0, r], [kotak(3, .5, .1, .04), '#999', x, 14.8, s * 8.7, 0, 0, r], [new T.TorusGeometry(1, .28, 8, 18), '#e8e8e8', x, 5, s * 8.6]); } return gabung(b); })();
    stempelG = gabung([[putar([[0, 0], [4, 0], [4.2, .4], [4.2, 2.4], [2.6, 3.2], [1.6, 5], [1.5, 7], [2.8, 9], [3.1, 11], [2.4, 13], [0, 13.8]], 28), '#b5692e'], [sil(4.25, 4.25, .9), '#2b2b2b', 0, .45, 0], [sil(1.75, 1.75, .6), '#ffd34d', 0, 5.6, 0]]);
    pensilG = (w, p = 30, r = 1.1) => gabung([[sil(r, r, p, 6), w, 0, p / 2 + 3, 0], [sil(.32 * r, r, 2.6, 6), '#f0cb98', 0, 1.7, 0, 0, 0, 0, [1, -1, 1]], [new T.ConeGeometry(.34 * r, .9, 6), '#222', 0, .1, 0, Math.PI], [sil(r * 1.05, r * 1.05, 1.6, 16), '#d7d7d7', 0, p + 3.6, 0], [sil(r, r, 1.6, 16), '#f08a9a', 0, p + 5, 0]]);
    // Silinder dengan skala Y negatif membalik sisi muka, jadi pakai kerucut terpancung biasa
    const tempat = (() => { const b = [[putar([[0, 0], [6, 0], [6.4, .5], [6.4, 15], [5.9, 15], [5.9, 2], [0, 2]], 6), '#fff']]; ['#ffc928', '#e8452e', '#2e7bd6', '#2fa35c', '#8a4fd0', '#ff8ab0'].forEach((w, i) => { const a = i * 1.05; b.push([sil(.85, .85, 20, 6), w, Math.cos(a) * 3.4, 14, Math.sin(a) * 3.4, Math.sin(a) * .16, 0, -Math.cos(a) * .16], [new T.ConeGeometry(.85, 2.6, 6), '#f0cb98', Math.cos(a) * 5.2, 25, Math.sin(a) * 5.2, Math.sin(a) * .16, 0, -Math.cos(a) * .16]); }); return gabung(b); })();
    const daunG = (p, l, lk) => { const g = new T.PlaneGeometry(l, p, 4, 9), a = g.attributes.position, c = new Float32Array(a.count * 3), t1 = new T.Color('#2c7a2b'), t2 = new T.Color('#8fce4a'), t = new T.Color();
      for (let i = 0; i < a.count; i++) { const u = Math.max(0, a.getY(i) / p + .5), x = a.getX(i) / l * 2, w = Math.sin(Math.PI * Math.pow(u, .7)) * .98 + .02, sd = u * lk; a.setXYZ(i, x * w * l / 2, Math.sin(sd) / lk * p, (1 - Math.cos(sd)) / lk * p + Math.abs(x) * w * l * .12); t.copy(t1).lerp(t2, u * .6 + (Math.abs(x) < .1 ? .4 : 0)).toArray(c, i * 3); } g.setAttribute('color', new T.BufferAttribute(c, 3)); g.computeVertexNormals(); return g; };
    const tanaman = (v) => { const b = []; for (let i = 0; i < 17; i++) { const a = i * 2.4, t = i / 17; b.push([daunG(13 + R() * 9, 6 + R() * 3, .9 + t * 1.2), null, Math.cos(a) * 1.5, 8.5, Math.sin(a) * 1.5, .12 + t * .55, X - a, 0, 1]); } if (v) for (let i = 0; i < 6; i++) { const a = i * 1.05, h = 22 + R() * 6, x = Math.cos(a) * 6, z = Math.sin(a) * 6, w = ['#ff6f9f', '#ffc93a', '#fff', '#b77cf0'][i % 4]; b.push([sil(.25, .3, h - 8, 6), '#3f8f35', x * .6, h / 2 + 4, z * .6, Math.sin(a) * .2, 0, -Math.cos(a) * .2]); for (let j = 0; j < 8; j++) b.push([bola(1.5, 10, 8), w, x + Math.cos(j * .785) * 2, h, z + Math.sin(j * .785) * 2, 0, -j * .785, 0, [1.1, .3, .7]]); b.push([bola(1.1, 12, 8), '#f2a51e', x, h + .2, z, 0, 0, 0, [1, .6, 1]]); } return gabung(b); };
    const pot = gabung([[putar([[0, 0], [5, 0], [6.4, 7.5], [7.2, 7.5], [7.2, 10], [6.3, 10], [6.2, 9], [0, 9]], 30), '#c8623a'], [sil(6.1, 6.1, .3), '#3d2414', 0, 9, 0]]);
    const lapis = gabung([0, 1, 2, 3, 4, 5].map(i => [kotak(9, 1.5, 6, .3), ['#e8447a', '#fff3e0', '#4bb36a', '#fff3e0', '#e8447a', '#ffe08a'][i], 0, .75 + i * 1.42, 0]));
    const onde = (() => { const b = [[bola(4, 24, 18), '#dc9a45', 0, 3.8, 0]]; for (let i = 0; i < 150; i++) { const y = 1 - 2 * i / 149, r = Math.sqrt(1 - y * y), a = i * 2.4; b.push([bola(.3, 6, 5), '#fff0cf', Math.cos(a) * r * 4, 3.8 + y * 4, Math.sin(a) * r * 4, 0, -a, 0, [.5, 1.2, 1]]); } return gabung(b); })();
    const cabai = gabung([[new T.TubeGeometry(new T.CatmullRomCurve3([[0, 1.5, -6], [0, 1.6, -2], [.8, 1.5, 3], [2.6, .8, 7]].map(p => new T.Vector3(...p))), 20, 1.4, 12), '#e0241f'], [bola(1.42), '#e0241f', 0, 1.5, -6], [bola(1.4), '#e0241f', 2.6, .8, 7], [sil(.3, .5, 3.4, 8), '#3c9a34', 0, 1.9, -8, X]]);
    const stapler = gabung([[kotak(5, 1.4, 22, .5), '#2b2f3a', 0, .7, 0], [kotak(4.4, 2.4, 20, 1), '#fff', 0, 6.4, .6, -.16], [kotak(3, 1, 19, .3), '#cfd5da', 0, 4.4, .6, -.13], [kotak(5, 6, 4, .8), '#fff', 0, 3.6, -8.6], [kotak(2, .3, 8, .1), '#ffd34d', 0, 7.9, 1, -.16]]);
    const lakban = gabung([[new T.TorusGeometry(5, 1.7, 12, 36), '#fff', 0, 6.6, 0, 0, 0, 0, [1, 1, 1.5]], [new T.TorusGeometry(3.5, .45, 8, 30), '#f2e6cc', 0, 6.6, 0, 0, 0, 0, [1, 1, 5]]]);
    const kalk = (() => { const b = [[kotak(13, 3, 19, .8), '#39424f', 0, 1.5, 0], [kotak(11, .5, 4, .2), '#b9d6a4', 0, 3.1, -6.3]]; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) b.push([kotak(2.1, .9, 2, .3), i === 3 ? '#ff8a2b' : '#f0f0ea', -4 + i * 2.7, 3.2, -2 + j * 2.8]); return gabung(b); })();
    const tutupT = gabung([[sil(6.9, 6.9, 2.6, 30), '#e02d26', 0, 20.6, 0], [sil(2, 2.4, 1.4), '#e02d26', 0, 22.4, 0], [sil(7, 7, .8, 30), '#fff', 0, .4, 0]]);
    const isiT = (() => { const b = []; for (let i = 0; i < 46; i++) { const a = R() * 6.3, r = R() * 4.4; b.push([new T.TorusGeometry(1.5, .55, 6, 12), R() < .2 ? '#ff9db0' : '#fff2d2', Math.cos(a) * r, 2 + i * .36, Math.sin(a) * r, R() * 6, R() * 6]); } return gabung(b); })();
    const kaca = new T.MeshStandardMaterial({ color: '#dff4ff', transparent: true, opacity: .2, roughness: .05, envMapIntensity: 2, depthWrite: false });
    const kacaG = putar([[6.3, .5], [6.9, 2], [6.9, 17], [6, 19.3]], 30);
    const jam = gabung([[sil(7, 7, 5, 36), '#e8452e', 0, 9, 0, X], [sil(6, 6, 5.3, 36), '#fffdf0', 0, 9, 0, X], [kotak(.7, 4, .3, .1), '#222', 0, 10.6, 2.8], [kotak(.7, 3, .3, .1), '#222', 1.3, 9.2, 2.8, 0, 0, -1.4], [kotak(.7, 4, .3, .1), '#222', 0, 10.6, -2.8], [bola(2.8), '#ffd34d', -4.4, 16, 0, 0, 0, .5, [1, .7, 1]], [bola(2.8), '#ffd34d', 4.4, 16, 0, 0, 0, -.5, [1, .7, 1]], [sil(.7, .9, 4), '#444', -4, 2, 0, 0, 0, -.35], [sil(.7, .9, 4), '#444', 4, 2, 0, 0, 0, .35]]);

    const JENIS = { gelas: { r: 11, b: [[gelas, mKilap]], w: ['#2e7d5b', '#c23b2e', '#f4ead2', '#2c5aa0', '#e8a72c', '#7a3b2a'] }, berkasA: { r: 15, b: [[berkas(13, 20, 15), mKusam]] }, berkasB: { r: 15, b: [[berkas(20, 19, 15), mKusam]] }, odner: { r: 16, b: [[odner, mKusam]] }, tempat: { r: 9, b: [[tempat, mKusam]], w: ['#3b5f8a', '#e9dcc0', '#8a4a32'] },
      daun: { r: 11, b: [[pot, mKusam], [tanaman(0), mDaun]] }, bunga: { r: 11, b: [[pot, mKusam], [tanaman(1), mDaun]] }, toples: { r: 8, b: [[tutupT, mKilap], [isiT, mKusam], [kacaG, kaca]] }, lapis: { r: 6.5, b: [[lapis, mKilap]] }, onde: { r: 5, b: [[onde, mKusam]] }, cabai: { r: 8.5, b: [[cabai, mKilap]] },
      stapler: { r: 12, b: [[stapler, mKilap]], w: ['#e8452e', '#2c9fa8', '#f2b52b'] }, lakban: { r: 7.5, b: [[lakban, mKilap]], w: ['#f2c14a', '#57b8c9', '#ef7d9a'] }, kalk: { r: 12, b: [[kalk, mKusam]] }, stempel: { r: 5, b: [[stempelG, mKilap]] }, jam: { r: 9, b: [[jam, mKilap]] } };
    for (const k in JENIS) taruh[k] = []; const p = new T.Vector3();
    const kosong = (x, z, r) => { for (const a of ada) if ((a.x - x) ** 2 + (a.z - z) ** 2 < (a.r + r) ** 2) return false; return true; };
    for (const k of FITUR.kucing) { Z.dunia(k.s, k.sisi * 34, 0, p); ada.push({ x: p.x, z: p.z, r: 30 }); } for (const k of FITUR.stempel) { Z.dunia(k.s, 0, 0, p); ada.push({ x: p.x, z: p.z, r: 15 }); } for (const [s, q] of SK.moral) { Z.dunia(s, q * 20.5, 0, p); ada.push({ x: p.x, z: p.z, r: 10 }); }
    Z.dunia(PINTAS.a + 92, 15, 0, p); ada.push({ x: p.x, z: p.z, r: 12 });
    const coba = (x, z, jn, skala, jarakMin) => { const J = JENIS[jn], r = J.r * skala; if (Math.abs(x) > 372 - r || Math.abs(z - 15) > 312 - r || Z.jarak(x, z) < 10.5 + r + jarakMin || !kosong(x, z, r)) return false;
      for (let s = PINTAS.a; s < PINTAS.b; s += 9) { Z.dunia(s, kanan(s), 0, p); if ((p.x - x) ** 2 + (p.z - z) ** 2 < (r + 2.5) ** 2) return false; }
      ada.push({ x, z, r }); taruh[jn].push({ x, y: -.5, z, k: skala, ry: R() * 6.28, w: J.w ? J.w[R() * J.w.length | 0] : '#fff' }); return true; };
    const dekat = ['gelas', 'daun', 'onde', 'berkasA', 'lapis', 'bunga', 'toples', 'cabai', 'stapler', 'daun', 'tempat', 'lakban', 'gelas', 'stempel', 'bunga', 'jam', 'odner', 'kalk'], jauh = ['berkasB', 'daun', 'odner', 'bunga', 'gelas', 'toples', 'tempat', 'berkasA', 'jam'];
    let u = 0; for (let s = 0; s < Z.L; s += 11) for (const sisi of [-1, 1]) { const j = dekat[u++ % dekat.length], k = .85 + R() * .4; Z.dunia(s, sisi * (11 + JENIS[j].r * k + 1.2 + R() * 2), 0, p); coba(p.x, p.z, j, k, 0); }
    for (let i = 0; i < 900; i++) { const j = jauh[i % jauh.length]; coba((R() - .5) * 740, 15 + (R() - .5) * 620, j, 1.15 + R() * .6, 5); }
    for (const k in JENIS) if (taruh[k].length) for (const [g, m] of JENIS[k].b) banyak(g, m, taruh[k], m !== kaca);
    { const t = kanvas(128, 128, c => { const g = c.createRadialGradient(64, 64, 20, 64, 64, 64); g.addColorStop(0, 'rgba(0,0,0,.62)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); }), g = new T.PlaneGeometry(2, 2); g.rotateX(-X); // bayangan lembut di kaki benda
      banyak(g, new T.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false }), ada.slice(3).map(a => ({ x: a.x, y: -.42, z: a.z, k: a.r * 1.25, w: '#000' })), false).receiveShadow = false; }
    // Di atas lintasan: balok kayu, lampu gantung, dan pot gantung bersulur
    { const balok = []; for (let i = -4; i < 5; i++) balok.push([kotak(1500, 13, 9, .6, 1), '#6b3f22', 0, 182, i * 105 + 15]); for (let i = -3; i < 4; i++) balok.push([kotak(8, 9, 1300, .6, 1), '#54301a', i * 190, 192, 15]); const q = new T.Mesh(gabung(balok), std({ roughness: .9 })); scene.add(q);
      const lampu = gabung([[sil(.22, .22, 130, 6), '#2a2622', 0, 72, 0], [putar([[1.4, 7.6], [2, 7.4], [3.4, 5.4], [8.2, 1.4], [8.6, 0], [8, .1], [7.6, 1.2], [3, 5], [0, 6.6]], 32), '#23655c', 0, 0, 0], [sil(1.5, 1.5, 1.6, 16), '#d9a53a', 0, 8, 0]]), bohlam = new T.Mesh(bola(2.3), new T.MeshBasicMaterial({ color: new T.Color('#ffd28a').multiplyScalar(3.2) })).geometry;
      const g = [[sil(.16, .16, 130, 5), '#4a3a2a', 0, 76, 0], [putar([[0, 0], [4, .4], [5.6, 4.6], [5.9, 7], [5.2, 7], [0, 6]], 24), '#e6d3b0']]; for (let i = 0; i < 3; i++) g.push([sil(.1, .1, 9, 4), '#4a3a2a', Math.cos(i * 2.1) * 2.6, 10.6, Math.sin(i * 2.1) * 2.6, Math.sin(i * 2.1) * -.55, 0, Math.cos(i * 2.1) * .55]);
      for (let i = 0; i < 18; i++) { const a = i * 2.4, t = i / 18; g.push([daunG(12 + R() * 6, 4.6 + R() * 2, 1.7 + t * .9), null, Math.cos(a) * 2.4, 6.4, Math.sin(a) * 2.4, .35 + t * .6, X - a, 0, 1]); }
      for (let i = 0; i < 9; i++) { const a = i * .7, n = 5 + R() * 6 | 0; for (let j = 0; j < n; j++) g.push([daunG(3.6, 2.4, .5), null, Math.cos(a) * (5.6 + Math.sin(j) * .5), 5.5 - j * 2.1, Math.sin(a) * (5.6 + Math.cos(j) * .5), 2.1, a + j * 2.2, 0, 1]); }
      const dL = [], dP = []; let u = 0; for (let s = 34; s < Z.L - 20; s += 58) { if (u++ % 2) { if (FITUR.kucing.some(k => Math.abs(Z.selisih(k.s, s)) < 34)) continue; const sisi = u % 4 ? 1 : -1; Z.dunia(s, sisi > 0 ? kanan(s) + 3 : -12, 0, p); dP.push({ x: p.x, y: p.y + 25 + R() * 5, z: p.z, ry: R() * 6.3, k: 1 }); } else { Z.dunia(s, (u % 3 - 1) * 5, 0, p); dL.push({ x: p.x, y: p.y + 40 + R() * 6, z: p.z, k: 1.1 }); } }
      banyak(lampu, mKilap, dL, false); banyak(bohlam, new T.MeshBasicMaterial({ color: new T.Color('#ffd28a').multiplyScalar(3.2) }), dL.map(q => Object.assign({}, q, { y: q.y + 2.4 })), false); banyak(gabung(g), mDaun, dP); }
    // Remah kecil di pinggir
    { const klip = new T.TubeGeometry(new T.CatmullRomCurve3([[-.5, 0, 1.4], [-.5, 0, -1.2], [0, 0, -1.7], [.5, 0, -1.2], [.5, 0, 1], [0, 0, 1.4], [-.25, 0, 1], [-.25, 0, -.8]].map(q => new T.Vector3(...q))), 30, .1, 6), pin = gabung([[sil(.5, .7, .3), '#fff', 0, .9, 0], [sil(.35, .45, .9), '#fff', 0, 1.4, 0], [sil(.65, .5, .3), '#fff', 0, 1.9, 0], [sil(.06, .03, 1), '#ccc', 0, .4, 0]]), permen = gabung([[bola(.8), '#fff', 0, .7, 0], [new T.ConeGeometry(.6, .9, 8), '#fff', 1.2, .7, 0, 0, 0, X], [new T.ConeGeometry(.6, .9, 8), '#fff', -1.2, .7, 0, 0, 0, -X]]);
      klip.setAttribute('color', new T.BufferAttribute(new Float32Array(klip.attributes.position.count * 3).fill(1), 3));
      const d = [[], [], []]; for (let i = 0; i < 620; i++) { const s = R() * Z.L, q = (R() < .5 ? -1 : 1), a = q > 0 ? kanan(s) : 9; Z.dunia(s, q * (a + 1.8 + R() * 6), 0, p); if (Z.jarak(p.x, p.z) < 10.6) continue; d[i % 3].push({ x: p.x, y: -.4, z: p.z, ry: R() * 6, rz: i % 3 === 1 ? R() * 1.2 : 0, k: .8 + R() * .6, w: ['#e8452e', '#2e7bd6', '#ffc928', '#39a85b', '#ff7fb0', '#e6e6e6'][R() * 6 | 0] }); }
      banyak(klip, mKilap, d[0], false); banyak(pin, mKilap, d[1]); banyak(permen, mKilap, d[2]); }

    } else { const r = ({ kemenkeu: KEMENKEU_ARENA.bangun, monas: KOTA.monas, gbk: KOTA.gbk, semanggi: KOTA.semanggi, mainan: MAINAN.bangun })[SK.id]({ T, Z, SK, scene, renderer, suasana, kanan, banyak, pita, kilap, mKusam, mKilap, mutu }); tambahan = r.gerak; stempelG = r.hantam; pensilG = r.guling; }
    if (!meja_ && !SK.malam) { // Umbul-umbul melintang di atas jalan
      const tiang = [], tali = [], kibar = [], p = new T.Vector3(), q = new T.Vector3(), bd = new T.BufferGeometry(); bd.setAttribute('position', new T.Float32BufferAttribute([-.95, 0, 0, .95, 0, 0, 0, -2.6, 0], 3)); bd.setAttribute('normal', new T.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 0, 0, 1], 3)); bd.setAttribute('uv', new T.Float32BufferAttribute([0, 0, 1, 0, .5, 1], 2));
      const dekat = (daftar, s, r) => daftar.some(k => Math.abs(Z.selisih(k.s == null ? k[0] : k.s, s)) < r);
      for (let s = 45; s < Z.L - 25; s += 66) { if (s > PINTAS.a - 8 && s < PINTAS.b + 8 || dekat(FITUR.kucing, s, 34) || dekat(FITUR.stempel, s, 15) || dekat(SK.moral, s, 12) || SK.papan.some(k => Math.abs(k[1] - s) < 10) || SK.hindar && SK.hindar.some(k => s > k[0] && s < k[1])) continue;
        Z.dunia(s, 0, 0, p); let silang = false; for (let t = 60; t < Z.L - 60; t += 5) { Z.dunia(s + t, 0, 0, q); if (Math.hypot(q.x - p.x, q.z - p.z) < 34) { silang = true; break; } } if (silang) continue;
        const th = Z.di(s).th; for (const d of [-11.4, 11.4]) { Z.dunia(s, d, 0, p); tiang.push({ x: p.x, y: p.y, z: p.z }); }
        for (let i = 0; i < 12; i++) { const f = (i + .5) / 12, d = -11.4 + 22.8 * f, y = 15 - 12 * f * (1 - f); Z.dunia(s, d, y, p); tali.push({ x: p.x, y: p.y, z: p.z, ry: th, rz: (12 - 24 * f) / 22.8 }); kibar.push({ x: p.x, y: p.y, z: p.z, ry: th + (R() - .5) * .5, rx: (R() - .5) * .5, w: ['#e02b25', '#ffffff', '#ffc62e', '#2e7bd6'][i % 2 ? 1 : (i >> 1) % 3 ? 0 : 2] }); } }
      if (tiang.length) { banyak(gabung([[sil(.2, .26, 15.6, 8), '#e8e4da', 0, 7.8, 0], [bola(.5, 12, 8), '#ffc62e', 0, 15.8, 0]]), mKilap, tiang); banyak(kotak(2, .09, .09, .02, 1), mKusam, tali.map(k => Object.assign(k, { w: '#f4efe2' })), false); banyak(bd, mDaun, kibar); } }
    // ---- Gerbang mulai dan papan nama ----
    const papan = (teks, s, d, y, w, h, o = {}) => { const g = new T.Group(), t = tulisan(teks, Object.assign({ w: 1024, h: Math.round(1024 * h / w), ukuran: 120 }, o)), m = new T.MeshStandardMaterial({ map: t, roughness: .6 }), pol = new T.MeshStandardMaterial({ color: o.latar || '#fff' }); const q = new T.Mesh(new T.BoxGeometry(w, h, .7), [pol, pol, pol, pol, m, m]); q.castShadow = true; g.add(q); pasang(g, s, d, y); g.rotation.y += Math.PI; scene.add(g); return g; };
    { const g = new T.Group(); for (const q of [-12, 12]) { const t = new T.Mesh(pensilG(q < 0 ? '#ffc928' : meja_ ? '#e8452e' : SK.warna.tepi, 20, 1.3), mKusam); t.position.x = q; t.castShadow = true; g.add(t); } pasang(g, 0, 0); scene.add(g); papan(SK.teks.gerbang, 0, 0, 14.6, 25, 4.6, { latar: SK.warna.gerbang, warna: '#fff', tepi: '#ffd34d' });
      const k = kanvas(576, 64, c => { for (let i = 0; i < 18; i++) for (let j = 0; j < 2; j++) { c.fillStyle = (i + j) % 2 ? '#fff' : '#151515'; c.fillRect(i * 32, j * 32, 32, 32); } }); const m = new T.Mesh(new T.PlaneGeometry(18, 4).rotateX(-X), new T.MeshStandardMaterial({ map: k, roughness: .6 })); pasang(m, 0, 0, .05); m.receiveShadow = true; scene.add(m); }
    SK.papan.forEach(([t, s, l, w]) => { const k = Z.di(s).k > 0 ? -1 : 1, g = papan(t, s, k * 15, 7.5, 15, 5, { latar: l, warna: w, tepi: '#fff' }); g.rotation.y += k * .5; const a = new T.Mesh(kotak(1, 6, 1, .2), mKusam); a.position.y = -5; g.add(a); });

    // ---- Papan pesan moral: ilustrasi dari PNS Fight Club ----
    const acakM = acak(SK.id.length * 97 + SK.FITUR.ramp[0].s), pesanM = PESAN_MORAL.map(q => [acakM(), q]).sort((a, b) => a[0] - b[0]).map(q => q[1]);
    SK.moral.forEach(([s, q], i) => { const [isi, gbr] = pesanM[i], im = new Image(), c = document.createElement('canvas'); c.width = 1024; c.height = 760; const x = c.getContext('2d'); x.fillStyle = '#7a1a12'; x.fillRect(0, 0, 1024, 760); const tx = new T.CanvasTexture(c); tx.encoding = T.sRGBEncoding; tx.anisotropy = 8;
      im.onload = () => { x.fillStyle = '#f2c94c'; x.fillRect(0, 0, 1024, 760); x.drawImage(im, 16, 16, 992, 552); x.fillStyle = '#7a1a12'; x.fillRect(16, 568, 992, 176); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; let u = 62, L; do { x.font = `800 ${u}px "Trebuchet MS",Arial`; L = ['']; for (const k of isi.split(' ')) { const b = L[L.length - 1], n = b ? b + ' ' + k : k; if (x.measureText(n).width > 940) L.push(k); else L[L.length - 1] = n; } u -= 3; } while (L.length > 2); L.forEach((b, j) => x.fillText(b, 512, 656 + (j - (L.length - 1) / 2) * (u + 12))); tx.needsUpdate = true; }; im.src = gbr;
      const mt = new T.MeshStandardMaterial({ map: tx, roughness: .7 }), pol = new T.MeshStandardMaterial({ color: '#f2c94c' }), g = new T.Group(), m = new T.Mesh(new T.BoxGeometry(17, 12.6, .7), [pol, pol, pol, pol, mt, mt]); m.castShadow = true; g.add(m); const y = Z.di(s).y; for (const k of [-6, 6]) { const a = new T.Mesh(sil(.4, .4, 4 + y, 10), mKusam); a.position.set(k, -8 - y / 2, .1); a.castShadow = true; g.add(a); }
      pasang(g, s, q * 20.5, 9.5); g.rotation.set(0, Z.di(s).th + Math.PI + q * .6, 0); scene.add(g); });

    // ---- Lompatan, jalur cepat, cincin, benda ambil, kopi ----
    const panah = kanvas(256, 256, c => { c.fillStyle = '#123'; c.fillRect(0, 0, 256, 256); c.strokeStyle = '#37e9ff'; c.lineWidth = 26; for (let i = -1; i < 4; i++) { c.beginPath(); c.moveTo(30, i * 85 + 70); c.lineTo(128, i * 85 + 10); c.lineTo(226, i * 85 + 70); c.stroke(); } }, { ulang: true });
    const mPanah = new T.MeshStandardMaterial({ map: panah, emissive: '#ffffff', emissiveMap: panah, emissiveIntensity: .9, roughness: .5 });
    for (const q of FITUR.strip) { const m = new T.Mesh(new T.PlaneGeometry(5, 9).rotateX(-X).rotateY(Math.PI), mPanah); pasang(m, q.s, q.d, .07); m.receiveShadow = true; scene.add(m); }
    const mRamp = new T.MeshStandardMaterial({ map: kanvas(256, 256, c => { for (let i = -4; i < 8; i++) { c.fillStyle = i % 2 ? '#ffc928' : '#22262e'; c.beginPath(); c.moveTo(0, i * 64); c.lineTo(128, i * 64 - 64); c.lineTo(256, i * 64); c.lineTo(256, i * 64 + 64); c.lineTo(128, i * 64); c.lineTo(0, i * 64 + 64); c.fill(); } }), roughness: .5, side: T.DoubleSide });
    FITUR.cincin = [];
    for (const q of FITUR.ramp) { const sh = new T.Shape(); sh.moveTo(0, 0); sh.lineTo(q.p, 0); sh.lineTo(q.p, q.t); const g = new T.ExtrudeGeometry(sh, { depth: q.l * 2, bevelEnabled: false }); g.translate(0, 0, -q.l); g.rotateY(-X); const uv = g.attributes.uv, po = g.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, po.getX(i) / q.l / 2 + .5, po.getZ(i) / q.p); const m = new T.Mesh(g, mRamp); pasang(m, q.s, q.d); m.castShadow = m.receiveShadow = true; scene.add(m);
      const c = new T.Mesh(new T.TorusGeometry(3.4, .32, 14, 44), new T.MeshStandardMaterial({ color: '#ffc22e', emissive: '#ff9d00', emissiveIntensity: .9, metalness: .7, roughness: .25 })); pasang(c, q.s + 34, q.d, 7.2); scene.add(c); FITUR.cincin.push({ s: q.s + 34, d: q.d, y: 7.2, m: c }); }
    const ikon = { petir: '⚡', perisai: '🛡' }, warnaA = { petir: '#ffc928', perisai: '#29d3ff' };
    const tMap = kanvas(128, 128, c => { c.fillStyle = '#e9b04a'; c.fillRect(0, 0, 128, 128); c.strokeStyle = '#8a4f12'; c.lineWidth = 10; c.strokeRect(5, 5, 118, 118); c.fillStyle = '#b3241c'; c.font = '900 92px Arial Black,Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', 64, 70); }), mMap = new T.MeshStandardMaterial({ map: tMap, roughness: .5, emissive: '#ffffff', emissiveMap: tMap, emissiveIntensity: .25 }), gMap = new T.BoxGeometry(2.1, 2.1, 2.1);
    for (const a of FITUR.ambil.filter(a => a.jenis === 'kotak')) { const g = new T.Group(), m = new T.Mesh(gMap, mMap); m.castShadow = true; g.add(m); pasang(g, a.s, a.d, 1.7); scene.add(g); a.g = g; a.y0 = g.position.y; a.mati = 0; }
    for (const a of FITUR.ambil.filter(a => a.jenis !== 'kotak')) { const g = new T.Group(), c = new T.Mesh(sil(1.5, 1.5, .5, 30).rotateX(X), new T.MeshStandardMaterial({ color: '#14202b', roughness: .3 })), r = new T.Mesh(new T.TorusGeometry(1.5, .2, 10, 32), new T.MeshStandardMaterial({ color: warnaA[a.jenis], emissive: warnaA[a.jenis], emissiveIntensity: 1.1 }));
      const sh = new T.Shape(); if (a.jenis === 'petir') [[.25, 1], [-.65, -.15], [-.05, -.15], [-.25, -1], [.65, .2], [.05, .2]].forEach((v, i) => i ? sh.lineTo(...v) : sh.moveTo(...v)); else { sh.moveTo(0, .95); sh.lineTo(.75, .65); sh.quadraticCurveTo(.8, -.5, 0, -1); sh.quadraticCurveTo(-.8, -.5, -.75, .65); }
      const k = new T.Mesh(new T.ExtrudeGeometry(sh, { depth: .7, bevelEnabled: false }).translate(0, 0, -.35), r.material); g.add(c, r, k); pasang(g, a.s, a.d, 1.9); scene.add(g); a.g = g; a.y0 = g.position.y; a.mati = 0; }
    { const m = new T.MeshStandardMaterial({ color: SK.warna.cairan, roughness: .04, envMapIntensity: 1.6 }); for (const k of FITUR.kopi) { const sh = new T.Shape(); for (let i = 0; i <= 40; i++) { const a = i / 40 * 6.283, r = k.r * (1 + .13 * Math.sin(a * 3 + k.s) + .08 * Math.sin(a * 5)); i ? sh.lineTo(Math.cos(a) * r, Math.sin(a) * r) : sh.moveTo(Math.cos(a) * r, Math.sin(a) * r); } const o = new T.Mesh(new T.ShapeGeometry(sh, 2).rotateX(-X), m); pasang(o, k.s, k.d, .06); o.receiveShadow = true; scene.add(o); } }

    // ---- Kucing kantor ----
    function kucing(k) {
      const or = new T.Color('#e8893a'), tua = new T.Color('#b9541c'), put = new T.Color('#fff3e2'), t = new T.Color();
      const warnai = (g, f) => { const a = g.attributes.position, c = new Float32Array(a.count * 3); for (let i = 0; i < a.count; i++) { f(a.getX(i), a.getY(i), a.getZ(i)); t.toArray(c, i * 3); } g.setAttribute('color', new T.BufferAttribute(c, 3)); return g; };
      const loreng = v => t.copy(or).lerp(tua, Math.max(0, Math.min(1, v * 2.2 - .9))), m = std({ roughness: .95, envMapIntensity: .6 });
      const g = new T.Group(); const B = new T.SphereGeometry(1, 48, 32); B.scale(15, 17, 15); warnai(B, (x, y, z) => { loreng(Math.sin(y * .75) * .5 + .5); if (z > 9 && Math.abs(x) < 8) t.lerp(put, .9); }); const bd = bulu(B, { panjang: 2, lapis: 8, ulang: 6, mat: m }); bd.position.set(0, 13, -9); g.add(bd);
      const kep = new T.Group(); kep.position.set(0, 27, 0); g.add(kep); const H = new T.SphereGeometry(1, 64, 44); { const a = H.attributes.position; for (let i = 0; i < a.count; i++) { let x = a.getX(i), y = a.getY(i), z = a.getZ(i); const pipi = Math.max(0, 1 - Math.hypot(y + .3, (Math.abs(x) - .6) * 1.2)); a.setXYZ(i, x * (12.5 + pipi * 2.2), y * 10.6, z * 10.8 + pipi * 1.2); } H.computeVertexNormals(); { const n = H.attributes.normal; for (let j = 0; j <= 44; j++) { const q = j * 65, w = q + 64, x = n.getX(q) + n.getX(w), y = n.getY(q) + n.getY(w), z = n.getZ(q) + n.getZ(w), l = Math.hypot(x, y, z) || 1; n.setXYZ(q, x / l, y / l, z / l); n.setXYZ(w, x / l, y / l, z / l); } } }
      warnai(H, (x, y, z) => { loreng(y > 2 ? Math.sin(x * 1.25 + 1.57) * .5 + .5 : Math.abs(x) > 8 ? Math.sin(y * 1.3) * .5 + .5 : 0); const q = Math.hypot(x * .8, y + 5.5); if (z > 0 && q < 6.5) t.lerp(put, Math.min(1, (6.5 - q) * .8)); }); kep.add(bulu(H, { panjang: 1.5, lapis: 12, ulang: 7, mat: m }));
      const mo = [[bola(2.6), '#fff8ee', -1.9, -4.4, 10.6, 0, 0, 0, [1, .78, .8]], [bola(2.6), '#fff8ee', 1.9, -4.4, 10.6, 0, 0, 0, [1, .78, .8]], [bola(1.05), '#ef7c86', 0, -2.5, 12.6, 0, 0, 0, [1.3, .85, .8]], [bola(1.6), '#fff8ee', 0, -6.6, 9.8]];
      for (const s of [-1, 1]) { mo.push([new T.ConeGeometry(4.2, 7.6, 20), '#d9762e', s * 7.6, 10.2, -1, .05, 0, -s * .42, [1, 1, .55]], [new T.ConeGeometry(2.8, 5.6, 20), '#f5a79a', s * 7.5, 9.8, .7, .05, 0, -s * .42, [1, 1, .45]]); for (let i = 0; i < 3; i++) mo.push([sil(.05, .09, 11, 5), '#fff', s * 8.4, -3.4 - i * 1.1, 10.4, 0, s * -.25, X + s * (i - 1) * -.14]); }
      const muka = new T.Mesh(gabung(mo), std({ roughness: .7 })); muka.castShadow = true; kep.add(muka);
      const mata = [-1, 1].map(s => { const e = new T.Group(); e.position.set(s * 4.7, 1.1, 9); e.rotation.y = s * .32; e.add(new T.Mesh(gabung([[bola(2.75, 28, 20), '#20140c', 0, 0, -.25], [bola(2.55, 28, 20), '#ffc62e', 0, 0, .15]]), std({ roughness: .05, envMapIntensity: 1.6 }))); const pu = new T.Mesh(gabung([[bola(1.65, 24, 18), '#0c0806', 0, 0, 1.35, 0, 0, 0, [1, 1.1, .85]]]), std({ roughness: .03, envMapIntensity: 1.4 })); e.add(pu); const ki = new T.Mesh(bola(.52), new T.MeshBasicMaterial({ color: '#fff' })); ki.position.set(.7, .95, 2.5); e.add(ki); kep.add(e); return e; });
      const cakar = new T.Group(); cakar.position.set(0, 12, 3); g.add(cakar); const lg = new T.CylinderGeometry(3.3, 3.7, 20, 28, 12); warnai(lg, (x, y) => loreng(Math.sin(y * 1.1) * .5 + .5)); lg.rotateX(X); lg.translate(0, 0, 10); const LG = bulu(lg, { panjang: 1, lapis: 7, ulang: 4, mat: m }); cakar.add(LG);
      const tp = new T.SphereGeometry(4.5, 36, 24); tp.scale(1.08, .78, 1.15); warnai(tp, () => t.copy(put)); const TP = bulu(tp, { panjang: .8, lapis: 7, ulang: 4, mat: m }); TP.position.z = 20; cakar.add(TP); const jari = new T.Mesh(gabung([-1, 0, 1].flatMap(i => [[bola(1.7), '#fff3e2', i * 2.5, -.7, 23.6 - Math.abs(i) * .7], [bola(.8), '#ef9a98', i * 2.5, -1.9, 23.7 - Math.abs(i) * .7]])), std({ roughness: .9 })); jari.castShadow = true; cakar.add(jari);
      const a = Z.di(k.s); Z.dunia(k.s, k.sisi * 29, 0, g.position); g.position.y = -.5; g.rotation.y = Math.atan2(k.sisi * Math.cos(a.th), -k.sisi * Math.sin(a.th)); scene.add(g);
      // papan nama meja milik MPUSakti, menghadap pembalap yang datang
      const p = new T.Vector3(), pn = new T.Group(); Z.dunia(k.s - 13, k.sisi * 19, 0, pn.position); Z.dunia(k.s - 60, k.sisi * 3, 0, p); pn.rotation.y = Math.atan2(p.x - pn.position.x, p.z - pn.position.z); scene.add(pn);
      const kayu = new T.Mesh(gabung([[kotak(15, 4.6, 1.4, .4), '#6b3a1c', 0, 2.9, 0, -.16], [kotak(16, .8, 4, .3), '#4a2610', 0, .4, 0]]), std({ roughness: .5 })); kayu.castShadow = true; pn.add(kayu);
      const nm = new T.Mesh(new T.PlaneGeometry(14, 3.7), new T.MeshStandardMaterial({ map: tulisan('MPUSakti', { w: 768, h: 203, latar: '#15181e', warna: '#ffd447', ukuran: 118, tepi: '#ffd447' }), roughness: .4 })); nm.position.set(0, 2.95, .78); nm.rotation.x = -.16; pn.add(nm);
      k.t = -1; Object.assign(k, { g, kep, mata, cakar, kena: false }); return k;
    }
    FITUR.kucing.forEach(kucing);
    // ---- Stempel penghantam dan pensil menggelinding ----
    for (const q of FITUR.stempel) { const o = new T.Mesh(stempelG, mKilap); o.castShadow = true; o.scale.setScalar(1.05); pasang(o, q.s, q.d); scene.add(o); const cap = new T.Mesh(new T.PlaneGeometry(9, 9).rotateX(-X).rotateY(Math.PI), new T.MeshBasicMaterial({ map: kanvas(256, 256, c => { c.strokeStyle = c.fillStyle = '#ff3b30'; c.lineWidth = 12; c.beginPath(); c.arc(128, 128, 112, 0, 7); c.stroke(); c.lineWidth = 5; c.beginPath(); c.arc(128, 128, 94, 0, 7); c.stroke(); c.font = '900 42px Arial Black'; c.textAlign = 'center'; c.fillText(SK.teks.cap, 128, 144); }), transparent: true, depthWrite: false })); pasang(cap, q.s, q.d, .09); scene.add(cap); q.o = o; q.cap = cap; q.y0 = o.position.y; q.y = 0; }
    { const g = pensilG('#ffc928', 9, .95); g.translate(0, meja_ ? -7.5 : -4.5, 0); g.rotateX(X); FITUR.pensil.forEach((q, i) => { const o = new T.Mesh(g, mKusam); o.castShadow = true; scene.add(o); q.o = o; q.f = i * 2.1; }); }
    // Uap kopi
    const mU = new T.SpriteMaterial({ map: kanvas(128, 128, c => { const g = c.createRadialGradient(64, 64, 4, 64, 64, 62); g.addColorStop(0, 'rgba(255,250,240,.5)'); g.addColorStop(1, 'rgba(255,250,240,0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); }), transparent: true, depthWrite: false, opacity: .5 });
    for (const q of (taruh.gelas || []).slice(0, 24)) for (let i = 0; i < 3; i++) { const o = new T.Sprite(mU); scene.add(o); bergerak.push({ o, x: q.x, y: 13 * q.k, z: q.z, f: i / 3, k: q.k }); }
    // Cahaya
    const hemi = new T.HemisphereLight(SK.malam ? '#a49cff' : meja_ ? '#fff1da' : '#d9ecff', SK.malam ? '#5a3a6a' : meja_ ? '#8a5a3a' : '#8d8f78', SK.malam ? .66 : meja_ ? .38 : .46); scene.add(hemi); const sun = new T.DirectionalLight(SK.malam ? '#b9c8ff' : meja_ ? '#ffe2b0' : '#fff0d6', SK.malam ? .95 : meja_ ? 1.9 : 1.6); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); const sc = sun.shadow.camera; sc.left = sc.bottom = -85; sc.right = sc.top = 85; sc.near = 20; sc.far = 420; sun.shadow.bias = -.0004; sun.shadow.normalBias = .12; scene.add(sun, sun.target);
    if (meja_) { suasana.fog = new T.Fog('#d9b183', 150, 760); suasana.background = new T.Color('#d2a877'); }

    const stempelY = (q, w) => { const t = ((w + q.s * .01) % 2.6); return t < 1.3 ? 13 : t < 1.5 ? 13 * (1 - ((t - 1.3) / .2) ** 2) : t < 1.9 ? 0 : 13 * (t - 1.9) / .7; };
    function gerak(dt, w, pem) { // pem: pemain {s, v}
      panah.offset.y = -w * 1.6 % 1; if (tambahan) tambahan(dt, w);
      for (const a of FITUR.ambil) { a.mati = Math.max(0, a.mati - dt); a.g.visible = a.mati <= 0; a.g.rotation.y += dt * 2.2; a.g.position.y = a.y0 + Math.sin(w * 3 + a.s) * .25; }
      for (const c of FITUR.cincin) c.m.scale.setScalar(1 + Math.sin(w * 5) * .03);
      for (const q of FITUR.stempel) { const l = q.y; q.y = stempelY(q, w); q.turun = q.y < l - .01; q.brak = q.y === 0 && l > 0; q.o.position.y = q.y0 + q.y; q.cap.material.opacity = .45 + .4 * (1 - q.y / 13); }
      for (const q of FITUR.pensil) { q.d = Math.sin(w * 1.25 + q.f) * 4.6; pasang(q.o, q.s, q.d, .98); q.o.rotation.order = 'YXZ'; q.o.rotation.z = q.d / .95; }
      for (const k of FITUR.kucing) { if (pem.tanpaKucing) { k.g.visible = k.awas = k.hantam = k.brak = k.mulai = false; k.t = -1; k.jarak = 999; continue; } // MPUSakti sedang turun balapan sendiri
        const j = Z.selisih(k.s, pem.s); k.jarak = j; if (pem.jam != null) { const t0 = (pem.jam + k.s * .013) % 5.4; k.mulai = k.t < 0 && t0 < 3.4 && pem.jam > 0; k.t = t0 < 3.4 && pem.jam > 0 ? t0 - dt : -1; } // online: semua pemain melihat ayunan yang sama
        else
        if (k.t < 0 && j > 0 && j < Math.max(20, pem.v) * 1.75 && j > 20) { k.t = 0; k.kena = false; k.mulai = true; }
        if (k.t >= 0) { k.t += dt; if (k.t > 3.4) k.t = -1; }
        const t = k.t; let ax = -.35 + Math.sin(w * 1.5) * .05, z = 3; k.awas = t >= 0 && t < 1.7;
        if (t >= 0) { if (t < 1.3) { ax = -.35 - .75 * mulus(0, .6, t) + Math.sin(t * 24) * .03; z = 0; } else if (t < 1.55) { const q = mulus(1.3, 1.55, t); ax = -1.1 + 1.55 * q; z = 8 * q; } else if (t < 2.3) { ax = .45; z = 8; } else { const q = mulus(2.3, 3.2, t); ax = .45 - .8 * q; z = 8 - 5 * q; } }
        k.hantam = t > 1.45 && t < 2.3; k.brak = t >= 1.55 && t - dt < 1.55; k.cakar.rotation.x = ax; k.cakar.position.z = z;
        const e = j > -25 && j < 190 ? Math.max(-.75, Math.min(.75, j / 65 * k.sisi)) : Math.sin(w * .5) * .4; k.kep.rotation.y += (e - k.kep.rotation.y) * Math.min(1, dt * 5); k.kep.rotation.z = Math.sin(w * .9) * .05; k.kep.rotation.x = .2 + Math.sin(w * 1.3) * .03; const kd = (w + k.s) % 4.2 < .14 ? .1 : 1; k.mata.forEach(m => m.scale.y = kd); k.g.visible = Math.abs(j) < 420 || pem.menu;
      }
      for (const u of bergerak) { const t = (w * .22 + u.f) % 1; u.o.position.set(u.x + Math.sin(t * 5 + u.f * 9) * 1.5, u.y + t * 13, u.z); u.o.scale.setScalar((4 + t * 8) * u.k); u.o.visible = (u.x - sun.target.position.x) ** 2 + (u.z - sun.target.position.z) ** 2 < 32000; }
    }
    function cahaya(x, y, z) { const q = 170 / 2048 * 4; x = Math.round(x / q) * q; z = Math.round(z / q) * q; sun.target.position.set(x, y, z); sun.position.set(x + 95, y + 150, z - 80); }
    const pakai = ya => { scene.visible = ya; if (ya) Object.assign(induk, suasana); };
    return { Z, SK, pakai, FITUR, PINTAS, kanan, diSekat, gerak, cahaya, sun, jumlahBenda: ada.length };
  }
  window.ARENA = { buat };
})();
