# zahranrizqi

Website personal Zahran Rizqi, tempat kenalan lebih dekat denganku. Bentuknya vending machine 3D di jalanan senja Jepang: pencet satu kaleng, keluar satu cerita.

## Mau ganti isi?

- **Semua tulisan dan link sosmed:** `index.html`. Nama kaleng dan tulisan di mesin 3D juga diambil dari sana.
- **Warna kotak tiap cerita:** `--latar` di `index.html`.
- **Warna dan gambar kaleng:** `label.js`.
- **Latar bergerak tiap cerita:** `adegan.js`. Pengaturan geraknya ada di `gaya.css`.
- **Tulisan ZAHRAN dari kotak-kotak:** `judul.js`.
- **Mesin dan kaleng 3D:** `mesin3d.js`.
- **Tombol buka kaleng dan suara:** `halaman.js`.

Tidak ada proses build. Untuk melihatnya di laptop, jalankan `python3 -m http.server` di folder ini, lalu buka `http://localhost:8000`.

`pustaka/three.js` adalah potongan Three.js 0.180.0 (lisensi MIT), hanya bagian yang dipakai. Font: Dela Gothic One dan Zen Kaku Gothic New dari Google Fonts (lisensi SIL Open Font License).
