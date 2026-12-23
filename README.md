# Omah Kopi Kendal — Website Profil & Katalog UMKM

Website frontend statis untuk **Omah Kopi Kendal**, sebuah UMKM kopi lokal di Kendal, Jawa Tengah. Proyek ini dikembangkan secara bertahap sebagai bagian dari mata kuliah **Pemrograman Web 1**, mulai dari HTML dan CSS dasar hingga implementasi JavaScript, JSON/Fetch API, Bootstrap, serta pengujian dan penyempurnaan website.

---

## Ringkasan Proyek

- **Nama Proyek:** Omah Kopi Kendal
- **Topik Proyek:** Website Profil dan Katalog UMKM Kopi Lokal.
- **Target Pengguna:** Pelajar, mahasiswa, pekerja, dan penikmat kopi di Kendal.
- **Kebutuhan yang Dibantu:**
  - Mengenali profil usaha, lokasi, dan jam operasional Omah Kopi Kendal.
  - Melihat katalog kopi dan paket bundling beserta harga dan status stok.
  - Melihat galeri produk dan mendengarkan lagu Omah Kopi Kendal.
  - Mencoba mengisi formulir pertanyaan dengan validasi dan preview.
- **Repository URL:** https://github.com/muliafikriaulia-arch/Omah-Kopi-Kendal-UMKM
- **Live URL (GitHub Pages):** https://muliafikriaulia-arch.github.io/Omah-Kopi-Kendal-UMKM/
- **Commit Hash Final:** `f522636`

---

## Daftar Halaman & Fungsinya

| Halaman | File | Peran & Konten Utama |
|---|---|---|
| Beranda | `index.html` | Pengenalan usaha, tombol promo, produk unggulan, profil, jam buka, dan kontak singkat. |
| Tentang Kami | `tentang.html` | Cerita usaha, nilai UMKM, visi, dan komitmen usaha. |
| Produk | `produk.html` | Katalog produk dari JSON, filter kategori, produk pilihan, tabel harga, dan FAQ. |
| Galeri | `galeri.html` | Dokumentasi foto produk, proses, tim, dan pemutar audio. |
| Kontak | `kontak.html` | Formulir pertanyaan dengan validasi, preview, preferensi lokal, dan tautan WhatsApp. |

---

## Fitur Utama & Bukti Teknis

1. **HTML Semantik dan Aksesibilitas**
   - Menggunakan elemen semantik seperti `header`, `nav`, `main`, `section`, dan `footer`.
   - Mengimplementasikan skip link, `aria-current`, teks alternatif gambar (`alt`), serta tabel dengan `caption` dan `scope`.
   
2. **CSS Responsif dan Design Token (`css/style.css`)**
   - Menggunakan design token pada `:root` untuk mengatur warna, ukuran, dan tampilan elemen.
   - Mengimplementasikan Flexbox dan CSS Grid untuk pengaturan tata letak.
   - Menggunakan media query agar tampilan menyesuaikan ukuran layar perangkat.

3. **JavaScript, Data, dan DOM (`data/products.json`, `js/catalog-api.js`)**
   - Menggunakan data berbentuk JSON yang terdiri dari 6 produk, yaitu 4 produk kopi dan 2 produk bundling.
   - Menampilkan data produk secara dinamis menggunakan `createElement` dan `textContent`.
   - Mengimplementasikan filter kategori dan empty state.

4. **JSON dan Asynchronous JavaScript**
   - Mengambil data produk menggunakan `fetch()`.
   - Menggunakan `async/await` untuk menangani proses pengambilan data.
   - Memeriksa respons menggunakan `response.ok`.
   - Menampilkan status loading, berhasil, dan gagal.

5. **Validasi Form dan Local Storage (`js/form.js`)**
   - Menggunakan Constraint Validation API untuk memeriksa input pengguna.
   - Menampilkan pesan kesalahan ketika data tidak sesuai.
   - Menyimpan dan menghapus preferensi pengguna menggunakan `localStorage`.
   - Menggunakan `try...catch` untuk menangani kemungkinan kesalahan penyimpanan data.

6. **Integrasi Bootstrap (`produk.html`)**
   - Menggunakan Bootstrap 5.3.8 dan Bootstrap Icons 1.11.3.
   - Mengimplementasikan komponen grid, card, badge, tombol, dan accordion.
   - Menggabungkan Bootstrap dengan CSS khusus agar tampilan tetap konsisten dengan desain website.

---

## Dokumentasi Fondasi P01–P08 & Riwayat Pengembangan

Proyek Omah Kopi Kendal dikembangkan secara bertahap melalui beberapa praktikum Pemrograman Web 1. Setiap tahap memiliki fokus pembelajaran dan pengembangan fitur yang berbeda.

| Tahap | Commit | Ringkasan Pengembangan |
|---|---|---|
| P01–P02 | `1bf45ba` – `093362d` | Struktur awal website, informasi UMKM, HTML semantik, dan navigasi. |
| P03–P04 | `d275856` – `ca0ebe9` | Penambahan media, katalog produk, dan formulir kontak. |
| P05–P08 | `b71c2e1` – `1f29dae` | Pengembangan CSS, design token, Flexbox, Grid, dan tampilan responsif. |
| P09–P10 | `3932c39`, `53a3103` | Implementasi JavaScript, fungsi, dan array methods. |
| P11 | `d79a690` | DOM Events dan rendering data secara dinamis. |
| P12 | `d2dcc38` | Validasi formulir dan penyimpanan data menggunakan localStorage. |
| P13 | `ff0bf4e` | Implementasi katalog produk menggunakan JSON dan Fetch API. |
| P14 | `b570464`, `47c61be` | Integrasi Bootstrap untuk pengembangan tampilan antarmuka. |
| P15 | `f522636` | Finalisasi website, perbaikan aksesibilitas, tautan, dokumentasi README, dan persiapan QA serta deployment. |

**Commit Final:** 
`f522636`

---

## Cara Menjalankan Secara Lokal

Website menggunakan `fetch()` untuk mengambil data produk dari file JSON. Oleh karena itu, website perlu dijalankan melalui server lokal dan tidak disarankan membuka file HTML secara langsung menggunakan `file://`.

**1. Menggunakan VS Code Live Server**

- Buka folder project menggunakan Visual Studio Code.
- Pilih file `index.html`.
- Klik kanan dan pilih **Open with Live Server**.
- Website akan terbuka melalui browser.

**2. Menggunakan Python**

Jalankan perintah berikut melalui terminal pada folder project:

```bash
python -m http.server 5500
```

Kemudian buka alamat berikut pada browser:

```text
http://localhost:5500
```

---

## Ringkasan Pengujian dan Quality Assurance (QA)

Pengujian dilakukan untuk memastikan fungsi dan tampilan website berjalan sesuai dengan kebutuhan proyek.

- **Validasi HTML:** Lolos pengujian menggunakan `html-validate` dengan preset standard.
- **Console:** Tidak ditemukan error pada kelima halaman website selama pengujian di server lokal.
- **Responsivitas:** Tidak ditemukan horizontal scroll pada ukuran layar 375 px dan 1280 px.
- **Aksesibilitas:** Tidak ditemukan temuan axe-core setelah perbaikan.
- **Interaksi Katalog:** Filter kategori Bundling berhasil menampilkan 2 produk.
- **Empty State:** Filter kategori Aksesori digunakan untuk menguji kondisi ketika tidak ada produk yang ditampilkan.
- **Validasi Form:** Formulir kosong menampilkan pesan kesalahan sesuai aturan validasi.

**Pengujian Tambahan yang Belum Dicatat:**

- Pengujian navigasi menggunakan keyboard secara manual.
- Validasi CSS.
- Pengujian skor Lighthouse.

---

## Sumber Kode dan Aset

- **Materi Pembelajaran:** Mengacu pada materi praktikum mata kuliah Pemrograman Web 1.
- **Framework dan Library Eksternal:**
  - [Bootstrap 5.3.8](https://getbootstrap.com/)
  - [Bootstrap Icons 1.11.3](https://icons.getbootstrap.com/)
- **Aset Lokal:** Gambar produk, logo, dan audio disimpan di dalam direktori `assets/`.
- **Sumber Data Produk:** Data katalog disimpan dalam file `data/products.json`.

---

## Keterbatasan Proyek

- Website merupakan frontend statis dan belum menggunakan backend maupun database.
- Belum tersedia sistem autentikasi pengguna dan pembayaran online.
- Data harga dan stok produk masih dikelola secara manual melalui file project.
- Nomor WhatsApp yang digunakan masih berupa nomor contoh.
- Formulir kontak belum mengirimkan pesan ke server dan hanya menampilkan preview.
- Bootstrap menggunakan CDN sehingga membutuhkan koneksi internet untuk memuat library eksternal.

---

**Omah Kopi Kendal**

*Website Profil dan Katalog UMKM sebagai Proyek Akhir Mata Kuliah Pemrograman Web 1.*