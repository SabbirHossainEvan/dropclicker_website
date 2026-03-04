'use client';

export default function ImportCategoryBar({ categories, activeCategory, onSelect }) {
  return (
    <div className="mb-8">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Category</h2>
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onSelect(cat.id)}
            className="relative w-36 h-28 rounded-2xl overflow-hidden flex-shrink-0 group transition-all"
          >
            <img 
              src={cat.image} 
              className="absolute inset-0 w-full h-full object-cover transition-transform group-hover:scale-110" 
              alt={cat.label} 
            />
            {/* Overlay: becomes lighter when active */}
            <div className={`absolute inset-0 transition-opacity ${activeCategory === cat.id ? 'bg-black/20' : 'bg-black/45 group-hover:bg-black/30'}`} />
            
            <span className="absolute bottom-3 left-3 text-white text-xs font-bold text-left leading-tight drop-shadow-md">
              {cat.label}
            </span>
            
            {/* Active Indicator Ring */}
            {activeCategory === cat.id && (
              <div className="absolute inset-0 border-2 border-blue-500 rounded-2xl" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}