// Bagian yang tetap jalan walau 3D tidak didukung: membuka kaleng.
document.querySelectorAll('.buka').forEach((tombol) => tombol.addEventListener('click', () => {
  const isi = tombol.nextElementSibling;
  isi.hidden = false;
  tombol.setAttribute('aria-expanded', 'true');
  tombol.textContent = 'Udah kebuka!';
  tombol.dispatchEvent(new CustomEvent('kaleng-dibuka', { bubbles: true }));
}));

// Mesin 3D dimuat belakangan supaya tulisan muncul duluan.
import('./mesin3d.js')
  .then((m) => m.nyalakan())
  .catch((e) => {
    console.warn('Mesin 3D tidak bisa dinyalakan, pakai tampilan biasa.', e);
    document.documentElement.classList.add('datar');
  });

// ---------- Suara, mati sampai dinyalakan ----------
let audio = null;
const tombolSuara = document.getElementById('suara');
tombolSuara.addEventListener('click', () => {
  if (audio) { audio.close(); audio = null; } else { audio = new AudioContext(); bunyi([[660, 0, .1], [880, .1, .16]]); }
  tombolSuara.setAttribute('aria-pressed', String(!!audio));
  tombolSuara.textContent = audio ? 'Suara nyala' : 'Suara mati';
});
// nada: [frekuensi, mulai detik ke, lama]
function bunyi(nada, bentuk = 'triangle', keras = .14) {
  if (!audio) return;
  for (const [f, mulai, lama] of nada) {
    const o = audio.createOscillator(), v = audio.createGain(), t = audio.currentTime + mulai;
    o.type = bentuk; o.frequency.value = f; v.gain.setValueAtTime(keras, t); v.gain.exponentialRampToValueAtTime(.001, t + lama);
    o.connect(v).connect(audio.destination); o.start(t); o.stop(t + lama + .02);
  }
}
const SUARA = {
  koin: () => bunyi([[988, 0, .1], [1319, .08, .3]]),
  jatuh: () => bunyi([[120, 0, .18], [84, .07, .22]], 'triangle', .3),
  muncul: () => bunyi([[392, 0, .12], [523, .08, .12], [784, .16, .24]]),
  buka: () => bunyi([[1500, 0, .05], [700, .04, .08], [784, .22, .14], [988, .32, .14], [1319, .42, .3]]),
};
document.addEventListener('bunyi', (e) => SUARA[e.detail]?.());
