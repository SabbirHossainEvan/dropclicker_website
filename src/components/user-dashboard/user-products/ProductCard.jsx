'use client';
import { Star, Leaf } from 'lucide-react';
import Link from 'next/link';

export default function ProductCard({ product }) {
  return (
    <Link href={`/user/products/${product.id}`} className="block group">
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-all duration-300">
        <div className="relative h-48 overflow-hidden">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          <span className="absolute bottom-3 left-3 bg-blue-100/90 backdrop-blur-sm text-blue-700 text-[10px] font-bold px-3 py-1 rounded-lg">
            {product.categoryLabel}
          </span>
          {product.isNew && (
            <span className="absolute top-3 right-3 bg-white text-gray-800 text-[10px] font-bold px-2 py-0.5 rounded-md border border-gray-100 shadow-sm">
              New
            </span>
          )}
        </div>
        <div className="p-4">
          <div className="flex items-center gap-1 mb-2">
            <Star size={12} className="fill-yellow-400 text-yellow-400" />
            <span className="text-[11px] font-bold text-gray-900">{product.rating}</span>
            <span className="text-[11px] text-gray-400">({product.reviews >= 1000 ? '22k' : product.reviews})</span>
          </div>
          <h3 className="text-sm font-bold text-gray-900 mb-3 line-clamp-2 min-h-[40px] leading-tight group-hover:text-blue-600 transition-colors">
            {product.name}
          </h3>
          <div className="flex items-center justify-between mb-4">
            <span className="text-lg font-black text-gray-900">£{product.price.toFixed(2)}</span>
            <div className="flex items-center gap-1.5 bg-green-50 px-2 py-1 rounded-lg">
              <Leaf size={12} className="text-green-500" />
              <span className="text-[10px] text-green-600 font-bold">£{product.profitPerUnit.toFixed(2)} <span className="text-gray-400 font-normal">Per unit</span></span>
            </div>
          </div>
          <button className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition-all active:scale-[0.98]">
            Import
          </button>
        </div>
      </div>
    </Link>
  );
}