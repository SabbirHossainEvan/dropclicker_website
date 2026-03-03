// 'use client';
// import { 
//   supplierOptions, 
//   statusOptions, 
//   categoryOptions, 
//   stockStatusOptions, 
//   priceRangeOptions 
// } from '@/data/productsData';

// export default function FilterSidebar({ isOpen, filters, onFilterChange }) {
//   if (!isOpen) return null;

//   const sections = [
//     { label: 'Supplier', key: 'supplier', options: supplierOptions },
//     { label: 'Status', key: 'status', options: statusOptions },
//     { label: 'Category', key: 'category', options: categoryOptions },
//     { label: 'Stock Status', key: 'stockStatus', options: stockStatusOptions },
//     { label: 'Price Range', key: 'priceRange', options: priceRangeOptions },
//   ];

//   return (
//     <div className="absolute right-32 top-14 w-64 bg-white rounded-2xl shadow-2xl border border-gray-100 p-4 z-50 space-y-4 animate-in fade-in slide-in-from-top-2 duration-200">
//       <div className="flex items-center justify-between pb-2 border-b border-gray-50">
//         <h4 className="font-bold text-gray-900 text-sm">Filters</h4>
//         <button 
//           onClick={() => {/* Reset logic */}} 
//           className="text-xs font-bold text-blue-600 hover:text-blue-700"
//         >
//           Reset All
//         </button>
//       </div>
      
//       {sections.map((section) => (
//         <div key={section.key} className="space-y-1.5">
//           <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
//             {section.label}
//           </label>
//           <select 
//             value={filters[section.key]}
//             onChange={(e) => onFilterChange(section.key, e.target.value)}
//             className="w-full bg-gray-50 border border-gray-100 rounded-xl px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all cursor-pointer"
//           >
//             {section.options.map(opt => (
//               <option key={opt} value={opt}>{opt}</option>
//             ))}
//           </select>
//         </div>
//       ))}
//     </div>
//   );
// }


'use client';
import { Check } from 'lucide-react';
import { sortOptions } from '@/data/productsData';

export default function SortDropdown({ isOpen, currentSort, onSortChange }) {
  if (!isOpen) return null;

  return (
    <>
      {/* Mobile: bottom sheet */}
      <div className="sm:hidden fixed inset-x-0 bottom-0 z-50 bg-white rounded-t-2xl shadow-2xl border-t border-gray-100 py-2 animate-in slide-in-from-bottom duration-200">
        <div className="px-4 py-2 border-b border-gray-100 mb-1">
          <h4 className="font-bold text-gray-900 text-sm">Sort By</h4>
        </div>
        {sortOptions.map((option) => (
          <button
            key={option.value}
            onClick={() => onSortChange(option.value)}
            className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium hover:bg-gray-50 transition-colors"
          >
            <span className={currentSort === option.value ? 'text-blue-600 font-bold' : 'text-gray-600'}>
              {option.label}
            </span>
            {currentSort === option.value && <Check size={16} className="text-blue-600" strokeWidth={3} />}
          </button>
        ))}
      </div>

      {/* sm+: absolute dropdown */}
      <div className="hidden sm:block absolute right-4 top-14 w-56 bg-white rounded-2xl shadow-2xl border border-gray-100 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
        <div className="px-4 py-2 border-b border-gray-50 mb-1">
          <h4 className="font-bold text-gray-900 text-sm">Sort By</h4>
        </div>
        {sortOptions.map((option) => (
          <button
            key={option.value}
            onClick={() => onSortChange(option.value)}
            className="w-full flex items-center justify-between px-4 py-2.5 text-sm font-medium hover:bg-gray-50 transition-colors"
          >
            <span className={currentSort === option.value ? 'text-blue-600 font-bold' : 'text-gray-600'}>
              {option.label}
            </span>
            {currentSort === option.value && <Check size={16} className="text-blue-600" strokeWidth={3} />}
          </button>
        ))}
      </div>
    </>
  );
}