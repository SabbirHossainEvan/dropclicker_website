'use client';
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { fetchProductById, fetchProducts } from '@/services/userProductsService';
import ProductCard from '@/components/user-dashboard/user-products/ProductCard';
import { ChevronRight, Star, TrendingUp, ShieldCheck, RotateCcw, Share2, Plus, Loader2 } from 'lucide-react';

export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [activeImg, setActiveImg] = useState('');
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [activeTab, setActiveTab] = useState('description');
  const [importing, setImporting] = useState(false);

  useEffect(() => {
    Promise.all([fetchProductById(id), fetchProducts()]).then(([p, all]) => {
      setProduct(p);
      setActiveImg(p.image);
      setActiveImgIdx(0);
      setRelated(all.slice(0, 8));
    });
  }, [id]);

  if (!product) return null;

  const handleImport = () => {
    setImporting(true);
    setTimeout(() => setImporting(false), 1200);
  };

  const handleThumbnailClick = (img, idx) => {
    setActiveImg(img);
    setActiveImgIdx(idx);
  };

  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      <div className="w-full px-4 lg:px-6 py-6">
        {/* Top Header Section */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-3">{product.name}</h1>
          <div className="flex items-center gap-2">
            <span className="bg-blue-50 text-blue-500 px-3 py-1 rounded-lg text-xs font-semibold">Home Goods</span>
            <ChevronRight size={14} className="text-gray-400" />
            <span className="bg-blue-50 text-blue-500 px-3 py-1 rounded-lg text-xs font-semibold">Furniture</span>
          </div>
        </div>

        {/* Main Detail Card */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 mb-6">
          <div className="flex flex-col lg:flex-row   gap-8">
            {/* Left: Images */}
            <div className="w-full lg:w-[380px] shrink-0">
              <div className="aspect-square rounded-2xl overflow-hidden bg-gray-50 mb-4 border border-gray-100">
                <img src={activeImg} className="w-full h-full object-cover transition-opacity duration-300" alt={product.name} />
              </div>
              <div className="flex gap-3">
                {[product.image, product.image, product.image].map((img, i) => (
                  <button
                    key={i}
                    onClick={() => handleThumbnailClick(img, i)}
                    className={`w-24 h-20 rounded-xl overflow-hidden border-2 transition-all
                    ${activeImgIdx === i ? 'border-blue-500 ring-2 ring-blue-50' : 'border-transparent opacity-80 hover:opacity-100'}`}
                  >
                    <img src={img} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Center: Info */}
            <div className="flex-1">
              <div className="mt-1 mb-6">
                <h2 className="text-3xl font-bold text-gray-900 mb-3">£{product.price.toFixed(2)}</h2>
                <div className="flex items-center gap-1.5 mb-6">
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={18} className={i < 4 ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'} />
                    ))}
                  </div>
                  <span className="text-sm font-bold text-gray-800 ml-1">4.8</span>
                  <span className="text-sm text-gray-400 font-medium">(124)</span>
                </div>

                <div className="bg-green-50/80 border border-green-100 rounded-2xl p-4 flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-green-100 rounded-xl flex items-center justify-center text-green-600">
                      <TrendingUp size={18} />
                    </div>
                    <div className="flex flex-col">
                      <h4 className="text-sm font-bold text-green-800 leading-tight">Your Profit</h4>
                      <p className="text-[10px] text-green-600 font-medium leading-tight mt-0.5">Margin: 4%</p>
                    </div>
                  </div>
                  <div className="text-right flex flex-col justify-center">
                    <span className="text-xl font-bold text-green-600 leading-tight">£16.00</span>
                    <p className="text-[10px] text-gray-400 font-medium uppercase tracking-tight leading-tight mt-0.5">Per unit</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button className="flex items-center justify-center gap-2 h-[48px] px-6 border border-gray-200 rounded-xl text-sm font-bold text-gray-700 hover:bg-gray-50 transition-all">
                    <Share2 size={18} />
                    Share
                  </button>
                  <button
                    onClick={handleImport}
                    className="flex-1 bg-blue-600 flex items-center justify-center gap-2 h-[48px] px-6 rounded-xl hover:bg-blue-700 text-white text-sm font-bold transition-all shadow-lg shadow-blue-100 active:scale-[0.98]"
                  >
                    {importing ? <Loader2 className="animate-spin" size={18} /> : <span>+ Import to My Store</span>}
                  </button>
                </div>
              </div>
            </div>

            {/* Right: Perks */}
            <div className="w-full lg:w-[480px] shrink-0 border border-gray-100 rounded-2xl p-5 space-y-6 flex flex-col justify-center">
              {[
                { icon: TrendingUp, title: 'Fast Shipping', desc: 'Get your orders delivered quickly and reliably.', bg: 'bg-green-100/60', text: 'text-green-600' },
                { icon: ShieldCheck, title: 'Quality Assured', desc: 'Every product is carefully checked to meet high standards.', bg: 'bg-orange-100/60', text: 'text-orange-500' },
                { icon: RotateCcw, title: 'Easy Returns', desc: 'Quick and easy return process, no stress involved.', bg: 'bg-blue-100/60', text: 'text-blue-600' }
              ].map((perk, i) => (
                <div key={i} className="flex gap-4">
                  <div className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center ${perk.bg} ${perk.text}`}>
                    <perk.icon size={18} />
                  </div>
                  <div className="flex-1 pt-0.5">
                    <p className="text-[13px] leading-relaxed text-gray-800">
                      <span className="font-bold">{perk.title}</span>{" "}
                      <span className="text-gray-500 font-medium">{perk.desc}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Details & Tabs Card */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex gap-10 px-8 border-b border-gray-50">
            {['Description', 'You May Also Like'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab.toLowerCase().includes('desc') ? 'description' : 'related')}
                className={`py-5 text-[15px] font-bold transition-all relative
                ${(activeTab === 'description' && tab.includes('Desc')) || (activeTab === 'related' && tab.includes('Like'))
                    ? 'text-gray-900' : 'text-gray-400 hover:text-gray-600'}`}
              >
                {tab}
                {((activeTab === 'description' && tab.includes('Desc')) || (activeTab === 'related' && tab.includes('Like'))) && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gray-900 rounded-full" />
                )}
              </button>
            ))}
          </div>

          <div className="p-8">
            {activeTab === 'description' ? (
              <div className="max-w-4xl">
                <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">
                  Discover the comfort of the three seater sofa, where convenience meets cosiness. Featuring built-in USB ports to keep your devices charged and dual cupholders for your favorite beverages, all wrapped in a soft, luxurious chenille-feel fabric. Kick back on plush cushions and enjoy the support of a robust steel frame in your living room. The fabric sofa for relaxation and style!

                  Features:
                  • USB-A and USB-C ports on armrests for convenient charging
                  • Two cupholders enhance relaxation with drinks
                  • 16 cm thick cushions with high-density foam for comfort
                  • Resilient spring pack supports and maintains cushion shape
                  • Chenille-feel fabric upholstery offers a luxurious touch
                  • Back cushions' cover is removable and washable
                  • Steel frame accommodates up to 360 kg safely
                  • Assembly required

                  Specification:
                  • Colour: Grey
                  • Materials: Chenille (100% Polyester), Foam, Multilayer Board, Steel, Plastic
                  • Overall Dimension: 213W x 82D x 90H cm
                  • Seat Size: 180W x 54D x 46.5H cm
                  • Weight Capacity: 360 kg
                  • Output: DC 5V, 2A
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {related.concat(related).map((p, i) => (
                  <ProductCard key={`${p.id}-${i}`} product={p} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}