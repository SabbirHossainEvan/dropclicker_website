'use client'
import { X, Plus, ChevronDown } from 'lucide-react';
import { useState, useMemo } from 'react';
import { collectionStatusOptions, collectionTypeOptions } from '@/data/collectionsData';

export default function CreateCollectionModal({ isOpen, onClose }) {
  const [form, setForm] = useState({ name: '', desc: '', banner: '', status: 'Active', type: 'Manual' });

  const isValid = useMemo(() => form.name.trim().length > 0, [form.name]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-[560px] flex flex-col max-h-[90vh] overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between p-6 border-b border-gray-50">
          <h2 className="text-xl font-bold text-gray-900">Create Collection</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors"><X size={24} /></button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5 custom-scrollbar">
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500">Add Product</label>
            <div className="w-16 h-16 border-2 border-dashed border-gray-200 rounded-xl flex items-center justify-center cursor-pointer hover:bg-gray-50 hover:border-blue-300 group transition-all">
              <Plus className="text-gray-300 group-hover:text-blue-400" size={24} />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-bold text-gray-700">Collection Name <span className="text-red-500">*</span></label>
            <input 
              type="text" placeholder="Announcement title" 
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50 transition-all"
              value={form.name} onChange={(e) => setForm({...form, name: e.target.value})}
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-bold text-gray-700">Description</label>
            <textarea 
              rows={4} placeholder="Announcement message" 
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50 transition-all resize-none"
              value={form.desc} onChange={(e) => setForm({...form, desc: e.target.value})}
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-bold text-gray-700">Banner Image URL</label>
            <input 
              type="text" placeholder="/page or https://..." 
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50 transition-all"
              value={form.banner} onChange={(e) => setForm({...form, banner: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5 relative">
              <label className="text-sm font-bold text-gray-700">Status</label>
              <select className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none appearance-none bg-white cursor-pointer" value={form.status} onChange={(e) => setForm({...form, status: e.target.value})}>
                {collectionStatusOptions.map(opt => <option key={opt}>{opt}</option>)}
              </select>
              <ChevronDown className="absolute right-4 bottom-3 text-gray-400 pointer-events-none" size={18} />
            </div>
            <div className="space-y-1.5 relative">
              <label className="text-sm font-bold text-gray-700">Type</label>
              <select className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none appearance-none bg-white cursor-pointer" value={form.type} onChange={(e) => setForm({...form, type: e.target.value})}>
                {collectionTypeOptions.map(opt => <option key={opt}>{opt}</option>)}
              </select>
              <ChevronDown className="absolute right-4 bottom-3 text-gray-400 pointer-events-none" size={18} />
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-gray-50 flex gap-4">
          <button onClick={onClose} className="flex-1 px-8 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-bold text-gray-700 hover:bg-gray-50 transition-all">Cancel</button>
          <button 
            disabled={!isValid}
            // TODO: POST form data to collections API endpoint
            className={`flex-1 px-8 py-2.5 rounded-xl text-sm font-bold transition-all ${isValid ? 'bg-blue-600 text-white shadow-lg shadow-blue-200 hover:bg-blue-700 cursor-pointer' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}