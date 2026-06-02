import React, { useState } from 'react';
import { Member, Schedule, InventoryItem, BorrowingLog, AppNotification } from '../types';
import { 
  Users, 
  Calendar, 
  Music, 
  FileText, 
  CheckCircle, 
  AlertTriangle, 
  Clock, 
  Download, 
  Printer, 
  BellRing,
  Bookmark,
  TrendingUp,
  X
} from 'lucide-react';

interface DashboardProps {
  members: Member[];
  schedules: Schedule[];
  inventory: InventoryItem[];
  borrowingLogs: BorrowingLog[];
  notifications: AppNotification[];
  markNotificationRead: (id: string) => void;
  clearNotifications: () => void;
  onNavigate: (tab: string) => void;
}

export default function DashboardView({
  members,
  schedules,
  inventory,
  borrowingLogs,
  notifications,
  markNotificationRead,
  clearNotifications,
  onNavigate
}: DashboardProps) {
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportFormat, setReportFormat] = useState<'all' | 'borrowed' | 'damaged'>('all');

  // --- STATS CALCULATIONS ---
  const activeMembers = members.filter(m => m.status === 'Aktif').length;
  const totalMembers = members.length;
  
  const upcomingSchedulesCount = schedules.filter(s => s.status === 'Akan Datang').length;
  const nextSchedule = schedules
    .filter(s => s.status === 'Akan Datang')
    .sort((a, b) => new Date(a.dateTime).getTime() - new Date(b.dateTime).getTime())[0];

  const totalInventory = inventory.length;
  const availableInventory = inventory.filter(i => i.status === 'Tersedia').length;
  const borrowedInventory = inventory.filter(i => i.status === 'Dipinjam').length;
  const careInventory = inventory.filter(i => i.status === 'Perawatan').length;

  const activeLoans = borrowingLogs.filter(b => b.status === 'Aktif' || b.status === 'Terlambat').length;
  const overdueLoans = borrowingLogs.filter(b => b.status === 'Terlambat').length;

  // --- CHART CALCULATIONS (SVG-BASED FOR 100% RELIABILITY) ---
  // A. Inventory Condition Breakdown
  const conditionCounts = {
    Baik: inventory.filter(i => i.condition === 'Baik').length,
    'Rusak Ringan': inventory.filter(i => i.condition === 'Rusak Ringan').length,
    'Rusak Berat': inventory.filter(i => i.condition === 'Rusak Berat').length,
  };

  const totalCondition = conditionCounts.Baik + conditionCounts['Rusak Ringan'] + conditionCounts['Rusak Berat'] || 1;
  const pctBaik = Math.round((conditionCounts.Baik / totalCondition) * 100);
  const pctRingan = Math.round((conditionCounts['Rusak Ringan'] / totalCondition) * 100);
  const pctBerat = Math.round((conditionCounts['Rusak Berat'] / totalCondition) * 100);

  // B. Inventory Type Breakdown for Report Summary
  const typesBreakdown = inventory.reduce((acc, item) => {
    acc[item.type] = (acc[item.type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // --- GENERATING MANUAL REPORT WITH RICH TEXT ---
  const handlePrint = () => {
    window.print();
  };

  const unreadNotifs = notifications.filter(n => !n.isRead);

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center shadow-lg border border-slate-800">
        <div className="space-y-2">
          <span className="bg-emerald-500/10 text-emerald-400 text-xs font-semibold px-2.5 py-1 rounded-full border border-emerald-500/20 uppercase tracking-wider">
            Sekertariat UKM Nutasi
          </span>
          <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">Selamat Datang, Sekretaris Nutasi</h1>
          <p className="text-slate-400 text-sm md:text-base max-w-xl">
            Sistem manajemen UKM Musik Nutasi. Pantau jadwal latihan, profil anggota, sirkulasi peminjaman alat, serta arsip surat penting.
          </p>
        </div>
        <div className="mt-4 md:mt-0 flex gap-3">
          <button 
            id="btn-nav-schedule"
            onClick={() => onNavigate('jadwal')}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 active:bg-slate-650 transition text-sm font-medium rounded-lg border border-slate-700 flex items-center gap-2"
          >
            <Calendar className="w-4 h-4 text-emerald-400" />
            Atur Jadwal
          </button>
          <button 
            id="btn-gen-report"
            onClick={() => setShowReportModal(true)}
            className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 transition text-sm font-medium rounded-lg text-slate-950 flex items-center gap-2 shadow-sm font-semibold"
          >
            <Download className="w-4 h-4" />
            Laporan Otomatis
          </button>
        </div>
      </div>

      {/* Grid Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Members */}
        <div 
          id="stat-card-members"
          onClick={() => onNavigate('anggota')}
          className="bg-white rounded-xl p-5 border border-slate-200/80 shadow-xs flex items-center justify-between hover:border-slate-350 cursor-pointer transition"
        >
          <div className="space-y-1">
            <p className="text-xs font-medium text-slate-500 tracking-wide uppercase">Anggota UKM</p>
            <h3 className="text-2xl font-bold text-slate-800">{totalMembers} <span className="text-sm font-medium text-slate-400">total</span></h3>
            <p className="text-xs text-emerald-600 font-medium flex items-center gap-1">
              <CheckCircle className="w-3.5 h-3.5" />
              {activeMembers} Anggota Aktif
            </p>
          </div>
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg">
            <Users className="w-6 h-6" />
          </div>
        </div>

        {/* Card 2: Schedules */}
        <div 
          id="stat-card-schedules"
          onClick={() => onNavigate('jadwal')}
          className="bg-white rounded-xl p-5 border border-slate-200/80 shadow-xs flex items-center justify-between hover:border-slate-350 cursor-pointer transition"
        >
          <div className="space-y-1">
            <p className="text-xs font-medium text-slate-500 tracking-wide uppercase">Jadwal Terdekat</p>
            <h3 className="text-2xl font-bold text-slate-800">{upcomingSchedulesCount} <span className="text-sm font-medium text-slate-400">agenda</span></h3>
            <p className="text-xs text-slate-500 font-medium truncate max-w-[150px]">
              {nextSchedule ? nextSchedule.title : 'Tidak ada jadwal dekat'}
            </p>
          </div>
          <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
            <Calendar className="w-6 h-6" />
          </div>
        </div>

        {/* Card 3: Inventory */}
        <div 
          id="stat-card-inventory"
          onClick={() => onNavigate('inventaris')}
          className="bg-white rounded-xl p-5 border border-slate-200/80 shadow-xs flex items-center justify-between hover:border-slate-350 cursor-pointer transition"
        >
          <div className="space-y-1">
            <p className="text-xs font-medium text-slate-500 tracking-wide uppercase">Inventaris Alat</p>
            <h3 className="text-2xl font-bold text-slate-800">{totalInventory} <span className="text-sm font-medium text-slate-400">alat</span></h3>
            <p className="text-xs text-slate-500 font-medium flex items-center gap-1.5">
              <span className="inline-block w-2 bg-emerald-500 rounded-full h-2"></span>{availableInventory} Ready
              <span className="inline-block w-2 bg-purple-500 rounded-full h-2 ml-1"></span>{borrowedInventory} Borr
            </p>
          </div>
          <div className="p-3 bg-purple-50 text-purple-600 rounded-lg">
            <Music className="w-6 h-6" />
          </div>
        </div>

        {/* Card 4: Borrowing Overdue */}
        <div 
          id="stat-card-loans"
          onClick={() => onNavigate('inventaris')}
          className="bg-white rounded-xl p-5 border border-slate-200/80 shadow-xs flex items-center justify-between hover:border-slate-350 cursor-pointer transition"
        >
          <div className="space-y-1">
            <p className="text-xs font-medium text-slate-500 tracking-wide uppercase">Sirkulasi Pinjam</p>
            <h3 className="text-2xl font-bold text-slate-800">{activeLoans} <span className="text-sm font-medium text-slate-400">aktif</span></h3>
            <p className="text-xs font-medium flex items-center gap-1 text-rose-600">
              {overdueLoans > 0 ? (
                <>
                  <AlertTriangle className="w-3.5 h-3.5" />
                  {overdueLoans} Terlambat Kembali
                </>
              ) : (
                <>
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                  Aman, Tidak ada keterlambatan
                </>
              )}
            </p>
          </div>
          <div className="p-3 bg-rose-50 text-rose-600 rounded-lg">
            <AlertTriangle className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Main Grid Content: Charts & Real-time Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* A. Analytics Charts & Report Panel */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-5 space-y-5">
            <div className="flex justify-between items-center pb-2 border-b border-slate-100">
              <div className="space-y-0.5">
                <h2 className="text-lg font-semibold text-slate-800">Visualisasi & Laporan Inventaris</h2>
                <p className="text-xs text-slate-500">Statistik kondisi alat musik dan status peminjaman saat ini</p>
              </div>
              <TrendingUp className="w-5 h-5 text-slate-400" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Chart 1: Kondisi Alat (SVG Interactive Visualization) */}
              <div className="space-y-4">
                <p className="text-sm font-medium text-slate-600">Distribusi Kondisi Alat</p>
                
                {/* Custom Elegant Design Bar representation */}
                <div className="space-y-3.5">
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-slate-600 flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span>
                        Kondisi Baik
                      </span>
                      <span className="text-slate-800 font-bold">{conditionCounts.Baik} ({pctBaik}%)</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                      <div className="bg-emerald-500 h-full rounded-full transition-all duration-500" style={{ width: `${pctBaik}%` }}></div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-slate-600 flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block"></span>
                        Rusak Ringan
                      </span>
                      <span className="text-slate-800 font-bold">{conditionCounts['Rusak Ringan']} ({pctRingan}%)</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                      <div className="bg-amber-500 h-full rounded-full transition-all duration-500" style={{ width: `${pctRingan}%` }}></div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-slate-600 flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block"></span>
                        Rusak Berat
                      </span>
                      <span className="text-slate-800 font-bold">{conditionCounts['Rusak Berat']} ({pctBerat}%)</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                      <div className="bg-rose-500 h-full rounded-full transition-all duration-500" style={{ width: `${pctBerat}%` }}></div>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-amber-50 rounded-lg border border-amber-200/60 text-xs text-amber-800 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0 text-amber-600 mt-0.5" />
                  <div>
                    {conditionCounts['Rusak Ringan'] + conditionCounts['Rusak Berat'] > 0 ? (
                      <p>Ada <b>{conditionCounts['Rusak Ringan'] + conditionCounts['Rusak Berat']} alat</b> dalam kondisi rusak. Harap agendakan perbaikan berkala oleh Divisi Perlengkapan.</p>
                    ) : (
                      <p>Seluruh inventaris dalam kondisi prima!</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Chart 2: Status Ketersediaaan (SVG Pie representation) */}
              <div className="space-y-4 flex flex-col justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">Sirkulasi Ketersediaan Alat</p>
                  
                  {/* SVG Pie Chart */}
                  <div className="flex items-center justify-around h-32 mt-3">
                    <svg viewBox="0 0 100 100" className="w-28 h-28 transform -rotate-90">
                      {/* We will draw a simplified segmented stroke representing quantities */}
                      {(() => {
                        const total = availableInventory + borrowedInventory + careInventory || 1;
                        const arcAvail = (availableInventory / total) * 100;
                        const arcBorr = (borrowedInventory / total) * 100;
                        const arcCare = (careInventory / total) * 100;

                        // Stroke calculations
                        const strokeAvail = arcAvail;
                        const strokeBorr = arcBorr;
                        const strokeCare = arcCare;

                        // Accumulated offsets
                        const offsetAvail = 0;
                        const offsetBorr = strokeAvail;
                        const offsetCare = strokeAvail + strokeBorr;

                        const radius = 35;
                        const circumference = 2 * Math.PI * radius; // ~219.9
                        
                        return (
                          <>
                            {/* Available segment */}
                            <circle
                              cx="50"
                              cy="50"
                              r={radius}
                              fill="transparent"
                              className="stroke-emerald-500"
                              strokeWidth="15"
                              strokeDasharray={`${(strokeAvail / 100) * circumference} ${circumference}`}
                              strokeDashoffset={-((offsetAvail / 100) * circumference)}
                            />
                            {/* Borrowed segment */}
                            <circle
                              cx="50"
                              cy="50"
                              r={radius}
                              fill="transparent"
                              className="stroke-purple-500"
                              strokeWidth="15"
                              strokeDasharray={`${(strokeBorr / 100) * circumference} ${circumference}`}
                              strokeDashoffset={-((offsetBorr / 100) * circumference)}
                            />
                            {/* Under Maintenance segment */}
                            <circle
                              cx="50"
                              cy="50"
                              r={radius}
                              fill="transparent"
                              className="stroke-slate-400"
                              strokeWidth="15"
                              strokeDasharray={`${(strokeCare / 100) * circumference} ${circumference}`}
                              strokeDashoffset={-((offsetCare / 100) * circumference)}
                            />
                            {/* Centered label */}
                            <circle cx="50" cy="50" r="23" fill="white" />
                          </>
                        );
                      })()}
                    </svg>

                    {/* Legends */}
                    <div className="text-xs space-y-2 font-medium">
                      <div className="flex items-center gap-1.5 text-slate-700">
                        <span className="w-3 h-3 rounded-md bg-emerald-500 inline-block"></span>
                        <span>Rentable: {availableInventory}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-700">
                        <span className="w-3 h-3 rounded-md bg-purple-500 inline-block"></span>
                        <span>Borrowed: {borrowedInventory}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-700">
                        <span className="w-3 h-3 rounded-md bg-slate-400 inline-block"></span>
                        <span>Care: {careInventory}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-center">
                  <p className="text-[11px] text-slate-400">Total volume database inventaris tercatat: {totalInventory} unit</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Schedule Overview or Quick active logs */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-5">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                <Clock className="w-5 h-5 text-emerald-500" />
                Peminjaman Aktif Hari Ini
              </h2>
              <button 
                id="view-all-inv-btn"
                onClick={() => onNavigate('inventaris')}
                className="text-xs font-semibold text-emerald-600 hover:text-emerald-700"
              >
                Atur Peminjaman →
              </button>
            </div>

            {borrowingLogs.filter(b => b.status === 'Aktif' || b.status === 'Terlambat').length === 0 ? (
              <div className="py-8 text-center text-slate-400 text-sm">
                Tidak ada peminjaman aktif saat ini. Semua alat aman berada di Studio Musik.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-slate-100 bg-slate-50 text-slate-500 text-xs uppercase tracking-wider font-semibold">
                      <th className="p-3">Nama Alat</th>
                      <th className="p-3">Peminjam</th>
                      <th className="p-3">Tgl Pinjam</th>
                      <th className="p-3">Batas Kembali</th>
                      <th className="p-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {borrowingLogs
                      .filter(b => b.status === 'Aktif' || b.status === 'Terlambat')
                      .slice(0, 5)
                      .map((log) => (
                        <tr key={log.id} className="hover:bg-slate-50/50 transition">
                          <td className="p-3 font-semibold text-slate-800">{log.inventoryName}</td>
                          <td className="p-3 text-slate-600">
                            <p className="font-medium text-slate-700">{log.borrowerName}</p>
                            <p className="text-[11px] text-slate-400">NIM {log.borrowerNim}</p>
                          </td>
                          <td className="p-3 text-slate-600">{log.borrowDate}</td>
                          <td className="p-3 text-slate-600 font-semibold">{log.returnDeadline}</td>
                          <td className="p-3">
                            <span className={`inline-flex items-center gap-1 font-medium px-2 py-0.5 rounded-full text-xs ${
                              log.status === 'Terlambat' 
                                ? 'bg-rose-50 text-rose-600 border border-rose-100' 
                                : 'bg-amber-50 text-amber-700 border border-amber-100'
                            }`}>
                              {log.status === 'Terlambat' ? 'Terlambat' : 'Aktif'}
                            </span>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* B. Automated Notification Alerts Feed Panel */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-5 flex flex-col h-full">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100 mb-4 ">
              <div className="flex items-center gap-2">
                <BellRing className="w-5 h-5 text-emerald-500 animate-pulse" />
                <h2 className="text-lg font-semibold text-slate-800">Sistem Notifikasi</h2>
              </div>
              {unreadNotifs.length > 0 && (
                <span className="bg-rose-500 text-white font-bold text-xs px-2 py-0.5 rounded-full">
                  {unreadNotifs.length}
                </span>
              )}
            </div>

            {/* Notifications Feed */}
            <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
              {notifications.length === 0 ? (
                <div className="py-12 text-center text-slate-400 text-sm">
                  Tidak ada notifikasi sistem saat ini.
                </div>
              ) : (
                notifications.map((notif) => (
                  <div 
                    key={notif.id}
                    className={`relative p-3.5 rounded-lg border text-xs leading-relaxed transition ${
                      notif.isRead 
                        ? 'bg-slate-50/50 text-slate-500 border-slate-200/50' 
                        : 'bg-white text-slate-700 border-slate-200 shadow-xs hover:border-slate-300'
                    }`}
                  >
                    {!notif.isRead && (
                      <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-blue-500"></span>
                    )}
                    
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-bold uppercase tracking-wider text-[10px] text-slate-400">
                        {notif.type === 'schedule' ? '📅 Jadwal Latihan' : notif.type === 'borrowing' ? '🎸 Peminjaman' : '🔔 Informasi'}
                      </p>
                      <span className="text-[10px] text-slate-400 font-mono">
                        {notif.timestamp.split('T')[1]?.slice(0, 5) || '08:00'}
                      </span>
                    </div>

                    <h4 className={`font-semibold mb-1 ${notif.isRead ? 'text-slate-600' : 'text-slate-800'}`}>
                      {notif.title}
                    </h4>
                    <p className="mb-2 leading-relaxed">{notif.message}</p>

                    {!notif.isRead && (
                      <button
                        onClick={() => markNotificationRead(notif.id)}
                        className="text-[11px] font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1"
                      >
                        Tandai sudah dibaca ✓
                      </button>
                    )}
                  </div>
                ))
              )}
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex justify-between items-center text-xs">
              <span className="text-slate-400 font-medium">Auto-scan interval (15s)</span>
              {notifications.length > 0 && (
                <button 
                  onClick={clearNotifications}
                  className="text-rose-500 hover:text-rose-600 font-semibold"
                >
                  Bersihkan Semuanya
                </button>
              )}
            </div>
          </div>

          {/* Guidelines info for UKM */}
          <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 text-xs text-slate-600 space-y-3">
            <h4 className="font-semibold text-slate-800 flex items-center gap-1.5">
              <Bookmark className="w-4 h-4 text-emerald-600" />
              Catatan Sekretaris
            </h4>
            <ul className="list-disc list-inside space-y-1.5 leading-relaxed">
              <li>Formulir peminjaman mewajibkan <b>NIM</b> terdaftar pada database anggotaaktif.</li>
              <li>Sistem memindai keterlambatan secara otomatis berdasarkan tanggal sistem server (<b>2026-06-02</b>).</li>
              <li>Dokumen Proposal wajib menyertakan estimasi anggaran modal pengajuan.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* AUTOMATED REPORT MODAL */}
      {showReportModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[85vh] overflow-hidden flex flex-col border border-slate-200">
            {/* Header */}
            <div className="bg-slate-900 text-white p-5 flex justify-between items-center">
              <div className="space-y-0.5">
                <h3 className="text-lg font-bold">Laporan Inventaris Otomatis (Compiled)</h3>
                <p className="text-xs text-slate-400">Dokumen administrasi resmi yang digenerate oleh sistem secara waktu nyata</p>
              </div>
              <button 
                id="close-report-modal"
                onClick={() => setShowReportModal(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Config & Top Actions */}
            <div className="p-4 bg-slate-50 border-b border-slate-200/50 flex flex-wrap gap-4 justify-between items-center text-sm">
              <div className="flex gap-2 items-center">
                <span className="font-semibold text-slate-600">Filter Cakupan Data:</span>
                <select 
                  value={reportFormat} 
                  onChange={(e) => setReportFormat(e.target.value as any)}
                  className="px-3 py-1 bg-white border border-slate-200 rounded-md text-xs font-semibold text-slate-700"
                >
                  <option value="all">Seluruh Inventaris</option>
                  <option value="borrowed">Sedang Dipinjam Saja</option>
                  <option value="damaged">Mengalami Kerusakan Saja</option>
                </select>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={handlePrint}
                  className="px-3.5 py-1.5 bg-slate-800 text-white text-xs font-semibold rounded-md flex items-center gap-1.5 hover:bg-slate-700 active:bg-slate-700"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Cetak / Simpan PDF
                </button>
              </div>
            </div>

            {/* Report Document Content (Styled as a formal paper document) */}
            <div className="p-8 overflow-y-auto flex-1 bg-slate-100" id="official-report-doc">
              <div className="bg-white p-8 max-w-[210mm] mx-auto min-h-[297mm] shadow-xs border border-slate-300 text-slate-900 font-sans leading-relaxed text-sm">
                
                {/* Kop Surat */}
                <div className="text-center border-b-4 border-double border-slate-900 pb-5 mb-6">
                  <h1 className="text-xl font-extrabold tracking-wide uppercase">ORGANISASI MAHASISWA (OKM) UNIVERSITAS</h1>
                  <h2 className="text-2xl font-black text-emerald-600 tracking-wider">UNIT KEGIATAN MAHASISWA MUSIK (NUTASI)</h2>
                  <p className="text-xs text-slate-500 mt-1">Gedung Student Center Lt. 3 Sayap Barat | Email: nutasi.music@univ.ac.id | Telp: 081987654321</p>
                </div>

                {/* Surat Title */}
                <div className="text-center mb-6">
                  <h3 className="text-lg font-bold underline uppercase">LAPORAN REKAPITULASI INVENTARIS SEKTORAL</h3>
                  <p className="text-xs text-slate-500">Nomor: REK/INV-NTS/VI/2026</p>
                </div>

                {/* Meta details */}
                <div className="grid grid-cols-2 gap-4 text-xs mb-6 bg-slate-50 p-3 rounded border border-slate-200">
                  <div>
                    <p><b>Tanggal Compile:</b> 2026-06-02 </p>
                    <p><b>Waktu Compile:</b> 07:58:13 UTC</p>
                    <p><b>Penyusun Laporan:</b> Kevin Khanaya (Sekretaris Nutasi)</p>
                  </div>
                  <div>
                    <p><b>Total Item Data:</b> {inventory.length} Unit</p>
                    <p><b>Alat Dipinjam:</b> {borrowedInventory} Unit</p>
                    <p><b>Kondisi Bermasalah:</b> {conditionCounts['Rusak Ringan'] + conditionCounts['Rusak Berat']} Unit</p>
                  </div>
                </div>

                {/* Pembuka */}
                <p className="text-xs text-slate-700 mb-4 justify-between leading-relaxed">
                  Berdasarkan pemantauan real-time sistem database inventaris UKM Musik Nutasi Universitas, berikut dilampirkan tabel data kondisi, peruntukan, dan daftar peminjaman instrumen yang bersifat valid dan mutakhir untuk keperluan pelaporan atau audit berkala organisasi.
                </p>

                {/* Table */}
                <table className="w-full text-left text-xs border-collapse border border-slate-300 mb-6">
                  <thead>
                    <tr className="bg-slate-100 text-slate-800 font-bold border-b border-slate-300">
                      <th className="p-2 border border-slate-300 w-12 text-center">ID</th>
                      <th className="p-2 border border-slate-300">Nama Instrumen / Brand</th>
                      <th className="p-2 border border-slate-300">Tipe</th>
                      <th className="p-2 border border-slate-300 text-center">Kondisi</th>
                      <th className="p-2 border border-slate-300 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {inventory
                      .filter(item => {
                        if (reportFormat === 'borrowed') return item.status === 'Dipinjam';
                        if (reportFormat === 'damaged') return item.condition !== 'Baik';
                        return true;
                      })
                      .map((item, index) => (
                        <tr key={item.id} className="border-b border-slate-300">
                          <td className="p-2 border border-slate-300 text-center text-slate-500">{index + 1}</td>
                          <td className="p-2 border border-slate-300 font-semibold">{item.name} <span className="text-slate-500 font-normal">({item.brand})</span></td>
                          <td className="p-2 border border-slate-300">{item.type}</td>
                          <td className="p-2 border border-slate-300 text-center font-medium">
                            <span className={
                              item.condition === 'Baik' ? 'text-emerald-700' :
                              item.condition === 'Rusak Ringan' ? 'text-amber-700' : 'text-rose-700'
                            }>
                              {item.condition}
                            </span>
                          </td>
                          <td className="p-2 border border-slate-300 text-center">
                            <span className={
                              item.status === 'Tersedia' ? 'text-emerald-700' :
                              item.status === 'Dipinjam' ? 'text-purple-700' : 'text-slate-600 font-semibold'
                            }>
                              {item.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>

                {/* Summary of active loans if applicable */}
                <h4 className="text-sm font-bold mb-2">Adendum I: Peminjam Aktif / Masa Tanggung Jawab</h4>
                <table className="w-full text-left text-xs border-collapse border border-slate-300 mb-12">
                  <thead>
                    <tr className="bg-slate-100 text-slate-800 font-bold border-b border-slate-300">
                      <th className="p-2 border border-slate-300">Nama Alat</th>
                      <th className="p-2 border border-slate-300">Nama Peminjam / NIM</th>
                      <th className="p-2 border border-slate-300 text-center">Tgl Pinjam</th>
                      <th className="p-2 border border-slate-300 text-center">Tenggat</th>
                      <th className="p-2 border border-slate-300 text-center">Ket.</th>
                    </tr>
                  </thead>
                  <tbody>
                    {borrowingLogs
                      .filter(log => log.status === 'Aktif' || log.status === 'Terlambat')
                      .map((log) => (
                        <tr key={log.id} className="border-b border-slate-300">
                          <td className="p-2 border border-slate-300 font-semibold">{log.inventoryName}</td>
                          <td className="p-2 border border-slate-300">{log.borrowerName} ({log.borrowerNim})</td>
                          <td className="p-2 border border-slate-300 text-center">{log.borrowDate}</td>
                          <td className="p-2 border border-slate-300 text-center font-bold text-rose-700">{log.returnDeadline}</td>
                          <td className="p-2 border border-slate-300 text-center uppercase tracking-widest text-[10px] font-bold">
                            {log.status === 'Terlambat' ? '⚠️ Terlambat' : 'Aktif'}
                          </td>
                        </tr>
                      ))}
                    {borrowingLogs.filter(log => log.status === 'Aktif' || log.status === 'Terlambat').length === 0 && (
                      <tr>
                        <td colSpan={5} className="p-3 text-center border border-slate-300 text-slate-400">Tidak ada peminjaman aktif tercatat saat ini.</td>
                      </tr>
                    )}
                  </tbody>
                </table>

                {/* Tanda Tangan */}
                <div className="flex justify-between text-xs mt-12">
                  <div className="w-1/3 text-center">
                    <p>Mengetahui,</p>
                    <p className="font-bold mt-16 underline">Budi Hartono</p>
                    <p className="text-slate-500">Ketua Umum UKM Nutasi</p>
                  </div>
                  <div className="w-1/3 text-center">
                    <p>Penyusun,</p>
                    <p className="font-bold mt-16 underline">Kevin Khanaya</p>
                    <p className="text-slate-500">Sekretaris UKM Nutasi</p>
                  </div>
                </div>

              </div>
            </div>

            {/* Footer buttons */}
            <div className="p-4 bg-white border-t border-slate-200 flex justify-end gap-3 text-sm font-semibold">
              <button 
                id="cancel-report-btn"
                onClick={() => setShowReportModal(false)}
                className="px-4 py-2 border border-slate-200 text-slate-700 hover:bg-slate-50 rounded-lg"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
