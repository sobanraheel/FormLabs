
import React, { useState } from 'react';
import { CreditCard, Landmark, Wallet } from 'lucide-react';

export const RadioVariations: React.FC = () => {
  const [selected, setSelected] = useState('card');

  return (
    <>
      {/* Variation 1: List with Description */}
      <div className="flex flex-col gap-4 p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">Variation 1</span>
          <span className="px-2 py-0.5 bg-indigo-50 text-indigo-700 text-[10px] font-bold rounded">LIST</span>
        </div>
        <div className="space-y-3">
          {[
            { id: 'free', name: 'Free Plan', desc: 'Up to 3 projects' },
            { id: 'pro', name: 'Pro Plan', desc: 'Unlimited projects' }
          ].map((plan) => (
            <label key={plan.id} className="flex items-start gap-3 cursor-pointer p-3 rounded-xl border border-transparent hover:bg-slate-50 transition-colors">
              <div className="mt-1 relative">
                <input 
                  type="radio" 
                  name="plan" 
                  checked={selected === plan.id}
                  onChange={() => setSelected(plan.id)}
                  className="peer sr-only" 
                />
                <div className="w-5 h-5 border-2 border-slate-300 rounded-full transition-all peer-checked:border-indigo-600 peer-checked:border-[6px]"></div>
              </div>
              <div>
                <p className="text-sm font-bold text-slate-800">{plan.name}</p>
                <p className="text-xs text-slate-500">{plan.desc}</p>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Variation 2: Grid Icons */}
      <div className="flex flex-col gap-4 p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-bold text-amber-600 uppercase tracking-widest">Variation 2</span>
          <span className="px-2 py-0.5 bg-amber-50 text-amber-700 text-[10px] font-bold rounded">GRID</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[
            { id: 'card', icon: CreditCard, label: 'Card' },
            { id: 'bank', icon: Landmark, label: 'Bank' },
            { id: 'wallet', icon: Wallet, label: 'Wallet' }
          ].map((item) => (
            <label key={item.id} className="cursor-pointer group">
              <input 
                type="radio" 
                name="payment" 
                className="peer sr-only"
                checked={selected === item.id}
                onChange={() => setSelected(item.id)}
              />
              <div className="flex flex-col items-center gap-2 p-3 rounded-xl border-2 border-slate-50 bg-slate-50 transition-all peer-checked:border-amber-500 peer-checked:bg-white peer-checked:shadow-md group-hover:border-slate-200">
                <item.icon className={`w-5 h-5 ${selected === item.id ? 'text-amber-600' : 'text-slate-400'}`} />
                <span className={`text-[10px] font-bold uppercase ${selected === item.id ? 'text-slate-900' : 'text-slate-500'}`}>{item.label}</span>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Variation 3: Color Swatches */}
      <div className="flex flex-col gap-4 p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-bold text-rose-600 uppercase tracking-widest">Variation 3</span>
          <span className="px-2 py-0.5 bg-rose-50 text-rose-700 text-[10px] font-bold rounded">SWATCHES</span>
        </div>
        <label className="text-sm font-semibold text-slate-700">Brand Color</label>
        <div className="flex gap-3 mt-1">
          {[
            { id: 'red', bg: 'bg-rose-500' },
            { id: 'blue', bg: 'bg-blue-500' },
            { id: 'green', bg: 'bg-emerald-500' },
            { id: 'yellow', bg: 'bg-amber-500' }
          ].map((color) => (
            <label key={color.id} className="cursor-pointer relative">
              <input type="radio" name="color" className="sr-only peer" />
              <div className={`w-8 h-8 rounded-full ${color.bg} border-4 border-white shadow-sm ring-1 ring-slate-200 transition-all peer-checked:ring-2 peer-checked:ring-slate-800 peer-checked:scale-125`}></div>
            </label>
          ))}
        </div>
      </div>
    </>
  );
};
