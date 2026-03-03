// 'use client';
// import { useState, useEffect, useMemo } from 'react';
// import { fetchProducts } from '@/services/userProductsService';
// import CategoryBar from '@/components/user-dashboard/user-products/CategoryBar';
// import FilterPanel from '@/components/user-dashboard/user-products/FilterPanel';
// import ProductCard from '@/components/user-dashboard/user-products/ProductCard';
// import { LayoutGrid, Search, SlidersHorizontal } from 'lucide-react';

// const INITIAL_FILTERS = {
//   priceType: 'All Price',
//   customPriceMin: 20,
//   customPriceMax: 1120,
//   minRating: 1,
//   stockStatus: 'All',
//   supplier: 'All Suppliers',
// };

// export default function UserProductsPage() {
//   const [allProducts, setAllProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [activeCategory, setActiveCategory] = useState('all');
//   const [searchQuery, setSearchQuery] = useState('');
//   const [showFilter, setShowFilter] = useState(true);
//   const [filters, setFilters] = useState(INITIAL_FILTERS);

//   useEffect(() => {
//     fetchProducts().then(res => { setAllProducts(res); setLoading(false); });
//   }, []);

//   const filteredProducts = useMemo(() => {
//     return allProducts.filter(p => {
//       const catMatch = activeCategory === 'all' || p.category === activeCategory;
//       const searchMatch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
//       const stockMatch = filters.stockStatus === 'All' || p.stock === filters.stockStatus;
//       let priceMatch = true;
//       if (filters.priceType === 'Below £200') priceMatch = p.price < 200;
//       if (filters.priceType === 'Custom Price') priceMatch = p.price >= filters.customPriceMin && p.price <= filters.customPriceMax;

//       return catMatch && searchMatch && stockMatch && priceMatch;
//     });
//   }, [allProducts, activeCategory, searchQuery, filters]);

//   if (loading) return <div className="p-20 text-center text-blue-600 font-bold animate-pulse">Loading Catalog...</div>;

//   return (
//     <div className="max-w-[1440px]  px-4 lg:px-6">
//       <CategoryBar activeCategory={activeCategory} onSelect={setActiveCategory} />
      
//       <div className="flex gap-10 mt-8 items-start">
//         {/* Responsive Filter: Sidebar on desktop, Drawer on mobile */}
//         {/* {showFilter && (
//           <div className="fixed inset-0 z-50 lg:relative lg:inset-auto lg:z-0">
//             <div className="absolute inset-0 bg-black/20 lg:hidden" onClick={() => setShowFilter(false)} />
//             <div className="relative h-full w-64 lg:h-auto">
//               <FilterPanel 
//                 filters={filters} 
//                 onApply={(f) => { setFilters(f); if (window.innerWidth < 1024) setShowFilter(false); }} 
//                 onReset={() => setFilters(INITIAL_FILTERS)}
//                 onClose={() => setShowFilter(false)}
//               />
//             </div>
//           </div>
//         )} */}
//         <div className={`
//   /* 1. Visibility Logic */
//   ${showFilter ? 'fixed inset-0 flex' : 'hidden'} 
//   lg:relative lg:inset-auto lg:flex lg:block 
  
//   /* 2. Layering & Layout */
//   z-50 lg:z-0 lg:w-64
// `}>
//   {/* Mobile Backdrop (only visible on small screens) */}
//   <div 
//     className="absolute inset-0 bg-black/30 backdrop-blur-sm lg:hidden" 
//     onClick={() => setShowFilter(false)} 
//   />

//   {/* Filter Panel Container */}
//   <div className="relative h-full w-[280px] lg:w-full bg-white lg:bg-transparent shadow-2xl lg:shadow-none overflow-y-auto lg:overflow-visible">
//     <FilterPanel 
//       filters={filters} 
//       onApply={(f) => { 
//         setFilters(f); 
//         if (window.innerWidth < 1024) setShowFilter(false); 
//       }} 
//       onReset={() => setFilters(INITIAL_FILTERS)}
//       onClose={() => setShowFilter(false)}
//     />
//   </div>
// </div>

//         <div className="flex-1 min-w-0">
//           <div className="bg-white border border-gray-100 rounded-2xl p-4 mb-6 flex items-center justify-between shadow-sm">
//             <div className="flex items-center gap-3">
//               <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
//                 <LayoutGrid size={20} />
//               </div>
//               <span className="font-bold text-gray-900 hidden sm:block">All Products</span>
//               <span className="text-xs text-gray-400">({filteredProducts.length})</span>
//             </div>

//             <div className="flex items-center gap-3">
//               <div className="relative hidden sm:block">
//                 <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
//                 <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="pl-10 pr-4 py-2 bg-gray-50 rounded-xl text-sm outline-none border-transparent focus:border-blue-200 border" placeholder="Search Product" />
//               </div>
//               <button onClick={() => setShowFilter(!showFilter)} className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold border transition-all ${showFilter ? 'bg-blue-50 border-blue-200 text-blue-600' : 'bg-white border-gray-200 text-gray-600'}`}>
//                 <SlidersHorizontal size={16} /> Filter
//               </button>
//             </div>
//           </div>

//           <div className={`grid gap-5 grid-cols-2 ${showFilter ? 'xl:grid-cols-3' : 'md:grid-cols-3 xl:grid-cols-4'}`}>
//             {filteredProducts.map(p => <ProductCard key={p.id} product={p} />)}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
'use client';

import { useState, useEffect, useMemo } from 'react';

import { fetchProducts } from '@/services/userProductsService';

import CategoryBar from '@/components/user-dashboard/user-products/CategoryBar';

import FilterPanel from '@/components/user-dashboard/user-products/FilterPanel';

import ProductCard from '@/components/user-dashboard/user-products/ProductCard';

import { LayoutGrid, Search, SlidersHorizontal } from 'lucide-react';



const INITIAL_FILTERS = {

  priceType: 'All Price',

  customPriceMin: 20,

  customPriceMax: 1120,

  minRating: 1,

  stockStatus: 'All',

  supplier: 'All Suppliers',

};



export default function UserProductsPage() {

  const [allProducts, setAllProducts] = useState([]);

  const [loading, setLoading] = useState(true);

  const [activeCategory, setActiveCategory] = useState('all');

  const [searchQuery, setSearchQuery] = useState('');

  const [showFilter, setShowFilter] = useState(true);

  const [filters, setFilters] = useState(INITIAL_FILTERS);



  useEffect(() => {

    fetchProducts().then(res => { setAllProducts(res); setLoading(false); });

  }, []);



  const filteredProducts = useMemo(() => {

    return allProducts.filter(p => {

      const catMatch = activeCategory === 'all' || p.category === activeCategory;

      const searchMatch = p.name.toLowerCase().includes(searchQuery.toLowerCase());

      const stockMatch = filters.stockStatus === 'All' || p.stock === filters.stockStatus;

      let priceMatch = true;

      if (filters.priceType === 'Below £200') priceMatch = p.price < 200;

      if (filters.priceType === 'Custom Price') priceMatch = p.price >= filters.customPriceMin && p.price <= filters.customPriceMax;



      return catMatch && searchMatch && stockMatch && priceMatch;

    });

  }, [allProducts, activeCategory, searchQuery, filters]);



  if (loading) return <div className="p-20 text-center text-blue-600 font-bold animate-pulse">Loading Catalog...</div>;



  return (

    <div className="max-w-[1440px]  px-4 lg:px-6">

      <CategoryBar activeCategory={activeCategory} onSelect={setActiveCategory} />

     

      <div className="flex gap-10 mt-8 items-start">

        {/* Responsive Filter: Sidebar on desktop, Drawer on mobile */}

         {showFilter && (

          <div className="fixed inset-0 z-50 lg:relative lg:inset-auto lg:z-0">

            <div className="absolute inset-0 bg-black/20 lg:hidden" onClick={() => setShowFilter(false)} />

            <div className="relative h-full w-64 lg:h-auto">

              <FilterPanel

                filters={filters}

                onApply={(f) => { setFilters(f); if (window.innerWidth < 1024) setShowFilter(false); }}

                onReset={() => setFilters(INITIAL_FILTERS)}

                onClose={() => setShowFilter(false)}

              />

            </div>

          </div>

        )} 




        <div className="flex-1 min-w-0">

          <div className="bg-white border border-gray-100 rounded-2xl p-4 mb-6 flex items-center justify-between shadow-sm">

            <div className="flex items-center gap-3">

              <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">

                <LayoutGrid size={20} />

              </div>

              <span className="font-bold text-gray-900 hidden sm:block">All Products</span>

              <span className="text-xs text-gray-400">({filteredProducts.length})</span>

            </div>



            <div className="flex items-center gap-3">

              <div className="relative hidden sm:block">

                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

                <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="pl-10 pr-4 py-2 bg-gray-50 rounded-xl text-sm outline-none border-transparent focus:border-blue-200 border" placeholder="Search Product" />

              </div>

              <button onClick={() => setShowFilter(!showFilter)} className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold border transition-all ${showFilter ? 'bg-blue-50 border-blue-200 text-blue-600' : 'bg-white border-gray-200 text-gray-600'}`}>

                <SlidersHorizontal size={16} /> Filter

              </button>

            </div>

          </div>



          <div className={`grid gap-5 grid-cols-2 ${showFilter ? 'xl:grid-cols-3' : 'md:grid-cols-3 xl:grid-cols-4'}`}>

            {filteredProducts.map(p => <ProductCard key={p.id} product={p} />)}

          </div>

        </div>

      </div>

    </div>

  );

} 