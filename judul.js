// Tulisan ZAHRAN dari kotak-kotak kuning yang jatuh, berkilau, dan bisa disentuh.
const POLA = {
  Z: ['111111', '111111', '000111', '001110', '011100', '111000', '111111', '111111'],
  A: ['011110', '111111', '110011', '110011', '111111', '111111', '110011', '110011'],
  H: ['110011', '110011', '110011', '111111', '111111', '110011', '110011', '110011'],
  R: ['111110', '111111', '110011', '110011', '111110', '111110', '110111', '110011'],
  N: ['110011', '111011', '111011', '111111', '111111', '110111', '110111', '110011'],
};

export function pasangJudul(kanvas, teks, diam) {
  const g = kanvas.getContext('2d');
  const kotak = [];
  let kolom = 0;
  for (const h of teks) {
    POLA[h].forEach((b, j) => [...b].forEach((n, i) => { if (n === '1') kotak.push({ i: kolom + i, j, y: diam ? 0 : -1, v: 0, x: 0, vx: 0, mulai: (kolom + i) * 0.018 + (7 - j) * 0.055 }); }));
    kolom += 7;
  }
  kolom -= 1;
  let u = 10, dpr = 1, atas = 0, jari = null;

  function ukur() {
    const w = kanvas.parentElement.clientWidth;
    dpr = Math.min(devicePixelRatio || 1, 2);
    u = Math.max(1, Math.floor((w * dpr) / (kolom + 0.6)));
    atas = u * 2;
    kanvas.width = u * (kolom + 0.6); kanvas.height = u * 11;
    kanvas.style.width = kanvas.width / dpr + 'px';
    ubinBiasa = buatUbin(false); ubinKilau = buatUbin(true);
    if (diam) gambar(0, 0);
  }

  // Satu kotak mengilap, digambar sekali lalu dipakai berulang
  let ubinBiasa, ubinKilau;
  function buatUbin(kilau) {
    const c = document.createElement('canvas'); c.width = c.height = u;
    const k = c.getContext('2d'), d = u * .95, r = u * .2, w = k.createLinearGradient(0, 0, 0, d);
    w.addColorStop(0, kilau ? '#ffffff' : '#ffe26a'); w.addColorStop(.5, kilau ? '#fff3b0' : '#ffc51f'); w.addColorStop(1, kilau ? '#ffd84a' : '#f59a00');
    k.fillStyle = w; k.beginPath(); k.roundRect(0, 0, d, d, r); k.fill();
    k.fillStyle = 'rgba(255,255,255,.6)'; k.beginPath(); k.roundRect(d * .16, d * .12, d * .68, d * .17, d * .09); k.fill();
    return c;
  }
  function ubin(x, y, kilau) {
    g.drawImage(ubinBiasa, x, y);
    if (kilau > 0.03) { g.globalAlpha = kilau; g.drawImage(ubinKilau, x, y); g.globalAlpha = 1; }
  }

  let mulai = null;
  function gambar(sekarang, dt) {
    mulai ??= sekarang;
    const t = sekarang - mulai;
    g.clearRect(0, 0, kanvas.width, kanvas.height);
    const sapu = (t % 3.2) * 24 - 10;
    const ombak = (k) => (diam || t < 2 ? 0 : -(Math.max(0, Math.sin(t * 2.2 - k.i * 0.2)) ** 6) * u * 0.9);
    for (const k of kotak) {
      if (k.y === -1) { if (t < k.mulai) continue; k.y = -10 * u; }
      if (dt) {
        if (jari) {
          const dx = k.i * u + u / 2 - jari.x, dy = atas + k.j * u + u / 2 - jari.y, d = Math.hypot(dx, dy), r = u * 5;
          if (d < r) { const p = (1 - d / r) * u * 70 * dt; k.v -= p * 1.4; k.vx += (dx / (d || 1)) * p; }
        }
        k.v += (-k.y * 190 - k.v * 13) * dt; k.y += k.v * dt;
        k.vx += (-k.x * 190 - k.vx * 13) * dt; k.x += k.vx * dt;
      }
    }
    // Sisi bawah supaya hurufnya terasa tebal
    g.fillStyle = '#8a3a08';
    const tebal = Math.round(u * 0.55);
    for (const k of kotak) if (k.y !== -1) g.fillRect(Math.round(k.i * u + k.x + tebal * 0.5), Math.round(atas + k.j * u + k.y + ombak(k) + tebal), u, u);
    for (const k of kotak) if (k.y !== -1) {
      const jauh = Math.abs(k.i + k.j * 0.7 - sapu);
      ubin(Math.round(k.i * u + k.x), Math.round(atas + k.j * u + k.y + ombak(k)), diam ? 0 : Math.max(0, 1 - jauh / 2.4));
    }
  }

  const letak = (e) => { const r = kanvas.getBoundingClientRect(); jari = { x: (e.clientX - r.left) * dpr, y: (e.clientY - r.top) * dpr }; };
  kanvas.addEventListener('pointermove', letak);
  kanvas.addEventListener('pointerdown', letak);
  for (const n of ['pointerleave', 'pointerup', 'pointercancel']) kanvas.addEventListener(n, () => { jari = null; });
  new ResizeObserver(ukur).observe(kanvas.parentElement);
  ukur();
  return gambar;
}
