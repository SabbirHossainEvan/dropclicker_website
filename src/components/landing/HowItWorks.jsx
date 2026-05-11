'use client';

import React from 'react';
import { Package, Box, ArrowRight } from 'lucide-react';
import Image from 'next/image';

/* ── dot + grid background ── */
const GRID_BG = {
  backgroundImage: `
    linear-gradient(to right, #E2E8F0 1px, transparent 1px),
    linear-gradient(to bottom, #E2E8F0 1px, transparent 1px)
  `,
  backgroundSize: '110px 110px',
};


export default function HowItWorks() {
  return (
    <section className="relative w-full bg-[#f8f2e8]/96 overflow-hidden py-16 lg:py-24" id="how-it-works">
      {/* grid bg */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.25]" style={GRID_BG} />

      <div className="relative z-10 max-w-[1600px] mx-auto px-6">

        {/* ── Header ── */}
        <div className="flex flex-col items-center text-center mb-16 lg:mb-24">
          <div className="bg-[#EBF5FF] border border-blue-100 rounded-full px-6 py-2 text-[14px] font-bold text-blue-600 shadow-sm mb-6  tracking-widest leading-none">
            How It Works
          </div>
          <h2 className="text-[40px] lg:text-[60px] font-[500] text-[#111827] leading-[1.1] tracking-tight mb-6 max-w-[800px]">
            How does DropClicker work?
          </h2>
          <p className="text-[14px] lg:text-[16px] text-gray-400 font-medium max-w-[720px] leading-relaxed opacity-80">
            Connect your store, import products from verified UK suppliers, and let our system handle orders, tracking,
            and inventory automatically.
          </p>
        </div>

        {/* ── ROW 1 ── */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-8">

          {/* Card 1 — Automatic Order Fulfillment */}
          <div className="col-span-12 lg:col-span-5 bg-[linear-gradient(160deg,#C8DCF5_0%,#D8E8F8_40%,#E8F0FA_100%)] rounded-[20px] border border-white/75 shadow-[0px_2px_20px_rgba(99,140,210,0.12)] relative overflow-hidden group min-h-[480px] flex flex-col justify-between transition-all duration-500 hover:translate-y-[-4px]">
            <div className="p-10 pt-12 pb-0 relative z-20">
              <div className="w-[60px] h-[60px] rounded-2xl flex items-center justify-center shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
                <Box size={26} className="text-[#2563EB]" strokeWidth={2.5} />
              </div>
              <h3 className="text-[28px] font-[900] text-[#0F172A] leading-tight mb-5 tracking-tight">
                Real-Time Analytics
              </h3>
              <p className="text-[16px] text-[#4B5563] leading-[1.7] max-w-[340px] font-medium opacity-90">
                Monitor performance as it happens. Instantly access live metrics to make faster, smarter decisions across your business.
              </p>
            </div>

            {/* mockup image bottom */}
            <div className="relative mt-auto flex justify-center translate-y-6 group-hover:translate-y-4 transition-transform duration-500">
              <img
                src="/123.png"
                alt="Automatic Fulfillment"
                className="w-full h-auto object-cover rounded-t-2xl mb-4 shadow-2xl shadow-blue-900/10"
              />
              {/* White Mist/Shadow for Blending */}
              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white via-white/20 to-transparent pointer-events-none z-10" />
            </div>
          </div>

          {/* Card 2 — Find winning products */}
          <div className="col-span-12 lg:col-span-7 bg-[linear-gradient(135deg,#FFFFFF_0%,#F8F6FF_50%,#EDE6F8_100%)] rounded-[20px] border border-white/75 shadow-[0px_2px_20px_rgba(99,140,210,0.12)] flex flex-col overflow-hidden group min-h-[480px] transition-all duration-500 hover:translate-y-[-4px]">
            <div className="p-10 pt-12 pb-0 relative z-20">
              <div className="w-[60px] h-[60px] rounded-2xl flex items-center justify-center shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
                <Package size={26} className="text-[#2563EB]" strokeWidth={2.5} />
              </div>
              <h3 className="text-[28px] font-[900] text-[#0F172A] mb-5 tracking-tight">
                Find winning products
              </h3>
              <p className="text-[17px] text-[#4B5563] leading-[1.7] mb-0 font-medium max-w-[480px] opacity-90">
                Access 800M+ products with built-in profitability filters. Find what&apos;s trending, track competitors,
                and auto-import to your store instantly.
              </p>
            </div>
            {/* product mockup area */}
            <div className="px-10 mt-auto flex justify-center translate-y-2 group-hover:translate-y-0 transition-transform duration-500 relative">
              <div className="relative w-full">
                <img
                  src="/topLine.png"
                  alt="Top Decorator"
                  className="absolute -top-1 lg:-top-2 left-1/2 -translate-x-1/2 w-[180px] lg:w-[240px] h-auto z-30 pointer-events-none"
                />
                <img
                  src="/winningProduct.png"
                  alt="Find winning products"
                  className="w-full h-auto rounded-t-[32px] shadow-2xl shadow-blue-900/10 border-x border-t border-gray-100"
                />
                {/* Secondary Overlay Image */}
                <img
                  src="/winningProductAboveImage.png"
                  alt="Winning Product Detail"
                  className="absolute bottom-0 -right-2 w-[160px] lg:w-[220px] h-auto z-20 translate-y-4"
                />
              </div>
              {/* White Mist/Shadow for Blending */}
              <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white via-white/20 to-transparent pointer-events-none z-10 mx-10" />
            </div>
          </div>
        </div>

        {/* ── ROW 2: Card 3 — Manage Everything ── */}
        <div className="bg-[linear-gradient(160deg,#C8DCF5_0%,#D8E8F8_40%,#E8F0FA_100%)] rounded-[20px] border border-white/75 shadow-[0px_2px_20px_rgba(99,140,210,0.12)] overflow-hidden group relative transition-all duration-500 hover:translate-y-[-4px]">
          <div className="p-10 pb-0 lg:p-14 lg:pb-0 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12">
            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-10 flex-1">
              <div className="w-[72px] h-[72px] rounded-2xl flex items-center justify-center flex-shrink-0 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
                <Package size={30} className="text-[#2563EB]" strokeWidth={2.5} />
              </div>
              <div className="text-center lg:text-left flex-1 relative">
                <h3 className="text-[32px] lg:text-[42px] font-[900] text-[#0F172A] mb-4 tracking-tight">
                  Manage Everything from One Dashboard
                </h3>
                <p className="text-[18px] lg:text-[20px] text-[#4B5563] leading-[1.7] font-medium max-w-[800px] opacity-80">
                  Stop wasting hours on manual tasks. Import high-margin products instantly, sync your stock
                  automatically, and let our system fulfill your orders while you grow your brand.
                </p>

                {/* Decorative Node & Path Line */}
                {/* <div className="hidden lg:block absolute top-full left-0 mt-8">
                  <div className="w-[2px] h-16 bg-gradient-to-b from-[#2563EB33] to-transparent relative">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-[#2563EB] rounded-full shadow-lg shadow-blue-200" />
                  </div>
                </div> */}
              </div>
            </div>

            {/* waving hand illustration */}
            <div className="flex-shrink-0 lg:ml-10 relative z-10 w-full lg:w-auto flex justify-center">
              <div className="relative group-hover:rotate-12 transition-transform duration-500">
                <div className="absolute inset-0 bg-orange-100/30 blur-3xl rounded-full scale-150" />
                <div className="relative z-10 w-[100px] lg:w-[120px]">
                  <Image src="/image2.png" alt="Waving Hand" width={120} height={120} priority />
                </div>
              </div>
            </div>
          </div>

          {/* dashboard mockup image wrapper */}
          <div className="px-10 pb-0 lg:px-20">
            <div className="relative group/img overflow-hidden rounded-t-[40px] border-x border-t border-gray-100/50 shadow-[0_48px_96px_-24px_rgba(0,0,0,0.15)] translate-y-10 group-hover:translate-y-6 transition-transform duration-700">
              <img
                src="/topLine.png"
                alt="Top Decorator"
                className="absolute -top-2 lg:-top-3 left-1/2 -translate-x-1/2 w-[240px] lg:w-[320px] h-auto z-30 pointer-events-none"
              />
              <img
                src="/oneDashboard.png"
                alt="Management Dashboard"
                className="w-full h-auto object-cover"
              />
              {/* White Mist/Shadow for Blending */}
              <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-white via-white/20 to-transparent pointer-events-none z-10" />
            </div>
          </div>
        </div>

        {/* ── CTA button ── */}
        <div className="flex justify-center mt-20 lg:mt-24">
          <button className="bg-gradient-to-r from-[#2563EB] to-[#3B82F6] hover:scale-105 hover:shadow-2xl hover:shadow-blue-300 active:scale-95 text-white rounded-full px-12 py-5 font-black text-[18px] flex items-center gap-4 transition-all duration-300 shadow-xl shadow-blue-200 group overflow-hidden">
            <span className="relative z-10">Start your trial</span>
            <ArrowRight size={24} strokeWidth={4} className="group-hover:translate-x-1.5 transition-transform duration-300" />
          </button>
        </div>

      </div>
    </section>
  );
}
