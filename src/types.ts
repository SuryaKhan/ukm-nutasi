export interface Member {
  id: string;
  name: string;
  nim: string;
  role: 'Ketua' | 'Wakil Ketua' | 'Sekretaris' | 'Bendahara' | 'Anggota Aktif' | 'Alumni';
  instrument: string; // e.g. Gitar, Bass, Keyboard, Drum, Vokal, etc.
  phone: string;
  email: string;
  joinedDate: string; // YYYY-MM-DD
  status: 'Aktif' | 'Non-Aktif';
}

export interface Schedule {
  id: string;
  title: string;
  type: 'Latihan Rutin' | 'Latihan Bersama' | 'Rapat Pengurus' | 'Event / Manggung' | 'Evaluasi';
  dateTime: string; // YYYY-MM-DDTHH:mm
  location: string;
  description: string;
  status: 'Akan Datang' | 'Sedang Berlangsung' | 'Selesai' | 'Dibatalkan';
}

export interface InventoryItem {
  id: string;
  name: string;
  brand: string;
  type: string; // e.g. Elektrik, Akustik, Perkusif, Asesoris, Sound System
  condition: 'Baik' | 'Rusak Ringan' | 'Rusak Berat';
  status: 'Tersedia' | 'Dipinjam' | 'Perawatan';
  registeredDate: string; // YYYY-MM-DD
}

export interface BorrowingLog {
  id: string;
  inventoryId: string;
  inventoryName: string;
  borrowerName: string;
  borrowerNim: string;
  borrowerPhone: string;
  borrowDate: string; // YYYY-MM-DD
  returnDeadline: string; // YYYY-MM-DD
  returnDate?: string | null; // YYYY-MM-DD (null if not yet returned)
  status: 'Sudah Kembali' | 'Aktif' | 'Terlambat';
  notes?: string;
}

export interface DocArchive {
  id: string;
  title: string;
  type: 'Notulensi Rapat' | 'Proposal Kegiatan' | 'Laporan Kegiatan' | 'Surat Keluar/Masuk';
  date: string; // YYYY-MM-DD
  content: string; // Markdown summary / text
  authorName: string;
  tags: string[];
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: 'schedule' | 'borrowing' | 'general' | 'system';
  severity: 'info' | 'warning' | 'danger' | 'success';
  timestamp: string; // YYYY-MM-DDTHH:mm:ss
  isRead: boolean;
  relatedId?: string; // ID of the schedule or borrowing log
}
