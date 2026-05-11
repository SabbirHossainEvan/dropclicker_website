'use client';

import Image from 'next/image';
import { CheckCircle2 } from 'lucide-react';
import heroImage from '../../../public/Hiro.png';

const GRID_BG = {
  backgroundImage: `
    linear-gradient(to right, rgba(229, 219, 202, 0.46) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(229, 219, 202, 0.46) 1px, transparent 1px)
  `,
  backgroundSize: '73px 73px',
};

const stats = [
  { value: '100k+', label: 'Products' },
  { value: '£1M+', label: 'Earned' },
  { value: '1,000+', label: 'Members' },
];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#f7f1e6] pb-14 pt-28 lg:pb-0 lg:pt-[104px]">
      <div className="absolute inset-0 opacity-75" style={GRID_BG} />
      <div className="absolute inset-x-0 top-0 h-24 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.72),_transparent_72%)]" />

      <div className="relative mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-10 px-6 lg:grid-cols-[540px_minmax(0,1fr)] lg:gap-3 lg:px-8">
        <div className="max-w-[540px] pt-6 lg:pt-12">
          <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-[#dbd1c1] bg-white px-3.5 py-2 shadow-[0_8px_18px_rgba(76,60,34,0.05)]">
            <img
              src="https://upload.wikimedia.org/wikipedia/en/a/ae/Flag_of_the_United_Kingdom.svg"
              alt="UK Flag"
              className="h-[18px] w-[27px] rounded-sm object-cover"
            />
            <span className="text-[14px] font-medium text-[#27211d]">
              Exclusive UK Suppliers
            </span>
          </div>

          <h1 className="max-w-[520px] text-[44px] font-medium leading-[0.98] tracking-[-0.045em] text-[#302c28] sm:text-[58px] lg:text-[62px]">
            Your All-in-One Tool
            <br />
            for UK <span className="text-[#6a47c4]">Dropshipping</span>
            <br />
            Success
          </h1>

          <p className="mt-5 max-w-[520px] text-[18px] leading-[1.42] text-[#746c63] lg:text-[17px]">
            Save time and boost profits with DropClicker. Automate everything
            from finding high-margin UK products to fulfilling orders with
            24-48 hour delivery.
          </p>

          <div className="mt-8 flex max-w-[442px] flex-col gap-3 sm:flex-row">
            <input
              type="email"
              placeholder="Enter your work email"
              className="h-[48px] flex-1 rounded-[14px] border border-[#ddd2c2] bg-white px-7 text-[15px] text-[#3d372f] outline-none placeholder:text-[#a59c91] shadow-[0_6px_18px_rgba(88,71,43,0.05)]"
            />
            <button className="h-[48px] rounded-[14px] bg-[#7550d8] px-8 text-[15px] font-semibold text-white shadow-[0_12px_28px_rgba(117,80,216,0.22)] transition-colors hover:bg-[#6947ca]">
              Start your trial
            </button>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3 text-[14px] text-[#9b9185]">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4.5 w-4.5 text-[#24bbca]" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4.5 w-4.5 text-[#24bbca]" />
              <span>14-day free trial</span>
            </div>
          </div>

          <div className="mt-12 grid max-w-[465px] grid-cols-3 border-t border-[#dfd4c5] pt-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-[34px] font-medium tracking-[-0.05em] text-[#36312d] lg:text-[33px]">
                  {stat.value}
                </div>
                <div className="mt-1.5 text-[14px] text-[#9c9488]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative flex items-end justify-center lg:min-h-[610px] lg:justify-end">
          <div className="absolute bottom-10 right-[10%] h-12 w-[70%] rounded-full bg-white/80 blur-[32px]" />
          <div className="relative w-full max-w-[660px] lg:max-w-[690px]">
            <Image
              src={heroImage}
              alt="DropClicker hero preview"
              priority
              className="mx-auto h-auto w-full object-contain lg:translate-x-5"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
