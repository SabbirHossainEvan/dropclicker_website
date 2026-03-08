'use client';

const brands = [
  { name: 'Snowflake', symbol: '✳' }, { name: 'hues', symbol: '◉' },
  { name: 'Cactus', symbol: '⊕' }, { name: 'vision', symbol: '◎' },
  { name: 'Greenish', symbol: '❧' }, { name: 'Cloud', symbol: '◈' },
  { name: 'Proline', symbol: '⚡' }, { name: 'Leafe', symbol: '❦' },
];

export default function BrandLogosBar() {
  return (
    <div className="w-full border-y border-gray-100 bg-white py-10 overflow-hidden relative">
      <div className="flex">
        {/* Set 1 */}
        <div className="flex items-center animate-marquee whitespace-nowrap flex-shrink-0">
          {brands.map((brand, i) => (
            <div key={i} className="flex items-center gap-3 px-14 text-gray-400 hover:text-gray-900 transition-colors cursor-default select-none">
              <span className="text-2xl font-semibold">{brand.symbol}</span>
              <span className="text-xl font-black tracking-tighter">{brand.name}</span>
            </div>
          ))}
        </div>
        {/* Set 2 (Duplicate for seamless scroll) */}
        <div className="flex items-center animate-marquee whitespace-nowrap flex-shrink-0" aria-hidden="true">
          {brands.map((brand, i) => (
            <div key={i} className="flex items-center gap-3 px-14 text-gray-400 hover:text-gray-900 transition-colors cursor-default select-none">
              <span className="text-2xl font-semibold">{brand.symbol}</span>
              <span className="text-xl font-black tracking-tighter">{brand.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
