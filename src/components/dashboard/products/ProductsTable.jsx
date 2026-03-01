'use client';
import { MoreVertical } from 'lucide-react';
import ProductStockBadge from './ProductStockBadge';
import ProductActionMenu from './ProductActionMenu';
import { useState } from 'react';

const ProductStatsBadge = ({ status }) => (
  <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-gray-100 bg-white shadow-xs w-max">
    <div className={`w-2 h-2 rounded-full ${status.toLowerCase() === 'active' ? 'bg-green-500' : 'bg-gray-400'}`} />
    <span className={`text-sm font-semibold ${status.toLowerCase() === 'active' ? 'text-green-600' : 'text-gray-500'}`}>{status}</span>
  </div>
);

export default function ProductsTable({ data }) {
  const [activeMenu, setActiveMenu] = useState(null);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-visible">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-slate-50/80 border-b border-gray-100">
            <th className="px-6 py-4 text-xs font-bold text-gray-600 uppercase tracking-wider">Product</th>
            <th className="px-6 py-4 text-xs font-bold text-gray-600 uppercase tracking-wider">Stats</th>
            <th className="px-6 py-4 text-xs font-bold text-gray-600 uppercase tracking-wider">Stock</th>
            <th className="px-6 py-4 text-xs font-bold text-gray-600 uppercase tracking-wider">Cost</th>
            <th className="px-6 py-4 text-xs font-bold text-gray-600 uppercase tracking-wider">Price</th>
            <th className="px-6 py-4 text-xs font-bold text-gray-600 uppercase tracking-wider">Margin</th>
            <th className="px-6 py-4 text-xs font-bold text-gray-600 uppercase tracking-wider">Category</th>
            <th className="px-6 py-4 text-xs font-bold text-gray-600 uppercase tracking-wider text-right pr-10">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {data.map((product) => (
            <tr key={product.id} className="hover:bg-gray-50/50 transition-colors">
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <img src={product.image} alt="" className="w-10 h-10 rounded-lg border border-gray-100 object-cover" />
                  <div>
                    <p className="text-sm font-bold text-gray-900 leading-tight">{product.name}</p>
                    <p className="text-xs font-medium text-gray-400 mt-1">{product.sku}</p>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4"><ProductStatsBadge status={product.status} /></td>
              <td className="px-6 py-4"><ProductStockBadge stock={product.stock} /></td>
              <td className="px-6 py-4 text-sm font-bold text-gray-700">£{product.cost.toFixed(2)}</td>
              <td className="px-6 py-4 text-sm font-bold text-gray-700">£{product.price.toFixed(2)}</td>
              <td className="px-6 py-4">
                <span className="bg-green-50 text-green-600 px-2.5 py-1 rounded-lg text-xs font-bold">{product.margin}%</span>
              </td>
              <td className="px-6 py-4 text-sm font-medium text-gray-500">{product.category}</td>
              <td className="px-6 py-4 text-right relative pr-6">
                 <ProductActionMenu />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}