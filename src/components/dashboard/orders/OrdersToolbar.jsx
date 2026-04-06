'use client'
import { useState, useRef, useEffect } from 'react';
import { Package, Search, Filter, Check } from 'lucide-react';
import { orderStatusOptions } from '@/data/ordersData';

export default function OrdersToolbar({ searchQuery, onSearch, activeFilter, onFilterChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const filterOptions = ['All Status', ...orderStatusOptions];

  useEffect(() => {
    const close = (e) => { if (menuRef.current && !menuRef.current.contains(e.target)) setIsOpen(false); };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  return (
    <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 px-6 py-5">
      {/* Left side: Package status badge */}
      <div className="flex items-center justify-between sm:justify-start gap-4">
        <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 rounded-lg text-blue-600 flex-shrink-0">
          <Package size={16} />
          <span className="font-bold text-sm">All</span>
        </div>
        
        {/* Mobile Filter Wrapper (Static for Centering) */}
        <div className="sm:hidden static" ref={menuRef}>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`flex items-center justify-center gap-2 bg-transparent border rounded-xl h-10 px-4 text-sm font-bold transition-all ${isOpen ? 'border-blue-500 text-blue-500' : 'border-gray-100 text-gray-700'}`}
          >
            <Filter size={15} /> Filter
          </button>
        </div>
      </div>

      {/* Right side group: Search + Filter (on sm+ screens) */}
      <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
        {/* Search Input */}
        <div className="relative w-full sm:w-64 lg:w-80 group">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Search Orders..."
            className="w-full bg-gray-50/50 rounded-xl border border-gray-100 pl-11 pr-4 py-2.5 text-sm outline-none focus:bg-white focus:border-blue-400 focus:ring-4 focus:ring-blue-50 transition-all placeholder:text-gray-400 font-medium"
          />
        </div>

        {/* Desktop Filter Dropdown */}
        <div className="hidden sm:block relative" ref={menuRef}>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`flex items-center justify-center gap-2 bg-transparent border rounded-xl h-10 px-4 text-sm font-bold transition-all flex-shrink-0 ${isOpen ? 'border-blue-500 text-blue-500' : 'border-gray-100 text-gray-700 hover:bg-gray-50'}`}
          >
            <Filter size={16} /> Filter
          </button>
        </div>

        {/* Unified Mobile/Desktop Dropdown Menu */}
        {isOpen && (
          <div className="absolute left-1/2 -translate-x-1/2 sm:left-auto sm:right-0 sm:translate-x-0 mt-2 w-48 bg-white border border-gray-100 rounded-xl shadow-xl z-50 py-2 animate-in slide-in-from-top-2 duration-200 bottom-auto top-full">
            <p className="px-4 py-2 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Filter By Status</p>
            {filterOptions.map((option) => (
              <button
                key={option}
                onClick={() => { onFilterChange(option); setIsOpen(false); }}
                className={`w-full flex items-center justify-between px-4 py-2.5 text-sm transition-colors hover:bg-blue-50 ${activeFilter === option ? 'text-blue-600 font-bold bg-blue-50/50' : 'text-gray-600'}`}
              >
                {option}
                {activeFilter === option && <Check size={14} />}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}