'use client';

import { useState } from 'react';
import { Upload, Plus, RefreshCw, Search, SlidersHorizontal } from 'lucide-react';


// TODO: replace mock imports with API hooks
import { supplierStatsData, suppliersTableData } from '@/data/supplierHubData';
import SupplierStatCard from '@/components/dashboard/supplier-hub/SupplierStatCard';
import SuppliersTable from '@/components/dashboard/supplier-hub/SuppliersTable';
import BulkImportModal from '@/components/dashboard/supplier-hub/BulkImportModal';
import UploadProductModal from '@/components/dashboard/supplier-hub/UploadProductModal';

export default function SupplierHubPage() {
  const [showBulkImport, setShowBulkImport] = useState(false);
  const [showUploadProduct, setShowUploadProduct] = useState(false);

  return (
    <div className="p-6 bg-gray-50/50 min-h-screen space-y-6">
      
      {/* Top Action Buttons Row */}
      <div className="flex justify-end gap-3">
        <button 
          onClick={() => setShowBulkImport(true)}
          className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-bold text-gray-800 hover:bg-gray-50 transition-all shadow-xs active:scale-95"
        >
          <Upload size={18} /> Bulk Import
        </button>
        <button 
          onClick={() => setShowUploadProduct(true)}
          className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-bold text-gray-800 hover:bg-gray-50 transition-all shadow-xs active:scale-95"
        >
          <Plus size={18} /> Upload Product
        </button>
        <button className="flex items-center gap-2 bg-blue-600 rounded-xl px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 active:scale-95">
          <RefreshCw size={18} /> Feed Sync Dashboard
        </button>
      </div>

      {/* Stat Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {supplierStatsData.map(stat => (
          <SupplierStatCard key={stat.id} {...stat} />
        ))}
      </div>

      {/* Search & Filter Bar */}
      <div className="flex items-center justify-between mt-6">
        <div className="relative w-80 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Search by Order# or Customer" 
            className="w-full bg-white rounded-full border border-gray-200 pl-11 pr-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all shadow-sm"
          />
        </div>
        <button className="h-10 w-10 flex items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 hover:bg-gray-50 transition-colors shadow-sm">
          <SlidersHorizontal size={18} />
        </button>
      </div>

      {/* Main Table */}
      <SuppliersTable data={suppliersTableData} />

      {/* Modals */}
      <BulkImportModal 
        isOpen={showBulkImport} 
        onClose={() => setShowBulkImport(false)} 
      />
      <UploadProductModal 
        isOpen={showUploadProduct} 
        onClose={() => setShowUploadProduct(false)} 
      />
      
    </div>
  );
}