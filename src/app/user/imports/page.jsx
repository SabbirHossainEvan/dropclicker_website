'use client';
import { useState, useEffect, useMemo } from 'react';
import { checkShopifyConnection, fetchImportCategories, fetchImportedProducts } from '@/services/userImportsService';
import ShopifyEmptyState from '@/components/user-dashboard/user-imports/ShopifyEmptyState';
import ImportCategoryBar from '@/components/user-dashboard/user-products/CategoryBar'; // Custom version below
import ImportToolbar from '@/components/user-dashboard/user-imports/ImportToolbar';
import ImportProductCard from '@/components/user-dashboard/user-imports/ImportProductCard';
import ShareModal from '@/components/user-dashboard/user-imports/ShareModal';

export default function MyImportPage() {
  const [shopifyConnected, setShopifyConnected] = useState(false);
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [shareProduct, setShareProduct] = useState(null);

  useEffect(() => {
    Promise.all([
      checkShopifyConnection(),
      fetchImportCategories(),
      fetchImportedProducts(),
    ]).then(([shopify, cats, prods]) => {
      // setShopifyConnected(false);
      setShopifyConnected(shopify.connected);
      setCategories(cats);
      setProducts(prods);
    }).finally(() => setLoading(false));
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const catMatch = activeCategory === 'all' || p.category === activeCategory;
      const searchMatch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      return catMatch && searchMatch;
    });
  }, [products, activeCategory, searchQuery]);

  if (loading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (!shopifyConnected) {
    return <ShopifyEmptyState onConnect={() => console.log('Redirecting to settings...')} />;
  }

  return (
    <div className="space-y-6">
      <section>
        <h1 className="text-xl font-bold text-gray-900 mb-4">Category</h1>
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className="relative w-36 h-28 rounded-2xl overflow-hidden flex-shrink-0 group"
            >
              <img src={cat.image} className="absolute inset-0 w-full h-full object-cover transition-transform group-hover:scale-110" />
              <div className={`absolute inset-0 ${activeCategory === cat.id ? 'bg-black/20' : 'bg-black/40'}`} />
              <span className="absolute bottom-3 left-3 text-white text-xs font-bold">{cat.label}</span>
            </button>
          ))}
        </div>
      </section>

      <ImportToolbar searchQuery={searchQuery} onSearch={setSearchQuery} count={filteredProducts.length} />

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
        {filteredProducts.map(product => (
          <ImportProductCard
            key={product.id}
            product={product}
            onShare={() => setShareProduct(product)}
          />
        ))}
      </div>

      {shareProduct && (
        <ShareModal product={shareProduct} onClose={() => setShareProduct(null)} />
      )}
    </div>
  );
}