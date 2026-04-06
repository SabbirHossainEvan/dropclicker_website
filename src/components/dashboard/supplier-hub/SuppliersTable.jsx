import { useState, useRef, useEffect } from 'react';
import { RefreshCw, Search, SlidersHorizontal, Plus, Check } from 'lucide-react';

const SupplierStatusBadge = ({ status }) => {
  const isActive = status === 'Active';
  return (
    <div className="flex items-center gap-1.5 px-3 py-1">
      <div className={`w-2 h-2 rounded-full ${isActive ? 'bg-blue-500' : 'bg-gray-400'}`} />
      <span className={`text-sm font-semibold ${isActive ? 'text-blue-500' : 'text-gray-500'}`}>{status}</span>
    </div>
  );
};

export default function SuppliersTable({ data, onAddSupplier, onSearch, activeFilter, onFilter }) {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const filterRef = useRef(null);
  const filterOptions = ['All', 'Active', 'Inactive'];

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (filterRef.current && !filterRef.current.contains(e.target)) setIsFilterOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col overflow-visible">
      {/* Table Toolbar */}
      <div className="relative px-4 py-5 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Search Bar */}
        <div className="relative w-full sm:w-80 group">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
          <input
            type="text"
            placeholder="Search suppliers..."
            onChange={(e) => onSearch(e.target.value)}
            className="w-full bg-gray-50/50 rounded-xl border border-gray-100 pl-11 pr-4 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:bg-white transition-all placeholder:text-gray-400"
          />
        </div>

        {/* Action Buttons Group */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          {/* Filter Dropdown */}
          <div className="static sm:relative" ref={filterRef}>
            <button
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className={`h-10 w-10 shrink-0 flex items-center justify-center rounded-xl border border-gray-100 transition-all hover:bg-gray-50 ${isFilterOpen ? 'border-blue-500 text-blue-500' : 'bg-transparent text-gray-900'}`}
            >
              <SlidersHorizontal size={18} />
            </button>

            {isFilterOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 sm:left-auto sm:right-0 sm:translate-x-0 mt-2 w-48 bg-white border border-gray-100 rounded-xl shadow-xl z-50 py-2 animate-in slide-in-from-top-2 duration-200">
                <p className="px-4 py-2 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Filter Status</p>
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

          <button
            onClick={onAddSupplier}
            className="flex-1 sm:flex-none bg-blue-600 text-white rounded-xl px-5 py-2.5 text-sm font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition-all shadow-md shadow-blue-100 active:scale-95"
          >
            <Plus size={16} /> Add Supplier
          </button>
        </div>
      </div>

      <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-gray-200 scrollbar-track-transparent px-4 pb-4">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#EBF5FF]">
              <th className="px-6 py-4 text-sm font-bold text-gray-900 first:rounded-l-xl">Suppliers</th>
              <th className="px-6 py-4 text-sm font-bold text-gray-900 text-center">Products</th>
              <th className="px-6 py-4 text-sm font-bold text-gray-900 text-center">Status</th>
              <th className="px-6 py-4 text-sm font-bold text-gray-900 text-center">In Stock</th>
              <th className="px-6 py-4 text-sm font-bold text-gray-900 text-center">Low Stock</th>
              <th className="px-6 py-4 text-sm font-bold text-gray-900 text-center">Value</th>
              <th className="px-6 py-4 text-sm font-bold text-gray-900 text-right pr-6 last:rounded-r-xl">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {data.map((supplier) => (
              <tr key={supplier.id} className="hover:bg-gray-50/20 transition-colors">
                <td className="px-6 py-3.5">
                  <div className="flex items-center gap-3">
                    <img src={supplier.avatar} alt="" className="w-9 h-9 rounded-full border border-gray-100 bg-gray-50" />
                    <p className="text-sm font-semibold text-gray-900">{supplier.name}</p>
                  </div>
                </td>
                <td className="px-6 py-3.5 text-center text-sm text-gray-700">{supplier.products}</td>
                <td className="px-6 py-3.5 flex justify-center"><SupplierStatusBadge status={supplier.status} /></td>
                <td className="px-6 py-3.5 text-center text-sm text-gray-700">{supplier.inStock}</td>
                <td className="px-6 py-3.5 text-center text-sm text-gray-700">{supplier.lowStock}</td>
                <td className="px-6 py-3.5 text-center text-sm text-gray-700">{supplier.value}</td>
                <td className="px-6 py-3.5 text-right pr-6">
                  <button className="flex items-center gap-1.5 ml-auto px-3.5 py-1.5 rounded-xl border border-gray-200 text-xs font-bold text-gray-700 hover:bg-gray-50 transition-all active:scale-95 shadow-sm">
                    <RefreshCw size={14} className="text-gray-500" /> Sync
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}