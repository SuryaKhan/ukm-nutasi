import React, { useState } from 'react';
import { Member, InventoryItem, BorrowingLog } from '../types';
import { 
  Music, 
  Plus, 
  Trash2, 
  Edit3, 
  ClipboardCheck, 
  BookOpen, 
  CheckCircle, 
  AlertTriangle, 
  X, 
  Search, 
  CornerDownLeft, 
  Clock, 
  Check, 
  UserPlus
} from 'lucide-react';

interface InventoryViewProps {
  inventory: InventoryItem[];
  members: Member[];
  borrowingLogs: BorrowingLog[];
  addInventoryItem: (item: Omit<InventoryItem, 'id' | 'status'>) => void;
  updateInventoryItem: (updated: InventoryItem) => void;
  deleteInventoryItem: (id: string) => void;
  borrowItem: (log: Omit<BorrowingLog, 'id' | 'borrowDate' | 'returnDate' | 'status'>) => void;
  returnItem: (logId: string, notes?: string) => void;
}

export default function InventoryView({
  inventory,
  members,
  borrowingLogs,
  addInventoryItem,
  updateInventoryItem,
  deleteInventoryItem,
  borrowItem,
  returnItem
}: InventoryViewProps) {
  // --- UI states ---
  const [activeTab, setActiveTab] = useState<'inventory' | 'loans'>('inventory');
  
  // Instrument Form Modals
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingItem, setEditingItem] = useState<InventoryItem | null>(null);

  // Borrow Form Modal
  const [showBorrowForm, setShowBorrowForm] = useState(false);
  const [borrowingTarget, setBorrowingTarget] = useState<InventoryItem | null>(null);

  // Return Item Notes Modal
  const [showReturnForm, setShowReturnForm] = useState(false);
  const [returningLogTarget, setReturningLogTarget] = useState<BorrowingLog | null>(null);

  // --- FORM INPUTS (INVENTORY) ---
  const [itemName, setItemName] = useState('');
  const [brand, setBrand] = useState('');
  const [type, setType] = useState('Elektrik');
  const [condition, setCondition] = useState<InventoryItem['condition']>('Baik');

  // --- FORM INPUTS (BORROW) ---
  const [selectedMemberId, setSelectedMemberId] = useState('');
  const [borrowerName, setBorrowerName] = useState('');
  const [borrowerNim, setBorrowerNim] = useState('');
  const [borrowerPhone, setBorrowerPhone] = useState('');
  // Set default deadline: 7 days from now (2026-06-09)
  const [returnDeadline, setReturnDeadline] = useState('2026-06-09');
  const [borrowNotes, setBorrowNotes] = useState('');

  // --- FORM INPUTS (RETURN) ---
  const [returnNotes, setReturnNotes] = useState('Dikembalikan dalam kondisi baik dan lengkap.');

  // --- SEARCH & FILTERS ---
  const [searchInv, setSearchInv] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Load Inventory Edit Form
  const startEditInventory = (item: InventoryItem) => {
    setEditingItem(item);
    setItemName(item.name);
    setBrand(item.brand);
    setType(item.type);
    setCondition(item.condition);
    setShowAddForm(true);
  };

  // Reset Inventory Form
  const resetInventoryForm = () => {
    setItemName('');
    setBrand('');
    setType('Elektrik');
    setCondition('Baik');
    setEditingItem(null);
    setShowAddForm(false);
  };

  // Submit Inventory Form
  const handleSubmitInventory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!itemName || !brand) {
      alert('Harap lengkapi nama alat dan merknya!');
      return;
    }

    if (editingItem) {
      updateInventoryItem({
        ...editingItem,
        name: itemName,
        brand,
        type,
        condition
      });
    } else {
      addInventoryItem({
        name: itemName,
        brand,
        type,
        condition,
        registeredDate: '2026-06-02'
      });
    }

    resetInventoryForm();
  };

  // Trigger Borrow modal for an instrument
  const startBorrowFlow = (item: InventoryItem) => {
    setBorrowingTarget(item);
    setSelectedMemberId('');
    setBorrowerName('');
    setBorrowerNim('');
    setBorrowerPhone('');
    setBorrowNotes('');
    setShowBorrowForm(true);
  };

  // Autocomplete borrowing inputs based on member select
  const handleMemberSelect = (memberId: string) => {
    setSelectedMemberId(memberId);
    if (!memberId) {
      setBorrowerName('');
      setBorrowerNim('');
      setBorrowerPhone('');
      return;
    }

    const member = members.find(m => m.id === memberId);
    if (member) {
      setBorrowerName(member.name);
      setBorrowerNim(member.nim);
      setBorrowerPhone(member.phone);
    }
  };

  // Submit Borrowing Log
  const handleSubmitBorrow = (e: React.FormEvent) => {
    e.preventDefault();
    if (!borrowerName || !borrowerNim || !borrowerPhone) {
      alert('Harap masukkan data identitas peminjam secara lengkap!');
      return;
    }

    if (!borrowingTarget) return;

    borrowItem({
      inventoryId: borrowingTarget.id,
      inventoryName: borrowingTarget.name,
      borrowerName,
      borrowerNim,
      borrowerPhone,
      returnDeadline,
      notes: borrowNotes
    });

    setShowBorrowForm(false);
    setBorrowingTarget(null);
  };

  // Trigger Return Modal
  const startReturnFlow = (log: BorrowingLog) => {
    setReturningLogTarget(log);
    setReturnNotes('Konfirmasi alat telah kembali dengan aman dan telah divalidasi oleh sekretaris.');
    setShowReturnForm(true);
  };

  // Confirm returning item
  const confirmReturn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!returningLogTarget) return;

    returnItem(returningLogTarget.id, returnNotes);
    setShowReturnForm(false);
    setReturningLogTarget(null);
  };

  // Filter Inventory list
  const filteredInventory = inventory.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchInv.toLowerCase()) || 
                          item.brand.toLowerCase().includes(searchInv.toLowerCase());
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Title block */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Manajemen Inventaris & Peminjaman</h1>
          <p className="text-sm text-slate-500">Katalog alat musik UKM, pelacakan sirkulasi, log pengembalian, dan pencatatan kondisi fisik</p>
        </div>
        <div className="flex gap-2">
          {activeTab === 'inventory' && (
            <button 
              id="btn-add-inventory"
              onClick={() => {
                resetInventoryForm();
                setShowAddForm(true);
              }}
              className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 font-semibold text-slate-950 text-sm rounded-lg flex items-center justify-center gap-2 shadow-xs"
            >
              <Plus className="w-4 h-4 text-slate-950" />
              Tambah Alat Baru
            </button>
          )}
        </div>
      </div>

      {/* Double Tab Switcher */}
      <div className="flex border-b border-slate-200">
        <button
          onClick={() => setActiveTab('inventory')}
          className={`px-5 py-3 text-sm font-semibold border-b-2 transition ${
            activeTab === 'inventory' 
              ? 'border-emerald-500 text-slate-800' 
              : 'border-transparent text-slate-400 hover:text-slate-650'
          }`}
        >
          Daftar Alat (Gudang UKM)
        </button>
        <button
          onClick={() => setActiveTab('loans')}
          className={`px-5 py-3 text-sm font-semibold border-b-2 transition ${
            activeTab === 'loans' 
              ? 'border-emerald-500 text-slate-800' 
              : 'border-transparent text-slate-400 hover:text-slate-650'
          }`}
        >
          Sirkulasi Peminjaman ({borrowingLogs.filter(b => b.status === 'Aktif' || b.status === 'Terlambat').length} Aktif)
        </button>
      </div>

      {/* VIEW SECTION A: INVENTORY LIST */}
      {activeTab === 'inventory' && (
        <div className="space-y-4">
          {/* Controls Strip */}
          <div className="p-4 bg-white border border-slate-200 rounded-xl flex flex-col md:flex-row gap-4 items-center shadow-xs">
            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
              <input 
                id="search-inventory-input"
                type="text" 
                placeholder="Cari alat (Fender, Drum, Roland...)"
                value={searchInv}
                onChange={(e) => setSearchInv(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 focus:outline-emerald-500"
              />
            </div>

            {/* Filter status */}
            <div className="flex items-center gap-1.5 ml-auto w-full md:w-auto bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-200">
              <span className="text-[10px] uppercase font-bold text-slate-450">Filter Status:</span>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-transparent border-none text-xs font-bold text-slate-650 focus:outline-none"
              >
                <option value="all">Semua Status</option>
                <option value="Tersedia">Tersedia (Ready)</option>
                <option value="Dipinjam">Dipinjam</option>
                <option value="Perawatan">Dalam Perawatan (Service)</option>
              </select>
            </div>
          </div>

          {/* Grid cards of instruments */}
          {filteredInventory.length === 0 ? (
            <div className="py-16 text-center text-slate-450 bg-white rounded-xl border border-slate-200 space-y-2 shadow-xs">
              <Music className="w-12 h-12 mx-auto text-slate-300 stroke-[1.5]" />
              <p className="text-sm">Instrumen musik tidak terdaftar atau tidak sesuai kriteria filter.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {filteredInventory.map((item) => {
                const isAvailable = item.status === 'Tersedia';
                const isBorrowed = item.status === 'Dipinjam';
                const isUnderMaintenance = item.status === 'Perawatan';

                return (
                  <div 
                    key={item.id} 
                    className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs flex flex-col justify-between hover:border-slate-300 transition"
                  >
                    <div className="space-y-3.5">
                      {/* Top badgies and buttons */}
                      <div className="flex justify-between items-center">
                        <span className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded-full border ${
                          item.type === 'Elektrik' ? 'bg-orange-50 text-orange-700 border-orange-100' :
                          item.type === 'Akustik' ? 'bg-amber-50 text-amber-700 border-amber-100' :
                          item.type === 'Perkusif' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                          'bg-slate-50 text-slate-650 border-slate-150'
                        }`}>
                          {item.type}
                        </span>

                        <span className={`inline-flex items-center gap-1 font-semibold text-[10px] uppercase px-2.5 py-0.5 rounded-full ${
                          isAvailable ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' :
                          isBorrowed ? 'bg-purple-50 text-purple-650 border border-purple-100' :
                          'bg-slate-100 text-slate-600 border border-slate-200'
                        }`}>
                          {item.status === 'Tersedia' ? 'Ready' : item.status}
                        </span>
                      </div>

                      {/* Item Info */}
                      <div>
                        <h4 className="font-bold text-slate-800 text-base leading-snug">{item.name}</h4>
                        <p className="text-xs text-slate-400 font-medium">Merk: {item.brand}</p>
                      </div>

                      {/* Condition badge */}
                      <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-600">
                        <span>Kondisi Fisik:</span>
                        <span className={`flex items-center gap-1 font-bold ${
                          item.condition === 'Baik' ? 'text-emerald-600' : 
                          item.condition === 'Rusak Ringan' ? 'text-amber-600' : 'text-rose-600'
                        }`}>
                          {item.condition === 'Baik' ? <CheckCircle className="w-3.5 h-3.5" /> : <AlertTriangle className="w-3.5 h-3.5" />}
                          {item.condition}
                        </span>
                      </div>
                    </div>

                    {/* Booking / Maintenance actions */}
                    <div className="pt-4 border-t border-slate-100 flex gap-2 mt-4 items-center">
                      {isAvailable && (
                        <button
                          id={`btn-borrow-${item.id}`}
                          onClick={() => startBorrowFlow(item)}
                          className="flex-1 py-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 active:bg-emerald-150 rounded-lg text-xs font-bold flex items-center justify-center gap-1 shadow-2xs transition"
                        >
                          <UserPlus className="w-3.5 h-3.5" />
                          Pinjamkan
                        </button>
                      )}

                      {isBorrowed && (
                        <button
                          onClick={() => {
                            // Find log of this item
                            const log = borrowingLogs.find(l => l.inventoryId === item.id && (l.status === 'Aktif' || l.status === 'Terlambat'));
                            if (log) startReturnFlow(log);
                          }}
                          className="flex-1 py-1.5 bg-purple-50 text-purple-700 hover:bg-purple-100 active:bg-purple-150 rounded-lg text-xs font-bold flex items-center justify-center gap-1 shadow-2xs transition"
                        >
                          <CornerDownLeft className="w-3.5 h-3.5" />
                          Kembalikan Alat
                        </button>
                      )}

                      {isUnderMaintenance && (
                        <span className="flex-1 text-center py-1 bg-slate-150 text-slate-500 rounded text-xs font-medium">
                          Sedang Service ⚒️
                        </span>
                      )}

                      {/* Basic modify buttons */}
                      <button
                        onClick={() => startEditInventory(item)}
                        className="p-1.5 border border-slate-200 hover:bg-slate-50 text-slate-500 rounded-lg transition"
                        title="Ubah info alat"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`Yakin ingin membuang instrumen "${item.name}" dari katalog UKM?`)) {
                            deleteInventoryItem(item.id);
                          }
                        }}
                        className="p-1.5 border border-rose-200 hover:bg-rose-50 text-rose-600 rounded-lg transition"
                        title="Hapus alat"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* VIEW SECTION B: CIRCULATION BORROWING LOGS */}
      {activeTab === 'loans' && (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
          {borrowingLogs.length === 0 ? (
            <div className="py-16 text-center text-slate-450">
              <ClipboardCheck className="w-12 h-12 mx-auto text-slate-300 stroke-[1.5] mb-2" />
              <p className="text-sm">Belum ada riwayat peminjaman instrumen dalam database.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider font-semibold border-b border-slate-150">
                    <th className="p-4">Nama Alat</th>
                    <th className="p-4">Peminjam / NIM</th>
                    <th className="p-4">Tgl Pinjam</th>
                    <th className="p-4">Batas Tenggat</th>
                    <th className="p-4">Selesai Kembali</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-center">Aksi Sekretaris</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {borrowingLogs.map((log) => {
                    const isActive = log.status === 'Aktif';
                    const isOverdue = log.status === 'Terlambat';
                    const isReturned = log.status === 'Sudah Kembali';

                    return (
                      <tr key={log.id} className="hover:bg-slate-50/50 transition duration-150">
                        <td className="p-4 font-semibold text-slate-800">
                          {log.inventoryName}
                        </td>
                        <td className="p-4">
                          <p className="font-bold text-slate-700">{log.borrowerName}</p>
                          <p className="text-[11px] text-slate-400 font-mono">NIM {log.borrowerNim} | {log.borrowerPhone}</p>
                        </td>
                        <td className="p-4 text-slate-600 text-xs font-semibold">{log.borrowDate}</td>
                        <td className="p-4 text-slate-600 text-xs font-bold text-rose-700">{log.returnDeadline}</td>
                        <td className="p-4 text-slate-600 text-xs font-semibold">
                          {log.returnDate ? (
                            <span className="text-emerald-600">{log.returnDate}</span>
                          ) : (
                            <span className="text-slate-350 italic">-</span>
                          )}
                        </td>
                        <td className="p-4">
                          <span className={`inline-flex items-center gap-1 font-semibold px-2 py-0.5 rounded-full text-xs ${
                            isReturned ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' :
                            isOverdue ? 'bg-rose-50 text-rose-600 border border-rose-100 animate-pulse' :
                            'bg-amber-50 text-amber-700 border border-amber-100'
                          }`}>
                            {log.status === 'Sudah Kembali' && <Check className="w-3 h-3" />}
                            {log.status === 'Terlambat' && <Clock className="w-3 h-3" />}
                            {log.status}
                          </span>
                        </td>
                        <td className="p-4 text-center">
                          {(isActive || isOverdue) ? (
                            <button
                              id={`btn-return-action-${log.id}`}
                              onClick={() => startReturnFlow(log)}
                              className="px-3 py-1 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold hover:text-white transition text-xs rounded-md shadow-2xs"
                            >
                              Konfirmasi Kembali
                            </button>
                          ) : (
                            <span className="text-xs text-slate-400 font-medium">Selesai diarsipkan</span>
                          )}

                          {log.notes && (
                            <p className="text-[10px] text-slate-400 text-left mt-1 border-t border-slate-100 pt-0.5 leading-snug">Notes: {log.notes}</p>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}


      {/* MODAL 1: ADD / EDIT INVENTORY CATALOG ITEM */}
      {showAddForm && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-xl w-full max-w-md shadow-xl border border-slate-200 overflow-hidden">
            <div className="bg-slate-900 text-white p-5 flex justify-between items-center">
              <h3 className="font-bold text-lg">
                {editingItem ? 'Sunting Data Alat' : 'Registrasi Alat Musik Baru'}
              </h3>
              <button onClick={resetInventoryForm} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitInventory} className="p-5 space-y-4">
              <div className="space-y-0.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Nama Alat Musik <span className="text-rose-500">*</span></label>
                <input 
                  type="text" 
                  value={itemName} 
                  onChange={(e) => setItemName(e.target.value)}
                  placeholder="Misal: Gibson Les Paul Custom"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-0.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Merk / Brand <span className="text-rose-500">*</span></label>
                  <input 
                    type="text" 
                    value={brand} 
                    onChange={(e) => setBrand(e.target.value)}
                    placeholder="Misal: Gibson"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-emerald-500"
                  />
                </div>

                <div className="space-y-0.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Jenis Tipe</label>
                  <select 
                    value={type} 
                    onChange={(e) => setType(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-emerald-500"
                  >
                    <option value="Elektrik">Elektrik</option>
                    <option value="Akustik">Akustik</option>
                    <option value="Perkusif">Perkusif</option>
                    <option value="Sound System">Sound System</option>
                    <option value="Asesoris">Asesoris / Kabel</option>
                  </select>
                </div>
              </div>

              <div className="space-y-0.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Kondisi Alat saat Registrasi</label>
                <select 
                  value={condition} 
                  onChange={(e: any) => setCondition(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-emerald-500"
                >
                  <option value="Baik">Baik & Berfungsi Penuh</option>
                  <option value="Rusak Ringan">Rusak Ringan (Perlu Tuning/Senar)</option>
                  <option value="Rusak Berat">Rusak Berat (Mati Total/Patah)</option>
                </select>
              </div>

              {editingItem && (
                <div className="space-y-0.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Ketersediaan Status</label>
                  <select 
                    value={editingItem.status} 
                    onChange={(e: any) => updateInventoryItem({ ...editingItem, status: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-emerald-500"
                  >
                    <option value="Tersedia">Tersedia (Ready)</option>
                    <option value="Dipinjam">Dipinjam (Sedang Dipinjam)</option>
                    <option value="Perawatan">Dalam Perawatan (Service)</option>
                  </select>
                </div>
              )}

              {/* Action Buttons */}
              <div className="pt-3 border-t border-slate-100 flex justify-end gap-2 text-sm font-semibold">
                <button 
                  type="button" 
                  onClick={resetInventoryForm}
                  className="px-4 py-2 border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-50 transition"
                >
                  Kembali
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 bg-emerald-500 text-slate-950 font-bold rounded-lg hover:bg-emerald-600 transition"
                >
                  {editingItem ? 'Simpan' : 'Daftarkan Alat'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}


      {/* MODAL 2: CHECK OUT INSTRUMENT BORROWING */}
      {showBorrowForm && borrowingTarget && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-xl w-full max-w-lg shadow-xl border border-slate-200 overflow-hidden">
            <div className="bg-slate-900 text-white p-5 flex justify-between items-center">
              <div className="space-y-0.5">
                <h3 className="font-bold text-lg">Pendaftaran Peminjaman</h3>
                <p className="text-xs text-slate-400">Pencatatan sirkulasi untuk: <b>{borrowingTarget.name}</b></p>
              </div>
              <button onClick={() => setShowBorrowForm(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitBorrow} className="p-5 space-y-4">
              {/* Member Autocomplete Selection */}
              <div className="space-y-0.5 bg-slate-50 p-3 rounded-lg border border-slate-200">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">Pilih dari Anggota Terdaftar (NIM):</label>
                <select 
                  id="select-member-dropdown"
                  value={selectedMemberId}
                  onChange={(e) => handleMemberSelect(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-705 focus:outline-emerald-500"
                >
                  <option value="">-- Isi Manual / Cari Anggota UKM --</option>
                  {members.filter(m => m.status === 'Aktif').map(member => (
                    <option key={member.id} value={member.id}>
                      {member.name} ({member.nim}) - Keahlian: {member.instrument}
                    </option>
                  ))}
                </select>
              </div>

              {/* Borrower Manual/Autofill details */}
              <div className="space-y-0.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Nama Lengkap Peminjam <span className="text-rose-500">*</span></label>
                <input 
                  id="borrower-name-input"
                  type="text" 
                  value={borrowerName}
                  onChange={(e) => setBorrowerName(e.target.value)}
                  placeholder="Nama Lengkap Peminjam"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-0.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">NIM Peminjam <span className="text-rose-500">*</span></label>
                  <input 
                    id="borrower-nim-input"
                    type="text" 
                    value={borrowerNim}
                    onChange={(e) => setBorrowerNim(e.target.value)}
                    placeholder="Contoh: 2105..."
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-emerald-500"
                  />
                </div>

                <div className="space-y-0.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Masa Batas Pengembalian <span className="text-rose-500">*</span></label>
                  <input 
                    type="date" 
                    value={returnDeadline}
                    onChange={(e) => setReturnDeadline(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-emerald-500"
                  />
                </div>
              </div>

              <div className="space-y-0.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Nomor Handphone / Whatsapp <span className="text-rose-500">*</span></label>
                <input 
                  type="text" 
                  value={borrowerPhone}
                  onChange={(e) => setBorrowerPhone(e.target.value)}
                  placeholder="Contoh: 08123... (Wajib)"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-emerald-500"
                />
              </div>

              <div className="space-y-0.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Keperluan / Catatan Tambahan</label>
                <textarea 
                  value={borrowNotes}
                  onChange={(e) => setBorrowNotes(e.target.value)}
                  placeholder="Misal: Dipinjam untuk mempersiapkan pagelaran gigs..."
                  rows={2}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-emerald-500"
                />
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-slate-100 flex justify-end gap-2 text-sm font-semibold">
                <button 
                  type="button" 
                  onClick={() => setShowBorrowForm(false)}
                  className="px-4 py-2 border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-50 transition"
                >
                  Batal
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 bg-emerald-500 text-slate-950 font-bold rounded-lg hover:bg-emerald-600 transition shadow-xs"
                >
                  Daftarkan Peminjaman ✓
                </button>
              </div>
            </form>
          </div>
        </div>
      )}


      {/* MODAL 3: CONFIRM RETURN ACTIONS WITH NOTE UPDATE */}
      {showReturnForm && returningLogTarget && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-xl w-full max-w-md shadow-xl border border-slate-200 overflow-hidden">
            <div className="bg-slate-900 text-white p-5 flex justify-between items-center">
              <div className="space-y-0.5">
                <h3 className="font-bold text-lg">Konfirmasi Pengembalian</h3>
                <p className="text-xs text-slate-400">Mencatat pengembalian: <b>{returningLogTarget.inventoryName}</b></p>
              </div>
              <button onClick={() => setShowReturnForm(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={confirmReturn} className="p-5 space-y-4">
              <div className="text-xs text-slate-600 leading-relaxed bg-blue-50/50 p-3 rounded-lg border border-blue-200/50 space-y-1">
                <p><b>Nama Peminjam:</b> {returningLogTarget.borrowerName} ({returningLogTarget.borrowerNim})</p>
                <p><b>Tanggal Pinjam:</b> {returningLogTarget.borrowDate}</p>
                <p><b>Batas Tenggat:</b> {returningLogTarget.returnDeadline}</p>
              </div>

              <div className="space-y-0.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Catatan Kondisi Pengembalian</label>
                <textarea 
                  id="return-notes-input"
                  value={returnNotes}
                  onChange={(e) => setReturnNotes(e.target.value)}
                  placeholder="Contoh: Alat musik dimaksimalkan kembali tanpa cacat, lengkap dengan kabel adaptor."
                  rows={3}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-emerald-500"
                />
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-slate-100 flex justify-end gap-2 text-sm font-semibold">
                <button 
                  type="button" 
                  onClick={() => setShowReturnForm(false)}
                  className="px-4 py-2 border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-50 transition"
                >
                  Kembali
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 bg-emerald-500 text-slate-950 font-bold rounded-lg hover:bg-emerald-600 transition"
                >
                  Konfirmasi Pengembalian ✓
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
