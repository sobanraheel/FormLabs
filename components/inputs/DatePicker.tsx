
import React from 'react';
import { Calendar as CalendarIcon, Clock, ArrowRight } from 'lucide-react';

export const DatePickerVariations: React.FC = () => {
  return (
    <>
      {/* Variation 1: Floating Label Inline */}
      <div className="flex flex-col gap-4 p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-bold text-sky-600 uppercase tracking-widest">Variation 1</span>
          <span className="px-2 py-0.5 bg-sky-50 text-sky-700 text-[10px] font-bold rounded">FLOATING</span>
        </div>
        <div className="relative">
          <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-sky-500" />
          <input 
            type="date" 
            className="w-full pl-10 pr-4 py-2.5 bg-sky-50/30 border border-sky-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
          />
        </div>
      </div>

      {/* Variation 2: Date Range Split */}
      <div className="flex flex-col gap-4 p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-bold text-slate-800 uppercase tracking-widest">Variation 2</span>
          <span className="px-2 py-0.5 bg-slate-900 text-white text-[10px] font-bold rounded">RANGE</span>
        </div>
        <div className="flex items-center gap-2 p-1 bg-slate-100 rounded-xl">
          <input 
            type="date" 
            className="flex-1 min-w-0 px-3 py-2 bg-transparent text-[11px] font-bold text-slate-700 focus:outline-none"
          />
          <ArrowRight className="w-3 h-3 text-slate-400 shrink-0" />
          <input 
            type="date" 
            className="flex-1 min-w-0 px-3 py-2 bg-transparent text-[11px] font-bold text-slate-700 focus:outline-none"
          />
        </div>
      </div>

      {/* Variation 3: Combined Date & Time */}
      <div className="flex flex-col gap-4 p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">Variation 3</span>
          <span className="px-2 py-0.5 bg-indigo-50 text-indigo-700 text-[10px] font-bold rounded">COMBINED</span>
        </div>
        <div className="space-y-2">
          <div className="flex items-center gap-2 p-3 bg-white border border-slate-200 rounded-xl focus-within:ring-2 focus-within:ring-indigo-500/20 focus-within:border-indigo-500 transition-all">
            <CalendarIcon className="w-4 h-4 text-indigo-500" />
            <input type="date" className="flex-1 bg-transparent text-sm focus:outline-none" />
            <div className="w-px h-4 bg-slate-200"></div>
            <Clock className="w-4 h-4 text-slate-400" />
            <input type="time" className="w-20 bg-transparent text-sm focus:outline-none" />
          </div>
          <p className="text-[10px] text-slate-400 italic">Schedule starts at local system time</p>
        </div>
      </div>
    </>
  );
};
