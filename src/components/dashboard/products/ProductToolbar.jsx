// 'use client';
// import { Package, Search, Filter, ArrowUpDown } from 'lucide-react';

// export default function ProductToolbar({ searchQuery, onSearch, onFilterToggle, onSortToggle, sortValue }) {
//   return (
//     <div className="flex items-center justify-between gap-4 bg-white rounded-xl border border-gray-100 px-4 py-3 shadow-sm">
//       <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 rounded-lg text-blue-600">
//         <Package size={18} />
//         <span className="font-bold text-sm">All</span>
//       </div>

//       <div className="relative flex-1 max-w-md group">
//         <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={18} />
//         <input 
//           type="text" 
//           value={searchQuery}
//           onChange={(e) => onSearch(e.target.value)}
//           placeholder="Search Product" 
//           className="w-full bg-gray-50 rounded-full border border-transparent pl-10 pr-4 py-2 text-sm outline-none focus:bg-white focus:border-blue-400 focus:ring-4 focus:ring-blue-50 transition-all"
//         />
//       </div>

//       <div className="flex gap-2">
//         <button 
//           onClick={onFilterToggle}
//           className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-2 text-sm font-bold text-gray-700 hover:bg-gray-50 transition-all active:scale-95"
//         >
//           <Filter size={16} /> Filter
//         </button>
//         <button 
//           onClick={onSortToggle}
//           className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-2 text-sm font-bold text-gray-700 hover:bg-gray-50 transition-all active:scale-95"
//         >
//           <ArrowUpDown size={16} /> Sort By
//         </button>
//       </div>
//     </div>
//   );
// }
'use client';
import { Package, Search, Filter, ArrowUpDown } from 'lucide-react';

export default function ProductToolbar({ searchQuery, onSearch, onFilterToggle, onSortToggle }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-3 bg-white rounded-xl border border-gray-100 px-4 py-3 shadow-sm">

      {/* Top row on mobile: "All" badge + Filter + Sort buttons */}
      <div className="flex items-center gap-2 sm:gap-3 justify-between sm:justify-start">
        {/* All badge */}
        <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 rounded-lg text-blue-600 flex-shrink-0">
          <Package size={16} />
          <span className="font-bold text-sm">All</span>
        </div>

        {/* Filter + Sort — always visible, icon-only on small mobile */}
        <div className="flex gap-2 sm:hidden">
          <button
            onClick={onFilterToggle}
            className="flex items-center gap-1.5 bg-white border border-gray-200 rounded-xl px-3 py-2 text-sm font-bold text-gray-700 hover:bg-gray-50 transition-all active:scale-95"
          >
            <Filter size={15} />
            <span>Filter</span>
          </button>
          <button
            onClick={onSortToggle}
            className="flex items-center gap-1.5 bg-white border border-gray-200 rounded-xl px-3 py-2 text-sm font-bold text-gray-700 hover:bg-gray-50 transition-all active:scale-95"
          >
            <ArrowUpDown size={15} />
            <span>Sort</span>
          </button>
        </div>
      </div>

      {/* Search — full width on mobile */}
      <div className="relative flex-1 group w-full sm:max-w-md">
        <Search
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors"
          size={16}
        />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search Product"
          className="w-full bg-gray-50 rounded-full border border-transparent pl-9 pr-4 py-2 text-sm outline-none focus:bg-white focus:border-blue-400 focus:ring-4 focus:ring-blue-50 transition-all"
        />
      </div>

      {/* Filter + Sort on sm+ screens */}
      <div className="hidden sm:flex gap-2 flex-shrink-0">
        <button
          onClick={onFilterToggle}
          className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-2 text-sm font-bold text-gray-700 hover:bg-gray-50 transition-all active:scale-95"
        >
          <Filter size={16} /> Filter
        </button>
        <button
          onClick={onSortToggle}
          className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-2 text-sm font-bold text-gray-700 hover:bg-gray-50 transition-all active:scale-95"
        >
          <ArrowUpDown size={16} /> Sort By
        </button>
      </div>
    </div>
  );
}