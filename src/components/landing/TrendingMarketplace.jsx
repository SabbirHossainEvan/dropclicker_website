'use client';

import React from 'react';
import ImportProductCard from '../user-dashboard/user-imports/ImportProductCard';

/**
 * TrendingMarketplace Component
 * Maps 12 products in a 4-column grid layout with a standardized background grid.
 * Integrates directly with the pre-built ImportProductCard component.
 */
const products = [
  { id: 1,  image: "/images/sofa.jpg", categoryLabel: "Furniture", rating: 4.4, reviews: 22000, name: "2 Seater Sofa with USB Ports & Cup Holders", price: 99.00, profitPerUnit: 19.00 },
  { id: 2,  image: "/images/sofa.jpg", categoryLabel: "Furniture", rating: 4.4, reviews: 22000, name: "2 Seater Sofa with USB Ports & Cup Holders", price: 99.00, profitPerUnit: 19.00 },
  { id: 3,  image: "/images/sofa.jpg", categoryLabel: "Furniture", rating: 4.4, reviews: 22000, name: "2 Seater Sofa with USB Ports & Cup Holders", price: 99.00, profitPerUnit: 19.00 },
  { id: 4,  image: "/images/sofa.jpg", categoryLabel: "Furniture", rating: 4.4, reviews: 22000, name: "2 Seater Sofa with USB Ports & Cup Holders", price: 99.00, profitPerUnit: 19.00 },
  { id: 5,  image: "/images/sofa.jpg", categoryLabel: "Furniture", rating: 4.4, reviews: 22000, name: "2 Seater Sofa with USB Ports & Cup Holders", price: 99.00, profitPerUnit: 19.00 },
  { id: 6,  image: "/images/sofa.jpg", categoryLabel: "Furniture", rating: 4.4, reviews: 22000, name: "2 Seater Sofa with USB Ports & Cup Holders", price: 99.00, profitPerUnit: 19.00 },
  { id: 7,  image: "/images/sofa.jpg", categoryLabel: "Furniture", rating: 4.4, reviews: 22000, name: "2 Seater Sofa with USB Ports & Cup Holders", price: 99.00, profitPerUnit: 19.00 },
  { id: 8,  image: "/images/sofa.jpg", categoryLabel: "Furniture", rating: 4.4, reviews: 22000, name: "2 Seater Sofa with USB Ports & Cup Holders", price: 99.00, profitPerUnit: 19.00 },
  { id: 9,  image: "/images/sofa.jpg", categoryLabel: "Furniture", rating: 4.4, reviews: 22000, name: "2 Seater Sofa with USB Ports & Cup Holders", price: 99.00, profitPerUnit: 19.00 },
  { id: 10, image: "/images/sofa.jpg", categoryLabel: "Furniture", rating: 4.4, reviews: 22000, name: "2 Seater Sofa with USB Ports & Cup Holders", price: 99.00, profitPerUnit: 19.00 },
  { id: 11, image: "/images/sofa.jpg", categoryLabel: "Furniture", rating: 4.4, reviews: 22000, name: "2 Seater Sofa with USB Ports & Cup Holders", price: 99.00, profitPerUnit: 19.00 },
  { id: 12, image: "/images/sofa.jpg", categoryLabel: "Furniture", rating: 4.4, reviews: 22000, name: "2 Seater Sofa with USB Ports & Cup Holders", price: 99.00, profitPerUnit: 19.00 }
];

export default function TrendingMarketplace() {
  return (
    <section className="relative w-full overflow-hidden bg-white py-16">

      {/* LAYER 0: BACKGROUND GRID — Standardized to match other sections */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div 
          className="w-full h-full grid" 
          style={{
            gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))',
            gridTemplateRows: 'repeat(auto-fill, minmax(110px, 1fr))'
          }}
        >
          {[...Array(150)].map((_, i) => (
            <div key={i} className="border-r border-b border-gray-200" />
          ))}
        </div>
      </div>

      {/* LAYER 1: CONTENT CONTENT */}
      <div className="relative z-10 w-full flex flex-col items-center">
        
        {/* SECTION HEADER */}
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Trending Marketplace
          </h2>
          <p className="text-sm text-gray-500">
            Browse products ready to import.
          </p>
        </div>

        {/* PRODUCT GRID — 4-column layout */}
        <div className="max-w-7xl w-full mx-auto px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {products.map((product) => (
            <ImportProductCard 
              key={product.id} 
              product={product} 
              onShare={() => {
                // Placeholder for future share functionality
              }} 
            />
          ))}
        </div>

      </div>
    </section>
  );
}