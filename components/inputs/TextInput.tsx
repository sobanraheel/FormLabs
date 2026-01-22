
import React from 'react';
import { Mail, Shield, AlertCircle } from 'lucide-react';

export const TextInputVariations: React.FC = () => {
  return (
    <>
      {/* Variation 1: Classic Outline */}
      <div className="flex flex-col gap-2 p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">Variation 1</span>
          <span className="px-2 py-0.5 bg-indigo-50 text-indigo-700 text-[10px] font-bold rounded">CLASSIC</span>
        </div>
        <label className="text-sm font-semibold text-slate-700">Email Address</label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="email" 
            placeholder="john@example.com"
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-sm"
          />
        </div>
        <p className="text-xs text-slate-500">We'll never share your email.</p>
      </div>

      {/* Variation 2: Modern Filled */}
      <div className="flex flex-col gap-2 p-6 bg-slate-900 rounded-2xl shadow-xl">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest">Variation 2</span>
          <span className="px-2 py-0.5 bg-indigo-900/50 text-indigo-300 text-[10px] font-bold rounded">MODERN</span>
        </div>
        <label className="text-sm font-semibold text-slate-300">Password</label>
        <div className="relative group">
          <Shield className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-indigo-400 transition-colors" />
          <input 
            type="password" 
            placeholder="••••••••"
            className="w-full pl-10 pr-4 py-3 bg-slate-800 border-b-2 border-slate-700 rounded-t-lg focus:border-indigo-500 focus:bg-slate-700/50 outline-none transition-all text-sm text-white placeholder:text-slate-600"
          />
        </div>
        <div className="flex items-center gap-1.5 mt-1 text-rose-400">
          <AlertCircle className="w-3 h-3" />
          <span className="text-[11px] font-medium">Must be 8+ characters</span>
        </div>
      </div>

      {/* Variation 3: Floating Label */}
      <div className="flex flex-col gap-2 p-6 bg-white rounded-2xl shadow-sm border border-slate-100 relative group">
        <div className="flex justify-between items-center mb-6">
          <span className="text-xs font-bold text-purple-600 uppercase tracking-widest">Variation 3</span>
          <span className="px-2 py-0.5 bg-purple-50 text-purple-700 text-[10px] font-bold rounded">FLOATING</span>
        </div>
        <div className="relative">
          <input 
            type="text" 
            id="username"
            placeholder=" "
            className="peer w-full px-4 py-3 border border-slate-200 rounded-xl focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 outline-none transition-all text-sm bg-transparent"
          />
          <label 
            htmlFor="username"
            className="absolute left-4 top-3 text-slate-400 text-sm transition-all pointer-events-none 
            peer-focus:-top-2.5 peer-focus:left-2 peer-focus:text-xs peer-focus:bg-white peer-focus:px-2 peer-focus:text-purple-600 peer-focus:font-bold
            peer-[:not(:placeholder-shown)]:-top-2.5 peer-[:not(:placeholder-shown)]:left-2 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:bg-white peer-[:not(:placeholder-shown)]:px-2 peer-[:not(:placeholder-shown)]:text-slate-500"
          >
            Full Name
          </label>
        </div>
      </div>
    </>
  );
};
