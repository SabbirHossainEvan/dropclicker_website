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
  category: 'All',
  color: 'All',
  size: 'All',
};

const DEFAULT_CATEGORY_OPTIONS = [
  'All',
  'Furniture',
  'Office',
  'Tools',
  'Toys',
  'Outdoors',
  'Fitness',
  'Pets',
  'Electronics',
  'Footwear',
  'Skincare',
  'Automotive',
  'Lighting',
];

const DEFAULT_COLOR_OPTIONS = [
  'All',
  'Grey',
  'Black',
  'White',
  'Blue',
  'Green',
  'Red',
  'Yellow',
  'Orange',
  'Purple',
];

const DEFAULT_SIZE_OPTIONS = [
  'All',
  'Compact',
  'Standard',
  'Large',
  '2 Seater',
  '3 Seater',
  '4 Person',
  '6L',
  '6mm',
  '12V',
  '30ml',
  '4K',
  'UK 42',
  'Tall',
  'Adjustable',
  'Over Ear',
];

export default function UserProductsPage() {
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilter, setShowFilter] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : false
  );
  const [filters, setFilters] = useState(INITIAL_FILTERS);

  useEffect(() => {
    fetchProducts().then((res) => {
      setAllProducts(res);
      setLoading(false);
    });
  }, []);

  const categoryOptions = useMemo(
    () => [
      ...new Set([
        ...DEFAULT_CATEGORY_OPTIONS,
        ...allProducts.map((product) => product.categoryLabel).filter(Boolean),
      ]),
    ],
    [allProducts]
  );

  const colorOptions = useMemo(
    () => [
      ...new Set([
        ...DEFAULT_COLOR_OPTIONS,
        ...allProducts.map((product) => product.color).filter(Boolean),
      ]),
    ],
    [allProducts]
  );

  const sizeOptions = useMemo(
    () => [
      ...new Set([
        ...DEFAULT_SIZE_OPTIONS,
        ...allProducts.map((product) => product.size).filter(Boolean),
      ]),
    ],
    [allProducts]
  );

  const filteredProducts = useMemo(() => {
    return allProducts.filter((product) => {
      const topCategoryMatch = activeCategory === 'all' || product.category === activeCategory;
      const panelCategoryMatch =
        filters.category === 'All' || product.categoryLabel === filters.category;
      const searchMatch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      const stockMatch = filters.stockStatus === 'All' || product.stock === filters.stockStatus;
      const colorMatch = filters.color === 'All' || product.color === filters.color;
      const sizeMatch = filters.size === 'All' || product.size === filters.size;

      let priceMatch = true;
      if (filters.priceType === 'Below £200') priceMatch = product.price < 200;
      if (filters.priceType === '£200 - £500') {
        priceMatch = product.price >= 200 && product.price <= 500;
      }
      if (filters.priceType === '£500 - £800') {
        priceMatch = product.price >= 500 && product.price <= 800;
      }
      if (filters.priceType === 'Custom Price') {
        priceMatch =
          product.price >= filters.customPriceMin && product.price <= filters.customPriceMax;
      }

      return (
        topCategoryMatch &&
        panelCategoryMatch &&
        searchMatch &&
        stockMatch &&
        colorMatch &&
        sizeMatch &&
        priceMatch
      );
    });
  }, [allProducts, activeCategory, searchQuery, filters]);

  if (loading) {
    return (
      <div className="animate-pulse p-20 text-center font-bold text-[#6f48c8]">
        Loading Catalog...
      </div>
    );
  }

  return (
    <div className="w-full rounded-[22px] border border-[#ddd6f3] bg-[#f5f5ff] shadow-[0_14px_32px_rgba(53,18,111,0.08)]">
      <CategoryBar activeCategory={activeCategory} onSelect={setActiveCategory} />

      <div className="w-full px-4 py-5 lg:px-4 lg:pb-6">
        <div className="flex items-start gap-4">
          {showFilter ? (
            <div className="fixed inset-x-0 bottom-0 top-[68px] z-40 shrink-0 lg:relative lg:inset-auto lg:z-0">
              <div
                className="absolute inset-0 bg-black/20 lg:hidden"
                onClick={() => setShowFilter(false)}
              />
              <div className="relative h-full w-[260px] lg:h-auto">
                <FilterPanel
                  key={`${filters.priceType}-${filters.customPriceMin}-${filters.customPriceMax}-${filters.stockStatus}-${filters.category}-${filters.color}-${filters.size}`}
                  filters={filters}
                  categoryOptions={categoryOptions}
                  colorOptions={colorOptions}
                  sizeOptions={sizeOptions}
                  onApply={(nextFilters) => {
                    setFilters(nextFilters);
                    if (window.innerWidth < 1024) setShowFilter(false);
                  }}
                  onReset={() => setFilters(INITIAL_FILTERS)}
                  onClose={() => setShowFilter(false)}
                />
              </div>
            </div>
          ) : null}

          <div className="min-w-0 flex-1">
            <div className="mb-4 flex items-center justify-between rounded-[18px] border border-[#e7dfd2] bg-white px-3.5 py-2.5 shadow-[0_8px_18px_rgba(98,77,50,0.04)]">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#e8f1ff] text-[#1958b5]">
                  <LayoutGrid size={18} />
                </div>
                <span className="hidden text-[15px] font-semibold text-[#2a2521] sm:block">
                  All
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="relative hidden sm:block">
                  <Search
                    size={14}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[#aaa39a]"
                  />
                  <input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-44 rounded-[10px] border border-[#ece4d9] bg-white py-2 pl-9 pr-3 text-[12px] outline-none transition-all placeholder:text-[#aaa39a] focus:border-[#d7c8f5]"
                    placeholder="Search Product"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setShowFilter(!showFilter)}
                  className={`flex items-center gap-1.5 rounded-[10px] border px-3 py-2 text-[12px] font-semibold transition-all ${
                    showFilter
                      ? 'border-[#d8c8f7] bg-[#f4eeff] text-[#6f48c8]'
                      : 'border-[#ece4d9] bg-white text-[#4e4842] hover:bg-[#faf8f3]'
                  }`}
                >
                  <SlidersHorizontal size={14} />
                  Filter
                </button>
              </div>
            </div>

            <div
              className={`grid grid-cols-1 gap-4 sm:grid-cols-2 ${
                showFilter ? 'xl:grid-cols-3' : 'xl:grid-cols-4'
              }`}
            >
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
