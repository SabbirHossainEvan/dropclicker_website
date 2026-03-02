'use client';
import * as Icons from 'lucide-react';

export default function CategoryBar({ categories, activeCategory, onSelect }) {
  return (
    <div className="flex gap-8 overflow-x-auto pb-6 mb-2 scrollbar-hide border-b border-gray-50">
      {categories.map((cat) => {
        const Icon = Icons[cat.icon] || Icons.Package;
        const isActive = activeCategory === cat.id;
        return (
          <button key={cat.id} onClick={() => onSelect(cat.id)} className="flex flex-col items-center gap-3 min-w-fit group">
            <div className={`w-14 h-14 rounded-2xl border-2 flex items-center justify-center transition-all ${
              isActive ? 'border-blue-500 bg-blue-50 text-blue-600 shadow-sm' : 'border-gray-100 bg-white text-gray-400 group-hover:border-blue-200'
            }`}>
              <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
            </div>
            <span className={`text-[11px] font-bold text-center max-w-[80px] leading-tight transition-colors ${
              isActive ? 'text-gray-900' : 'text-gray-400'
            }`}>{cat.label}</span>
          </button>
        );
      })}
    </div>
  );
}