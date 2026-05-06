import React, { useState } from 'react';

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Hubi in username iyo password la geliyey
    const loginSuccess = onLogin(username, password);

    if (loginSuccess === false) {
      setError('Username ama Password waa khalad!');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 font-sans">
      <div className="w-full max-w-md bg-white rounded-[40px] shadow-2xl p-12 border border-slate-100 animate-in zoom-in-95 duration-500">
        
        {/* Logo Section */}
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-blue-600 rounded-[25px] flex items-center justify-center text-white text-2xl font-black mx-auto mb-6 shadow-xl shadow-blue-100">
            XB
          </div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tighter uppercase">Kusoo Dhawaaw</h2>
          <p className="text-slate-400 font-bold text-[11px] uppercase tracking-widest mt-2 leading-none">
            Xafiiska Xildhibaan <span className="text-blue-600">Barkhad</span>
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-rose-50 text-rose-600 p-4 rounded-2xl text-[10px] font-black mb-6 text-center border border-rose-100 animate-bounce uppercase flex items-center justify-center gap-2">
             <span>⚠️</span> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Username Input */}
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase text-slate-400 ml-2 tracking-widest italic">Username</label>
            <input 
              required
              type="text" 
              placeholder="Geli magacaaga" 
              className={`w-full p-5 bg-slate-50 border rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/10 font-bold transition-all text-sm ${error ? 'border-rose-200 shadow-sm shadow-rose-50' : 'border-slate-100 focus:border-blue-500'}`}
              onChange={(e) => {
                setUsername(e.target.value);
                if(error) setError(''); // Markuu wax qoro error-ka bi'i
              }}
            />
          </div>

          {/* Password Input */}
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase text-slate-400 ml-2 tracking-widest italic">Password</label>
            <input 
              required
              type="password" 
              placeholder="••••••••" 
              className={`w-full p-5 bg-slate-50 border rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/10 font-bold transition-all text-sm ${error ? 'border-rose-200 shadow-sm shadow-rose-50' : 'border-slate-100 focus:border-blue-500'}`}
              onChange={(e) => {
                setPassword(e.target.value);
                if(error) setError(''); // Markuu wax qoro error-ka bi'i
              }}
            />
          </div>

          {/* Submit Button */}
          <button 
            type="submit"
            className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black text-xs shadow-xl hover:bg-blue-600 transition-all active:scale-95 uppercase tracking-[0.2em] mt-4"
          >
            LOGIN NIDAAMKA 🚀
          </button>
        </form>

        {/* Footer Info */}
        <div className="mt-12 text-center">
            <p className="text-[9px] font-black text-slate-300 uppercase tracking-[0.3em] mb-1">
              Powered by Berbera IT Dept
            </p>
            <div className="w-10 h-1 bg-slate-100 mx-auto rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default Login;