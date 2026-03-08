'use client';

import React from 'react';

/**
 * CTABanner Component
 * Features a soft light blue gradient background with four decorative 
 * brand shapes framing a central "Let's Talk" call-to-action.
 */
export default function CTABanner() {
  return (
    <section 
      className="relative w-full py-14 overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #EBF4FF 0%, #DBEAFE 50%, #E0EFFF 100%)' }}
    >
      {/* LAYER 0: DECORATIVE SHAPES (LEFT SIDE) */}
      <img 
        src="/cta-shape-left-top.png" 
        alt="" 
        className="absolute pointer-events-none select-none z-0"
        style={{ width: '22%', top: '0', left: '-2%' }}
        // Fallback CSS shape if image is missing
        onError={(e) => { e.target.className = "absolute top-[-10%] left-[-5%] w-40 h-40 bg-blue-300 opacity-60 rounded-2xl rotate-[30deg]"; }}
      />
      <img 
        src="/cta-shape-left-bottom.png" 
        alt="" 
        className="absolute pointer-events-none select-none z-0"
        style={{ width: '20%', bottom: '0', left: '2%' }}
        onError={(e) => { e.target.className = "absolute bottom-[-10%] left-[3%] w-32 h-32 bg-blue-200 opacity-50 rounded-2xl rotate-[30deg]"; }}
      />

      {/* LAYER 0: DECORATIVE SHAPES (RIGHT SIDE) */}
      <img 
        src="/cta-shape-right-top.png" 
        alt="" 
        className="absolute pointer-events-none select-none z-0"
        style={{ width: '18%', top: '-5%', right: '3%' }}
        onError={(e) => { e.target.className = "absolute top-[-10%] right-[2%] w-24 h-36 bg-blue-200 opacity-50 rounded-3xl rotate-[-20deg]"; }}
      />
      <img 
        src="/cta-shape-right-bottom.png" 
        alt="" 
        className="absolute pointer-events-none select-none z-0"
        style={{ width: '16%', bottom: '-5%', right: '8%' }}
        onError={(e) => { e.target.className = "absolute bottom-[-10%] right-[7%] w-20 h-32 bg-blue-300 opacity-40 rounded-3xl rotate-[-20deg]"; }}
      />

      {/* LAYER 1: CENTER CONTENT */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-8">
        <h2 className="text-2xl font-bold text-[#1E3A5F] leading-snug mb-6">
          Interested In Growing Your <br /> Online Presence?
        </h2>
        
        <button className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold px-8 py-3 rounded-full cursor-pointer transition-all shadow-md hover:shadow-lg active:scale-95 text-sm">
          Let's Talk
        </button>
      </div>
    </section>
  );
}