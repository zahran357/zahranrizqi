// Penggerak: gulir halaman = Zahran jalan, ketuk dunia = lompat dan memukul blok cerita.
import { LEVEL, pakai, karakter, blok, bintang, acak } from './gambar.js';
import { pasangJudul } from './judul.js';

const akar = document.documentElement;
const diam = matchMedia('(prefers-reduced-motion: reduce)').matches;
const dunia = document.getElementById('dunia');
const layar = dunia.getContext('2d', { alpha: false });
const bagian = [...document.querySelectorAll('main > section')];
const tautan = [...document.querySelectorAll('.peta a')];
const hitung = document.getElementById('hitung');
const kecil = [0, 1].map(() => { const k = document.createElement('canvas'); return { k, g: k.getContext('2d', { alpha: false }) }; });

// ---------- Suara 8-bit, mati sampai dinyalakan ----------
let audio = null;
const tombolSuara = document.getElementById('suara');
tombolSuara.addEventListener('click', () => {
  if (audio) { audio.close(); audio = null; } else { audio = new AudioContext(); bunyi([660, 880]); }
  tombolSuara.setAttribute('aria-pressed', String(!!audio));
  tombolSuara.textContent = audio ? 'Suara nyala' : 'Suara mati';
});
function bunyi(nada, lama = 0.08) {
  if (!audio) return;
  nada.forEach((f, i) => {
    const o = audio.createOscillator(), v = audio.createGain(), t = audio.currentTime + i * lama;
    o.type = 'square'; o.frequency.value = f; v.gain.setValueAtTime(0.05, t); v.gain.exponentialRampToValueAtTime(0.001, t + lama * 1.6);
    o.connect(v).connect(audio.destination); o.start(t); o.stop(t + lama * 1.7);
  });
}

// ---------- Ukuran ----------
let W = 0, H = 0, gy = 0, px = 0, S = 4, batas = [], lebar = false;
function ukur() {
  const w = dunia.clientWidth, h = dunia.clientHeight, dpr = devicePixelRatio || 1;
  lebar = innerWidth >= 900;
  S = Math.max(1, Math.round(Math.max(h / (lebar ? 150 : 122), 1.8) * dpr)) / dpr;
  W = Math.ceil(w / S); H = Math.ceil(h / S);
  dunia.width = W; dunia.height = H;
  for (const l of kecil) { l.k.width = W; l.k.height = H; }
  gy = H - (lebar ? 26 : 16);
  const garis = lebar ? innerHeight * 0.72 : h + (innerHeight - h) * 0.6;
  batas = bagian.map((b, i) => (i ? (b.querySelector('.kotak').getBoundingClientRect().top + scrollY - garis) : 0));
  batas.push(akar.scrollHeight - innerHeight + 1);
  for (let i = 1; i < batas.length; i++) batas[i] = Math.max(batas[i], batas[i - 1] + 1);
}

// ---------- Keadaan ----------
const RENTANG = 150;
let posisi = 0, camLama = 0, jalan = 0, arah = 1, tinggi = 0, laju = 0, udara = false, pukul = 0, terbang = [], tombolArah = 0, levelNyala = -1, hero = 0, diamSejak = 0;
const terbuka = new Set();

const tujuan = () => {
  const y = scrollY;
  for (let i = batas.length - 2; i >= 0; i--) if (y >= batas[i]) return Math.min(i + (y - batas[i]) / (batas[i + 1] - batas[i]), bagian.length - 0.001);
  return 0;
};

function lompat() {
  if (diam) { buka(Math.floor(tujuan())); return; }
  if (udara) return;
  udara = true; laju = 150; bunyi([330, 440, 550], 0.04);
}

function buka(i) {
  const b = bagian[i], tombol = b?.querySelector('.pukul');
  if (!tombol || terbuka.has(i)) return;
  terbuka.add(i);
  b.classList.add('terbuka');
  tombol.setAttribute('aria-expanded', 'true');
  tombol.textContent = 'Bintang didapat!';
  hitung.textContent = terbuka.size;
  tautan[i - 1]?.classList.add('dapat');
  if (terbuka.size === 6) akar.classList.add('lengkap');
  bunyi([784, 988, 1319]);
  pukul = 1;
  for (let k = 0; k < 14; k++) terbang.push({ x: 0, y: 0, vx: (acak(k + i) - 0.5) * 130, vy: -40 - acak(k * 3 + i) * 90, u: 0 });
  b.querySelector('.isi').scrollIntoView({ block: 'nearest', behavior: diam ? 'instant' : 'smooth' });
  requestAnimationFrame(ukur);
  if (diam) requestAnimationFrame(() => lukis(0, 0));
}

// ---------- Gambar ----------
function lukisLevel(i, sisa, t, tujuanG) {
  pakai(tujuanG);
  const cam = i === 0 ? hero + sisa * RENTANG : (sisa - 0.5) * RENTANG;
  LEVEL[i]({ W, H, gy, px: pusat(i), cam, t, penuh: terbuka.size === 6 });
}
const pusat = (i) => Math.round(W * (lebar && i > 0 ? 0.73 : 0.5));

function lukis(t, dt) {
  const target = tujuan();
  posisi += (target - posisi) * (diam || !dt ? 1 : 1 - Math.exp(-dt * 9));
  if (Math.abs(target - posisi) > 1.2) posisi = target - Math.sign(target - posisi) * 1.2;
  const i = Math.min(Math.floor(posisi), LEVEL.length - 1), sisa = posisi - i;

  // Langkah kaki mengikuti gerak dunia
  const cam = posisi * RENTANG, beda = cam - camLama; camLama = cam;
  const lari = i === 0 && sisa < 0.35 && !diam;
  if (lari) hero += dt * 42;
  const gerak = Math.abs(beda) > 0.12;
  if (gerak) { arah = Math.sign(beda); jalan += Math.min(Math.abs(beda), 5) / 7; diamSejak = t; }
  else if (lari) { arah = 1; jalan += dt * 8; diamSejak = t; }
  else if (!udara) jalan = 0;

  // Pergantian level: layar pecah jadi kotak-kotak
  lukisLevel(i, sisa, t, kecil[0].g);
  layar.drawImage(kecil[0].k, 0, 0);
  const pecah = 0.16;
  if (i > 0 && sisa < pecah && !diam) {
    lukisLevel(i - 1, 0.999, t, kecil[1].g);
    const p = sisa / pecah, u = 12;
    for (let y = 0; y < H; y += u) for (let x = 0; x < W; x += u)
      if ((1 - x / W) * 0.6 + acak(x * 3 + y * 17) * 0.4 > p) layar.drawImage(kecil[1].k, x, y, u, u, x, y, u, u);
  }

  // Karakter pindah dari tengah ke kanan waktu masuk level pertama di laptop
  const campur = i === 0 ? Math.max(0, (sisa - 0.6) / 0.4) : 1;
  const x = Math.round(pusat(0) + (pusat(1) - pusat(0)) * campur);
  if (udara) { tinggi += laju * dt; laju -= 520 * dt; if (tinggi <= 0) { tinggi = 0; udara = false; } }
  pakai(layar);

  const adaBlok = i > 0 && i < LEVEL.length - 1 && sisa > pecah * 0.6;
  const by = gy - 45 + (diam ? 0 : Math.round(Math.sin(t * 3))) - Math.round(Math.sin(pukul * Math.PI) * 5);
  if (adaBlok) {
    if (udara && laju > -60 && gy - tinggi - 20 <= by + 9) { laju = -40; tinggi = Math.min(tinggi, gy - 27 - by); if (terbuka.has(i)) bunyi([165]); buka(i); pukul = 1; }
    blok(x, by, terbuka.has(i));
  }
  pukul = Math.max(0, pukul - dt * 5);
  layar.fillStyle = 'rgba(20,8,20,.35)'; layar.fillRect(x - 6 + Math.min(4, tinggi / 8), gy, 12 - Math.min(8, tinggi / 4), 2);
  karakter(x, gy - Math.round(tinggi) + 1, { langkah: Math.floor(jalan), balik: arah < 0, udara, kedip: !diam && Math.floor(t * 5) % 17 === 0, rexy: i === 4 });

  // Kalau didiamkan, dia bengong
  if (!diam && t - diamSejak > 6 && !udara && i !== 0 && (!adaBlok || terbuka.has(i))) {
    const n = Math.floor(t * 2) % 4; layar.fillStyle = '#ffffff';
    layar.fillRect(x + 10, gy - 24, 2, 2); layar.fillRect(x + 13, gy - 28, 3, 3); layar.fillRect(x + 14, gy - 41, 19, 11); layar.fillRect(x + 16, gy - 43, 15, 15);
    layar.fillStyle = '#5a2aa8'; for (let k = 0; k < n; k++) layar.fillRect(x + 18 + k * 4, gy - 37, 2, 2);
  }

  terbang = terbang.filter((k) => (k.u += dt) < 0.9);
  for (const k of terbang) { k.vy += 260 * dt; k.x += k.vx * dt; k.y += k.vy * dt; layar.fillStyle = k.vx > 0 ? '#ffe55c' : '#ffffff'; layar.fillRect(Math.round(x + k.x), Math.round(by + k.y), 3, 3); }
  if (terbang.length) bintang(x, by - 12 - terbang[0].u * 26, '#fff3a8');

  if (i !== levelNyala) {
    levelNyala = i;
    tautan.forEach((a, n) => (n === i - 1 ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  }
}

// ---------- Kendali ----------
dunia.addEventListener('click', lompat);
document.querySelectorAll('.pukul').forEach((tombol) => tombol.addEventListener('click', () => {
  const i = bagian.indexOf(tombol.closest('section'));
  if (diam || Math.floor(posisi) !== i) buka(i); else lompat();
}));
const bebas = (e) => e.target === document.body || e.target === akar;
addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { tombolArah = e.key === 'ArrowRight' ? 1 : -1; e.preventDefault(); }
  if (e.key === ' ' && bebas(e)) { e.preventDefault(); if (!e.repeat) lompat(); }
});
addEventListener('keyup', (e) => { if (e.key.startsWith('Arrow')) tombolArah = 0; });
addEventListener('blur', () => { tombolArah = 0; });

// ---------- Mulai ----------
akar.classList.add('hidup');
const gambarJudul = pasangJudul(document.getElementById('judul'), 'ZAHRAN', diam);
ukur();
new ResizeObserver(() => { ukur(); if (diam) lukis(0, 0); }).observe(document.body);
addEventListener('resize', () => { ukur(); if (diam) lukis(0, 0); });
document.fonts?.ready.then(ukur);

if (diam) {
  lukis(0, 0);
  addEventListener('scroll', () => lukis(0, 0), { passive: true });
  addEventListener('keydown', () => { if (tombolArah) scrollBy({ top: tombolArah * 60, behavior: 'instant' }); });
} else {
  let lama = 0;
  const putar = (ms) => {
    requestAnimationFrame(putar);
    const dt = Math.min((ms - lama) / 1000, 0.05);
    if (dt < 0.015) return;
    lama = ms;
    if (tombolArah) scrollBy({ top: tombolArah * dt * 620, behavior: 'instant' });
    lukis(ms / 1000, dt);
    if (scrollY < innerHeight) gambarJudul(ms / 1000, dt);
  };
  requestAnimationFrame(putar);
}
