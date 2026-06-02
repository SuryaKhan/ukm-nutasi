import React, { useState } from 'react';
import { DocArchive } from '../types';
import { 
  FileText, 
  Search, 
  Plus, 
  Trash2, 
  Calendar, 
  User, 
  Tags, 
  X, 
  Printer, 
  Copy, 
  BookOpen, 
  FilePlus,
  ArrowLeft
} from 'lucide-react';

interface DocumentsViewProps {
  documents: DocArchive[];
  addDocument: (doc: Omit<DocArchive, 'id' | 'date'>) => void;
  deleteDocument: (id: string) => void;
}

export default function DocumentsView({
  documents,
  addDocument,
  deleteDocument
}: DocumentsViewProps) {
  // --- UI states ---
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState<DocArchive | null>(documents[0] || null);

  // Search & Filter
  const [searchDoc, setSearchDoc] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');

  // Form states
  const [title, setTitle] = useState('');
  const [type, setType] = useState<DocArchive['type']>('Notulensi Rapat');
  const [authorName, setAuthorName] = useState('Kevin Khanaya');
  const [content, setContent] = useState('');
  const [tagsString, setTagsString] = useState('Rapat, Evaluasi');

  const handleResetForm = () => {
    setTitle('');
    setType('Notulensi Rapat');
    setAuthorName('Kevin Khanaya');
    setContent('');
    setTagsString('Rapat, Evaluasi');
    setShowAddForm(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content || !authorName) {
      alert('Harap lengkapi judul dokumen, penyusun, serta konten naskah naskah!');
      return;
    }

    // Convert comma-separated string to list of clean trimmed tags
    const tags = tagsString
      .split(',')
      .map(t => t.trim())
      .filter(t => t.length > 0);

    const newDoc: Omit<DocArchive, 'id' | 'date'> = {
      title,
      type,
      content,
      authorName,
      tags
    };

    addDocument(newDoc);
    
    // Auto-select the newly added document
    const tempId = `d-${Date.now()}`; // Just a prediction, state will append instantly
    // To be safe, let's select a predicted item or fallback to first
    handleResetForm();
  };

  // Copy content to clipboard
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Naskah dokumen berhasil disalin ke clipboard sekretaris!');
  };

  // Print single doc
  const printDoc = () => {
    window.print();
  };

  // Apply filters & search queries
  const filteredDocs = documents.filter(doc => {
    const matchesSearch = doc.title.toLowerCase().includes(searchDoc.toLowerCase()) || 
                          doc.tags.some(t => t.toLowerCase().includes(searchDoc.toLowerCase())) ||
                          doc.authorName.toLowerCase().includes(searchDoc.toLowerCase());
    
    const matchesType = typeFilter === 'all' || doc.type === typeFilter;
    
    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-6">
      {/* Title block */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Arsip Dokumen Digital</h1>
          <p className="text-sm text-slate-500">Penyimpanan naskah pertanggungjawaban, proposal permohonan dana, serta notulensi rapat</p>
        </div>
        <button 
          id="btn-trigger-add-doc"
          onClick={() => setShowAddForm(true)}
          className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 transition font-semibold text-slate-950 text-sm rounded-lg flex items-center justify-center gap-2 shadow-xs"
        >
          <FilePlus className="w-4 h-4 text-slate-950" />
          Arsipkan Dokumen Baru
        </button>
      </div>

      {/* Main split grid layout for archive cabinets */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT CABIN: FILE DIRECTORY LIST (5 Columns) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden flex flex-col">
            
            {/* Cabin head: Search and Select type filter */}
            <div className="p-4 border-b border-slate-200 bg-slate-50 space-y-3">
              <div className="relative">
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                <input 
                  id="search-docs-input"
                  type="text" 
                  placeholder="Cari naskah, tag, atau penyusun..."
                  value={searchDoc}
                  onChange={(e) => setSearchDoc(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-705 focus:outline-emerald-500 shadow-3xs"
                />
              </div>

              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-650 focus:outline-emerald-500"
              >
                <option value="all">Semua Tipe Naskah</option>
                <option value="Notulensi Rapat">Notulensi Rapat</option>
                <option value="Proposal Kegiatan">Proposal Kegiatan</option>
                <option value="Laporan Kegiatan">Laporan Kegiatan</option>
                <option value="Surat Keluar/Masuk">Surat Keluar / Masuk</option>
              </select>
            </div>

            {/* Document list cabinet */}
            {filteredDocs.length === 0 ? (
              <div className="py-16 text-center text-slate-400 space-y-1.5">
                <FileText className="w-10 h-10 mx-auto text-slate-300 stroke-[1.5]" />
                <p className="text-xs">Dokumen arsip tidak ditemukan.</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100 max-h-[500px] overflow-y-auto">
                {filteredDocs.map((doc) => {
                  const isSelected = selectedDoc?.id === doc.id;
                  return (
                    <div
                      key={doc.id}
                      onClick={() => setSelectedDoc(doc)}
                      className={`p-4 cursor-pointer text-left transition flex justify-between items-start ${
                        isSelected 
                          ? 'bg-slate-900 text-white' 
                          : 'hover:bg-slate-50/75 text-slate-800'
                      }`}
                    >
                      <div className="space-y-1.5 max-w-[80%]">
                        <span className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded-full ${
                          isSelected 
                            ? 'bg-slate-800 text-slate-300 border border-slate-700' 
                            : doc.type === 'Notulensi Rapat' 
                              ? 'bg-teal-50 text-teal-700 border border-teal-100' 
                              : 'bg-indigo-50 text-indigo-700 border border-indigo-100'
                        }`}>
                          {doc.type}
                        </span>

                        <h4 className="font-bold text-xs tracking-tight leading-snug line-clamp-2">
                          {doc.title}
                        </h4>

                        <div className={`flex gap-3 text-[10.5px] ${isSelected ? 'text-slate-400' : 'text-slate-500'} font-medium`}>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" />
                            {doc.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <User className="w-3.5 h-3.5" />
                            {doc.authorName}
                          </span>
                        </div>
                      </div>

                      {/* delete action */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (confirm(`Yakin ingin menghapus arsip digital "${doc.title}"?`)) {
                            deleteDocument(doc.id);
                            if (isSelected) {
                              setSelectedDoc(documents.filter(d => d.id !== doc.id)[0] || null);
                            }
                          }
                        }}
                        className={`p-1 rounded-md transition ${
                          isSelected 
                            ? 'text-slate-400 hover:text-white hover:bg-slate-800' 
                            : 'text-slate-400 hover:text-rose-600 hover:bg-rose-50'
                        }`}
                        title="Hapus Arsip"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
            
            <div className="p-3 bg-slate-50 border-t border-slate-200 text-[10px] text-slate-400 flex justify-between items-center font-mono">
              <span>UKM NUTASI ARCHIVE ENGINE v1.1</span>
              <span>COUNT: {documents.length}</span>
            </div>
          </div>
        </div>

        {/* RIGHT PANES: SELECTED DOCUMENT READER CABIN (7 Columns) */}
        <div className="lg:col-span-7">
          {selectedDoc ? (
            <div className="bg-white rounded-xl border border-slate-200 shadow-xs flex flex-col min-h-[500px]">
              
              {/* Toolbar */}
              <div className="p-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center gap-2">
                <span className="text-xs font-bold text-slate-650 flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-emerald-500" />
                  Mode Membaca Digital
                </span>
                
                <div className="flex gap-1.5">
                  <button
                    onClick={() => copyToClipboard(selectedDoc.content)}
                    className="p-1 px-2.5 border border-slate-200 hover:bg-white text-slate-600 text-xs font-semibold rounded-lg flex items-center gap-1 transition shadow-3xs"
                    title="Copy Text"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    Copy
                  </button>
                  <button
                    onClick={printDoc}
                    className="p-1 px-2.5 bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold rounded-lg flex items-center gap-1 transition shadow-xs"
                    title="Print Document"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    Print
                  </button>
                </div>
              </div>

              {/* Printable Document Sheet Content */}
              <div className="p-6 md:p-8 flex-1 overflow-y-auto leading-relaxed bg-white" id="legal-word-sheet">
                
                {/* Meta Head block */}
                <div className="space-y-3.5 pb-5 border-b border-slate-100 mb-6">
                  <span className="text-[10px] font-bold uppercase text-emerald-600 bg-emerald-50 border border-emerald-150 px-2.5 py-0.5 rounded-full">
                    📂 {selectedDoc.type}
                  </span>
                  <h2 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight leading-snug">
                    {selectedDoc.title}
                  </h2>
                  
                  <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-slate-500 font-medium font-mono">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-slate-400" />
                      Arsip: {selectedDoc.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <User className="w-4 h-4 text-slate-400" />
                      Pencatat: {selectedDoc.authorName}
                    </span>
                  </div>

                  {/* Tags show */}
                  {selectedDoc.tags && selectedDoc.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1.5">
                      <Tags className="w-3.5 h-3.5 text-slate-400 self-center" />
                      {selectedDoc.tags.map((tag) => (
                        <span key={tag} className="text-[10px] font-bold bg-slate-100 text-slate-650 px-2 py-0.5 rounded border border-slate-200">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Formatted Text Content */}
                <div className="text-slate-800 prose prose-sm max-w-none text-xs md:text-sm leading-relaxed whitespace-pre-wrap font-mono bg-slate-50/50 p-4 md:p-6 rounded-xl border border-slate-100">
                  {selectedDoc.content}
                </div>
              </div>

            </div>
          ) : (
            <div className="bg-white rounded-xl border border-slate-200 min-h-[500px] flex flex-col justify-center items-center text-slate-400 p-8 text-center space-y-2">
              <FilePlus className="w-12 h-12 text-slate-350 stroke-[1.5]" />
              <p className="text-sm">Silakan pilih dokumen arsip di panel kiri atau buat naskah baru.</p>
            </div>
          )}
        </div>

      </div>


      {/* FORM MODAL: DRAFT NEW DOCUMENT INSIDE CABINET */}
      {showAddForm && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-xl w-full max-w-3xl max-h-[90vh] shadow-xl border border-slate-200 overflow-hidden flex flex-col">
            
            {/* Header */}
            <div className="bg-slate-900 text-white p-5 flex justify-between items-center">
              <h3 className="font-bold text-lg">Penyusunan & Pengarsipan Digital</h3>
              <button onClick={handleResetForm} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Form Body */}
            <form onSubmit={handleSubmit} className="p-5 overflow-y-auto space-y-4 flex-1">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Left col */}
                <div className="space-y-4">
                  <div className="space-y-0.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Judul Dokumen <span className="text-rose-500">*</span></label>
                    <input 
                      id="document-title"
                      type="text" 
                      value={title} 
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="Misal: Notulensi Rapat Evaluasi Kerja PDAB"
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-emerald-500"
                    />
                  </div>

                  <div className="space-y-0.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Kategori Naskah</label>
                    <select 
                      value={type} 
                      onChange={(e: any) => setType(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-emerald-500"
                    >
                      <option value="Notulensi Rapat">Notulensi Rapat</option>
                      <option value="Proposal Kegiatan">Proposal Kegiatan</option>
                      <option value="Laporan Kegiatan">Laporan Kegiatan</option>
                      <option value="Surat Keluar/Masuk">Surat Keluar / Masuk</option>
                    </select>
                  </div>
                </div>

                {/* Right col */}
                <div className="space-y-4">
                  <div className="space-y-0.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Penyusun / Penulis <span className="text-rose-500">*</span></label>
                    <input 
                      type="text" 
                      value={authorName} 
                      onChange={(e) => setAuthorName(e.target.value)}
                      placeholder="Identitas Penulis"
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-emerald-500"
                    />
                  </div>

                  <div className="space-y-0.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Tags / Kata Kunci (Pisahkan dengan koma)</label>
                    <input 
                      type="text" 
                      value={tagsString} 
                      onChange={(e) => setTagsString(e.target.value)}
                      placeholder="Notulensi, Gigs, Panitia"
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-emerald-500"
                    />
                  </div>
                </div>

              </div>

              {/* Text editor area */}
              <div className="space-y-0.5">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Draf Naskah / Isi Laporan <span className="text-rose-500">*</span></label>
                  <span className="text-[10px] text-slate-400 font-mono">Format polos / text - Mendukung perataan paragraf</span>
                </div>
                <textarea 
                  id="document-content-area"
                  value={content} 
                  onChange={(e) => setContent(e.target.value)}
                  placeholder={`Ditulis secara formal dan lengkap.\n\nContoh:\nHARI/TANGGAL: Selasa, 2 Juni 2026\nWAKTU: 13.00 WIB\n...\nAGENDA:\n1. ...`}
                  rows={10}
                  className="w-full px-4 py-3 border border-slate-200 rounded-lg text-xs md:text-sm font-mono text-slate-800 focus:outline-emerald-500 focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 placeholder-slate-400"
                />
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-slate-150 flex justify-end gap-2 text-sm font-semibold">
                <button 
                  type="button" 
                  onClick={handleResetForm}
                  className="px-4 py-2 border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-50 transition"
                >
                  Kembali
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 bg-emerald-500 text-slate-910 font-bold rounded-lg hover:bg-emerald-600 transition shadow-xs"
                >
                  Arsipkan Dokumen ✓
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
