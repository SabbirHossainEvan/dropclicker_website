'use client';
import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { fetchImportProductById } from '@/services/userImportsService';
import { ChevronUp, Star, Truck, ShieldCheck, RefreshCcw, Plus, Loader2 } from 'lucide-react';
import ShareModal from '@/components/user-dashboard/user-imports/ShareModal';
import ImportProductCard from '@/components/user-dashboard/user-imports/ImportProductCard';

export default function ImportDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [product, setProduct] = useState(null);
  const [activeImg, setActiveImg] = useState('');
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [activeTab, setActiveTab] = useState('description');
  const [shareProduct, setShareProduct] = useState(null);
  const [importing, setImporting] = useState(false);

  useEffect(() => {
    fetchImportProductById(id).then(p => {
      setProduct(p);
      if (p) {
        // Use first image from images array or fallback to image
        const firstImg = (p.images && p.images.length > 0) ? p.images[0] : p.image;
        setActiveImg(firstImg);
      }
      setActiveImgIdx(0);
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

  // Ensure we have 3 images for the layout
  const displayImages = product.images && product.images.length > 0 ? product.images.slice(0, 3) : [product.image, product.image, product.image].filter(Boolean);
  while(displayImages.length > 0 && displayImages.length < 3) {
      displayImages.push(displayImages[0]);
  }

  // Related products
  const relatedProducts = product.relatedProducts ? product.relatedProducts.concat(product.relatedProducts.slice(0, 4)) : [];

  return (
    <div className="bg-white min-h-screen">
      <div className="w-full px-4 lg:px-6 py-6 max-w-[1400px] mx-auto">
        
        {/* Top Section Card */}
        <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-[24px] p-6 lg:p-8 mb-4">
          <h1 className="text-[26px] font-bold text-[#0F172A] mb-3 leading-tight">{product.name}</h1>
          <div className="inline-block bg-[#EAF3FF] text-[#0066FF] px-3.5 py-1.5 rounded-[8px] text-[13px] font-bold mb-7">
            Home Goods <span className="opacity-70 mx-0.5">{'>'}</span> Furniture
          </div>

          <div className="flex flex-col lg:flex-row gap-8 lg:gap-10">
            {/* Left: Images */}
            <div className="w-full lg:w-[360px] shrink-0">
              <div className="aspect-[4/3] rounded-[16px] overflow-hidden bg-white mb-2.5 border border-[#E2E8F0]">
                <img src={activeImg} className="w-full h-full object-cover" alt={product.name} />
              </div>
              <div className="flex gap-2">
                {displayImages.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => handleThumbnailClick(img, i)}
                    className={`w-[80px] h-[64px] rounded-[12px] overflow-hidden border-[2.5px] transition-all p-0.5
                    ${activeImgIdx === i ? 'border-[#0070FF]' : 'border-transparent hover:opacity-80'}`}
                  >
                    <div className="w-full h-full rounded-[8px] overflow-hidden relative border border-[#E2E8F0]">
                      <img src={img} className="absolute inset-0 w-full h-full object-cover" />
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Middle: Info */}
            <div className="flex-1 min-w-0 flex flex-col pt-1">
              <div className="flex justify-between items-start mb-2">
                <h2 className="text-[32px] font-semibold text-[#0F172A] leading-none mb-3">£{product.price.toFixed(2)}</h2>
              </div>
              
              <div className="flex items-center gap-2.5 mb-8">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={20} className={i < 4 ? 'fill-[#FFC107] text-[#FFC107]' : 'fill-[#E2E8F0] text-[#E2E8F0]'} />
                  ))}
                </div>
                <span className="text-[15px] font-medium text-[#334155]">{product.rating || '4.8'} (124)</span>
              </div>

              <div className="bg-[#E6F6ED] rounded-[12px] p-4 flex items-center justify-between mb-8 max-w-[340px]">
                <div className="flex items-center gap-2">
                  <div className="text-[#10B981] flex items-center justify-center -mt-2">
                    <ChevronUp size={24} strokeWidth={3} />
                  </div>
                  <div className="flex flex-col">
                    <h4 className="text-[16px] font-bold text-[#047857] leading-tight mt-0.5">Your Profit</h4>
                    <p className="text-[12px] text-[#10B981] font-medium leading-tight mt-1">Margin: {product.marginPercent || 4}%</p>
                  </div>
                </div>
                <div className="text-right flex flex-col justify-end">
                  {/* Keep static 16.00 if profitPerUnit is missing to match products page look */}
                  <span className="text-[20px] font-bold text-[#047857] leading-tight">£{product.profitPerUnit ? product.profitPerUnit.toFixed(2) : '16.00'}</span>
                  <p className="text-[12px] text-[#10B981] font-medium leading-tight mt-1">Per unit</p>
                </div>
              </div>

              <div className="flex items-center gap-3 max-w-[340px]">
                <button
                  onClick={() => setShareProduct(product)}
                  className="flex items-center justify-center px-6 h-[46px] bg-white border border-[#E2E8F0] rounded-[10px] text-[15px] font-semibold text-[#0F172A] hover:bg-gray-50 transition-all"
                >
                  Share
                </button>
                <button
                  onClick={handleImport}
                  className="flex-1 bg-[#0070FF] flex items-center justify-center gap-2 px-6 h-[46px] rounded-[10px] hover:bg-blue-700 text-white text-[15px] font-semibold transition-all shadow-sm active:scale-[0.98]"
                >
                  {importing ? <Loader2 className="animate-spin" size={18} /> : (
                    <>
                      <Plus size={18} strokeWidth={3} />
                      <span>Import to My Store</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right: Perks */}
            <div className="w-full lg:w-[320px] shrink-0 bg-white border border-[#E2E8F0] rounded-[20px] p-6 shadow-sm self-start mt-2 lg:mt-0">
              <div className="flex flex-col gap-6">
                {[
                  { icon: Truck, title: 'Fast Shipping', desc: 'Get your orders delivered quickly and reliably', bg: 'bg-[#EAF6ED]', text: 'text-[#10B981]' },
                  { icon: ShieldCheck, title: 'Quality Assured', desc: 'Every product is carefully checked to meet high standards.', bg: 'bg-[#FFF3E0]', text: 'text-[#F59E0B]' },
                  { icon: RefreshCcw, title: 'Easy Returns', desc: 'Quick and easy return process, no stress involved.', bg: 'bg-[#EBF4FF]', text: 'text-[#3B82F6]' }
                ].map((perk, i) => (
                  <div key={i} className="flex gap-4">
                    <div className={`w-[40px] h-[40px] shrink-0 rounded-full flex items-center justify-center ${perk.bg} ${perk.text}`}>
                      <perk.icon size={20} strokeWidth={2} />
                    </div>
                    <p className="text-[13px] leading-[1.4] text-[#334155] pt-0.5">
                      <span className="font-semibold text-[#0F172A] block">{perk.title}</span>
                      {perk.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section Card */}
        <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-[24px] p-6 lg:p-8">
          <div className="flex flex-wrap gap-8 border-b border-[#E2E8F0] mb-6">
            {['Description', 'You May Also Like'].map(tab => {
              const tabId = tab.toLowerCase().includes('desc') ? 'description' : 'related';
              const isActive = activeTab === tabId;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tabId)}
                  className={`pb-3 text-[16px] transition-all relative
                  ${isActive ? 'font-bold text-[#0F172A]' : 'font-semibold text-[#94A3B8] hover:text-[#0F172A]'}`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <div className="py-2">
            {activeTab === 'description' ? (
              <div className="max-w-4xl text-[13px] text-[#0F172A] leading-[1.6]">
                <p className="mb-4 whitespace-pre-line">
                  {product.description || 'Discover the comfort of the three seater sofa, where convenience meets cosiness. Featuring built-in USB ports to keep your devices charged and dual cupholders for your favourite beverages, all wrapped in a soft, luxurious chenille-feel fabric.'}
                </p>
                
                <div className="mb-4">
                  <h4 className="font-semibold mb-1">Features:</h4>
                  <ul className="space-y-[2px]">
                    <li>• USB-A and USB-C ports on armrests for convenient charging</li>
                    <li>• Two cupholders enhance relaxation with drinks</li>
                    <li>• 16 cm thick cushions with high-density foam for comfort</li>
                    <li>• Resilient spring pack supports and maintains cushion shape</li>
                    <li>• Chenille-feel fabric upholstery offers a luxurious touch</li>
                    <li>• Back cushions' cover is removable and washable</li>
                    <li>• Steel frame accommodates up to 360 kg safely</li>
                    <li>• Assembly required</li>
                  </ul>
                </div>

                <div className="mb-4">
                  <h4 className="font-semibold mb-1">Specification:</h4>
                  <ul className="space-y-[2px]">
                    <li>• Colour: Grey</li>
                    <li>• Materials: Chenille (100% Polyester), Foam, Multilayer Board, Steel, Plastic</li>
                    <li>• Overall Dimension: 213W x 82D x 90H cm</li>
                    <li>• Seat Size: 180W x 54D x 46.5H cm</li>
                    <li>• Seat Thickness: 16 cm</li>
                    <li>• Back Size: 182W x 44H cm</li>
                    <li>• Back Thickness: 16 cm</li>
                    <li>• Armrest Size: 63L x 15W cm</li>
                    <li>• Armrest Height to Seat: 15 cm</li>
                    <li>• Cup Holder Size: 8 x 6.5H cm</li>
                    <li>• Leg Height: 10.5 cm</li>
                    <li>• Weight Capacity: 360 kg</li>
                    <li>• Rated Voltage: AC 100-240V, 50/60Hz, 0.35A</li>
                    <li>• Output: DC 5V, 2A</li>
                    <li>• Item Label: 838-368V70GY</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold mb-1">Package Includes:</h4>
                  <ul className="space-y-[2px]">
                    <li>• 1 x 3 Seater Sofa</li>
                    <li>• 1 x Manual</li>
                  </ul>
                </div>
              </div>
            ) : (
               <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                {relatedProducts.map((p, i) => (
                  <ImportProductCard key={`${p.id}-${i}`} product={p} onShare={() => setShareProduct(p)} />
                ))}
              </div>
            )}
          </div>
        </div>

        {shareProduct && <ShareModal product={shareProduct} onClose={() => setShareProduct(null)} />}
      </div>
    </div>
  );
}