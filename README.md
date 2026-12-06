# rebahanbyte.github.io

Situs GitHub Pages resmi milik Rebahan Byte dengan arsitektur statis murni tanpa build step. Saat ini halaman utama menampilkan showcase lengkap untuk Rebahan Byte Apps, dan disusun modular agar mudah berkembang menjadi portal banyak project.

## Struktur Folder

- `index.html` — Halaman utama (saat ini menampilkan Rebahan Byte Apps).
- `shared/tokens.css` — Token warna, tipografi, dan radius bersama (Konsep A: Ruang Kerja Hangat, mode terang dan gelap).
- `shared/base.css` — Komponen tata letak bersama (header, tombol, kartu, split fitur, akordeon FAQ, footer).
- `shared/site-utils.js` — Utilitas bersama (ganti tema, dwibahasa ID/EN, animasi reveal, hitung angka, toast).
- `rebahan-byte-apps/config.js` — Satu file konfigurasi untuk tautan GitHub, donasi, screenshot, video, dan fallback rilis.
- `rebahan-byte-apps/i18n-en.js` — Kamus terjemahan bahasa Inggris.
- `rebahan-byte-apps/page.css` & `page.js` — Gaya dan interaksi khusus halaman Rebahan Byte Apps.
- `rebahan-byte-apps/assets/` — Ikon, placeholder screenshot, poster video, dan placeholder QRIS.

## Cara Mengganti Placeholder dengan Aset Asli

1. **Screenshot aplikasi**
   - Simpan screenshot asli (rekomendasi `1600x1000` px) di `rebahan-byte-apps/assets/screens/` (misalnya `beranda.png`, `monitor.png`, `bersih.png`, `cache-browser.png`, `recycle-bin.png`, `uninstaller.png`).
   - Perbarui daftar `screens` di `rebahan-byte-apps/config.js` serta atribut `src` gambar fitur di `index.html`.
2. **Video demo**
   - Simpan `demo.mp4` dan `poster.jpg` (rasio 16:9) di `rebahan-byte-apps/assets/video/`.
   - Isi `video.videoSrc` dan `video.posterSrc` di `rebahan-byte-apps/config.js`.
3. **Donasi dan QRIS**
   - Simpan gambar QRIS asli di `rebahan-byte-apps/assets/donate/qris.png`.
   - Ubah objek `donate` di `rebahan-byte-apps/config.js` (`primaryUrl`, `secondaryUrl`, `displayHandle`, `qrisImage`, dan set `isPlaceholder: false`).

## Menambah Project Baru di Masa Depan

1. Buat folder baru untuk project kedua, misalnya `web-audit-studio/`, lalu muat ulang `../shared/tokens.css`, `../shared/base.css`, dan `../shared/site-utils.js`.
2. Pindahkan halaman Rebahan Byte Apps ke `rebahan-byte-apps/index.html` (sesuaikan path relatif ke `../shared/` dan `assets/`).
3. Ubah `index.html` di root menjadi portal daftar semua project Rebahan Byte.

## Menjalankan Pratinjau Lokal

```bash
python3 -m http.server 4174
```

Lalu buka `http://localhost:4174/` di browser.
