'use client'
import { useState } from 'react';

export default function SendEmailModal({ isOpen, onClose }) {
  const [form, setForm] = useState({ to: '', subject: '', message: '' });
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-[380px] p-6 animate-in zoom-in-95 duration-200">
        <h3 className="text-lg font-bold text-gray-900 mb-6">Email</h3>
        
        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">To</label>
            <input 
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-blue-400"
              placeholder="Enter email..." value={form.to} onChange={e => setForm({...form, to: e.target.value})}
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Message</label>
            <input 
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-blue-400"
              placeholder="Enter subject..." value={form.subject} onChange={e => setForm({...form, subject: e.target.value})}
            />
          </div>
          <div className="space-y-1.5 relative">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Message</label>
            <textarea 
              rows={4} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-blue-400 resize-none"
              placeholder="Enter message..." value={form.message} onChange={e => setForm({...form, message: e.target.value})}
            />
            <span className="absolute bottom-2 right-3 text-[10px] font-bold text-gray-400">300/300</span>
          </div>
        </div>

        <div className="flex gap-4 mt-8">
          <button onClick={onClose} className="flex-1 py-2.5 border border-gray-200 rounded-xl text-sm font-bold text-gray-700 hover:bg-gray-50">Cancel</button>
          <button className="flex-1 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700">Send Email</button>
        </div>
      </div>
    </div>
  );
}