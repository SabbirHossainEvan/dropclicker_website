'use client';
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { fetchProductById, fetchProducts } from '@/services/userProductsService';
import ProductCard from '@/components/user-dashboard/user-products/ProductCard';
import { ChevronRight, Star, Zap, ShieldCheck, RotateCcw, Share2, Plus, Loader2 } from 'lucide-react';

export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [activeImg, setActiveImg] = useState('');
  const [activeTab, setActiveTab] = useState('description');
  const [importing, setImporting] = useState(false);

  useEffect(() => {
    Promise.all([fetchProductById(id), fetchProducts()]).then(([p, all]) => {
      setProduct(p);
      setActiveImg(p.image);
      setRelated(all.slice(0, 4));
    });
  }, [id]);

  if (!product) return null;

  const handleImport = () => {
    setImporting(true);
    setTimeout(() => setImporting(false), 1200);
  };

  return (
    <div className="max-w-[1200px] mx-auto px-6 py-6">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-xs font-bold mb-6">
        <span className="text-blue-600 cursor-pointer">Home Goods</span>
        <ChevronRight size={14} className="text-gray-400" />
        <span className="text-blue-600 cursor-pointer">Furniture</span>
      </div>

      {/* Main Detail Card */}
      <div className="bg-white rounded-[32px] border border-gray-100 shadow-sm p-8 flex flex-col lg:flex-row gap-10">
        {/* Left: Images */}
        <div className="w-full lg:w-1/3">
          <div className="aspect-square rounded-3xl overflow-hidden bg-gray-50 mb-4 border border-gray-100">
            <img src={activeImg} className="w-full h-full object-cover" alt={product.name} />
          </div>
          <div className="flex gap-3">
            {[product.image, product.image, product.image].map((img, i) => (
              <button key={i} onClick={() => setActiveImg(img)} 
                className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all 
                ${activeImg === img && i === 0 ? 'border-blue-500' : 'border-transparent opacity-60'}`}>
                <img src={img} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Center: Info */}
        <div className="flex-1">
          <h1 className="text-2xl font-black text-gray-900 mb-4 leading-tight">{product.name}</h1>
          <div className="flex items-center gap-4 mb-6">
            <span className="text-3xl font-black text-gray-900">£{product.price.toFixed(2)}</span>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className={i < 4 ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'} />
              ))}
              <span className="text-xs font-bold text-gray-500 ml-1">4.8 (124)</span>
            </div>
          </div>

          <div className="bg-green-50 rounded-2xl p-4 flex items-center justify-between mb-8 border border-green-100/50">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center text-white">
                <Zap size={16} fill="white" />
              </div>
              <div>
                <p className="text-xs font-bold text-green-700 uppercase tracking-wider">Your Profit</p>
                <p className="text-[10px] text-green-600 font-medium">Margin: 4%</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-lg font-black text-green-600">£16.00</p>
              <p className="text-[10px] text-gray-400 font-medium uppercase">Per unit</p>
            </div>
          </div>

          <div className="flex gap-3">
            <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-blue-100 transition-all flex items-center justify-center gap-2" onClick={handleImport}>
              {importing ? <Loader2 className="animate-spin" size={18} /> : <Plus size={18} />}
              Import to My Store
            </button>
            <button className="p-4 border border-gray-100 rounded-2xl hover:bg-gray-50 transition-all">
              <Share2 size={20} className="text-gray-600" />
            </button>
          </div>
        </div>

        {/* Right: Perks */}
        <div className="w-full lg:w-1/4 space-y-4">
          {[
            { icon: Zap, title: 'Fast Shipping', desc: 'Get your orders delivered quickly and reliably', bg: 'bg-green-50', text: 'text-green-600' },
            { icon: ShieldCheck, title: 'Quality Assured', desc: 'Every product is carefully checked to meet high standards', bg: 'bg-orange-50', text: 'text-orange-500' },
            { icon: RotateCcw, title: 'Easy Returns', desc: 'Quick and easy return process, no stress involved', bg: 'bg-blue-50', text: 'text-blue-600' }
          ].map((perk, i) => (
            <div key={i} className="flex gap-4 p-2">
              <div className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center ${perk.bg} ${perk.text}`}>
                <perk.icon size={20} />
              </div>
              <div>
                <h4 className="text-xs font-black text-gray-800 mb-1">{perk.title}</h4>
                <p className="text-[11px] leading-relaxed text-gray-500 font-medium">{perk.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs Section */}
      <div className="mt-10">
        <div className="flex gap-10 border-b border-gray-100 mb-8">
          {['Description', 'You May Also Like'].map(tab => (
            <button key={tab} 
              onClick={() => setActiveTab(tab.toLowerCase().includes('desc') ? 'description' : 'related')}
              className={`pb-4 text-sm font-bold transition-all border-b-2 
              ${(activeTab === 'description' && tab.includes('Desc')) || (activeTab === 'related' && tab.includes('Like')) 
                ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-400'}`}>
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 'description' ? (
          <div className="bg-blue-50/30 rounded-[32px] p-10 border border-blue-100/20">
            <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line max-w-4xl">
              Discover the comfort of the three seater sofa, where convenience meets cosiness. Featuring built-in USB ports to keep your devices charged and dual cupholders for your favorite beverages...
              {/* Rest of dynamic description content */}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  );
}