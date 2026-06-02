import { useState, useEffect } from 'react';
import { Member, Schedule, InventoryItem, BorrowingLog, DocArchive, AppNotification } from './types';
import { db, auth, OperationType, handleFirestoreError } from './firebase';
import { 
  onSnapshot, 
  collection, 
  doc, 
  setDoc, 
  deleteDoc, 
  getDocs
} from 'firebase/firestore';
import { 
  signInWithPopup, 
  GoogleAuthProvider, 
  signOut, 
  onAuthStateChanged,
  User
} from 'firebase/auth';
import {
  initialMembers,
  initialSchedules,
  initialInventory,
  initialBorrowingLogs,
  initialDocs,
  initialNotifications
} from './mockData';

export function useUKMState() {
  // --- Auth state ---
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  // --- Core State ---
  const [members, setMembers] = useState<Member[]>(() => {
    const saved = localStorage.getItem('nutasi_members');
    return saved ? JSON.parse(saved) : initialMembers;
  });

  const [schedules, setSchedules] = useState<Schedule[]>(() => {
    const saved = localStorage.getItem('nutasi_schedules');
    return saved ? JSON.parse(saved) : initialSchedules;
  });

  const [inventory, setInventory] = useState<InventoryItem[]>(() => {
    const saved = localStorage.getItem('nutasi_inventory');
    return saved ? JSON.parse(saved) : initialInventory;
  });

  const [borrowingLogs, setBorrowingLogs] = useState<BorrowingLog[]>(() => {
    const saved = localStorage.getItem('nutasi_borrowing_logs');
    return saved ? JSON.parse(saved) : initialBorrowingLogs;
  });

  const [documents, setDocuments] = useState<DocArchive[]>(() => {
    const saved = localStorage.getItem('nutasi_documents');
    return saved ? JSON.parse(saved) : initialDocs;
  });

  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    const saved = localStorage.getItem('nutasi_notifications');
    return saved ? JSON.parse(saved) : initialNotifications;
  });

  // --- Auth Change Listener ---
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
      if (currentUser) {
        // Run bootstrap check
        checkAndBootstrap(currentUser);
      }
    });
    return () => unsubscribe();
  }, []);

  // --- Real-time Firestore Sync ---
  useEffect(() => {
    if (!user) return;

    // A. Sync Members
    const unsubMembers = onSnapshot(collection(db, 'members'), (snapshot) => {
      const list: Member[] = [];
      snapshot.forEach(docSnap => {
        list.push(docSnap.data() as Member);
      });
      setMembers(list);
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, 'members');
    });

    // B. Sync Schedules
    const unsubSchedules = onSnapshot(collection(db, 'schedules'), (snapshot) => {
      const list: Schedule[] = [];
      snapshot.forEach(docSnap => {
        list.push(docSnap.data() as Schedule);
      });
      setSchedules(list);
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, 'schedules');
    });

    // C. Sync Inventory
    const unsubInventory = onSnapshot(collection(db, 'inventory'), (snapshot) => {
      const list: InventoryItem[] = [];
      snapshot.forEach(docSnap => {
        list.push(docSnap.data() as InventoryItem);
      });
      setInventory(list);
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, 'inventory');
    });

    // D. Sync Borrowing Logs
    const unsubBorrowingLogs = onSnapshot(collection(db, 'borrowingLogs'), (snapshot) => {
      const list: BorrowingLog[] = [];
      snapshot.forEach(docSnap => {
        list.push(docSnap.data() as BorrowingLog);
      });
      setBorrowingLogs(list);
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, 'borrowingLogs');
    });

    // E. Sync Documents
    const unsubDocuments = onSnapshot(collection(db, 'documents'), (snapshot) => {
      const list: DocArchive[] = [];
      snapshot.forEach(docSnap => {
        list.push(docSnap.data() as DocArchive);
      });
      setDocuments(list);
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, 'documents');
    });

    // F. Sync Notifications
    const unsubNotifications = onSnapshot(collection(db, 'notifications'), (snapshot) => {
      const list: AppNotification[] = [];
      snapshot.forEach(docSnap => {
        list.push(docSnap.data() as AppNotification);
      });
      list.sort((a, b) => b.timestamp.localeCompare(a.timestamp));
      setNotifications(list);
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, 'notifications');
    });

    return () => {
      unsubMembers();
      unsubSchedules();
      unsubInventory();
      unsubBorrowingLogs();
      unsubDocuments();
      unsubNotifications();
    };
  }, [user]);

  // --- Auto-save to LocalStorage (Non-authenticated Cache / Offline fallback) ---
  useEffect(() => {
    if (!user) {
      localStorage.setItem('nutasi_members', JSON.stringify(members));
    }
  }, [members, user]);

  useEffect(() => {
    if (!user) {
      localStorage.setItem('nutasi_schedules', JSON.stringify(schedules));
    }
  }, [schedules, user]);

  useEffect(() => {
    if (!user) {
      localStorage.setItem('nutasi_inventory', JSON.stringify(inventory));
    }
  }, [inventory, user]);

  useEffect(() => {
    if (!user) {
      localStorage.setItem('nutasi_borrowing_logs', JSON.stringify(borrowingLogs));
    }
  }, [borrowingLogs, user]);

  useEffect(() => {
    if (!user) {
      localStorage.setItem('nutasi_documents', JSON.stringify(documents));
    }
  }, [documents, user]);

  useEffect(() => {
    if (!user) {
      localStorage.setItem('nutasi_notifications', JSON.stringify(notifications));
    }
  }, [notifications, user]);

  // --- Bootstrap local cache to cloud if First Login ---
  const checkAndBootstrap = async (currentUser: User) => {
    try {
      const snapshot = await getDocs(collection(db, 'members'));
      if (snapshot.empty) {
        console.log("Firestore detected empty. Synchronizing current records to Cloud Firestore storage...");
        for (const m of members) {
          await setDoc(doc(db, 'members', m.id), m);
        }
        for (const s of schedules) {
          await setDoc(doc(db, 'schedules', s.id), s);
        }
        for (const i of inventory) {
          await setDoc(doc(db, 'inventory', i.id), i);
        }
        for (const b of borrowingLogs) {
          await setDoc(doc(db, 'borrowingLogs', b.id), b);
        }
        for (const d of documents) {
          await setDoc(doc(db, 'documents', d.id), d);
        }
        for (const n of notifications) {
          await setDoc(doc(db, 'notifications', n.id), n);
        }
        console.log("Synchronization complete!");
      }
    } catch (ignore) {
      console.error("Initial sync check failed: ", ignore);
    }
  };

  // --- Automated Background Checks (Simulate Cron/Automated Alerting) ---
  useEffect(() => {
    const checkAlarmsAndNotify = async () => {
      const now = new Date('2026-06-02T07:58:13Z'); // Standard relative helper
      const todayString = '2026-06-02';
      const tomorrowString = '2026-06-03';
      const newNotifs: AppNotification[] = [];

      // A. Check incoming schedules for today
      schedules.forEach(sched => {
        if (sched.status === 'Akan Datang' && sched.dateTime.startsWith(todayString)) {
          const alreadyNotified = notifications.some(n => n.relatedId === sched.id && n.type === 'schedule');
          if (!alreadyNotified) {
            newNotifs.push({
              id: 'n-new-s-' + sched.id,
              title: 'Jadwal Latihan Hari Ini!',
              message: `Jadwal "${sched.title}" diadakan hari ini pukul ${sched.dateTime.split('T')[1]} di ${sched.location}. Persiapkan alat musik Anda!`,
              type: 'schedule',
              severity: 'info',
              timestamp: now.toISOString().replace(/\.\d+Z$/, ''),
              isRead: false,
              relatedId: sched.id
            });
          }
        }
      });

      // B. Check borrowings for deadline nearing or overdue status
      const updatedLogs = borrowingLogs.map(log => {
        if (log.status === 'Aktif') {
          const deadline = new Date(log.returnDeadline);
          const today = new Date(todayString);
          
          if (deadline < today) {
            // Overdue
            const alreadyNotified = notifications.some(n => n.relatedId === log.id && n.severity === 'danger');
            if (!alreadyNotified) {
              newNotifs.push({
                id: 'n-new-b-danger-' + log.id,
                title: 'Peminjaman Melebihi Batas!',
                message: `Alat "${log.inventoryName}" yang dipinjam oleh ${log.borrowerName} melewati batas kembalian (${log.returnDeadline}).`,
                type: 'borrowing',
                severity: 'danger',
                timestamp: now.toISOString().replace(/\.\d+Z$/, ''),
                isRead: false,
                relatedId: log.id
              });
            }
            return { ...log, status: 'Terlambat' as const };
          } else if (log.returnDeadline === todayString || log.returnDeadline === tomorrowString) {
            // Almost Overdue (Today or Tomorrow)
            const alreadyNotified = notifications.some(n => n.relatedId === log.id && n.severity === 'warning');
            if (!alreadyNotified) {
              newNotifs.push({
                id: 'n-new-b-warn-' + log.id,
                title: 'Tenggat Peminjaman Hampir Habis',
                message: `Peminjaman "${log.inventoryName}" oleh ${log.borrowerName} harus dikembalikan paling lambat ${log.returnDeadline}.`,
                type: 'borrowing',
                severity: 'warning',
                timestamp: now.toISOString().replace(/\.\d+Z$/, ''),
                isRead: false,
                relatedId: log.id
              });
            }
          }
        }
        return log;
      });

      // Update log sirkulasi back to state/Firestore
      const statusChanged = updatedLogs.some((log, i) => i < borrowingLogs.length && log.status !== borrowingLogs[i].status);
      if (statusChanged) {
        if (user) {
          try {
            for (const log of updatedLogs) {
              await setDoc(doc(db, 'borrowingLogs', log.id), log);
            }
          } catch (e) {
            console.error(e);
          }
        } else {
          setBorrowingLogs(updatedLogs);
        }
      }

      if (newNotifs.length > 0) {
        if (user) {
          try {
            for (const notif of newNotifs) {
              await setDoc(doc(db, 'notifications', notif.id), notif);
            }
          } catch (e) {
            console.error(e);
          }
        } else {
          setNotifications(prev => [
            ...newNotifs,
            ...prev.filter(n => !newNotifs.some(newN => newN.id === n.id))
          ]);
        }
      }
    };

    checkAlarmsAndNotify();
    const timer = setInterval(checkAlarmsAndNotify, 25000);
    return () => clearInterval(timer);
  }, [schedules, borrowingLogs, notifications, user]);


  // --- AUTHENTICATION ACTIONS ---
  const signInWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      if (result.user) {
        await checkAndBootstrap(result.user);
      }
    } catch (error) {
      console.error("Authentication Error", error);
      alert("Gagal masuk dengan Google: " + (error instanceof Error ? error.message : String(error)));
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      // Revert back local storage state
      const savedMembers = localStorage.getItem('nutasi_members');
      setMembers(savedMembers ? JSON.parse(savedMembers) : initialMembers);

      const savedSchedules = localStorage.getItem('nutasi_schedules');
      setSchedules(savedSchedules ? JSON.parse(savedSchedules) : initialSchedules);

      const savedInventory = localStorage.getItem('nutasi_inventory');
      setInventory(savedInventory ? JSON.parse(savedInventory) : initialInventory);

      const savedBorrowing = localStorage.getItem('nutasi_borrowing_logs');
      setBorrowingLogs(savedBorrowing ? JSON.parse(savedBorrowing) : initialBorrowingLogs);

      const savedDocuments = localStorage.getItem('nutasi_documents');
      setDocuments(savedDocuments ? JSON.parse(savedDocuments) : initialDocs);

      const savedNotifications = localStorage.getItem('nutasi_notifications');
      setNotifications(savedNotifications ? JSON.parse(savedNotifications) : initialNotifications);
    } catch (error) {
      console.error("Sign-out failed", error);
    }
  };


  // --- CRUD ACTIONS BOUND TO FIRESTORE / LOCAL STORAGE ---

  // 1. Schedules
  const addSchedule = async (sched: Omit<Schedule, 'id'>) => {
    const newSched: Schedule = {
      ...sched,
      id: `s-${Date.now()}`
    };
    if (user) {
      try {
        await setDoc(doc(db, 'schedules', newSched.id), newSched);
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `schedules/${newSched.id}`);
      }
    } else {
      setSchedules(prev => [newSched, ...prev]);
    }
    
    await addNotification({
      title: 'Jadwal Baru Ditambahkan',
      message: `Jadwal "${newSched.title}" baru saja didaftarkan oleh Sekretaris.`,
      type: 'schedule',
      severity: 'success',
      relatedId: newSched.id
    });
  };

  const updateSchedule = async (updated: Schedule) => {
    if (user) {
      try {
        await setDoc(doc(db, 'schedules', updated.id), updated);
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `schedules/${updated.id}`);
      }
    } else {
      setSchedules(prev => prev.map(s => s.id === updated.id ? updated : s));
    }
  };

  const deleteSchedule = async (id: string) => {
    if (user) {
      try {
        await deleteDoc(doc(db, 'schedules', id));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `schedules/${id}`);
      }
    } else {
      setSchedules(prev => prev.filter(s => s.id !== id));
    }
  };

  // 2. Members
  const addMember = async (member: Omit<Member, 'id'>) => {
    const newMember: Member = {
      ...member,
      id: `m-${Date.now()}`
    };
    if (user) {
      try {
        await setDoc(doc(db, 'members', newMember.id), newMember);
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `members/${newMember.id}`);
      }
    } else {
      setMembers(prev => [...prev, newMember]);
    }
    
    await addNotification({
      title: 'Anggota Baru Bergabung',
      message: `${newMember.name} (NIM: ${newMember.nim}) telah terdaftar sebagai ${newMember.role} Nutasi.`,
      type: 'general',
      severity: 'info'
    });
  };

  const updateMember = async (updated: Member) => {
    if (user) {
      try {
        await setDoc(doc(db, 'members', updated.id), updated);
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `members/${updated.id}`);
      }
    } else {
      setMembers(prev => prev.map(m => m.id === updated.id ? updated : m));
    }
  };

  const deleteMember = async (id: string) => {
    if (user) {
      try {
        await deleteDoc(doc(db, 'members', id));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `members/${id}`);
      }
    } else {
      setMembers(prev => prev.filter(m => m.id !== id));
    }
  };

  // 3. Inventory
  const addInventoryItem = async (item: Omit<InventoryItem, 'id' | 'status'>) => {
    const newItem: InventoryItem = {
      ...item,
      id: `i-${Date.now()}`,
      status: 'Tersedia'
    };
    if (user) {
      try {
        await setDoc(doc(db, 'inventory', newItem.id), newItem);
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `inventory/${newItem.id}`);
      }
    } else {
      setInventory(prev => [...prev, newItem]);
    }
    
    await addNotification({
      title: 'Inventaris Ditambahkan',
      message: `Alat baru "${newItem.name} (${newItem.brand})" didaftarkan ke gudang penyimpanan.`,
      type: 'system',
      severity: 'success'
    });
  };

  const updateInventoryItem = async (updated: InventoryItem) => {
    if (user) {
      try {
        await setDoc(doc(db, 'inventory', updated.id), updated);
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `inventory/${updated.id}`);
      }
    } else {
      setInventory(prev => prev.map(i => i.id === updated.id ? updated : i));
    }
  };

  const deleteInventoryItem = async (id: string) => {
    const item = inventory.find(i => i.id === id);
    if (item?.status === 'Dipinjam') {
      alert('Alat musik sedang dipinjam! Selesaikan peminjaman terlebih dahulu sebelum menghapus alat.');
      return;
    }
    if (user) {
      try {
        await deleteDoc(doc(db, 'inventory', id));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `inventory/${id}`);
      }
    } else {
      setInventory(prev => prev.filter(i => i.id !== id));
    }
  };

  // 4. Borrowing Logs
  const borrowItem = async (log: Omit<BorrowingLog, 'id' | 'borrowDate' | 'returnDate' | 'status'>) => {
    const todayString = '2026-06-02';
    const newLog: BorrowingLog = {
      ...log,
      id: `b-${Date.now()}`,
      borrowDate: todayString,
      returnDate: null,
      status: 'Aktif'
    };

    if (user) {
      try {
        // Atomic operations simulator (Wait, rules verify inventory existence and writes logs)
        await setDoc(doc(db, 'borrowingLogs', newLog.id), newLog);
        
        // Update inventory reference
        const relatedItem = inventory.find(i => i.id === log.inventoryId);
        if (relatedItem) {
          await setDoc(doc(db, 'inventory', relatedItem.id), {
            ...relatedItem,
            status: 'Dipinjam'
          });
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `borrowingLogs/${newLog.id}`);
      }
    } else {
      setBorrowingLogs(prev => [newLog, ...prev]);
      setInventory(prev => prev.map(item => {
        if (item.id === log.inventoryId) {
          return { ...item, status: 'Dipinjam' as const };
        }
        return item;
      }));
    }

    await addNotification({
      title: 'Peminjaman Inventaris Baru',
      message: `${newLog.borrowerName} meminjam "${newLog.inventoryName}" hingga tenggat ${newLog.returnDeadline}.`,
      type: 'borrowing',
      severity: 'info',
      relatedId: newLog.id
    });
  };

  const returnItem = async (logId: string, notes?: string) => {
    const checkLog = borrowingLogs.find(l => l.id === logId);
    if (!checkLog) return;
    const todayString = '2026-06-02';

    const updatedLog: BorrowingLog = {
      ...checkLog,
      returnDate: todayString,
      status: 'Sudah Kembali' as const,
      notes: notes || checkLog.notes
    };

    if (user) {
      try {
        await setDoc(doc(db, 'borrowingLogs', logId), updatedLog);
        
        const relatedItem = inventory.find(i => i.id === checkLog.inventoryId);
        if (relatedItem) {
          await setDoc(doc(db, 'inventory', relatedItem.id), {
            ...relatedItem,
            status: 'Tersedia'
          });
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `borrowingLogs/${logId}`);
      }
    } else {
      setBorrowingLogs(prev => prev.map(log => log.id === logId ? updatedLog : log));
      setInventory(prev => prev.map(item => {
        if (item.id === checkLog.inventoryId) {
          return { ...item, status: 'Tersedia' as const };
        }
        return item;
      }));
    }

    await addNotification({
      title: 'Inventaris Telah Dikembalikan',
      message: `Alat "${checkLog.inventoryName}" telah dikembalikan oleh ${checkLog.borrowerName}. Kondisi dipastikan aman.`,
      type: 'borrowing',
      severity: 'success',
      relatedId: logId
    });
  };

  // 5. Digital Documents
  const addDocument = async (docObj: Omit<DocArchive, 'id' | 'date'>) => {
    const todayString = '2026-06-02';
    const newDoc: DocArchive = {
      ...docObj,
      id: `d-${Date.now()}`,
      date: todayString
    };

    if (user) {
      try {
        await setDoc(doc(db, 'documents', newDoc.id), newDoc);
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `documents/${newDoc.id}`);
      }
    } else {
      setDocuments(prev => [newDoc, ...prev]);
    }

    await addNotification({
      title: 'Arsip Dokumen Digital',
      message: `Dokumen "${newDoc.title}" (${newDoc.type}) berhasil diarsipkan secara digital.`,
      type: 'general',
      severity: 'success'
    });
  };

  const updateDocument = async (updated: DocArchive) => {
    if (user) {
      try {
        await setDoc(doc(db, 'documents', updated.id), updated);
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `documents/${updated.id}`);
      }
    } else {
      setDocuments(prev => prev.map(d => d.id === updated.id ? updated : d));
    }
  };

  const deleteDocument = async (id: string) => {
    if (user) {
      try {
        await deleteDoc(doc(db, 'documents', id));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `documents/${id}`);
      }
    } else {
      setDocuments(prev => prev.filter(d => d.id !== id));
    }
  };

  // 6. Notifications
  const addNotification = async (notif: Omit<AppNotification, 'id' | 'timestamp' | 'isRead'>) => {
    const now = new Date('2026-06-02T07:58:13Z');
    const newN: AppNotification = {
      ...notif,
      id: `n-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      timestamp: now.toISOString().replace(/\.\d+Z$/, ''),
      isRead: false
    };

    if (user) {
      try {
        await setDoc(doc(db, 'notifications', newN.id), newN);
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `notifications/${newN.id}`);
      }
    } else {
      setNotifications(prev => [newN, ...prev]);
    }
  };

  const markNotificationRead = async (id: string) => {
    const notifObj = notifications.find(n => n.id === id);
    if (!notifObj) return;

    if (user) {
      try {
        await setDoc(doc(db, 'notifications', id), {
          ...notifObj,
          isRead: true
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `notifications/${id}`);
      }
    } else {
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
    }
  };

  const clearNotifications = async () => {
    if (user) {
      try {
        for (const n of notifications) {
          await deleteDoc(doc(db, 'notifications', n.id));
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, 'notifications');
      }
    } else {
      setNotifications([]);
    }
  };

  return {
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
    
    // Setters
    setMembers,
    setSchedules,
    setInventory,
    setBorrowingLogs,
    setDocuments,
    setNotifications,

    // CRUD operations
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
    updateDocument,
    deleteDocument,
    
    markNotificationRead,
    clearNotifications,
    addNotification
  };
}
