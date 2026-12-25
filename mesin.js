// Mesin cerita: pencet kaleng, ceritanya keluar di laci.
const kaleng = [...document.querySelectorAll('.rak button')];
const ambil = (id) => document.getElementById(id);
const jatuh = ambil('jatuh');
const sudah = new Set();

function keluarkan(tombol) {
  kaleng.forEach((k) => k.setAttribute('aria-pressed', k === tombol));
  sudah.add(tombol);
  tombol.classList.add('sudah');

  ambil('judul').textContent = tombol.dataset.judul;
  ambil('teks').textContent = tombol.dataset.teks;
  ambil('ke').setAttribute('href', tombol.dataset.ke);
  ambil('hitung').textContent = sudah.size === kaleng.length
    ? 'Wah, kamu borong semuanya!'
    : `${sudah.size} dari ${kaleng.length} kaleng`;

  // Kaleng di laci ikut ganti warna dan gambar, lalu jatuh.
  jatuh.style.cssText = tombol.style.cssText;
  jatuh.innerHTML = tombol.querySelector('svg').innerHTML;
  jatuh.classList.remove('main');
  jatuh.getBoundingClientRect();
  jatuh.classList.add('main');
}

kaleng.forEach((k) => k.addEventListener('click', () => {
  keluarkan(k);
  // Di HP laci bisa ada di bawah layar, jadi geser secukupnya.
  document.querySelector('.laci').scrollIntoView({ block: 'nearest' });
}));

// Tombol koin: pilih acak, utamakan kaleng yang belum pernah keluar.
ambil('acak').hidden = false;
ambil('acak').addEventListener('click', () => {
  const sisa = kaleng.filter((k) => !sudah.has(k));
  const pilihan = sisa.length ? sisa : kaleng.filter((k) => k.getAttribute('aria-pressed') !== 'true');
  keluarkan(pilihan[Math.floor(Math.random() * pilihan.length)]);
  document.querySelector('.laci').scrollIntoView({ block: 'nearest' });
});

keluarkan(kaleng[0]);
