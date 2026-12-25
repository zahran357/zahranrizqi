# zahranrizqi

Website personal Zahran Rizqi, tempat kenalan lebih dekat denganku. Bentuknya vending machine retro di jalanan malam Jepang: pencet satu kaleng, keluar satu cerita.

## Mau ganti isi?

- **Cerita dan link sosmed:** `index.html`.
- **Warna, ukuran, dan tata letak:** `gaya.css`. Warna kotak tiap cerita ada di `--a` dalam `index.html`.
- **Nama, warna, dan gambar kaleng:** `kaleng.js`.
- **Jalanan dan mesinnya:** `jalanan.js`.
- **Karakter dan latar tiap cerita:** `gambar.js`.
- **Tulisan ZAHRAN dari kotak-kotak:** `judul.js`.
- **Gerak, pencetan, putaran kaleng, dan suara:** `mesin.js`.

Tidak ada proses build atau pustaka tambahan. Untuk melihatnya di laptop, jalankan `python3 -m http.server` di folder ini, lalu buka `http://localhost:8000`.

Semua gambar dibuat dengan kode. Font: Jersey 10, Jersey 20, dan potongan DotGothic16 dari Google Fonts (lisensi SIL Open Font License). Potongan DotGothic16 hanya berisi huruf Jepang yang dipakai, jadi huruf Jepang baru perlu ditambahkan ke file font-nya.
