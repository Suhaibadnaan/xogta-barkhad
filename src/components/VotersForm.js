import React from 'react';

const VotersForm = ({ formData, setFormData, handleSubmit, isEditing }) => {
  
  // Shaqadan waxay si toos ah u cusubaysiinaysaa xogta markaad wax qortid
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-top-6 duration-700">
      <div className="bg-white rounded-[45px] shadow-2xl shadow-blue-100/50 border border-slate-100 overflow-hidden">
        
        {/* Blue Header Section */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-10 text-white flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-black tracking-tighter uppercase italic">
              {isEditing ? 'Update Voter Details ✍️' : 'New Voter Registration 📝'}
            </h2>
            <p className="text-blue-100 text-[10px] font-bold uppercase tracking-[0.3em] mt-1 opacity-80">
              Nidaamka Maamulka Codbixiyeyaasha
            </p>
          </div>
          <div className="w-16 h-16 bg-white/10 rounded-3xl flex items-center justify-center backdrop-blur-md">
            <span className="text-3xl">👤</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-12 space-y-10">
          
          {/* SECTION 1: Personal Identification */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 border-b border-slate-50 pb-4">
              <span className="bg-blue-50 text-blue-600 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black">01</span>
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-400">Xogta Shakhsiga</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-slate-500 ml-2 italic">Magaca oo Dhamaystiran</label>
                <input required name="magaca" value={formData.magaca} onChange={handleChange} placeholder="Magaca oo saddexan"
                  className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 font-bold text-sm transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-slate-500 ml-2 italic">Telefoonka (WhatsApp)</label>
                <input required name="phone" value={formData.phone} onChange={handleChange} placeholder="063XXXXXXX"
                  className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 font-bold text-sm transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-slate-500 ml-2 italic text-blue-600 font-black">ID Card Number (Unique)</label>
                <input required name="id_card" value={formData.id_card} onChange={handleChange} placeholder="Geli lambarka ID-ga"
                  className="w-full p-4 bg-blue-50/30 border border-blue-100 rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/5 focus:border-blue-600 font-black text-sm text-blue-700 transition-all placeholder:text-blue-200" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-slate-500 ml-2 italic">Da'da Qofka (Age)</label>
                <input required type="number" name="da_da" value={formData.da_da} onChange={handleChange} placeholder="15+"
                  className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 font-bold text-sm transition-all" />
              </div>
            </div>
          </div>

          {/* SECTION 2: Voting Location */}
          <div className="space-y-6 pt-4">
            <div className="flex items-center gap-3 border-b border-slate-50 pb-4">
              <span className="bg-blue-50 text-blue-600 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black">02</span>
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-400">Deegaanka & Codaynta</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-slate-500 ml-2 italic">Gobolka</label>
                <select name="gobolka" value={formData.gobolka} onChange={handleChange}
                  className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-blue-500 font-bold text-sm cursor-pointer">
                  <option value="Saaxil">Saaxil</option>
                  <option value="Maroodi Jeex">Maroodi Jeex</option>
                  <option value="Awdal">Awdal</option>
                  <option value="Togdheer">Togdheer</option>
                  <option value="Sanaag">Sanaag</option>
                  <option value="Sool">Sool</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-slate-500 ml-2 italic">Xaafadda / Deegaanka</label>
                <input required name="xaafadda" value={formData.xaafadda} onChange={handleChange} placeholder="Tusaale: Daalo"
                  className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-blue-500 font-bold text-sm transition-all" />
              </div>
              
              {/* HALKAN WAA XARUNTA CODAYNTA (POLLING STATION) */}
              <div className="md:col-span-2 space-y-2">
                <label className="text-[10px] font-black uppercase text-emerald-600 ml-2 italic font-black">📍 Xarunta uu ka Codaynayo (Polling Station)</label>
                <input required name="xarunta" value={formData.xarunta} onChange={handleChange} placeholder="Tusaale: Dugsiga hoose/dhexe ee Berbera"
                  className="w-full p-5 bg-emerald-50/30 border border-emerald-100 rounded-2xl outline-none focus:ring-4 focus:ring-emerald-500/5 focus:border-emerald-500 font-black text-sm text-emerald-700 transition-all placeholder:text-emerald-200" />
              </div>
            </div>
          </div>

          {/* SECTION 3: Social Info & Status */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
             <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-slate-500 ml-2 italic">Qabiilka (Optional)</label>
                <input name="qabiilka" value={formData.qabiilka} onChange={handleChange} placeholder="Geli qabiilka..."
                  className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-blue-500 font-bold text-sm transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-slate-500 ml-2 italic text-rose-500 font-black">Voter Status</label>
                <select name="status" value={formData.status} onChange={handleChange}
                  className={`w-full p-4 border rounded-2xl outline-none font-black text-sm cursor-pointer transition-all ${
                    formData.status === 'La Hubo' ? 'bg-emerald-50 border-emerald-200 text-emerald-600' : 'bg-rose-50 border-rose-200 text-rose-600'
                  }`}>
                  <option value="La Hubo">✅ Verified (Hubaal)</option>
                  <option value="Shaki">❓ Pending (Shaki)</option>
                </select>
              </div>
          </div>

          {/* Action Button */}
          <div className="pt-6">
            <button type="submit" className="w-full bg-slate-900 text-white p-6 rounded-[30px] font-black text-[11px] uppercase tracking-[0.4em] hover:bg-blue-600 hover:shadow-2xl hover:shadow-blue-200 transition-all active:scale-[0.98]">
              {isEditing ? 'Update & Save Changes 🔄' : 'Confirm & Register Voter 💾'}
            </button>
          </div>

        </form>
      </div>
      
      {/* Footer Note */}
      <div className="mt-8 text-center">
        <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest italic">
          Hubi in dhammaan xogtu ay sax tahay ka hor intaanad kaydin.
        </p>
      </div>
    </div>
  );
};

export default VotersForm;