'use client';
import { Star, HandCoins } from 'lucide-react';
import Link from 'next/link';

export default function ImportProductCard({ product }) {
  const reviewsLabel = product.reviews >= 1000
    ? `${(product.reviews / 1000).toFixed(0)}k`
    : product.reviews || '22k';

  // Fallback to image from product.image or product.images[0]
  const imageUrl = product.image || (product.images && product.images[0]);

  return (
    <Link href={`/user/imports/${product.id}`} className="group h-full flex flex-col">
      <div className="bg-white rounded-[28px] border border-[#E2E8F0] shadow-sm overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-xl h-full">

        {/* Image Section */}
        <div className="relative w-full pb-[85%] overflow-hidden flex-shrink-0 bg-gray-50">
          <img
            src={imageUrl}
            alt={product.name}
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {/* Category Badge */}
          <div className="absolute bottom-4 left-4">
            <span className="bg-[#9BD4FF] text-[#0F172A] text-[17px] font-semibold px-5 py-2 rounded-[14px]">
              {product.categoryLabel || 'Furniture'}
            </span>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-6 flex flex-col flex-1">

          {/* Rating Row */}
          <div className="flex items-center gap-2 mb-3">
            <Star size={24} className="fill-[#FFB800] text-[#FFB800] shrink-0" />
            <span className="text-[19px] font-medium text-[#0F172A] leading-none">{product.rating || '4.4'}</span>
            <span className="text-[19px] font-medium text-[#64748B] leading-none pt-0.5">({reviewsLabel})</span>
          </div>

          {/* Product Name */}
          <h3 className="text-[24px] font-[500] text-[#0F172A] leading-[1.3] line-clamp-2 mb-5 group-hover:text-[#0070FF] transition-colors">
            {product.name}
          </h3>

          {/* Price Row */}
          <div className="flex items-center gap-2.5 mt-auto pt-1">
            <span className="text-[28px] font-semibold text-[#0F172A] leading-none">£{product.price.toFixed(2)}</span>
            <span className="text-[#CBD5E1] font-light text-[26px] relative -top-[2px] mx-1 leading-none select-none">|</span>
            <div className="flex items-center gap-1.5">
              <HandCoins size={24} className="text-[#10B981] flex-shrink-0" strokeWidth={2.5} />
              <span className="text-[19px] font-semibold text-[#10B981] leading-none mt-0.5">£{product.profitPerUnit.toFixed(2)}</span>
              <span className="text-[15px] text-[#94A3B8] font-medium ml-0.5 leading-none mt-1">Per unit</span>
            </div>
          </div>

        </div>

      </div>
    </Link>
  );
}