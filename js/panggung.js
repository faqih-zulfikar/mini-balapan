// Panggung pemilihan pembalap: meja putar berbentuk cap stempel, latar sinar sewarna gokart, kertas melayang, dan pembalap yang bereaksi.
(function () {
  const T = THREE, X = Math.PI / 2, jepit = (x, a, b) => Math.min(b, Math.max(a, x));
  const LAGU = [['khas', ''], ['girang', 'satu'], ['jahil', ''], ['ngotot', '', 1], ['kaget', 'pipi'], ['khas', ''], ['girang', 'dua'], ['kesal', ''], ['ngotot', '', 1]]; // raut, tangan, menyalakan nitro
  function buat() {
    const scene = new T.Scene(), kam = new T.PerspectiveCamera(28, 1, .3, 120), w1 = new T.Color(), w2 = new T.Color(), tuju1 = new T.Color('#803020'), tuju2 = new T.Color('#ffc928');
    const sinar = new T.ShaderMaterial({ depthWrite: false, uniforms: { a: { value: w1 }, b: { value: w2 }, t: { value: 0 } }, vertexShader: 'varying vec2 u;void main(){u=uv-vec2(.5,.47);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: 'varying vec2 u;uniform vec3 a,b;uniform float t;void main(){float r=length(u),s=smoothstep(-.06,.06,sin(atan(u.y,u.x)*11.+t*.35));vec3 c=mix(a*.3,a*.62,s);c+=mix(a,b,.55)*exp(-r*r*55.)*.75;c*=1.-smoothstep(.08,.42,r)*.72;gl_FragColor=vec4(c,1.);}' });
    const latar = new T.Mesh(new T.PlaneGeometry(110, 110), sinar); latar.position.set(0, 1, -22); scene.add(latar);
    const mL = new T.MeshStandardMaterial({ color: '#2a1a14', roughness: .35 }); mL.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <dithering_fragment>', '#include <dithering_fragment>\ngl_FragColor.a=.45;'); }; // alfa kecil = lantai memantul pada mutu Bagus
    const lantai = new T.Mesh(new T.CircleGeometry(20, 64).rotateX(-X), mL); lantai.receiveShadow = true; lantai.position.y = -.36; scene.add(lantai);
    const meja = new T.Group(); scene.add(meja);
    const cap = ALAT.kanvas(1024, 1024, (c, w) => { c.fillStyle = '#f4ead2'; c.fillRect(0, 0, w, w); c.translate(w / 2, w / 2); c.strokeStyle = c.fillStyle = '#b3241c'; for (const [r, l] of [[470, 16], [440, 6], [300, 8]]) { c.lineWidth = l; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); } const s = 'LULUS UJI LAYAK JALAN ★ DINAS SANGAT SEGERA ★ '; c.font = '900 84px Arial Black,Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; for (let i = 0; i < s.length; i++) { c.save(); c.rotate(i / s.length * 6.2832); c.fillText(s[i], 0, -370); c.restore(); } });
    const atas = new T.Mesh(new T.CircleGeometry(3.15, 72).rotateX(-X), new T.MeshStandardMaterial({ map: cap, roughness: .6, color: '#a99c88', envMapIntensity: .5 })); atas.receiveShadow = true; atas.position.y = .005; meja.add(atas);
    const badan = new T.Mesh(ALAT.gabung([[new T.CylinderGeometry(3.3, 3.45, .36, 72), '#3a2118', 0, -.18, 0], [new T.TorusGeometry(3.24, .1, 12, 84), '#e7b23a', 0, 0, 0, X]]), new T.MeshStandardMaterial({ vertexColors: true, roughness: .25, metalness: .25 })); badan.castShadow = badan.receiveShadow = true; meja.add(badan);
    const mN = new T.MeshBasicMaterial({ color: '#fff' }), neon = new T.Mesh(new T.TorusGeometry(3.56, .045, 8, 90).rotateX(X), mN); neon.position.y = -.33; scene.add(neon);
    const n = 20, kertas = new T.InstancedMesh(new T.PlaneGeometry(.62, .86), new T.MeshStandardMaterial({ color: '#b9b2a6', envMapIntensity: .6, side: T.DoubleSide, roughness: .8 }), n), o3 = new T.Object3D(), K = Array.from({ length: n }, () => ({ x: (Math.random() - .5) * 20, y: Math.random() * 11, z: -3 - Math.random() * 9, f: Math.random() * 6, v: .35 + Math.random() * .5 })); kertas.frustumCulled = false; scene.add(kertas);
    const utama = new T.DirectionalLight('#fff1d8', 1.75), tepi = new T.DirectionalLight('#ffffff', 1.5); utama.position.set(5, 8.5, 7); utama.castShadow = true; utama.shadow.mapSize.set(1024, 1024); Object.assign(utama.shadow.camera, { left: -5, right: 5, top: 6, bottom: -4, near: 2, far: 24 }); utama.shadow.bias = -.0005; utama.shadow.normalBias = .04; tepi.position.set(-6, 5, -7); scene.add(utama, tepi, new T.HemisphereLight('#fff4e4', '#6a4030', .62));
    let k = null, umur = 0, geser = 0, putar = 0;
    function lepas() { if (!k) return; const r = k.r; scene.remove(r.g); r.g.rotation.set(0, 0, 0); r.dalam.rotation.set(0, 0, 0); r.kepala.scale.set(1, 1, 1); k = null; }
    function pasang(q, env) {
      lepas(); k = q; umur = 0; putar = geser = 0; scene.environment = env; tuju1.set(q.p.kart); tuju2.set(q.p.aksen || '#ffc928'); { const h = {}; tuju1.getHSL(h); tuju1.setHSL(h.h, Math.min(.85, h.s), jepit(h.l, .12, .34)); } tepi.color.copy(tuju2).lerp(new T.Color('#fff'), .4); mN.color.copy(tuju2).multiplyScalar(1.7);
      const r = q.r; r.g.visible = true; r.g.position.set(0, 0, 0); r.isi.rotation.set(0, 0, 0); r.poros.rotation.set(0, 0, 0); r.perisai.visible = false; r.g.scale.setScalar(q.p.id === 'mpus' ? 1.12 : 1); scene.add(r.g);
    }
    function gerak(dt, w) {
      umur += dt; sinar.uniforms.t.value = w; const h = Math.min(1, dt * 5); w1.lerp(tuju1, h); w2.lerp(tuju2, h); mL.color.copy(w1).multiplyScalar(.28);
      K.forEach((q, i) => { q.y -= q.v * dt; if (q.y < -.3) { q.y = 11; q.x = (Math.random() - .5) * 20; } o3.position.set(q.x + Math.sin(w * .8 + q.f) * .8, q.y, q.z); o3.rotation.set(w * .7 + q.f, w * .5 + q.f * 2, Math.sin(w + q.f)); o3.updateMatrix(); kertas.setMatrixAt(i, o3.matrix); }); kertas.instanceMatrix.needsUpdate = true;
      if (!k) return; const r = k.r, m = 1 - Math.pow(1 - Math.min(1, umur / .9), 3), jt = Math.min(1, umur / .38), y = jt < 1 ? 2.6 * (1 - jt * jt) : Math.abs(Math.sin((umur - .38) * 11)) * .32 * Math.max(0, 1 - (umur - .38) * 2.2); // masuk: jatuh, memantul, sambil berputar
      geser += (putar - geser) * Math.min(1, dt * 10); const ry = .5 + Math.sin(w * .55) * .28 + (1 - m) * -5.2 + geser; r.g.rotation.y = meja.rotation.y = ry; r.g.position.y = y + (r.terbang ? .1 : 0);
      const [e, p, api] = umur < 1.7 ? ['girang', 'dua'] : LAGU[((umur - 1.7) / 2.3 | 0) % LAGU.length]; r.raut(e === 'khas' ? RAUT.khas(k) : e); r.pose(p || 'setir'); const t = ((umur - 1.7) / 2.3 % 1 + 1) % 1, pop = umur < 1.7 ? 0 : Math.max(0, 1 - t * 7), c = Math.sin(pop * 9) * pop * .2;
      r.kepala.scale.set(1 - c * .7, 1 + c, 1 - c * .7); let a = ((-ry + Math.PI) % 6.2832 + 6.2832) % 6.2832 - Math.PI; if (Math.abs(a) > 1.7) a *= .2; r.kepala.rotation.set(e === 'kaget' ? -.12 : .04 + Math.sin(w * 2) * .03, r.kepala.rotation.y + (jepit(a, -.85, .85) - r.kepala.rotation.y) * Math.min(1, dt * 7), e === 'girang' ? Math.sin(w * 9) * .1 : Math.sin(w * 1.4) * .05); r.kepala.position.y = r.kepalaY + (e === 'girang' ? Math.abs(Math.sin(w * 9)) * .1 : Math.sin(w * 2.4) * .015);
      r.dalam.position.y = -.9 + (r.terbang ? .25 + Math.sin(w * 3.1) * .14 : api ? Math.sin(w * 46) * .018 : Math.sin(w * 30) * .005); r.dalam.rotation.x = api ? -.035 : 0; r.roda.forEach((q, i) => { if (api) q.o.rotation.x += dt * 26; if (i < 2) q.a.rotation.y = Math.sin(w * 1.1) * .32; });
      r.api.forEach(f => { const s = api ? 1 + Math.random() * .3 : .001; f.visible = !!api; f.scale.set(1.15, 1.15, s * .8); }); r.mA.color.set('#2a86ff').multiplyScalar(3.2); r.syal.forEach((q, i) => { q.rotation.x = -.25 * (i ? .5 : 1) + Math.sin(w * 3 - i * .9) * .12; q.rotation.y = Math.sin(w * 2.2 - i * .8) * .12; });
      if (r.terbang) { r.terbang.naik.rotation.x = .05 + Math.sin(w * 2.3) * .05; for (const s of r.terbang.sayap) s.a.rotation.z = s.s * ((r.terbang.dasar || .35) + Math.sin(w * (r.terbang.sakti ? 24 : 38)) * (r.terbang.amp || .75)); if (r.terbang.gaya) r.terbang.gaya(dt, w, umur < 2.2 ? 0 : 1, !!api, false, 0); } // tegak sebentar, lalu rebah meluncur
    }
    // kotak: bagian layar yang kosong untuk panggung, dalam piksel tata letak
    function atur(W, H, el) { const cx = el.offsetLeft + el.offsetWidth / 2, tn = Math.tan(14 * Math.PI / 180), d = jepit(5.2 / (2 * tn * Math.max(.35, el.offsetWidth / H)), 11, 22); kam.aspect = W / H; kam.setViewOffset(W, H, W / 2 - cx, 0, W, H); kam.position.set(0, 3.1, d); kam.lookAt(0, 1.72, 0); kam.updateProjectionMatrix(); }
    return { scene, kam, pasang, lepas, gerak, atur, seret(dx) { putar += dx; }, get isi() { return k; } };
  }
  window.PANGGUNG = { buat };
})();
