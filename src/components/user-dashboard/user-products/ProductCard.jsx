'use client';
import { Star, Leaf } from 'lucide-react';
import Link from 'next/link';

export default function ProductCard({ product }) {
  return (
    <Link href={`/user/products/${product.id}`} className="group h-full">
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden 
        hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full flex flex-col">
        
        <div className="relative aspect-4/3 overflow-hidden bg-gray-50">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          <span className="absolute bottom-3 left-3 bg-blue-600 text-white text-[10px] font-bold px-3 py-1.5 rounded-xl uppercase">
            {product.categoryLabel}
          </span>
          {product.isNew && (
            <span className="absolute top-3 right-3 bg-white border border-gray-200 text-gray-700 text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm">
              New
            </span>
          )}
        </div>

        <div className="p-4 flex flex-col flex-1">
          <div className="flex items-center gap-1.5 mb-2">
            <Star size={13} className="fill-yellow-400 text-yellow-400" />
            <span className="text-xs font-bold text-gray-800">{product.rating}</span>
            <span className="text-xs text-gray-400">({product.reviews >= 1000 ? `${(product.reviews/1000).toFixed(0)}k` : product.reviews})</span>
          </div>

          <h3 className="text-sm font-bold text-gray-900 leading-snug line-clamp-2 mb-3 flex-1 group-hover:text-blue-600">
            {product.name}
          </h3>

          <div className="flex items-center gap-2 mb-4">
            <span className="text-base font-black text-gray-900">£{product.price.toFixed(2)}</span>
            <div className="flex items-center gap-1">
              <Leaf size={12} className="text-green-500" />
              <span className="text-xs font-bold text-green-600">£{product.profitPerUnit.toFixed(2)}</span>
              <span className="text-[10px] text-gray-400">Per unit</span>
            </div>
          </div>

          <button onClick={e => { e.preventDefault(); }} className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-2xl transition-all active:scale-[0.97]">
            Import
          </button>
        </div>
      </div>
    </Link>
  );
}