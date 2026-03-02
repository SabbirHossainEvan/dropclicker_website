'use client';
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { fetchProductById, fetchRelatedProducts } from '@/services/userProductsService';
import { ChevronRight, Star, TrendingUp, Share2, Plus } from 'lucide-react';
import * as Icons from 'lucide-react';
import ProductCard from '@/components/user-dashboard/user-products/ProductCard';

export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [activeImg, setActiveImg] = useState(0);
  const [activeTab, setActiveTab] = useState('description');

  useEffect(() => {
    async function load() {
      const [p, r] = await Promise.all([fetchProductById(id), fetchRelatedProducts(id)]);
      setProduct(p);
      setRelated(r);
    }
    load();
  }, [id]);

  if (!product) return null;

  return (
    <div className="max-w-[1200px] mx-auto pb-20">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 mb-6 text-xs font-bold">
        <span className="text-blue-500 cursor-pointer">{product.breadcrumb[0]}</span>
        <ChevronRight size={12} className="text-gray-400" />
        <span className="text-blue-500 cursor-pointer">{product.breadcrumb[1]}</span>
      </nav>

      <div className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm mb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Gallery */}
          <div className="lg:col-span-4 space-y-4">
            <div className="rounded-2xl border border-gray-100 overflow-hidden aspect-square">
              <img src={product.images[activeImg]} className="w-full h-full object-cover" />
            </div>
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button 
                  key={i} 
                  onClick={() => setActiveImg(i)}
                  className={`w-20 h-20 rounded-xl border-2 overflow-hidden transition-all ${
                    activeImg === i ? 'border-blue-500' : 'border-transparent'
                  }`}
                >
                  <img src={img} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Pricing & Actions */}
          <div className="lg:col-span-4">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">{product.name}</h1>
            <div className="flex items-center gap-2 mb-6">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill={i < 4 ? "currentColor" : "none"} />)}
              </div>
              <span className="text-sm font-bold text-gray-400">{product.rating} ({product.reviews})</span>
            </div>

            <div className="text-4xl font-extrabold text-gray-900 mb-8">{product.price}</div>

            <div className="bg-green-50 border border-green-100 rounded-2xl p-4 flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-green-600 shadow-sm">
                  <TrendingUp size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold text-green-600">Your Profit</p>
                  <p className="text-[10px] font-bold text-gray-400">Margin: {product.marginPercent}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xl font-extrabold text-green-600">{product.profitPerUnit}</p>
                <p className="text-[10px] font-bold text-gray-400 uppercase">Per unit</p>
              </div>
            </div>

            <div className="flex gap-3">
              <button className="flex-1 py-3.5 border border-gray-200 rounded-xl flex items-center justify-center gap-2 text-sm font-bold text-gray-700 hover:bg-gray-50 transition-all">
                <Share2 size={18} /> Share
              </button>
              <button className="flex-[2] py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl flex items-center justify-center gap-2 text-sm font-bold transition-all shadow-lg shadow-blue-100">
                <Plus size={18} /> Import to My Store
              </button>
            </div>
          </div>

          {/* Perks */}
          <div className="lg:col-span-4 bg-gray-50/50 rounded-2xl p-6 space-y-6">
            {product.perks.map((perk, i) => {
              const Icon = Icons[perk.icon];
              return (
                <div key={i} className="flex gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${perk.bg} ${perk.color}`}>
                    <Icon size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-900">{perk.title}</h4>
                    <p className="text-[11px] font-medium text-gray-500 leading-relaxed">{perk.desc}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 flex gap-10 mb-8">
        {['Description', 'You May Also Like'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab.toLowerCase().includes('like') ? 'related' : 'description')}
            className={`pb-4 text-sm font-bold transition-all border-b-2 ${
              (activeTab === 'description' && tab === 'Description') || (activeTab === 'related' && tab === 'You May Also Like')
                ? 'border-gray-900 text-gray-900'
                : 'border-transparent text-gray-400'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'description' ? (
        <div className="text-sm text-gray-600 leading-relaxed whitespace-pre-line max-w-4xl">
          {product.description}
        </div>
      ) : (
        <div className="grid grid-cols-4 gap-6">
          {related.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}