'use client';
import { Star, Leaf, Share2 } from 'lucide-react';
import Link from 'next/link';

export default function ImportProductCard({ product, onShare }) {
  const formattedReviews = product.reviews >= 1000 
    ? `${(product.reviews / 1000).toFixed(0)}k` 
    : product.reviews;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden group hover:shadow-md transition-all">
      {/* Image Section */}
      <Link href={`/user/imports/${product.id}`} className="block relative aspect-[4/3] overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
        />
        <div className="absolute bottom-2 left-2">
          <span className="bg-blue-600 text-white text-[10px] font-bold px-2 py-1 rounded-lg uppercase">
            {product.categoryLabel}
          </span>
        </div>
      </Link>

      {/* Content Section */}
      <div className="p-4">
        <div className="flex items-center gap-1 mb-1">
          <Star size={12} className="fill-yellow-400 text-yellow-400" />
          <span className="text-xs font-bold text-gray-700">{product.rating}</span>
          <span className="text-xs text-gray-400">({formattedReviews})</span>
        </div>

        <Link href={`/user/imports/${product.id}`}>
          <h3 className="text-sm font-bold text-gray-900 line-clamp-2 mb-3 hover:text-blue-600 transition-colors h-10 leading-snug">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center gap-2 mb-4">
          <span className="text-lg font-black text-gray-900">£{product.price.toFixed(2)}</span>
          <div className="flex items-center gap-1">
            <Leaf size={12} className="text-green-500" />
            <span className="text-xs font-bold text-green-600">£{product.profitPerUnit.toFixed(2)}</span>
            <span className="text-[10px] text-gray-400 font-medium">Per unit</span>
          </div>
        </div>

        <button 
          onClick={(e) => { e.preventDefault(); onShare(); }}
          className="w-full py-2.5 border border-gray-200 rounded-xl flex items-center justify-center gap-2 text-xs font-bold text-gray-600 hover:bg-gray-50 transition-all active:scale-95"
        >
          <Share2 size={14} /> Share
        </button>
      </div>
    </div>
  );
}