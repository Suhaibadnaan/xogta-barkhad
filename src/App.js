import React, { useState, useEffect } from 'react';
import { supabase } from './supabaseClient'; 
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import VotersForm from './components/VotersForm';
import Messages from './components/Messages';
import Campaigners from './components/Campaigners';
import VoteResults from './components/VoteResults';
import ElectionResults from './components/ElectionResults';
import CampaignerProfile from './components/CampaignerProfile';
import Login from './components/Login';
import Settings from './components/Settings'; // <--- CUSBOONAYSIIN: Import Settings

function App() {
  // ==========================================
  // 1. STATE MANAGEMENT
  // ==========================================
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activePage, setActivePage] = useState('dashboard');
  const [editingId, setEditingId] = useState(null);
  const [userRole, setUserRole] = useState('campaigner');
  const [currentUser, setCurrentUser] = useState('');
  
  const [statusFilter, setStatusFilter] = useState('All'); 

  // DATA STATES
  const [allVoters, setAllVoters] = useState([]);
  const [allCampaigners, setAllCampaigners] = useState([]);
  const [allElectionResults, setAllElectionResults] = useState([]); 
  
  const [formData, setFormData] = useState({ 
    magaca: '', 
    phone: '', 
    da_da: '', 
    id_card: '', 
    gobolka: 'Saaxil', 
    xaafadda: '', 
    xarunta: '', 
    qabiilka: '', 
    status: 'Shaki' 
  });

  // ==========================================
  // 2. FETCH DATA
  // ==========================================
  useEffect(() => {
    if (isLoggedIn) {
      fetchVoters();
      fetchCampaigners();
      fetchElectionResults();
    }
  }, [isLoggedIn]);

  const fetchVoters = async () => {
    try {
      const { data, error } = await supabase
        .from('voters')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw error;
      setAllVoters(data || []);
    } catch (error) {
      console.error("Cillad Voters:", error.message);
    }
  };

  const fetchCampaigners = async () => {
    try {
      const { data, error } = await supabase
        .from('campaigners')
        .select('*');
      if (error) throw error;
      setAllCampaigners(data || []);
    } catch (error) {
      console.error("Cillad Campaigners:", error.message);
    }
  };

  const fetchElectionResults = async () => {
    try {
      const { data, error } = await supabase
        .from('election_results')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw error;
      setAllElectionResults(data || []);
    } catch (error) {
      console.error("Cillad Results:", error.message);
    }
  };

  // ==========================================
  // 3. AUTHENTICATION
  // ==========================================
  const handleLogin = async (user, pass) => {
    if (user === 'admin' && pass === 'admin123') {
      setUserRole('admin');
      setCurrentUser('admin');
      setIsLoggedIn(true);
      return true;
    }

    const { data, error } = await supabase
      .from('campaigners')
      .select('*')
      .eq('username', user)
      .eq('password', pass)
      .single();

    if (data) {
      setUserRole('campaigner');
      setCurrentUser(data.username);
      setIsLoggedIn(true);
      return true;
    }
    
    alert("Username ama Password-ka waa khalad!");
    return false;
  };

  const handleLogout = () => {
    if (window.confirm("Ma hubtaa inaad ka baxayso?")) {
      setIsLoggedIn(false);
      setCurrentUser('');
      setUserRole('campaigner');
    }
  };

  // ==========================================
  // 4. VOTER ACTIONS
  // ==========================================
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const voterData = { 
        ...formData,
        da_da: formData.da_da ? Number(formData.da_da) : null 
      };

      if (editingId) {
        const { error } = await supabase
          .from('voters')
          .update(voterData)
          .eq('id', editingId);
        
        if (error) throw error;
        setEditingId(null);
        alert("Xogta waa la cusboonaysiiyey!");
      } else {
        const { data: existing } = await supabase
          .from('voters')
          .select('id_card')
          .eq('id_card', formData.id_card);

        if (existing && existing.length > 0) {
          alert("ID Card-kan hore ayaa loo diiwaangeliyey!");
          return;
        }

        const { error } = await supabase
          .from('voters')
          .insert([{ ...voterData, createdby: currentUser }]);
        
        if (error) throw error;
        alert("Si guul leh ayaa loo kaydiyey!");
      }
      
      setFormData({ magaca: '', phone: '', da_da: '', id_card: '', gobolka: 'Saaxil', xaafadda: '', xarunta: '', qabiilka: '', status: 'Shaki' });
      setStatusFilter('All'); 
      setActivePage('results');
      fetchVoters();
    } catch (error) {
      alert("Cillad ayaa dhacday: " + error.message);
    }
  };

  const deleteVoter = async (id) => {
    if (window.confirm("Ma hubtaa inaad tirtirayso?")) {
      const { error } = await supabase.from('voters').delete().eq('id', id);
      if (!error) fetchVoters();
    }
  };

  const toggleVoterStatus = async (id, currentStatus) => {
    const newStatus = currentStatus === 'La Hubo' ? 'Shaki' : 'La Hubo';
    const { error } = await supabase
      .from('voters')
      .update({ status: newStatus })
      .eq('id', id);
    if (!error) fetchVoters();
  };

  // ==========================================
  // 5. ELECTION RESULTS ACTIONS
  // ==========================================
  const handleAddElectionResult = async (newResult) => {
    try {
      const formattedResult = {
        xarunta: newResult.xarunta,
        wadarta: Number(newResult.wadarta), 
        codka_helay: Number(newResult.codka_helay),
        createdby: currentUser
      };

      if (newResult.id) {
        const { error } = await supabase
          .from('election_results').update(formattedResult).eq('id', newResult.id);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('election_results').insert([formattedResult]);
        if (error) throw error;
      }
      fetchElectionResults(); 
    } catch (error) {
      alert("Error: " + error.message);
    }
  };

  const handleDeleteElectionResult = async (id) => {
    if (window.confirm("Ma hubtaa?")) {
      const { error } = await supabase.from('election_results').delete().eq('id', id);
      if (!error) fetchElectionResults();
    }
  };

  // ==========================================
  // 6. FILTER LOGIC & STATS
  // ==========================================
  const baseVoters = userRole === 'admin' 
    ? allVoters 
    : allVoters.filter(v => v.createdby === currentUser);

  const filteredVoters = statusFilter === 'All' 
    ? baseVoters 
    : baseVoters.filter(v => v.status === statusFilter);

  const stats = {
    total: baseVoters.length,
    verified: baseVoters.filter(v => v.status === 'La Hubo').length,
    pending: baseVoters.filter(v => v.status === 'Shaki').length,
    campaigners: allCampaigners.length,
    voted: allElectionResults.reduce((acc, curr) => acc + (Number(curr.codka_helay) || 0), 0)
  };

  if (!isLoggedIn) return <Login onLogin={handleLogin} />;

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-800">
      <Sidebar 
        activePage={activePage} 
        setActivePage={(page) => {
          setActivePage(page);
          setStatusFilter('All'); 
        }} 
        onLogout={handleLogout} 
        userRole={userRole} 
        currentUser={currentUser} 
      />

      <main className="flex-1 overflow-y-auto flex flex-col">
        <header className="h-20 bg-white border-b border-slate-100 flex items-center justify-between px-10 sticky top-0 z-10 shadow-sm">
          <h1 className="text-xl font-black uppercase tracking-tighter italic">
            {activePage.replace('_', ' ')}
            {statusFilter !== 'All' && <span className="ml-2 text-blue-600 text-sm">({statusFilter})</span>}
          </h1>
          <div className="bg-slate-50 px-4 py-2 rounded-xl border border-slate-100 shadow-sm">
            <span className="text-[10px] font-black text-blue-600 uppercase italic">
              👤 {currentUser} ({userRole})
            </span>
          </div>
        </header>

        <div className="p-10 flex-1">
          {activePage === 'dashboard' && (
            <Dashboard 
              stats={stats} 
              userRole={userRole} 
              onCardClick={(target) => {
                if (target === 'verified') {
                  setStatusFilter('La Hubo');
                  setActivePage('results');
                } else if (target === 'pending') {
                  setStatusFilter('Shaki');
                  setActivePage('results');
                } else {
                  setStatusFilter('All');
                  setActivePage(target);
                }
              }} 
            />
          )}

          {activePage === 'voters' && (
            <VotersForm 
              formData={formData} 
              setFormData={setFormData} 
              handleSubmit={handleSubmit} 
              isEditing={!!editingId} 
            />
          )}

          {activePage === 'results' && (
            <VoteResults 
              votersList={filteredVoters} 
              onDelete={deleteVoter} 
              onToggleStatus={(id) => {
                const voter = allVoters.find(v => v.id === id);
                toggleVoterStatus(id, voter.status);
              }} 
              onEdit={(v) => {
                setFormData(v); 
                setEditingId(v.id); 
                setActivePage('voters');
              }} 
              userRole={userRole}
            />
          )}

          {activePage === 'profile' && (
            <CampaignerProfile 
              currentUser={currentUser} 
              voters={allVoters.filter(v => v.createdby === currentUser)} 
              target={500} 
            />
          )}

          {activePage === 'messages' && <Messages currentUser={currentUser} />}
          
          {activePage === 'election_results' && (
            <ElectionResults 
              results={allElectionResults} 
              onAddResult={handleAddElectionResult} 
              onDeleteResult={handleDeleteElectionResult} 
              userRole={userRole} 
              currentUser={currentUser} 
            />
          )}

          {activePage === 'campaigners' && userRole === 'admin' && (
            <Campaigners team={allCampaigners} setTeam={setAllCampaigners} />
          )}

          {/* CUSBOONAYSIIN: Halkaan waxaan ku daray Component-ka Settings-ka ee cusub */}
          {activePage === 'settings' && (
            <Settings currentUser={currentUser} userRole={userRole} />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;