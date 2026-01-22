
import React, { useState } from 'react';
import { Volume2, VolumeX, DollarSign } from 'lucide-react';

export const SliderVariations: React.FC = () => {
  const [val1, setVal1] = useState(45);
  const [val2, setVal2] = useState(72);

  return (
    <>
      {/* Variation 1: Clean Branding */}
      <div className="flex flex-col gap-6 p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
        <div className="flex justify-between items-center">
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">Variation 1</span>
          <span className="px-2 py-0.5 bg-indigo-50 text-indigo-700 text-[10px] font-bold rounded">MODERN</span>
        </div>
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <label className="text-sm font-bold text-slate-700">Storage Limit</label>
            <span className="text-xs font-black text-indigo-600 bg-indigo-50 px-2 py-1 rounded">{val1}GB</span>
          </div>
          <input 
            type="range" 
            value={val1}
            onChange={(e) => setVal1(parseInt(e.target.value))}
            className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600" 
          />
        </div>
      </div>

      {/* Variation 2: Rich Media Style */}
      <div className="flex flex-col gap-6 p-6 bg-slate-900 rounded-2xl shadow-xl">
        <div className="flex justify-between items-center">
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Variation 2</span>
          <span className="px-2 py-0.5 bg-emerald-900/50 text-emerald-300 text-[10px] font-bold rounded">MEDIA</span>
        </div>
        <div className="flex items-center gap-4">
          <VolumeX className="w-4 h-4 text-slate-500" />
          <div className="flex-1 relative h-6 flex items-center">
            <div className="absolute inset-0 top-1/2 -translate-y-1/2 h-1.5 bg-slate-800 rounded-full w-full"></div>
            <div 
              className="absolute inset-0 top-1/2 -translate-y-1/2 h-1.5 bg-emerald-500 rounded-full transition-all"
              style={{ width: `${val2}%` }}
            ></div>
            <input 
              type="range" 
              value={val2}
              onChange={(e) => setVal2(parseInt(e.target.value))}
              className="absolute inset-0 w-full opacity-0 cursor-pointer z-10" 
            />
            <div 
              className="absolute w-5 h-5 bg-white rounded-full shadow-lg border-2 border-emerald-500 transition-all pointer-events-none"
              style={{ left: `calc(${val2}% - 10px)` }}
            ></div>
          </div>
          <Volume2 className="w-4 h-4 text-emerald-400" />
        </div>
      </div>

      {/* Variation 3: Price Range Dual */}
      <div className="flex flex-col gap-6 p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
        <div className="flex justify-between items-center">
          <span className="text-xs font-bold text-amber-600 uppercase tracking-widest">Variation 3</span>
          <span className="px-2 py-0.5 bg-amber-50 text-amber-700 text-[10px] font-bold rounded">PRICING</span>
        </div>
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-amber-50 rounded-lg">
              <DollarSign className="w-4 h-4 text-amber-600" />
            </div>
            <h4 className="text-sm font-bold text-slate-800">Budget Range</h4>
          </div>
          <div className="relative py-2">
            <div className="h-2 bg-slate-100 rounded-full w-full"></div>
            <div className="absolute top-1/2 -translate-y-1/2 left-1/4 right-1/4 h-2 bg-amber-500 rounded-full"></div>
            <div className="absolute top-1/2 -translate-y-1/2 left-1/4 w-4 h-4 bg-white border-2 border-amber-500 rounded-full shadow cursor-pointer"></div>
            <div className="absolute top-1/2 -translate-y-1/2 right-1/4 w-4 h-4 bg-white border-2 border-amber-500 rounded-full shadow cursor-pointer"></div>
          </div>
          <div className="flex justify-between text-[10px] font-bold text-slate-400">
            <span>$500</span>
            <span className="text-slate-800">$2,500</span>
            <span>$5,000+</span>
          </div>
        </div>
      </div>
    </>
  );
};
