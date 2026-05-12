'use client';

import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

const brandPoints = [
  'Instant access to a huge network of sellers',
  'Automated order sync',
  'Your brand, handled with care',
];

const GRID_BG = {
  backgroundImage: `
    linear-gradient(to right, rgba(223, 209, 191, 0.58) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(223, 209, 191, 0.58) 1px, transparent 1px)
  `,
  backgroundSize: '112px 112px',
};

export default function DropshippingHub({ variant = 'default' }) {
  if (variant === 'brands') {
    return (
      <section className="relative overflow-hidden bg-[#f8f2e8] pb-18 pt-30 sm:pb-22 lg:pt-[124px]">
        <div className="absolute inset-0 opacity-75" style={GRID_BG} />
        <div className="animate-soft-glow absolute left-[14%] top-28 h-24 w-24 rounded-full bg-white/55 blur-3xl" />
        <div className="animate-soft-glow animation-delay-300 absolute right-[10%] top-20 h-28 w-36 rounded-full bg-[#efe3ff] blur-3xl" />

        <div className="relative z-10 mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-10 px-5 sm:px-6 lg:grid-cols-[0.94fr_1.06fr] lg:gap-8 lg:px-8">
          <div className="animate-fade-up relative">
            <div className="relative overflow-hidden rounded-[28px] shadow-[0_20px_48px_rgba(90,70,45,0.10)]">
              <Image
                src="/hub.png"
                alt="Brand partner success preview"
                width={1120}
                height={918}
                priority
                className="h-auto w-full object-cover"
              />
            </div>

            <div className="animate-fade-up animation-delay-300 absolute bottom-8 left-6 right-6 rounded-[22px] border border-white/35 bg-white/14 px-4 py-3 shadow-[0_20px_38px_rgba(21,33,55,0.12)] backdrop-blur-[14px] sm:left-8 sm:right-8 sm:px-5 sm:py-4">
              <Image
                src="/dropshippingHub.png"
                alt="Daily profit overlay"
                width={498}
                height={285}
                className="h-auto w-full object-contain"
              />
            </div>
          </div>

          <div className="max-w-[640px] lg:pl-4">
            <div className="animate-fade-up inline-flex rounded-full border border-[#d9cfbf] bg-white/82 px-4 py-2 text-[14px] font-medium text-[#534c45] shadow-[0_8px_18px_rgba(76,60,34,0.05)]">
              For Brands
            </div>

            <h1 className="animate-fade-up animation-delay-150 mt-5 text-[42px] font-medium leading-[0.98] tracking-[-0.05em] text-[#322d29] sm:text-[56px] lg:text-[66px]">
              Got a UK brand?
              <br />
              We can Help you scale.
            </h1>

            <p className="animate-fade-up animation-delay-300 mt-5 max-w-[590px] text-[18px] leading-[1.55] text-[#756c62] sm:text-[20px]">
              DropClicker connects you with over 1,000 active Shopify sellers at no
              cost to you. DropClicker automates your B2B sales.
            </p>

            <ul className="mt-4 space-y-1.5 text-[18px] leading-[1.55] text-[#6b6258]">
              {brandPoints.map((point, index) => (
                <li
                  key={point}
                  className="animate-fade-up flex items-start gap-3"
                  style={{ animationDelay: `${0.38 + index * 0.08}s` }}
                >
                  <span className="mt-[7px] h-1.5 w-1.5 rounded-full bg-[#7a4fda]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <button className="group animate-fade-up animation-delay-600 mt-8 inline-flex items-center gap-3 rounded-[16px] bg-[#7650d6] px-8 py-4 text-[18px] font-semibold text-white shadow-[0_16px_32px_rgba(118,80,214,0.24)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#6945ca] hover:shadow-[0_22px_38px_rgba(118,80,214,0.3)]">
              Apply as a Brand Partner
              <ArrowRight
                size={20}
                strokeWidth={2.4}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative w-full overflow-hidden bg-[#f7f1e6] py-20 lg:py-32">
      <div className="animate-soft-glow absolute right-16 top-20 h-28 w-28 rounded-full bg-white/55 blur-3xl" />
      <div className="animate-soft-glow animation-delay-300 absolute bottom-10 left-10 h-32 w-40 rounded-full bg-[#eadfff] blur-3xl" />

      <div className="mx-auto flex max-w-[1600px] flex-col items-center gap-16 px-6 lg:flex-row lg:gap-24">
        <div className="animate-fade-up relative flex w-full translate-y-10 items-center justify-center lg:w-1/2 lg:translate-y-0">
          <div className="animate-gentle-float relative z-10 transition-transform duration-500 hover:-translate-y-1">
            <Image src="/hub.png" alt="Hero" width={625} height={605} />
          </div>

          <div
            className="pointer-events-none absolute inset-0 z-0 opacity-[0.18]"
            style={{
              backgroundImage: `
                linear-gradient(to right, #ddd1bf 1px, transparent 1px),
                linear-gradient(to bottom, #ddd1bf 1px, transparent 1px)
              `,
              backgroundSize: '110px 110px',
            }}
          />
        </div>

        <div className="z-10 flex w-full max-w-[600px] flex-col items-start lg:w-1/2">
          <div className="animate-fade-up mb-8 rounded-full border border-[#d8cfc0] bg-white/70 px-5 py-2.5 text-[14px] font-semibold text-[#5b5248] shadow-sm backdrop-blur-sm">
            Dropshipping Hub
          </div>

          <h2 className="animate-fade-up animation-delay-150 mb-8 text-[40px] font-[500] leading-[1.1] tracking-tight text-[#2f2924] lg:text-[48px]">
            Take Full Control of Your Store with Smart Analytics
          </h2>

          <p className="animate-fade-up animation-delay-300 mb-12 max-w-[540px] text-[14px] font-[400] leading-[1.6] text-[#625a52] opacity-90 lg:text-[16px]">
            Easily monitor your store&apos;s health in one place, track sales, profit margins,
            and daily revenue. Stay on track with a clear financial structure that helps you
            scale your dropshipping business effortlessly.
          </p>

          <button className="group animate-fade-up animation-delay-400 flex items-center gap-3 rounded-[20px] bg-[#7650d6] px-12 py-5 text-[17px] font-[900] text-white shadow-xl shadow-[#7650d633] transition-all duration-300 active:scale-95 hover:-translate-y-0.5 hover:bg-[#6945ca] hover:shadow-[0_22px_38px_rgba(118,80,214,0.28)]">
            Get Started
            <ArrowRight
              size={22}
              strokeWidth={2.5}
              className="transition-transform group-hover:translate-x-1"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
