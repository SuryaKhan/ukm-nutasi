import React, { useState } from 'react';
import { useUKMState } from './useUKMState';
import DashboardView from './components/DashboardView';
import SchedulesView from './components/SchedulesView';
import MembersView from './components/MembersView';
import InventoryView from './components/InventoryView';
import DocumentsView from './components/DocumentsView';
import { 
  Music, 
  LayoutDashboard, 
  Calendar, 
  Users, 
  FolderLock, 
  FileText, 
  Bell, 
  ChevronsUpDown, 
  Menu, 
  X,
  Shield,
  HelpCircle,
  LogIn,
  LogOut,
  Globe
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showNotificationDrawer, setShowNotificationDrawer] = useState(false);

  // Load local state engine with Firebase integration
  const {
    user,
    authLoading,
    signInWithGoogle,
    logout,
    members,
    schedules,
    inventory,
    borrowingLogs,
    documents,
    notifications,
    
    // Actions
    addSchedule,
    updateSchedule,
    deleteSchedule,
    
    addMember,
    updateMember,
    deleteMember,
    
    addInventoryItem,
    updateInventoryItem,
    deleteInventoryItem,
    
    borrowItem,
    returnItem,
    
    addDocument,
    deleteDocument,
    
    markNotificationRead,
    clearNotifications,
    addNotification
  } = useUKMState();

  const unreadCount = notifications.filter(n => !n.isRead).length;

  // Render proper views
  const renderTabContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <DashboardView 
            members={members}
            schedules={schedules}
            inventory={inventory}
            borrowingLogs={borrowingLogs}
            notifications={notifications}
            markNotificationRead={markNotificationRead}
            clearNotifications={clearNotifications}
            onNavigate={setActiveTab}
          />
        );
      case 'jadwal':
        return (
          <SchedulesView 
            schedules={schedules}
            addSchedule={addSchedule}
            updateSchedule={updateSchedule}
            deleteSchedule={deleteSchedule}
          />
        );
      case 'anggota':
        return (
          <MembersView 
            members={members}
            addMember={addMember}
            updateMember={updateMember}
            deleteMember={deleteMember}
          />
        );
      case 'inventaris':
        return (
          <InventoryView 
            inventory={inventory}
            members={members}
            borrowingLogs={borrowingLogs}
            addInventoryItem={addInventoryItem}
            updateInventoryItem={updateInventoryItem}
            deleteInventoryItem={deleteInventoryItem}
            borrowItem={borrowItem}
            returnItem={returnItem}
          />
        );
      case 'arsip':
        return (
          <DocumentsView 
            documents={documents}
            addDocument={addDocument}
            deleteDocument={deleteDocument}
          />
        );
      default:
        return <div className="text-center py-12">Tab tidak ditemukan.</div>;
    }
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard Utama', icon: LayoutDashboard },
    { id: 'jadwal', label: 'Jadwal Latihan', icon: Calendar },
    { id: 'anggota', label: 'Profil Anggota', icon: Users },
    { id: 'inventaris', label: 'Inventaris & Pinjam', icon: Music },
    { id: 'arsip', label: 'Arsip Dokumen', icon: FileText },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans antialiased text-slate-805" id="nutasi-main-app">
      
      {/* 1. SIDEBAR NAVIGATION CONTROLS (Desktop View) */}
      <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-slate-200/90 shrink-0 sticky top-0 h-screen z-20">
        {/* Sidebar Brand Header */}
        <div className="p-6 border-b border-slate-100 flex items-center gap-3 bg-slate-900 text-white">
          <div className="p-2 bg-emerald-500 rounded-lg text-slate-950 font-bold shadow-md">
            <Music className="w-5 h-5 text-slate-950" />
          </div>
          <div>
            <h2 className="font-extrabold text-sm tracking-widest uppercase">UKM Musik</h2>
            <h1 className="text-xl font-black text-emerald-400 tracking-tight leading-none">NUTASI</h1>
          </div>
        </div>

        {/* Secretary Profile block with real-time Firebase Auth integrations */}
        <div className="p-4 border-b border-slate-100 bg-slate-50">
          {authLoading ? (
            <div className="flex items-center justify-center py-2">
              <span className="text-xs font-mono text-slate-400 animate-pulse">Menghubungkan Auth...</span>
            </div>
          ) : user ? (
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                {user.photoURL ? (
                  <img src={user.photoURL} alt={user.displayName || "User"} referrerPolicy="no-referrer" className="w-10 h-10 rounded-full border border-emerald-300" />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-emerald-150 border border-emerald-300 text-emerald-800 font-bold text-center flex items-center justify-center text-sm shrink-0">
                    {user.displayName?.split(' ').map(n=>n[0]).slice(0,2).join('').toUpperCase() || "KK"}
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-xs text-slate-800 truncate">{user.displayName || "Kevin Khanaya"}</p>
                  <p className="text-[9px] text-slate-400 font-mono truncate flex items-center gap-0.5">
                    <Shield className="w-2.5 h-2.5 text-emerald-500 shrink-0" />
                    Cloud Admin (Nutasi)
                  </p>
                </div>
              </div>
              <button 
                onClick={logout}
                className="w-full flex items-center justify-center gap-1.5 py-1 px-2 border border-slate-200 hover:border-rose-200 text-slate-500 hover:text-rose-600 rounded text-[10px] font-mono cursor-pointer transition bg-white hover:bg-rose-50"
              >
                <LogOut className="w-3 h-3" />
                Matikan Cloud Sync
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 text-slate-500 font-bold text-center flex items-center justify-center text-xs shrink-0">
                  KK
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-[11px] text-slate-600 truncate">Kevin Khanaya (Local)</p>
                  <p className="text-[9px] text-slate-400 font-mono">Offline Cache Mode</p>
                </div>
              </div>
              <button 
                onClick={signInWithGoogle}
                className="w-full flex items-center justify-center gap-1.5 py-1.5 px-2 bg-slate-900 hover:bg-slate-800 text-emerald-400 rounded text-[10px] font-bold cursor-pointer transition shadow-xs"
              >
                <LogIn className="w-3 h-3" />
                Hubungkan Firestore
              </button>
            </div>
          )}
        </div>

        {/* Navigation list */}
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-semibold transition cursor-pointer ${
                  isActive 
                    ? 'bg-slate-900 text-white shadow-sm' 
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <Icon className={`w-4.5 h-4.5 ${isActive ? 'text-emerald-400' : 'text-slate-400'}`} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Technical credit footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-55 text-[10px] text-slate-400 font-semibold space-y-1">
          <p>UKM Musik Universitas © 2026</p>
          <div className="flex items-center gap-1.5 mt-1">
            <span className={`w-1.5 h-1.5 rounded-full ${user ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'}`}></span>
            <p className="font-mono text-[9px] text-slate-400 uppercase">
              DB: {user ? "Secure Cloud Firestore" : "Local IndexedDB/Cache"}
            </p>
          </div>
        </div>
      </aside>

      {/* 2. MOBILE DRAWER NAVIGATION BUTTONS */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-40 lg:hidden" onClick={() => setSidebarOpen(false)}>
          <aside className="w-64 bg-white border-r border-slate-200 h-full flex flex-col z-50 animate-slide-right" onClick={(e) => e.stopPropagation()}>
            {/* Mob Header */}
            <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-900 text-white">
              <div className="flex items-center gap-2">
                <Music className="w-5 h-5 text-emerald-400" />
                <span className="font-bold text-lg tracking-wider">NUTASI</span>
              </div>
              <button onClick={() => setSidebarOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Mob Secretary Profile with Dynamic Firebase controls */}
            <div className="p-4 border-b border-slate-100 bg-slate-50 space-y-2">
              {authLoading ? (
                <p className="text-[10px] font-mono text-slate-400 py-1">Memproses auth...</p>
              ) : user ? (
                <>
                  <div className="flex items-center gap-3">
                    {user.photoURL ? (
                      <img src={user.photoURL} alt={user.displayName || "User"} referrerPolicy="no-referrer" className="w-8 h-8 rounded-full" />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-250 font-bold flex items-center justify-center text-xs">
                        {user.displayName?.split(' ').map(n=>n[0]).slice(0,2).join('').toUpperCase() || "KK"}
                      </div>
                    )}
                    <div>
                      <p className="font-bold text-xs text-slate-800">{user.displayName || "Kevin Khanaya"}</p>
                      <p className="text-[9px] font-mono text-slate-400 flex items-center gap-0.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block"></span> Cloud Database
                      </p>
                    </div>
                  </div>
                  <button 
                    onClick={() => { logout(); setSidebarOpen(false); }}
                    className="w-full flex items-center justify-center gap-1.5 py-1 px-2 border border-slate-200 text-slate-500 rounded text-[10px] font-mono cursor-pointer transition"
                  >
                    <LogOut className="w-3 h-3" />
                    Putuskan Sinkronisasi
                  </button>
                </>
              ) : (
                <>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 border border-slate-200 font-bold flex items-center justify-center text-xs">
                      KK
                    </div>
                    <div>
                      <p className="font-bold text-xs text-slate-800">Kevin Khanaya (Local)</p>
                      <p className="text-[9px] font-semibold text-slate-400">Mode Penyimpanan Lokal</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => { signInWithGoogle(); setSidebarOpen(false); }}
                    className="w-full flex items-center justify-center gap-1.5 py-1.5 px-2 bg-slate-900 text-emerald-400 rounded text-[10px] font-bold cursor-pointer transition shadow-xs"
                  >
                    <LogIn className="w-3 h-3" />
                    Masuk Google Cloud
                  </button>
                </>
              )}
            </div>

            {/* Nav list */}
            <nav className="flex-1 p-4 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setSidebarOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                      isActive 
                        ? 'bg-slate-900 text-white shadow-sm' 
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </button>
                );
              })}
            </nav>
            <div className="p-4 border-t border-slate-100 bg-slate-50 text-[10px] text-slate-400 font-mono text-center">
              SECURE ADMIN MODULE
            </div>
          </aside>
        </div>
      )}

      {/* 3. MAIN WRAPPER FRAMEWORK (Content + Header) */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Global Admin Header */}
        <header className="bg-white border-b border-slate-200/80 px-4 md:px-8 py-4 sticky top-0 z-10 flex justify-between items-center shadow-3xs">
          
          {/* Burger menu for Mobile layout */}
          <button 
            id="mobile-burger-btn"
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-1.5 border border-slate-200 rounded-lg hover:bg-slate-50"
            title="Menu Utama"
          >
            <Menu className="w-5 h-5 text-slate-600" />
          </button>

          {/* Title breadcrumb */}
          <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-400 font-semibold uppercase tracking-wider">
            <span>UKM Musik Nutasi</span>
            <span>/</span>
            <span className="text-slate-700 underline underline-offset-4 decoration-emerald-500 font-bold decoration-2">
              {activeTab === 'dashboard' ? 'Dashboard Sekretaris' : activeTab === 'jadwal' ? 'Jadwal Latihan' : activeTab === 'anggota' ? 'Database Anggota' : activeTab === 'inventaris' ? 'Sirkulasi Inventaris' : 'Kabinet Arsip Digital'}
            </span>
          </div>

          <div className="flex items-center gap-4 ml-auto">
            {/* Clock system time display */}
            <div className="hidden md:flex flex-col items-end text-xs font-semibold text-slate-400 border-r border-slate-200 pr-4">
              <span>Tanggal Sistem</span>
              <span className="text-slate-700 font-mono text-[11px]">Selasa, 2 Juni 2026 (07:58)</span>
            </div>

            {/* Bell Ring Quick panel trigger */}
            <button
              id="header-notif-bell-btn"
              onClick={() => {
                // Instantly navigate to dashboard to analyze notifications
                setActiveTab('dashboard');
                // Scroll page smoothly to alerts panel on dashboard
                setTimeout(() => {
                  const element = document.getElementById('view-all-inv-btn');
                  element?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className="relative p-2 border border-slate-200/80 rounded-lg hover:bg-slate-50 transition"
              title="Periksa Notifikasi"
            >
              <Bell className="w-4.5 h-4.5 text-slate-600" />
              {unreadCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-rose-500 text-white text-[9px] font-black w-5 h-5 rounded-full flex items-center justify-center animate-bounce border-2 border-white">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Miniature Mobile Avatar */}
            <div className="flex lg:hidden items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span>
              <span className="text-xs font-bold text-slate-700">Kevin K.</span>
            </div>
          </div>
        </header>

        {/* 4. MAIN INNER SCROLLABLE WORKSPACE */}
        <main className="p-4 md:p-8 flex-1 max-w-7xl w-full mx-auto pb-16">
          {renderTabContent()}
        </main>
      </div>

    </div>
  );
}
