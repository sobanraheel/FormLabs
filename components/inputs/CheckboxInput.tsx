
import React, { useState } from 'react';
import { Check, CheckCircle2 } from 'lucide-react';

export const CheckboxVariations: React.FC = () => {
  const [checked, setChecked] = useState([true, false, false]);

  const toggle = (i: number) => {
    const next = [...checked];
    next[i] = !next[i];
    setChecked(next);
  };

  return (
    <>
      {/* Variation 1: Standard Modern */}
      <div className="flex flex-col gap-4 p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">Variation 1</span>
          <span className="px-2 py-0.5 bg-indigo-50 text-indigo-700 text-[10px] font-bold rounded">CLEAN</span>
        </div>
        <div className="space-y-3">
          {['Remember me', 'Auto-save projects'].map((label, i) => (
            <label key={label} className="flex items-center gap-3 cursor-pointer group">
              <div className="relative">
                <input 
                  type="checkbox" 
                  className="peer sr-only" 
                  checked={checked[i]} 
                  onChange={() => toggle(i)} 
                />
                <div className="w-5 h-5 border-2 border-slate-200 rounded-md transition-all peer-checked:bg-indigo-600 peer-checked:border-indigo-600 group-hover:border-indigo-400"></div>
                <Check className={`absolute inset-0 m-auto w-3 h-3 text-white transition-opacity ${checked[i] ? 'opacity-100' : 'opacity-0'}`} />
              </div>
              <span className="text-sm font-medium text-slate-700 group-hover:text-indigo-600 transition-colors">{label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Variation 2: Card Select */}
      <div className="flex flex-col gap-4 p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Variation 2</span>
          <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 text-[10px] font-bold rounded">CARD</span>
        </div>
        <button 
          onClick={() => toggle(2)}
          className={`relative p-4 rounded-xl border-2 text-left transition-all ${
            checked[2] 
            ? 'border-emerald-500 bg-emerald-50/30 ring-4 ring-emerald-500/10' 
            : 'border-slate-100 bg-slate-50 opacity-60'
          }`}
        >
          {checked[2] && <CheckCircle2 className="absolute top-3 right-3 w-5 h-5 text-emerald-500" />}
          <p className="text-sm font-bold text-slate-800">Advanced Analytics</p>
          <p className="text-xs text-slate-500 mt-1">Access detailed performance metrics and heatmaps.</p>
        </button>
      </div>

      {/* Variation 3: Tag Select */}
      <div className="flex flex-col gap-4 p-6 bg-slate-900 rounded-2xl shadow-xl">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-bold text-purple-400 uppercase tracking-widest">Variation 3</span>
          <span className="px-2 py-0.5 bg-purple-900/50 text-purple-300 text-[10px] font-bold rounded">TAGS</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {['React', 'Vue', 'Next.js', 'Angular'].map((tech, i) => (
            <label key={tech} className="cursor-pointer">
              <input type="checkbox" className="sr-only peer" />
              <div className="px-3 py-1.5 rounded-full border border-slate-700 text-xs font-bold text-slate-400 transition-all peer-checked:bg-purple-600 peer-checked:border-purple-600 peer-checked:text-white hover:border-slate-500">
                {tech}
              </div>
            </label>
          ))}
        </div>
      </div>
    </>
  );
};
