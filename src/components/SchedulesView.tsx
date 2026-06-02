import React, { useState } from 'react';
import { Schedule } from '../types';
import { 
  Calendar, 
  MapPin, 
  Clock, 
  Plus, 
  FileText, 
  Trash2, 
  CheckCircle, 
  X, 
  Edit3,
  CalendarCheck2,
  ListFilter
} from 'lucide-react';

interface SchedulesViewProps {
  schedules: Schedule[];
  addSchedule: (sched: Omit<Schedule, 'id'>) => void;
  updateSchedule: (updated: Schedule) => void;
  deleteSchedule: (id: string) => void;
}

export default function SchedulesView({
  schedules,
  addSchedule,
  updateSchedule,
  deleteSchedule
}: SchedulesViewProps) {
  // --- UI state ---
  const [showAddForm, setShowAddForm] = useState(false);
  const [filterType, setFilterType] = useState<string>('all');
  const [editingSchedule, setEditingSchedule] = useState<Schedule | null>(null);

  // Form states (Add / Edit)
  const [title, setTitle] = useState('');
  const [type, setType] = useState<Schedule['type']>('Latihan Rutin');
  const [dateTime, setDateTime] = useState('2026-06-02T16:00');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<Schedule['status']>('Akan Datang');

  // Load edit fields
  const startEdit = (sched: Schedule) => {
    setEditingSchedule(sched);
    setTitle(sched.title);
    setType(sched.type);
    setDateTime(sched.dateTime);
    setLocation(sched.location);
    setDescription(sched.description);
    setStatus(sched.status);
    setShowAddForm(true);
  };

  // Reset form
  const resetForm = () => {
    setTitle('');
    setType('Latihan Rutin');
    setDateTime('2026-06-02T16:00');
    setLocation('');
    setDescription('');
    setStatus('Akan Datang');
    setEditingSchedule(null);
    setShowAddForm(false);
  };

  // Submit form
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !dateTime || !location) {
      alert('Harap isi judul, tanggal & waktu, serta lokasi latihan!');
      return;
    }

    if (editingSchedule) {
      // Update
      updateSchedule({
        id: editingSchedule.id,
        title,
        type,
        dateTime,
        location,
        description,
        status
      });
    } else {
      // Add
      addSchedule({
        title,
        type,
        dateTime,
        location,
        description,
        status: 'Akan Datang'
      });
    }

    resetForm();
  };

  // Toggle status completed quick action
  const markSelesai = (sched: Schedule) => {
    updateSchedule({
      ...sched,
      status: 'Selesai'
    });
  };

  // Filters calculation
  const filteredSchedules = schedules.filter(s => {
    if (filterType === 'all') return true;
    return s.type === filterType;
  });

  // Sorting: upcoming first, finished later
  const sortedSchedules = [...filteredSchedules].sort((a, b) => {
    if (a.status === 'Akan Datang' && b.status !== 'Akan Datang') return -1;
    if (a.status !== 'Akan Datang' && b.status === 'Akan Datang') return 1;
    return new Date(b.dateTime).getTime() - new Date(a.dateTime).getTime();
  });

  return (
    <div className="space-y-6">
      {/* Title & Top Action Bar */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Jadwal Kegiatan & Latihan</h1>
          <p className="text-sm text-slate-500">Formulasi, registrasi jadwal latihan berkala, rapat internal, dan manggung</p>
        </div>
        <button 
          id="btn-trigger-add-schedule"
          onClick={() => {
            resetForm();
            setShowAddForm(true);
          }}
          className="px-4 py-2 bg-emerald-500 hover:bg-emerald-650 active:bg-emerald-700 transition text-slate-900 border border-emerald-400 font-semibold text-sm rounded-lg flex items-center justify-center gap-2 shadow-xs"
        >
          <Plus className="w-4 h-4 text-slate-900 font-bold" />
          Tambah Agenda Baru
        </button>
      </div>

      {/* Quick Add / Edit Form Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-xl w-full max-w-lg shadow-xl border border-slate-200 overflow-hidden">
            {/* Form Header */}
            <div className="bg-slate-900 text-white p-5 flex justify-between items-center">
              <h3 className="font-bold text-lg">
                {editingSchedule ? 'Ubah Informasi Agenda' : 'Registrasi Agenda Baru'}
              </h3>
              <button onClick={resetForm} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Judul Agenda <span className="text-rose-500">*</span></label>
                <input 
                  id="agenda-title"
                  type="text" 
                  value={title} 
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Misal: Latihan Ketukan & Tempo Bersama"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Kategori Agenda</label>
                  <select 
                    value={type} 
                    onChange={(e: any) => setType(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-emerald-500"
                  >
                    <option value="Latihan Rutin">Latihan Rutin</option>
                    <option value="Latihan Bersama">Latihan Bersama</option>
                    <option value="Rapat Pengurus">Rapat Pengurus</option>
                    <option value="Event / Manggung">Event / Manggung</option>
                    <option value="Evaluasi">Evaluasi</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Waktu Mulai <span className="text-rose-500">*</span></label>
                  <input 
                    type="datetime-local" 
                    value={dateTime} 
                    onChange={(e) => setDateTime(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-emerald-500"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Lokasi / Studio <span className="text-rose-500">*</span></label>
                <input 
                  type="text" 
                  value={location} 
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Misal: Studio Musik Lt. 3"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-emerald-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Keterangan / Rundown</label>
                <textarea 
                  value={description} 
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Deskripsikan list lagu yang akan dibawakan atau fokus bahasan rapat..."
                  rows={3}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-emerald-500"
                />
              </div>

              {editingSchedule && (
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Status Agenda</label>
                  <select 
                    value={status} 
                    onChange={(e: any) => setStatus(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-emerald-500"
                  >
                    <option value="Akan Datang">Akan Datang</option>
                    <option value="Sedang Berlangsung">Sedang Berlangsung</option>
                    <option value="Selesai">Selesai</option>
                    <option value="Dibatalkan">Dibatalkan</option>
                  </select>
                </div>
              )}

              {/* Action Buttons */}
              <div className="pt-3 border-t border-slate-100 flex justify-end gap-2 text-sm font-semibold">
                <button 
                  type="button" 
                  onClick={resetForm}
                  className="px-4 py-2 border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-50 transition"
                >
                  Kembali
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 bg-emerald-500 text-slate-950 font-bold rounded-lg hover:bg-emerald-600 transition"
                >
                  {editingSchedule ? 'Simpan Perubahan' : 'Daftarkan Jadwal'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Main filter & List Panel */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        
        {/* Filter Section */}
        <div className="p-4 bg-slate-50 border-b border-slate-200/65 flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
          <div className="flex items-center gap-2">
            <ListFilter className="w-4 h-4 text-slate-500" />
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Filter Kategori:</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'all', label: 'Semu Agenda' },
              { id: 'Latihan Rutin', label: 'Latihan Rutin' },
              { id: 'Latihan Bersama', label: 'Latihan Bersama' },
              { id: 'Rapat Pengurus', label: 'Rapat Pengurus' },
              { id: 'Event / Manggung', label: 'Event / Manggung' },
              { id: 'Evaluasi', label: 'Evaluasi' }
            ].map(btn => (
              <button
                key={btn.id}
                onClick={() => setFilterType(btn.id)}
                className={`px-3 py-1 text-xs font-medium rounded-full transition ${
                  filterType === btn.id 
                    ? 'bg-slate-800 text-white shadow-xs' 
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Schedule List */}
        {sortedSchedules.length === 0 ? (
          <div className="py-16 text-center text-slate-400 space-y-2">
            <Calendar className="w-12 h-12 mx-auto text-slate-300 stroke-[1.5]" />
            <p className="text-sm">Tidak ada agenda kerja yang sesuai filter kategori ini.</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {sortedSchedules.map((sched) => {
              // Format beautiful dates
              const eventDate = new Date(sched.dateTime);
              const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
              const dateDay = eventDate.getDate();
              const dateMonth = months[eventDate.getMonth()];
              const dateYear = eventDate.getFullYear();
              const timeString = sched.dateTime.split('T')[1] || '08:00';

              const isFinished = sched.status === 'Selesai';
              const isToday = sched.dateTime.startsWith('2026-06-02');

              return (
                <div 
                  key={sched.id} 
                  className={`p-5 flex flex-col md:flex-row gap-5 items-start md:items-center justify-between transition ${
                    isFinished ? 'bg-slate-50/50 opacity-75' : isToday ? 'bg-emerald-50/20' : 'hover:bg-slate-50/20'
                  }`}
                >
                  {/* Calendar Badge */}
                  <div className="flex gap-4 items-center">
                    <div className={`w-14 h-14 shrink-0 rounded-xl flex flex-col items-center justify-center border font-semibold ${
                      isFinished 
                        ? 'bg-slate-100 text-slate-500 border-slate-200' 
                        : isToday
                          ? 'bg-emerald-500 text-white border-emerald-500 shadow-xs'
                          : 'bg-white text-slate-800 border-slate-200'
                    }`}>
                      <span className="text-[10px] uppercase tracking-wider font-bold">
                        {dateMonth}
                      </span>
                      <span className="text-lg font-bold leading-none">
                        {dateDay}
                      </span>
                    </div>

                    {/* Schedule Card text */}
                    <div className="space-y-1">
                      <div className="flex flex-wrap gap-2 items-center">
                        <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border ${
                          sched.type === 'Latihan Rutin' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                          sched.type === 'Latihan Bersama' ? 'bg-indigo-50 text-indigo-700 border-indigo-100' :
                          sched.type === 'Rapat Pengurus' ? 'bg-amber-50 text-amber-700 border-amber-100' :
                          sched.type === 'Event / Manggung' ? 'bg-purple-50 text-purple-700 border-purple-100' :
                          'bg-rose-50 text-rose-700 border-rose-100'
                        }`}>
                          {sched.type}
                        </span>

                        {isToday && (
                          <span className="bg-red-500 text-white text-[9px] font-black uppercase px-1.5 py-0.5 rounded-sm animate-pulse tracking-wide">
                            HARI INI
                          </span>
                        )}

                        <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                          sched.status === 'Selesai' ? 'bg-slate-100 text-slate-500' :
                          sched.status === 'Sedang Berlangsung' ? 'bg-blue-100 text-blue-800 border border-blue-200' :
                          sched.status === 'Dibatalkan' ? 'bg-rose-100 text-rose-700 border border-rose-250' :
                          'bg-emerald-100 text-emerald-800 border border-emerald-200'
                        }`}>
                          {sched.status}
                        </span>
                      </div>

                      <h3 className={`font-semibold md:text-lg ${isFinished ? 'line-through text-slate-500' : 'text-slate-900'}`}>
                        {sched.title}
                      </h3>

                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500 font-medium">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          Jam {timeString} WIB
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" />
                          {sched.location}
                        </span>
                      </div>

                      {sched.description && (
                        <p className="text-xs text-slate-500 mt-1.5 leading-relaxed max-w-2xl bg-slate-50 p-2 rounded-lg border border-slate-100 border-dashed">
                          {sched.description}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Secretary Actions */}
                  <div className="flex gap-2 w-full md:w-auto justify-end border-t border-slate-100 pt-3 md:border-none md:pt-0">
                    {!isFinished && sched.status !== 'Dibatalkan' && (
                      <button
                        onClick={() => markSelesai(sched)}
                        className="px-3 py-1.5 text-xs font-semibold text-emerald-700 border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 active:bg-emerald-150 rounded-lg flex items-center gap-1 cursor-pointer transition shadow-xs"
                        title="Tandai Agenda Selesai"
                      >
                        <CalendarCheck2 className="w-3.5 h-3.5 text-emerald-600" />
                        Selesai ✓
                      </button>
                    )}
                    <button
                      onClick={() => startEdit(sched)}
                      className="p-1.5 border border-slate-200 hover:bg-slate-100 text-slate-600 rounded-lg transition"
                      title="Ubah Agenda"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`Yakin ingin menghapus agenda "${sched.title}"?`)) {
                          deleteSchedule(sched.id);
                        }
                      }}
                      className="p-1.5 border border-rose-200 hover:bg-rose-50 text-rose-600 rounded-lg transition"
                      title="Hapus Agenda"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
}
