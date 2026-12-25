// Panggung 3D: mesin cerita di layar pertama, lalu satu kaleng besar yang menemani tiap cerita.
import * as T from './pustaka/three.js';
import { KALENG, buatLabel, namaKaleng, pasHuruf, teksMesin } from './label.js';
import { pasangAdegan } from './adegan.js';
import { pasangJudul } from './judul.js';

const TENANG = matchMedia('(prefers-reduced-motion: reduce)');
const URUTAN = ['belok', 'sendirian', 'bengong', 'rexybraw', 'sekarang', 'jepang'];
const TINGGI = 10;                 // tinggi layar dalam satuan 3D
const cari = (s, d = document) => d.querySelector(s);

export async function nyalakan() {
  const kanvas = cari('#panggung');
  const gl = new T.WebGLRenderer({ canvas: kanvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  gl.setPixelRatio(Math.min(devicePixelRatio, 2));
  gl.toneMapping = T.NeutralToneMapping;
  gl.toneMappingExposure = 1.05;
  gl.shadowMap.enabled = true;
  gl.shadowMap.type = T.PCFSoftShadowMap;

  await Promise.all(['40px "Dela Gothic One"', '700 40px "Zen Kaku Gothic New"'].map((f) => document.fonts.load(f)));

  const adegan = pasangAdegan(cari('.latar'));
  const bunyi = (nama) => document.dispatchEvent(new CustomEvent('bunyi', { detail: nama }));
  const layar = new T.Scene();
  layar.environment = studio(gl);
  const kamera = new T.PerspectiveCamera(26, 1, 1, 60);
  kamera.position.z = TINGGI / 2 / Math.tan(T.MathUtils.degToRad(13));

  const lampu = new T.DirectionalLight('#fff', 2.1);
  lampu.position.set(-5, 8, 11);
  lampu.castShadow = true;
  lampu.shadow.mapSize.set(1024, 1024);
  Object.assign(lampu.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 2, far: 30 });
  lampu.shadow.radius = 5; lampu.shadow.bias = -0.0006; lampu.shadow.normalBias = 0.03;
  layar.add(lampu);

  // ---------- Bahan dan bentuk ----------
  const logam = new T.MeshStandardMaterial({ color: '#dfe3e8', metalness: 1, roughness: .26 });
  const tekstur = (c) => {
    const t = new T.CanvasTexture(c);
    t.colorSpace = T.SRGBColorSpace;
    t.anisotropy = gl.capabilities.getMaxAnisotropy();
    return t;
  };
  const label = {};
  const labelUntuk = (id, skala) => (label[id + skala] ??= tekstur(buatLabel(id, skala)));
  const putar = (titik, n = 64) => new T.LatheGeometry(titik.map(([x, y]) => new T.Vector2(x, y)), n);

  const bentukKaleng = {
    badan: new T.CylinderGeometry(.66, .66, 1.94, 72, 1, true),
    bahu: putar([[.66, .97], [.655, 1.0], [.62, 1.06], [.56, 1.13]]),
    kaki: putar([[.5, -1.13], [.55, -1.1], [.63, -1.03], [.66, -.97]]),
    bibir: putar([[.56, 1.13], [.55, 1.15], [.565, 1.175], [.555, 1.2], [.53, 1.2], [.515, 1.17], [.5, 1.125], [.47, 1.12], [0, 1.12]]),
    alas: putar([[0, -1.02], [.3, -1.06], [.43, -1.13], [.46, -1.15], [.5, -1.13]]),
    cincin: new T.TorusGeometry(.13, .035, 10, 32),
    paku: new T.CylinderGeometry(.05, .06, .05, 20),
    lubang: new T.CircleGeometry(.17, 32),
  };
  function buatKaleng(id, skala) {
    const k = new T.Group();
    const kertas = new T.MeshPhysicalMaterial({ map: labelUntuk(id, skala), metalness: .12, roughness: .4, clearcoat: .45, clearcoatRoughness: .14 });
    const cat = new T.MeshPhysicalMaterial({ color: KALENG[id].dasar, metalness: .12, roughness: .4, clearcoat: .45, clearcoatRoughness: .14 });
    const badan = new T.Mesh(bentukKaleng.badan, kertas);
    badan.rotation.y = Math.PI / 2 * -1 + Math.PI;      // sisi depan label menghadap kamera
    const tab = new T.Group();
    const cincin = new T.Mesh(bentukKaleng.cincin, logam);
    cincin.rotation.x = Math.PI / 2; cincin.scale.set(1, 1.25, 1); cincin.position.z = -.1;
    tab.add(cincin, new T.Mesh(bentukKaleng.paku, logam));
    tab.position.set(0, 1.15, .06);
    const lubang = new T.Mesh(bentukKaleng.lubang, new T.MeshBasicMaterial({ color: '#120a09' }));
    lubang.rotation.x = -Math.PI / 2; lubang.position.set(0, 1.126, .27); lubang.scale.set(1.15, .85, 1); lubang.visible = false;
    k.add(badan, new T.Mesh(bentukKaleng.bahu, cat), new T.Mesh(bentukKaleng.kaki, cat), new T.Mesh(bentukKaleng.bibir, logam), new T.Mesh(bentukKaleng.alas, logam), tab, lubang);
    k.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    lubang.castShadow = false;
    Object.assign(k.userData, { kertas, cat, tab, lubang });
    return k;
  }

  const mesin = buatMesin();
  layar.add(mesin.grup);
  const besar = buatKaleng('belok', 1);
  const poros = new T.Group();      // poros memberi kemiringan, kaleng berputar di dalamnya
  poros.add(besar); layar.add(poros);
  const bayang = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: tekstur(bayangan()), transparent: true, depthWrite: false }));
  layar.add(bayang);
  const buih = buatBuih();
  layar.add(buih.mesh);

  // ---------- Ukuran dan letak, mengikuti kotak di halaman ----------
  let lebar = 0, tinggi = 0;
  const satuan = () => TINGGI / tinggi;
  function ukur() {
    lebar = kanvas.clientWidth; tinggi = kanvas.clientHeight;
    gl.setSize(lebar, tinggi, false);
    kamera.aspect = lebar / tinggi; kamera.updateProjectionMatrix();
    adegan.ukur(cari('#mesin'));
  }
  const letak = (el) => {
    const r = el.getBoundingClientRect();
    return { x: (r.left + r.width / 2 - lebar / 2) * satuan(), y: -(r.top + r.height / 2 - tinggi / 2) * satuan(), w: r.width * satuan(), h: r.height * satuan() };
  };

  // ---------- Keadaan ----------
  const tempatMesin = cari('#tempat-mesin');
  const bab = [...document.querySelectorAll('.bab')];
  const semua = [cari('#mesin'), ...bab];
  const penunjuk = new T.Vector2();
  const k = { x: 0, y: -12, s: 1, sudut: 0, laju: 0, miring: .12, tujuan: null, isi: 'belok', seret: false, lonjak: 0, tunggu: 0 };
  let aktif = null, kunci = null, sorot = null, jatuh = null, getar = 0, buka = 0, targetBuka = 0;
  const dibuka = new Set();

  function gantiIsi(id) {
    k.isi = id;
    besar.userData.kertas.map = labelUntuk(id, 1);
    besar.userData.cat.color.set(KALENG[id].dasar);
    targetBuka = dibuka.has(id) ? 1 : 0; buka = targetBuka;
  }
  function bukaLatar(el) {
    const t = cari('.tempat>div', el)?.getBoundingClientRect();
    adegan.tampil(el.id, t ? t.left + t.width / 2 : lebar / 2, lebar >= 900 ? tinggi / 2 : tinggi * .28);
  }
  function pilihAktif() {
    let kini = semua[0];
    for (const s of semua) if (s.getBoundingClientRect().top < tinggi * .55) kini = s;
    if (kunci) { if (kini === kunci.el || performance.now() > kunci.batas) kunci = null; else return; }
    if (kini === aktif) return;
    const dari = aktif; aktif = kini; bukaLatar(kini);
    document.documentElement.style.setProperty('--aktif', kini.style.getPropertyValue('--latar'));
    if (kini === semua[0]) return;
    if (!dari || dari === semua[0]) { gantiIsi(kini.id); k.laju = 7; }
    else { k.laju = 15 * (semua.indexOf(kini) > semua.indexOf(dari) ? 1 : -1); k.tujuan = kini.id; k.saat = performance.now() + (TENANG.matches ? 0 : 190); }
  }

  // Kalau tulisan di halaman diganti, gambar ulang label dan papan namanya
  document.addEventListener('teks-berubah', () => {
    for (const kunciLabel in label) {
      const [, id, skala] = kunciLabel.match(/^([a-z]+)(.+)$/);
      label[kunciLabel].image = buatLabel(id, +skala); label[kunciLabel].needsUpdate = true;
    }
    mesin.perbarui();
  });

  // ---------- Pencet kaleng di mesin ----------
  const pembidik = new T.Raycaster();
  function bidik(e) {
    penunjuk.set(e.clientX / lebar * 2 - 1, -(e.clientY / tinggi) * 2 + 1);
    pembidik.setFromCamera(penunjuk, kamera);
    return pembidik.intersectObjects(mesin.sasaran, false)[0]?.object.userData.id ?? null;
  }
  tempatMesin.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') setSorot(bidik(e)); });
  tempatMesin.addEventListener('pointerleave', () => setSorot(null));
  tempatMesin.addEventListener('click', (e) => { const id = bidik(e); if (id) keluarkan(id); });
  function setSorot(id) {
    if (id === sorot) return;
    sorot = id; tempatMesin.style.cursor = id ? 'pointer' : '';
    if (!jatuh) mesin.tulis(id ? namaKaleng(id) : null);
  }
  document.querySelectorAll('.sapa nav a').forEach((a) => {
    const id = a.hash.slice(1);
    a.addEventListener('pointerenter', () => setSorot(id));
    a.addEventListener('pointerleave', () => setSorot(null));
    a.addEventListener('focus', () => setSorot(id));
    a.addEventListener('click', (e) => { if (!e.ctrlKey && !e.metaKey && !e.shiftKey) { e.preventDefault(); keluarkan(id); } });
  });
  function keluarkan(id) {
    if (jatuh) return;
    tempatMesin.classList.add('sudah');
    navigator.vibrate?.(18);
    mesin.tulis(teksMesin().dipencet); bunyi('koin');
    if (TENANG.matches) return pergi(id);
    jatuh = { id, t: 0, kena: false };
  }
  cari('#acak').addEventListener('click', () => {
    const sisa = URUTAN.filter((id) => !dibuka.has(id)), isi = sisa.length ? sisa : URUTAN;
    if (lebar < 900) tempatMesin.scrollIntoView({ block: 'end' });
    keluarkan(isi[Math.floor(Math.random() * isi.length)]);
  });
  function pergi(id) {
    const el = cari('#' + id);
    kunci = { el, batas: performance.now() + 1600 };
    aktif = el; bukaLatar(el); gantiIsi(id); k.laju = 13; k.y = -8; bunyi('muncul');
    document.documentElement.style.setProperty('--aktif', el.style.getPropertyValue('--latar'));
    try { history.pushState(null, '', '#' + id); } catch { /* alamat tidak wajib ikut berubah */ }
    el.scrollIntoView();
  }

  // ---------- Putar dan buka kaleng besar ----------
  document.querySelectorAll('.tempat>div').forEach((el) => {
    let awal = null;
    el.addEventListener('pointerdown', (e) => { awal = { x: e.clientX, y: e.clientY, akhir: e.clientX, geser: 0 }; k.seret = true; if (e.pointerType === 'mouse') el.setPointerCapture(e.pointerId); });
    el.addEventListener('pointermove', (e) => {
      if (!awal) return;
      const d = e.clientX - awal.akhir; awal.akhir = e.clientX; awal.geser += Math.abs(d);
      k.sudut += d * .011; k.laju = d * .6;
    });
    el.addEventListener('pointerup', () => { if (awal && awal.geser < 6) cari('.buka', el.closest('.bab'))?.click(); awal = null; k.seret = false; });
    el.addEventListener('pointercancel', () => { awal = null; k.seret = false; });
  });
  document.addEventListener('kaleng-dibuka', (e) => {
    const id = e.target.closest('.bab').id;
    dibuka.add(id);
    if (id === k.isi) { targetBuka = 1; k.laju += 9; k.lonjak = 1; bunyi('buka'); if (!TENANG.matches) buih.semprot(KALENG[id].dasar); }
  });
  addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') penunjuk.set(e.clientX / lebar * 2 - 1, -(e.clientY / tinggi) * 2 + 1); });

  // ---------- Gerak ----------
  const dekati = (a, b, cepat, dt) => (TENANG.matches ? b : T.MathUtils.damp(a, b, cepat, dt));
  const pantul = (p) => { const a = 7.5625, d = 2.75; return p < 1 / d ? a * p * p : p < 2 / d ? a * (p -= 1.5 / d) * p + .75 : p < 2.5 / d ? a * (p -= 2.25 / d) * p + .9375 : a * (p -= 2.625 / d) * p + .984375; };
  let lalu = 0, putarMesin = -.42, masuk = 0, giliran = 0, hentak = 0;
  function gambar(kini) {
    const dt = Math.min((kini - lalu) / 1000, .05); lalu = kini;
    const diam = TENANG.matches;
    pilihAktif();
    adegan.gulir(semua[0].getBoundingClientRect().top, semua[0].offsetHeight);

    // Mesin
    const m = letak(tempatMesin);
    mesin.grup.visible = m.y - m.h / 2 < TINGGI / 2 + 1 && m.y + m.h / 2 > -TINGGI / 2 - 1;
    if (mesin.grup.visible) {
      const s = Math.min(m.h * .89 / mesin.tinggi, m.w * .88 / mesin.lebar);
      // Waktu halaman dibuka, mesinnya jatuh dari atas dan memantul
      masuk = diam ? 1 : Math.min(1, masuk + dt / 1.25);
      const turun = (1 - pantul(masuk)) * 11;
      if (masuk > .36 && !hentak) { hentak = 1; bunyi('jatuh'); }
      hentak = hentak > 0 ? Math.max(.0001, hentak - dt * 2.2) : hentak;
      const gepeng = diam ? 0 : Math.sin(hentak * 14) * hentak * .035 + Math.sin(kini * .0042) * .006;
      mesin.grup.scale.set(s * (1 + gepeng), s * (1 - gepeng), s);
      mesin.grup.position.set(m.x + Math.sin(kini * .06) * getar, m.y - .12 + turun, 0);
      const lebarLayar = lebar >= 900;
      putarMesin = dekati(putarMesin, (lebarLayar ? -.34 : -.2) + (diam ? 0 : penunjuk.x * .2 + Math.sin(kini * .0009) * .1), 4, dt);
      mesin.grup.rotation.set(.035, putarMesin, diam ? 0 : Math.sin(kini * .0021) * .012);
      mesin.hidupkan(kini, dt, diam, !!jatuh);
      // Kaleng bergantian melompat dan berputar, minta dipencet
      if (!diam && masuk === 1 && (giliran += dt / .95) >= URUTAN.length + 1) giliran = 0;
      getar = Math.max(0, getar - dt * .22);
      URUTAN.forEach((id, n) => {
        const x = mesin.kaleng[id], p = T.MathUtils.clamp(giliran - n, 0, 1), giliranku = !jatuh && !sorot && p > 0 && p < 1;
        x.maju = dekati(x.maju, sorot === id && !jatuh ? 1 : 0, 12, dt);
        if (jatuh?.id !== id) { x.g.position.copy(x.asal); x.g.position.z += x.maju * .16; x.g.position.y += (giliranku ? Math.sin(p * Math.PI) * .3 : 0) + (diam ? 0 : x.maju * Math.abs(Math.sin(kini * .009)) * .16); x.g.rotation.set(0, x.maju * .35 + (giliranku ? T.MathUtils.smoothstep(p, 0, 1) * Math.PI * 2 : 0), 0); }
        x.nyala(jatuh?.id === id ? 2 : sorot === id || giliranku ? 1 : 0);
      });
      if (jatuh) {
        jatuh.t += dt;
        const x = mesin.kaleng[jatuh.id], p = Math.min(1, Math.max(0, (jatuh.t - .28) / .55));
        const maju = Math.min(1, jatuh.t / .28), jarak = x.asal.y - mesin.dasarBaki;
        x.g.position.set(T.MathUtils.lerp(x.asal.x, 0, p), x.asal.y - jarak * p * p, x.asal.z + .62 * maju * (1 - p * p * p));
        x.g.rotation.z = p * Math.PI / 2;
        if (p === 1 && !jatuh.kena) { jatuh.kena = true; getar = .13; hentak = .8; bunyi('jatuh'); navigator.vibrate?.(35); }
        mesin.tutup.rotation.x = jatuh.kena ? -Math.sin(Math.min(1, (jatuh.t - .83) / .55) * Math.PI) * .7 : 0;
        if (jatuh.t > 1.4 && !jatuh.pergi) { jatuh.pergi = true; pergi(jatuh.id); }
        if (jatuh.t > 2.6) { x.g.rotation.set(0, 0, 0); jatuh = null; mesin.tutup.rotation.x = 0; mesin.tulis(null); }
      }
    }

    // Kaleng besar
    if (k.tujuan && kini >= k.saat) { gantiIsi(k.tujuan); k.tujuan = null; }
    const diMesin = aktif === semua[0];
    const sasaran = diMesin ? null : letak(cari('.tempat>div', aktif));
    const lebarLayar = lebar >= 900;
    const s = lebarLayar ? Math.min(2.35, (sasaran?.w ?? 5) * .42) : 1.72 * Math.min(1, lebar * satuan() / 3.6);
    const x = sasaran ? sasaran.x : k.x;
    const y = !sasaran ? -9 : lebarLayar ? T.MathUtils.clamp(sasaran.y, -9, 9) : TINGGI * .215;
    const muncul = !sasaran || k.y < -7;
    if (muncul && sasaran && k.y < -7) k.x = x;
    k.x = dekati(k.x, x, 5, dt); k.y = dekati(k.y, y, diMesin ? 7 : 5.5, dt);
    k.s = dekati(k.s, s, 6, dt);
    if (!k.seret) {
      k.sudut += k.laju * dt;
      k.laju = T.MathUtils.damp(k.laju, 0, 2.6, dt);
      if (Math.abs(k.laju) < 1.4) k.sudut = dekati(k.sudut, Math.round(k.sudut / Math.PI) * Math.PI + (diam ? -.3 : Math.sin(kini * .0016) * .62), 2.6, dt);
      // Sesekali berputar penuh sendiri
      if (!diam && (k.tunggu += dt) > 4.2) { k.tunggu = 0; k.laju = 17; k.lonjak = Math.max(k.lonjak, .7); }
    }
    poros.visible = k.y > -8.5;
    const ayun = diam ? 0 : Math.sin(kini * .0021) * .17 + Math.sin(k.lonjak * Math.PI) * .55;
    k.lonjak = Math.max(0, k.lonjak - dt * 1.5);
    poros.position.set(k.x, k.y + ayun, 1);
    poros.scale.setScalar(k.s);
    poros.rotation.set(.2 + (diam ? 0 : -penunjuk.y * .08), 0, (lebarLayar ? -.13 : -.1) * Math.sign(k.x || 1) + (diam ? 0 : Math.sin(kini * .0017) * .07) + T.MathUtils.clamp((x - k.x) * -.06, -.4, .4));
    besar.rotation.y = k.sudut;
    buka = dekati(buka, targetBuka, 9, dt);
    besar.userData.tab.rotation.x = -buka * .9;
    besar.userData.lubang.visible = buka > .3;
    bayang.visible = poros.visible;
    bayang.position.set(k.x, k.y - 1.62 * k.s, 0);
    bayang.scale.set(2.5 * k.s, .42 * k.s, 1);
    bayang.material.opacity = Math.max(.12, .55 - ayun * .7);
    buih.jalan(dt);

    if (!diam && semua[0].getBoundingClientRect().bottom > 0) gambarJudul(kini / 1000, dt);
    gl.render(layar, kamera);
    jagaLancar(kini);
  }

  // HP yang berat menggambar 3D otomatis dapat resolusi lebih rendah.
  let hitung = 0, total = 0, sebelum = 0;
  function jagaLancar(kini) {
    const lama = kini - sebelum; sebelum = kini;
    if (lama > 200) return;
    total += lama;
    if (++hitung < 50) return;
    const rasio = gl.getPixelRatio();
    if (total / hitung > 26 && rasio > 1) { gl.setPixelRatio(Math.max(1, rasio - .35)); ukur(); }
    hitung = total = 0;
  }

  function putaran() { gl.setAnimationLoop(document.hidden ? null : gambar); }
  document.addEventListener('visibilitychange', putaran);
  new ResizeObserver(ukur).observe(kanvas);
  ukur();
  document.documentElement.classList.add('hidup');
  const gambarJudul = pasangJudul(cari('#judul'), 'ZAHRAN', TENANG.matches);
  // Kalau halaman dibuka langsung ke satu cerita, geser ulang karena tinggi halaman berubah.
  if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
  await gl.compileAsync(layar, kamera);
  putaran();

  // ---------- Pembuat mesin ----------
  function buatMesin() {
    const L = 5.2, H = 9.1, grup = new T.Group();
    const cat = new T.MeshPhysicalMaterial({ color: '#cf2419', roughness: .38, clearcoat: .5, clearcoatRoughness: .25 });
    const merah = new T.MeshPhysicalMaterial({ color: '#fff1dc', roughness: .42, clearcoat: .6, clearcoatRoughness: .2 });
    const gelap = new T.MeshStandardMaterial({ color: '#1d1412', roughness: .5, metalness: .2 });
    const tambah = (geo, bahan, x = 0, y = 0, z = 0, bayangan = true) => {
      const o = new T.Mesh(geo, bahan); o.position.set(x, y, z); o.castShadow = bayangan; o.receiveShadow = true; grup.add(o); return o;
    };
    const kotak = (J, w, h, r, x = 0, y = 0) => {
      const a = new J(), l = x - w / 2, b = y - h / 2;
      a.moveTo(l + r, b); a.lineTo(l + w - r, b); a.quadraticCurveTo(l + w, b, l + w, b + r); a.lineTo(l + w, b + h - r);
      a.quadraticCurveTo(l + w, b + h, l + w - r, b + h); a.lineTo(l + r, b + h); a.quadraticCurveTo(l, b + h, l, b + h - r);
      a.lineTo(l, b + r); a.quadraticCurveTo(l, b, l + r, b); return a;
    };
    // Cangkang depan, dengan lubang etalase dan baki
    const depan = kotak(T.Shape, L, H, .34, 0, .25);
    depan.holes.push(kotak(T.Path, 4.5, 4.62, .14, 0, .92), kotak(T.Path, 3.1, 1.02, .12, 0, -3.2));
    tambah(new T.ExtrudeGeometry(depan, { depth: 1.5, bevelSize: .06, bevelThickness: .06, bevelSegments: 4, curveSegments: 10 }), cat, 0, 0, -.6);
    tambah(new T.ExtrudeGeometry(kotak(T.Shape, L, H, .34, 0, .25), { depth: .9, bevelSize: .06, bevelThickness: .06, bevelSegments: 3 }), cat, 0, 0, -1.56);
    // Papan nama menyala
    tambah(new T.ExtrudeGeometry(kotak(T.Shape, 4.62, 1.12, .16, 0, 4.02), { depth: .08, bevelSize: .03, bevelThickness: .03 }), gelap, 0, 0, .92, false);
    const kNama = document.createElement('canvas'); kNama.width = 1536; kNama.height = 352;
    const gn = kNama.getContext('2d');
    const tulisPapan = () => {
      gn.fillStyle = '#fff6e2'; gn.beginPath(); gn.roundRect(0, 0, 1536, 352, 44); gn.fill();
      gn.fillStyle = '#e23a2e'; gn.beginPath(); gn.roundRect(1130, 34, 372, 284, 30); gn.fill();
      gn.textAlign = 'center'; gn.textBaseline = 'middle'; pasHuruf(gn, teksMesin().papan, 236, 1040); gn.fillText(teksMesin().papan, 580, 186);
      gn.fillStyle = '#fff6e2'; gn.font = '78px "Dela Gothic One"'; gn.fillText('ザフ', 1316, 128); gn.fillText('ラン', 1316, 232);
    };
    tulisPapan();
    const papanNama = new T.MeshBasicMaterial({ map: tekstur(kNama), transparent: true });
    tambah(new T.PlaneGeometry(4.5, 1.03), papanNama, 0, 4.02, 1.04, false);
    // Lampu kecil yang berlari mengelilingi mesin
    const titikLampu = [];
    for (let i = 0; i < 20; i++) titikLampu.push([-2.45, -1.2 + i * .235]);
    for (let i = 0; i < 20; i++) titikLampu.push([2.45, 3.265 - i * .235]);
    const bohlam = new T.InstancedMesh(new T.SphereGeometry(.068, 14, 10), new T.MeshBasicMaterial(), titikLampu.length), letakLampu = new T.Object3D();
    titikLampu.forEach(([x, y], i) => { letakLampu.position.set(x, y, .98); letakLampu.updateMatrix(); bohlam.setMatrixAt(i, letakLampu.matrix); bohlam.setColorAt(i, new T.Color('#ffd86b')); });
    grup.add(bohlam);
    // Dinding belakang etalase yang menyala
    const kDinding = document.createElement('canvas'); kDinding.width = 8; kDinding.height = 256;
    const gd = kDinding.getContext('2d'), gr = gd.createLinearGradient(0, 0, 0, 256);
    gr.addColorStop(0, '#fffdf4'); gr.addColorStop(.48, '#ffe0ae'); gr.addColorStop(.5, '#fffdf4'); gr.addColorStop(1, '#ffd79c');
    gd.fillStyle = gr; gd.fillRect(0, 0, 8, 256);
    tambah(new T.PlaneGeometry(4.5, 4.62), new T.MeshBasicMaterial({ map: tekstur(kDinding) }), 0, .92, -.58, false);
    const pijar = new T.MeshBasicMaterial({ color: '#ffffff' });
    tambah(new T.BoxGeometry(4.2, .08, .14), pijar, 0, 3.12, .62, false);
    const cahaya = new T.PointLight('#fff2d6', 7, 7, 1.6); cahaya.position.set(0, 2.4, 2.1); grup.add(cahaya);

    // Rak, kaleng, dan tombol
    const kaleng = {}, sasaran = [];
    const tembus = new T.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false });
    [0, 1].forEach((baris) => {
      const lantai = baris ? -.92 : 1.34;
      tambah(new T.BoxGeometry(4.5, .1, 1.3), logam, 0, lantai - .05, .02);
      tambah(new T.BoxGeometry(4.5, .46, .08), merah, 0, lantai - .22, .72);
      for (let i = 0; i < 3; i++) {
        const id = URUTAN[baris * 3 + i], x = (i - 1) * 1.42;
        const g = buatKaleng(id, .5); g.scale.setScalar(.76);
        const asal = new T.Vector3(x, lantai + .875, .12); g.position.copy(asal); grup.add(g);
        // Papan nama kaleng, sekaligus tombolnya
        const rupa = [0, 1, 2].map((n) => tekstur(papanKaleng(namaKaleng(id), n)));
        const plat = tambah(new T.PlaneGeometry(1.4, .42), new T.MeshBasicMaterial({ map: rupa[0], transparent: true }), x, lantai - .22, .78, false);
        const bidang = tambah(new T.PlaneGeometry(1.4, 2.22), tembus, x, lantai + .74, 1.0, false);
        bidang.receiveShadow = false; bidang.userData.id = id; sasaran.push(bidang);
        kaleng[id] = { g, asal, maju: 0, rupa, nyala: (n) => { plat.material.map = rupa[n]; plat.scale.setScalar(n ? 1.08 : 1); } };
      }
    });
    // Kaca
    const kKaca = document.createElement('canvas'); kKaca.width = kKaca.height = 256;
    const gk = kKaca.getContext('2d'); gk.fillStyle = '#fff'; gk.globalAlpha = .13;
    gk.beginPath(); gk.moveTo(20, 256); gk.lineTo(120, 0); gk.lineTo(178, 0); gk.lineTo(78, 256); gk.fill();
    gk.beginPath(); gk.moveTo(100, 256); gk.lineTo(200, 0); gk.lineTo(214, 0); gk.lineTo(114, 256); gk.fill();
    const kaca = tambah(new T.PlaneGeometry(4.5, 4.62), new T.MeshBasicMaterial({ map: tekstur(kKaca), transparent: true, depthWrite: false }), 0, .92, .93, false);
    kaca.receiveShadow = false;

    // Layar kecil dan lubang koin
    tambah(new T.ExtrudeGeometry(kotak(T.Shape, 2.9, .74, .1), { depth: .05, bevelSize: .03, bevelThickness: .03 }), gelap, -.8, -2.02, .93, false);
    const kLayar = document.createElement('canvas'); kLayar.width = 2304; kLayar.height = 184;
    const gt = kLayar.getContext('2d'), tLayar = tekstur(kLayar);
    tLayar.wrapS = 1000; tLayar.repeat.x = 1 / 3;   // 1000 = tekstur diulang ke samping
    let berjalan = true;
    const tulis = (teks) => {
      berjalan = !teks;
      gt.fillStyle = '#1d1412'; gt.fillRect(0, 0, 2304, 184);
      gt.fillStyle = teks ? '#5dffa0' : '#ffce2e'; gt.font = '92px "Dela Gothic One"'; gt.textAlign = 'center'; gt.textBaseline = 'middle';
      if (teks) { tLayar.offset.x = 0; gt.fillText(teks, 384, 98, 700); } else { gt.fillText(teksMesin().layar, 600, 98, 1140); gt.fillText('いらっしゃいませ', 1720, 98); }
      tLayar.needsUpdate = true;
    };
    tulis(null);
    const perbarui = () => {
      tulisPapan(); papanNama.map.needsUpdate = true;
      for (const id in kaleng) kaleng[id].rupa.forEach((t, n) => { t.image = papanKaleng(namaKaleng(id), n); t.needsUpdate = true; });
      if (berjalan) tulis(null);
    };
    const terang = new T.Color('#fff3c4'), redup = new T.Color('#8a3a1c');
    let langkah = -1;
    const hidupkan = (kini, dt, diam, sibuk) => {
      if (diam) return;
      if (berjalan) tLayar.offset.x = (tLayar.offset.x + dt * .17) % 1;
      const n = Math.floor(kini / (sibuk ? 55 : 120));
      if (n === langkah) return;
      langkah = n;
      titikLampu.forEach((_, i) => bohlam.setColorAt(i, (sibuk ? (i + n) % 2 : (i + 400000 - n % 400000) % 5 < 2) ? terang : redup));
      bohlam.instanceColor.needsUpdate = true;
      papanNama.color.set(sibuk && n % 4 < 2 ? '#ffd36b' : '#ffffff');
    };
    tambah(new T.PlaneGeometry(2.8, .67), new T.MeshBasicMaterial({ map: tLayar }), -.8, -2.02, 1.02, false);
    tambah(new T.ExtrudeGeometry(kotak(T.Shape, .62, .74, .1), { depth: .06, bevelSize: .03, bevelThickness: .03 }), logam, 1.25, -2.02, .93, false);
    tambah(new T.BoxGeometry(.07, .4, .02), gelap, 1.25, -2.02, 1.03, false);
    const koin = tambah(new T.CylinderGeometry(.2, .2, .06, 32), merah, 1.98, -2.02, 1.0, false); koin.rotation.x = Math.PI / 2;

    // Baki dan tutupnya
    tambah(new T.PlaneGeometry(3.1, 1.02), gelap, 0, -3.2, -.5, false);
    tambah(new T.BoxGeometry(3.1, .06, 1.3), gelap, 0, -3.69, .1, false);
    const tutup = new T.Group(); tutup.position.set(0, -2.72, .84); grup.add(tutup);
    const daun = new T.Mesh(new T.PlaneGeometry(3.02, .96), new T.MeshPhysicalMaterial({ color: '#2a1f1d', transparent: true, opacity: .62, roughness: .12, side: T.DoubleSide }));
    daun.position.y = -.48; tutup.add(daun);
    const pegangan = new T.Mesh(new T.BoxGeometry(1.1, .09, .07), logam); pegangan.position.set(0, -.84, .04); tutup.add(pegangan);

    // Garis bawah dan kaki
    tambah(new T.BoxGeometry(L + .13, .16, 2.5), merah, 0, -4.0, -.28);
    for (const x of [-1.9, 1.9]) tambah(new T.BoxGeometry(.8, .3, 1.9), gelap, x, -4.48, -.3);
    const lantai = new T.Mesh(new T.PlaneGeometry(9, 5), new T.MeshBasicMaterial({ map: tekstur(bayangan()), transparent: true, depthWrite: false, opacity: .85 }));
    lantai.rotation.x = -Math.PI / 2; lantai.position.set(0, -4.63, .1); grup.add(lantai);
    return { grup, kaleng, sasaran, tulis, perbarui, hidupkan, tutup, tinggi: 10, lebar: 6, dasarBaki: -3.14 };
  }

  function buatBuih() {
    const n = 46, mesh = new T.InstancedMesh(new T.SphereGeometry(1, 14, 10), new T.MeshPhysicalMaterial({ roughness: .15, clearcoat: 1 }), n);
    mesh.visible = false; mesh.frustumCulled = false;
    const butir = Array.from({ length: n }, () => ({ p: new T.Vector3(), v: new T.Vector3(), r: 0 }));
    const bantu = new T.Object3D(); let umur = 9;
    return {
      mesh,
      semprot(warna) {
        umur = 0; mesh.visible = true;
        const mulut = besar.localToWorld(new T.Vector3(0, 1.15, .1));
        butir.forEach((b, i) => {
          b.p.copy(mulut); b.v.set((Math.random() - .5) * 5, 5 + Math.random() * 6, (Math.random() - .2) * 3);
          b.r = .05 + Math.random() * .13; mesh.setColorAt(i, new T.Color(i % 3 ? warna : '#ffffff'));
        });
        mesh.instanceColor.needsUpdate = true;
      },
      jalan(dt) {
        if (!mesh.visible) return;
        umur += dt; if (umur > 2.2) { mesh.visible = false; return; }
        butir.forEach((b, i) => {
          b.v.y -= 13 * dt; b.p.addScaledVector(b.v, dt);
          bantu.position.copy(b.p); bantu.scale.setScalar(b.r * Math.max(0, 1 - umur / 2.2)); bantu.updateMatrix(); mesh.setMatrixAt(i, bantu.matrix);
        });
        mesh.instanceMatrix.needsUpdate = true;
      },
    };
  }
}

// n: 0 biasa, 1 disorot, 2 sedang dipencet
function papanKaleng(nama, n) {
  const c = document.createElement('canvas'); c.width = 560; c.height = 168;
  const g = c.getContext('2d');
  g.fillStyle = '#1d1412'; g.beginPath(); g.roundRect(4, 4, 552, 160, 44); g.fill();
  g.fillStyle = ['#2456c9', '#ffce2e', '#2fd070'][n]; g.beginPath(); g.roundRect(14, 14, 532, 140, 36); g.fill();
  g.fillStyle = n ? '#1d1412' : '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  pasHuruf(g, nama, 94, 484);
  g.fillText(nama, 280, 88);
  return c;
}

function bayangan() {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d'), r = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  r.addColorStop(0, 'rgba(20,4,2,.62)'); r.addColorStop(.45, 'rgba(20,4,2,.34)'); r.addColorStop(1, 'rgba(20,4,2,0)');
  g.fillStyle = r; g.fillRect(0, 0, 256, 256); return c;
}

// Studio foto kecil: ruangan redup dengan lampu panjang, supaya kaleng punya kilau.
function studio(gl) {
  const s = new T.Scene(), kotak = new T.BoxGeometry(1, 1, 1);
  const pasang = (warna, kuat, x, y, z, w, h, d, sisi) => {
    const m = new T.Mesh(kotak, new T.MeshBasicMaterial({ color: new T.Color(warna).multiplyScalar(kuat), side: sisi ?? 0 }));
    m.position.set(x, y, z); m.scale.set(w, h, d); s.add(m);
  };
  pasang('#8d8782', 1, 0, 0, 0, 20, 14, 20, T.BackSide);
  pasang('#ffffff', 6.5, -9, 1, 2.2, .2, 10, 2);
  pasang('#ffffff', 5, 9, 1, .4, .2, 10, 1.4);
  pasang('#ffffff', 5, 0, 6.8, 2, 10, .2, 6);
  pasang('#ffffff', 1.1, 0, 0, 9.8, 14, 5, .2);
  const p = new T.PMREMGenerator(gl), t = p.fromScene(s, .03).texture;
  p.dispose(); return t;
}
