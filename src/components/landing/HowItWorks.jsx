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
    <section className="relative w-full bg-[#FAFBFF] overflow-hidden py-10 lg:py-14" id="how-it-works">
      {/* grid bg */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.3]" style={GRID_BG} />

      <div className="relative z-10 max-w-[1240px] mx-auto px-6">

        {/* ── Header ── */}
        <div className="flex flex-col items-center text-center mb-16 lg:mb-20">
          <div className="bg-[#EBF3FF] border border-blue-100 rounded-full px-6 py-2 text-[16px] font-[400] text-blue-600 shadow-sm mb-6  tracking-widest leading-none">
            How It Works
          </div>
          <h2 className="text-[40px] lg:text-[60px] font-[500] text-[#111827] leading-[1] tracking-tighter mb-8 max-w-[800px]">
            How does DropClicker work?
          </h2>
          <p className="text-[14px] lg:text-[16px] text-gray-500 font-[400] max-w-[720px] leading-relaxed opacity-80">
            Connect your store, import products from verified UK suppliers, and let our system handle orders, tracking,
            and inventory automatically.
          </p>
        </div>

        {/* ── ROW 1 ── */}
        <div className="grid grid-cols-12 gap-6 mb-8">

          {/* Card 1 — Automatic Order Fulfillment */}
          <div className="col-span-12 lg:col-span-5 bg-[#F0F5FF] rounded-[40px] border border-[#F1F5F9] shadow-2xl shadow-blue-900/[0.04] relative overflow-hidden group min-h-[420px] flex flex-col justify-between transition-all duration-500 hover:shadow-blue-900/[0.08]">
            <div className="p-8 pt-10 relative z-20">
              <div className="w-[56px] h-[56px] bg-[#F0F7FF] rounded-2xl flex items-center justify-center mb-10 border border-[#E0EFFF]">
                <Box size={24} className="text-[#2563EB]" strokeWidth={2} />
              </div>
              <h3 className="text-[26px] font-[800] text-[#0F172A] leading-tight mb-5">
                Automatic Order Fulfillment
              </h3>
              <p className="text-[16px] text-[#4B5563] leading-[1.7] max-w-[340px] font-medium opacity-80">
                When a customer buys from your store, DropClicker instantly forwards the order details and payment to
                the UK supplier. You don&apos;t have to lift a finger
              </p>
            </div>
            {/* static image bottom */}
            <div className="relative -mt-40 flex justify-center">
              <img
                src="/automic.png"
                alt="Automatic Fulfillment"
                className="w-full h-auto object-cover rounded-t-2xl shadow-sm transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>
          </div>

          {/* Card 2 — Find winning products */}
          <div className="col-span-12 lg:col-span-7 bg-[#F0F5FF] rounded-[40px] border border-[#F1F5F9] shadow-2xl shadow-blue-900/[0.04] flex flex-col overflow-hidden group min-h-[420px] transition-all duration-500 hover:shadow-blue-900/[0.08]">
            <div className="p-8 pt-10 relative z-20">
              <div className="w-[56px] h-[56px] bg-[#F0F7FF] rounded-2xl flex items-center justify-center mb-10 border border-[#E0EFFF]">
                <Package size={24} className="text-[#2563EB]" strokeWidth={2} />
              </div>
              <h3 className="text-[26px] font-[800] text-[#0F172A] mb-5">
                Find winning products
              </h3>
              <p className="text-[16px] text-[#4B5563] leading-[1.7] mb-0 font-medium max-w-[440px] opacity-80">
                Access 800M+ products with built-in profitability filters. Find what&apos;s trending, track competitors,
                and auto-import to your store instantly.
              </p>
            </div>
            {/* product mockup area */}
            <div className="px-10 mt-auto flex justify-center">
              <img
                src="/winningProduct.png"
                alt="Find winning products"
                className="w-full h-auto rounded-t-[32px] shadow-2xl shadow-blue-900/10 border-x border-t border-gray-50 transform translate-y-3 group-hover:translate-y-0 transition-all duration-700 ease-out"
              />
            </div>
          </div>
        </div>

        {/* ── ROW 2: Card 3 — Manage Everything ── */}
        <div className="bg-[#F0F5FF] rounded-[40px] border border-[#F1F5F9] shadow-2xl shadow-blue-900/[0.04] overflow-hidden group relative transition-all duration-500 hover:shadow-blue-900/[0.08]">
          <div className="p-10 lg:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-10 flex-1">
              <div className="w-[64px] h-[64px] bg-[#F0F7FF] rounded-2xl flex items-center justify-center flex-shrink-0 border border-[#E0EFFF]">
                <Package size={28} className="text-[#2563EB]" strokeWidth={2} />
              </div>
              <div className="text-center lg:text-left flex-1 relative">
                <h3 className="text-[28px] font-[800] text-[#0F172A] mb-4">
                  Manage Everything from One Dashboard
                </h3>
                <p className="text-[17px] text-[#4B5563] leading-[1.7] font-medium max-w-[700px] opacity-80">
                  Stop wasting hours on manual tasks. Import high-margin products instantly, sync your stock
                  automatically, and let our system fulfill your orders while you grow your brand.
                </p>

                {/* Decorative Node & Path Line (As seen in screenshot) */}
                {/* <div className="absolute top-full left-1/2 lg:left-0 -translate-x-1/2 lg:translate-x-0 mt-8">
                  <div className="w-[1px] h-12 bg-gradient-to-b from-gray-200 to-transparent relative mx-auto lg:mx-0">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-gray-900 rounded-full" />
                  </div>
                </div> */}
              </div>
            </div>

            {/* waving hand illustration */}
            <div className="flex-shrink-0 lg:ml-10 relative z-10 w-full lg:w-auto flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-orange-100/50 blur-3xl rounded-full scale-150" />
                <div className="text-[100px] lg:text-[120px] select-none transform rotate-12 relative z-10 leading-none cma">
                  <Image src="/image2.png" alt="Waving Hand" width={80} height={80} />
                </div>
              </div>
            </div>
          </div>

          {/* dashboard mockup image wrapper */}
          <div className="px-10 pb-10 lg:px-14 lg:pb-14">
            <div className="relative group/img overflow-hidden rounded-[32px] border border-gray-100/50 shadow-2xl shadow-blue-900/10">
              <img
                src="/oneDashboard.png"
                alt="Management Dashboard"
                className="w-full h-auto object-cover transform scale-[1.01] group-hover/img:scale-100 transition-transform duration-700"
              />
            </div>
          </div>
        </div>

        {/* ── CTA button ── */}
        <div className="flex justify-center mt-8 lg:mt-10">
          <button className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-600 active:scale-[0.98] text-white rounded-full px-6 py-4 font-bold text-[18px] lg:text-[20px] flex items-center gap-4 transition-all duration-300 shadow-2xl shadow-blue-300/40 group relative overflow-hidden">
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="relative font-medium z-10">Start your trial</span>
            <ArrowRight size={24} strokeWidth={3} className="relative z-10 group-hover:translate-x-1.5 transition-transform duration-300" />
          </button>
        </div>

      </div>
    </section>
  );
}
