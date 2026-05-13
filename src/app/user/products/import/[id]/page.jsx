'use client';
/* eslint-disable @next/next/no-img-element */

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
  ChevronUp,
  Loader2,
  Plus,
  RefreshCcw,
  Share2,
  ShieldCheck,
  Star,
  Truck,
} from 'lucide-react';
import { fetchProductById, fetchRelatedProducts } from '@/services/userProductsService';

const fallbackImage = '/newSection/Rectangle 34624309.png';
const fallbackGallery = [
  '/newSection/Rectangle 34624309.png',
  '/image/b6fbbebf47948751d56da3bf87674f505e5eccd5.jpg',
  '/image/b6fbbebf47948751d56da3bf87674f505e5eccd5 (1).jpg',
  '/image/b6fbbebf47948751d56da3bf87674f505e5eccd5 (2).jpg',
];

const perks = [
  {
    icon: Truck,
    title: 'Fast Shipping',
    description: 'Get your orders delivered quickly and reliably',
    iconClassName: 'bg-[#edf9f1] text-[#2fab66]',
  },
  {
    icon: ShieldCheck,
    title: 'Quality Assured',
    description: 'Every product is carefully checked to meet high standards.',
    iconClassName: 'bg-[#fff5e8] text-[#f0a021]',
  },
  {
    icon: RefreshCcw,
    title: 'Easy Returns',
    description: 'Quick and easy return process, no stress involved.',
    iconClassName: 'bg-[#edf5ff] text-[#4d8ff7]',
  },
];

const detailSections = {
  features: [
    'USB-A and USB-C ports on armrests for convenient charging',
    'Two cup holders enhance relaxation with drinks within reach',
    'High-density foam cushions deliver a soft and supportive seat',
    'Resilient spring support helps maintain comfort over time',
    'Easy-care upholstery keeps the product looking fresh',
    'Stable frame design supports everyday living room use',
  ],
  specifications: [
    'Colour: Grey',
    'Materials: Polyester, Foam, Wood, Steel, Plastic',
    'Overall Size: 213W x 82D x 90H cm',
    'Seat Size: 180W x 54D x 46.5H cm',
    'Weight Capacity: 360 kg',
    'Assembly: Required',
  ],
  packageItems: ['1 x Sofa', '1 x Manual'],
};

function formatReviews(reviews) {
  if (!reviews) return '124';
  if (reviews >= 1000) return `${(reviews / 1000).toFixed(reviews >= 10000 ? 0 : 1)}k`;
  return String(reviews);
}

function renderStars(rating) {
  const roundedRating = Math.round(rating || 4.8);
  return Array.from({ length: 5 }, (_, index) => (
    <Star
      key={index}
      size={18}
      className={
        index < roundedRating ? 'fill-[#ffb81c] text-[#ffb81c]' : 'fill-[#d8dde7] text-[#d8dde7]'
      }
    />
  ));
}

function getGalleryImages(product) {
  const productImages = product.images?.filter(Boolean) || [];
  const uniqueImages = [...new Set(productImages)];

  if (uniqueImages.length >= 2) {
    return uniqueImages;
  }

  const primaryImage = product.image || uniqueImages[0] || fallbackImage;
  return [primaryImage, ...fallbackGallery.filter((image) => image !== primaryImage)].slice(0, 4);
}

function RelatedProductCard({ product }) {
  const router = useRouter();
  const reviewsLabel = formatReviews(product.reviews);

  return (
    <div className="flex h-full flex-col rounded-[20px] border border-[#dfe5ef] bg-white p-3 shadow-[0_10px_24px_rgba(31,41,55,0.06)]">
      <Link href={`/user/products/${product.id}`} className="group block">
        <div className="relative aspect-[1.08/1] overflow-hidden rounded-[16px] bg-[#f4f6fb]">
          <Image
            src={fallbackImage}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, 220px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <span className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1 text-[11px] font-medium text-[#403530] shadow-sm">
            {product.categoryLabel || 'Furniture'}
          </span>
        </div>
      </Link>

      <div className="mt-3 flex items-center gap-1.5 text-[12px] text-[#746b64]">
        <Star size={13} className="fill-[#ffb81c] text-[#ffb81c]" />
        <span className="font-medium">{product.rating || '4.4'}</span>
        <span>({reviewsLabel})</span>
      </div>

      <Link
        href={`/user/products/${product.id}`}
        className="mt-2 line-clamp-2 text-[15px] leading-[1.3] text-[#302b27] transition-colors hover:text-[#6f48c8]"
      >
        {product.name}
      </Link>

      <div className="mt-3 flex items-center gap-2">
        <span className="text-[15px] font-semibold text-[#201b17]">£{product.price.toFixed(2)}</span>
        <div className="flex items-center gap-1 text-[#50b6c8]">
          <RefreshCcw size={12} />
          <span className="text-[12px] font-medium">£{product.profitPerUnit.toFixed(2)}</span>
          <span className="text-[10px] text-[#a19b91]">Per unit</span>
        </div>
      </div>

      <button
        type="button"
        onClick={() => router.push(`/user/products/import/${product.id}`)}
        className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-[10px] bg-[#6f48c8] px-4 py-2.5 text-[12px] font-semibold text-white transition-colors hover:bg-[#613cb8]"
      >
        <Plus size={13} />
        Import Product
      </button>
    </div>
  );
}

export default function ProductImportPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('description');
  const [isImporting, setIsImporting] = useState(false);

  useEffect(() => {
    let isMounted = true;

    Promise.all([fetchProductById(id), fetchRelatedProducts(id)]).then(([foundProduct, related]) => {
      if (!isMounted) return;
      setProduct(foundProduct);
      setRelatedProducts(related.slice(0, 8));
      setActiveImageIndex(0);
    });

    return () => {
      isMounted = false;
    };
  }, [id]);

  if (!product) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#6f48c8]" />
      </div>
    );
  }

  const gallery = getGalleryImages(product);
  const activeImage = gallery[activeImageIndex] || product.image || fallbackImage;
  const breadcrumb = product.breadcrumb?.length ? product.breadcrumb : ['Home Goods', 'Furniture'];

  const handleImport = () => {
    setIsImporting(true);
    window.setTimeout(() => setIsImporting(false), 1000);
  };

  return (
    <div className="min-h-screen bg-[#f7f8fc]">
      <div className="mx-auto w-full max-w-[1400px] px-4 py-6 lg:px-6">
        <div className="rounded-[24px] border border-[#dde6f2] bg-[#f5f9ff] p-5 shadow-[0_18px_44px_rgba(32,41,64,0.06)] lg:p-7">
          <h1 className="text-[24px] font-semibold leading-tight text-[#16181d] lg:text-[34px]">
            {product.name}
          </h1>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-[12px] font-medium text-[#4a8ef0]">
            <span className="rounded-full bg-[#e8f1ff] px-3 py-1.5">{breadcrumb[0]}</span>
            <span className="text-[#8ea8d6]">{'>'}</span>
            <span className="rounded-full bg-[#e8f1ff] px-3 py-1.5">
              {breadcrumb[1] || product.categoryLabel || 'Furniture'}
            </span>
          </div>

          <div className="mt-6 flex flex-col gap-6 xl:flex-row">
            <div className="w-full xl:max-w-[380px]">
              <div className="aspect-[1.18/1] overflow-hidden rounded-[18px] border border-[#d9e4f1] bg-white">
                <img src={activeImage} alt={product.name} className="h-full w-full object-cover" />
              </div>
              <div className="mt-3 flex gap-3">
                {gallery.slice(0, 4).map((image, index) => (
                  <button
                    key={`${image}-${index}`}
                    type="button"
                    onClick={() => setActiveImageIndex(index)}
                    className={`relative h-[82px] w-[82px] overflow-hidden rounded-[14px] border-2 bg-white p-1 transition-all ${
                      activeImageIndex === index
                        ? 'border-[#4a8ef0] shadow-[0_8px_20px_rgba(74,142,240,0.24)]'
                        : 'border-[#d9e4f1]'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="h-full w-full rounded-[10px] object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="min-w-0 flex-1">
              <div className="text-[30px] font-semibold leading-none text-[#1f2329]">
                £{product.price.toFixed(2)}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3 text-[#394150]">
                <div className="flex items-center gap-1">{renderStars(product.rating)}</div>
                <span className="text-[15px] font-medium">
                  {product.rating || 4.8} ({formatReviews(product.reviews)})
                </span>
              </div>

              <div className="mt-6 flex max-w-[360px] items-center justify-between rounded-[14px] bg-[#dff5e8] px-4 py-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#eefbf3] text-[#1d9e60]">
                    <ChevronUp size={20} />
                  </div>
                  <div>
                    <div className="text-[14px] font-semibold text-[#138853]">Your Profit</div>
                    <div className="text-[12px] text-[#37a96f]">Margin: {product.marginPercent || 4}%</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[24px] font-semibold leading-none text-[#138853]">
                    £{product.profitPerUnit.toFixed(2)}
                  </div>
                  <div className="mt-1 text-[12px] text-[#37a96f]">Per unit</div>
                </div>
              </div>

              <div className="mt-6 flex max-w-[360px] items-center gap-3">
                <button
                  type="button"
                  className="flex h-[44px] items-center justify-center rounded-[10px] border border-[#d6dde9] bg-white px-4 text-[14px] font-medium text-[#31353d] transition-colors hover:bg-[#f6f8fc]"
                >
                  <Share2 size={16} className="mr-2" />
                  Share
                </button>
                <button
                  type="button"
                  onClick={handleImport}
                  className="flex flex-1 items-center justify-center gap-2 rounded-[10px] bg-[#6f48c8] px-5 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#613cb8]"
                >
                  {isImporting ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <>
                      <Plus size={16} />
                      Import to My Store
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="w-full rounded-[18px] border border-[#dde4ee] bg-white p-5 shadow-[0_10px_28px_rgba(31,41,55,0.05)] xl:max-w-[295px]">
              <div className="space-y-5">
                {perks.map((perk) => (
                  <div key={perk.title} className="flex gap-3">
                    <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${perk.iconClassName}`}>
                      <perk.icon size={18} />
                    </div>
                    <div className="text-[13px] leading-[1.45] text-[#455062]">
                      <div className="font-semibold text-[#20252d]">{perk.title}</div>
                      <div>{perk.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 rounded-[24px] border border-[#dde6f2] bg-[#f5f9ff] p-5 shadow-[0_18px_44px_rgba(32,41,64,0.06)] lg:p-7">
          <div className="flex gap-8 border-b border-[#d9e4f1] text-[15px]">
            {[
              { id: 'description', label: 'Description' },
              { id: 'related', label: 'You May Also Like' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`pb-4 transition-colors ${
                  activeTab === tab.id
                    ? 'font-semibold text-[#1f2329]'
                    : 'font-medium text-[#7a8798] hover:text-[#1f2329]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === 'description' ? (
            <div className="pt-5 text-[13px] leading-[1.65] text-[#20252d]">
              <p>{product.description}</p>
              <div className="mt-4">
                <div className="font-semibold">Features:</div>
                <ul className="mt-1 space-y-1">
                  {detailSections.features.map((item) => (
                    <li key={item}>- {item}</li>
                  ))}
                </ul>
              </div>
              <div className="mt-4">
                <div className="font-semibold">Specification:</div>
                <ul className="mt-1 space-y-1">
                  {detailSections.specifications.map((item) => (
                    <li key={item}>- {item}</li>
                  ))}
                </ul>
              </div>
              <div className="mt-4">
                <div className="font-semibold">Package Includes:</div>
                <ul className="mt-1 space-y-1">
                  {detailSections.packageItems.map((item) => (
                    <li key={item}>- {item}</li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 pt-5 sm:grid-cols-2 xl:grid-cols-4">
              {relatedProducts.map((relatedProduct) => (
                <RelatedProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
