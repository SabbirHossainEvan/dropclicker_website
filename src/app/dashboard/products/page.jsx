// 'use client';
// import { useState, useMemo, useEffect, useRef } from 'react';
// import { Upload, Download, RefreshCw, Plus, Package } from 'lucide-react';

// import { productStatsData, productsTableData } from '@/data/productsData';
// import Pagination from '@/components/dashboard/products/Pagination';
// import ProductStatCard from '@/components/dashboard/products/ProductStatCard';
// import ProductToolbar from '@/components/dashboard/products/ProductToolbar';
// import FilterSidebar from '@/components/dashboard/products/FilterSidebar';
// import SortDropdown from '@/components/dashboard/products/SortDropdown';
// import ProductsTable from '@/components/dashboard/products/ProductsTable';

// export default function ProductsPage() {
//   const [searchQuery, setSearchQuery] = useState('');
//   const [showFilter, setShowFilter] = useState(false);
//   const [showSort, setShowSort] = useState(false);
//   const [sortValue, setSortValue] = useState('newest');
//   const [currentPage, setCurrentPage] = useState(1);
//   const [pageSize, setPageSize] = useState(5);
//   const [filters, setFilters] = useState({
//     supplier: 'All Suppliers',
//     status: 'All Status',
//     category: 'All Categories',
//     stockStatus: 'All Stock',
//     priceRange: 'All Prices',
//   });

//   const filterRef = useRef(null);
//   const sortRef = useRef(null);

//   // Close dropdowns on outside click
//   useEffect(() => {
//     function handleClickOutside(event) {
//       if (filterRef.current && !filterRef.current.contains(event.target)) setShowFilter(false);
//       if (sortRef.current && !sortRef.current.contains(event.target)) setShowSort(false);
//     }
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   // Reset page when filtering/searching/sorting
//   useEffect(() => {
//     setCurrentPage(1);
//   }, [searchQuery, filters, sortValue, pageSize]);

//   const filteredData = useMemo(() => {
//     let data = [...productsTableData];

//     if (searchQuery) {
//       data = data.filter(p => 
//         p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
//         p.sku.toLowerCase().includes(searchQuery.toLowerCase())
//       );
//     }

//     if (filters.supplier !== 'All Suppliers') data = data.filter(p => p.supplier === filters.supplier);
//     if (filters.status !== 'All Status') data = data.filter(p => p.status.toLowerCase() === filters.status.toLowerCase());
//     if (filters.category !== 'All Categories') data = data.filter(p => p.category === filters.category);
    
//     if (filters.stockStatus === 'In Stock') data = data.filter(p => p.stock > 10);
//     if (filters.stockStatus === 'Low Stock') data = data.filter(p => p.stock > 0 && p.stock <= 10);
//     if (filters.stockStatus === 'Out of Stock') data = data.filter(p => p.stock === 0);

//     if (filters.priceRange === 'Under £50') data = data.filter(p => p.price < 50);
//     if (filters.priceRange === '£50 - £100') data = data.filter(p => p.price >= 50 && p.price <= 100);
//     if (filters.priceRange === '£100 - £300') data = data.filter(p => p.price >= 100 && p.price <= 300);
//     if (filters.priceRange === 'Over £300') data = data.filter(p => p.price > 300);

//     const sorters = {
//       price_desc: (a, b) => b.price - a.price,
//       price_asc: (a, b) => a.price - b.price,
//       name_asc: (a, b) => a.name.localeCompare(b.name),
//       name_desc: (a, b) => b.name.localeCompare(a.name),
//       stock_desc: (a, b) => b.stock - a.stock,
//       stock_asc: (a, b) => a.stock - b.stock,
//       newest: (a, b) => b.id - a.id,
//       oldest: (a, b) => a.id - b.id,
//     };
//     data.sort(sorters[sortValue]);

//     return data;
//   }, [searchQuery, filters, sortValue]);

//   const paginatedData = filteredData.slice((currentPage - 1) * pageSize, currentPage * pageSize);
//   const totalPages = Math.max(1, Math.ceil(filteredData.length / pageSize));

//   return (
//     <div className="p-6 bg-gray-50/50 min-h-screen space-y-6">
//       {/* Top Action Buttons */}
//       <div className="flex justify-between items-center">
//         <div className="flex gap-3">
//           <button className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-2 text-sm font-bold text-gray-700 hover:bg-gray-50 transition-all active:scale-95 shadow-xs">
//             <Upload size={16} /> Import CSV
//           </button>
//           <button className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-2 text-sm font-bold text-gray-700 hover:bg-gray-50 transition-all active:scale-95 shadow-xs">
//             <Download size={16} /> Export CSV
//           </button>
//         </div>
//         <div className="flex gap-3">
//           <button className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-2 text-sm font-bold text-gray-700 hover:bg-gray-50 transition-all active:scale-95 shadow-xs">
//             <RefreshCw size={16} /> Feed Sync
//           </button>
//           <button className="flex items-center gap-2 bg-blue-600 rounded-xl px-4 py-2 text-sm font-bold text-white hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 active:scale-95">
//             <Plus size={16} /> Add Product
//           </button>
//         </div>
//       </div>

//       {/* Stat Cards */}
//       <div className="grid grid-cols-4 gap-4">
//         {productStatsData.map(stat => <ProductStatCard key={stat.id} {...stat} />)}
//       </div>

//       {/* Toolbar */}
//       <div className="relative">
//         <ProductToolbar 
//           searchQuery={searchQuery}
//           onSearch={setSearchQuery}
//           onFilterToggle={() => setShowFilter(!showFilter)}
//           onSortToggle={() => setShowSort(!showSort)}
//           sortValue={sortValue}
//         />
        
//         <div ref={filterRef}>
//           <FilterSidebar
//             isOpen={showFilter} 
//             filters={filters} 
//             onFilterChange={(key, val) => setFilters(prev => ({ ...prev, [key]: val }))} 
//           />
//         </div>

//         <div ref={sortRef}>
//           <SortDropdown 
//             isOpen={showSort} 
//             currentSort={sortValue} 
//             onSortChange={(val) => { setSortValue(val); setShowSort(false); }} 
//           />
//         </div>
//       </div>

//       {/* Table */}
//       <ProductsTable data={paginatedData} />

//       {/* Pagination */}
//       <Pagination
//         currentPage={currentPage}
//         totalPages={totalPages}
//         pageSize={pageSize}
//         onPageChange={setCurrentPage}
//         onPageSizeChange={setPageSize}
//       />
//     </div>
//   );
// }


'use client';
import { useState, useMemo, useEffect, useRef } from 'react';
import { Upload, Download, RefreshCw, Plus } from 'lucide-react';

import { productStatsData, productsTableData } from '@/data/productsData';
import Pagination from '@/components/dashboard/products/Pagination';
import ProductStatCard from '@/components/dashboard/products/ProductStatCard';
import ProductToolbar from '@/components/dashboard/products/ProductToolbar';
import FilterSidebar from '@/components/dashboard/products/FilterSidebar';
import SortDropdown from '@/components/dashboard/products/SortDropdown';
import ProductsTable from '@/components/dashboard/products/ProductsTable';

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilter, setShowFilter] = useState(false);
  const [showSort, setShowSort] = useState(false);
  const [sortValue, setSortValue] = useState('newest');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [filters, setFilters] = useState({
    supplier: 'All Suppliers',
    status: 'All Status',
    category: 'All Categories',
    stockStatus: 'All Stock',
    priceRange: 'All Prices',
  });

  const filterRef = useRef(null);
  const sortRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (filterRef.current && !filterRef.current.contains(e.target)) setShowFilter(false);
      if (sortRef.current && !sortRef.current.contains(e.target)) setShowSort(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => { setCurrentPage(1); }, [searchQuery, filters, sortValue, pageSize]);

  const filteredData = useMemo(() => {
    let data = [...productsTableData];
    if (searchQuery) data = data.filter(p =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchQuery.toLowerCase())
    );
    if (filters.supplier !== 'All Suppliers') data = data.filter(p => p.supplier === filters.supplier);
    if (filters.status !== 'All Status') data = data.filter(p => p.status.toLowerCase() === filters.status.toLowerCase());
    if (filters.category !== 'All Categories') data = data.filter(p => p.category === filters.category);
    if (filters.stockStatus === 'In Stock') data = data.filter(p => p.stock > 10);
    if (filters.stockStatus === 'Low Stock') data = data.filter(p => p.stock > 0 && p.stock <= 10);
    if (filters.stockStatus === 'Out of Stock') data = data.filter(p => p.stock === 0);
    if (filters.priceRange === 'Under £50') data = data.filter(p => p.price < 50);
    if (filters.priceRange === '£50 - £100') data = data.filter(p => p.price >= 50 && p.price <= 100);
    if (filters.priceRange === '£100 - £300') data = data.filter(p => p.price >= 100 && p.price <= 300);
    if (filters.priceRange === 'Over £300') data = data.filter(p => p.price > 300);
    const sorters = {
      price_desc: (a, b) => b.price - a.price,
      price_asc: (a, b) => a.price - b.price,
      name_asc: (a, b) => a.name.localeCompare(b.name),
      name_desc: (a, b) => b.name.localeCompare(a.name),
      stock_desc: (a, b) => b.stock - a.stock,
      stock_asc: (a, b) => a.stock - b.stock,
      newest: (a, b) => b.id - a.id,
      oldest: (a, b) => a.id - b.id,
    };
    data.sort(sorters[sortValue]);
    return data;
  }, [searchQuery, filters, sortValue]);

  const paginatedData = filteredData.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const totalPages = Math.max(1, Math.ceil(filteredData.length / pageSize));

  return (
    <div className="p-4 sm:p-6 bg-gray-50/50 min-h-screen space-y-4 sm:space-y-6">

      {/* ── Top Action Buttons ── */}
      <div className="flex flex-col sm:flex-row gap-3 sm:justify-between sm:items-center">
        {/* Left group */}
        <div className="flex gap-2 sm:gap-3">
          <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-white border border-gray-200 rounded-xl px-3 sm:px-4 py-2 text-sm font-bold text-gray-700 hover:bg-gray-50 transition-all active:scale-95 shadow-xs">
            <Upload size={15} />
            <span className="hidden xs:inline sm:inline">Import CSV</span>
            <span className="xs:hidden sm:hidden">Import</span>
          </button>
          <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-white border border-gray-200 rounded-xl px-3 sm:px-4 py-2 text-sm font-bold text-gray-700 hover:bg-gray-50 transition-all active:scale-95 shadow-xs">
            <Download size={15} />
            <span className="hidden xs:inline sm:inline">Export CSV</span>
            <span className="xs:hidden sm:hidden">Export</span>
          </button>
        </div>
        {/* Right group */}
        <div className="flex gap-2 sm:gap-3">
          <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-white border border-gray-200 rounded-xl px-3 sm:px-4 py-2 text-sm font-bold text-gray-700 hover:bg-gray-50 transition-all active:scale-95 shadow-xs">
            <RefreshCw size={15} />
            <span className="hidden xs:inline sm:inline">Feed Sync</span>
            <span className="xs:hidden sm:hidden">Sync</span>
          </button>
          <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-blue-600 rounded-xl px-3 sm:px-4 py-2 text-sm font-bold text-white hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 active:scale-95">
            <Plus size={15} />
            <span className="hidden xs:inline sm:inline">Add Product</span>
            <span className="xs:hidden sm:hidden">Add</span>
          </button>
        </div>
      </div>

      {/* ── Stat Cards: 2 cols on mobile, 4 on desktop ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {productStatsData.map(stat => <ProductStatCard key={stat.id} {...stat} />)}
      </div>

      {/* ── Toolbar + Dropdowns ── */}
      <div className="relative">
        <ProductToolbar
          searchQuery={searchQuery}
          onSearch={setSearchQuery}
          onFilterToggle={() => setShowFilter(!showFilter)}
          onSortToggle={() => setShowSort(!showSort)}
          sortValue={sortValue}
        />
        <div ref={filterRef}>
          <FilterSidebar
            isOpen={showFilter}
            filters={filters}
            onFilterChange={(key, val) => setFilters(prev => ({ ...prev, [key]: val }))}
          />
        </div>
        <div ref={sortRef}>
          <SortDropdown
            isOpen={showSort}
            currentSort={sortValue}
            onSortChange={(val) => { setSortValue(val); setShowSort(false); }}
          />
        </div>
      </div>

      {/* ── Table ── */}
      <ProductsTable data={paginatedData} />

      {/* ── Pagination ── */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        pageSize={pageSize}
        onPageChange={setCurrentPage}
        onPageSizeChange={setPageSize}
      />
    </div>
  );
}

