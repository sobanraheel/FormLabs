
import React from 'react';
import { Search, Command, Filter, Zap } from 'lucide-react';

export const SearchVariations: React.FC = () => {
  return (
    <>
      {/* Variation 1: Command Palette Style */}
      <div className="flex flex-col gap-4 p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
        <div className="flex justify-between items-center">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Variation 1</span>
          <span className="px-2 py-0.5 bg-slate-100 text-slate-600 text-[10px] font-bold rounded">COMMAND</span>
        </div>
        <div className="relative group">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
            <Search className="w-4 h-4 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
          </div>
          <input 
            type="text" 
            placeholder="Search documentation..."
            className="w-full pl-11 pr-20 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all text-sm"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 bg-white border border-slate-200 px-1.5 py-1 rounded text-[10px] font-bold text-slate-400 shadow-sm pointer-events-none">
            <Command className="w-3 h-3" /> K
          </div>
        </div>
      </div>

      {/* Variation 2: Rich Glass Action Search */}
      <div className="flex flex-col gap-4 p-6 bg-indigo-600 rounded-2xl shadow-xl relative overflow-hidden">
        <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-white/10 rounded-full blur-3xl"></div>
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-bold text-indigo-100 uppercase tracking-widest">Variation 2</span>
          <span className="px-2 py-0.5 bg-white/20 text-white text-[10px] font-bold rounded">DYNAMIC</span>
        </div>
        <div className="relative">
          <input 
            type="text" 
            placeholder="Find resources..."
            className="w-full px-5 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-white placeholder:text-indigo-200 focus:bg-white focus:text-slate-900 focus:placeholder:text-slate-400 outline-none transition-all pr-12"
          />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-indigo-500 rounded-xl text-white hover:bg-white hover:text-indigo-600 transition-all shadow-lg">
            <Filter className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Variation 3: Pill Rounded Minimal */}
      <div className="flex flex-col gap-4 p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Variation 3</span>
          <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 text-[10px] font-bold rounded">PILL</span>
        </div>
        <div className="flex items-center gap-2 p-1.5 bg-slate-50 border border-slate-200 rounded-full focus-within:ring-2 focus-within:ring-emerald-500/20 focus-within:border-emerald-500 transition-all">
          <div className="pl-3">
            <Zap className="w-4 h-4 text-emerald-500" />
          </div>
          <input 
            type="text" 
            placeholder="Quick search..."
            className="flex-1 bg-transparent py-1 text-sm outline-none placeholder:text-slate-400"
          />
          <button className="px-4 py-1.5 bg-emerald-600 text-white text-xs font-bold rounded-full hover:bg-emerald-700 transition-colors">
            Go
          </button>
        </div>
      </div>
    </>
  );
};
