'use client';

import Image from 'next/image';
import { ArrowRight, PackagePlus, Rocket, Store } from 'lucide-react';

const GRID_BG = {
  backgroundImage: `
    linear-gradient(to right, rgba(223, 232, 248, 0.7) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(223, 232, 248, 0.7) 1px, transparent 1px)
  `,
  backgroundSize: '84px 84px',
};

const steps = [
  {
    icon: Store,
    title: 'Connect Store',
    description: 'Link your Shopify store in seconds with our secure integration.',
    image: '/newSection/add-product-connect.png',
    imageAlt: 'Connect your store screen',
  },
  {
    icon: PackagePlus,
    title: 'Pick Products',
    description: 'Choose from thousands of UK-stocked products and import with one click.',
    image: '/newSection/add-product-pick.png',
    imageAlt: 'Pick products preview',
  },
  {
    icon: Rocket,
    title: 'Start Selling',
    description: 'Orders are fulfilled automatically. Focus on growing your brand.',
    cta: 'Get Started',
    image: '/newSection/add-product-sell.png',
    imageAlt: 'Start selling dashboard preview',
  },
];

export default function StartSellingSteps() {
  return (
    <section className="relative overflow-hidden bg-white py-20 lg:py-24">
      <div className="absolute inset-0 opacity-80" style={GRID_BG} />
      <div className="animate-soft-glow absolute left-1/2 top-24 h-24 w-[30%] -translate-x-1/2 rounded-full bg-[#e8f0ff] blur-3xl" />

      <div className="relative z-10 mx-auto max-w-[1600px] px-6">
        <div className="mx-auto mb-12 max-w-[760px] text-center animate-fade-up">
          <h2 className="text-[36px] font-semibold leading-tight tracking-[-0.04em] text-[#171717] lg:text-[58px]">
            Start Selling in 3 Easy Steps
          </h2>
          <p className="mx-auto mt-4 max-w-[760px] text-[17px] leading-[1.55] text-[#7d7d7d] lg:text-[21px]">
            Our mission is to create innovative and reliable WordPress solutions that
            help websites reach their full potential.
          </p>
        </div>

        <div className="space-y-6">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <article
                key={step.title}
                className="group animate-fade-up grid items-center gap-8 rounded-[28px] bg-[#f8f2e8]/96 p-4 shadow-[0_12px_40px_rgba(97,71,39,0.06)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_18px_54px_rgba(97,71,39,0.1)] lg:grid-cols-[1.12fr_0.88fr] lg:gap-10 lg:p-6"
                style={{ animationDelay: `${0.1 + index * 0.12}s` }}
              >
                <div className="px-4 py-4 lg:px-5 lg:py-5">
                  <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#7f52da] text-white shadow-[0_8px_18px_rgba(127,82,218,0.24)] transition-transform duration-300 group-hover:scale-105">
                    <Icon size={18} strokeWidth={2.5} />
                  </div>

                  <h3 className="text-[30px] font-semibold tracking-[-0.03em] text-[#2b2622] lg:text-[42px]">
                    {step.title}
                  </h3>
                  <p className="mt-4 max-w-[470px] text-[18px] leading-[1.45] text-[#71695e] lg:text-[28px] lg:leading-[1.32]">
                    {step.description}
                  </p>

                  {step.cta ? (
                    <button className="group mt-7 inline-flex items-center gap-2 rounded-[14px] bg-[#7a4fda] px-6 py-3 text-[14px] font-semibold uppercase tracking-[0.03em] text-white shadow-[0_10px_24px_rgba(122,79,218,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#6d44cb] hover:shadow-[0_18px_34px_rgba(122,79,218,0.24)]">
                      {step.cta}
                      <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" />
                    </button>
                  ) : null}
                </div>

                <div className="mx-auto w-full max-w-[520px] overflow-hidden rounded-[20px] p-3 transition-transform duration-500 hover:scale-[1.02]">
                  <div className="relative aspect-[1.75/1] w-full">
                    <Image
                      src={step.image}
                      alt={step.imageAlt}
                      fill
                      sizes="(max-width: 824px) 90vw, 42vw"
                      className="animate-gentle-float object-contain"
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
