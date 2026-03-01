'use client';
import { RefreshCw } from 'lucide-react';

const SupplierStatusBadge = ({ status }) => {
  const isActive = status === 'Active';
  return (
    <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-gray-100 bg-white shadow-xs w-max mx-auto">
      <div className={`w-2 h-2 rounded-full ${isActive ? 'bg-blue-500' : 'bg-gray-400'}`} />
      <span className={`text-sm font-semibold ${isActive ? 'text-blue-500' : 'text-gray-500'}`}>{status}</span>
    </div>
  );
};

export default function SuppliersTable({ data }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-slate-50/80 border-b border-gray-100">
            <th className="px-6 py-4 text-xs font-bold text-gray-600 uppercase tracking-wider">Suppliers</th>
            <th className="px-6 py-4 text-xs font-bold text-gray-600 uppercase tracking-wider text-center">Products</th>
            <th className="px-6 py-4 text-xs font-bold text-gray-600 uppercase tracking-wider text-center">Status</th>
            <th className="px-6 py-4 text-xs font-bold text-gray-600 uppercase tracking-wider text-center">In Stock</th>
            <th className="px-6 py-4 text-xs font-bold text-gray-600 uppercase tracking-wider text-center">Low Stock</th>
            <th className="px-6 py-4 text-xs font-bold text-gray-600 uppercase tracking-wider text-center">Value</th>
            <th className="px-6 py-4 text-xs font-bold text-gray-600 uppercase tracking-wider text-right pr-10">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {data.map((supplier) => (
            <tr key={supplier.id} className="hover:bg-gray-50/50 transition-colors">
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <img src={supplier.avatar} alt="" className="w-10 h-10 rounded-full border border-gray-100 bg-gray-50" />
                  <p className="text-sm font-bold text-gray-900">{supplier.name}</p>
                </div>
              </td>
              <td className="px-6 py-4 text-center text-sm font-bold text-gray-700">{supplier.products}</td>
              <td className="px-6 py-4"><SupplierStatusBadge status={supplier.status} /></td>
              <td className="px-6 py-4 text-center text-sm font-bold text-gray-700">{supplier.inStock}</td>
              <td className="px-6 py-4 text-center text-sm font-bold text-gray-700">{supplier.lowStock}</td>
              <td className="px-6 py-4 text-center text-sm font-bold text-gray-700">{supplier.value}</td>
              <td className="px-6 py-4 text-right pr-6">
                <button className="flex items-center gap-2 ml-auto px-4 py-2 rounded-xl border border-gray-200 text-sm font-bold text-gray-700 hover:bg-gray-50 transition-all active:scale-95">
                  <RefreshCw size={16} /> Sync
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}