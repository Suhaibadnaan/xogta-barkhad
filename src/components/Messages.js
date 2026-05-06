import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient'; 

const Messages = ({ currentUser }) => {
  // 1. STATE: Keydka farriimaha
  const [chatHistory, setChatHistory] = useState([]);
  const [inputText, setInputText] = useState("");

  // 2. FETCH & REAL-TIME: Soo qaadista xogta
  useEffect(() => {
    fetchMessages();

    // Setup Real-time (In fariintu iskeed u soo muuqato)
    const subscription = supabase
      .channel('chatHistory')
      .on('postgres_changes', { 
        event: 'INSERT', 
        schema: 'public', 
        table: 'chatHistory' 
      }, (payload) => {
        setChatHistory((prev) => [...prev, payload.new]);
      })
      .subscribe();

    return () => {
      supabase.removeChannel(subscription);
    };
  }, []);

  const fetchMessages = async () => {
    const { data, error } = await supabase
      .from('chatHistory')
      .select('*')
      .order('id', { ascending: true });
    
    if (error) {
      console.error("Error:", error.message);
    } else {
      setChatHistory(data || []);
    }
  };

  // 3. SEND FUNCTION: Kaydinta xogta
  const handleSendMessage = async (e) => {
    e.preventDefault();

    if (inputText.trim() === "") return;

    const newMessage = {
      user: currentUser || "Suhaib Adnaan",
      text: inputText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isAdmin: currentUser === 'admin'
    };

    const { error } = await supabase
      .from('chatHistory')
      .insert([newMessage]);

    if (error) {
      alert("Cilad baa dhacday: " + error.message);
    } else {
      setInputText("");
    }
  };

  return (
    <div className="h-[calc(100vh-160px)] flex flex-col bg-white rounded-[32px] shadow-2xl border border-slate-100 overflow-hidden">
      
      {/* HEADER */}
      <div className="p-6 border-b border-slate-50 bg-white">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white font-black shadow-lg italic">XB</div>
          <div>
            <h3 className="font-black text-slate-800 text-sm uppercase text-left">Group: Xafiiska Ololaha</h3>
            <p className="text-[10px] text-emerald-500 font-bold uppercase text-left">Online Now 🛰️</p>
          </div>
        </div>
      </div>

      {/* MESSAGE LIST */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/30">
        {chatHistory.map((chat) => (
          <div key={chat.id} className={`flex gap-3 ${chat.user === (currentUser || "Suhaib Adnaan") ? 'flex-row-reverse' : ''}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-black shrink-0 ${chat.user === (currentUser || "Suhaib Adnaan") ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-600'}`}>
              {chat.user ? chat.user.substring(0, 2).toUpperCase() : '??'}
            </div>
            <div className={`max-w-[75%] p-4 rounded-2xl shadow-sm ${chat.user === (currentUser || "Suhaib Adnaan") ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-white text-slate-700 border border-slate-100 rounded-tl-none'}`}>
              <p className="text-[10px] font-black mb-1 opacity-70 text-left">{chat.user}</p>
              <p className="text-sm font-medium text-left">{chat.text}</p>
              <p className="text-[9px] mt-2 text-right opacity-60">{chat.time}</p>
            </div>
          </div>
        ))}
      </div>

      {/* INPUT BAR */}
      <div className="p-6 bg-white border-t border-slate-100">
        <form onSubmit={handleSendMessage} className="flex gap-3">
          <input 
            type="text" 
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Qor farriintaada halkan..." 
            className="flex-1 p-5 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/10 font-bold text-sm"
          />
          <button 
            type="submit"
            className="bg-blue-600 text-white px-8 rounded-2xl font-black text-xs hover:bg-slate-900 transition-all shadow-xl active:scale-95"
          >
            SEND 🚀
          </button>
        </form>
      </div>
    </div>
  );
};

export default Messages;