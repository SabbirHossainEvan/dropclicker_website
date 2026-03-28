'use client';
import * as Icons from 'lucide-react';

const CATEGORIES = [
  { id: 'all', label: 'All Categories', icon: 'ShoppingCart' },
  { id: 'toys', label: 'Toys & Hobbies', icon: 'Gamepad2' },
  { id: 'home-garden', label: 'Home & Garden', icon: 'Home' },
  { id: 'tools', label: 'Tools', icon: 'Wrench' },
  { id: 'outdoors', label: 'Outdoors', icon: 'Umbrella' },
  { id: 'sports', label: 'Sports & Fitness', icon: 'CircleDot' },
  { id: 'pets', label: 'Pets', icon: 'PawPrint' },
  { id: 'electronics', label: 'Electronics', icon: 'Smartphone' },
  { id: 'clothing', label: 'Clothing', icon: 'Shirt' },
  { id: 'beauty', label: 'Beauty & Care', icon: 'Sparkles' },
  { id: 'automotive', label: 'Automotive', icon: 'Car' },
  { id: 'other', label: 'Other', icon: 'Package' },
];

export default function ImportCategoryBar({ activeCategory, onSelect }) {
  return (
    <div className="w-full pt-5 pb-4">
      <h2 className="text-xl font-bold text-gray-900 mb-4 px-4 lg:px-6">Category</h2>
      <div className="grid grid-cols-6 lg:grid-cols-12 gap-2 px-4 lg:px-6">
        {CATEGORIES.map(cat => {
          const Icon = Icons[cat.icon] || Icons.Package;
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => onSelect(cat.id)}
              className="flex flex-col items-center gap-1.5 group"
            >
              <div className={`w-full aspect-square max-w-[52px] mx-auto rounded-full flex items-center justify-center transition-all duration-200
                ${isActive ? 'bg-blue-100 ring-2 ring-blue-400' : 'bg-gray-100 group-hover:bg-gray-200'}`}
              >
                <Icon
                  size={20}
                  strokeWidth={1.5}
                  className={isActive ? 'text-blue-600' : 'text-gray-500'}
                />
              </div>
              <span className={`text-[10px] text-center leading-tight w-full truncate px-0.5
                ${isActive ? 'font-semibold text-blue-600' : 'font-normal text-gray-500'}`}
              >
                {cat.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}