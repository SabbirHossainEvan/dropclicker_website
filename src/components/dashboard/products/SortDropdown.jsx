'use client';
import { Check } from 'lucide-react';
import { sortOptions } from '@/data/productsData';

export default function SortDropdown({ isOpen, currentSort, onSortChange }) {
  if (!isOpen) return null;

  return (
    <div className="absolute right-4 top-14 w-56 bg-white rounded-2xl shadow-2xl border border-gray-100 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
      <div className="px-4 py-2 border-b border-gray-50 mb-1">
        <h4 className="font-bold text-gray-900 text-sm">Sort By</h4>
      </div>
      
      {sortOptions.map((option) => (
        <button
          key={option.value}
          onClick={() => onSortChange(option.value)}
          className="w-full flex items-center justify-between px-4 py-2.5 text-sm font-medium hover:bg-gray-50 transition-colors group"
        >
          <span className={currentSort === option.value ? 'text-blue-600 font-bold' : 'text-gray-600'}>
            {option.label}
          </span>
          {currentSort === option.value && (
            <Check size={16} className="text-blue-600" strokeWidth={3} />
          )}
        </button>
      ))}
    </div>
  );
}