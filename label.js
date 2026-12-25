// Gambar label tiap kaleng, digambar dengan canvas. Ubah warna atau gambar di sini, namanya ada di index.html.
const TINTA = '#1a0d0c';

export const KALENG = {
  belok: { dasar: '#ffce2e', tulisan: '#0c5c39', gambar: belok },
  sendirian: { dasar: '#ff9d3c', tulisan: '#14225f', gambar: sendirian },
  bengong: { dasar: '#ff9fc6', tulisan: '#4a1d92', gambar: bengong },
  rexybraw: { dasar: '#2ad0c0', tulisan: TINTA, gambar: rexybraw },
  sekarang: { dasar: '#fff3df', tulisan: '#b23c08', gambar: sekarang },
  jepang: { dasar: '#ffffff', tulisan: '#a81f4c', gambar: jepang },
  kontak: { dasar: '#ffce2e', tulisan: '#c9251c', gambar: senyum },
};

// Semua tulisan diambil dari index.html, jadi cukup diganti di satu tempat.
export const namaKaleng = (id) => document.querySelector(`.sapa nav a[href="#${id}"]`)?.textContent ?? document.getElementById(id).dataset.kaleng;
export const teksMesin = () => document.getElementById('tempat-mesin').dataset;

// Memasang huruf terbesar yang masih muat di lebar yang tersedia
export function pasHuruf(g, teks, besar, lebar) {
  do { g.font = `${besar}px "Dela Gothic One", sans-serif`; besar -= 4; } while (besar > 20 && g.measureText(teks).width > lebar);
}

// Ukuran label penuh 2048 x 960. Gambar yang sama ada di depan dan belakang kaleng.
export function buatLabel(id, skala = 1) {
  const k = KALENG[id], nama = namaKaleng(id), tulisan = teksMesin();
  const c = document.createElement('canvas');
  c.width = 2048 * skala; c.height = 960 * skala;
  const g = c.getContext('2d');
  g.scale(skala, skala);
  g.fillStyle = k.dasar; g.fillRect(0, 0, 2048, 960);
  for (const x of [0, 1024]) {
    g.save(); g.translate(x, 0);
    g.beginPath(); g.rect(0, 0, 1024, 960); g.clip();
    k.gambar(g, k);
    pasHuruf(g, nama, 186, 600);
    g.fillStyle = k.tulisan; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    g.fillText(nama, 512, 236);
    g.font = '700 34px "Zen Kaku Gothic New", sans-serif';
    g.fillText(tulisan.kalengAtas, 512, 76, 640);
    g.fillText(tulisan.kalengBawah, 512, 914, 640);
    g.restore();
  }
  return c;
}

function garis(g, warna, tebal, jalur) {
  g.strokeStyle = warna; g.lineWidth = tebal; g.lineCap = g.lineJoin = 'round';
  g.stroke(new Path2D(jalur));
}
function bentuk(g, warna, jalur) { g.fillStyle = warna; g.fill(new Path2D(jalur)); }
function bulat(g, warna, x, y, r) { g.fillStyle = warna; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }

function belok(g) {
  bentuk(g, '#0c6b42', 'M0 640Q260 560 512 640T1024 640V840H0Z');
  bentuk(g, '#0a5434', 'M0 730Q260 670 512 740T1024 730V840H0Z');
  const jalan = 'M400 850C400 740 660 760 660 660S360 590 360 480S600 420 600 330';
  garis(g, TINTA, 120, jalan); garis(g, '#fff', 96, jalan);
  g.setLineDash([34, 40]); garis(g, '#c9251c', 12, jalan); g.setLineDash([]);
  bentuk(g, '#c9251c', 'M520 350L600 262L680 350Z');
  bentuk(g, '#ffce2e', 'M0 840H1024V960H0Z');
}
function sendirian(g) {
  bentuk(g, '#14225f', 'M0 300H1024V850H0Z');
  bentuk(g, '#ffe3b0', 'M170 340L854 340L820 640L204 640Z');
  bulat(g, '#c9251c', 640, 440, 58);
  bentuk(g, '#e0702a', 'M182 520C330 440 420 540 560 510S740 450 840 500L820 640L204 640Z');
  bentuk(g, '#a83c1a', 'M196 590C340 530 480 610 620 570S760 560 830 580L820 640L204 640Z');
  g.fillStyle = '#2c47b8';
  for (let x = -60; x < 1100; x += 164) { g.beginPath(); g.roundRect(x, 740, 136, 140, 28); g.fill(); }
  bentuk(g, '#ffce2e', 'M452 760Q452 690 512 690Q572 690 572 760Z'); bulat(g, TINTA, 512, 662, 42);
  g.fillStyle = '#4c68dc'; g.beginPath(); g.roundRect(432, 740, 160, 140, 28); g.fill();
  bentuk(g, '#ff9d3c', 'M0 850H1024V960H0Z');
}
function bengong(g) {
  bentuk(g, '#fff', 'M270 690C170 680 160 550 260 530C240 420 360 370 440 430C490 330 660 340 690 440C800 420 860 540 780 600C800 690 700 720 640 690C560 750 340 750 270 690Z');
  bulat(g, '#fff', 400, 772, 30); bulat(g, '#fff', 350, 830, 18);
  g.save(); g.translate(512, 570); g.rotate(-0.06);
  g.fillStyle = '#4a1d92'; g.beginPath(); g.roundRect(-190, -82, 380, 164, 14); g.fill();
  g.fillStyle = '#fff';
  for (let i = 0; i < 8; i++) { g.fillRect(-172 + i * 46, -72, 22, 14); g.fillRect(-172 + i * 46, 58, 22, 14); }
  ['#ffce2e', '#2ad0c0', '#ff7aa8'].forEach((w, i) => { g.fillStyle = w; g.fillRect(-174 + i * 120, -46, 108, 92); });
  bulat(g, '#4a1d92', -146, 26, 13); bulat(g, '#4a1d92', 0, 0, 20); bulat(g, '#4a1d92', 146, -16, 30);
  g.restore();
}
function rexybraw(g) {
  bentuk(g, '#0a615c', 'M0 700H1024V850H0Z');
  g.fillStyle = '#0d7d75';
  for (let x = 0; x < 1024; x += 128) g.fillRect(x, 700 + (x / 128 % 2) * 75, 128, 75);
  bentuk(g, '#a87400', 'M300 700L262 402L402 520L512 330L622 520L762 402L724 700Z');
  bentuk(g, '#ffce2e', 'M300 676L262 378L402 496L512 306L622 496L762 378L724 676Z');
  garis(g, TINTA, 16, 'M300 676L262 378L402 496L512 306L622 496L762 378L724 676Z');
  bentuk(g, '#c9251c', 'M512 540L556 592L512 644L468 592Z'); garis(g, TINTA, 10, 'M512 540L556 592L512 644L468 592Z');
  for (const x of [390, 634]) bulat(g, '#fff', x, 606, 20);
}
function sekarang(g) {
  bentuk(g, '#b23c08', 'M0 300H1024V330H0ZM0 820H1024V850H0Z');
  g.save(); g.translate(512, 575); g.rotate(-0.2);
  g.fillStyle = '#6d7480'; g.fillRect(-330, -13, 660, 26);
  for (const s of [-1, 1]) {
    g.fillStyle = TINTA; g.beginPath(); g.roundRect(s * 215 - 34, -160, 68, 320, 22); g.fill();
    g.fillStyle = '#ff7a2e'; g.beginPath(); g.roundRect(s * 280 - 25, -118, 50, 236, 18); g.fill();
  }
  g.restore();
}
function jepang(g) {
  bulat(g, '#d9232e', 650, 440, 120);
  bentuk(g, '#33438f', 'M60 850C250 760 370 560 432 440Q448 420 468 432Q490 418 512 432Q534 418 552 440C640 600 790 780 1000 850Z');
  bentuk(g, '#fff', 'M432 440Q448 420 468 432Q490 418 512 432Q534 418 552 440L606 536L566 522L534 578L492 516L452 584L420 522L376 542Z');
  bentuk(g, '#ffd3e0', 'M0 760Q180 700 360 770T720 770T1024 756V850H0Z');
  for (const [x, y, r] of [[170, 380, 34], [250, 520, 24], [850, 620, 30], [330, 340, 20], [880, 380, 24]]) {
    for (let i = 0; i < 5; i++) bulat(g, '#f58fae', x + Math.cos(i * 1.257) * r * .8, y + Math.sin(i * 1.257) * r * .8, r * .62);
    bulat(g, '#a81f4c', x, y, r * .3);
  }
}
function senyum(g) {
  bulat(g, '#fff', 512, 560, 240);
  garis(g, TINTA, 34, 'M410 510Q440 466 470 510M554 510Q584 466 614 510');
  bentuk(g, TINTA, 'M392 584Q512 620 632 584Q610 720 512 720Q414 720 392 584Z');
  bentuk(g, '#c9251c', 'M446 690Q512 640 578 690Q548 720 512 720Q476 720 446 690Z');
}
