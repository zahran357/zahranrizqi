// Enam kaleng cerita: ikon kecil di rak dan kaleng besar yang bisa berputar.
import { kotak, bulat, gambarPola, tulis, kana, tempel, pakai } from './gambar.js';

const G = '#1d1420';
export const KALENG = [
  { id: 'belok', nama: 'BELOK', kana: 'まがりみち', dasar: '#ffc414', terang: '#ffe98a', gelap: '#e08600', pita: '#1f8f4e', tinta: G },
  { id: 'sendirian', nama: 'SENDIRIAN', kana: 'ひとり', dasar: '#ff8a3c', terang: '#ffc089', gelap: '#cf5410', pita: '#2b2f86', tinta: G },
  { id: 'bengong', nama: 'BENGONG', kana: 'ぼんやり', dasar: '#ff9ccb', terang: '#ffd3e8', gelap: '#d65f9b', pita: '#5a2aa8', tinta: '#3d1470' },
  { id: 'rexybraw', nama: 'REXYBRAW', kana: 'ホラー', dasar: '#23c9b7', terang: '#8ff0e0', gelap: '#0d8a80', pita: '#0a3b40', tinta: '#052024' },
  { id: 'sekarang', nama: 'SEKARANG', kana: 'いま', dasar: '#fff0d2', terang: '#ffffff', gelap: '#d8b98a', pita: '#e2382f', tinta: G },
  { id: 'jepang', nama: 'JEPANG', kana: 'にほん', dasar: '#ffffff', terang: '#ffffff', gelap: '#c6cfe6', pita: '#e2382f', tinta: '#b3151f' },
];

// Gambar utama tiap kaleng, lebar 40 dan tinggi 34, dari titik tengah x
const SENI = {
  belok(x, y) {
    kotak(x - 34, y + 14, 68, 20, '#1f8f4e'); for (let i = -34; i < 34; i += 6) kotak(x + i, y + 12, 3, 2, '#1f8f4e');
    [[0, 32, 16], [2, 29, 15], [7, 26, 13], [10, 23, 11], [5, 20, 10], [-3, 17, 9], [-8, 14, 7]].forEach(([a, b, l]) => { kotak(x + a - l / 2 - 1, y + b - 1, l + 2, 4, G); kotak(x + a - l / 2, y + b, l, 3, '#fff3d6'); });
    kotak(x + 8, y - 1, 2, 17, G); kotak(x + 2, y, 15, 7, G); kotak(x + 3, y + 1, 12, 5, '#ffffff'); kotak(x + 6, y + 3, 7, 1, '#e2382f'); kotak(x + 11, y + 2, 1, 3, '#e2382f');
    bulat(x - 12, y + 4, 5, '#e2382f');
  },
  sendirian(x, y) {
    kotak(x - 20, y - 1, 40, 23, G); kotak(x - 18, y + 1, 36, 19, '#ffd9a0'); bulat(x + 9, y + 7, 4, '#ffffff');
    for (let i = 0; i < 36; i += 2) { const h = 5 + Math.floor(Math.sin(i * 0.16) * 4); kotak(x - 18 + i, y + 20 - h, 2, h, '#d2601c'); }
    [-15, -5, 5].forEach((i, k) => { kotak(x + i, y + 25, 9, 9, k === 1 ? '#ffc414' : '#2b2f86'); kotak(x + i, y + 25, 9, 2, k === 1 ? '#fff09a' : '#5a60d0'); });
    bulat(x, y + 23, 3, G);
  },
  bengong(x, y) {
    bulat(x - 9, y + 13, 9, '#ffffff'); bulat(x + 9, y + 13, 9, '#ffffff'); bulat(x, y + 9, 11, '#ffffff'); kotak(x - 12, y + 13, 24, 9, '#ffffff');
    kotak(x - 11, y + 6, 22, 13, '#3d1470'); kotak(x - 8, y + 8, 16, 9, '#ffc414'); for (let i = 0; i < 5; i++) { kotak(x - 10 + i * 5, y + 6, 2, 1, '#fff'); kotak(x - 10 + i * 5, y + 18, 2, 1, '#fff'); }
    kotak(x - 1, y + 10, 3, 3, '#3d1470'); kotak(x, y + 13, 1, 2, '#3d1470'); kotak(x - 2, y + 15, 2, 1, '#3d1470'); kotak(x + 1, y + 15, 2, 1, '#3d1470');
    bulat(x - 11, y + 27, 3, '#ffffff'); bulat(x - 15, y + 32, 2, '#ffffff');
  },
  rexybraw(x, y) {
    const M = ['K.....K.....K', 'YK...KYK...KY', 'YYK.KYYYK.KYY', 'YYYKYYYYYKYYY', 'YYYYYYRYYYYYY', 'YYYYYRRRYYYYY', 'YOOOOORRROOOY'.slice(0, 13), 'OOOOOOOOOOOOO'];
    M.forEach((b, j) => [...b].forEach((c, i) => { if (c !== '.') kotak(x - 19 + i * 3, y + 3 + j * 3, 3, 3, { K: '#fff09a', Y: '#ffc414', O: '#e08600', R: '#e2382f' }[c]); }));
    kotak(x - 19, y + 28, 39, 3, '#052024'); for (let i = 0; i < 6; i++) kotak(x - 18 + i * 7, y + 31, 3, 3, '#052024');
  },
  sekarang(x, y) {
    kotak(x - 16, y, 32, 20, G); kotak(x - 14, y + 2, 28, 16, '#17465c'); kotak(x - 20, y + 20, 40, 3, '#8b84a3'); kotak(x - 20, y + 20, 40, 1, '#c9c4d8');
    [[0, 12, '#ffc414'], [3, 17, '#23c9b7'], [3, 9, '#ff9ccb'], [0, 15, '#ffffff']].forEach(([a, l, w], j) => kotak(x - 12 + a, y + 4 + j * 3, l, 2, w));
    kotak(x - 13, y + 29, 26, 2, G); [-17, -13, 10, 14].forEach((i, k) => kotak(x + i, y + (k % 3 ? 26 : 27), 3, k % 3 ? 8 : 6, '#e2382f'));
  },
  jepang(x, y) {
    bulat(x + 5, y + 9, 10, '#e2382f');
    for (let j = 0; j < 20; j += 2) { const l = 5 + j; kotak(x - 4 - l, y + 10 + j, l * 2, 2, '#4a62ac'); kotak(x - 4 + l * 0.3, y + 10 + j, l * 0.7, 2, '#33467f'); if (j < 6 || (j < 9 && j % 4)) kotak(x - 4 - l, y + 10 + j, l * 2, 2, '#e8eefc'); }
    kotak(x - 34, y + 30, 68, 4, '#ff9cbb'); [[-16, 4], [16, 23], [-12, 17], [13, 27]].forEach(([a, b]) => { kotak(x + a, y + b, 3, 1, '#ff6f9c'); kotak(x + a + 1, y + b - 1, 1, 3, '#ff6f9c'); });
  },
};

// ---------- Kaleng kecil di rak: 20 x 33 ----------
const IKON = {
  belok: ['....WWW.....', '.....WWW....', '.......WWW..', '.....WWWW...', '...WWWW.....', '..WWWW......', '..WWWWWW....', '....WWWWWW..', '......WWWWW.'],
  sendirian: ['KKKKKKKKKKKK', 'KSSSSSSSWWSK', 'KSSSSSSSWWSK', 'KSOOOSSSSSSK', 'KOOOOOOSSOOK', 'KKKKKKKKKKKK', '............', '.VV..YY..VV.', '.VV..YY..VV.'],
  bengong: ['....WWWW....', '..WWWWWWWW..', '.WWVVVVVVWW.', 'WWWVYYYYVWWW', 'WWWVYYYYVWWW', '.WWVVVVVVWW.', '..WWWWWWWW..', '.WW.........', 'W...........'],
  rexybraw: ['Y....YY....Y', 'YY..YYYY..YY', 'YYYYYYYYYYYY', 'YYYYYRRYYYYY', 'YYYYYRRYYYYY', 'OOOOOOOOOOOO', '............', 'K.K.K.K.K.K.', '............'],
  sekarang: ['.KKKKKKKKKK.', '.KBBBBBBBBK.', '.KBYYYBBBBK.', '.KBBWWWWBBK.', '.KBBBBBBBBK.', 'KKKKKKKKKKKK', '............', 'RR.KKKKKK.RR', 'RR........RR'],
  jepang: ['......RRRR..', '.....RRRRRR.', '....WWRRRRR.', '...WWWWRRRR.', '..WWBWWBRR..', '..BBBBBBB...', '.BBBBBBBBB..', 'BBBBBBBBBBBB', 'PPPPPPPPPPPP'],
};
const CAT = { W: '#ffffff', K: G, S: '#ffd9a0', O: '#d2601c', V: '#3d1470', Y: '#ffc414', R: '#e2382f', B: '#4a62ac', P: '#ff9cbb' };

export function kalengKecil(k, x, y) {
  x = Math.floor(x); y = Math.floor(y);
  kotak(x + 1, y, 18, 33, G); kotak(x, y + 3, 20, 27, G);
  kotak(x + 3, y + 1, 14, 2, '#e6ebf5'); kotak(x + 2, y + 3, 16, 1, '#8f98ad');
  kotak(x + 1, y + 4, 18, 25, k.dasar); kotak(x + 2, y + 29, 16, 2, '#aab3c7'); kotak(x + 3, y + 31, 14, 1, '#6c7489');
  kotak(x + 1, y + 23, 18, 4, k.pita);
  gambarPola(IKON[k.id], { ...CAT, O: k.id === 'rexybraw' ? '#e08600' : CAT.O }, x + 4, y + 10);
  kotak(x + 5, y + 6, 10, 2, k.tinta);
  kotak(x + 3, y + 4, 1, 25, k.terang); kotak(x + 17, y + 4, 2, 25, k.gelap);
}

// ---------- Kaleng besar ----------
export const R = 22, T = 66;
const KELILING = 138;
const label = new Map();
function buatLabel(k) {
  let c = label.get(k.id);
  if (c) return c;
  c = document.createElement('canvas'); c.width = KELILING; c.height = T;
  pakai(c.getContext('2d'));
  kotak(0, 0, KELILING, T, k.dasar);
  kotak(0, 0, KELILING, 3, k.pita); kotak(0, 4, KELILING, 1, k.pita);
  // Kotak-kotak catur di bawah, khas kemasan lama
  kotak(0, T - 9, KELILING, 9, k.pita);
  for (let i = 0; i < KELILING; i += 6) { kotak(i, T - 9, 3, 3, k.dasar); kotak(i + 3, T - 6, 3, 3, k.dasar); }
  // Muka depan
  const d = 35;
  tulis(k.nama, d - k.nama.length * 2 + 1, 9, k.tinta);
  SENI[k.id](d, 19);
  // Muka belakang: tulisan Jepang tegak, sampai tiga huruf per baris
  const huruf = [...k.kana], x = 104, kolom = Math.ceil(huruf.length / 3);
  kotak(x - kolom * 8 - 3, 6, kolom * 16 + 6, 50, k.pita);
  for (let i = 0; i < kolom; i++) kana(huruf.slice(i * 3, i * 3 + 3).join(''), x + kolom * 8 - 16 * (i + 1), 7, '#ffffff', true);
  label.set(k.id, c);
  return c;
}

// x tengah, y dasar kaleng. putar dalam radian.
export function kalengBesar(g, k, x, y, putar, terbuka) {
  const c = buatLabel(k);
  pakai(g);
  x = Math.floor(x); y = Math.floor(y);
  const atas = y - T - 5;
  // Bibir bawah
  kotak(x - 19, y - 5, 38, 4, G); kotak(x - 18, y - 5, 36, 2, '#aab3c7'); kotak(x - 17, y - 3, 34, 2, '#6c7489'); kotak(x - 14, y - 1, 28, 2, G);
  kotak(x - R - 1, atas + 1, R * 2 + 2, T - 3, G);
  for (let i = -R; i < R; i++) {
    const a = Math.asin((i + 0.5) / R), u = ((((putar + a) / (Math.PI * 2)) * KELILING + 35) % KELILING + KELILING) % KELILING;
    const lengkung = Math.floor(Math.cos(a) * 3);
    tempel(c, Math.floor(u), 0, 1, T, x + i, atas + lengkung - 1, 1, T);
  }
  // Cahaya dan bayangan bertingkat
  g.globalAlpha = 0.55; kotak(x - 16, atas + 1, 3, T - 2, '#ffffff'); g.globalAlpha = 0.28; kotak(x - 12, atas + 1, 1, T - 2, '#ffffff');
  g.globalAlpha = 0.16; kotak(x + 9, atas, 13, T, G); g.globalAlpha = 0.24; kotak(x + 16, atas, 6, T, G); kotak(x - R, atas, 2, T, G); g.globalAlpha = 1;
  // Bahu dan tutup
  kotak(x - 21, atas - 1, 42, 2, G); kotak(x - 20, atas - 2, 40, 2, '#8f98ad'); kotak(x - 19, atas - 4, 38, 2, '#c3cbdc'); kotak(x - 18, atas - 6, 36, 2, '#eef2fa');
  kotak(x - 17, atas - 9, 34, 4, G); kotak(x - 16, atas - 9, 32, 3, '#ffffff'); kotak(x - 14, atas - 8, 28, 3, '#aab3c7');
  if (terbuka) { kotak(x - 8, atas - 8, 12, 2, G); kotak(x + 3, atas - 13, 6, 5, G); kotak(x + 4, atas - 12, 4, 3, '#eef2fa'); }
  else { kotak(x - 4, atas - 8, 10, 2, '#6c7489'); kotak(x - 3, atas - 8, 6, 1, '#eef2fa'); }
}
