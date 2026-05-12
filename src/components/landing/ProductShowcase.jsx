'use client';

import Image from 'next/image';
import { useState } from 'react';

const GRID_BG = {
  backgroundImage: `
    linear-gradient(to right, rgba(223, 214, 198, 0.56) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(223, 214, 198, 0.56) 1px, transparent 1px)
  `,
  backgroundSize: '112px 112px',
};

const productViews = [
  {
    id: 'grey-room',
    title: 'Modern Nordic Sofa Bed - Grey, Living Room View',
    description:
      'Discover ultimate versatility and comfort. A stylish sofa by day, a cozy bed by night. Perfect for modern living.',
    image: '/newSection/Rectangle 34624304.png',
    thumbClassName: '',
    mainClassName: 'object-cover',
  },
  {
    id: 'grey-angle',
    title: 'Modern Nordic Sofa Bed - Grey, Angled View',
    description:
      'A spacious 3-seater look with a clean Nordic silhouette that fits beautifully into bright, modern interiors.',
    image: '/newSection/Rectangle 34624305.png',
    thumbClassName: '',
    mainClassName: 'object-cover',
  },
  {
    id: 'blue-room',
    title: 'Modern Nordic Sofa Bed - Blue, 3 Seater',
    description:
      'A cool-toned variant for airy spaces. Soft upholstery and minimal lines make it feel fresh and premium.',
    image: '/newSection/Rectangle 34624309.png',
    thumbClassName: '',
    mainClassName: 'object-cover',
  },
];

export default function ProductShowcase() {
  const [activeViewId, setActiveViewId] = useState(productViews[0].id);

  const activeView =
    productViews.find((view) => view.id === activeViewId) ?? productViews[0];

  return (
    <section className="relative overflow-hidden bg-[#f8f2e8] pb-20 pt-30 sm:pb-24 lg:pt-[124px]">
      <div className="absolute inset-0 opacity-70" style={GRID_BG} />
      <div className="animate-soft-glow absolute left-[18%] top-36 h-24 w-24 rounded-full bg-white/50 blur-3xl" />
      <div className="animate-soft-glow animation-delay-300 absolute right-[16%] top-28 h-28 w-36 rounded-full bg-[#ebe2ff] blur-3xl" />

      <div className="relative z-10 mx-auto max-w-[1600px] px-5 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-8">
          <div className="pt-6 lg:pt-12">
            <div className="animate-fade-up inline-flex items-center gap-2.5 rounded-full border border-[#d8cfc0] bg-white/85 px-4 py-2 shadow-[0_8px_18px_rgba(76,60,34,0.05)]">
              <span className="text-[25px] leading-none" aria-hidden="true">
                🇬🇧
              </span>
              <span className="text-[14px] font-medium text-[#27211d]">
                Exclusive UK Suppliers
              </span>
            </div>

            <h1 className="animate-fade-up animation-delay-150 mt-5 max-w-[620px] text-[42px] font-medium leading-[0.98] tracking-[-0.05em] text-[#322d29] sm:text-[56px] lg:text-[66px]">
              Meet the Modern
              <br />
              Nordic Sofa Bed -
              <br />
              Grey, 3 Seater
            </h1>

            <p className="animate-fade-up animation-delay-300 mt-4 max-w-[520px] text-[19px] leading-[1.5] text-[#766d63]">
              {activeView.description}
            </p>

            <button className="animate-fade-up animation-delay-400 mt-8 inline-flex h-[56px] w-full max-w-[520px] items-center justify-center rounded-[12px] bg-[#7550d8] px-8 text-[20px] font-semibold text-white shadow-[0_16px_30px_rgba(117,80,216,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#6947ca] hover:shadow-[0_22px_38px_rgba(117,80,216,0.28)]">
              Get yours Now
            </button>

            <div className="mt-10 border-t border-[#e6dccd]" />
          </div>

          <div className="animate-fade-up animation-delay-300 relative">
            <div className="relative overflow-hidden rounded-[16px] bg-white/50 shadow-[0_22px_50px_rgba(111,86,53,0.08)]">
              <div className="relative aspect-[1.26/1] w-full">
                <Image
                  src={activeView.image}
                  alt={activeView.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 92vw, 52vw"
                  className={`object-cover transition-all duration-500 ${activeView.mainClassName}`}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-9 flex gap-5 overflow-x-auto pb-2">
          {productViews.map((view, index) => {
            const isActive = activeViewId === view.id;

            return (
              <button
                key={view.id}
                type="button"
                onClick={() => setActiveViewId(view.id)}
                className={`animate-fade-up relative h-[160px] w-[176px] flex-shrink-0 overflow-hidden rounded-[18px] border-2 bg-white/60 transition-all duration-300 hover:-translate-y-1 ${
                  isActive
                    ? 'border-[#7550d8] shadow-[0_16px_34px_rgba(117,80,216,0.18)]'
                    : 'border-transparent hover:border-[#d5c9b8] hover:shadow-[0_16px_34px_rgba(111,86,53,0.10)]'
                }`}
                style={{ animationDelay: `${0.2 + index * 0.08}s` }}
                aria-pressed={isActive}
              >
                <Image
                  src={view.image}
                  alt={view.title}
                  fill
                  sizes="176px"
                  className={`object-cover transition-all duration-500 ${view.thumbClassName}`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
