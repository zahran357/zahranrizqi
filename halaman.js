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
