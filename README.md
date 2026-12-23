Omah Kopi Kendal — Website Profil & Katalog UMKM
Website frontend statis untuk Omah Kopi Kendal, UMKM kopi lokal di Kendal, Jawa Tengah. Proyek ini dikembangkan bertahap pada mata kuliah Pemrograman Web 1, dari HTML dan CSS dasar hingga JavaScript, JSON/Fetch, Bootstrap selektif, dan final QA.
Ringkasan Proyek
- Nama proyek: Omah Kopi Kendal
- Target pengguna: pelajar, mahasiswa, pekerja, dan penikmat kopi di Kendal.
- Kebutuhan yang dibantu:
  - Mengenali profil usaha, lokasi, dan jam buka.
  - Melihat katalog kopi dan paket bundling beserta harga dan status stok.
  - Melihat galeri produk dan mendengarkan lagu Omah Kopi Kendal.
  - Mencoba mengisi form pertanyaan dengan validasi dan preview.
- Repository URL: https://github.com/muliafikriaulia-arch/Omah-Kopi-Kendal-UMKM
- Live URL: https://muliafikriaulia-arch.github.io/Omah-Kopi-Kendal-UMKM/
- Commit hash final: (isi setelah commit final: git rev-parse --short HEAD)
Daftar Halaman
Halaman	File	Isi
Beranda	index.html	Pengenalan usaha, tombol promo, produk unggulan, profil, jam buka, kontak singkat
Tentang Kami	tentang.html	Cerita usaha, nilai UMKM, visi, dan komitmen
Produk	produk.html	Katalog dari JSON, filter kategori, produk pilihan, tabel harga, FAQ
Galeri	galeri.html	Foto produk, proses, tim, dan pemutar audio
Kontak	kontak.html	Form dengan validasi, preview, preferensi lokal, tautan WhatsApp
Fitur dan Bukti Teknis
1. HTML semantik dan aksesibilitas: landmark (header, nav, main, section, footer), skip link, aria-current, teks alt, dan tabel dengan caption serta scope.
2. CSS responsif (css/style.css): design token di :root, Flexbox, Grid, dan media query.
3. Data dan DOM (data/products.json, js/catalog-api.js): 6 produk (4 kopi dan 2 bundling), render kartu dengan createElement dan textContent, filter kategori, dan empty state (coba filter Aksesori).
4. Asynchronous: fetch() dan async/await dengan pemeriksaan response.ok serta status loading, berhasil, dan gagal.
5. Form dan localStorage (js/form.js): Constraint Validation API, pesan error, fokus ke isian yang salah, serta simpan dan hapus preferensi (paket, topik, waktu) dengan try...catch.
6. Bootstrap (produk.html): Bootstrap 5.3.8 dan Bootstrap Icons 1.11.3 untuk grid, kartu, badge, tombol, dan accordion.
Riwayat Pengembangan
Tahap	Commit	Ringkasan
P01–P02	1bf45ba – 093362d	Struktur awal, informasi UMKM, HTML semantik, navigasi
P03–P04	d275856 – ca0ebe9	Media, katalog, form kontak
P05–P08	b71c2e1 – 1f29dae	Design token, Flexbox/Grid, responsif
P09–P10	3932c39, 53a3103	Data JavaScript, fungsi, array methods
P11	d79a690	DOM events dan rendering data
P12	d2dcc38	Validasi form dan localStorage
P13	ff0bf4e	Katalog dari JSON
P14	b570464, 47c61be	Integrasi Bootstrap
P15	(commit final)	Perbaikan aksesibilitas dan tautan hilang, README
Cara Menjalankan
Katalog memakai fetch(), jadi jalankan lewat server lokal, bukan membuka file langsung.
- VS Code: klik kanan index.html, lalu Open with Live Server.
- Python: jalankan python -m http.server 8000, lalu buka http://localhost:8000.
Pengujian (QA)
- HTML: lolos html-validate (preset standard).
- Console: tidak ada error pada kelima halaman (uji otomatis di server lokal).
- Responsif: tidak ada scroll horizontal pada lebar 375 px dan 1280 px.
- Aksesibilitas: tidak ada temuan axe-core setelah perbaikan.
- Interaksi: filter Bundling menampilkan 2 produk; form kosong memunculkan pesan error.
- Belum dicatat: uji keyboard manual, validator CSS, dan skor Lighthouse.
Sumber dan Aset
- Mengacu pada materi praktikum Pemrograman Web 1.
- Library CDN: Bootstrap dan Bootstrap Icons.
- Gambar dan audio berada di assets/.
Keterbatasan
- Frontend statis tanpa backend, database, login, atau pembayaran.
- Harga dan stok ditulis manual di file, tidak diperbarui otomatis; nomor WhatsApp masih nomor contoh.
- Form kontak tidak mengirim pesan ke server, hanya menampilkan preview.
- Bootstrap memerlukan koneksi internet.