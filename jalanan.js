// Halaman pertama: jalanan malam Jepang dan mesin kaleng cerita.
import { kotak, bulat, langit, taburBintang, bukit, ulang, kana, tulis, lampion, acak, potongLayar, gambarPola } from './gambar.js';
import { KALENG, kalengKecil } from './kaleng.js';

const G = '#1d1420';
export const MESIN = { w: 114, h: 156 };
export const slot = (i) => ({ x: 14 + (i % 3) * 33, y: 25 + Math.floor(i / 3) * 48 });

const KUCING = [['K..K......KK', 'KKKK......K.', 'KYKYK....KK.', 'KKKKKKKKKK..', '.KKKKKKKKK..', '..KKKKKKKK..', '..K.K..K.K..'], ['K..K.......K', 'KKKK......KK', 'KYKYK....KK.', 'KKKKKKKKKK..', '.KKKKKKKKK..', '..KKKKKKKK..', '.K..K.K..K..']];

function toko(x, gy, t, { w, h, dinding, noren, teks, lampu }) {
  kotak(x, gy - h, w, h, dinding); kotak(x - 4, gy - h - 5, w + 8, 6, '#2b1830'); kotak(x - 4, gy - h - 5, w + 8, 1, '#6b4a78');
  for (let i = 0; i < w; i += 5) kotak(x + i, gy - h - 4, 1, 4, '#4a2f55');
  // Jendela hangat dan kisi kayu
  kotak(x + 4, gy - h + 21, w - 8, h - 21, lampu); kotak(x + 4, gy - h + 21, w - 8, 3, '#fff3c2');
  for (let i = 4; i < w - 4; i += 9) kotak(x + i, gy - h + 21, 1, h - 21, '#5a2f1c');
  kotak(x + 4, gy - 12, w - 8, 12, '#5a2f1c'); kotak(x + 4, gy - 12, w - 8, 1, '#a4643a');
  // Noren yang berkibar
  const n = [...teks].length * 16 + 6, nx = x + (w - n) / 2;
  for (let i = 0; i < n; i++) kotak(nx + i, gy - h + 3, 1, 18 + Math.floor(Math.sin(t * 2.4 + i * 0.22) * 1.5) - (i % 16 === 2 ? 5 : 0), noren);
  kana(teks, nx + 3, gy - h + 4, '#fff6e0');
  // Orang di dalam
  const ox = x + 12 + ((Math.sin(t * 0.5) + 1) / 2) * (w - 34); kotak(ox, gy - 21, 6, 6, '#5a2f1c'); kotak(ox - 1, gy - 15, 8, 4, '#5a2f1c');
}

function papanNeon(x, y, teks, warna, t, benih) {
  const n = [...teks].length, nyala = acak(Math.floor(t * 7) + benih) > 0.06;
  kotak(x - 2, y - 2, 22, n * 16 + 6, G); kotak(x, y, 18, n * 16 + 2, nyala ? warna : '#3a2a44'); kotak(x + 1, y + 1, 16, n * 16, G);
  kana(teks, x + 1, y + 1, nyala ? warna : '#5a4a64', true);
}

export function jalanan({ W, H, gy, t, mx, lebar }) {
  langit(W, H, ['#0a0d2c', '#10143f', '#1b1c5a', '#33246f', '#5c2f78', '#93406f']);
  taburBintang(W, H, 0, t, '#8d88d0');
  const bx = W * 0.545, by = H * 0.2;
  if (lebar) { bulat(bx, by, 13, '#fff0b8', 2); bulat(bx - 4, by - 4, 3, '#f0d48c', 1); bulat(bx + 5, by + 3, 2, '#f0d48c', 1); }
  // Gunung Fuji di kejauhan
  const fx = lebar ? W * 0.505 : W * 0.2;
  for (let j = 0; j < 46; j += 2) { const l = Math.floor((8 + j * 1.3 + (j * j) / 60) / 2) * 2; kotak(fx - l, gy - 70 + j, l * 2, 2, j < 10 || (j < 16 && j % 4) ? '#c9c4ee' : '#2b2766'); }
  // Kota belakang
  ulang(W, 0, 17, (x, k) => { const h = 26 + Math.floor(acak(k) * 6) * 5; kotak(x, gy - h, 16, h, '#1c1748'); for (let j = 4; j < h; j += 6) for (let i = 3; i < 13; i += 5) if (acak(k * 7 + j * 3 + i + Math.floor(t * 0.4 + acak(k) * 9)) > 0.62) kotak(x + i, gy - h + j, 2, 3, '#ffc85c'); });
  // Kereta malam lewat jembatan
  kotak(0, gy - 30, W, 3, '#120e30'); ulang(W, 0, 31, (x) => kotak(x + 8, gy - 28, 4, 28, '#120e30'));
  const kx = ((t * 46) % (W * 2 + 240)) - 200;
  for (let v = 0; v < 3; v++) { const x = kx + v * 58; kotak(x, gy - 43, 55, 13, '#d8dcec'); kotak(x, gy - 35, 55, 2, '#2f9a5e'); kotak(x, gy - 43, 55, 1, '#ffffff'); for (let i = 0; i < 6; i++) kotak(x + 4 + i * 8.4, gy - 41, 6, 5, '#ffe28a'); }
  // Deretan toko
  if (lebar) {
    toko(4, gy, t, { w: 74, h: 46, dinding: '#7a3d2a', noren: '#c4262b', teks: 'ラーメン', lampu: '#ffb648' });
    toko(92, gy, t + 2, { w: 46, h: 42, dinding: '#31507a', noren: '#1f3f9a', teks: 'すし', lampu: '#ffd27a' });
    papanNeon(W - 24, gy - 74, 'ゲーム', '#ff5fa8', t, 4);
    papanNeon(mx - 27, gy - 60, '喫茶', '#37e0c8', t, 9);
  } else {
    toko(-34, gy, t, { w: 60, h: 42, dinding: '#7a3d2a', noren: '#c4262b', teks: 'すし', lampu: '#ffb648' });
    papanNeon(W - 14, gy - 74, 'ゲーム', '#ff5fa8', t, 4);
  }
  if (lebar) lampion(W, 17, t);
  // Kabel listrik
  for (let x = 0; x < W; x += 2) { const a = Math.sin(((x % 90) / 90) * Math.PI) * 6; kotak(x, gy - 104 + a, 2, 1, '#0a0820'); kotak(x, gy - 98 + a, 2, 1, '#0a0820'); }
  // Jalan batu
  kotak(0, gy, W, H - gy, '#2f2850'); kotak(0, gy, W, 1, '#8a7fc0'); kotak(0, gy + 1, W, 4, '#4c4280');
  for (let j = 0; gy + 5 + j * 7 < H; j++) { kotak(0, gy + 5 + j * 7, W, 1, '#1e1838'); ulang(W, 0, 20, (x) => kotak(x + (j % 2) * 10, gy + 5 + j * 7, 1, 7, '#1e1838')); }
  // Pantulan lampu mesin di jalan
  const a = 0.2 + Math.sin(t * 2) * 0.03; for (let j = 0; j < 4; j++) { potongLayar(0, gy, W, H - gy, () => pantul(mx - j * 5, gy + 5 + j * 5, MESIN.w + j * 10, a - j * 0.04)); }
  // Kucing lewat
  const cx = W + 20 - ((t * 11) % (W + 150)); gambarPola(KUCING[Math.floor(t * 5) % 2], { K: '#0d0918', Y: '#ffe45c' }, cx, gy - 5);
}
let kanvasPantul = null;
export const aturPantul = (g) => { kanvasPantul = g; };
function pantul(x, y, w, a) { kanvasPantul.globalAlpha = Math.max(0, a); kotak(x, y, w, 4, '#ffe28a'); kanvasPantul.globalAlpha = 1; }

// pilih: {i, u} kaleng yang sedang jatuh; u berjalan 0 sampai 1
export function mesin(x, y, t, { pilih, sorot, terbuka, goyang }) {
  x = Math.floor(x) + goyang; y = Math.floor(y);
  const { w, h } = MESIN, merah = '#d8312b';
  kotak(x + 8, y + h - 4, 12, 5, G); kotak(x + w - 20, y + h - 4, 12, 5, G);
  // Badan dengan sisi samping
  kotak(x + w, y + 4, 6, h - 9, '#7a1220'); kotak(x + w, y + 4, 6, 1, '#a81f2a'); kotak(x + w + 6, y + 5, 1, h - 10, G);
  kotak(x, y, w, h - 3, G); kotak(x + 1, y + 1, w - 2, h - 5, merah); kotak(x + 1, y + 1, w - 2, 2, '#ff8068'); kotak(x + 1, y + 1, 2, h - 5, '#f2584a'); kotak(x + w - 3, y + 1, 2, h - 5, '#a81f2a');
  // Papan nama menyala
  kotak(x + 5, y + 4, w - 10, 18, G); kotak(x + 6, y + 5, w - 12, 16, '#fff3d0'); kotak(x + 6, y + 5, w - 12, 2, '#ffffff');
  kana('ザフラン', x + w / 2 - 32, y + 5, '#c4262b');
  for (const s of [12, w - 19]) { bulat(x + s + 3, y + 13, 5, '#ffc414'); kotak(x + s + 1, y + 11, 1, 2, G); kotak(x + s + 5, y + 11, 1, 2, G); kotak(x + s + 1, y + 14, 1, 1, G); kotak(x + s + 5, y + 14, 1, 1, G); kotak(x + s + 2, y + 15, 3, 1, G); }
  // Etalase
  kotak(x + 6, y + 23, w - 12, 97, G); kotak(x + 7, y + 24, w - 14, 95, '#e9f4ff');
  for (let b = 0; b < 2; b++) {
    const sy = y + 24 + b * 48;
    kotak(x + 7, sy, w - 14, 35, b ? '#d5ecff' : '#e6f5ff'); kotak(x + 7, sy, w - 14, 2, '#ffffff'); kotak(x + 7, sy + 34, w - 14, 2, '#7f93b5'); kotak(x + 7, sy + 36, w - 14, 11, '#c9d3e6'); kotak(x + 7, sy + 46, w - 14, 1, '#7f93b5');
  }
  KALENG.forEach((k, i) => {
    const s = slot(i), jatuh = pilih?.i === i, nyala = jatuh || sorot === i, kx = x + s.x, ky = y + s.y;
    kotak(kx + 1, ky + 32, 18, 1, '#8aa0c4');
    if (!jatuh) kalengKecil(k, kx, ky - (sorot === i ? 1 + (Math.floor(t * 6) % 2) : 0));
    // Tombol
    const tx = kx - 4, ty = ky + 36;
    kotak(tx, ty, 28, 9, G); kotak(tx + 1, ty + 1, 26, 7, nyala ? '#3fe07a' : terbuka.has(i + 1) ? '#ffc414' : '#2b5fd0'); kotak(tx + 1, ty + 1, 26, 1, nyala ? '#c5ffd8' : terbuka.has(i + 1) ? '#fff09a' : '#7fa8ff');
    if (nyala || terbuka.has(i + 1)) kotak(tx + 12, ty + 3, 4, 3, G);
    else { const g2 = (Math.floor(t * 4) + i) % 6 === 0; kotak(tx + 9, ty + 3, 10, 3, g2 ? '#ffffff' : '#a9c4ff'); }
  });
  if (pilih && pilih.u < 0.5) {
    const s = slot(pilih.i), v = Math.max(0, pilih.u - 0.1) / 0.4;
    potongLayar(x + 7, y + 24, w - 14, 95, () => kalengKecil(KALENG[pilih.i], x + s.x, y + s.y + v * v * 110));
  }
  // Pantulan kaca
  kanvasPantul.globalAlpha = 0.35; for (let j = 0; j < 95; j++) kotak(x + 84 - Math.floor(j / 4) * 2, y + 24 + j, 6, 1, '#ffffff'); kanvasPantul.globalAlpha = 1;
  // Layar LED
  const ly = y + 122;
  kotak(x + 6, ly, 74, 12, G); kotak(x + 7, ly + 1, 72, 10, '#2a0a08');
  potongLayar(x + 8, ly + 1, 70, 10, () => {
    const teks = pilih ? 'MAKASIH!   MAKASIH!   ' : 'PENCET SATU KALENG   ', p = teks.length * 4, g3 = Math.floor(t * 16) % p;
    for (let k = 0; k < 4; k++) tulis(teks, x + 8 - g3 + k * p, ly + 3, pilih ? '#3fe07a' : '#ffb01f');
  });
  // Lubang koin
  kotak(x + 84, ly, 24, 12, G); kotak(x + 85, ly + 1, 22, 10, '#c9d3e6'); kotak(x + 85, ly + 1, 22, 1, '#ffffff'); kotak(x + 89, ly + 3, 2, 6, G); bulat(x + 101, ly + 6, 3, pilih ? '#3fe07a' : '#e2382f');
  if (pilih && pilih.u < 0.12) bulat(x + 90, ly + 5 - (0.12 - pilih.u) * 90, 3, '#ffc414');
  // Baki
  const by = y + 136;
  kotak(x + 20, by, w - 40, 14, G); kotak(x + 22, by + 2, w - 44, 10, '#3a0c14');
  if (pilih && pilih.u >= 0.5) {
    const u = (pilih.u - 0.5) / 0.5, lompat = Math.abs(Math.cos(u * 9)) * (1 - u) * 5;
    potongLayar(x + 22, by + 2, w - 44, 10, () => { kotak(x + 42, by + 3 - lompat, 32, 10, KALENG[pilih.i].dasar); kotak(x + 42, by + 3 - lompat, 32, 2, KALENG[pilih.i].terang); kotak(x + 38, by + 4 - lompat, 4, 8, '#e6ebf5'); kotak(x + 64, by + 3 - lompat, 5, 10, KALENG[pilih.i].pita); });
  }
  kotak(x + 22, by + 2, w - 44, pilih ? 1 : 4, '#8f98ad'); kotak(x + 22, by + 2, w - 44, 1, '#e6ebf5');
}
