'use client';

import Image from 'next/image';

const GRID_BG = {
  backgroundImage: `
    linear-gradient(to right, rgba(223, 214, 198, 0.52) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(223, 214, 198, 0.52) 1px, transparent 1px)
  `,
  backgroundSize: '112px 112px',
};

export default function TrendingMarketplace() {
  return (
    <section className="relative overflow-hidden bg-[#f8f2e8] py-16 sm:py-18 lg:py-20">
      <div className="absolute inset-0 opacity-55" style={GRID_BG} />
      <div className="animate-soft-glow absolute left-[18%] top-18 h-24 w-28 rounded-full bg-white/55 blur-3xl" />
      <div className="animate-soft-glow animation-delay-300 absolute right-[14%] top-14 h-28 w-36 rounded-full bg-[#e8dcff] blur-3xl" />

      <div className="relative z-10 mx-auto max-w-[1600px] px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[760px] text-center">
          <h2 className="animate-fade-up text-[34px] font-semibold tracking-[-0.045em] text-[#322d29] sm:text-[44px] lg:text-[52px]">
            Trending Marketplace
          </h2>
          <p className="animate-fade-up animation-delay-150 mx-auto mt-3 max-w-[420px] text-[18px] leading-[1.55] text-[#6f665d] sm:text-[21px]">
            Browse products ready to import.
          </p>
        </div>

        <div className="animate-fade-up animation-delay-300 relative mx-auto mt-10 max-w-[1080px]">
          <div className="absolute -inset-5 rounded-[36px] bg-[radial-gradient(circle_at_top,rgba(124,94,214,0.08),transparent_65%)] blur-2xl" />

          <div className="relative overflow-hidden rounded-[24px] border border-[#e8dece] bg-white/50 p-2 shadow-[0_24px_60px_rgba(98,77,50,0.10)]">
            <Image
              src="/trendingMarketplace.png"
              alt="Trending marketplace dashboard preview"
              width={3840}
              height={3371}
              sizes="(max-width: 1200px) 94vw, 1080px"
              className="h-auto w-full rounded-[18px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
