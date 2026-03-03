// 'use client';
// import { MoreVertical } from 'lucide-react';
// import ProductStockBadge from './ProductStockBadge';
// import ProductActionMenu from './ProductActionMenu';
// import { useState } from 'react';

// const ProductStatsBadge = ({ status }) => (
//   <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-gray-100 bg-white shadow-xs w-max">
//     <div className={`w-2 h-2 rounded-full ${status.toLowerCase() === 'active' ? 'bg-green-500' : 'bg-gray-400'}`} />
//     <span className={`text-sm font-semibold ${status.toLowerCase() === 'active' ? 'text-green-600' : 'text-gray-500'}`}>{status}</span>
//   </div>
// );

// export default function ProductsTable({ data }) {
//   const [activeMenu, setActiveMenu] = useState(null);

//   return (
//     <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-visible">
//       <table className="w-full text-left border-collapse">
//         <thead>
//           <tr className="bg-slate-50/80 border-b border-gray-100">
//             <th className="px-6 py-4 text-xs font-bold text-gray-600 uppercase tracking-wider">Product</th>
//             <th className="px-6 py-4 text-xs font-bold text-gray-600 uppercase tracking-wider">Stats</th>
//             <th className="px-6 py-4 text-xs font-bold text-gray-600 uppercase tracking-wider">Stock</th>
//             <th className="px-6 py-4 text-xs font-bold text-gray-600 uppercase tracking-wider">Cost</th>
//             <th className="px-6 py-4 text-xs font-bold text-gray-600 uppercase tracking-wider">Price</th>
//             <th className="px-6 py-4 text-xs font-bold text-gray-600 uppercase tracking-wider">Margin</th>
//             <th className="px-6 py-4 text-xs font-bold text-gray-600 uppercase tracking-wider">Category</th>
//             <th className="px-6 py-4 text-xs font-bold text-gray-600 uppercase tracking-wider text-right pr-10">Action</th>
//           </tr>
//         </thead>
//         <tbody className="divide-y divide-gray-50">
//           {data.map((product) => (
//             <tr key={product.id} className="hover:bg-gray-50/50 transition-colors">
//               <td className="px-6 py-4">
//                 <div className="flex items-center gap-3">
//                   <img src={product.image} alt="" className="w-10 h-10 rounded-lg border border-gray-100 object-cover" />
//                   <div>
//                     <p className="text-sm font-bold text-gray-900 leading-tight">{product.name}</p>
//                     <p className="text-xs font-medium text-gray-400 mt-1">{product.sku}</p>
//                   </div>
//                 </div>
//               </td>
//               <td className="px-6 py-4"><ProductStatsBadge status={product.status} /></td>
//               <td className="px-6 py-4"><ProductStockBadge stock={product.stock} /></td>
//               <td className="px-6 py-4 text-sm font-bold text-gray-700">£{product.cost.toFixed(2)}</td>
//               <td className="px-6 py-4 text-sm font-bold text-gray-700">£{product.price.toFixed(2)}</td>
//               <td className="px-6 py-4">
//                 <span className="bg-green-50 text-green-600 px-2.5 py-1 rounded-lg text-xs font-bold">{product.margin}%</span>
//               </td>
//               <td className="px-6 py-4 text-sm font-medium text-gray-500">{product.category}</td>
//               <td className="px-6 py-4 text-right relative pr-6">
//                  <ProductActionMenu />
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }
'use client';
import { useState } from 'react';
import ProductStockBadge from './ProductStockBadge';
import ProductActionMenu from './ProductActionMenu';

const StatusBadge = ({ status }) => (
  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-gray-100 bg-white shadow-xs w-max">
    <div className={`w-2 h-2 rounded-full flex-shrink-0 ${status.toLowerCase() === 'active' ? 'bg-green-500' : 'bg-gray-400'}`} />
    <span className={`text-xs sm:text-sm font-semibold ${status.toLowerCase() === 'active' ? 'text-green-600' : 'text-gray-500'}`}>
      {status}
    </span>
  </div>
);

export default function ProductsTable({ data }) {
  const [activeMenu, setActiveMenu] = useState(null);

  return (
    <>
      {/* ── Desktop / Tablet table (md+) ── */}
      <div className="hidden md:block bg-white rounded-2xl border border-gray-100 shadow-sm overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[700px]">
          <thead>
            <tr className="bg-slate-50/80 border-b border-gray-100">
              {['Product', 'Stats', 'Stock', 'Cost', 'Price', 'Margin', 'Category', ''].map((h, i) => (
                <th
                  key={i}
                  className={`px-5 py-4 text-xs font-bold text-gray-600 uppercase tracking-wider ${i === 7 ? 'text-right pr-6' : ''}`}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {data.map((product) => (
              <tr key={product.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <img src={product.image} alt="" className="w-10 h-10 rounded-lg border border-gray-100 object-cover flex-shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-gray-900 leading-tight truncate max-w-[140px]">{product.name}</p>
                      <p className="text-xs font-medium text-gray-400 mt-0.5">{product.sku}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-4"><StatusBadge status={product.status} /></td>
                <td className="px-5 py-4"><ProductStockBadge stock={product.stock} /></td>
                <td className="px-5 py-4 text-sm font-bold text-gray-700">£{product.cost.toFixed(2)}</td>
                <td className="px-5 py-4 text-sm font-bold text-gray-700">£{product.price.toFixed(2)}</td>
                <td className="px-5 py-4">
                  <span className="bg-green-50 text-green-600 px-2.5 py-1 rounded-lg text-xs font-bold">{product.margin}%</span>
                </td>
                <td className="px-5 py-4 text-sm font-medium text-gray-500">{product.category}</td>
                <td className="px-5 py-4 text-right pr-6 relative">
                  <ProductActionMenu />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ── Mobile card list (< md) ── */}
      <div className="md:hidden space-y-3">
        {data.map((product) => (
          <div key={product.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
            {/* Row 1: image + name + action */}
            <div className="flex items-start gap-3">
              <img
                src={product.image}
                alt=""
                className="w-12 h-12 rounded-xl border border-gray-100 object-cover flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-gray-900 leading-tight">{product.name}</p>
                <p className="text-xs font-medium text-gray-400 mt-0.5">{product.sku}</p>
                <div className="flex items-center gap-2 mt-2 flex-wrap">
                  <StatusBadge status={product.status} />
                  <ProductStockBadge stock={product.stock} />
                </div>
              </div>
              <div className="flex-shrink-0">
                <ProductActionMenu />
              </div>
            </div>

            {/* Row 2: stats grid */}
            <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-gray-50">
              <div className="text-center">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Cost</p>
                <p className="text-sm font-bold text-gray-700 mt-0.5">£{product.cost.toFixed(2)}</p>
              </div>
              <div className="text-center">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Price</p>
                <p className="text-sm font-bold text-gray-700 mt-0.5">£{product.price.toFixed(2)}</p>
              </div>
              <div className="text-center">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Margin</p>
                <span className="inline-block bg-green-50 text-green-600 px-2 py-0.5 rounded-lg text-xs font-bold mt-0.5">
                  {product.margin}%
                </span>
              </div>
            </div>

            {/* Row 3: category */}
            <div className="mt-2 pt-2 border-t border-gray-50">
              <span className="text-xs font-medium text-gray-400">Category: </span>
              <span className="text-xs font-semibold text-gray-600">{product.category}</span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
