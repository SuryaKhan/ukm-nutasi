import React, { useState } from 'react';
import { Member } from '../types';
import { 
  Users, 
  Search, 
  Filter, 
  Plus, 
  Edit3, 
  Trash2, 
  Phone, 
  Mail, 
  Calendar, 
  BookOpen, 
  CheckCircle,
  X 
} from 'lucide-react';

interface MembersViewProps {
  members: Member[];
  addMember: (member: Omit<Member, 'id'>) => void;
  updateMember: (updated: Member) => void;
  deleteMember: (id: string) => void;
}

export default function MembersView({
  members,
  addMember,
  updateMember,
  deleteMember
}: MembersViewProps) {
  // --- UI states ---
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingMember, setEditingMember] = useState<Member | null>(null);
  
  // Search & Filters
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [instrumentFilter, setInstrumentFilter] = useState('all');

  // Form inputs
  const [name, setName] = useState('');
  const [nim, setNim] = useState('');
  const [role, setRole] = useState<Member['role']>('Anggota Aktif');
  const [instrument, setInstrument] = useState('Gitar');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [joinedDate, setJoinedDate] = useState('2026-06-02');
  const [status, setStatus] = useState<Member['status']>('Aktif');

  // Open Form for edit
  const startEdit = (member: Member) => {
    setEditingMember(member);
    setName(member.name);
    setNim(member.nim);
    setRole(member.role);
    setInstrument(member.instrument);
    setPhone(member.phone);
    setEmail(member.email);
    setJoinedDate(member.joinedDate);
    setStatus(member.status);
    setShowAddForm(true);
  };

  const resetForm = () => {
    setName('');
    setNim('');
    setRole('Anggota Aktif');
    setInstrument('Gitar');
    setPhone('');
    setEmail('');
    setJoinedDate('2026-06-02');
    setStatus('Aktif');
    setEditingMember(null);
    setShowAddForm(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !nim || !phone || !email) {
      alert('Harap lengkapi nama lengkap, NIM, nomor HP, dan email!');
      return;
    }

    if (editingMember) {
      updateMember({
        id: editingMember.id,
        name,
        nim,
        role,
        instrument,
        phone,
        email,
        joinedDate,
        status
      });
    } else {
      addMember({
        name,
        nim,
        role,
        instrument,
        phone,
        email,
        joinedDate,
        status
      });
    }

    resetForm();
  };

  // Extract unique instruments for filter list
  const uniqueInstruments = Array.from(new Set(members.map(m => m.instrument)));

  // Filter and search logic
  const filteredMembers = members.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(search.toLowerCase()) || 
                          member.nim.includes(search);
    const matchesRole = roleFilter === 'all' || member.role === roleFilter;
    const matchesInstrument = instrumentFilter === 'all' || member.instrument === instrumentFilter;

    return matchesSearch && matchesRole && matchesInstrument;
  });

  return (
    <div className="space-y-6">
      {/* Upper header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Profil & Keanggotaan UKM</h1>
          <p className="text-sm text-slate-500">Database identitas anggota, kepengurusan, instrumen utama, dan riwayat bergabung</p>
        </div>
        <button 
          id="btn-trigger-add-member"
          onClick={() => {
            resetForm();
            setShowAddForm(true);
          }}
          className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 transition font-semibold text-slate-950 text-sm rounded-lg flex items-center justify-center gap-2 shadow-xs"
        >
          <Plus className="w-4 h-4 text-slate-950" />
          Registrasi Anggota Baru
        </button>
      </div>

      {/* Member Edit/Add form modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-xl w-full max-w-lg shadow-xl border border-slate-200 overflow-hidden">
            {/* Header */}
            <div className="bg-slate-900 text-white p-5 flex justify-between items-center">
              <h3 className="font-bold text-lg">
                {editingMember ? 'Ubah Profil Anggota' : 'Registrasi Anggota Baru'}
              </h3>
              <button onClick={resetForm} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div className="space-y-0.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Nama Lengkap <span className="text-rose-500">*</span></label>
                <input 
                  type="text" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Misal: Kevin Khanaya"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-0.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">NIM (Student ID) <span className="text-rose-500">*</span></label>
                  <input 
                    type="text" 
                    value={nim} 
                    onChange={(e) => setNim(e.target.value)}
                    placeholder="Contoh: 2105551020"
                    maxLength={10}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-emerald-500"
                  />
                </div>

                <div className="space-y-0.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Keahlian Instrumen</label>
                  <select 
                    value={instrument} 
                    onChange={(e) => setInstrument(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-emerald-500"
                  >
                    <option value="Gitar">Gitar</option>
                    <option value="Bass">Bass</option>
                    <option value="Keyboard">Keyboard</option>
                    <option value="Drum">Drum</option>
                    <option value="Vokal">Vokal</option>
                    <option value="Suling / Tiup">Suling / Tiup</option>
                    <option value="Sound System">Biola / Gesek</option>
                    <option value="Asesoris">Asesoris (Perkusi)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-0.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Struktur Organisasi</label>
                  <select 
                    value={role} 
                    onChange={(e: any) => setRole(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-emerald-500"
                  >
                    <option value="Ketua">Ketua Umum</option>
                    <option value="Wakil Ketua">Wakil Ketua</option>
                    <option value="Sekretaris">Sekretaris</option>
                    <option value="Bendahara">Bendahara</option>
                    <option value="Anggota Aktif">Anggota Aktif</option>
                    <option value="Alumni">Alumni</option>
                  </select>
                </div>

                <div className="space-y-0.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Tanggal Bergabung</label>
                  <input 
                    type="date" 
                    value={joinedDate} 
                    onChange={(e) => setJoinedDate(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-0.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Nomor HP / WA <span className="text-rose-500">*</span></label>
                  <input 
                    type="tel" 
                    value={phone} 
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Misal: 081234..."
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-emerald-500"
                  />
                </div>

                <div className="space-y-0.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Email Kampus <span className="text-rose-500">*</span></label>
                  <input 
                    type="email" 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="budi.h@student.univ..."
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-emerald-500"
                  />
                </div>
              </div>

              <div className="space-y-0.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider font-bold">Status Keanggotaan</label>
                <div className="flex gap-4 pt-1">
                  <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                    <input 
                      type="radio" 
                      name="status" 
                      value="Aktif" 
                      checked={status === 'Aktif'}
                      onChange={() => setStatus('Aktif')}
                      className="accent-emerald-500 text-emerald-500"
                    />
                    Aktif
                  </label>
                  <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                    <input 
                      type="radio" 
                      name="status" 
                      value="Non-Aktif" 
                      checked={status === 'Non-Aktif'}
                      onChange={() => setStatus('Non-Aktif')}
                      className="accent-emerald-500 text-emerald-500"
                    />
                    Non-Aktif
                  </label>
                </div>
              </div>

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
                  {editingMember ? 'Simpan Perubahan' : 'Registrasi Profil'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Database Container */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        
        {/* Search and Filters Strip */}
        <div className="p-4 border-b border-slate-200/60 bg-slate-50/50 flex flex-col md:flex-row gap-4 items-center">
          
          {/* Search bar */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
            <input 
              id="search-member-input"
              type="text" 
              placeholder="Cari nama atau NIM..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-700 placeholder-slate-400 focus:outline-emerald-500"
            />
          </div>

          <div className="flex flex-wrap gap-2 w-full md:w-auto md:ml-auto">
            {/* Filter 1: Role */}
            <div className="flex items-center gap-1.5 bg-white border border-slate-200 px-2.5 py-1.5 rounded-lg">
              <span className="text-[10px] uppercase font-bold text-slate-400">Jabatan:</span>
              <select 
                value={roleFilter} 
                onChange={(e) => setRoleFilter(e.target.value)}
                className="bg-transparent border-none text-xs font-semibold text-slate-650 focus:outline-none"
              >
                <option value="all">Semua Jabatan</option>
                <option value="Ketua">Ketua</option>
                <option value="Sekretaris">Sekretaris</option>
                <option value="Bendahara">Bendahara</option>
                <option value="Anggota Aktif">Anggota Aktif</option>
                <option value="Alumni">Alumni</option>
              </select>
            </div>

            {/* Filter 2: Instrument */}
            <div className="flex items-center gap-1.5 bg-white border border-slate-200 px-2.5 py-1.5 rounded-lg">
              <span className="text-[10px] uppercase font-bold text-slate-400">Instrumen:</span>
              <select 
                value={instrumentFilter} 
                onChange={(e) => setInstrumentFilter(e.target.value)}
                className="bg-transparent border-none text-xs font-semibold text-slate-650 focus:outline-none"
              >
                <option value="all">Semua Instrumen</option>
                {uniqueInstruments.map(inst => (
                  <option key={inst} value={inst}>{inst}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Members Grid Cards or Table */}
        {filteredMembers.length === 0 ? (
          <div className="py-16 text-center text-slate-400 space-y-2">
            <Users className="w-12 h-12 mx-auto text-slate-300 stroke-[1.5]" />
            <p className="text-sm">Anggota tidak ditemukan. Coba ubah pencarian atau filter Anda.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 divide-y md:divide-y-0 divide-slate-150 border-t border-slate-100 bg-slate-50/20 p-5 gap-4">
            {filteredMembers.map((member) => (
              <div 
                key={member.id} 
                className="bg-white p-5 rounded-xl border border-slate-200/70 shadow-xs hover:border-slate-300 transition flex flex-col justify-between"
              >
                <div className="space-y-3">
                  {/* Card head: Badge role */}
                  <div className="flex justify-between items-start">
                    <span className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full ${
                      member.role === 'Ketua' ? 'bg-amber-50 text-amber-700 border border-amber-100' :
                      member.role === 'Sekretaris' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                      member.role === 'Bendahara' ? 'bg-indigo-50 text-indigo-700 border border-indigo-100' :
                      member.role === 'Alumni' ? 'bg-slate-50 text-slate-500 border border-slate-150' :
                      'bg-slate-50 text-slate-700 border border-slate-150'
                    }`}>
                      {member.role === 'Ketua' ? 'Ketua Umum' : member.role}
                    </span>

                    <span className={`inline-flex items-center gap-1 font-semibold text-[10px] uppercase px-2 py-0.5 rounded-full ${
                      member.status === 'Aktif' 
                        ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' 
                        : 'bg-rose-50 text-rose-600 border border-rose-100'
                    }`}>
                      <CheckCircle className="w-3 h-3" />
                      {member.status}
                    </span>
                  </div>

                  {/* Main Profile Info */}
                  <div className="space-y-0.5">
                    <h3 className="font-bold text-slate-800 text-lg tracking-tight leading-snug">{member.name}</h3>
                    <p className="text-xs text-slate-400 font-medium">NIM {member.nim} </p>
                  </div>

                  {/* Skills skill & registration */}
                  <div className="pt-2 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-600 font-medium border-t border-slate-100/70">
                    <span className="flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5 text-slate-400" />
                      Fokus: <b className="text-slate-700">{member.instrument}</b>
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      Join: {member.joinedDate}
                    </span>
                  </div>

                  {/* Phone & Email contacts */}
                  <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100/70 text-xs space-y-1.5 text-slate-600 font-medium">
                    <a href={`tel:${member.phone}`} className="flex items-center gap-2 hover:text-emerald-600">
                      <Phone className="w-3.5 h-3.5 text-slate-400" />
                      {member.phone}
                    </a>
                    <a href={`mailto:${member.email}`} className="flex items-center gap-2 hover:text-emerald-600 truncate">
                      <Mail className="w-3.5 h-3.5 text-slate-400" />
                      {member.email}
                    </a>
                  </div>
                </div>

                {/* Sub Action panel */}
                <div className="pt-4 border-t border-slate-100/70 flex justify-end gap-2 mt-4">
                  <button
                    onClick={() => startEdit(member)}
                    className="p-1 px-3 border border-slate-200 hover:bg-slate-50 active:bg-slate-100 text-xs text-slate-700 font-semibold rounded-md flex items-center gap-1 transition"
                  >
                    <Edit3 className="w-3.5 h-3.5 text-slate-400" />
                    Ubah
                  </button>
                  <button
                    onClick={() => {
                      if (confirm(`Yakin ingin menghapus keanggotaan "${member.name}"?`)) {
                        deleteMember(member.id);
                      }
                    }}
                    className="p-1 px-1.5 border border-rose-200 hover:bg-rose-50 hover:border-rose-300 text-rose-600 rounded-md transition"
                    title="Hapus Profil"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
