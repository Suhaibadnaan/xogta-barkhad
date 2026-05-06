import React from 'react';

const Dashboard = ({ stats, userRole, onCardClick }) => {
  
  if (userRole === 'admin') {
    // SAXID: Waxaan u bedelnay ID-yada 'verified' iyo 'pending' 
    // si App.js u garto filter-ka la rabo.
    const adminCards = [
      { id: 'election_results', label: 'Live Codeeyey', value: stats.voted || 0, icon: '⚡', color: 'from-red-500 to-rose-600', desc: 'Hadda' },
      { id: 'results', label: 'Wadarta Guud', value: stats.total, icon: '📊', color: 'from-blue-600 to-indigo-700', desc: 'Diiwaanka' },
      { id: 'verified', label: 'La Hubiyey', value: stats.verified, icon: '✅', color: 'from-emerald-500 to-teal-600', desc: 'Safi ah' },
      { id: 'pending', label: 'Laga Shakiyey', value: stats.pending, icon: '⚠️', color: 'from-orange-500 to-amber-600', desc: 'Hubi' },
      { id: 'campaigners', label: 'Wakiillada', value: stats.campaigners, icon: '👥', color: 'from-slate-700 to-slate-800', desc: 'Kooxda' },
      { id: 'settings', label: 'Hadafka', value: '85%', icon: '🎯', color: 'from-purple-600 to-violet-700', desc: 'Guusha' },
    ];

    return (
      <div className="space-y-4 animate-in fade-in slide-in-from-top-4 duration-700">
        {/* Top Bar Status */}
        <div className="bg-white px-8 py-4 rounded-[25px] border border-slate-100 shadow-sm flex items-center justify-between overflow-hidden relative">
          <div className="flex items-center gap-4 relative z-10">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </span>
            <h2 className="text-sm font-black text-slate-800 tracking-widest uppercase italic">
              Nidaamka Maamulka Gobolka Saaxil <span className="text-blue-600 ml-2">| LIVE MONITOR</span>
            </h2>
          </div>
          <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50 px-4 py-1.5 rounded-full border border-slate-100">
            Berbera, Saaxil 📍
          </div>
        </div>

        {/* Stats Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {adminCards.map((card) => (
            <div 
              key={card.id}
              onClick={() => onCardClick(card.id)}
              className="group cursor-pointer transition-all duration-300 hover:-translate-y-1"
            >
              <div className="bg-white p-4 rounded-[22px] border border-slate-100 shadow-sm hover:shadow-md transition-all flex flex-col h-full">
                <div className={`w-10 h-10 bg-gradient-to-br ${card.color} rounded-xl flex items-center justify-center text-lg mb-3 shadow-sm text-white transform group-hover:rotate-6 transition-transform`}>
                  {card.icon}
                </div>
                <div>
                  <h3 className="text-slate-400 text-[9px] font-black uppercase tracking-wider mb-0.5 leading-none">{card.label}</h3>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-2xl font-black text-slate-900 tracking-tighter">{card.value}</span>
                    <span className="text-[8px] font-bold text-slate-300 uppercase italic">{card.desc}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Campaign Banner */}
        <div className="bg-slate-900 rounded-[25px] p-6 text-white relative overflow-hidden group">
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 bg-blue-600/20 rounded-full flex items-center justify-center text-2xl border border-blue-500/30">🚀</div>
              <div>
                <h4 className="text-sm font-black italic uppercase tracking-wider">Hadafka Guusha Doorashada 2026</h4>
                <p className="text-slate-400 text-[10px] font-medium tracking-wide">Xogta waa la xaqiijiyey, waxaad maraysaa wejigii ugu dambeeyey.</p>
              </div>
            </div>
            <div className="flex items-center gap-6 pr-4">
              <div className="text-right">
                <p className="text-[9px] font-black text-slate-500 uppercase mb-1">Dhaqdhaqaaqa</p>
                <div className="flex items-center gap-2">
                   <div className="h-1.5 w-24 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500 rounded-full w-[78%]"></div>
                   </div>
                   <span className="text-[10px] font-black text-emerald-500 uppercase tracking-tighter">78%</span>
                </div>
              </div>
              <button onClick={() => onCardClick('election_results')} className="bg-blue-600 hover:bg-blue-500 text-white text-[9px] font-black px-6 py-2.5 rounded-full uppercase tracking-widest transition-all shadow-lg shadow-blue-900/20">
                  Details 📊
              </button>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-[50px]"></div>
        </div>
      </div>
    );
  }

  // CAMPAIGNER VIEW
  return (
    <div className="flex flex-col justify-center items-center h-full min-h-[450px] animate-in zoom-in duration-700">
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-12 rounded-[55px] shadow-[0_35px_60px_-15px_rgba(59,130,246,0.3)] text-center text-white w-full max-w-sm relative overflow-hidden group border-4 border-white/10">
        <div className="relative z-10">
          <div className="bg-white/10 w-24 h-24 rounded-[35px] flex items-center justify-center mx-auto mb-8 text-5xl backdrop-blur-md border border-white/20 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">🥇</div>
          <p className="text-[11px] font-black uppercase tracking-[0.4em] mb-4 opacity-70 italic">Diiwaangelintaada</p>
          <h2 className="text-8xl font-black tracking-tighter mb-4 drop-shadow-2xl">{stats.total}</h2>
          <div className="space-y-4">
             <div className="inline-block bg-white text-blue-700 px-10 py-3 rounded-full text-[11px] font-black uppercase tracking-widest shadow-xl">Guul iyo Horumar 🚀</div>
             <p className="text-[10px] font-bold text-blue-100 opacity-60 uppercase tracking-tighter">Khayr ha kuu soo xiro! 🌙</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;