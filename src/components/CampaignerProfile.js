import React from 'react';

const CampaignerProfile = ({ currentUser, voters, target }) => {
  const total = voters.length;
  const verified = voters.filter(v => v.status === 'La Hubo').length;
  const percentage = ((total / target) * 100).toFixed(1);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* Profile Header */}
      <div className="bg-white p-8 rounded-[35px] shadow-sm border border-slate-100 flex flex-col md:flex-row items-center gap-6">
        <div className="w-24 h-24 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-[30px] flex items-center justify-center text-white text-3xl font-black shadow-lg shadow-blue-100 italic">
          {currentUser.slice(0, 2).toUpperCase()}
        </div>
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-black text-slate-800 uppercase tracking-tighter italic">{currentUser}</h2>
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Wakiilka Gobolka Saaxil 📍</p>
          <div className="flex gap-2 mt-3">
             <span className="bg-emerald-50 text-emerald-600 px-4 py-1 rounded-full text-[10px] font-black uppercase">Active Now</span>
             <span className="bg-blue-50 text-blue-600 px-4 py-1 rounded-full text-[10px] font-black uppercase italic">Top Campaigner</span>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-[30px] border border-slate-100 shadow-sm">
          <p className="text-[10px] font-black text-slate-400 uppercase mb-2">Diiwaangelintaada</p>
          <h3 className="text-4xl font-black text-slate-900 tracking-tighter">{total}</h3>
          <p className="text-[9px] font-bold text-slate-400 mt-2 italic">Qof oo aad qortay</p>
        </div>
        <div className="bg-white p-6 rounded-[30px] border border-slate-100 shadow-sm italic">
          <p className="text-[10px] font-black text-slate-400 uppercase mb-2">La Xaqiijiyey</p>
          <h3 className="text-4xl font-black text-emerald-500 tracking-tighter">{verified}</h3>
          <p className="text-[9px] font-bold text-slate-400 mt-2 uppercase">Xog sax ah</p>
        </div>
        <div className="bg-slate-900 p-6 rounded-[30px] shadow-xl text-white">
          <p className="text-[10px] font-black text-slate-500 uppercase mb-2">Hadafkaaga (Target)</p>
          <div className="flex items-baseline gap-2">
             <h3 className="text-4xl font-black text-blue-400 tracking-tighter">{target}</h3>
             <span className="text-xs font-bold text-slate-500">/ {percentage}%</span>
          </div>
          <div className="w-full h-1.5 bg-slate-800 rounded-full mt-4 overflow-hidden">
             <div className="h-full bg-blue-500 rounded-full" style={{ width: `${percentage}%` }}></div>
          </div>
        </div>
      </div>

      {/* Motivational Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-10 rounded-[40px] text-white relative overflow-hidden">
         <div className="relative z-10">
            <h4 className="text-xl font-black italic uppercase mb-2 tracking-tighter">Guusha Barkhad waa Guushaada! 🚀</h4>
            <p className="text-blue-100 text-sm opacity-80 max-w-md font-medium">
              Shaqada aad halkan ka qabanayso waa mid dhaxal gal ah. Mid kasta oo aad diiwaangeliso waa hal talaabo oo loo qaaday dhanka guusha.
            </p>
         </div>
         <div className="absolute right-10 bottom-0 text-9xl opacity-10 font-black italic select-none">WIN</div>
      </div>

    </div>
  );
};

export default CampaignerProfile;