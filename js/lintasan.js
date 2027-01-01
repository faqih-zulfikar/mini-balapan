// Lintasan: kurva tertutup di atas meja. Posisi kart memakai koordinat (s, d):
// s = jarak sepanjang lintasan, d = geser ke kanan dari garis tengah.
(function (G) {
  const T = G.THREE || require('./three.min.js');
  const beda = a => Math.atan2(Math.sin(a), Math.cos(a));
  function buat(TITIK) {
  const kurva = new T.CatmullRomCurve3(TITIK.map(p => new T.Vector3(...p)), true, 'centripetal');
  kurva.arcLengthDivisions = 4000;
  const N = 2400;
  const P = [], TH = new Float32Array(N), K = new Float32Array(N), SL = new Float32Array(N);
  // Haluskan titik mentah supaya tikungan tajam melebar, lalu bagi ulang dengan jarak sama.
  let M = []; for (let i = 0; i < 800; i++) M.push(kurva.getPointAt(i / 800));
  for (let u = 0; u < 3; u++) M = M.map((_, i) => { const v = new T.Vector3(); for (let j = -9; j <= 9; j++) v.add(M[(i + j + 800) % 800]); return v.divideScalar(19); });
  const halus = new T.CatmullRomCurve3(M, true); halus.arcLengthDivisions = 6000;
  const L = halus.getLength();
  for (let i = 0; i < N; i++) P.push(halus.getPointAt(i / N));
  for (let i = 0; i < N; i++) {
    const a = P[(i + N - 2) % N], b = P[(i + 2) % N];
    TH[i] = Math.atan2(b.x - a.x, b.z - a.z); SL[i] = (b.y - a.y) / (4 * L / N);
  }
  const mentah = new Float32Array(N);
  for (let i = 0; i < N; i++) mentah[i] = -beda(TH[(i + 4) % N] - TH[(i + N - 4) % N]) / (8 * L / N);
  for (let i = 0; i < N; i++) { let t = 0; for (let j = -8; j <= 8; j++) t += mentah[(i + j + N) % N]; K[i] = t / 17; }
  const bungkus = s => ((s % L) + L) % L;
  function di(s) { // arah, lengkung, dan tinggi pada jarak s
    const f = bungkus(s) / L * N, i = Math.floor(f) % N, j = (i + 1) % N, t = f - Math.floor(f);
    return { x: P[i].x + (P[j].x - P[i].x) * t, y: P[i].y + (P[j].y - P[i].y) * t, z: P[i].z + (P[j].z - P[i].z) * t,
      th: TH[i] + beda(TH[j] - TH[i]) * t, k: K[i] + (K[j] - K[i]) * t, sl: SL[i] + (SL[j] - SL[i]) * t };
  }
  function dunia(s, d, y, out) {
    const a = di(s); out = out || new T.Vector3();
    return out.set(a.x - Math.cos(a.th) * d, a.y + (y || 0), a.z + Math.sin(a.th) * d);
  }
  const selisih = (a, b) => { let x = bungkus(a - b); return x > L / 2 ? x - L : x; };
  function jarak(x, z) { let m = 1e9; for (let i = 0; i < N; i += 6) { const q = (P[i].x - x) ** 2 + (P[i].z - z) ** 2; if (q < m) m = q; } return Math.sqrt(m); }
  return { L, N, P, TH, K, di, dunia, bungkus, selisih, jarak, beda, LEBAR: 9 };
  }
  // Jalur dari titik sudut [x, z, jari-jari]: lurus di antaranya, melengkung di sudut.
  function sudut(S, skala = 1) {
    const o = [], n = S.length; for (let i = 0; i < n; i++) {
      const [x, z, r] = S[i], a = S[(i + n - 1) % n], b = S[(i + 1) % n], u = [a[0] - x, a[1] - z], v = [b[0] - x, b[1] - z], lu = Math.hypot(...u), lv = Math.hypot(...v); u[0] /= lu; u[1] /= lu; v[0] /= lv; v[1] /= lv;
      if (!r) { o.push([x * skala, 0, z * skala]); continue; }
      const q = Math.acos(Math.max(-1, Math.min(1, u[0] * v[0] + u[1] * v[1]))), t = r / Math.tan(q / 2), h = r / Math.sin(q / 2), m = [u[0] + v[0], u[1] + v[1]], lm = Math.hypot(...m), cx = x + m[0] / lm * h, cz = z + m[1] / lm * h;
      const a0 = Math.atan2(z + u[1] * t - cz, x + u[0] * t - cx), da = beda(Math.atan2(z + v[1] * t - cz, x + v[0] * t - cx) - a0);
      for (let k = 0; k <= 6; k++) o.push([(cx + Math.cos(a0 + da * k / 6) * r) * skala, 0, (cz + Math.sin(a0 + da * k / 6) * r) * skala]);
    } return o;
  }
  G.LINTASAN = { buat, sudut };
})(typeof window === 'undefined' ? globalThis : window);
