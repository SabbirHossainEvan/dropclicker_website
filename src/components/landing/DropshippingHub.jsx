'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

const DropshippingHub = () => {
    return (
        <section className="relative w-full bg-[#F8FAFF] py-20 lg:py-32 overflow-hidden">
            {/* Container */}
            <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-16 lg:gap-24">

                {/* Left Side: Visual Mockup */}
                <div className="relative w-full lg:w-1/2 flex items-center justify-center translate-y-10 lg:translate-y-0">
                    <div>
                        <Image src="/dropshippingHub.png" alt="Hero" width={625} height={605} />
                    </div>
                    {/* Background Grid Pattern */}
                    <div
                        className="absolute inset-0 z-0 pointer-events-none opacity-[0.25]"
                        style={{
                            backgroundImage: `
                                linear-gradient(to right, #E2E8F0 1px, transparent 1px),
                                linear-gradient(to bottom, #E2E8F0 1px, transparent 1px)
                            `,
                            backgroundSize: '110px 110px',
                        }}
                    />


                    {/* <div className="relative z-10 w-full max-w-[500px]">
            
            <div className="grid grid-cols-3 gap-4 mb-4">
          
              <div className="bg-white rounded-3xl p-5 shadow-xl shadow-gray-100 flex-1 border border-gray-50 flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-gradient-to-b from-blue-300 to-blue-500 mb-4 shadow-inner" />
                <span className="text-[11px] text-gray-500 font-bold uppercase tracking-wider mb-2">Total Revenue</span>
                <span className="text-[18px] font-extrabold text-gray-900">$ 21.018.0</span>
              </div>

            
              <div className="bg-white rounded-3xl p-5 shadow-xl shadow-gray-100 flex-1 border border-gray-50 flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-gray-100 mb-4 shadow-inner border border-gray-50" />
                <span className="text-[11px] text-gray-500 font-bold uppercase tracking-wider mb-2">Net Profit</span>
                <span className="text-[18px] font-extrabold text-gray-900">$ 91.027.0</span>
              </div>

       
              <div className="bg-white rounded-3xl p-5 shadow-xl shadow-gray-100 flex-1 border border-gray-50 flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-gray-100 mb-4 shadow-inner border border-gray-50" />
                <span className="text-[11px] text-gray-500 font-bold uppercase tracking-wider mb-2">Ad Spend</span>
                <span className="text-[18px] font-extrabold text-gray-900">$ 31.034.0</span>
              </div>
            </div>

           
            <div className="bg-white rounded-3xl p-6 shadow-xl shadow-gray-100 border border-gray-50 flex items-center justify-between">
              <div className="flex items-end gap-1 h-12">
           
                {[0.4, 0.7, 0.3, 0.5, 0.6, 0.8, 0.4, 0.35, 0.45, 0.9, 0.6, 0.4, 0.5, 0.7, 0.5, 0.3, 0.4].map((h, i) => (
                  <div 
                    key={i} 
                    className={`w-1 rounded-full transition-all duration-500 ${i === 9 ? 'bg-blue-500' : 'bg-blue-100'}`}
                    style={{ height: `${h * 100}%` }}
                  />
                ))}
              </div>

              <div className="flex items-center gap-6">
                 <div className="flex flex-col text-right">
                    <span className="text-[11px] text-gray-400 font-bold uppercase tracking-wider mb-1">Daily Profit</span>
                    <span className="text-[18px] font-extrabold text-gray-900">$ 152.25</span>
                 </div>
               
                 <div className="bg-[#ECFDF5] text-[#10B981] px-4 py-2 rounded-full flex items-center gap-1.5 border border-[#10B9811A]">
                    <div className="w-1.5 h-1.5 bg-[#10B981] rounded-full animate-pulse" />
                    <span className="text-[12px] font-extrabold">+12%</span>
                 </div>
              </div>
            </div>
          </div> */}
                </div>

                {/* Right Side: Text Content */}
                <div className="w-full lg:w-1/2 flex flex-col items-start max-w-[600px] z-10">
                    {/* Badge Label */}
                    <div className="bg-[#EFF6FF] text-[#2563EB] px-5 py-2.5 rounded-full text-[14px] font-extrabold mb-8 shadow-sm border border-[#2563EB1A]">
                        Dropshipping Hub
                    </div>

                    {/* Heading */}
                    <h2 className="text-[40px] lg:text-[48px] font-[500] text-[#111827] leading-[1.1] mb-8 tracking-tight">
                        Take Full Control of Your Store with Smart Analytics
                    </h2>

                    {/* Description */}
                    <p className="text-[14px] lg:text-[16px] text-[#4B5563] leading-[1.6] mb-12 max-w-[540px] font-[400] opacity-80">
                        Easily monitor your store&apos;s health in one place—track sales, profit margins, and daily revenue. Stay on track with a clear financial structure that helps you scale your dropshipping business effortlessly.
                    </p>

                    {/* CTA Button */}
                    <button className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-[900] text-[17px] px-12 py-5 rounded-[20px] transition-all duration-300 shadow-xl shadow-blue-200 active:scale-95 flex items-center gap-3 group">
                        Get Started
                        <ArrowRight size={22} strokeWidth={2.5} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>

            </div>
        </section>
    );
};

export default DropshippingHub;
