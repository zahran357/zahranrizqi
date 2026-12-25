// Penggerak halaman: pencet kaleng, kalengnya jatuh, lalu ceritanya terbuka.
import { LEVEL, pakai, kotak, karakter, lampion, acak } from './gambar.js';
import { KALENG, kalengBesar, R, T } from './kaleng.js';
import { MESIN, slot, jalanan, mesin, aturPantul } from './jalanan.js';
import { pasangJudul } from './judul.js';

const akar = document.documentElement;
const diam = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (id) => document.getElementById(id);
const awal = $('mulai'), jalan = $('jalan'), panggung = $('panggung'), rak = $('rak');
const gJalan = jalan.getContext('2d', { alpha: false }), gPanggung = panggung.getContext('2d', { alpha: false });
const bab = [...document.querySelectorAll('.bab')];
const tautan = [...document.querySelectorAll('.peta a')];
const cadangan = document.createElement('canvas'), gCadangan = cadangan.getContext('2d', { alpha: false });
const terbuka = new Set();
aturPantul(gJalan);

// ---------- Suara 8-bit, mati sampai dinyalakan ----------
let audio = null;
$('suara').addEventListener('click', () => {
  if (audio) { audio.close(); audio = null; } else { audio = new AudioContext(); bunyi([660, 880]); }
  $('suara').setAttribute('aria-pressed', String(!!audio));
  $('suara').textContent = audio ? 'Suara nyala' : 'Suara mati';
});
function bunyi(nada, lama = 0.08, tunda = 0, bentuk = 'square') {
  if (!audio) return;
  nada.forEach((f, i) => {
    const o = audio.createOscillator(), v = audio.createGain(), t = audio.currentTime + tunda + i * lama;
    o.type = bentuk; o.frequency.value = f; v.gain.setValueAtTime(0.05, t); v.gain.exponentialRampToValueAtTime(0.001, t + lama * 1.6);
    o.connect(v).connect(audio.destination); o.start(t); o.stop(t + lama * 1.7);
  });
}

// ---------- Ukuran ----------
let lebar = false, A = {}, P = {}, batas = [];
const skala = (x, dpr) => Math.max(1, Math.round(x * dpr)) / dpr;
function ukur() {
  const dpr = devicePixelRatio || 1;
  lebar = innerWidth >= 900;
  // Halaman pertama
  const w = awal.clientWidth, sapa = awal.querySelector('.sapa').offsetHeight + 12, tinggi = MESIN.h + 16;
  let S = lebar ? Math.floor(((awal.clientHeight - 58) / (MESIN.h + 20)) * dpr) / dpr : Math.floor(Math.min(w / 128, Math.max(3, (innerHeight - sapa) / tinggi)) * dpr) / dpr;
  awal.style.minHeight = lebar ? '' : Math.max(innerHeight, Math.ceil(sapa + tinggi * S)) + 'px';
  const h = awal.clientHeight;
  A = { S, W: Math.ceil(w / S), H: Math.ceil(h / S) };
  A.gy = A.H - (lebar ? 20 : 16);
  A.mx = Math.round(lebar ? A.W * 0.76 - MESIN.w / 2 : (A.W - MESIN.w - 6) / 2);
  A.my = A.gy - MESIN.h;
  A.kx = lebar ? A.mx - 13 : A.mx + 8;
  atur(jalan, A);
  rak.style.cssText = `left:${A.mx * S}px;top:${A.my * S}px;width:${MESIN.w * S}px;height:${MESIN.h * S}px`;
  [...rak.children].forEach((b, i) => { const s = slot(i); b.style.cssText = `left:${(s.x - 5) * S}px;top:${(s.y - 1) * S}px;width:${30 * S}px;height:${47 * S}px`; });
  // Panggung cerita
  const pw = panggung.clientWidth, ph = panggung.clientHeight;
  S = skala(Math.max(ph / (lebar ? 150 : 124), 1.4), dpr);
  P = { S, W: Math.ceil(pw / S), H: Math.ceil(ph / S) };
  P.gy = P.H - (lebar ? 26 : 14); P.px = Math.round(P.W * (lebar ? 0.74 : 0.54));
  atur(panggung, P); cadangan.width = P.W; cadangan.height = P.H;
  const garis = lebar ? innerHeight * 0.72 : ph + (innerHeight - ph) * 0.6;
  batas = bab.map((b) => b.querySelector('.kotak').getBoundingClientRect().top + scrollY - garis);
  batas.push(Math.max(akar.scrollHeight - innerHeight, batas.at(-1) + 1));
}
function atur(k, u) { if (k.width !== u.W || k.height !== u.H) { k.width = u.W; k.height = u.H; } }

// ---------- Mesin ----------
let pilih = null, sorot = -1, girang = 0;
function pencet(i) {
  if (pilih) return;
  if (diam) { bab[i].scrollIntoView(); return; }
  pilih = { i, u: 0 };
  bunyi([988, 1319], 0.07); bunyi([110, 70], 0.09, 0.85, 'triangle'); bunyi([90], 0.08, 1.1, 'triangle');
}
KALENG.forEach((k, i) => {
  const b = document.createElement('button');
  b.type = 'button'; b.setAttribute('aria-label', 'Kaleng ' + tautan[i].textContent.trim());
  b.addEventListener('click', () => pencet(i));
  b.addEventListener('pointerenter', () => { sorot = i; }); b.addEventListener('focus', () => { sorot = i; });
  for (const n of ['pointerleave', 'blur']) b.addEventListener(n, () => { sorot = -1; });
  rak.append(b);
});
$('acak').addEventListener('click', () => {
  const sisa = KALENG.map((_, i) => i).filter((i) => !terbuka.has(i + 1)), isi = sisa.length ? sisa : [0, 1, 2, 3, 4, 5];
  if (!lebar) rak.scrollIntoView({ block: 'center', behavior: diam ? 'instant' : 'smooth' });
  pencet(isi[Math.floor(Math.random() * isi.length)]);
});

function lukisJalan(t, dt) {
  if (pilih) {
    const lalu = pilih.u; pilih.u += dt / 1.7;
    if (lalu < 0.5 && pilih.u >= 0.5) girang = 1;
    if (pilih.u >= 1) { bab[pilih.i].scrollIntoView({ behavior: 'smooth' }); pilih = null; }
  }
  pakai(gJalan);
  jalanan({ ...A, t, lebar });
  const goyang = pilih && pilih.u > 0.48 && pilih.u < 0.6 ? (Math.floor(t * 30) % 2 ? 1 : -1) : 0;
  mesin(A.mx, A.my, t, { pilih, sorot, terbuka, goyang });
  girang = Math.max(0, girang - dt * 1.6);
  const naik = Math.round(Math.abs(Math.sin(girang * Math.PI * 2)) * 9);
  kotak(A.kx - 6, A.gy + 3, 12, 2, '#15102a');
  karakter(A.kx, A.gy + 4 - naik, { udara: naik > 2, balik: false, kedip: !diam && Math.floor(t * 5) % 17 === 0 });
  // Sakura lewat di depan
  for (let k = 0; k < (lebar ? 26 : 14); k++) { const v = 8 + acak(k) * 9; kotak((((acak(k + 8) * A.W - t * 7 + Math.sin(t + k) * 7) % A.W) + A.W) % A.W, (acak(k + 3) * A.H + t * v) % A.gy, 2, k % 3 ? 1 : 2, k % 2 ? '#ffd3e0' : '#ff8fb4'); }
}

// ---------- Panggung cerita ----------
let posisi = 0, putar = 0, lajuPutar = 0, seret = null, soda = [], lonjak = 0, nyala = -1;
const tujuan = () => {
  const y = scrollY;
  for (let i = bab.length - 1; i > 0; i--) if (y >= batas[i]) return i + Math.min((y - batas[i]) / (batas[i + 1] - batas[i]), 0.999);
  return Math.max(0, Math.min((y - batas[0]) / (batas[1] - batas[0]), 0.999));
};
const lukisLevel = (g, i, sisa, t) => {
  pakai(g);
  LEVEL[i + 1]({ ...P, cam: Math.round((sisa - 0.5) * 70), t, penuh: terbuka.size === 6 });
  if (lebar) lampion(P.W, 14, t);
};

function lukisPanggung(t, dt) {
  const target = tujuan();
  posisi = diam || !dt || Math.abs(target - posisi) > 1.5 ? target : posisi + (target - posisi) * (1 - Math.exp(-dt * 9));
  const i = Math.floor(posisi), sisa = posisi - i, g = gPanggung;
  lukisLevel(g, i, sisa, t);
  // Pergantian cerita: layar pecah jadi kotak-kotak
  const p = i > 0 && !diam ? Math.min(1, sisa / 0.16) : 1;
  if (p < 1) {
    lukisLevel(gCadangan, i - 1, 0.999, t);
    for (let y = 0; y < P.H; y += 12) for (let x = 0; x < P.W; x += 12) if ((1 - x / P.W) * 0.6 + acak(x * 3 + y * 17) * 0.4 > p) g.drawImage(cadangan, x, y, 12, 12, x, y, 12, 12);
  }
  pakai(g);
  const n = p < 0.5 ? i - 1 : i; // kaleng ditukar di tengah putaran
  if (!seret) { lajuPutar *= Math.exp(-dt * 2.2); putar += lajuPutar * dt; if (Math.abs(lajuPutar) < 0.5) { const pulang = Math.round(putar / (Math.PI * 2)) * Math.PI * 2 + (diam ? 0 : Math.sin(t * 0.9) * 0.38); putar += (pulang - putar) * (1 - Math.exp(-dt * 2.5)); } }
  lonjak = Math.max(0, lonjak - dt * 2.4);
  const x = P.px, ayun = diam ? 0 : Math.round(Math.sin(t * 2) * 2), y = P.gy - 6 + ayun - Math.round(Math.sin(lonjak * Math.PI) * 10);
  const orang = x - R - 16, ada = n < KALENG.length;
  if (ada) {
    g.globalAlpha = 0.35; kotak(x - 18 + ayun, P.gy + 2, 36 - ayun * 2, 3, '#140a1c'); g.globalAlpha = 1;
    kalengBesar(g, KALENG[n], x, y, putar + (1 - p) * Math.PI * 2, terbuka.has(n + 1));
    if (terbuka.has(n + 1) && !diam && Math.random() < dt * 14) soda.push({ x: x - 4 + Math.random() * 8, y: y - T - 12, vx: (Math.random() - 0.5) * 10, vy: -14 - Math.random() * 14, u: 0.2 });
  }
  const riang = lonjak > 0 || !ada, naik = diam ? 0 : Math.round(Math.abs(Math.sin(lonjak > 0 ? lonjak * 9 : t * 4)) * (riang ? 8 : 0));
  kotak((ada ? orang : x) - 5, P.gy + 2, 11, 2, 'rgba(20,10,28,.4)');
  karakter(ada ? orang : x, P.gy + 3 - naik, { udara: naik > 2, kedip: !diam && Math.floor(t * 5) % 17 === 0, rexy: n === 3 });
  soda = soda.filter((s) => (s.u += dt) < 1.1);
  for (const s of soda) { s.vy += (s.deras ? 190 : 4) * dt; s.x += s.vx * dt; s.y += s.vy * dt; const b = s.deras ? 3 : 2; kotak(s.x, s.y, b, b, s.u % 0.3 > 0.15 ? '#ffffff' : KALENG[Math.min(n, 5)].terang); }
  if (i !== nyala) { nyala = i; tautan.forEach((a, k) => (k === i && scrollY > innerHeight * 0.4 ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'))); }
}

function buka(i) {
  const b = bab[i], tombol = b.querySelector('.buka');
  if (!tombol) return;
  lonjak = 1; lajuPutar += 7;
  if (terbuka.has(i + 1)) { bunyi([330, 440], 0.05); return; }
  terbuka.add(i + 1); b.classList.add('terbuka');
  tombol.setAttribute('aria-expanded', 'true'); tombol.textContent = 'Udah kebuka!';
  $('hitung').textContent = terbuka.size; tautan[i].classList.add('dapat');
  if (terbuka.size === 6) akar.classList.add('lengkap');
  bunyi([1200, 500, 1600, 1900, 1500], 0.04); bunyi([784, 988, 1319], 0.08, 0.25);
  if (!diam) for (let k = 0; k < 34; k++) soda.push({ x: P.px + (Math.random() - 0.5) * 8, y: P.gy - T - 18, vx: (Math.random() - 0.5) * 90, vy: -60 - Math.random() * 90, u: 0, deras: true });
  b.querySelector('.isi').scrollIntoView({ block: 'nearest', behavior: diam ? 'instant' : 'smooth' });
  requestAnimationFrame(() => { ukur(); if (diam) lukis(0, 0); });
}
bab.forEach((b, i) => b.querySelector('.buka')?.addEventListener('click', () => buka(i)));

// Geser untuk memutar, ketuk untuk membuka
const diKaleng = (e) => { const r = panggung.getBoundingClientRect(), x = (e.clientX - r.left) / P.S, y = (e.clientY - r.top) / P.S; return posisi < KALENG.length && Math.abs(x - P.px) < R + 6 && y > P.gy - T - 24; };
panggung.addEventListener('pointerdown', (e) => { if (diKaleng(e)) { seret = { x: e.clientX, jauh: 0, id: e.pointerId }; panggung.setPointerCapture(e.pointerId); } });
panggung.addEventListener('pointermove', (e) => {
  if (!seret) { panggung.style.cursor = diKaleng(e) ? 'grab' : ''; return; }
  const dx = e.clientX - seret.x; seret.x = e.clientX; seret.jauh += Math.abs(dx);
  const a = dx / P.S / R; putar -= a; lajuPutar = Math.max(-14, Math.min(14, -a * 45)); panggung.style.cursor = 'grabbing';
  if (diam) lukis(0, 0);
});
panggung.addEventListener('pointerup', () => { if (seret && seret.jauh < 6) buka(Math.floor(posisi)); seret = null; });
panggung.addEventListener('pointercancel', () => { seret = null; });

// ---------- Mulai ----------
akar.classList.add('hidup');
const gambarJudul = pasangJudul($('judul'), 'ZAHRAN', diam);
function lukis(t, dt) {
  const y = scrollY, h = awal.offsetHeight;
  if (y < h) { lukisJalan(t, dt); if (dt) gambarJudul(t, dt); }
  if (y > h - innerHeight - 40) lukisPanggung(t, dt);
}
const segar = () => { ukur(); if (diam) lukis(0, 0); };
await Promise.race([Promise.all([document.fonts.load('16px "DotGothic16"', 'ザ'), document.fonts.ready]), new Promise((r) => setTimeout(r, 2500))]);
segar();
new ResizeObserver(segar).observe(document.body);
addEventListener('resize', segar);
if (diam) addEventListener('scroll', () => lukis(0, 0), { passive: true });
else {
  let lama = 0;
  const putaran = (ms) => { requestAnimationFrame(putaran); const dt = Math.min((ms - lama) / 1000, 0.05); if (dt < 0.015) return; lama = ms; lukis(ms / 1000, dt); };
  requestAnimationFrame(putaran);
}
