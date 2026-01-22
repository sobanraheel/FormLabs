
import React, { useState } from 'react';
import { Sun, Moon, Bell, BellOff } from 'lucide-react';

export const ToggleVariations: React.FC = () => {
  const [active, setActive] = useState([true, false, true]);

  const toggle = (idx: number) => {
    const next = [...active];
    next[idx] = !next[idx];
    setActive(next);
  };

  return (
    <>
      {/* Variation 1: iOS Style */}
      <div className="flex flex-col gap-4 p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Variation 1</span>
          <span className="px-2 py-0.5 bg-slate-100 text-slate-600 text-[10px] font-bold rounded">IOS STYLE</span>
        </div>
        <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg transition-colors ${active[0] ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-200 text-slate-500'}`}>
              <Bell className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800">Push Notifications</p>
              <p className="text-[10px] text-slate-500">Real-time alerts only</p>
            </div>
          </div>
          <button 
            onClick={() => toggle(0)}
            className={`w-12 h-6 rounded-full transition-all duration-300 relative ${active[0] ? 'bg-indigo-600' : 'bg-slate-300'}`}
          >
            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all duration-300 ${active[0] ? 'left-7 shadow-md' : 'left-1'}`} />
          </button>
        </div>
      </div>

      {/* Variation 2: Inset/Button Style */}
      <div className="flex flex-col gap-4 p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-bold text-orange-600 uppercase tracking-widest">Variation 2</span>
          <span className="px-2 py-0.5 bg-orange-50 text-orange-700 text-[10px] font-bold rounded">THEMED</span>
        </div>
        <div className="flex bg-slate-100 p-1 rounded-xl">
          <button 
            onClick={() => toggle(1)}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold transition-all ${!active[1] ? 'bg-white text-orange-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <Sun className="w-4 h-4" /> Light
          </button>
          <button 
            onClick={() => toggle(1)}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold transition-all ${active[1] ? 'bg-slate-800 text-white shadow-lg scale-105' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <Moon className="w-4 h-4" /> Dark
          </button>
        </div>
      </div>

      {/* Variation 3: Large Outline */}
      <div className="flex flex-col gap-4 p-6 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-bold text-pink-600 uppercase tracking-widest">Variation 3</span>
          <span className="px-2 py-0.5 bg-pink-50 text-pink-700 text-[10px] font-bold rounded">LARGE</span>
        </div>
        <button 
          onClick={() => toggle(2)}
          className={`group flex items-center justify-between p-4 rounded-2xl border-2 transition-all ${
            active[2] 
            ? 'bg-pink-50/50 border-pink-500 shadow-lg shadow-pink-200' 
            : 'bg-white border-slate-200 opacity-60'
          }`}
        >
          <div className="flex flex-col text-left">
            <span className={`text-sm font-bold ${active[2] ? 'text-pink-600' : 'text-slate-500'}`}>Beta Features</span>
            <span className="text-[10px] text-slate-400">Experimental UI testing</span>
          </div>
          <div className={`w-14 h-8 rounded-full border-2 p-1 transition-all ${active[2] ? 'border-pink-500 bg-pink-500' : 'border-slate-300'}`}>
            <div className={`h-full aspect-square bg-white rounded-full transition-all ${active[2] ? 'translate-x-6' : 'translate-x-0'}`} />
          </div>
        </button>
      </div>
    </>
  );
};
