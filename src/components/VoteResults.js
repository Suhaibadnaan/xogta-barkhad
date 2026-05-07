import React from 'react';

const VoteResults = ({ votersList, onDelete, onToggleStatus, onEdit, userRole }) => {
  const copyAllNumbers = () => {
    const numbers = votersList.map(v => v.phone).join(', ');
    if (numbers) {
      navigator.clipboard.writeText(numbers);
      alert(`✅ Contacts copied! (Total: ${votersList.length})`);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-700">
      {/* Qaybta sare - Waxaa loo qariyay Print-ka */}
      <div className="flex justify-between items-center bg-white p-5 rounded-[25px] border border-slate-100 shadow-sm no-print">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 w-2 h-8 rounded-full"></div>
          <div>
            <h2 className="text-sm font-black uppercase text-slate-800 tracking-tight">
               {userRole === 'admin' ? 'Dhammaan Codbixiyeyaasha' : 'Diiwaangelintaada'}
            </h2>
            <p className="text-[10px] font-bold text-slate-400 uppercase">Total: {votersList.length} People</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button onClick={copyAllNumbers} className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all">📋 Copy Contacts</button>
          <button onClick={() => window.print()} className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-600 transition-all shadow-lg shadow-slate-200">📄 Print Report</button>
        </div>
      </div>

      {/* Shaxda Xogta */}
      <div className="bg-white rounded-[35px] shadow-xl border border-slate-100 overflow-hidden print:border-none print:shadow-none print:rounded-none">
        <div className="overflow-x-auto">
          {/* Header-ka Warqadda oo kaliya soo baxaya marka la print-gareynayo */}
          <div className="hidden print:block p-8 border-b-2 border-slate-200 mb-6">
            <h1 className="text-2xl font-black text-blue-900 uppercase">Warbixinta Codbixiyeyaasha</h1>
            <p className="text-sm font-bold text-slate-500 uppercase italic">Xildhibaan Barkhad | Voting System</p>
          </div>

          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest print:bg-slate-100">
                <th className="px-8 py-5">Codbixiyaha</th>
                <th className="px-6 py-5">ID Card</th>
                <th className="px-6 py-5">Goobta/Xarunta</th>
                <th className="px-6 py-5">Status</th>
                {userRole === 'admin' && <th className="px-6 py-5">By Who?</th>}
                <th className="px-6 py-5 text-right no-print">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {votersList.length === 0 ? (
                <tr><td colSpan="6" className="py-20 text-center text-slate-400 font-bold uppercase text-xs">Xog laguma hayo...</td></tr>
              ) : (
                votersList.map((v) => (
                  <tr key={v.id} className="hover:bg-slate-50/80 transition-all group">
                    <td className="px-8 py-4">
                      <p className="text-xs font-black text-slate-800 uppercase tracking-tight">{v.magaca}</p>
                      <p className="text-[10px] font-bold text-blue-500">{v.phone}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className="bg-slate-100 px-3 py-1 rounded-lg font-mono text-[11px] font-black text-slate-600 print:border print:border-slate-200">#{v.id_card}</span>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-[11px] font-black text-slate-700 uppercase italic">{v.xarunta}</p>
                      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">{v.xaafadda}, {v.gobolka}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase transition-all ${
                          v.status === 'La Hubo' ? 'text-emerald-600 print:text-emerald-700' : 'text-rose-600 print:text-rose-700'
                        }`}>
                        {v.status}
                      </span>
                    </td>
                    {userRole === 'admin' && (
                      <td className="px-6 py-4">
                        <span className="text-[9px] font-black text-blue-600 bg-blue-50 px-2 py-1 rounded-md uppercase italic">👤 {v.createdBy}</span>
                      </td>
                    )}
                    <td className="px-6 py-4 text-right space-x-2 no-print">
                      <button onClick={() => onEdit(v)} className="p-2.5 bg-slate-50 text-slate-400 hover:bg-blue-600 hover:text-white rounded-xl transition-all shadow-sm">✏️</button>
                      <button onClick={() => onDelete(v.id)} className="p-2.5 bg-slate-50 text-slate-400 hover:bg-rose-600 hover:text-white rounded-xl transition-all shadow-sm">🗑️</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* CSS Professional ah oo kaliya u shaqaynaya markii Print la riixo */}
      <style dangerouslySetInnerHTML={{ __html: `
        @media print {
          /* 1. Qari dhammaan menu-yada iyo badhamada */
          .no-print, aside, nav, button, .sidebar-class { 
            display: none !important; 
          }

          /* 2. Bogga oo dhan balaadhi */
          body, html, #root {
            width: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
            background: white !important;
          }

          /* 3. Shaxda ka dhig mid bogga buuxisa */
          .print\\:shadow-none {
            box-shadow: none !important;
            border: none !important;
          }

          table {
            width: 100% !important;
            border-collapse: collapse !important;
          }

          th, td {
            border-bottom: 1px solid #e2e8f0 !important;
            padding: 12px !important;
          }

          /* 4. Ka saar marginnada ka imaanaya dhinacyada (Sidebar space) */
          main, .main-content {
            margin-left: 0 !important;
            padding: 0 !important;
            width: 100% !important;
          }
        }
      ` }} />
    </div>
  );
};

export default VoteResults;