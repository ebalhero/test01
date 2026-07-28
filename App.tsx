import React, { useState } from 'react';
import { 
  Film, 
  BookOpen, 
  Image as ImageIcon, 
  CheckCircle2, 
  Lock, 
  LogOut, 
  KeyRound, 
  Plus, 
  Clock, 
  UserCheck, 
  Sparkles,
  ChevronRight,
  X,
  AlertCircle
} from 'lucide-react';

const DEFAULT_CLIENTS = [
  {
    id: "WED2026-001",
    password: "123",
    customName: "Aiman & Aisyah",
    eventDate: "12 Disember 2026",
    studioNote: "Terima kasih kerana memilih lxfilmspro! Progres gambar teaser dan video nikah sedang disiap kemas.",
    items: {
      teaserPhoto: { internalProgress: 100, clientStatus: "dapat", dueDate: "2026-12-14", label: "Teaser Photo", category: "photo" },
      nikahPhoto: { internalProgress: 75, clientStatus: "dapat_50", dueDate: "2026-12-18", label: "Nikah Photo", category: "photo" },
      sandingPhoto: { internalProgress: 40, clientStatus: "belum_dapat", dueDate: "2026-12-22", label: "Sanding Photo", category: "photo" },
      tandangPhoto: { internalProgress: 10, clientStatus: "belum_dapat", dueDate: "2026-12-28", label: "Tandang Photo", category: "photo" },
      
      nikahVideo: { internalProgress: 85, clientStatus: "dapat_50", dueDate: "2026-12-20", label: "Nikah Video", category: "video" },
      sandingVideo: { internalProgress: 30, clientStatus: "belum_dapat", dueDate: "2026-12-25", label: "Sanding Video", category: "video" },
      
      selectionPhotos: { internalProgress: 100, clientStatus: "dapat", dueDate: "2026-12-15", label: "Selection Photos", category: "album" },
      draftAlbum: { internalProgress: 60, clientStatus: "dapat_50", dueDate: "2027-01-05", label: "Draft Album", category: "album" },
      printingAlbum: { internalProgress: 0, clientStatus: "belum_dapat", dueDate: "2027-01-20", label: "Printing Album", category: "album" },
      postingAlbum: { internalProgress: 0, clientStatus: "belum_dapat", dueDate: "2027-02-01", label: "Posting Album", category: "album" }
    }
  },
  {
    id: "WED2026-002",
    password: "456",
    customName: "Danial & Sarah",
    eventDate: "20 Januari 2027",
    studioNote: "Sesi pemilihan gambar telah bermula. Sila buat pengesahan pemilihan dalam portal.",
    items: {
      teaserPhoto: { internalProgress: 100, clientStatus: "dapat", dueDate: "2027-01-22", label: "Teaser Photo", category: "photo" },
      nikahPhoto: { internalProgress: 90, clientStatus: "dapat", dueDate: "2027-01-25", label: "Nikah Photo", category: "photo" },
      sandingPhoto: { internalProgress: 80, clientStatus: "dapat_50", dueDate: "2027-01-28", label: "Sanding Photo", category: "photo" },
      tandangPhoto: { internalProgress: 0, clientStatus: "belum_dapat", dueDate: "2027-02-02", label: "Tandang Photo", category: "photo" },
      nikahVideo: { internalProgress: 50, clientStatus: "dapat_50", dueDate: "2027-02-05", label: "Nikah Video", category: "video" },
      sandingVideo: { internalProgress: 20, clientStatus: "belum_dapat", dueDate: "2027-02-10", label: "Sanding Video", category: "video" },
      selectionPhotos: { internalProgress: 40, clientStatus: "belum_dapat", dueDate: "2027-02-15", label: "Selection Photos", category: "album" },
      draftAlbum: { internalProgress: 0, clientStatus: "belum_dapat", dueDate: "2027-02-20", label: "Draft Album", category: "album" },
      printingAlbum: { internalProgress: 0, clientStatus: "belum_dapat", dueDate: "2027-03-01", label: "Printing Album", category: "album" },
      postingAlbum: { internalProgress: 0, clientStatus: "belum_dapat", dueDate: "2027-03-10", label: "Posting Album", category: "album" }
    }
  }
];

export default function App() {
  const [clients, setClients] = useState(DEFAULT_CLIENTS);
  const [activeTab, setActiveTab] = useState('client_portal'); // 'client_portal' | 'admin_panel'
  
  // Client Authentication State
  const [loggedInClient, setLoggedInClient] = useState(null);
  const [clientIdInput, setClientIdInput] = useState('');
  const [clientPasswordInput, setClientPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');

  // Admin Authentication State
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [adminPasswordInput, setAdminPasswordInput] = useState('');
  const [adminError, setAdminError] = useState('');
  const [selectedAdminClientId, setSelectedAdminClientId] = useState('WED2026-001');

  // Notification Toast State
  const [toastMessage, setToastMessage] = useState('');

  const showNotification = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage('');
    }, 3500);
  };

  // Client Login Handler
  const handleClientLogin = (e) => {
    e.preventDefault();
    const found = clients.find(c => c.id.toUpperCase() === clientIdInput.trim().toUpperCase() && c.password === clientPasswordInput.trim());
    if (found) {
      setLoggedInClient(found);
      setLoginError('');
      showNotification(`Selamat Datang, ${found.customName}!`);
    } else {
      setLoginError('ID Unik atau Kata Laluan tidak sah. Sila semak semula.');
    }
  };

  const handleClientLogout = () => {
    setLoggedInClient(null);
    setClientIdInput('');
    setClientPasswordInput('');
    showNotification('Log keluar berjaya.');
  };

  // Switch to Admin Tab with Security Check
  const handleTabSwitch = (tab) => {
    if (tab === 'admin_panel' && !isAdminAuthenticated) {
      setShowAdminModal(true);
      return;
    }
    setActiveTab(tab);
  };

  // Admin Verification
  const handleAdminAuth = (e) => {
    e.preventDefault();
    if (adminPasswordInput === 'admin123') {
      setIsAdminAuthenticated(true);
      setShowAdminModal(false);
      setAdminPasswordInput('');
      setAdminError('');
      setActiveTab('admin_panel');
      showNotification('Sesi Admin Studio Diaktifkan.');
    } else {
      setAdminError('Kata laluan admin tidak sah.');
    }
  };

  const handleAdminLogout = () => {
    setIsAdminAuthenticated(false);
    setActiveTab('client_portal');
    showNotification('Sesi Admin Ditamatkan.');
  };

  // Update internal progress percentage
  const handleUpdateInternalProgress = (clientId, itemKey, newProgress) => {
    const val = Math.max(0, Math.min(100, Number(newProgress)));
    setClients(prev => prev.map(client => {
      if (client.id === clientId) {
        return {
          ...client,
          items: {
            ...client.items,
            [itemKey]: {
              ...client.items[itemKey],
              internalProgress: val
            }
          }
        };
      }
      return client;
    }));

    // Keep active logged-in client view synchronized
    if (loggedInClient && loggedInClient.id === clientId) {
      setLoggedInClient(prev => ({
        ...prev,
        items: {
          ...prev.items,
          [itemKey]: {
            ...prev.items[itemKey],
            internalProgress: val
          }
        }
      }));
    }
  };

  // Update Due Date
  const handleUpdateDueDate = (clientId, itemKey, newDueDate) => {
    setClients(prev => prev.map(client => {
      if (client.id === clientId) {
        return {
          ...client,
          items: {
            ...client.items,
            [itemKey]: {
              ...client.items[itemKey],
              dueDate: newDueDate
            }
          }
        };
      }
      return client;
    }));

    if (loggedInClient && loggedInClient.id === clientId) {
      setLoggedInClient(prev => ({
        ...prev,
        items: {
          ...prev.items,
          [itemKey]: {
            ...prev.items[itemKey],
            dueDate: newDueDate
          }
        }
      }));
    }
  };

  // Update Client Status (belum_dapat, dapat_50, dapat)
  const handleUpdateClientStatus = (itemKey, newStatus) => {
    if (!loggedInClient) return;

    const updatedClient = {
      ...loggedInClient,
      items: {
        ...loggedInClient.items,
        [itemKey]: {
          ...loggedInClient.items[itemKey],
          clientStatus: newStatus
        }
      }
    };

    setLoggedInClient(updatedClient);

    setClients(prev => prev.map(client => {
      if (client.id === loggedInClient.id) {
        return updatedClient;
      }
      return client;
    }));

    const statusLabel = newStatus === 'dapat' ? 'Dapat' : newStatus === 'dapat_50' ? 'Dapat 50%' : 'Belum Dapat';
    showNotification(`Status "${loggedInClient.items[itemKey].label}" dikemaskini: ${statusLabel}`);
  };

  // Update Custom Name & Studio Note from Admin
  const handleUpdateClientMetadata = (clientId, newName, newNote, newDate) => {
    setClients(prev => prev.map(client => {
      if (client.id === clientId) {
        return {
          ...client,
          customName: newName,
          studioNote: newNote,
          eventDate: newDate
        };
      }
      return client;
    }));

    if (loggedInClient && loggedInClient.id === clientId) {
      setLoggedInClient(prev => ({
        ...prev,
        customName: newName,
        studioNote: newNote,
        eventDate: newDate
      }));
    }
  };

  // Create New Client Account
  const handleAddNewClient = () => {
    const newNum = clients.length + 1;
    const newId = `WED2026-00${newNum}`;
    const newClient = {
      id: newId,
      password: "123",
      customName: `Pengantin Baru ${newNum}`,
      eventDate: "Tarikh Belum Ditetapkan",
      studioNote: "Selamat datang ke portal rasmi lxfilmspro!",
      items: {
        teaserPhoto: { internalProgress: 0, clientStatus: "belum_dapat", dueDate: "2026-12-31", label: "Teaser Photo", category: "photo" },
        nikahPhoto: { internalProgress: 0, clientStatus: "belum_dapat", dueDate: "2026-12-31", label: "Nikah Photo", category: "photo" },
        sandingPhoto: { internalProgress: 0, clientStatus: "belum_dapat", dueDate: "2026-12-31", label: "Sanding Photo", category: "photo" },
        tandangPhoto: { internalProgress: 0, clientStatus: "belum_dapat", dueDate: "2026-12-31", label: "Tandang Photo", category: "photo" },
        nikahVideo: { internalProgress: 0, clientStatus: "belum_dapat", dueDate: "2026-12-31", label: "Nikah Video", category: "video" },
        sandingVideo: { internalProgress: 0, clientStatus: "belum_dapat", dueDate: "2026-12-31", label: "Sanding Video", category: "video" },
        selectionPhotos: { internalProgress: 0, clientStatus: "belum_dapat", dueDate: "2026-12-31", label: "Selection Photos", category: "album" },
        draftAlbum: { internalProgress: 0, clientStatus: "belum_dapat", dueDate: "2026-12-31", label: "Draft Album", category: "album" },
        printingAlbum: { internalProgress: 0, clientStatus: "belum_dapat", dueDate: "2026-12-31", label: "Printing Album", category: "album" },
        postingAlbum: { internalProgress: 0, clientStatus: "belum_dapat", dueDate: "2026-12-31", label: "Posting Album", category: "album" }
      }
    };
    setClients(prev => [...prev, newClient]);
    setSelectedAdminClientId(newId);
    showNotification(`Akaun Client Baru (${newId}) Berjaya Dicipta! Password: 123`);
  };

  const selectedAdminClient = clients.find(c => c.id === selectedAdminClientId) || clients[0];

  return (
    <div className="min-h-screen bg-stone-50/80 text-stone-800 font-sans antialiased pb-20 selection:bg-amber-100 selection:text-amber-900">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 bg-stone-900 text-white text-xs font-medium px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2 border border-stone-700 animate-bounce">
          <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header Bar */}
      <header className="bg-white/90 backdrop-blur-md border-b border-stone-200/80 sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Title & Subheading */}
          <div>
            <h1 className="text-xl font-bold tracking-tight text-stone-900 font-sans">
              UPDATE & PROGRESS
            </h1>
            <p className="text-xs font-medium text-stone-500 tracking-wide">
              lxfilmspro
            </p>
          </div>

          {/* Tab Switcher */}
          <div className="flex items-center gap-1.5 bg-stone-100/80 p-1 rounded-2xl border border-stone-200/60">
            <button
              onClick={() => handleTabSwitch('client_portal')}
              className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all ${
                activeTab === 'client_portal'
                  ? 'bg-white text-stone-900 shadow-sm border border-stone-200/80'
                  : 'text-stone-500 hover:text-stone-800'
              }`}
            >
              Client Portal
            </button>
            <button
              onClick={() => handleTabSwitch('admin_panel')}
              className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all flex items-center gap-1.5 ${
                activeTab === 'admin_panel'
                  ? 'bg-stone-900 text-white shadow-sm'
                  : 'text-stone-500 hover:text-stone-800'
              }`}
            >
              {!isAdminAuthenticated && <Lock className="w-3 h-3 text-stone-400" />}
              <span>Internal Admin</span>
            </button>
          </div>

        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-5xl mx-auto px-4 mt-8">

        {/* ==================================================================== */}
        {/* VIEW 1: CLIENT PORTAL MODE                                          */}
        {/* ==================================================================== */}
        {activeTab === 'client_portal' && (
          <div>
            {!loggedInClient ? (
              <div className="max-w-md mx-auto bg-white border border-stone-200/80 rounded-3xl p-8 shadow-sm my-8">
                <div className="text-center mb-6">
                  <div className="w-12 h-12 bg-amber-50 text-amber-800 rounded-2xl flex items-center justify-center mx-auto mb-3 border border-amber-200/60">
                    <KeyRound className="w-6 h-6" />
                  </div>
                  <h2 className="text-lg font-bold text-stone-900">Log Masuk Client</h2>
                  <p className="text-xs text-stone-500 mt-1">
                    Masukkan ID Unik & Kata Laluan projek perkahwinan anda
                  </p>
                </div>

                <form onSubmit={handleClientLogin} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-stone-600 mb-1.5 uppercase tracking-wide">
                      ID Unik Client
                    </label>
                    <input
                      type="text"
                      placeholder="Contoh: WED2026-001"
                      value={clientIdInput}
                      onChange={(e) => setClientIdInput(e.target.value)}
                      className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-2xl text-sm focus:outline-none focus:border-amber-600 font-mono text-stone-900"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-600 mb-1.5 uppercase tracking-wide">
                      Kata Laluan
                    </label>
                    <input
                      type="password"
                      placeholder="Masukkan kata laluan"
                      value={clientPasswordInput}
                      onChange={(e) => setClientPasswordInput(e.target.value)}
                      className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-2xl text-sm focus:outline-none focus:border-amber-600 text-stone-900"
                      required
                    />
                  </div>

                  {loginError && (
                    <div className="p-3 bg-rose-50 border border-rose-200 rounded-2xl text-xs text-rose-700 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
                      <span>{loginError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3.5 px-4 bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold rounded-2xl shadow-sm transition flex items-center justify-center gap-2"
                  >
                    <span>Buka Dashboard Saya</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </form>

                <div className="mt-8 pt-6 border-t border-stone-100 text-center">
                  <p className="text-[11px] text-stone-400 font-medium">
                    Demo Accounts: <span className="font-mono text-stone-600 font-bold">WED2026-001</span> (Pass: <span className="font-mono text-stone-600 font-bold">123</span>)
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-8">
                
                {/* Client Welcome Banner */}
                <div className="bg-white border border-stone-200/80 rounded-3xl p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-amber-800 rounded-full border border-amber-200/60 text-[11px] font-semibold mb-2">
                      <UserCheck className="w-3.5 h-3.5" />
                      <span>Client ID: {loggedInClient.id}</span>
                    </div>
                    <h2 className="text-2xl font-extrabold text-stone-900">
                      {loggedInClient.customName}
                    </h2>
                    <p className="text-xs text-stone-500 mt-1 flex items-center gap-2">
                      <span>Tarikh Majlis: <strong className="text-stone-700">{loggedInClient.eventDate}</strong></span>
                    </p>
                  </div>

                  <button
                    onClick={handleClientLogout}
                    className="px-4 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold rounded-2xl border border-stone-200/80 transition flex items-center gap-2 shrink-0"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Log Keluar</span>
                  </button>
                </div>

                {/* Studio Note Banner */}
                {loggedInClient.studioNote && (
                  <div className="bg-amber-50/60 border border-amber-200/70 rounded-2xl p-4 text-xs text-amber-900 flex items-start gap-3">
                    <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="font-semibold block mb-0.5">Nota Rasmi lxfilmspro:</strong>
                      <p className="text-amber-800/90 leading-relaxed">{loggedInClient.studioNote}</p>
                    </div>
                  </div>
                )}

                {/* SECTION 1: YOUR PHOTOS PROGRESS */}
                <div className="bg-white border border-stone-200/80 rounded-3xl p-6 shadow-sm">
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b border-stone-100">
                    <div className="p-2.5 rounded-2xl bg-stone-100 text-stone-700 border border-stone-200/60">
                      <ImageIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-stone-900">Your Photos Progress</h3>
                      <p className="text-xs text-stone-500">Progres kemasan visual & suntingan warna gambar</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <ProgressCard 
                      item={loggedInClient.items.teaserPhoto} 
                      onSetStatus={(status) => handleUpdateClientStatus('teaserPhoto', status)}
                    />
                    <ProgressCard 
                      item={loggedInClient.items.nikahPhoto} 
                      onSetStatus={(status) => handleUpdateClientStatus('nikahPhoto', status)}
                    />
                    <ProgressCard 
                      item={loggedInClient.items.sandingPhoto} 
                      onSetStatus={(status) => handleUpdateClientStatus('sandingPhoto', status)}
                    />
                    <ProgressCard 
                      item={loggedInClient.items.tandangPhoto} 
                      onSetStatus={(status) => handleUpdateClientStatus('tandangPhoto', status)}
                    />
                  </div>
                </div>

                {/* SECTION 2: YOUR CINEMATIC VIDEOS */}
                <div className="bg-white border border-stone-200/80 rounded-3xl p-6 shadow-sm">
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b border-stone-100">
                    <div className="p-2.5 rounded-2xl bg-stone-100 text-stone-700 border border-stone-200/60">
                      <Film className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-stone-900">Your Cinematic Videos</h3>
                      <p className="text-xs text-stone-500">Suntingan filem sinematik, audio & montaj video</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <ProgressCard 
                      item={loggedInClient.items.nikahVideo} 
                      onSetStatus={(status) => handleUpdateClientStatus('nikahVideo', status)}
                    />
                    <ProgressCard 
                      item={loggedInClient.items.sandingVideo} 
                      onSetStatus={(status) => handleUpdateClientStatus('sandingVideo', status)}
                    />
                  </div>
                </div>

                {/* SECTION 3: ALBUM & FRAME PROGRESS */}
                <div className="bg-white border border-stone-200/80 rounded-3xl p-6 shadow-sm">
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b border-stone-100">
                    <div className="p-2.5 rounded-2xl bg-stone-100 text-stone-700 border border-stone-200/60">
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-stone-900">Album & Frame Progress</h3>
                      <p className="text-xs text-stone-500">Susun atur, draf reka bentuk, percetakan & penghantaran</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <ProgressCard 
                      item={loggedInClient.items.selectionPhotos} 
                      onSetStatus={(status) => handleUpdateClientStatus('selectionPhotos', status)}
                    />
                    <ProgressCard 
                      item={loggedInClient.items.draftAlbum} 
                      onSetStatus={(status) => handleUpdateClientStatus('draftAlbum', status)}
                    />
                    <ProgressCard 
                      item={loggedInClient.items.printingAlbum} 
                      onSetStatus={(status) => handleUpdateClientStatus('printingAlbum', status)}
                    />
                    <ProgressCard 
                      item={loggedInClient.items.postingAlbum} 
                      onSetStatus={(status) => handleUpdateClientStatus('postingAlbum', status)}
                    />
                  </div>
                </div>

              </div>
            )}
          </div>
        )}

        {/* ==================================================================== */}
        {/* VIEW 2: INTERNAL STUDIO ADMIN PANEL                                 */}
        {/* ==================================================================== */}
        {activeTab === 'admin_panel' && isAdminAuthenticated && (
          <div className="space-y-8">
            
            {/* Admin Controls Bar */}
            <div className="bg-stone-900 text-white rounded-3xl p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-bold tracking-wider text-amber-400 uppercase bg-stone-800 px-3 py-1 rounded-full border border-stone-700">
                  Internal Studio Dashboard
                </span>
                <h2 className="text-xl font-bold mt-2">Kawalan Progres Client</h2>
                <p className="text-xs text-stone-400 mt-0.5">Kemaskini nama, peratusan progres, dan due date secara realtime</p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={handleAddNewClient}
                  className="px-4 py-2.5 bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold rounded-2xl shadow-sm transition flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>Tambah Client Baru</span>
                </button>

                <button
                  onClick={handleAdminLogout}
                  className="px-4 py-2.5 bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-semibold rounded-2xl border border-stone-700 transition flex items-center gap-1.5"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Kunci Admin</span>
                </button>
              </div>
            </div>

            {/* Client Selector & Metadata Form */}
            <div className="bg-white border border-stone-200/80 rounded-3xl p-6 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-100 pb-5">
                <div>
                  <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-1">
                    Pilih Client Untuk Dikemaskini:
                  </label>
                  <select
                    value={selectedAdminClientId}
                    onChange={(e) => setSelectedAdminClientId(e.target.value)}
                    className="bg-stone-50 border border-stone-200 rounded-2xl px-4 py-2.5 text-sm font-bold text-stone-900 focus:outline-none focus:border-amber-600"
                  >
                    {clients.map(c => (
                      <option key={c.id} value={c.id}>
                        {c.id} - {c.customName}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="text-xs text-stone-500 font-mono bg-stone-100 px-3.5 py-2 rounded-2xl border border-stone-200/60">
                  Password Client: <strong className="text-stone-900 font-bold">{selectedAdminClient.password}</strong>
                </div>
              </div>

              {/* Edit Custom Name & Studio Note */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-600 mb-1">Nama Pasangan (Custom Name):</label>
                  <input
                    type="text"
                    value={selectedAdminClient.customName}
                    onChange={(e) => handleUpdateClientMetadata(selectedAdminClient.id, e.target.value, selectedAdminClient.studioNote, selectedAdminClient.eventDate)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2 text-xs font-bold text-stone-900 focus:outline-none focus:border-amber-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-600 mb-1">Tarikh Majlis:</label>
                  <input
                    type="text"
                    value={selectedAdminClient.eventDate}
                    onChange={(e) => handleUpdateClientMetadata(selectedAdminClient.id, selectedAdminClient.customName, selectedAdminClient.studioNote, e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2 text-xs text-stone-900 focus:outline-none focus:border-amber-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-600 mb-1">Nota Khas Studio (Paparan Client):</label>
                  <input
                    type="text"
                    value={selectedAdminClient.studioNote}
                    onChange={(e) => handleUpdateClientMetadata(selectedAdminClient.id, selectedAdminClient.customName, e.target.value, selectedAdminClient.eventDate)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2 text-xs text-stone-900 focus:outline-none focus:border-amber-600"
                  />
                </div>
              </div>
            </div>

            {/* Progress Sliders & Due Date Editing */}
            <div className="bg-white border border-stone-200/80 rounded-3xl p-6 shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-stone-100 pb-3">
                <h3 className="text-xs font-bold text-stone-600 uppercase tracking-wider">
                  Kemaskini Progres & Due Date Studio
                </h3>
                <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200/60 font-medium">
                  Disimpan Automatik
                </span>
              </div>

              {/* Photos */}
              <div>
                <h4 className="text-xs font-bold text-stone-700 mb-3 flex items-center gap-1.5 uppercase tracking-wide">
                  <ImageIcon className="w-3.5 h-3.5 text-stone-500" />
                  <span>1. Your Photos Progress</span>
                </h4>
                <div className="space-y-3">
                  {['teaserPhoto', 'nikahPhoto', 'sandingPhoto', 'tandangPhoto'].map(key => (
                    <AdminProgressSlider 
                      key={key}
                      clientId={selectedAdminClient.id}
                      itemKey={key}
                      itemData={selectedAdminClient.items[key]}
                      onUpdateProgress={handleUpdateInternalProgress}
                      onUpdateDueDate={handleUpdateDueDate}
                    />
                  ))}
                </div>
              </div>

              {/* Videos */}
              <div className="pt-4 border-t border-stone-100">
                <h4 className="text-xs font-bold text-stone-700 mb-3 flex items-center gap-1.5 uppercase tracking-wide">
                  <Film className="w-3.5 h-3.5 text-stone-500" />
                  <span>2. Your Cinematic Videos</span>
                </h4>
                <div className="space-y-3">
                  {['nikahVideo', 'sandingVideo'].map(key => (
                    <AdminProgressSlider 
                      key={key}
                      clientId={selectedAdminClient.id}
                      itemKey={key}
                      itemData={selectedAdminClient.items[key]}
                      onUpdateProgress={handleUpdateInternalProgress}
                      onUpdateDueDate={handleUpdateDueDate}
                    />
                  ))}
                </div>
              </div>

              {/* Album & Frame Progress */}
              <div className="pt-4 border-t border-stone-100">
                <h4 className="text-xs font-bold text-stone-700 mb-3 flex items-center gap-1.5 uppercase tracking-wide">
                  <BookOpen className="w-3.5 h-3.5 text-stone-500" />
                  <span>3. Album & Frame Progress</span>
                </h4>
                <div className="space-y-3">
                  {['selectionPhotos', 'draftAlbum', 'printingAlbum', 'postingAlbum'].map(key => (
                    <AdminProgressSlider 
                      key={key}
                      clientId={selectedAdminClient.id}
                      itemKey={key}
                      itemData={selectedAdminClient.items[key]}
                      onUpdateProgress={handleUpdateInternalProgress}
                      onUpdateDueDate={handleUpdateDueDate}
                    />
                  ))}
                </div>
              </div>

            </div>

          </div>
        )}

      </main>

      {}
      {showAdminModal && (
        <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-xl border border-stone-200 animate-fadeIn relative">
            <button
              onClick={() => setShowAdminModal(false)}
              className="absolute top-4 right-4 p-1 rounded-full hover:bg-stone-100 text-stone-400"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="text-center mb-5">
              <div className="w-10 h-10 bg-stone-900 text-white rounded-2xl flex items-center justify-center mx-auto mb-2">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-stone-900">Akses Admin Studio</h3>
              <p className="text-xs text-stone-500 mt-0.5">Sila masukkan kata laluan keselamatan admin</p>
            </div>

            <form onSubmit={handleAdminAuth} className="space-y-4">
              <div>
                <input
                  type="password"
                  placeholder="Kata Laluan Admin (admin123)"
                  value={adminPasswordInput}
                  onChange={(e) => setAdminPasswordInput(e.target.value)}
                  className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-2xl text-xs text-stone-900 focus:outline-none focus:border-stone-900"
                  autoFocus
                  required
                />
              </div>

              {adminError && (
                <p className="text-[11px] text-rose-600 font-medium text-center">{adminError}</p>
              )}

              <button
                type="submit"
                className="w-full py-3 bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold rounded-2xl transition"
              >
                Sahkan & Masuk Panel Admin
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

/* ==================================================================== */
/* COMPONENT: PROGRESS CARD (Client View)                               */
/* ==================================================================== */
function ProgressCard({ item, onSetStatus }) {
  if (!item) return null;

  const percent = item.internalProgress || 0;
  const status = item.clientStatus || 'belum_dapat'; // 'belum_dapat', 'dapat_50', 'dapat'
  const isCompleted = percent === 100 || status === 'dapat';

  let statusBadgeText = "Belum Dapat";
  let statusBadgeBg = "bg-stone-100 text-stone-500 border-stone-200/60";

  if (status === 'dapat') {
    statusBadgeText = "Dapat (100%)";
    statusBadgeBg = "bg-emerald-50 text-emerald-800 border-emerald-200/60";
  } else if (status === 'dapat_50') {
    statusBadgeText = "Dapat 50%";
    statusBadgeBg = "bg-amber-50 text-amber-800 border-amber-200/60";
  }

  return (
    <div className={`border rounded-2xl p-5 transition shadow-sm flex flex-col justify-between space-y-4 ${
      isCompleted ? 'bg-emerald-50/40 border-emerald-200/70' : 'bg-stone-50/50 border-stone-200/80 hover:border-stone-300'
    }`}>
      
      {/* Title & Status Badge */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2 min-w-0">
            {isCompleted && (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            )}
            <h4 className={`font-semibold text-sm transition-all truncate ${
              isCompleted 
                ? 'line-through text-emerald-800/80 decoration-emerald-600/70 decoration-2' 
                : 'text-stone-900'
            }`}>
              {item.label}
            </h4>
          </div>
          <span className={`text-[10px] font-medium px-2.5 py-0.5 rounded-full border shrink-0 ${statusBadgeBg}`}>
            {statusBadgeText}
          </span>
        </div>

        {/* Realtime Due Date Display */}
        <div className="bg-white/80 border border-stone-200/60 rounded-xl px-3 py-2 text-xs flex items-center justify-between mb-3 text-stone-600">
          <span className="font-semibold text-stone-500 text-[11px] uppercase tracking-wider flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-amber-600" />
            Due Date:
          </span>
          <span className="font-medium font-mono text-stone-800">
            {item.dueDate ? item.dueDate : 'Belum Ditetapkan'}
          </span>
        </div>

        {/* Progress & Update Bar */}
        <div>
          <div className="flex justify-between items-center text-xs text-stone-500 mb-1.5 font-sans">
            <span className="font-semibold text-stone-600">Progress & Update:</span>
            <span className={`font-bold ${isCompleted ? 'text-emerald-700' : 'text-stone-800'}`}>
              {percent}%
            </span>
          </div>
          
          <div className="w-full bg-stone-200/70 rounded-full h-2.5 border border-stone-200/60 overflow-hidden">
            <div 
              className={`h-full rounded-full transition-all duration-500 ${
                isCompleted 
                  ? 'bg-emerald-500 shadow-sm' 
                  : 'bg-amber-500'
              }`}
              style={{ width: `${percent}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* 3 Status Buttons for Client */}
      <div className="pt-3 border-t border-stone-200/60 space-y-2">
        <div className="text-[11px] font-semibold text-stone-500 uppercase tracking-wide">
          Status Penerimaan Client:
        </div>
        
        <div className="grid grid-cols-3 gap-1.5">
          <button
            type="button"
            onClick={() => onSetStatus('belum_dapat')}
            className={`py-1.5 px-2 text-[11px] font-medium rounded-xl border transition text-center ${
              status === 'belum_dapat'
                ? 'bg-stone-800 text-white border-stone-800 shadow-sm'
                : 'bg-white hover:bg-stone-100 text-stone-600 border-stone-200'
            }`}
          >
            Belum Dapat
          </button>

          <button
            type="button"
            onClick={() => onSetStatus('dapat_50')}
            className={`py-1.5 px-2 text-[11px] font-medium rounded-xl border transition text-center ${
              status === 'dapat_50'
                ? 'bg-amber-600 text-white border-amber-600 shadow-sm'
                : 'bg-white hover:bg-stone-100 text-stone-600 border-stone-200'
            }`}
          >
            Dapat 50%
          </button>

          <button
            type="button"
            onClick={() => onSetStatus('dapat')}
            className={`py-1.5 px-2 text-[11px] font-medium rounded-xl border transition text-center ${
              status === 'dapat'
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                : 'bg-white hover:bg-stone-100 text-stone-600 border-stone-200'
            }`}
          >
            Dapat
          </button>
        </div>
      </div>

    </div>
  );
}

/* ==================================================================== */
/* COMPONENT: ADMIN PROGRESS & DUE DATE SLIDER                          */
/* ==================================================================== */
function AdminProgressSlider({ clientId, itemKey, itemData, onUpdateProgress, onUpdateDueDate }) {
  if (!itemData) return null;

  const percent = itemData.internalProgress;
  const status = itemData.clientStatus || 'belum_dapat';

  const statusText = status === 'dapat' ? 'Dapat' : status === 'dapat_50' ? 'Dapat 50%' : 'Belum Dapat';
  const statusColor = status === 'dapat' ? 'text-emerald-700 bg-emerald-50 border-emerald-200' : status === 'dapat_50' ? 'text-amber-700 bg-amber-50 border-amber-200' : 'text-stone-500 bg-stone-100 border-stone-200';

  return (
    <div className="bg-stone-50/70 border border-stone-200/70 rounded-xl p-3.5 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-semibold text-stone-800">{itemData.label}</span>
        
        <div className="flex items-center gap-2">
          <span className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${statusColor}`}>
            Client: {statusText}
          </span>

          <div className="flex items-center gap-1">
            <span className="text-stone-400 text-[11px]">Progress:</span>
            <input
              type="number"
              min="0"
              max="100"
              value={percent}
              onChange={(e) => onUpdateProgress(clientId, itemKey, e.target.value)}
              className="w-12 bg-white border border-stone-200 focus:border-amber-500 text-center text-stone-900 font-bold rounded py-0.5 text-xs"
            />
            <span className="text-stone-700 font-bold">%</span>
          </div>
        </div>
      </div>

      {/* Due Date & Slider Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
        <div className="flex items-center gap-2 bg-white border border-stone-200 px-2.5 py-1 rounded-lg">
          <span className="text-[10px] font-semibold text-stone-400 uppercase tracking-wide shrink-0">Due Date:</span>
          <input
            type="date"
            value={itemData.dueDate || ''}
            onChange={(e) => onUpdateDueDate(clientId, itemKey, e.target.value)}
            className="w-full text-xs text-stone-800 bg-transparent focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2 flex items-center">
          <input
            type="range"
            min="0"
            max="100"
            value={percent}
            onChange={(e) => onUpdateProgress(clientId, itemKey, e.target.value)}
            className="w-full accent-amber-600 bg-stone-200 h-1.5 rounded-lg cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}