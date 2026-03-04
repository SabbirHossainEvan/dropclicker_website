'use client';
import { LayoutGrid, Search } from 'lucide-react';

export default function ImportToolbar({ searchQuery, onSearch, count }) {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl px-4 py-3 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
          <LayoutGrid size={20} />
        </div>
        <div className="flex items-center gap-2">
          <span className="font-bold text-gray-900">All</span>
          <span className="text-xs text-gray-400 font-medium">({count})</span>
        </div>
      </div>

      <div className="relative flex-1 max-w-[300px] ml-4">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input 
          type="text"
          value={searchQuery}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search Product" 
          className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-transparent focus:border-blue-200 focus:bg-white rounded-xl text-sm outline-none transition-all"
        />
      </div>
    </div>
  );
}