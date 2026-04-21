'use client';

import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import Image from 'next/image';

/* ── dot + grid background ── */
const GRID_BG = {
  backgroundImage: `
    linear-gradient(to right, #E2E8F0 1px, transparent 1px),
    linear-gradient(to bottom, #E2E8F0 1px, transparent 1px)
  `,
  backgroundSize: '110px 110px',
};

const HeroSection = () => {
  return (
    <section className="relative w-full pt-16 lg:pt-32 pb-16 lg:pb-0 overflow-hidden bg-[#F8FAFF]">
      {/* grid bg from HowItWorks */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.25]" style={GRID_BG} />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">

        {/* Left Column: Text Content */}
        <div className="z-10 space-y-8 flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1 mb-12 lg:mb-0">

          {/* Label Badge */}
          <div className="inline-flex items-center gap-2 bg-white border border-blue-100 shadow-sm rounded-full px-4 py-1.5 focus-within:ring-2 focus-within:ring-blue-100 transition-all">
            <img
              src='https://upload.wikimedia.org/wikipedia/en/a/ae/Flag_of_the_United_Kingdom.svg'
              alt="UK Flag"
              className="w-5 h-4"
            />
            <span className="text-[10px] font-bold text-gray-700  tracking-widest whitespace-nowrap">Exclusive UK Suppliers</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.1] tracking-tight">
            Your All-in-One Tool <br />
            for UK
            <span className="relative inline-block px-2 ml-1">
              {/* Highlight SVG Swash */}
              <svg
                className="absolute left-1/2 -translate-x-1/2 -bottom-4 lg:-bottom-6 w-[280px] md:w-[350px] lg:w-[400px] h-[80px] lg:h-[120px] mt-10 z-0 pointer-events-none"
                viewBox="0 0 416 109"
                fill="none"
              >
                <g opacity="0.6" filter="url(#hero-swash-ref)">
                  <rect x="52" y="52" width="312" height="5" fill="#3786FB" />
                </g>
                <defs>
                  <filter id="hero-swash-ref" x="0" y="0" width="416" height="109" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                    <feTurbulence type="fractalNoise" baseFrequency="0.33" numOctaves="3" seed="8811" />
                    <feDisplacementMap in="shape" scale="104" xChannelSelector="R" yChannelSelector="G" />
                  </filter>
                </defs>
              </svg>

              <span className="relative z-10 text-blue-500 font-medium">
                Dropshipping
              </span>

              {/* Selection Handles Brackets */}
              <span className="absolute inset-0 border-[2px] border-blue-400/60 rounded-sm -m-1">
                <span className="absolute -top-1.5 -left-1.5 w-2.5 h-2.5 bg-white border border-blue-500" />
                <span className="absolute -top-1.5 -right-1.5 w-2.5 h-2.5 bg-white border border-blue-500" />
                <span className="absolute -bottom-1.5 -left-1.5 w-2.5 h-2.5 bg-white border border-blue-500" />
                <span className="absolute -bottom-1.5 -right-1.5 w-2.5 h-2.5 bg-white border border-blue-500" />
              </span>
            </span>
            <br />
            Success
          </h1>

          <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-[500px]">
            Save time and boost profits with DropClicker. Automate everything from finding high-margin UK products to fulfilling orders with 24-48 hour delivery.
          </p>

          <div className="w-full max-w-md space-y-4">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center p-1.5 bg-white border border-gray-100 rounded-2xl sm:rounded-full shadow-xl shadow-gray-200/50">
              <input
                type="email"
                placeholder="Enter your work email"
                className="flex-1 px-6 py-3.5 bg-transparent outline-none text-sm text-gray-700"
              />
              <button className="bg-blue-600 text-white px-8 py-3.5 rounded-xl sm:rounded-full text-sm font-semibold hover:bg-blue-700 transition-all active:scale-[0.98]">
                Start your trial
              </button>
            </div>

            <div className="flex flex-wrap justify-center lg:justify-start gap-4 lg:gap-6 px-1">
              <div className="flex items-center gap-2 text-[13px] md:text-sm text-gray-500">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> No credit card required
              </div>
              <div className="flex items-center gap-2 text-[13px] md:text-sm text-gray-500">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> 14-day free trial
              </div>
            </div>
          </div>

          {/* Stats Section inspired by screenshot */}
          <div className="w-full pt-10 border-t border-slate-100/80 mt-8 relative z-20">
            <div className="flex flex-row items-center justify-between sm:justify-start gap-12 lg:gap-16">
              <div className="flex flex-col items-center">
                <span className="text-3xl md:text-5xl font-light text-slate-800 tracking-tight">100k+</span>
                <span className="text-[14px] md:text-[16px] text-gray-400 font-medium mt-2">Products</span>
              </div>
              <div className="flex flex-col items-center border-l border-slate-100/60 pl-8 lg:pl-12">
                <span className="text-3xl md:text-5xl font-light text-slate-800 tracking-tight">£1M+</span>
                <span className="text-[14px] md:text-[16px] text-gray-400 font-medium mt-2">Earned</span>
              </div>
              <div className="flex flex-col items-center   rounded-3xl p-6 lg:p-8 shadow-2xl shadow-blue-900/5 -my-4">
                <span className="text-3xl md:text-5xl font-light text-slate-800 tracking-tight">1,000+</span>
                <span className="text-[14px] md:text-[16px] text-gray-400 font-medium mt-2">Members</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Hero Illustration */}
        <div className="relative order-1 lg:order-2 w-full flex justify-center items-center">
          <div className="relative w-full max-w-[500px] lg:max-w-none transform transition-all duration-1000 hover:scale-[1.01]">
            {/* Luminous Glow / White Mist beneath the image */}
            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[85%] h-[40px] bg-white/60 blur-[60px] rounded-full z-[-1]" />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[60%] h-[20px] bg-white/40 blur-[40px] rounded-full z-[-1]" />

            <Image
              src="/Hiro.png"
              alt="DropClicker Success Dashboard"
              width={625}
              height={605}
              priority
              className="w-full h-auto object-contain drop-shadow-[0_35px_35px_rgba(255,255,255,0.8)]"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default HeroSection;
