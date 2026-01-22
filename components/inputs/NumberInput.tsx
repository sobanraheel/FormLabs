
import React, { useState } from 'react';
import { Minus, Plus, ShoppingCart, Users, Thermometer } from 'lucide-react';

export const NumberInputVariations: React.FC = () => {
  const [count, setCount] = useState(1);

  return (
    <>
      {/* Variation 1: Stepper Buttons */}
      <div className="flex flex-col gap-4 p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">Variation 1</span>
          <span className="px-2 py-0.5 bg-indigo-50 text-indigo-700 text-[10px] font-bold rounded">STEPPER</span>
        </div>
        <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
          <ShoppingCart className="w-4 h-4" /> Quantity
        </label>
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl w-fit">
          <button 
            onClick={() => setCount(Math.max(0, count - 1))}
            className="w-10 h-10 flex items-center justify-center bg-white rounded-lg shadow-sm hover:text-indigo-600 transition-colors"
          >
            <Minus className="w-4 h-4" />
          </button>
          <input 
            type="number" 
            value={count}
            onChange={(e) => setCount(parseInt(e.target.value) || 0)}
            className="w-16 bg-transparent text-center font-black text-slate-800 outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
          />
          <button 
            onClick={() => setCount(count + 1)}
            className="w-10 h-10 flex items-center justify-center bg-white rounded-lg shadow-sm hover:text-indigo-600 transition-colors"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Variation 2: Compact Inline */}
      <div className="flex flex-col gap-4 p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-bold text-rose-600 uppercase tracking-widest">Variation 2</span>
          <span className="px-2 py-0.5 bg-rose-50 text-rose-700 text-[10px] font-bold rounded">COMPACT</span>
        </div>
        <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
          <Users className="w-4 h-4" /> Team Size
        </label>
        <div className="relative group">
          <input 
            type="number" 
            placeholder="0"
            className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-rose-500/10 focus:border-rose-500 outline-none transition-all text-sm font-bold"
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex flex-col gap-0.5">
            <button className="p-1 hover:bg-slate-100 rounded text-slate-400 hover:text-rose-500 transition-colors">
              <Plus className="w-3 h-3" />
            </button>
            <button className="p-1 hover:bg-slate-100 rounded text-slate-400 hover:text-rose-500 transition-colors">
              <Minus className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Variation 3: Unit Suffix Modern */}
      <div className="flex flex-col gap-4 p-6 bg-slate-900 rounded-2xl shadow-xl">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">Variation 3</span>
          <span className="px-2 py-0.5 bg-blue-900/50 text-blue-300 text-[10px] font-bold rounded">UNITS</span>
        </div>
        <label className="text-sm font-semibold text-slate-300 flex items-center gap-2">
          <Thermometer className="w-4 h-4" /> Threshold
        </label>
        <div className="flex items-end gap-2">
          <input 
            type="number" 
            defaultValue={22}
            className="flex-1 min-w-0 bg-slate-800 border-2 border-slate-700 px-4 py-3 rounded-xl text-2xl font-black text-white focus:border-blue-500 outline-none transition-all"
          />
          <div className="h-full flex items-center justify-center px-4 py-3 bg-slate-800 border-2 border-slate-700 rounded-xl text-blue-400 font-bold uppercase tracking-widest text-xs">
            Celsius
          </div>
        </div>
      </div>
    </>
  );
};
