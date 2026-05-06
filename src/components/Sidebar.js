import React, { useState } from 'react';

const Sidebar = ({ activePage, setActivePage, onLogout, userRole, currentUser }) => {
  // State-ka lagu xakameynayo in menu-gu furan yahay iyo in kale (Mobile ahaan)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '🏠', roles: ['admin', 'campaigner'] },
    { id: 'voters', label: 'Diiwaangelin', icon: '📝', roles: ['admin', 'campaigner'] },
    { id: 'results', label: 'Codbixiyeyaasha', icon: '📋', roles: ['admin', 'campaigner'] },
    { id: 'profile', label: 'My Performance', icon: '👤', roles: ['campaigner'] }, 
    { id: 'election_results', label: 'Election Results', icon: '📊', roles: ['admin', 'campaigner'] },
    { id: 'messages', label: 'Farriimaha', icon: '💬', roles: ['admin', 'campaigner'] },
    { id: 'campaigners', label: 'Campaigners', icon: '👥', roles: ['admin'] },
    { id: 'settings', label: 'Settings', icon: '⚙️', roles: ['admin'] },
  ];

  const filteredMenu = menuItems.filter(item => item.roles.includes(userRole));

  // Shaqada menu-ga xidhaysa markii link la taabto
  const handlePageChange = (id) => {
    setActivePage(id);
    setIsMobileMenuOpen(false); // Menu-ga xidh markii la dooro page
  };

  return (
    <>
      {/* 1. Mobile Toggle Button - Kaliya wuxuu soo baxayaa marka mobile la joogo */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-3 bg-blue-600 text-white rounded-2xl shadow-lg focus:outline-none"
        >
          {isMobileMenuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* 2. Overlay - Madowga ka dambeeya menu-ga marka uu mobile-ka ka dhex furan yahay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-30 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        ></div>
      )}

      {/* 3. Sidebar - Koodhkii rasmiga ahaa oo leh dynamic classes */}
      <aside className={`
        fixed lg:sticky top-0 left-0 z-40
        w-64 bg-white border-r border-slate-200 flex flex-col shadow-sm h-screen 
        transition-transform duration-300 ease-in-out
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-6 flex items-center gap-3 border-b border-slate-100">
          <div className="w-10 h-10 bg-blue-600 rounded-2xl flex items-center justify-center text-white text-[10px] font-black rotate-3">XB</div>
          <div>
            <span className="block font-black text-blue-900 text-[13px] leading-none uppercase italic">Xildhibaan</span>
            <span className="text-[11px] font-bold text-slate-400 tracking-widest uppercase">Barkhad</span>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1.5 mt-4 overflow-y-auto">
          {filteredMenu.map((item) => (
            <button
              key={item.id}
              onClick={() => handlePageChange(item.id)}
              className={`w-full flex items-center gap-3 py-3.5 px-5 rounded-2xl text-[11px] font-black transition-all ${
                activePage === item.id 
                  ? 'bg-blue-600 text-white shadow-xl translate-x-1' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-blue-600'
              }`}
            >
              <span className="text-lg">{item.icon}</span> 
              <span className="uppercase tracking-tight">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100">
          <div className="bg-slate-50 p-4 rounded-[28px] border border-slate-100">
            <p className="text-[11px] font-black text-slate-800 uppercase mb-4 truncate italic">👤 {currentUser}</p>
            <button className="w-full py-3 bg-white border border-slate-200 rounded-xl text-[9px] font-black text-rose-500 hover:bg-rose-500 hover:text-white transition-all uppercase tracking-widest" onClick={onLogout}>Logout 🚪</button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;