'use client';
import { useState, useRef, useEffect } from 'react';
import { Search, SlidersHorizontal, Check } from 'lucide-react';

export default function UserSearchBar({ onSearch, activeFilter, onFilter }) {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const filterRef = useRef(null);
  const filterOptions = ['All', 'Admin', 'User', 'Growth', 'Starter', 'Free'];

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (filterRef.current && !filterRef.current.contains(e.target)) setIsFilterOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 px-6 py-5">
      {/* Search Input */}
      <div className="relative w-full max-w-[320px] group">
        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
        <input
          type="text"
          placeholder="Search users..."
          onChange={(e) => onSearch(e.target.value)}
          className="w-full bg-gray-50/50 rounded-xl border border-gray-100 pl-11 pr-4 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:bg-white transition-all placeholder:text-gray-400"
        />
      </div>

      {/* Filter Button */}
      <div className="static sm:relative self-end sm:self-auto" ref={filterRef}>
        <button 
          onClick={() => setIsFilterOpen(!isFilterOpen)}
          className={`h-10 w-10 flex items-center justify-center rounded-xl border border-gray-100 transition-all hover:bg-gray-50 ${isFilterOpen ? 'border-blue-500 text-blue-500' : 'bg-transparent text-gray-900'}`}
        >
          <SlidersHorizontal size={18} />
        </button>

        {isFilterOpen && (
          <div className="absolute left-1/2 -translate-x-1/2 sm:left-auto sm:right-0 sm:translate-x-0 mt-2 w-48 bg-white border border-gray-100 rounded-xl shadow-xl z-50 py-2 animate-in slide-in-from-top-2 duration-200">
            <p className="px-4 py-2 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Filter By Role/Plan</p>
            {filterOptions.map((option) => (
              <button
                key={option}
                onClick={() => { onFilter(option); setIsFilterOpen(false); }}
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