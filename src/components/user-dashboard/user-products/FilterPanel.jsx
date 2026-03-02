'use client';
import { useState } from 'react';
import { Search, ChevronUp, ChevronDown, X, Star } from 'lucide-react';

export default function FilterPanel({ filters, onApply, onReset, suppliers }) {
  const [localFilters, setLocalFilters] = useState(filters);
  const [openSection, setOpenSection] = useState({ price: true, rating: true, stock: true, supplier: false });

  const toggleSection = (sec) => setOpenSection(prev => ({ ...prev, [sec]: !prev[sec] }));

  return (
    <div className="w-64 shrink-0 bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sticky top-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-gray-900">Filters</h3>
        <X size={18} className="text-gray-400 cursor-pointer hover:text-gray-600" />
      </div>

      <div className="relative mb-4">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input type="text" placeholder="Search products" className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-full text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/10" />
      </div>

      <div className="flex mb-6">
        <span className="bg-gray-100 text-gray-600 text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-1 cursor-pointer">
          <X size={10} /> Men Cloths
        </span>
      </div>

      {/* Price Range */}
      <div className="border-t border-gray-50 py-3">
        <div onClick={() => toggleSection('price')} className="flex items-center justify-between cursor-pointer">
          <h4 className="text-sm font-bold text-gray-900">Price Range</h4>
          {openSection.price ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </div>
        {openSection.price && (
          <div className="mt-3 space-y-2">
            <p className="text-[10px] text-gray-400 mb-2">The average price is £250</p>
            {['All Price', 'Below £200', '£200-£500', '£500-£800', 'Custom Price'].map((opt) => (
              <label key={opt} className="flex items-center justify-between group cursor-pointer">
                <div className="flex items-center gap-2">
                  <input 
                    type="radio" 
                    checked={localFilters.priceType === opt}
                    onChange={() => setLocalFilters({...localFilters, priceType: opt})}
                    className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500" 
                  />
                  <span className="text-xs text-gray-600 group-hover:text-gray-900">{opt}</span>
                </div>
              </label>
            ))}
            
            {localFilters.priceType === 'Custom Price' && (
              <div className="mt-4 px-1">
                <div className="relative h-1 bg-blue-100 rounded-full">
                  <div className="absolute h-full bg-blue-500 rounded-full" style={{ left: '10%', right: '30%' }} />
                  <div className="absolute left-[10%] -top-1 w-3 h-3 bg-white border-2 border-blue-500 rounded-full shadow-sm" />
                  <div className="absolute right-[30%] -top-1 w-3 h-3 bg-white border-2 border-blue-500 rounded-full shadow-sm" />
                </div>
                <div className="flex justify-between mt-3">
                  <span className="bg-gray-900 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">£20</span>
                  <span className="bg-gray-900 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">£1120</span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <button onClick={() => onApply(localFilters)} className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-xl text-sm shadow-lg shadow-blue-100 transition-all">
        Apply Filters
      </button>
      <button onClick={onReset} className="w-full mt-3 text-xs font-bold text-gray-400 hover:text-gray-600">
        Reset All Filters
      </button>
    </div>
  );
}