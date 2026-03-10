'use client'
import { X, Plus, ChevronDown } from 'lucide-react';
import { useState, useMemo } from 'react';
import { collectionStatusOptions, collectionTypeOptions } from '@/data/collectionsData';

export default function CreateCollectionModal({ isOpen, onClose }) {
  const [form, setForm] = useState({ name: '', desc: '', banner: '', status: 'Active', type: 'Manual' });

  const isValid = useMemo(() => form.name.trim().length > 0, [form.name]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] animate-in fade-in duration-300">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Drawer Box */}
      <div className="fixed right-0 top-0 h-full w-full max-w-[460px] bg-white shadow-2xl flex flex-col animate-in slide-in-from-right duration-500">

        {/* Header */}
        <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between bg-white shrink-0">
          <h2 className="text-lg font-bold text-gray-900">Create Collection</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6 scrollbar-thin scrollbar-thumb-gray-200 scrollbar-track-transparent">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700">Collection Image</label>
            <div className="w-20 h-20 border-2 border-dashed border-gray-200 rounded-xl flex items-center justify-center cursor-pointer hover:border-blue-300 group transition-all">
              <Plus className="text-gray-300 group-hover:text-blue-400" size={24} />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-gray-700">Collection Name <span className="text-red-500">*</span></label>
            <input
              type="text" placeholder="Enter collection name"
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-400 placeholder:text-gray-400 transition-all"
              value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-gray-700">Description</label>
            <textarea
              rows={4} placeholder="Collection description"
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-400 placeholder:text-gray-400 transition-all resize-none"
              value={form.desc} onChange={(e) => setForm({ ...form, desc: e.target.value })}
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-gray-700">Banner Image URL</label>
            <input
              type="text" placeholder="https://example.com/image.jpg"
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-400 placeholder:text-gray-400 transition-all"
              value={form.banner} onChange={(e) => setForm({ ...form, banner: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5 relative">
              <label className="text-sm font-semibold text-gray-700">Status</label>
              <div className="relative">
                <select className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none appearance-none bg-white cursor-pointer focus:ring-2 focus:ring-blue-500/10 focus:border-blue-400 transition-all" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                  {collectionStatusOptions.map(opt => <option key={opt}>{opt}</option>)}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
              </div>
            </div>
            <div className="space-y-1.5 relative">
              <label className="text-sm font-semibold text-gray-700">Type</label>
              <div className="relative">
                <select className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none appearance-none bg-white cursor-pointer focus:ring-2 focus:ring-blue-500/10 focus:border-blue-400 transition-all" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                  {collectionTypeOptions.map(opt => <option key={opt}>{opt}</option>)}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-white border-t border-gray-100 px-6 py-5 shrink-0">
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={onClose}
              className="py-3 rounded-xl border border-gray-200 text-sm font-bold text-gray-700 hover:bg-gray-50 transition-all active:scale-95"
            >
              Cancel
            </button>
            <button
              disabled={!isValid}
              className={`py-3 rounded-xl text-sm font-bold transition-all active:scale-95 ${isValid ? 'bg-blue-600 text-white shadow-md shadow-blue-100 hover:bg-blue-700' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
            >
              Save Collection
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}