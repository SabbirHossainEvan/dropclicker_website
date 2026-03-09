'use client';

import React, { useState, useEffect, useRef } from 'react';
import { PenLine, Package, ShoppingBag } from 'lucide-react';

export default function JourneySection() {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      const start = document.getElementById('journey-start')?.offsetTop || 0;
      const end = start + windowHeight * 3; // 400vh total gives 3 scroll segments

      if (scrollY < start) {
        setActiveStep(0);
      } else if (scrollY >= end) {
        setActiveStep(2);
      } else {
        const progress = (scrollY - start) / (windowHeight * 3);
        if (progress < 0.33) {
          setActiveStep(0);
        } else if (progress < 0.66) {
          setActiveStep(1);
        } else {
          setActiveStep(2);
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getTransform = (idx) => {
    if (idx === activeStep) return 'translateY(0)';
    if (idx < activeStep) return 'translateY(-110%)';
    return 'translateY(110%)';
  };

  const lineHeights = ['33%', '66%', '100%'];

  const cards = [
    {
      id: 0,
      year: "2020",
      title: "Connect Store",
      desc: "Link your Shopify store in seconds with our secure integration.",
      badgeText: "BEGINNING",
      badgeColor: "bg-blue-600 text-white",
      bgColor: "bg-white/80",
      icon: null
    },
    {
      id: 1,
      year: "2020",
      title: "Pick Products",
      desc: "Choose from thousands of UK-stocked products and import with one click.",
      badgeText: "PLUGIN",
      badgeColor: "bg-pink-100 text-pink-600",
      bgColor: "bg-pink-50",
      icon: <Package size={16} className="text-pink-500" />
    },
    {
      id: 2,
      year: "2021",
      title: "Start Selling",
      desc: "Orders are fulfilled automatically. Focus on growing your brand.",
      badgeText: "PLUGIN",
      badgeColor: "bg-blue-100 text-blue-600",
      bgColor: "bg-blue-50",
      icon: <ShoppingBag size={16} className="text-blue-500" />
    }
  ];

  return (
    <div id="journey-start" className="relative w-full" style={{ height: '400vh' }}>
      <div
        className="sticky top-0 h-screen w-full overflow-hidden flex items-center"
        style={{ background: 'linear-gradient(135deg, #F0F5FF 0%, #E8F0FE 60%, #DBEAFE 100%)' }}
      >
        <div className="w-full max-w-7xl mx-auto px-8 grid grid-cols-2 gap-16 items-center">
          {/* Left Column (Sticky Text) */}
          <div className="flex flex-col items-start pr-12">
            <div className="flex items-center gap-3 mb-6">
              <span className="border border-gray-200 rounded-full px-3 py-1 text-xs text-gray-500 bg-white/80 shadow-sm font-semibold tracking-wide">
                Journey
              </span>
              <PenLine size={24} className="text-blue-500" style={{ transform: 'rotate(-20deg)' }} />
            </div>
            <h2 className="text-5xl font-black text-gray-900 leading-[1.1] mb-6">
              Start Selling <br /> in 3 Easy Steps
            </h2>
            <p className="text-sm text-gray-500 leading-relaxed max-w-md">
              Our mission is to create innovative and reliable dropshipping solutions that help new and experienced sellers reach their full potential.
            </p>
          </div>

          {/* Right Column (Timeline & Cards) */}
          <div className="flex items-start gap-8 relative h-[300px]">
            {/* Timeline Vertical Line */}
            <div className="relative w-1 bg-blue-100 rounded-full h-full flex-shrink-0 mt-4 overflow-hidden">
              <div
                className="absolute top-0 left-0 w-full bg-blue-500 rounded-full transition-all duration-700 ease-out"
                style={{ height: lineHeights[activeStep] }}
              />
            </div>

            {/* Current Year Indicator */}
            <div className="flex-shrink-0 pt-4 w-12 transition-opacity duration-300">
              <span className="text-sm font-bold text-gray-400">
                {cards[activeStep].year}
              </span>
            </div>

            {/* Cards Stack Container */}
            <div className="relative flex-1 h-[240px] w-full overflow-hidden self-center">
              {cards.map((card, idx) => (
                <div
                  key={card.id}
                  className={`absolute inset-0 p-8 rounded-3xl shadow-sm border border-white/40 flex flex-col ${card.bgColor}`}
                  style={{
                    transform: getTransform(idx),
                    transition: 'transform 0.65s cubic-bezier(0.4, 0, 0.2, 1)',
                    zIndex: idx === activeStep ? 10 : 0
                  }}
                >
                  <span className={`inline-block text-[10px] font-bold px-3 py-1 rounded-full self-start mb-4 tracking-wider uppercase ${card.badgeColor}`}>
                    {card.badgeText}
                  </span>

                  {card.icon && (
                    <div className="mb-3 w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm">
                      {card.icon}
                    </div>
                  )}

                  <h3 className="text-xl font-bold text-gray-900 mb-2">{card.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}