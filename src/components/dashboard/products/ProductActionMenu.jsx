'use client';
import { useState, useRef, useEffect } from 'react';
import { MoreVertical, Edit2, PowerOff, Trash2 } from 'lucide-react';

export default function ProductActionMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const close = (e) => { if (menuRef.current && !menuRef.current.contains(e.target)) setIsOpen(false); };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  return (
    <div className="relative" ref={menuRef}>
      <button onClick={() => setIsOpen(!isOpen)} className="p-1 text-gray-400 hover:text-gray-600 transition-colors">
        <MoreVertical size={20} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-40 bg-white rounded-xl border border-gray-100 shadow-xl z-50 overflow-hidden py-1">
          <button className="flex w-full items-center gap-2 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50">
            <Edit2 size={14} /> Edit
          </button>
          <button className="flex w-full items-center gap-2 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50">
            <PowerOff size={14} /> Deactivate
          </button>
          <button className="flex w-full items-center gap-2 px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50">
            <Trash2 size={14} /> Delete
          </button>
        </div>
      )}
    </div>
  );
}