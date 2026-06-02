import { Member, Schedule, InventoryItem, BorrowingLog, DocArchive, AppNotification } from './types';

export const initialMembers: Member[] = [
  {
    id: 'm-1',
    name: 'Budi Hartono',
    nim: '2105551020',
    role: 'Ketua',
    instrument: 'Gitar',
    phone: '081234567890',
    email: 'budi.hartono@student.univ.ac.id',
    joinedDate: '2024-09-10',
    status: 'Aktif'
  },
  {
    id: 'm-2',
    name: 'Kevin Khanaya',
    nim: '2105551023',
    role: 'Sekretaris',
    instrument: 'Keyboard',
    phone: '081987654321',
    email: 'khanayakevin@gmail.com',
    joinedDate: '2024-09-11',
    status: 'Aktif'
  },
  {
    id: 'm-3',
    name: 'Sarah Wijaya',
    nim: '2205551054',
    role: 'Bendahara',
    instrument: 'Vokal',
    phone: '085732145698',
    email: 'sarah.wijaya@student.univ.ac.id',
    joinedDate: '2025-02-15',
    status: 'Aktif'
  },
  {
    id: 'm-4',
    name: 'Rian Adiputra',
    nim: '2205551011',
    role: 'Anggota Aktif',
    instrument: 'Gitar',
    phone: '089852364177',
    email: 'rian.adi@student.univ.ac.id',
    joinedDate: '2025-02-18',
    status: 'Aktif'
  },
  {
    id: 'm-5',
    name: 'Dennis Pratama',
    nim: '2305551102',
    role: 'Anggota Aktif',
    instrument: 'Bass',
    phone: '081369258147',
    email: 'dennis.p@student.univ.ac.id',
    joinedDate: '2025-09-05',
    status: 'Aktif'
  },
  {
    id: 'm-6',
    name: 'Maya Lestari',
    nim: '2305551088',
    role: 'Anggota Aktif',
    instrument: 'Drum',
    phone: '087744556633',
    email: 'maya.lestari@student.univ.ac.id',
    joinedDate: '2025-09-06',
    status: 'Aktif'
  },
  {
    id: 'm-7',
    name: 'Andi Saputra',
    nim: '2105551190',
    role: 'Alumni',
    instrument: 'Vokal',
    phone: '082112233445',
    email: 'andi.saputra@outlook.com',
    joinedDate: '2023-09-12',
    status: 'Non-Aktif'
  }
];

export const initialSchedules: Schedule[] = [
  {
    id: 's-1',
    title: 'Latihan Rutin Mingguan',
    type: 'Latihan Rutin',
    // Set to current date 2026-06-02T16:00
    dateTime: '2026-06-02T16:00', 
    location: 'Studio Musik Nutasi (Gedung UKM Lt. 3)',
    description: 'Latihan rutin membawakan lagu-lagu aransemen baru untuk persiapan menyambut mahasiswa baru.',
    status: 'Akan Datang'
  },
  {
    id: 's-2',
    title: 'Rapat Persiapan Nutasi Gigs 2026',
    type: 'Rapat Pengurus',
    dateTime: '2026-06-04T14:00',
    location: 'Sekretariat Utama Nutasi',
    description: 'Membahas progres pencarian sponsor, penyusunan budget rundown, serta perizinan gedung auditorium.',
    status: 'Akan Datang'
  },
  {
    id: 's-3',
    title: 'Latihan Studio Bersama UKM Teater',
    type: 'Latihan Bersama',
    dateTime: '2026-06-06T10:00',
    location: 'Aula Serbaguna Universitas',
    description: 'Kolaborasi pertunjukan musik-teater untuk drama musikal akhir semester.',
    status: 'Akan Datang'
  },
  {
    id: 's-4',
    title: 'Evaluasi Kinerja Tengah Tahun',
    type: 'Evaluasi',
    dateTime: '2026-05-28T15:00',
    location: 'Sekretariat Utama Nutasi',
    description: 'Evaluasi program kerja pengurus triwulan pertama dan merencanakan restrukturisasi sub-divisi kreatif.',
    status: 'Selesai'
  }
];

export const initialInventory: InventoryItem[] = [
  {
    id: 'i-1',
    name: 'Gitar Elektrik Fender Stratocaster',
    brand: 'Fender (Mexico)',
    type: 'Elektrik',
    condition: 'Baik',
    status: 'Dipinjam',
    registeredDate: '2023-11-12'
  },
  {
    id: 'i-2',
    name: 'Bass Ibanez SR300E',
    brand: 'Ibanez',
    type: 'Elektrik',
    condition: 'Baik',
    status: 'Tersedia',
    registeredDate: '2024-01-20'
  },
  {
    id: 'i-3',
    name: 'Keyboard Roland XPS-10',
    brand: 'Roland',
    type: 'Elektrik',
    condition: 'Baik',
    status: 'Dipinjam',
    registeredDate: '2024-03-05'
  },
  {
    id: 'i-4',
    name: 'Drum Set Tama Imperialstar',
    brand: 'Tama',
    type: 'Perkusif',
    condition: 'Baik',
    status: 'Tersedia',
    registeredDate: '2023-05-15'
  },
  {
    id: 'i-5',
    name: 'Microphone Shure SM58',
    brand: 'Shure',
    type: 'Asesoris',
    condition: 'Rusak Ringan',
    status: 'Tersedia',
    registeredDate: '2024-06-11'
  },
  {
    id: 'i-6',
    name: 'Gitar Akustik Yamaha FS800',
    brand: 'Yamaha',
    type: 'Akustik',
    condition: 'Baik',
    status: 'Tersedia',
    registeredDate: '2024-08-10'
  },
  {
    id: 'i-7',
    name: 'Speaker Aktif Behringer B115D',
    brand: 'Behringer',
    type: 'Sound System',
    condition: 'Rusak Berat',
    status: 'Perawatan',
    registeredDate: '2023-02-18'
  },
  {
    id: 'i-8',
    name: 'Kabel Jack Mogami 5m',
    brand: 'Mogami',
    type: 'Asesoris',
    condition: 'Baik',
    status: 'Tersedia',
    registeredDate: '2025-01-10'
  }
];

export const initialBorrowingLogs: BorrowingLog[] = [
  {
    id: 'b-1',
    inventoryId: 'i-1',
    inventoryName: 'Gitar Elektrik Fender Stratocaster',
    borrowerName: 'Rian Adiputra',
    borrowerNim: '2205551011',
    borrowerPhone: '089852364177',
    // Current date is 2026-06-02. This is active.
    borrowDate: '2026-05-29',
    returnDeadline: '2026-06-03', // Deadline tomorrow (almost expired -> warnings!)
    returnDate: null,
    status: 'Aktif',
    notes: 'Dipinjam untuk latihan mandiri di kosan persiapan event.'
  },
  {
    id: 'b-2',
    inventoryId: 'i-3',
    inventoryName: 'Keyboard Roland XPS-10',
    borrowerName: 'Dennis Pratama',
    borrowerNim: '2305551102',
    borrowerPhone: '081369258147',
    // Overdue loan: deadline was May 31st, now June 2nd
    borrowDate: '2026-05-24',
    returnDeadline: '2026-05-31', 
    returnDate: null,
    status: 'Terlambat',
    notes: 'Dipinjam untuk pengenalan chords aransemen baru.'
  },
  {
    id: 'b-3',
    inventoryId: 'i-5',
    inventoryName: 'Microphone Shure SM58',
    borrowerName: 'Sarah Wijaya',
    borrowerNim: '2205551054',
    borrowerPhone: '085732145698',
    borrowDate: '2026-05-20',
    returnDeadline: '2026-05-25',
    returnDate: '2026-05-24',
    status: 'Sudah Kembali',
    notes: 'Dipakai rekaman vokal demo lagu baru.'
  }
];

export const initialDocs: DocArchive[] = [
  {
    id: 'd-1',
    title: 'Notulensi Rapat Pleno I: Koordinasi Semester Genap',
    type: 'Notulensi Rapat',
    date: '2026-03-12',
    content: `# Notulensi Rapat Pleno I - UKM Musik Nutasi
**Hari/Tanggal:** Kamis, 12 Maret 2026  
**Waktu:** 15.00 - 18.00 WIB  
**Tempat:** Sekretariat Utama Nutasi  
**Pimpinan Rapat:** Budi Hartono (Ketua)  
**Notulis:** Kevin Khanaya (Sekretaris)  

## Agenda Rapat
1. Pembahasan Kalender Kerja Semester Genap 2026
2. Evaluasi Kondisi Inventaris Studio Musik
3. Perencanaan Pelatihan Dasar Anggota Baru (PDAB)

## Hasil Pembahasan & Keputusan
* **Kalender Kerja:** Agenda utama disepakati yaitu Nutasi Gigs pada Juli 2026 dan PDAB pada Oktober 2026.
* **Inventaris:** Ditemukan bahwa Speaker Behringer mengalami kendala distorsi suara yang parah. Diputuskan masuk masa perawatan (Service luar) dengan estimasi anggaran Rp 450.000, koordinator oleh Divisi Logistik.
* **PDAB:** Panitia penanggung jawab (SC) adalah Andy Saputra (Alumni) didukung pengurus inti.

## Tindak Lanjut
* Sekretaris mengurus surat permohonan peminjaman studio rekreasi untuk PDAB.
* Bendahara mengalokasikan dana pemeliharaan speaker.`,
    authorName: 'Kevin Khanaya',
    tags: ['Rapat Pleno', 'Semester Genap', 'Evaluasi']
  },
  {
    id: 'd-2',
    title: 'Proposal Event Mini Konser "Nutasi Soundscape: Harmoni Nusantara"',
    type: 'Proposal Kegiatan',
    date: '2026-05-15',
    content: `# PROPOSAL KEGIATAN: NUTASI SOUNDSCAPE 2026
**"Harmoni Nusantara - Eksplorasi Genre & Etnik"**

## 1. LATAR BELAKANG
Seni musik adalah media universal yang menyatukan perbedaan. Di era modern ini, eksplorasi unsur tradisional dalam musik modern dapat membawa warna baru yang segar sekaligus mengapresiasi kebudayaan Indonesia. Sebagai Unit Kegiatan Mahasiswa (UKM) Musik di lingkungan kampus, Nutasi bermaksud menyelenggarakan pertunjukan mini konser kolaboratif.

## 2. TUJUAN KEGIATAN
* Memberikan ruang apresiasi bagi anggota aktif UKM Musik Nutasi untuk mengekspresikan karyanya.
* Memperkenalkan eksplorasi musik etnik-modern kepada civitas akademika.
* Menggalang dana sosial yang akan disalurkan kepada panti asuhan lokal.

## 3. ESTIMASI ANGGARAN
* **Penyewaan Lighting & tambahan FOH:** Rp 2.500.000
* **Publikasi & Cetak Poster:** Rp 350.000
* **Konsumsi Pengisi Acara & Kru:** Rp 800.000
* **Dana Darurat:** Rp 350.000  
* **Total Kebutuhan Anggaran:** Rp 4.000.000  

*Sumber Pendanaan: Kas UKM (Rp 1.500.000), Dana Universitas (Rp 1.500.000), dan Pendaftaran Band Eksternal/Sponsor (Rp 1.000.000).*

## 4. WAKTU & TEMPAT
* **Hari/Tanggal:** Sabtu, 11 Juli 2026
* **Waktu:** 18.00 - selesai
* **Tempat:** Auditorium Widya Sabha`,
    authorName: 'Kevin Khanaya',
    tags: ['Proposal', 'Event', 'Nutasi Soundscape']
  }
];

export const initialNotifications: AppNotification[] = [
  {
    id: 'n-1',
    title: 'Jadwal Latihan Hari Ini',
    message: 'Jadwal "Latihan Rutin Mingguan" didaftarkan hari ini pukul 16:00 WITA. Jangan lupa hadir!',
    type: 'schedule',
    severity: 'info',
    timestamp: '2026-06-02T08:00:00',
    isRead: false,
    relatedId: 's-1'
  },
  {
    id: 'n-2',
    title: 'Peminjaman Melebihi Batas!',
    message: 'Keyboard Roland XPS-10 yang dipinjam oleh Dennis Pratama (NIM: 2305551102) telah melewati deadline 31 Mei 2026.',
    type: 'borrowing',
    severity: 'danger',
    timestamp: '2026-06-01T09:00:00',
    isRead: false,
    relatedId: 'b-2'
  },
  {
    id: 'n-3',
    title: 'Peminjaman Hampir Habis',
    message: 'Gitar Elektrik Fender Stratocaster dipinjam Rian Adiputra tenggat waktu berakhir besok (2026-06-03).',
    type: 'borrowing',
    severity: 'warning',
    timestamp: '2026-06-02T05:00:00',
    isRead: true,
    relatedId: 'b-1'
  }
];
