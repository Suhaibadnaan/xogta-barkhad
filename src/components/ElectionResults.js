import React, { useState } from 'react';

const ElectionResults = ({ results = [], onAddResult, onDeleteResult, userRole, currentUser }) => {
  const [newResult, setNewResult] = useState({ xarunta: '', totalVotes: '', ourVotes: '' });
  const [editingId, setEditingId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newResult.xarunta || !newResult.totalVotes || !newResult.ourVotes) {
      alert("Fadlan buuxi dhammaan meelaha bannaan!");
      return;
    }
    
    onAddResult({ 
      id: editingId,
      xarunta: newResult.xarunta, 
      wadarta: Number(newResult.totalVotes),      // Ku socota SQL 'wadarta'
      codka_helay: Number(newResult.ourVotes),    // Ku socota SQL 'codka_helay'
      createdby: currentUser                      // Ku socota SQL 'createdby'
    });

    setNewResult({ xarunta: '', totalVotes: '', ourVotes: '' });
    setEditingId(null);
  };

  const filteredResults = userRole === 'admin' 
    ? results 
    : results.filter(r => r.createdby === currentUser);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* FOOMKA GELINTA XOGTA */}
      <div className="bg-white p-8 rounded-[35px] shadow-xl border border-slate-100">
        <h2 className="text-sm font-black uppercase text-slate-800 mb-6 italic">Soo Gudbi Natiijada 📊</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <input 
            value={newResult.xarunta} 
            onChange={(e) => setNewResult({...newResult, xarunta: e.target.value})} 
            placeholder="Xarunta Codaynta" 
            className="p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none font-bold text-sm" 
          />
          <input 
            type="number" 
            value={newResult.totalVotes} 
            onChange={(e) => setNewResult({...newResult, totalVotes: e.target.value})} 
            placeholder="Wadarta Guud" 
            className="p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none font-bold text-sm" 
          />
          <input 
            type="number" 
            value={newResult.ourVotes} 
            onChange={(e) => setNewResult({...newResult, ourVotes: e.target.value})} 
            placeholder="Codka aan Helnay" 
            className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl outline-none font-black text-sm text-emerald-700" 
          />
          <button type="submit" className="p-4 rounded-2xl bg-slate-900 text-white font-black text-[10px] uppercase tracking-widest shadow-lg hover:bg-blue-600 transition-all">
            {editingId ? "Cusboonaysii 🔄" : "Kaydi Natiijada 💾"}
          </button>
        </form>
      </div>

      {/* MIISKA NATIIJOOYINKA */}
      <div className="bg-white rounded-[35px] shadow-2xl border border-slate-100 overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase italic border-b border-slate-100">
              <th className="px-6 py-5">Xarunta</th>
              <th className="px-6 py-5">Wadarta</th>
              <th className="px-6 py-5 text-emerald-600 font-black">Codka Helnay</th>
              <th className="px-6 py-5">Guusha (%)</th>
              <th className="px-6 py-5">Wakiilka Soo Diray</th>
              <th className="px-6 py-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {filteredResults.map((r) => {
              const total = Number(r.wadarta) || 0;
              const our = Number(r.codka_helay) || 0;
              const percentage = total > 0 ? ((our / total) * 100).toFixed(1) : 0;

              return (
                <tr key={r.id} className="hover:bg-slate-50/50">
                  <td className="px-6 py-4 font-black text-xs uppercase text-slate-800">{r.xarunta}</td>
                  <td className="px-6 py-4 font-bold text-xs text-slate-600">{total}</td>
                  <td className="px-6 py-4 font-black text-xs text-emerald-600">{our}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${percentage >= 50 ? 'bg-blue-500' : 'bg-rose-500'}`} 
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                      <span className="font-black text-[10px] text-blue-600 italic">{percentage}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-slate-100 rounded-full text-[9px] font-black text-slate-500 uppercase">
                      👤 {r.createdby}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right flex justify-end gap-2">
                    <button onClick={() => onDeleteResult(r.id)} className="p-2 text-rose-400 hover:text-rose-600 font-black text-[9px] uppercase tracking-tighter">Tirtir 🗑️</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ElectionResults;