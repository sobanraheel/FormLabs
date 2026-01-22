
import React from 'react';
import { Upload, File, X, User, Image as ImageIcon } from 'lucide-react';

export const FileUploadVariations: React.FC = () => {
  return (
    <>
      {/* Variation 1: Drag & Drop Zone */}
      <div className="flex flex-col gap-4 p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
        <div className="flex justify-between items-center">
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">Variation 1</span>
          <span className="px-2 py-0.5 bg-indigo-50 text-indigo-700 text-[10px] font-bold rounded">DRAG & DROP</span>
        </div>
        <div className="border-2 border-dashed border-slate-200 rounded-2xl p-8 flex flex-col items-center justify-center gap-3 hover:border-indigo-400 hover:bg-indigo-50/30 transition-all cursor-pointer group">
          <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-indigo-100 transition-colors">
            <Upload className="w-6 h-6 text-slate-400 group-hover:text-indigo-600" />
          </div>
          <div className="text-center">
            <p className="text-sm font-bold text-slate-800">Click to upload or drag and drop</p>
            <p className="text-xs text-slate-500 mt-1">SVG, PNG, JPG or GIF (max. 800x400px)</p>
          </div>
        </div>
      </div>

      {/* Variation 2: Minimal List Style */}
      <div className="flex flex-col gap-4 p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
        <div className="flex justify-between items-center">
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Variation 2</span>
          <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 text-[10px] font-bold rounded">LIST</span>
        </div>
        <div className="space-y-3">
          <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200 group">
            <div className="p-2 bg-white rounded-lg shadow-sm">
              <File className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-slate-800 truncate">resume_final_v2.pdf</p>
              <p className="text-[10px] text-slate-500">2.4 MB • Complete</p>
            </div>
            <button className="p-1 hover:bg-slate-200 rounded-full transition-colors">
              <X className="w-3 h-3 text-slate-400" />
            </button>
          </div>
          <button className="w-full py-2.5 border-2 border-emerald-500 text-emerald-600 rounded-xl text-xs font-bold hover:bg-emerald-50 transition-all">
            + Add Another File
          </button>
        </div>
      </div>

      {/* Variation 3: Profile Avatar Upload */}
      <div className="flex flex-col gap-4 p-6 bg-slate-900 rounded-2xl shadow-xl">
        <div className="flex justify-between items-center">
          <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest">Variation 3</span>
          <span className="px-2 py-0.5 bg-indigo-900/50 text-indigo-300 text-[10px] font-bold rounded">AVATAR</span>
        </div>
        <div className="flex items-center gap-6">
          <div className="relative w-20 h-20 rounded-full bg-slate-800 border-2 border-slate-700 flex items-center justify-center overflow-hidden group cursor-pointer">
            <User className="w-8 h-8 text-slate-600 group-hover:opacity-0 transition-opacity" />
            <div className="absolute inset-0 bg-indigo-600/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <ImageIcon className="w-6 h-6 text-white" />
            </div>
          </div>
          <div className="flex-1">
            <h4 className="text-sm font-bold text-white">Your Photo</h4>
            <p className="text-[11px] text-slate-400 mt-1">This will be displayed on your profile.</p>
            <div className="flex gap-2 mt-3">
              <button className="text-[10px] font-bold text-indigo-400 hover:text-indigo-300">Upload new</button>
              <button className="text-[10px] font-bold text-rose-400 hover:text-rose-300">Remove</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
