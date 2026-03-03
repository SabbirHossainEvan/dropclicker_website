// 'use client';

// export default function TopProducts({ products }) {
//   return (
//     <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 h-full">
//       <div className="mb-6">
//         <h3 className="font-bold text-gray-900">Top Products</h3>
//         <p className="text-xs text-gray-400">Best selling products this month</p>
//       </div>
      
//       <div className="space-y-5">
//         {products.map((product, idx) => (
//           <div key={idx} className="group">
//             <div className="flex justify-between items-center mb-1">
//               <div>
//                 <p className="text-sm font-bold text-gray-900">{product.name}</p>
//                 <p className="text-[10px] text-gray-400 font-medium">{product.sales} sales</p>
//               </div>
//               <span className="text-sm font-bold text-gray-900">{product.revenue}</span>
//             </div>
//             <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
//               <div 
//                 className="h-full bg-blue-500 rounded-full transition-all duration-1000"
//                 style={{ width: `${product.barWidth}%` }}
//               />
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
'use client';

export default function TopProducts({ products }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6 h-full">
      <div className="mb-4 sm:mb-6">
        <h3 className="font-bold text-gray-900">Top Products</h3>
        <p className="text-xs text-gray-400">Best selling products this month</p>
      </div>

      <div className="space-y-4 sm:space-y-5">
        {products.map((product, idx) => (
          <div key={idx} className="group">
            <div className="flex justify-between items-center mb-1 gap-2">
              <div className="min-w-0">
                <p className="text-sm font-bold text-gray-900 truncate">{product.name}</p>
                <p className="text-[10px] text-gray-400 font-medium">{product.sales} sales</p>
              </div>
              <span className="text-sm font-bold text-gray-900 flex-shrink-0">{product.revenue}</span>
            </div>
            <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-500 rounded-full transition-all duration-1000"
                style={{ width: `${product.barWidth}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}