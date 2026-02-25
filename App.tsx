
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import ActionHeader from './components/ActionHeader';
import ActionFooter from './components/ActionFooter';
import AssetForm from './components/AssetForm';
import AssetList from './components/AssetList';
import LogsHistory from './components/LogsHistory';
import RolloutModule from './components/RolloutModule';
import PCNamingModule from './components/PCNamingModule';
import BarcodeModule from './components/BarcodeModule';
import BarcodeDirectory from './components/BarcodeDirectory';
import InventoryDirectory from './components/InventoryDirectory';
import BorrowingPoleDirectory from './components/BorrowingPoleDirectory';
import InventoryAuditDirectory from './components/InventoryAuditDirectory';
import HelpdeskModule from './components/HelpdeskModule';
import RBACModule from './components/RBACModule';
import MappingModule from './components/MappingModule';
import SettingsModal from './components/SettingsModal';
import CreateUserModal from './components/CreateUserModal';
import UserManagementModule from './components/UserManagementModule';
import UserRegistrationModule from './components/UserRegistrationModule';
import MyProfileModal from './components/MyProfileModal';
import OfficeLocatorModule from './components/OfficeLocatorModule';
import { ProgressMetrics, PerformanceAreaChart, CircularInsightGroup, RightStatsConsole } from './components/DashboardCharts';
import { AssetData, NavTab, InventorySubTab, User, SystemUser } from './types';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [usernameInput, setUsernameInput] = useState('2015-3357');
  const [passwordInput, setPasswordInput] = useState('Admin@2025');
  const [showPassword, setShowPassword] = useState(false);
  const [stayLoggedIn, setStayLoggedIn] = useState(false);
  const [loginError, setLoginError] = useState('');
  
  const [currentTab, setCurrentTab] = useState<NavTab>("Dashboard");
  const [isFormMode, setIsFormMode] = useState(false);
  const [inventoryYear, setInventoryYear] = useState<string>("2025");
  const [showSettings, setShowSettings] = useState(false);
  const [showMyProfile, setShowMyProfile] = useState(false);
  const [showCreateUser, setShowCreateUser] = useState(false);
  
  const [activeFormCategory, setActiveFormCategory] = useState<InventorySubTab>("New Asset");
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
  const [editingAssetIndex, setEditingAssetIndex] = useState<number | null>(null);
  const [editingSystemUser, setEditingSystemUser] = useState<SystemUser | null>(null);
  const [globalConditionFilter, setGlobalConditionFilter] = useState<string>('All');

  // Application-wide Settings
  const [appSettings, setAppSettings] = useState({
    themeColor: 'Purple',
    fontSize: 'Medium',
    fontStyle: 'Standard (Plus Jakarta)',
    notifications: {
      health: true,
      inventory: true,
      security: true,
      team: true
    }
  });

  const [systemUsers, setSystemUsers] = useState<SystemUser[]>([
    {
      idNumber: '2015-3357',
      firstName: 'Resty',
      middleInitial: 'B.',
      lastName: 'Porras',
      username: 'rporras',
      zimbraAcct: 'rporras@iictd.gov.ph',
      mobileNumber: '+63 000 000 0000',
      designation: 'System Administrator',
      department: 'IICTD',
      division: 'Division 1',
      district: 'District 1',
      office: 'CO',
      type: 'Administrator',
      status: 'Active'
    }
  ]);

  const [barcodeRegistry, setBarcodeRegistry] = useState<any[]>([]);

  // Apply visual settings globally
  useEffect(() => {
    const root = document.documentElement;
    
    // Theme Color
    const colors: Record<string, string> = {
      Purple: '#825ee4',
      Sky: '#0ea5e9',
      Emerald: '#10b981',
      Rose: '#f43f5e',
      Amber: '#f59e0b'
    };
    const selectedColor = colors[appSettings.themeColor] || colors.Purple;
    root.style.setProperty('--brand-color', selectedColor);
    root.style.setProperty('--brand-color-glow', selectedColor + '66');

    // Font Scale
    const sizes: Record<string, string> = {
      Compact: '14px',
      Medium: '16px',
      Comfortable: '18px',
      'High Contrast Large': '20px'
    };
    root.style.setProperty('--base-font-size', sizes[appSettings.fontSize] || '16px');

    // Font Style
    const families: Record<string, string> = {
      'Standard (Plus Jakarta)': "'Plus Jakarta Sans', sans-serif",
      'Monospace (JetBrains)': "'JetBrains Mono', monospace",
      'Sans Serif (Inter)': "'Inter', sans-serif"
    };
    root.style.setProperty('--base-font-family', families[appSettings.fontStyle] || "'Plus Jakarta Sans', sans-serif");
  }, [appSettings]);

  const getLocalTimestamp = () => {
    const now = new Date();
    const pad = (n: number) => n.toString().padStart(2, '0');
    return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  };

  const [assets, setAssets] = useState<AssetData[]>([]);

  const handleLogin = () => {
    if (usernameInput === '2015-3357' && passwordInput === 'Admin@2025') {
      setCurrentUser({
        name: 'Resty B. Porras',
        role: 'System Administrator',
        employeeId: '2015-3357',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Resty',
        type: 'Administrator'
      });
      setLoginError('');
    } else {
      setLoginError('Invalid Identification Credentials');
    }
  };

  const handleTabChange = (tab: NavTab) => {
    setCurrentTab(tab);
    setIsFormMode(false);
    setSelectedIndices([]); 
    setEditingAssetIndex(null);
    setGlobalConditionFilter('All');
    if (tab !== "New User Registration") setEditingSystemUser(null);
  };

  const handleOpenNewAssetForm = (category: InventorySubTab) => {
    setActiveFormCategory(category);
    setEditingAssetIndex(null);
    setIsFormMode(true);
  };

  const handleModifySelected = () => {
    if (selectedIndices.length === 0) return;
    const indexToEdit = selectedIndices[0];
    setEditingAssetIndex(indexToEdit);
    setActiveFormCategory(assets[indexToEdit].inventoryCategory || 'New Asset');
    setIsFormMode(true);
  };

  const handleSaveAsset = (data: AssetData) => {
    const timestamp = getLocalTimestamp();
    
    if (editingAssetIndex !== null) {
      setAssets(prev => {
        const updated = [...prev];
        updated[editingAssetIndex] = { 
          ...updated[editingAssetIndex], 
          ...data, 
          statusUpdatedAt: timestamp 
        };
        return updated;
      });
      setEditingAssetIndex(null);
    } else {
      setAssets(prev => [...prev, { ...data, inventoryCategory: activeFormCategory, statusUpdatedAt: timestamp }]);
    }
    
    setIsFormMode(false);
    setSelectedIndices([]);
  };

  const handleDeleteAsset = (index: number) => {
    setAssets(prev => prev.filter((_, i) => i !== index));
    setSelectedIndices([]);
  };

  const handleImportAssets = (newAssets: AssetData[]) => {
    const timestamp = getLocalTimestamp();
    const assetsWithTimestamp = newAssets.map(a => ({ ...a, statusUpdatedAt: timestamp }));
    setAssets(prev => [...prev, ...assetsWithTimestamp]);
  };

  const handleCancelForm = () => {
    setIsFormMode(false);
    setEditingAssetIndex(null);
  };

  const handleAssetStatusChange = (index: number, newCategory: InventorySubTab) => {
    const timestamp = getLocalTimestamp();
    setAssets(prev => {
      const updated = [...prev];
      updated[index] = { 
        ...updated[index], 
        inventoryCategory: newCategory,
        statusUpdatedAt: timestamp
      };
      return updated;
    });
  };

  const toggleAssetSelection = (index: number) => {
    setSelectedIndices(prev => 
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  const handleSelectAll = (indices: number[]) => {
    setSelectedIndices(indices);
  };

  const handleDeleteSelected = () => {
    if (selectedIndices.length === 0) return;
    if (confirm(`Warning: You are about to permanently delete ${selectedIndices.length} asset(s) from the registry. This action cannot be undone. Proceed?`)) {
      setAssets(prev => prev.filter((_, i) => !selectedIndices.includes(i)));
      setSelectedIndices([]);
    }
  };

  const handleEditSystemUser = (user: SystemUser) => {
    setEditingSystemUser(user);
    setCurrentTab("New User Registration");
  };

  const handleSaveSystemUser = (newUser: SystemUser) => {
    setSystemUsers(prev => {
      const exists = prev.findIndex(u => u.idNumber === newUser.idNumber);
      if (exists !== -1) {
        const updated = [...prev];
        updated[exists] = { ...updated[exists], ...newUser };
        return updated;
      }
      return [...prev, newUser];
    });
    
    // If updating current user profile
    if (currentUser && newUser.idNumber === currentUser.employeeId) {
      setCurrentUser({
        ...currentUser,
        name: `${newUser.firstName} ${newUser.lastName}`,
        role: newUser.designation,
        type: newUser.type
      });
    }

    setEditingSystemUser(null);
    setCurrentTab("Users");
  };

  const handleDeleteSystemUser = (user: SystemUser) => {
    if (confirm(`Are you sure you want to delete user ${user.firstName} ${user.lastName}? This will remove their authorization record.`)) {
      setSystemUsers(prev => prev.filter(u => u.idNumber !== user.idNumber));
    }
  };

  const handleLogGeneratedBarcodes = (batch: any[]) => {
    const timestamp = getLocalTimestamp();
    const logs = batch.map(b => ({
      ...b,
      id: 'EVT-' + Math.random().toString(36).substr(2, 5).toUpperCase(),
      timestamp,
      status: 'Committed'
    }));
    setBarcodeRegistry(prev => [...logs, ...prev]);
  };

  if (!currentUser) {
    return (
      <div className="fixed inset-0 z-[3000] bg-[#0d0b21] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1558494949-ef010cbdcc51?q=80&w=2500&auto=format&fit=crop" 
            alt="Data Center" 
            className="w-full h-full object-cover opacity-30 animate-kenburns"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-[#0d0b21] via-[#0d0b21]/80 to-transparent"></div>
        </div>

        <div className="relative z-10 glass-card p-12 max-w-md w-full border border-white/10 shadow-[0_32px_128px_-12px_rgba(0,0,0,0.8)] animate-in fade-in zoom-in-95 duration-700">
          <div className="flex flex-col items-center mb-10 text-center animate-fade-in">
            <div className="w-32 h-32 bg-white/5 rounded-full border border-white/10 flex items-center justify-center mb-6 shadow-2xl ring-8 ring-white/5 overflow-hidden animate-breathe">
              <img 
                src="https://i.ibb.co/LdXv0j0/seal-logo.png" 
                alt="IICTD Seal" 
                className="w-full h-full object-cover grayscale brightness-125"
              />
            </div>
            <h1 className="text-5xl font-black text-white tracking-tighter leading-none stagger-1 animate-fade-in">IICTD Portal</h1>
            <p className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.4em] mt-3 stagger-1 animate-fade-in">Infrastructure Management</p>
          </div>
          
          <div className="space-y-6">
            <div className="space-y-1.5 stagger-2 animate-fade-in">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-1">Access Identifier</label>
              <input 
                autoFocus
                type="text" 
                value={usernameInput} 
                onChange={e => setUsernameInput(e.target.value)}
                className="w-full bg-[#0d0b21]/80 border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all font-bold placeholder:text-slate-700"
                placeholder="2015-3357"
              />
            </div>
            <div className="space-y-1.5 stagger-3 animate-fade-in">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-1">Security Key</label>
              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"} 
                  value={passwordInput} 
                  onChange={e => setPasswordInput(e.target.value)}
                  className="w-full bg-[#0d0b21]/80 border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all font-bold placeholder:text-slate-700"
                  placeholder="••••••••"
                />
                <button 
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" strokeWidth="2" /><path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268-2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" strokeWidth="2" /></svg>
                </button>
              </div>
            </div>
            {loginError && <p className="text-rose-500 text-[10px] font-bold uppercase tracking-widest text-center animate-pulse">{loginError}</p>}
            
            <div className="flex items-center justify-between px-1 stagger-4 animate-fade-in">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input 
                  type="checkbox" 
                  checked={stayLoggedIn}
                  onChange={(e) => setStayLoggedIn(e.target.checked)}
                  className="accent-purple-600 rounded border-white/10"
                />
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest group-hover:text-slate-400 transition-colors">Stay Logged In</span>
              </label>
              <button className="text-[10px] font-bold text-slate-500 hover:text-purple-400 uppercase tracking-widest transition-colors">Forgot Password?</button>
            </div>

            <button 
              onClick={handleLogin}
              className="stagger-4 animate-fade-in w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-black py-5 rounded-2xl shadow-xl shadow-purple-900/40 hover:shadow-purple-500/60 transition-all uppercase tracking-[0.2em] text-xs"
            >
              Log In
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-slate-300">
      <Sidebar 
        activeTab={currentTab} 
        onTabChange={handleTabChange} 
        userType={currentUser.type}
        onOpenCreateUser={() => setShowCreateUser(true)}
      />
      
      <main className="pl-72 min-h-screen flex flex-col">
        <TopBar 
          user={currentUser} 
          onSignOut={() => setCurrentUser(null)}
          onOpenSettings={() => setShowSettings(true)}
          onOpenMyProfile={() => setShowMyProfile(true)}
          onOpenCreateUser={() => setShowCreateUser(true)}
        />
        
        <div className="p-10 flex-1 max-w-[1700px] mx-auto w-full">
          {currentTab === "Dashboard" && (
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="xl:col-span-8 space-y-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="glass-card p-8"><ProgressMetrics /></div>
                  <div className="glass-card p-8"><PerformanceAreaChart /></div>
                </div>
                <div className="glass-card p-8"><CircularInsightGroup /></div>
                <LogsHistory />
              </div>
              <div className="xl:col-span-4"><RightStatsConsole /></div>
            </div>
          )}

          {currentTab === "Asset management" && <InventoryDirectory assets={assets} />}

          {currentTab === "Borrowing Pole" && <BorrowingPoleDirectory assets={assets} onOpenNew={() => handleOpenNewAssetForm("Borrowed")} />}

          {currentTab === "OFFICE LOCATOR" && <OfficeLocatorModule />}

          {["New Asset", "allocated pole", "Spare Pole", "Returned", "Borrowed", "Disposal Pole", "Tools"].includes(currentTab) && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              {isFormMode ? (
                <AssetForm 
                  onSave={handleSaveAsset} 
                  onCancel={handleCancelForm} 
                  initialData={editingAssetIndex !== null ? assets[editingAssetIndex] : undefined}
                  forcedCategory={activeFormCategory}
                  currentYear={inventoryYear}
                  users={systemUsers}
                />
              ) : (
                <>
                  <AssetList 
                    assets={assets} 
                    category={currentTab as InventorySubTab} 
                    onOpenNew={() => handleOpenNewAssetForm(currentTab as InventorySubTab)} 
                    onImportAssets={handleImportAssets}
                    selectedIndices={selectedIndices} 
                    onToggleSelect={toggleAssetSelection}
                    onOpenSettings={() => setShowSettings(true)}
                    onSelectAll={handleSelectAll}
                    onStatusChange={handleAssetStatusChange}
                    userType={currentUser.type}
                    conditionFilter={globalConditionFilter}
                    onConditionFilterChange={setGlobalConditionFilter}
                  />
                  <ActionFooter 
                    onDelete={handleDeleteSelected} 
                    onModify={handleModifySelected} 
                    onSubmit={() => {}} 
                    hasSelection={selectedIndices.length > 0} 
                    selectionCount={selectedIndices.length}
                    userType={currentUser.type} 
                  />
                  <InventoryAuditDirectory 
                    category={currentTab as InventorySubTab} 
                    conditionFilter={globalConditionFilter}
                    onConditionFilterChange={setGlobalConditionFilter}
                  />
                </>
              )}
            </div>
          )}

          {currentTab === "PC NAMING CONVENTION" && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
               <PCNamingModule 
                  assets={assets} 
                  onSave={handleSaveAsset} 
                  onDelete={handleDeleteAsset}
                  onImportAssets={handleImportAssets}
                  systemUsers={systemUsers} 
               />
            </div>
          )}

          {["Helpdesk", "Ticket List", "Ticket Form", "Category", "Service", "Component Type", "Job Order", "Custom Report", "Summary Report", "Performance Report"].includes(currentTab) && (
            <HelpdeskModule activeTab={currentTab} users={systemUsers} />
          )}

          {currentTab === "Roll-out" && <div className="animate-in fade-in slide-in-from-bottom-4 duration-700"><RolloutModule /></div>}
          {currentTab === "Barcode" && <BarcodeDirectory mockBarcodes={barcodeRegistry} />}
          {currentTab === "Single Generation" && <div className="animate-in fade-in slide-in-from-bottom-4 duration-700"><BarcodeModule mode="single" onBatchGenerated={handleLogGeneratedBarcodes} /></div>}
          {currentTab === "Batch Generation" && <div className="animate-in fade-in slide-in-from-bottom-4 duration-700"><BarcodeModule mode="batch" onBatchGenerated={handleLogGeneratedBarcodes} /></div>}
          {currentTab === "Mapping" && <MappingModule />}
          {currentTab === "Users" && (
            <UserManagementModule 
              users={systemUsers} 
              assets={assets} 
              onEditUser={handleEditSystemUser}
              onDeleteUser={handleDeleteSystemUser}
            />
          )}
          {currentTab === "New User Registration" && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
              <UserRegistrationModule 
                key={editingSystemUser ? `edit-${editingSystemUser.idNumber}` : 'new-registration'}
                initialData={editingSystemUser || undefined}
                onSave={handleSaveSystemUser} 
                onNavigateBack={() => { setEditingSystemUser(null); setCurrentTab("Users"); }} 
              />
            </div>
          )}
          {currentTab === "RBAC" && <RBACModule />}
        </div>
      </main>

      <SettingsModal 
        isOpen={showSettings} 
        onClose={() => setShowSettings(false)} 
        user={currentUser} 
        settings={appSettings}
        onUpdateSettings={setAppSettings}
      />
      <MyProfileModal 
        isOpen={showMyProfile} 
        onClose={() => setShowMyProfile(false)} 
        user={currentUser} 
        onUpdateUser={handleSaveSystemUser}
        systemUserData={systemUsers.find(u => u.idNumber === currentUser?.employeeId)}
      />
      <CreateUserModal 
        isOpen={showCreateUser} 
        onClose={() => setShowCreateUser(false)} 
        onSave={handleSaveSystemUser} 
      />
    </div>
  );
};

export default App;
