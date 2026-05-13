'use client';

import Image from 'next/image';
import { Star, RefreshCw, Plus } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const fallbackImage = '/newSection/Rectangle 34624309.png';

export default function ProductCard({ product }) {
  const router = useRouter();
  const reviewsLabel = product.reviews >= 1000
    ? `${(product.reviews / 1000).toFixed(0)}k`
    : product.reviews || '22k';

  return (
    <Link href={`/user/products/${product.id}`} className="group flex h-full flex-col">
      <div className="flex h-full flex-col overflow-hidden rounded-[18px] border border-[#e8e0d4] bg-white p-[10px] shadow-[0_8px_18px_rgba(98,77,50,0.05)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_30px_rgba(98,77,50,0.08)]">
        <div className="relative overflow-hidden rounded-[16px]">
          <div className="relative aspect-[1.08/1] w-full">
            <Image
              src={fallbackImage}
              alt={product.name}
              fill
              sizes="(max-width: 1024px) 45vw, 240px"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
          <span className="absolute bottom-2.5 left-2.5 rounded-full bg-white px-3 py-1 text-[12px] font-medium text-[#3b332c] shadow-sm">
            {product.categoryLabel || 'Furniture'}
          </span>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Star size={13} className="fill-[#ffbf29] text-[#ffbf29]" />
            <span className="text-[12px] font-medium text-[#6f665d]">
              {product.rating || '4.4'} ({reviewsLabel})
            </span>
          </div>
          {product.isNew ? (
            <span className="rounded-full border border-[#e7ddd1] px-2 py-0.5 text-[10px] text-[#8a8379]">
              New
            </span>
          ) : null}
        </div>

        <h3 className="mt-2 line-clamp-2 text-[15px] leading-[1.25] text-[#302b27]">
          {product.name}
        </h3>

        <div className="mt-2 flex items-center gap-2">
          <span className="text-[15px] font-semibold text-[#2a2521]">
            {'\u00A3'}
            {product.price.toFixed(2)}
          </span>
          <div className="flex items-center gap-1">
            <RefreshCw size={12} className="text-[#45b8c9]" />
            <span className="text-[12px] font-medium text-[#45b8c9]">
              {'\u00A3'}
              {product.profitPerUnit.toFixed(2)}
            </span>
            <span className="text-[10px] text-[#a19b91]">Per unit</span>
          </div>
        </div>

        <button
          onClick={(e) => {
            e.preventDefault();
            router.push(`/user/products/import/${product.id}`);
          }}
          className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-[10px] bg-[#6f48c8] px-4 py-2.5 text-[12px] font-semibold text-white transition-colors hover:bg-[#613cb8]"
        >
          <Plus size={13} />
          Import Product
        </button>
      </div>
    </Link>
  );
}
