// 'use client';
// import { ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';
// import { pageSizeOptions } from '@/data/productsData';
// import { useState, useRef, useEffect } from 'react';

// export default function Pagination({ currentPage, totalPages, pageSize, onPageChange, onPageSizeChange }) {
//   const [showSizeOptions, setShowSizeOptions] = useState(false);
//   const sizeRef = useRef(null);

//   useEffect(() => {
//     function clickOutside(e) { if (sizeRef.current && !sizeRef.current.contains(e.target)) setShowSizeOptions(false); }
//     document.addEventListener("mousedown", clickOutside);
//     return () => document.removeEventListener("mousedown", clickOutside);
//   }, []);

//   return (
//     <div className="flex items-center justify-end gap-6 mt-6">
//       <div className="flex items-center gap-2 relative" ref={sizeRef}>
//         <button 
//           onClick={() => setShowSizeOptions(!showSizeOptions)}
//           className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-3 py-1.5 text-sm font-bold text-gray-700 shadow-xs"
//         >
//           {pageSize.toString().padStart(2, '0')} <ChevronDown size={14} />
//         </button>
//         {showSizeOptions && (
//           <div className="absolute bottom-full mb-2 left-0 w-full bg-white border border-gray-100 rounded-xl shadow-xl overflow-hidden z-50">
//             {pageSizeOptions.map(size => (
//               <button 
//                 key={size}
//                 onClick={() => { onPageSizeChange(size); setShowSizeOptions(false); }}
//                 className="w-full text-left px-3 py-2 text-sm font-bold hover:bg-gray-50 border-b border-gray-50 last:border-0"
//               >
//                 {size}
//               </button>
//             ))}
//           </div>
//         )}
//       </div>

//       <p className="text-sm font-medium text-gray-400">
//         Page <span className="text-gray-900 font-bold">{currentPage.toString().padStart(2, '0')}</span> Of {totalPages}
//       </p>

//       <div className="flex gap-2">
//         <button 
//           disabled={currentPage === 1}
//           onClick={() => onPageChange(currentPage - 1)}
//           className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-200 bg-white text-gray-400 disabled:opacity-50 hover:bg-gray-50 transition-colors"
//         >
//           <ChevronLeft size={20} />
//         </button>
//         <button 
//           disabled={currentPage === totalPages}
//           onClick={() => onPageChange(currentPage + 1)}
//           className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-200 bg-white text-gray-400 disabled:opacity-50 hover:bg-gray-50 transition-colors"
//         >
//           <ChevronRight size={20} />
//         </button>
//       </div>
//     </div>
//   );
// }

'use client';
import { ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';
import { pageSizeOptions } from '@/data/productsData';
import { useState, useRef, useEffect } from 'react';

export default function Pagination({ currentPage, totalPages, pageSize, onPageChange, onPageSizeChange }) {
  const [showSizeOptions, setShowSizeOptions] = useState(false);
  const sizeRef = useRef(null);

  useEffect(() => {
    function clickOutside(e) {
      if (sizeRef.current && !sizeRef.current.contains(e.target)) setShowSizeOptions(false);
    }
    document.addEventListener('mousedown', clickOutside);
    return () => document.removeEventListener('mousedown', clickOutside);
  }, []);

  return (
    <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-3 sm:gap-6 mt-4 sm:mt-6">

      {/* Page-size picker */}
      <div className="flex items-center gap-2 relative" ref={sizeRef}>
        <span className="text-xs text-gray-400 font-medium hidden sm:inline">Rows per page</span>
        <button
          onClick={() => setShowSizeOptions(!showSizeOptions)}
          className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-3 py-1.5 text-sm font-bold text-gray-700 shadow-xs hover:bg-gray-50 transition-colors"
        >
          {pageSize.toString().padStart(2, '0')} <ChevronDown size={14} />
        </button>
        {showSizeOptions && (
          <div className="absolute bottom-full mb-2 left-0 w-20 bg-white border border-gray-100 rounded-xl shadow-xl overflow-hidden z-50">
            {pageSizeOptions.map(size => (
              <button
                key={size}
                onClick={() => { onPageSizeChange(size); setShowSizeOptions(false); }}
                className={`w-full text-left px-3 py-2 text-sm font-bold hover:bg-gray-50 border-b border-gray-50 last:border-0 transition-colors ${size === pageSize ? 'text-blue-600' : 'text-gray-700'}`}
              >
                {size}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Page info + nav */}
      <div className="flex items-center gap-3 sm:gap-4">
        <p className="text-sm font-medium text-gray-400">
          Page{' '}
          <span className="text-gray-900 font-bold">{currentPage.toString().padStart(2, '0')}</span>
          {' '}of{' '}
          <span className="text-gray-900 font-bold">{totalPages}</span>
        </p>

        <div className="flex gap-2">
          <button
            disabled={currentPage === 1}
            onClick={() => onPageChange(currentPage - 1)}
            className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full border border-gray-200 bg-white text-gray-400 disabled:opacity-40 hover:bg-gray-50 hover:text-gray-700 transition-colors"
            aria-label="Previous page"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            disabled={currentPage === totalPages}
            onClick={() => onPageChange(currentPage + 1)}
            className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full border border-gray-200 bg-white text-gray-400 disabled:opacity-40 hover:bg-gray-50 hover:text-gray-700 transition-colors"
            aria-label="Next page"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}