import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient'; 

const Settings = ({ currentUser, userRole }) => {
  // 1. STATES
  const [adminInfo, setAdminInfo] = useState({
    name: '',
    systemName: 'Xildhibaan Barkhad | Voting System',
    role: userRole || "Admin"
  });

  const [passwords, setPasswords] = useState({ current: '', new: '', confirm: '' });
  const [loading, setLoading] = useState(false);

  // 2. SOO AKHRISKA XOGTA (Marka bogga la furo)
  useEffect(() => {
    const fetchAdminData = async () => {
      const { data, error } = await supabase
        .from('campaigners')
        .select('*')
        .eq('username', currentUser)
        .single();
      
      if (data) {
        setAdminInfo({
          name: data.full_name || currentUser,
          systemName: data.system_name || 'Xildhibaan Barkhad | Voting System',
          role: data.role
        });
      }
    };
    fetchAdminData();
  }, [currentUser]);

  // 3. CUSBOONAYSIINTA PROFILE-KA & MAGACA NIDAAMKA
  const handleUpdateProfile = async () => {
    setLoading(true);
    try {
      const { error } = await supabase
        .from('campaigners')
        .update({ 
          full_name: adminInfo.name,
          system_name: adminInfo.systemName 
        })
        .eq('username', currentUser);

      if (error) throw error;
      alert("Xogta nidaamka iyo profile-ka waa la cusboonaysiiyey! ✅");
    } catch (error) {
      alert("Cillad: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  // 4. BEDDELAADDA PASSWORD-KA
  const handleChangePassword = async () => {
    if (passwords.new !== passwords.confirm) {
      alert("Password-ka cusub iyo xaqiijintu isma laha!");
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase
        .from('campaigners')
        .update({ password: passwords.new })
        .eq('username', currentUser)
        .eq('password', passwords.current);

      if (error) throw error;
      alert("Password-ka si guul leh ayaa loo beddelay! 🔑");
      setPasswords({ current: '', new: '', confirm: '' });
    } catch (error) {
      alert("Cillad: Hubi in password-kaaga hadda uu sax yahay.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto animate-in fade-in slide-in-from-top-4 duration-700 pb-10">
      
      {/* HEADER SECTION */}
      <div className="mb-10 text-center md:text-left flex flex-col md:flex-row justify-between items-end gap-4">
        <div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tighter italic uppercase">
            Habaynta Nidaamka <span className="text-blue-600">⚙️</span>
          </h2>
          <p className="text-slate-500 font-bold text-sm tracking-wide mt-1">
            Maamulka profile-kaaga iyo amniga nidaamka codbixinta.
          </p>
        </div>
        <div className="bg-blue-50 px-6 py-2 rounded-2xl border border-blue-100 hidden md:block">
           <span className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em]">Barkhad Support System v2.0</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT SIDE: PROFILE & PASSWORD */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* PROFILE CARD */}
          <div className="bg-white p-8 rounded-[45px] shadow-xl shadow-slate-200/50 border border-slate-100">
            <h3 className="font-black text-slate-800 mb-8 flex items-center gap-3">
               <div className="w-10 h-10 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-200">👤</div>
               <span className="uppercase tracking-tighter italic">Macluumaadka Profile-ka</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-slate-400 ml-2 tracking-widest">Magacaaga</label>
                <input 
                  type="text" 
                  value={adminInfo.name} 
                  onChange={(e) => setAdminInfo({...adminInfo, name: e.target.value})}
                  className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/10 font-black text-slate-700" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-slate-400 ml-2 tracking-widest">Magaca Nidaamka</label>
                <input 
                  type="text" 
                  value={adminInfo.systemName} 
                  onChange={(e) => setAdminInfo({...adminInfo, systemName: e.target.value})}
                  className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/10 font-black text-slate-700" 
                />
              </div>
              <button 
                onClick={handleUpdateProfile}
                disabled={loading}
                className="md:col-span-2 mt-4 bg-blue-600 text-white py-5 rounded-[25px] font-black text-xs uppercase tracking-[0.2em] shadow-xl hover:bg-slate-900 transition-all active:scale-95 disabled:bg-slate-300"
              >
                {loading ? "Kaydinaya..." : "Cusboonaysii Profile-ka 💾"}
              </button>
            </div>
          </div>

          {/* PASSWORD CARD */}
          <div className="bg-white p-8 rounded-[45px] shadow-xl shadow-slate-200/50 border border-slate-100">
            <h3 className="font-black text-slate-800 mb-8 flex items-center gap-3">
               <div className="w-10 h-10 bg-rose-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-rose-200">🔐</div>
               <span className="uppercase tracking-tighter italic">Bedelaada Password-ka</span>
            </h3>
            
            <div className="space-y-4">
              <input 
                type="password" 
                placeholder="Password-ka Hadda" 
                value={passwords.current}
                onChange={(e) => setPasswords({...passwords, current: e.target.value})}
                className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none font-black focus:ring-4 focus:ring-rose-500/10 transition-all" 
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input 
                  type="password" 
                  placeholder="Password-ka Cusub" 
                  value={passwords.new}
                  onChange={(e) => setPasswords({...passwords, new: e.target.value})}
                  className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none font-black" 
                />
                <input 
                  type="password" 
                  placeholder="Hubi Password-ka" 
                  value={passwords.confirm}
                  onChange={(e) => setPasswords({...passwords, confirm: e.target.value})}
                  className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none font-black" 
                />
              </div>
              <button 
                onClick={handleChangePassword}
                disabled={loading}
                className="w-full bg-slate-900 text-white py-5 rounded-[25px] font-black text-xs uppercase tracking-[0.2em] shadow-xl hover:bg-rose-600 transition-all"
              >
                {loading ? "Sug..." : "CHANGE PASSWORD 🔑"}
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: INFO BOX */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-indigo-600 to-blue-800 p-8 rounded-[45px] text-white shadow-2xl relative overflow-hidden group">
            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
            
            <div className="w-24 h-24 bg-white/20 rounded-[35px] flex items-center justify-center text-4xl font-black mb-6 backdrop-blur-md border border-white/20 uppercase">
               {adminInfo.name ? adminInfo.name.charAt(0) : 'A'}
            </div>
            
            <h3 className="font-black text-2xl mb-1 tracking-tighter italic uppercase">{adminInfo.name || currentUser}</h3>
            <p className="text-[10px] font-black opacity-60 uppercase tracking-[0.3em]">{adminInfo.role}</p>
            
            <div className="mt-10 pt-8 border-t border-white/10 space-y-5">
              <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                <span className="opacity-60">Status</span>
                <span className="text-emerald-400 flex items-center gap-2">
                    Online <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                </span>
              </div>
              <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                <span className="opacity-60">Database</span>
                <span className="text-blue-200 uppercase">Supabase ⚡</span>
              </div>
              <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                <span className="opacity-60">Location</span>
                <span className="text-slate-200">Berbera, Somaliland</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;