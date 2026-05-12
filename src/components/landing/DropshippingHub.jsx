'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

const DropshippingHub = () => {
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
};

export default DropshippingHub;
