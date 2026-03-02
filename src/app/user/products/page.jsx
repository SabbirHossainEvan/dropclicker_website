'use client';
import { useState, useEffect, useMemo } from 'react';
import { fetchCategories, fetchProducts } from '@/services/userProductsService';
import CategoryBar from '@/components/user-dashboard/user-products/CategoryBar';
import FilterPanel from '@/components/user-dashboard/user-products/FilterPanel';
import ProductCard from '@/components/user-dashboard/user-products/ProductCard';
import { LayoutGrid, Search, SlidersHorizontal } from 'lucide-react';

export default function UserProductsPage() {
  const [allProducts, setAllProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('all');
  const [filters, setFilters] = useState({ priceType: 'All Price', stockStatus: 'In Stock' });

  useEffect(() => {
    Promise.all([fetchCategories(), fetchProducts()]).then(([cats, prods]) => {
      setCategories(cats);
      setAllProducts(prods);
      setLoading(false);
    });
  }, []);

  const filteredProducts = useMemo(() => {
    let data = [...allProducts];
    if (activeCategory !== 'all') data = data.filter(p => p.category === activeCategory);
    return data;
  }, [allProducts, activeCategory, filters]);

  if (loading) return <div className="p-20 text-center animate-pulse font-bold text-blue-600">Loading DropClicker Catalog...</div>;

  return (
    <div className="max-w-[1440px] mx-auto px-6 py-4">
      <CategoryBar categories={categories} activeCategory={activeCategory} onSelect={setActiveCategory} />
      
      <h1 className="text-2xl font-black text-gray-900 mb-6">Category</h1>

      <div className="flex gap-8 items-start">
        <FilterPanel filters={filters} onApply={setFilters} onReset={() => setFilters({})} />

        <div className="flex-1">
          <div className="bg-white border border-gray-100 rounded-2xl p-3 mb-6 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-3 px-3">
              <LayoutGrid size={18} className="text-blue-600" />
              <span className="text-sm font-bold text-gray-900">All</span>
              <span className="text-xs text-gray-400 font-medium">({filteredProducts.length} products)</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="text" placeholder="Search Product" className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-xl text-xs w-64" />
              </div>
              <button className="flex items-center gap-2 bg-white border border-gray-100 px-4 py-2 rounded-xl text-xs font-bold text-gray-700 shadow-sm">
                <SlidersHorizontal size={16} /> Filter
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredProducts.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </div>
    </div>
  );
}