
import React from 'react';
import { AlignLeft, MessageSquare, Sparkles } from 'lucide-react';

export const TextareaVariations: React.FC = () => {
  return (
    <>
      {/* Variation 1: Classic Auto-Expand Style */}
      <div className="flex flex-col gap-2 p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Variation 1</span>
          <span className="px-2 py-0.5 bg-slate-100 text-slate-600 text-[10px] font-bold rounded">CLASSIC</span>
        </div>
        <label className="text-sm font-semibold text-slate-700">Description</label>
        <textarea 
          placeholder="Tell us about your project..."
          rows={4}
          className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-sm resize-none"
        ></textarea>
        <p className="text-[10px] text-slate-400 text-right">0 / 500 characters</p>
      </div>

      {/* Variation 2: Rich Modern with Glass */}
      <div className="flex flex-col gap-2 p-6 bg-slate-900 rounded-2xl shadow-xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-10 group-focus-within:opacity-20 transition-opacity">
          <MessageSquare className="w-16 h-16 text-indigo-400" />
        </div>
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest">Variation 2</span>
          <span className="px-2 py-0.5 bg-indigo-900/50 text-indigo-300 text-[10px] font-bold rounded">MODERN</span>
        </div>
        <label className="text-sm font-semibold text-slate-300">Detailed Feedback</label>
        <textarea 
          placeholder="What can we improve?"
          rows={4}
          className="w-full px-4 py-3 bg-slate-800/50 backdrop-blur-sm border-2 border-slate-700 rounded-xl focus:border-indigo-500 focus:bg-slate-800 outline-none transition-all text-sm text-white placeholder:text-slate-600 resize-none"
        ></textarea>
      </div>

      {/* Variation 3: Dynamic Underline Style */}
      <div className="flex flex-col gap-2 p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
        <div className="flex justify-between items-center mb-4">
          <span className="text-xs font-bold text-amber-600 uppercase tracking-widest">Variation 3</span>
          <span className="px-2 py-0.5 bg-amber-50 text-amber-700 text-[10px] font-bold rounded">MINIMAL</span>
        </div>
        <div className="relative">
          <Sparkles className="absolute right-0 top-0 w-4 h-4 text-amber-400 animate-pulse" />
          <textarea 
            placeholder="Write your creative brief..."
            rows={4}
            className="w-full px-0 py-2 bg-transparent border-b-2 border-slate-100 focus:border-amber-400 outline-none transition-all text-sm font-medium text-slate-800 placeholder:text-slate-300 resize-none"
          ></textarea>
        </div>
      </div>
    </>
  );
};
