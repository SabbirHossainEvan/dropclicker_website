'use client';

import Image from 'next/image';
import { ArrowRight, Box, BrainCircuit, ChartNoAxesCombined } from 'lucide-react';

const GRID_BG = {
  backgroundImage: `
    linear-gradient(to right, rgba(221, 231, 247, 0.72) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(221, 231, 247, 0.72) 1px, transparent 1px)
  `,
  backgroundSize: '84px 84px',
};

const cards = [
  {
    icon: ChartNoAxesCombined,
    title: 'Real-Time Analytics',
    description:
      'Monitor performance as it happens. Instantly access live metrics to make faster, smarter decisions across your business.',
    image: '/123.png',
    imageAlt: 'Analytics product card preview',
    containerClassName: 'lg:col-span-4',
    imageWrapClassName: 'max-w-[360px] pt-8 lg:pt-10',
    imageClassName: 'object-contain',
  },
  {
    icon: BrainCircuit,
    title: 'Smart AI-Powered Insights',
    description:
      'Our integrated AI tools automate trend detection, generate optimized descriptions, and set profitable pricing effortlessly.',
    image: '/dashboard-mockup.png',
    imageAlt: 'AI store builder dashboard preview',
    containerClassName: 'lg:col-span-8',
    imageWrapClassName: 'max-w-[760px] pt-6 lg:pt-8',
    imageClassName: 'object-contain',
    accentImage: '/image2.png',
  },
];

export default function HowItWorks() {
  return (
    <section
      className="relative w-full overflow-hidden bg-[#f7f1e6] py-16 lg:py-20"
      id="how-it-works"
    >
      <div className="absolute inset-0 opacity-70" style={GRID_BG} />

      <div className="relative z-10 mx-auto max-w-[1320px] px-6">
        <div className="mx-auto mb-10 max-w-[760px] text-center animate-fade-up lg:mb-12">
          <div className="mx-auto mb-6 inline-flex rounded-full border border-[#ddd3c4] bg-white px-4 py-1.5 text-[12px] font-medium text-[#6f655c] shadow-sm">
            How It Works
          </div>
          <h2 className="text-[32px] font-semibold leading-[1.02] tracking-[-0.04em] text-[#2d2824] lg:text-[52px]">
            How does DropClicker work?
          </h2>
          <p className="mx-auto mt-4 max-w-[680px] text-[14px] leading-[1.55] text-[#7a736b] lg:text-[16px]">
            Connect your store, import products from verified UK suppliers, and let our
            system handle orders, tracking, and inventory automatically.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {cards.map((card, index) => {
            const Icon = card.icon;

            return (
              <article
                key={card.title}
                className={`group animate-fade-up overflow-hidden rounded-[24px] border border-white/80 bg-[linear-gradient(180deg,#ffffff_0%,#f7f3ec_100%)] p-4 shadow-[0_16px_40px_rgba(95,74,44,0.08)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_22px_56px_rgba(95,74,44,0.12)] lg:p-5 ${card.containerClassName}`}
                style={{ animationDelay: `${0.12 + index * 0.12}s` }}
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] border border-[#ebe4d9] bg-white text-[#3a332c] shadow-sm">
                    <Icon size={18} strokeWidth={2.2} />
                  </div>
                  <div>
                    <h3 className="text-[20px] font-semibold tracking-[-0.03em] text-[#27211d] lg:text-[22px]">
                      {card.title}
                    </h3>
                    <p className="mt-2 max-w-[640px] text-[13px] leading-[1.5] text-[#7b746b] lg:text-[14px]">
                      {card.description}
                    </p>
                  </div>
                </div>

                <div className={`relative mx-auto w-full ${card.imageWrapClassName}`}>
                  <div className="relative overflow-hidden rounded-[18px] border border-[#efe6da] bg-white/85 p-1.5 shadow-[0_10px_26px_rgba(112,84,49,0.08)]">
                    <div className="relative aspect-[1.55/1] w-full">
                      <Image
                        src={card.image}
                        alt={card.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className={`${card.imageClassName} transition-transform duration-500 group-hover:scale-[1.02]`}
                      />
                    </div>
                  </div>

                  {card.accentImage ? (
                    <Image
                      src={card.accentImage}
                      alt="Decorative accent"
                      width={132}
                      height={132}
                      className="animate-gentle-float absolute bottom-0 right-0 hidden h-auto w-[108px] translate-x-4 translate-y-4 object-contain lg:block"
                    />
                  ) : null}
                </div>
              </article>
            );
          })}

          <article className="group animate-fade-up overflow-hidden rounded-[24px] border border-white/80 bg-[linear-gradient(180deg,#ffffff_0%,#f7f3ec_100%)] p-4 shadow-[0_16px_40px_rgba(95,74,44,0.08)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_22px_56px_rgba(95,74,44,0.12)] lg:col-span-12 lg:p-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] border border-[#ebe4d9] bg-white text-[#3a332c] shadow-sm">
                  <Box size={18} strokeWidth={2.2} />
                </div>
                <div>
                  <h3 className="text-[20px] font-semibold tracking-[-0.03em] text-[#27211d] lg:text-[22px]">
                    Manage Everything from One Dashboard
                  </h3>
                  <p className="mt-2 max-w-[840px] text-[13px] leading-[1.5] text-[#7b746b] lg:text-[14px]">
                    Stop wasting hours on manual tasks. Import high-margin products instantly,
                    sync your stock automatically, and let our system fulfill your orders while
                    you grow your brand.
                  </p>
                </div>
              </div>

              <div className="hidden text-[#f6a53d] lg:block">
                <ArrowRight size={26} strokeWidth={2.2} className="-rotate-45" />
              </div>
            </div>

            <div className="mt-5 overflow-hidden rounded-[18px] border border-[#efe6da] bg-white/90 p-2.5 shadow-[0_10px_26px_rgba(112,84,49,0.08)] lg:mt-6">
              <div className="relative mx-auto aspect-[2.6/1] w-full max-w-[920px]">
                <Image
                  src="/oneDashboard.png"
                  alt="Orders and management dashboard"
                  fill
                  sizes="(max-width: 1024px) 100vw, 85vw"
                  className="object-contain transition-transform duration-500 group-hover:scale-[1.01]"
                />
              </div>
            </div>
          </article>
        </div>

        <div className="mt-8 flex justify-center lg:mt-10">
          <button className="group inline-flex items-center gap-2 rounded-[14px] bg-[#7a4fda] px-6 py-3 text-[13px] font-semibold uppercase tracking-[0.03em] text-white shadow-[0_14px_26px_rgba(122,79,218,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#6d44cb] hover:shadow-[0_20px_36px_rgba(122,79,218,0.26)]">
            Get Started
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  );
}
