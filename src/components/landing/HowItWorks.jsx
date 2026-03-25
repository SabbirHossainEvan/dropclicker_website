

'use client';

import React from 'react';
import { Zap, RefreshCw, ShoppingCart, ShieldCheck, ArrowRight } from 'lucide-react';

export default function HowItWorks() {
  const features = [
    {
      icon: <Zap size={20} className="text-blue-600" />,
      title: "One-click product imports",
      bg: "bg-blue-100"
    },
    {
      icon: <RefreshCw size={20} className="text-orange-500" />,
      title: "Real-time inventory sync",
      bg: "bg-orange-100"
    },
    {
      icon: <ShoppingCart size={20} className="text-blue-600" />,
      title: "Automatic order fulfillment",
      bg: "bg-blue-100"
    },
    {
      icon: <ShieldCheck size={20} className="text-green-600" />,
      title: "UK VAT compliance built-in",
      bg: "bg-green-100"
    },
  ];

  return (
    <section className="relative w-full bg-white overflow-hidden py-10 lg:py-24 my-10" id="how-it-works">
      {/* Background Grid Layer with Dots at Intersections */}
      <div
        className="absolute inset-0 z-0 pointer-events-none opacity-40"
        style={{
          backgroundImage: `
            linear-gradient(to right, #E2E8F0 1px, transparent 1px),
            linear-gradient(to bottom, #E2E8F0 1px, transparent 1px),
            radial-gradient(circle, #CBD5E1 1.5px, transparent 1.5px)
          `,
          backgroundSize: '110px 110px, 110px 110px, 110px 110px',
          backgroundPosition: '0 0',
        }}
      />

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full flex flex-col lg:flex-row items-center">
        <div className="relative w-full lg:w-[45%] flex flex-col items-start max-w-[500px]">
          {/* Section Label Badge */}
          <div className="border border-gray-100 rounded-full px-4 py-1.5 text-[12px] font-semibold text-[#111827] bg-white shadow-sm mb-6 tracking-tight">
            How It Works
          </div>

          {/* Heading */}
          <div className="relative mb-4">
            <h2 className="text-[32px] font-medium text-[#111827] leading-[1.2] tracking-tight">
              Run your store on <span className="relative">
                autopilot
                <img
                  src="/image2.png"
                  alt="icon"
                  className="absolute -top-8 -right-20 w-14 h-14 object-contain"
                />
              </span>
            </h2>
          </div>

          <p className="text-[20px] text-[#000000] max-w-[440px] mb-4 leading-relaxed font-regular">
            Connect your store, import products from verified UK suppliers, and let our system handle orders, tracking, and inventory automatically.
          </p>

          {/* Feature List */}
          <div className="flex flex-col gap-6 w-full">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-4 group cursor-default">
                <div className={`w-10 h-10 ${feature.bg} rounded-full flex items-center justify-center flex-shrink-0 shadow-sm transition-all duration-300 group-hover:scale-110`}>
                  {feature.icon}
                </div>
                <span className="text-[16px] font-semibold text-[#374151] tracking-tight">
                  {feature.title}
                </span>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <button className="bg-gradient-to-r from-[#2D6FFC] to-[#1E5BDB] hover:from-[#1E5BDB] hover:to-[#1248BB] text-white rounded-full px-10 py-4 mt-12 font-bold text-[16px] flex items-center gap-3 transition-all duration-300 shadow-xl shadow-blue-500/20 active:scale-95">
            Join Us Free Trial <ArrowRight size={20} className="stroke-[2.5px]" />
          </button>
        </div>
      </div>

      {/* Right Column Dashboard Mockup — Bleeds to Right Edge */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden lg:flex items-center justify-end overflow-hidden pointer-events-none w-[1000px] h-[737px]">
        <img
          src="/dashboard-mockup.png"
          alt="Dashboard"
          className="h-full w-auto object-contain object-right drop-shadow-2xl rounded-xl"
        />
      </div>
    </section>
  );
}