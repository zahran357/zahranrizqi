// Semua gambar dunia: karakter, benda, dan latar tiap level.
// Digambar di kanvas kecil, lalu dibesarkan supaya kelihatan kotak-kotak.

const lantai = Math.floor;
export const acak = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - lantai(s); };

// ---------- Kuas ----------
let g;
export const pakai = (konteks) => { g = konteks; };
export const kotak = (x, y, w, h, warna) => { g.fillStyle = warna; g.fillRect(lantai(x), lantai(y), lantai(w), lantai(h)); };

export function bulat(x, y, r, warna, potong = 1) {
  g.fillStyle = warna;
  for (let j = -r; j < r; j += potong) {
    const l = lantai(Math.sqrt(r * r - (j + potong / 2) ** 2) / potong) * potong;
    g.fillRect(lantai(x - l), lantai(y + j), l * 2, potong);
  }
}

export function gambarPola(pola, warna, x, y, balik = false) {
  x = lantai(x); y = lantai(y);
  pola.forEach((baris, j) => {
    for (let i = 0; i < baris.length; i++) {
      const c = warna[baris[i]];
      if (c) { g.fillStyle = c; g.fillRect(x + (balik ? baris.length - 1 - i : i), y + j, 1, 1); }
    }
  });
}

// Huruf 3x5 untuk papan di dalam dunia
const HURUF = {
  A: '757755', B: '656656', C: '744447', D: '655556', E: '746447', G: '745557', H: '557755', I: '722227', K: '556655', L: '444447',
  M: '577555', N: '755555', O: '755557', P: '757444', R: '656655', S: '747117', T: '722222', U: '555557', J: '711157', W: '555775', X: '552255', Y: '557222', Z: '712447', '!': '222202', '.': '000002', ' ': '000000',
};
export function tulis(teks, x, y, warna) {
  [...teks].forEach((h, k) => [...(HURUF[h] ?? '000000')].forEach((b, j) => {
    for (let i = 0; i < 3; i++) if (+b & (4 >> i)) kotak(x + k * 4 + i, y + j, 1, 1, warna);
  }));
}

// ---------- Karakter ----------
const KEPALA = [
  '....KKKKKKK.....',
  '...KHHHHHHHKK...',
  '..KHHHHHHHHHHK..',
  '..KHHhhHHHHHHK..',
  '..KHHHHHSHHSHK..',
  '..KHHSSSSSSSSK..',
  '..KHSSSSESSESK..',
  '..KHSSSSESSESK..',
  '...KSSCSSSSSCK..',
  '...KSSSSMMMSK...',
  '....KKSSSSKK....',
];
const BADAN = [
  '...KBBBBBBBK....',
  '..KBBBBBBBBBK...',
  '..KBbBBBBBbBK...',
  '..KSbBBBBBbSK...',
  '...KBBBBBBBK....',
];
const KAKI = {
  diam: ['...KPPPPPPPK....', '...KPPKKKPPK....', '...KWWWKKWWWK...'],
  buka: ['...KPPPPPPPK....', '..KPPKK.KPPPK...', '..KWWK...KWWWK..'],
  rapat: ['....KPPPPPK.....', '....KPPPPK......', '....KWWWWK......'],
  lompat: ['...KPPPPPPPKK...', '..KPPPKKPPPWK...', '..KWWK..KKKK....'],
};
const MAHKOTA = ['.Y...Y...Y.', '.YY.YYY.YY.', '.YYYYRYYYY.', '.OOOOOOOOO.'];
const KULIT = { K: '#1d1420', H: '#3a2430', h: '#6a4350', S: '#f2b98a', C: '#ee8b75', E: '#1d1420', M: '#a5373a', P: '#33457e', W: '#ffffff' };

export function karakter(x, y, { langkah = 0, balik = false, udara = false, kedip = false, rexy = false } = {}) {
  const warna = { ...KULIT, B: rexy ? '#23c9b7' : '#ffcb1f', b: rexy ? '#0f8f86' : '#e58a00', E: kedip ? '#d9986c' : KULIT.E };
  const kaki = udara ? 'lompat' : ['diam', 'buka', 'rapat', 'buka'][langkah % 4];
  const naik = !udara && langkah % 4 === 2 ? 1 : 0;
  x -= 8; y -= 19 + naik;
  gambarPola([...KEPALA, ...BADAN, ...KAKI[kaki]], warna, x, y + naik, balik);
  if (rexy) gambarPola(MAHKOTA, { Y: '#ffd83a', O: '#e58a00', R: '#e23b3b' }, x + (balik ? 2 : 3), y - 3 + naik, balik);
}

// ---------- Benda berulang ----------
const simpanan = new Map();
export function langit(W, H, warna) {
  const kunci = W + 'x' + H + warna.join();
  let k = simpanan.get(kunci);
  if (!k) {
    if (simpanan.size > 24) simpanan.clear();
    k = document.createElement('canvas'); k.width = W; k.height = H;
    const c = k.getContext('2d'), t = H / warna.length;
    warna.forEach((w, i) => {
      const y = lantai(i * t);
      c.fillStyle = w; c.fillRect(0, y, W, H - y);
      // Pergantian warna kotak-kotak, seperti konsol lama
      if (i) for (let r = 1; r <= 6; r++) for (let x = (r * 3) % (r + 1); x < W; x += r + 1) c.fillRect(x, y - r, 1, 1);
    });
    simpanan.set(kunci, k);
  }
  g.drawImage(k, 0, 0);
}

export function bukit(W, dasar, cam, tinggi, warna, terang, benih, langkah = 4) {
  const awal = lantai(cam / langkah);
  for (let k = awal - 1; k * langkah - cam < W; k++) {
    const n = Math.sin(k * 0.13 + benih) * 0.5 + Math.sin(k * 0.057 + benih * 2) * 0.5;
    const h = lantai((tinggi * (0.62 + n * 0.38)) / langkah) * langkah;
    kotak(k * langkah - cam, dasar - h, langkah, h, warna);
    if (terang) kotak(k * langkah - cam, dasar - h, langkah, 2, terang);
  }
}

function tanah(W, H, gy, cam, { atas, terang, isi, garis }) {
  kotak(0, gy, W, H - gy, isi);
  const awal = lantai(cam / 12);
  for (let k = awal; k * 12 - cam < W; k++) {
    for (let j = 0; gy + 6 + j * 12 < H; j++) {
      const x = k * 12 - cam + (j % 2) * 6, y = gy + 6 + j * 12;
      kotak(x, y, 1, 12, garis);
      kotak(x - 6, y + 11, 12, 1, garis);
      if (acak(k * 7 + j * 31) > 0.72) kotak(x + 4, y + 4, 3, 2, garis);
    }
    if (acak(k) > 0.4) kotak(k * 12 - cam + 3, gy + 6, 4, 2, atas);
  }
  kotak(0, gy, W, 6, atas);
  kotak(0, gy, W, 2, terang);
}

function awan(x, y, w, warna, bayang) {
  kotak(x, y + 6, w, 6, warna); kotak(x + 4, y + 2, w * 0.5, 6, warna); kotak(x + w * 0.4, y, w * 0.36, 8, warna);
  kotak(x + 2, y + 10, w - 4, 2, bayang);
}
function barisAwan(W, cam, t, y, jarak, warna, bayang) {
  const geser = cam * 0.25 + t * 4;
  for (let k = lantai(geser / jarak) - 1; k * jarak - geser < W; k++) awan(k * jarak - geser, y + acak(k) * 22, 20 + acak(k + 9) * 16, warna, bayang);
}
export function taburBintang(W, H, cam, t, warna = '#fff6d0') {
  for (let k = 0; k < 46; k++) {
    const x = (((acak(k) * W * 1.3 - cam * (0.05 + acak(k + 5) * 0.12)) % W) + W) % W;
    if (acak(k + lantai(t * 1.6 + k)) > 0.12) kotak(x, acak(k + 70) * H * 0.72, acak(k + 3) > 0.85 ? 2 : 1, acak(k + 3) > 0.85 ? 2 : 1, warna);
  }
}
function pohon(x, y, daun, gelap, batang = '#7a4a24') {
  kotak(x - 2, y - 16, 4, 16, batang);
  bulat(x, y - 24, 12, gelap, 2); bulat(x - 2, y - 26, 10, daun, 2);
}
export const ulang = (W, cam, jarak, gambar) => {
  for (let k = lantai(cam / jarak) - 1; k * jarak - cam < W + jarak; k++) gambar(lantai(k * jarak - cam), k);
};

// ---------- Level ----------
// Setiap level menerima: W,H ukuran layar kecil; gy tinggi tanah; px letak karakter; cam geser dunia; t detik.
const belok = ({ W, H, gy, px, cam, t }) => {
  langit(W, H, ['#3fa9f5', '#62bdf8', '#8fd3fb', '#c4ebfd']);
  bulat(px + 30 - cam * 0.05, H * 0.24, 10, '#fff3a8', 2);
  barisAwan(W, cam, t, H * 0.14, 74, '#ffffff', '#b9def5');
  bukit(W, gy, cam * 0.25, 52, '#58b98a', '#7fd3a4', 2);
  bukit(W, gy, cam * 0.5, 28, '#2f9a5e', '#5cc47e', 5);
  // Sekolah
  const s = px + 40 - cam * 0.8;
  kotak(s, gy - 34, 62, 34, '#f6e3bd'); kotak(s, gy - 34, 62, 3, '#fff6dc'); kotak(s - 4, gy - 42, 70, 9, '#d6472f'); kotak(s - 4, gy - 42, 70, 2, '#f47a55');
  for (let i = 0; i < 4; i++) { kotak(s + 5 + i * 14, gy - 27, 9, 10, '#2e6fa8'); kotak(s + 5 + i * 14, gy - 27, 9, 3, '#8fd3fb'); }
  kotak(s + 26, gy - 13, 11, 13, '#7a4a24');
  kotak(s + 30, gy - 62, 1, 20, '#5d3f20');
  kotak(s + 31, gy - 62 + (lantai(t * 3) % 2), 11, 4, '#e0322e'); kotak(s + 31, gy - 58 + (lantai(t * 3) % 2), 11, 3, '#ffffff');
  ulang(W, cam, 96, (x, k) => pohon(x + 20 + acak(k) * 20, gy, '#58c46a', '#25884a'));
  tanah(W, H, gy, cam, { atas: '#53c04f', terang: '#a5ec74', isi: '#a86532', garis: '#7c431c' });
  // Papan arah yang berbelok
  const p = px - 34 - cam;
  kotak(p, gy - 42, 4, 42, '#5d3f20'); kotak(p, gy - 42, 1, 42, '#a87843');
  kotak(p - 16, gy - 41, 26, 10, '#5d3f20'); kotak(p - 15, gy - 40, 24, 8, '#c9c2b2'); tulis('SMA', p - 9, gy - 39, '#6d6558');
  for (let i = 0; i < 8; i++) { kotak(p - 7 + i, gy - 40 + i, 1, 1, '#e0322e'); kotak(p - i, gy - 40 + i, 1, 1, '#e0322e'); }
  const kedip = lantai(t * 2) % 2;
  kotak(p - 4, gy - 27, 26, 11, '#5d3f20'); kotak(p - 3, gy - 26, 24, 9, kedip ? '#ffd83a' : '#ffb800'); kotak(p + 22, gy - 24, 2, 5, '#ffb800'); kotak(p + 24, gy - 23, 2, 3, '#ffb800');
  tulis('SMK', p + 2, gy - 24, '#3a2430');
};

const sendirian = ({ W, H, gy, px, cam, t }) => {
  langit(W, H, ['#141036', '#1d1650', '#281d66']);
  // Tirai di belakang
  ulang(W, cam * 0.3, 16, (x) => { kotak(x, 0, 8, gy, '#231a5c'); kotak(x, 0, 2, gy, '#33278a'); });
  // Layar raksasa
  const w = Math.min(W * 0.86, 190), h = gy - 34, x = lantai(px - w * 0.5 - cam * 0.25), y = 10;
  kotak(x - 4, y - 4, w + 8, h + 8, '#07051a'); kotak(x - 4, y - 4, w + 8, 2, '#6d5bd0');
  g.save(); g.beginPath(); g.rect(x, y, lantai(w), h); g.clip();
  kotak(x, y, w, h * 0.4, '#ffb765'); kotak(x, y + h * 0.3, w, h, '#ffd08a');
  bulat(x + w * 0.72, y + h * 0.3, 9, '#fff3d0', 2); bulat(x + w * 0.86, y + h * 0.2, 5, '#f58a4b', 1);
  g.translate(x, 0);
  bukit(w + 8, y + h, t * 3, h * 0.6, '#e58438', '#ffc06a', 3, 3);
  bukit(w + 8, y + h, t * 7 + 40, h * 0.36, '#a84a1f', '#e58438', 1, 3);
  g.restore();
  for (let k = 0; k < 14; k++) kotak(x + ((acak(k) * w + t * 22 * (0.5 + acak(k + 2))) % w), y + h * 0.4 + acak(k + 7) * h * 0.5, 2, 1, '#ffe6b0');
  // Kursi kosong berbaris
  ulang(W, cam * 0.7, 18, (sx) => { kotak(sx, gy - 15, 15, 15, '#7d1430'); kotak(sx + 1, gy - 15, 13, 2, '#e8425c'); kotak(sx + 2, gy - 12, 11, 8, '#b3203f'); });
  tanah(W, H, gy, cam, { atas: '#c22a4a', terang: '#ff6f7f', isi: '#4a1030', garis: '#2f0820' });
  // Popcorn
  const c = px + 24 - cam;
  kotak(c, gy - 11, 10, 11, '#ffffff'); kotak(c + 2, gy - 11, 2, 11, '#e0322e'); kotak(c + 6, gy - 11, 2, 11, '#e0322e');
  for (let i = 0; i < 5; i++) kotak(c - 1 + i * 2.4, gy - 14 + (i % 2), 3, 3, i % 2 ? '#fff3a8' : '#ffd83a');
  const lompat = (t * 1.3) % 1; kotak(c + 4 + lompat * 8, gy - 14 - Math.sin(lompat * Math.PI) * 12, 2, 2, '#ffd83a');
};

const bengong = ({ W, H, gy, px, cam, t }) => {
  langit(W, H, ['#4a2a9c', '#6c3cc0', '#9a5bd8', '#d487e0', '#ffb7dc']);
  taburBintang(W, H * 0.6, cam, t, '#ffe6ff');
  barisAwan(W, cam, t * 1.6, H * 0.3, 60, '#e7a9f0', '#b877dc');
  // Bingkai animasi yang melayang
  for (let i = 0; i < 6; i++) {
    const x = px - 112 + i * 44 - cam * 0.7, y = H * 0.13 + (i % 2) * H * 0.12 + lantai(Math.sin(t * 1.4 + i * 1.7) * 3);
    if (Math.abs(x + 15 - px) < 26) continue;
    kotak(x, y, 34, 26, '#1d1040');
    for (let j = 0; j < 6; j++) { kotak(x + 2 + j * 5.4, y + 2, 3, 2, '#ffe6ff'); kotak(x + 2 + j * 5.4, y + 22, 3, 2, '#ffe6ff'); }
    kotak(x + 2, y + 6, 30, 14, ['#ffcb1f', '#23c9b7', '#ff7a59', '#62bdf8', '#ff8fc0', '#7fd36b'][i]);
    const a = lantai(t * 4 + i) % 4; // orang-orangan yang lari dan melompat
    const ox = x + 14, oy = y + 9 - (a === 1 ? 2 : 0);
    kotak(ox, oy, 3, 3, '#1d1040'); kotak(ox, oy + 3, 3, 4, '#1d1040'); kotak(ox - (a % 2 ? 2 : 0), oy + 7, 2, 3, '#1d1040'); kotak(ox + 1 + (a % 2 ? 2 : 0), oy + 7, 2, 3, '#1d1040');
    kotak(ox + (a % 2 ? 3 : -2), oy + 4, 2, 1, '#1d1040');
  }
  bukit(W, gy, cam * 0.5, 20, '#c77be0', '#eeb2f4', 3, 6);
  tanah(W, H, gy, cam, { atas: '#ffd9f2', terang: '#ffffff', isi: '#e59ade', garis: '#c274cc' });
  ulang(W, cam, 26, (x, k) => { const r = 5 + lantai(acak(k) * 5); bulat(x, gy + 3, r, '#ffd9f2', 2); kotak(x - r * 0.5, gy + 3 - r, r, 2, '#ffffff'); });
};

const rexybraw = ({ W, H, gy, px, cam, t }) => {
  langit(W, H, ['#04191f', '#062a31', '#0a4147', '#11605e']);
  taburBintang(W, H * 0.7, cam, t, '#9fe8d8');
  const mx = px - 34 - cam * 0.1; bulat(mx, H * 0.27, 17, '#e9ffd8', 2); bulat(mx - 6, H * 0.24, 4, '#c3e0b6', 1); bulat(mx + 6, H * 0.33, 3, '#c3e0b6', 1);
  bukit(W, gy, cam * 0.25, 40, '#0a3338', '#14555a', 7, 4);
  // Rumah hantu
  const s = px + 26 - cam * 0.7, gelap = '#071417', dinding = '#12282c';
  kotak(s, gy - 38, 48, 38, dinding); kotak(s + 12, gy - 60, 20, 24, dinding);
  for (let i = 0; i < 9; i++) { kotak(s + 10 + i, gy - 62 - i * 1.5, 24 - i * 2, 3, gelap); kotak(s - 5 + i * 1.5, gy - 40 - i, 58 - i * 3, 2, i > 6 ? dinding : gelap); }
  [[6, 28], [34, 28], [18, 52], [34, 13]].forEach(([a, b], i) => {
    const nyala = acak(lantai(t * 3) + i * 13) > 0.25;
    kotak(s + a, gy - b, 8, 9, nyala ? '#ffc414' : '#4a3a08'); kotak(s + a + 3, gy - b, 1, 9, gelap); kotak(s + a, gy - b + 4, 8, 1, gelap);
  });
  kotak(s + 17, gy - 17, 11, 17, gelap);
  // Mata mengintip dari pintu
  if (lantai(t * 1.2) % 4) { kotak(s + 19, gy - 11, 2, 2, '#ff4b3e'); kotak(s + 24, gy - 11, 2, 2, '#ff4b3e'); }
  // Pohon kering
  ulang(W, cam * 0.85, 118, (x) => {
    kotak(x, gy - 34, 4, 34, gelap); kotak(x - 9, gy - 27, 10, 2, gelap); kotak(x - 10, gy - 36, 2, 10, gelap); kotak(x + 3, gy - 21, 12, 2, gelap); kotak(x + 14, gy - 31, 2, 11, gelap); kotak(x + 1, gy - 44, 2, 12, gelap);
  });
  // Kelelawar
  for (let i = 0; i < 4; i++) {
    const x = ((acak(i) * W + t * (12 + i * 5)) % (W + 20)) - 10, y = H * (0.14 + i * 0.08) + Math.sin(t * 3 + i) * 5, s2 = lantai(t * 8 + i) % 2;
    kotak(x, y, 3, 2, '#020a0c'); kotak(x - 4, y - (s2 ? 2 : -1), 4, 2, '#020a0c'); kotak(x + 3, y - (s2 ? 2 : -1), 4, 2, '#020a0c');
  }
  tanah(W, H, gy, cam, { atas: '#1f8f7c', terang: '#4fd6b0', isi: '#0d3a3c', garis: '#072427' });
  ulang(W, cam, 64, (x) => { kotak(x + 40, gy - 11, 9, 11, '#5f7d7c'); kotak(x + 41, gy - 13, 7, 2, '#5f7d7c'); kotak(x + 40, gy - 11, 2, 11, '#8fb0ab'); kotak(x + 43, gy - 8, 4, 1, '#2d4746'); });
  // Kabut
  ulang(W, cam * 1.1 - t * 9, 44, (x, k) => { g.globalAlpha = 0.28; kotak(x, gy - 4 - acak(k) * 7, 34, 3, '#c8fff0'); g.globalAlpha = 1; });
};

const sekarang = ({ W, H, gy, px, cam, t }) => {
  langit(W, H, ['#7a1f5c', '#c23a4e', '#f0683a', '#ff9d3c', '#ffd05c']);
  bulat(px - 46 - cam * 0.06, H * 0.5, 18, '#fff0a0', 2);
  ulang(W, cam * 0.3, 20, (x, k) => { const h = 34 + lantai(acak(k) * 8) * 5; kotak(x, gy - h, 18, h, '#a83250'); for (let j = 5; j < h - 4; j += 6) for (let i = 3; i < 15; i += 5) if (acak(k * 9 + j + i) > 0.5) kotak(x + i, gy - h + j, 2, 3, '#ffb35c'); });
  ulang(W, cam * 0.6, 27, (x, k) => { const h = 18 + lantai(acak(k + 40) * 6) * 6; kotak(x, gy - h, 24, h, '#651a42'); kotak(x, gy - h, 24, 1, '#c23a4e'); for (let j = 5; j < h - 4; j += 7) for (let i = 4; i < 20; i += 6) if (acak(k * 5 + j + i + lantai(t * 0.6 + i) * 0.01) > 0.45) kotak(x + i, gy - h + j, 3, 3, '#ffd83a'); });
  tanah(W, H, gy, cam, { atas: '#5a5470', terang: '#a29bbd', isi: '#352f4a', garis: '#221d33' });
  // Laptop raksasa dengan tulisan berjalan
  const s = px + 22 - cam;
  kotak(s, gy - 38, 52, 33, '#241f33'); kotak(s, gy - 38, 52, 1, '#a29bbd'); kotak(s + 3, gy - 35, 46, 27, '#0c2a3a');
  for (let j = 0; j < 6; j++) { const n = j + lantai(t * 2), p = 6 + lantai(acak(n) * 26); kotak(s + 6 + (n % 3) * 3, gy - 33 + j * 4, p, 2, ['#ffcb1f', '#23c9b7', '#ff8fc0', '#ffffff'][n % 4]); }
  kotak(s - 5, gy - 5, 62, 5, '#c9c4d8'); kotak(s - 5, gy - 5, 62, 1, '#ffffff'); kotak(s + 18, gy - 3, 16, 1, '#8b84a3');
  // Barbel
  const b = px - 48 - cam; kotak(b, gy - 8, 26, 2, '#e4e0ef'); [[2, 13], [5, 9], [18, 9], [21, 13]].forEach(([a, h], i) => { kotak(b + a, gy - 7 - h / 2, 3, h, '#17131f'); kotak(b + a, gy - 7 - h / 2, 1, h, i % 3 ? '#e0322e' : '#5a5470'); });
  // Robot teman ngulik AI
  const rx = px - 46 - cam * 0.9, ry = H * 0.42 + lantai(Math.sin(t * 2) * 3);
  kotak(rx, ry, 14, 11, '#1d1420'); kotak(rx + 1, ry + 1, 12, 9, '#e9f7ff'); kotak(rx + 2, ry + 3, 10, 5, '#0c2a3a');
  if (lantai(t * 2.5) % 7) { kotak(rx + 4, ry + 4, 2, 2, '#23c9b7'); kotak(rx + 8, ry + 4, 2, 2, '#23c9b7'); }
  kotak(rx + 6, ry - 3, 2, 3, '#1d1420'); kotak(rx + 5, ry - 5, 4, 2, lantai(t * 3) % 2 ? '#ff4b3e' : '#ffcb1f'); kotak(rx + 5, ry + 12, 4, lantai(t * 8) % 2 ? 3 : 2, '#ffcb1f');
};

const jepang = ({ W, H, gy, px, cam, t }) => {
  langit(W, H, ['#ff8fae', '#ffa9bd', '#ffc6cc', '#ffe1da']);
  bulat(px + 28 - cam * 0.08, H * 0.27, 15, '#e8323c', 2);
  // Gunung Fuji
  const fx = px - 14 - cam * 0.15, ft = lantai(gy * 0.62);
  for (let j = 0; j < ft; j += 3) {
    const l = lantai((7 + j * 0.95 + (j * j) / 170) / 3) * 3, y = gy - ft + j;
    kotak(fx - l, y, l * 2, 3, '#5268a8'); kotak(fx + l * 0.2, y, l * 0.8, 3, '#3f5190');
    if (j < ft * 0.36 || (j < ft * 0.5 && lantai(j / 3) % 2)) { const s = j < ft * 0.3 ? l : l * 0.6; kotak(fx - s, y, s * 2, 3, '#ffffff'); kotak(fx + s * 0.2, y, s * 0.8, 3, '#d5def5'); }
  }
  barisAwan(W, cam, t, gy * 0.56, 90, '#ffffff', '#ffd3dc');
  // Kereta cepat di kejauhan
  const kx = ((t * 62) % (W + 260)) - 130; kotak(0, gy - 15, W, 2, '#a86a86');
  ulang(W, cam * 0.5, 22, (x) => kotak(x, gy - 13, 3, 13, '#c58aa0'));
  kotak(kx, gy - 24, 92, 9, '#ffffff'); kotak(kx + 92, gy - 21, 5, 6, '#ffffff'); kotak(kx + 97, gy - 18, 5, 3, '#ffffff'); kotak(kx, gy - 17, 100, 1, '#2e6fd0'); for (let i = 0; i < 13; i++) kotak(kx + 4 + i * 6.5, gy - 22, 4, 3, '#33457e');
  tanah(W, H, gy, cam, { atas: '#f48fb0', terang: '#ffd3e0', isi: '#8a5a6e', garis: '#6a3f54' });
  // Torii
  const s = px + 26 - cam;
  kotak(s, gy - 40, 5, 40, '#d62f2a'); kotak(s + 30, gy - 40, 5, 40, '#d62f2a'); kotak(s, gy - 40, 1, 40, '#ff6f5a'); kotak(s + 30, gy - 40, 1, 40, '#ff6f5a');
  kotak(s - 5, gy - 35, 45, 4, '#d62f2a'); kotak(s - 8, gy - 47, 51, 5, '#d62f2a'); kotak(s - 10, gy - 50, 55, 3, '#2a1620'); kotak(s - 12, gy - 52, 4, 3, '#2a1620'); kotak(s + 43, gy - 52, 4, 3, '#2a1620'); kotak(s + 15, gy - 42, 5, 8, '#2a1620');
  // Sakura
  ulang(W, cam, 124, (x) => {
    x += lantai(px) % 124 - 48; kotak(x, gy - 30, 5, 30, '#5a2f3a'); kotak(x - 8, gy - 28, 10, 3, '#5a2f3a');
    bulat(x - 9, gy - 34, 11, '#e8658f', 2); bulat(x + 9, gy - 38, 14, '#e8658f', 2); bulat(x - 9, gy - 36, 9, '#ffb0ca', 2); bulat(x + 6, gy - 41, 12, '#ff98ba', 2); bulat(x + 3, gy - 44, 6, '#ffd3e0', 2);
  });
  for (let k = 0; k < 26; k++) { const v = 9 + acak(k) * 10, y = (acak(k + 3) * H + t * v) % gy; kotak((((acak(k + 8) * W - t * 8 - cam + Math.sin(t + k) * 7) % W) + W) % W, y, 2, k % 3 ? 1 : 2, k % 2 ? '#ffffff' : '#ff6f9c'); }
};

const tamat = ({ W, H, gy, px, cam, t, penuh }) => {
  langit(W, H, ['#ff8a1f', '#ffa92e', '#ffc93f', '#ffe27a', '#fff3b8']);
  // Matahari senyum
  const mx = px + 0 - cam * 0.1, my = H * 0.4 + lantai(Math.sin(t * 1.5) * 2), r = 20;
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2 + lantai(t * 3) * 0.09; kotak(mx + Math.cos(a) * 28 - 2, my + Math.sin(a) * 28 - 2, 5, 5, '#fff9d8'); }
  bulat(mx, my, r, '#fffbe0', 2); bulat(mx, my, r - 3, '#ffe45c', 2);
  const kedip = lantai(t * 2) % 9 === 0;
  kotak(mx - 8, my - 6 + (kedip ? 3 : 0), 4, kedip ? 1 : 6, '#7a3b00'); kotak(mx + 5, my - 6 + (kedip ? 3 : 0), 4, kedip ? 1 : 6, '#7a3b00');
  kotak(mx - 8, my + 4, 2, 2, '#7a3b00'); kotak(mx - 6, my + 6, 3, 2, '#7a3b00'); kotak(mx - 3, my + 8, 7, 2, '#7a3b00'); kotak(mx + 4, my + 6, 3, 2, '#7a3b00'); kotak(mx + 7, my + 4, 2, 2, '#7a3b00');
  barisAwan(W, cam, t, H * 0.1, 80, '#ffffff', '#ffe0a0');
  bukit(W, gy, cam * 0.3, 34, '#f08a2c', '#ffc06a', 2, 8);
  bukit(W, gy, cam * 0.6, 18, '#d9601f', '#ff9d3c', 6, 8);
  // Kembang api kotak-kotak
  for (let i = 0; i < (penuh ? 7 : 3); i++) {
    const n = t * 0.6 + i * 0.37, u = n % 1, b = lantai(n) * 17 + i * 5, x = acak(b) * W, y = H * (0.1 + acak(b + 1) * 0.35);
    for (let k = 0; k < 12; k++) if (u < 0.85) { const a = (k / 12) * 6.283; kotak(x + Math.cos(a) * u * 24, y + Math.sin(a) * u * 24 + u * u * 8, u < 0.5 ? 3 : 2, u < 0.5 ? 3 : 2, ['#e0322e', '#23a9b7', '#ffffff', '#c23ab0'][b % 4]); }
  }
  tanah(W, H, gy, cam, { atas: '#ffc414', terang: '#fff09a', isi: '#d87800', garis: '#9b4d00' });
  // Kembalian: koin senyum berjatuhan
  for (let k = 0; k < (penuh ? 26 : 12); k++) {
    const y = ((acak(k) * gy + t * (34 + acak(k + 4) * 26)) % (gy + 12)) - 8, x = acak(k + 11) * W, l = Math.abs(lantai(Math.sin(t * 5 + k) * 4)) + 1;
    kotak(x - l, y, l * 2, 8, '#a85a00'); kotak(x - l, y, l * 2 - 1, 7, '#ffd83a'); if (l > 3) { kotak(x - 2, y + 2, 1, 2, '#a85a00'); kotak(x + 1, y + 2, 1, 2, '#a85a00'); kotak(x - 1, y + 5, 2, 1, '#a85a00'); }
  }
};

export const LEVEL = [null, belok, sendirian, bengong, rexybraw, sekarang, jepang, tamat];

// Tali lampion yang bergoyang, benang merah gaya Jepang di semua layar
export function lampion(W, y, t, warna = '#e2382f') {
  ulang(W + 30, 0, 30, (x, k) => {
    const turun = (i) => lantai(Math.sin(((i + 0.5) / 30) * Math.PI) * 4);
    for (let i = 0; i < 30; i += 2) kotak(x + i, y + turun(i), 2, 1, '#1d1420');
    const lx = x + 15 + lantai(Math.sin(t * 1.6 + k) * 1.5), ly = y + 5, putih = k % 2;
    kotak(lx - 2, ly, 5, 1, '#1d1420');
    kotak(lx - 4, ly + 2, 9, 7, putih ? '#fff0cf' : warna); kotak(lx - 3, ly + 1, 7, 9, putih ? '#fff0cf' : warna);
    kotak(lx - 3, ly + 3, 2, 5, putih ? '#ffffff' : '#ff8a6b'); kotak(lx - 4, ly + 5, 9, 1, putih ? '#e8c48e' : '#a81f22');
    kotak(lx - 2, ly + 10, 5, 1, '#1d1420'); kotak(lx, ly + 11, 1, 2 + (lantai(t * 3 + k) % 2), '#ffc414');
  });
}

// Tulisan Jepang dari font piksel, dibuat tajam tanpa abu-abu di pinggirnya
const jejak = new Map();
export function kana(teks, x, y, warna, tegak = false) {
  const kunci = teks + warna + tegak;
  let k = jejak.get(kunci);
  if (!k) {
    const n = [...teks].length;
    k = document.createElement('canvas'); k.width = tegak ? 16 : n * 16; k.height = tegak ? n * 16 : 16;
    const c = k.getContext('2d', { willReadFrequently: true });
    c.font = '16px "DotGothic16"'; c.textBaseline = 'alphabetic'; c.fillStyle = warna;
    [...teks].forEach((h, i) => {
      c.save(); c.translate(tegak ? 0 : i * 16, tegak ? i * 16 : 0);
      if (tegak && h === 'ー') { c.translate(16, 0); c.rotate(Math.PI / 2); } // garis panjang ikut tegak
      c.fillText(h, 0, 14); c.restore();
    });
    const d = c.getImageData(0, 0, k.width, k.height);
    for (let i = 3; i < d.data.length; i += 4) d.data[i] = d.data[i] > 110 ? 255 : 0;
    c.putImageData(d, 0, 0);
    jejak.set(kunci, k);
  }
  g.drawImage(k, lantai(x), lantai(y));
}
export const potongLayar = (x, y, w, h, isi) => { g.save(); g.beginPath(); g.rect(lantai(x), lantai(y), w, h); g.clip(); isi(); g.restore(); };
export const tempel = (...a) => g.drawImage(...a);
