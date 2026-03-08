'use client';

import React, { useState } from 'react';
import { Star, MessageSquare, ChevronDown, ChevronRight, ChevronLeft } from 'lucide-react';

/**
 * TestimonialsAndFAQ Component
 * A combined section featuring a customer testimonial card and an interactive FAQ accordion.
 * Uses a shared icy blue gradient background and diagonal shape decorators.
 */
export default function TestimonialsAndFAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqItems = [
    {
      question: "Are all suppliers really based in the UK?",
      answer: "Yes, every supplier in our marketplace is verified to have physical stock in the UK, ensuring fast shipping times for your customers."
    },
    {
      question: "How does VAT work with DropClicker?",
      answer: "DropClicker automatically calculates and applies VAT on every order based on current UK tax regulations, keeping your accounting simple."
    },
    {
      question: "Average shipping time?",
      answer: "Most UK orders are dispatched within 1-2 business days, with delivery typically taking an additional 24-48 hours via Royal Mail or Evri."
    },
    {
      question: "Can I use this with my existing store?",
      answer: "Yes, DropClicker integrates seamlessly with Shopify, WooCommerce and more, allowing you to sync inventory to your current storefront."
    }
  ];

  return (
    <div 
      className="relative w-full overflow-hidden" 
      style={{ background: 'linear-gradient(160deg, #F0F7FF 0%, #E8F3FE 40%, #DBEAFE 70%, #EEF5FF 100%)' }}
    >
      {/* LAYER 0: BACKGROUND DECORATORS */}
      {/* <img 
        src="/cardbg2.png" 
        alt="" 
        className="absolute right-0 top-[15%] w-[55%] opacity-60 z-0 pointer-events-none select-none"
      /> */}
<svg width="1232" height="811" viewBox="0 0 1232 811" fill="none" xmlns="http://www.w3.org/2000/svg">
<path opacity="0.88" d="M-237.889 -79.5291C-225.267 -104.09 -195.124 -113.768 -170.563 -101.145L1203.89 605.227C1228.45 617.849 1238.13 647.992 1225.5 672.552L860.262 1383.24C847.641 1407.79 817.599 1417.52 793.04 1404.9C673.679 1343.58 339.051 1171.66 106.223 1051.92C-126.06 932.46 -461.924 759.9 -581.587 698.424C-606.153 685.804 -615.747 655.702 -603.123 631.138L-237.889 -79.5291Z" fill="url(#paint0_linear_2599_24127)"/>
<defs>
<linearGradient id="paint0_linear_2599_24127" x1="938.5" y1="963" x2="82.5" y2="-15.4999" gradientUnits="userSpaceOnUse">
<stop stop-color="#CFE9FC"/>
<stop offset="1" stop-color="#CFE9FC" stop-opacity="0"/>
<stop offset="1" stop-color="#CFE9FC" stop-opacity="0.096144"/>
</linearGradient>
</defs>
</svg>



      {/* SECTION 1: TESTIMONIALS */}
      <section className="relative z-10 w-full flex flex-col items-center pt-20 pb-12">
        
        {/* Orange Plus Decorators */}
        <div className="absolute left-[12%] top-[10%] pointer-events-none">
          <span className="absolute text-[#FB923C] font-bold text-base">+</span>
          <span className="absolute text-[#FB923C] font-bold text-xs top-3 left-4">+</span>
        </div>

        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Rated 4.9/5 by UK Sellers</h2>
          <p className="text-sm text-gray-500 max-w-xs mx-auto leading-snug">
            Join over 5,000+ entrepreneurs scaling their brands with DropClicker.
          </p>
        </div>

        {/* Testimonial Card Stack */}
        <div className="max-w-sm w-full mx-auto px-4">
          {/* Reviewer Info Card */}
          <div className="bg-white rounded-2xl px-5 py-4 shadow-sm border border-gray-100 flex flex-row items-center justify-between">
            <div className="flex flex-row items-center gap-3">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-gray-50/50 bg-gray-200">
                <img src="/images/tanvir.jpg" alt="Tanvir Ahmed" className="w-full h-full object-cover" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-900">Tanvir Ahmed</h4>
                <p className="text-xs text-gray-400">Dhaka, Bangladesh</p>
              </div>
            </div>
            <div className="flex flex-col items-end">
              <div className="flex items-baseline gap-0.5">
                <span className="text-2xl font-black text-gray-900 leading-none">4.8</span>
                <span className="text-sm text-gray-400">/5</span>
              </div>
              <div className="flex flex-row gap-0.5 mt-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
            </div>
          </div>

          {/* Review Text Card */}
          <div className="bg-white rounded-2xl px-6 py-6 shadow-sm border border-gray-100 mt-3 relative">
            <div className="absolute -top-4 right-6 w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center shadow-sm">
              <MessageSquare size={18} className="text-blue-500 fill-blue-500" />
            </div>
            <p className="text-xs text-gray-500 leading-relaxed mb-3 italic">
              "I was incredibly impressed with the home nursing services from Shebok. After my surgery, I needed professional care and support at home. The nurse was compassionate, skilled, and made my recovery process so much easier."
            </p>
            <p className="text-xs text-gray-500 leading-relaxed italic">
              I felt safe and well-cared for throughout the entire experience. Thank you, Shebok!"
            </p>
          </div>

          {/* Navigation Arrows */}
          <div className="flex flex-row items-center justify-center gap-3 mt-8">
            <button className="w-8 h-8 rounded-full border border-gray-300 bg-white flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-all cursor-pointer shadow-sm">
              <ChevronLeft size={16} />
            </button>
            <button className="w-8 h-8 rounded-full border border-gray-300 bg-white flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-all cursor-pointer shadow-sm">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 2: FAQ */}
      <section className="relative z-10 w-full flex flex-col items-center pt-10 pb-24 px-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Frequently Ask Questions</h2>
        
        <div className="max-w-xl w-full mx-auto flex flex-col gap-3">
          {faqItems.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div 
                key={idx}
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                className={`transition-all duration-300 cursor-pointer rounded-2xl px-6 py-4 border ${
                  isOpen 
                    ? 'bg-white shadow-md border-gray-100' 
                    : 'bg-white/70 backdrop-blur-sm border-gray-50 shadow-sm'
                }`}
              >
                <div className="flex flex-row items-center justify-between">
                  <h3 className={`text-sm font-semibold ${isOpen ? 'text-gray-900' : 'text-gray-800'}`}>
                    {item.question}
                  </h3>
                  {isOpen ? (
                    <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center shadow-md shadow-blue-200">
                      <ChevronRight size={16} className="text-white" />
                    </div>
                  ) : (
                    <ChevronDown size={18} className="text-gray-400" />
                  )}
                </div>
                
                {isOpen && (
                  <p className="text-xs text-gray-400 mt-3 leading-relaxed animate-in fade-in slide-in-from-top-1">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Accent Gradient Bars */}
        <div className="w-full mt-12 flex flex-col items-center">
          {[...Array(3)].map((_, i) => (
            <div 
              key={i}
              className="w-full max-w-xl h-[2px] opacity-40 rounded-full mt-1"
              style={{ background: 'linear-gradient(to right, transparent, #93C5FD, transparent)' }}
            />
          ))}
        </div>
      </section>
    </div>
  );
}