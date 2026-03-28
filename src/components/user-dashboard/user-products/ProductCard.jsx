'use client';
import { Star, RefreshCw } from 'lucide-react';
import Link from 'next/link';

export default function ProductCard({ product }) {
  const reviewsLabel = product.reviews >= 1000
    ? `${(product.reviews / 1000).toFixed(0)}k`
    : product.reviews || '22k';

  return (
    <Link href={`/user/products/${product.id}`} className="group h-full flex flex-col">
      <div className="bg-white rounded-3xl shadow-md overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

        {/* Image */}
        <div className="relative w-full pb-[78%] overflow-hidden rounded-t-3xl flex-shrink-0">
          <img
            src={product.image}
            alt={product.name}
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {/* Category badge — bottom left */}
          <span className="absolute bottom-3 left-3 bg-blue-100/90 backdrop-blur-sm text-gray-900 text-sm font-bold px-4 py-1.5 rounded-full">
            {product.categoryLabel || 'General'}
          </span>
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col gap-2.5">

          {/* Rating row + New badge */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Star size={16} className="fill-yellow-400 text-yellow-400 flex-shrink-0" />
              <span className="text-sm font-bold text-gray-800">{product.rating || '4.4'}</span>
              <span className="text-sm text-gray-400">({reviewsLabel})</span>
            </div>
            {product.isNew && (
              <span className="text-xs font-semibold text-blue-500 border border-blue-300 bg-blue-50 px-3 py-0.5 rounded-full">
                New
              </span>
            )}
          </div>

          {/* Product name */}
          <h3 className="text-base font-bold text-gray-900 leading-snug line-clamp-2">
            {product.name}
          </h3>

          {/* Price row */}
          <div className="flex items-center gap-2">
            <span className="text-base font-black text-gray-900">£{product.price.toFixed(2)}</span>
            <span className="text-gray-300 font-light select-none">|</span>
            <div className="flex items-center gap-1.5">
              <RefreshCw size={14} className="text-green-500 flex-shrink-0" />
              <span className="text-sm font-bold text-green-600">£{product.profitPerUnit.toFixed(2)}</span>
              <span className="text-xs text-gray-400 font-medium">Per unit</span>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-gray-100 w-full" />

          {/* Import button */}
          <button
            onClick={e => { e.preventDefault(); }}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white text-sm font-bold rounded-full transition-all duration-200 shadow-sm"
          >
            Import
          </button>
        </div>

      </div>
    </Link>
  );
}
