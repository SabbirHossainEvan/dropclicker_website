'use client';
import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { fetchImportProductById } from '@/services/userImportsService';
import { ChevronRight, Star, TrendingUp, Share2, Zap, ShieldCheck, RotateCcw } from 'lucide-react';
import ShareModal from '@/components/user-dashboard/user-imports/ShareModal';
import ImportProductCard from '@/components/user-dashboard/user-imports/ImportProductCard';

const iconMap = { Zap, ShieldCheck, RotateCcw };

export default function ImportDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [product, setProduct] = useState(null);
  const [activeImg, setActiveImg] = useState(0);
  const [activeTab, setActiveTab] = useState('description');
  const [shareProduct, setShareProduct] = useState(null);

  useEffect(() => {
    fetchImportProductById(id).then(setProduct);
  }, [id]);

  if (!product) return null;

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs font-bold">
        <button onClick={() => router.push('/user/imports')} className="text-blue-600">My Imports</button>
        <ChevronRight size={14} className="text-gray-400" />
        <span className="text-gray-400">{product.name}</span>
      </nav>

      <div className="bg-white rounded-[32px] border border-gray-100 p-8 shadow-sm grid lg:grid-cols-3 gap-10">
        {/* Left: Gallery */}
        <div className="space-y-4">
          <div className="aspect-square rounded-3xl overflow-hidden border border-gray-50">
            <img src={product.images[activeImg]} className="w-full h-full object-cover" />
          </div>
          <div className="flex gap-3">
            {product.images.map((img, i) => (
              <button 
                key={i} 
                onClick={() => setActiveImg(i)}
                className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${activeImg === i ? 'border-blue-600' : 'border-transparent opacity-50'}`}
              >
                <img src={img} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Center: Info */}
        <div className="space-y-6">
          <h1 className="text-2xl font-black text-gray-900 leading-tight">{product.name}</h1>
          <div className="flex items-center gap-2">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className={i < 4 ? "fill-yellow-400 text-yellow-400" : "text-gray-200"} />
              ))}
            </div>
            <span className="text-sm font-bold text-gray-400">{product.rating} ({product.reviews})</span>
          </div>
          <div className="text-4xl font-black text-gray-900">£{product.price.toFixed(2)}</div>
          
          <div className="bg-[#F0FDF4] border border-[#DCFCE7] rounded-2xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-white p-2 rounded-xl text-green-600 shadow-sm"><TrendingUp size={20} /></div>
              <div>
                <p className="text-sm font-bold text-green-700">Your Profit</p>
                <p className="text-[10px] text-green-600 font-bold uppercase">Margin: {product.marginPercent}%</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xl font-black text-green-700">£{product.profitPerUnit.toFixed(2)}</p>
              <p className="text-[10px] text-gray-400 font-bold">PER UNIT</p>
            </div>
          </div>

          <div className="flex gap-3">
            <button onClick={() => setShareProduct(product)} className="flex-1 py-4 border border-gray-200 rounded-2xl font-bold flex items-center justify-center gap-2 text-gray-700 hover:bg-gray-50 transition-all">
              <Share2 size={18} /> Share
            </button>
            <button className="flex-[2] py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all">
              + Import to My Store
            </button>
          </div>
        </div>

        {/* Right: Perks */}
        <div className="bg-gray-50 rounded-3xl p-6 space-y-6">
          {product.perks.map((perk, i) => {
            const Icon = iconMap[perk.icon];
            return (
              <div key={i} className="flex gap-4">
                <div className={`${perk.bg} ${perk.color} p-2.5 rounded-xl h-fit`}><Icon size={20} /></div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">{perk.title}</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">{perk.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-100 flex gap-10">
        {['Description', 'You May Also Like'].map((tab) => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab === 'Description' ? 'description' : 'related')}
            className={`pb-4 text-sm font-bold transition-all border-b-2 ${
              (activeTab === 'description' && tab === 'Description') || (activeTab === 'related' && tab === 'You May Also Like')
              ? 'border-gray-900 text-gray-900' : 'border-transparent text-gray-400'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="pb-20">
        {activeTab === 'description' ? (
          <p className="text-sm text-gray-500 leading-relaxed whitespace-pre-line max-w-4xl">
            {product.description}
          </p>
        ) : (
          <div className="grid grid-cols-4 gap-6">
            {product.relatedProducts.map(p => (
              <ImportProductCard key={p.id} product={p} onShare={() => setShareProduct(p)} />
            ))}
          </div>
        )}
      </div>

      {shareProduct && <ShareModal product={shareProduct} onClose={() => setShareProduct(null)} />}
    </div>
  );
}