Berikut adalah draf `README.md` yang telah disesuaikan untuk UKM Musik Nu-Tasi, lengkap dengan tautan (link) ke *live website* yang Anda berikan.

---

# Website Landing Page UKM Musik Nu-Tasi UNUGIRI

Repositori ini berisi kode sumber untuk website landing page resmi **Unit Kegiatan Mahasiswa (UKM) Musik Nu-Tasi** di Universitas Nahdlatul Ulama Sunan Giri (UNUGIRI). Website ini dirancang dengan gaya modern, responsif, dan dinamis untuk mewadahi kreativitas, informasi kegiatan, serta semangat bermusik para mahasiswa.

🌐 **Live Demo / Kunjungi Website:** [https://ukm-musik-nutasi-375995093548.asia-southeast1.run.app](https://www.google.com/search?q=https://ukm-musik-nutasi-375995093548.asia-southeast1.run.app)

---

## Fitur Utama

* **Desain Modern & Profesional:** Antarmuka yang estetis dan disesuaikan dengan identitas visual UKM Musik Nu-Tasi, dilengkapi dengan elemen *Glassmorphism*.
* **Responsif (Mobile-First):** Tampilan dioptimalkan untuk berjalan dengan sempurna di berbagai ukuran layar (HP, tablet, hingga desktop).
* **Smooth Navigation:** Navigasi antarseksi dengan efek transisi gulir (*scroll*) yang halus.
* **Scroll Reveal Animation:** Elemen halaman dan informasi kegiatan muncul secara perlahan dan elegan saat pengguna menggulir ke bawah.
* **Struktur Modular:** Kode telah dibagi ke dalam file `index.html` (struktur), `style.css` (gaya kustomisasi), dan `script.js` (logika interaktif).

## Teknologi yang Digunakan

Website ini dibangun menggunakan pendekatan *front-end* yang ringan dan efisien, sehingga performanya cepat dan responsif:

* **HTML5 Semantik:** Struktur halaman yang jelas untuk kebutuhan SEO dan aksesibilitas.
* **Tailwind CSS (via CDN):** Framework utilitas CSS terkemuka untuk *styling* yang efisien tanpa perlu proses kompilasi (*build-tools*) yang rumit.
* **Vanilla JavaScript:** Logika interaktivitas yang ringan tanpa membebani website dengan *library* eksternal berukuran besar.
* **Google Fonts:** Menggunakan *Poppins* untuk *heading* dan *Inter* untuk *body* teks.

## Struktur File

```text
📁 UKM Musik Nu-Tasi
├── index.html       # File utama (Struktur kerangka website)
├── style.css        # File CSS kustom tambahan
├── script.js        # File logika JavaScript (Animasi, Navbar, dll)
├── logo.png         # Aset gambar logo resmi UKM Musik Nu-Tasi
└── README.md        # Dokumentasi repositori

```

## Cara Menjalankan Secara Lokal

Anda tidak perlu menginstal Node.js atau *tools* kompilasi tambahan untuk menguji website ini di perangkat Anda:

1. **Download** atau **Clone** repositori ini ke komputer Anda.
2. Buka file `index.html` langsung di *browser* (klik ganda pada file tersebut), **ATAU**
3. Gunakan *Local Server* (seperti ekstensi *Live Server* di VS Code, atau Laragon/XAMPP) untuk pengalaman *hot-reload* yang lebih baik saat tahap pengembangan.

## Deployment

Website ini saat ini sudah berhasil di-*deploy* secara *live* melalui **Google Cloud Run**.

Namun, karena sifatnya yang berupa *file statis*, proyek ini juga sangat ideal jika sewaktu-waktu ingin dipublikasikan ulang menggunakan GitHub Pages, Vercel, atau Netlify. Cukup hubungkan repositori Anda ke platform tersebut dan arahkan *root folder* ke lokasi saat ini.

---

*Dibuat untuk memajukan kreativitas dan pergerakan seni mahasiswa melalui UKM Musik Nu-Tasi.*
