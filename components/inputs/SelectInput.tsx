
import React from 'react';
import { ChevronDown, Globe, Zap, Settings } from 'lucide-react';

export const SelectVariations: React.FC = () => {
  return (
    <>
      {/* Variation 1: Clean Minimal */}
      <div className="flex flex-col gap-2 p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Variation 1</span>
          <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 text-[10px] font-bold rounded">MINIMAL</span>
        </div>
        <label className="text-sm font-semibold text-slate-700">Project Category</label>
        <div className="relative">
          <select className="w-full appearance-none bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-lg text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all cursor-pointer">
            <option>Design & Creative</option>
            <option>Development</option>
            <option>Marketing</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
        </div>
      </div>

      {/* Variation 2: Rich Icons */}
      <div className="flex flex-col gap-2 p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">Variation 2</span>
          <span className="px-2 py-0.5 bg-blue-50 text-blue-700 text-[10px] font-bold rounded">RICH</span>
        </div>
        <label className="text-sm font-semibold text-slate-700">Deployment Region</label>
        <div className="space-y-2">
          <button className="w-full flex items-center gap-3 p-3 bg-blue-50/50 border border-blue-100 rounded-xl hover:bg-blue-50 transition-colors text-left group">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm text-blue-600">
              <Globe className="w-4 h-4" />
            </div>
            <div className="flex-1">
              <div className="text-sm font-bold text-slate-800">US-East-1 (N. Virginia)</div>
              <div className="text-[10px] text-blue-600 font-medium uppercase tracking-tight">Latency: 24ms</div>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-blue-500 transition-colors" />
          </button>
        </div>
      </div>

      {/* Variation 3: Pill Style */}
      <div className="flex flex-col gap-2 p-6 bg-indigo-600 rounded-2xl shadow-xl">
        <div className="flex justify-between items-center mb-4">
          <span className="text-xs font-bold text-indigo-100 uppercase tracking-widest">Variation 3</span>
          <span className="px-2 py-0.5 bg-white/20 text-white text-[10px] font-bold rounded">PILL</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {['Web', 'Mobile', 'Desktop', 'AI'].map((cat, i) => (
            <button 
              key={cat} 
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                i === 0 
                ? 'bg-white text-indigo-600 shadow-lg scale-105' 
                : 'bg-indigo-500/50 text-indigo-100 border border-indigo-400/30 hover:bg-indigo-400/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="mt-4 flex items-center gap-2 text-indigo-100/70 text-[11px]">
          <Zap className="w-3 h-3" />
          <span>Quick toggle selection</span>
        </div>
      </div>
    </>
  );
};
