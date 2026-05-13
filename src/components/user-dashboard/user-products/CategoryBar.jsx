'use client';

import * as Icons from 'lucide-react';

const CATEGORIES = [
  { id: 'all', label: 'All Categories', icon: 'ShoppingCart' },
  { id: 'toys', label: 'Toys & Hobbies', icon: 'Gamepad2' },
  { id: 'home-garden', label: 'Home & Garden', icon: 'Home' },
  { id: 'tools', label: 'Home\nImproveme\nnts & Tools', icon: 'Wrench' },
  { id: 'outdoors', label: 'Outdoors', icon: 'Umbrella' },
  { id: 'sports', label: 'Sports & Fitness', icon: 'CircleDot' },
  { id: 'pets', label: 'Pets', icon: 'PawPrint' },
  { id: 'electronics', label: 'Electron\nics &\nGadgets', icon: 'Smartphone' },
  { id: 'clothing', label: 'Clothing,\nShoes &\nJewelry', icon: 'Shirt' },
  { id: 'personal', label: 'Bec\nPersonal', icon: 'Ellipsis' },
];

export default function CategoryBar({ activeCategory, onSelect }) {
  return (
    <section className="rounded-[20px] border border-[#e7dfd2] bg-white px-4 py-5 shadow-[0_10px_24px_rgba(98,77,50,0.05)] sm:px-5">
      <h2 className="text-[31px] font-semibold tracking-[-0.04em] text-[#312c28]">
        Category
      </h2>

      <div className="mt-6 grid grid-cols-5 gap-x-2 gap-y-4 sm:grid-cols-6 lg:grid-cols-10">
        {CATEGORIES.map((cat) => {
          const Icon = Icons[cat.icon] || Icons.Package;
          const isActive = activeCategory === cat.id;

          return (
            <button
              key={cat.id}
              onClick={() => onSelect(cat.id)}
              className="group flex flex-col items-center gap-2 text-center"
            >
              <div
                className={`flex h-[38px] w-[38px] items-center justify-center rounded-full border transition-all ${
                  isActive
                    ? 'border-[#d8e6ff] bg-[#edf4ff] text-[#1757b5]'
                    : 'border-[#efebe3] bg-[#fbfaf7] text-[#49443f] group-hover:border-[#ddd2c2]'
                }`}
              >
                <Icon size={16} strokeWidth={1.8} />
              </div>

              <span
                className={`whitespace-pre-line text-[10px] leading-[1.2] ${
                  isActive ? 'font-semibold text-[#201d1a]' : 'text-[#5f5954]'
                }`}
              >
                {cat.label}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
