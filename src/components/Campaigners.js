import React, { useState } from 'react';
import { supabase } from '../supabaseClient'; 

const Campaigners = ({ team, setTeam }) => {
  const [showForm, setShowForm] = useState(false);
  const [newMember, setNewMember] = useState({
    fullName: '',
    phone: '',
    username: '',
    password: '',
    confirmPassword: ''
  });

  // 1. ADD MEMBER TO SUPABASE
  const handleAddMember = async (e) => {
    e.preventDefault();
    if (newMember.password !== newMember.confirmPassword) {
      alert("Password-adu isma laha! Fadlan hubi.");
      return;
    }

    // Waxaan halkan ku isticmaalay 'fullname' (sidii uu database-kaagu ahaa)
    const { data, error } = await supabase
      .from('campaigners')
      .insert([{ 
        fullname: newMember.fullName, 
        username: newMember.username, 
        password: newMember.password, 
        phone: newMember.phone 
      }])
      .select();

    if (error) {
      alert("Khalad ayaa dhacay: " + error.message);
    } else {
      setTeam([...team, data[0]]);
      setNewMember({ fullName: '', phone: '', username: '', password: '', confirmPassword: '' });
      setShowForm(false);
      alert("Wakiil cusub waa la diiwaangeliyey! 🚀");
    }
  };

  // 2. DELETE FROM SUPABASE
  const deleteMember = async (id) => {
    if (window.confirm("Ma hubtaa inaad tirtirayso wakiilkan?")) {
      const { error } = await supabase
        .from('campaigners')
        .delete()
        .eq('id', id);

      if (!error) {
        setTeam(team.filter(m => m.id !== id));
      } else {
        alert("Wuu tirtirmii waayey: " + error.message);
      }
    }
  };

  // 3. CHANGE PASSWORD IN SUPABASE
  const changePassword = async (id) => {
    const newPass = prompt("Geli Password-ka cusub:");
    if (newPass) {
      const { error } = await supabase
        .from('campaigners')
        .update({ password: newPass })
        .eq('id', id);

      if (!error) {
        setTeam(team.map(m => m.id === id ? { ...m, password: newPass } : m));
        alert("Password-ka waa la beddelay!");
      }
    }
  };

  return (
    <div className="space-y-4 animate-in fade-in duration-700">
      <div className="flex justify-between items-center bg-white p-6 rounded-[25px] border border-slate-100 shadow-sm">
        <div>
          <h2 className="text-xl font-black text-slate-900 tracking-tighter uppercase italic">Team Management</h2>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Maamulka Wakiillada Xafiiska</p>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="bg-slate-900 hover:bg-blue-600 text-white px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all shadow-xl shadow-slate-100"
        >
          {showForm ? 'Xidh Foomka ✖️' : 'Add New Member ➕'}
        </button>
      </div>

      {showForm && (
        <div className="bg-white p-8 rounded-[35px] border-2 border-blue-50 shadow-2xl">
          <form onSubmit={handleAddMember} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-2">Magaca Dhamaystiran</label>
              <input required type="text" placeholder="Magaca oo saddexan" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none font-bold text-sm"
                onChange={(e) => setNewMember({...newMember, fullName: e.target.value})} value={newMember.fullName} />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-2">Phone Number</label>
              <input required type="text" placeholder="063..." className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none font-bold text-sm"
                onChange={(e) => setNewMember({...newMember, phone: e.target.value})} value={newMember.phone} />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-2">Username (Login)</label>
              <input required type="text" placeholder="username" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none font-bold text-sm text-blue-600"
                onChange={(e) => setNewMember({...newMember, username: e.target.value})} value={newMember.username} />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-2">Password</label>
              <input required type="password" placeholder="••••••••" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none font-bold"
                onChange={(e) => setNewMember({...newMember, password: e.target.value})} value={newMember.password} />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-2">Hubi Password-ka</label>
              <input required type="password" placeholder="••••••••" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none font-bold"
                onChange={(e) => setNewMember({...newMember, confirmPassword: e.target.value})} value={newMember.confirmPassword} />
            </div>
            <div className="flex items-end">
              <button type="submit" className="w-full bg-blue-600 text-white p-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-slate-900 transition-all shadow-lg shadow-blue-100">
                Confirm & Register 🚀
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-[30px] border border-slate-100 shadow-sm overflow-hidden">
        <div className="divide-y divide-slate-50">
          {team && team.length > 0 ? team.map((m) => (
            <div key={m.id} className="p-4 hover:bg-slate-50/80 transition-all flex items-center justify-between group">
              <div className="flex items-center gap-4 w-1/4">
                <div className="w-10 h-10 bg-slate-100 text-slate-900 rounded-xl flex items-center justify-center font-black text-xs group-hover:bg-blue-600 group-hover:text-white transition-all uppercase">
                  {/* SAXIDDA: charAt safety check iyo fullname oo wada yar */}
                  {m.fullname ? m.fullname.charAt(0) : '?'}
                </div>
                <div>
                  <h4 className="text-xs font-black text-slate-800 truncate uppercase">{m.fullname || 'No Name'}</h4>
                  <p className="text-[9px] font-bold text-blue-500">@{m.username}</p>
                </div>
              </div>
              <div className="w-1/5 text-left">
                <p className="text-[8px] font-black text-slate-300 uppercase tracking-tighter">Phone</p>
                <p className="text-[11px] font-bold text-slate-600">{m.phone}</p>
              </div>
              <div className="w-1/5 text-left">
                <p className="text-[8px] font-black text-slate-300 uppercase tracking-tighter">Access Key</p>
                <code className="text-[11px] font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
                  {m.password}
                </code>
              </div>
              <div className="flex gap-2">
                <button onClick={() => changePassword(m.id)} className="p-2.5 text-slate-400 hover:text-blue-600 transition-all">⚙️</button>
                <button onClick={() => deleteMember(m.id)} className="p-2.5 text-slate-400 hover:text-rose-600 transition-all">🗑️</button>
              </div>
            </div>
          )) : (
            <div className="p-20 text-center text-slate-300 font-bold uppercase text-[10px] tracking-widest">
              Lama hayo wax wakiillo ah
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Campaigners;