

'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const cards = [
  {
    title: "Furniture",
    desc: "Home Nursing services provide various medical help and support",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=400",
  },
  {
    title: "Outdoor & Garden",
    desc: "Physical therapy sessions at home for rehabilitation.",
    image: "https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?auto=format&fit=crop&q=80&w=400",
  },
  {
    title: "Sports & Fitness",
    desc: "Physical therapy sessions at home for rehabilitation.",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=400",
  },
  {
    title: "Home & Kitchen",
    desc: "Physical therapy sessions at home for rehabilitation.",
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=400",
  },
    {
    title: "Sports & Fitness",
    desc: "Physical therapy sessions at home for rehabilitation.",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=400",
  },
  {
    title: "Home & Kitchen",
    desc: "Physical therapy sessions at home for rehabilitation.",
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=400",
  },
];

export default function ExploreCategories() {
  const [featuredIdx, setFeaturedIdx] = useState(0);
  const timerRef = useRef(null);

  // Auto-scroll logic
  const startTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setFeaturedIdx((prev) => (prev + 1) % cards.length);
    }, 1800);
  }, []);

  useEffect(() => {
    startTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [startTimer]);

  const handleManualNav = (direction) => {
    if (direction === 'prev') {
      setFeaturedIdx((prev) => (prev - 1 + cards.length) % cards.length);
    } else {
      setFeaturedIdx((prev) => (prev + 1) % cards.length);
    }
    startTimer(); // Reset auto-scroll interval on manual interaction
  };

  const handleDotClick = (idx) => {
    setFeaturedIdx(idx);
    startTimer();
  };

  // Rotate array so the card at featuredIdx is always first
  const rotated = [...cards.slice(featuredIdx), ...cards.slice(0, featuredIdx)];
  const visibleCards = rotated.slice(0, 4);

  return (
    <section className="relative w-full bg-white py-24 overflow-hidden" id="explore-categories ">
      {/* 1. CSS Grid Background */}
      <div
        className="absolute inset-0 z-0 pointer-events-none opacity-40"
        style={{
          backgroundImage: `linear-gradient(to right, #E5E7EB 1px, transparent 1px), linear-gradient(to bottom, #E5E7EB 1px, transparent 1px)`,
          backgroundSize: '110px 110px',
        }}
      />

      {/* 2. SVG Rhombus Background Shapes */}
      <div className="absolute inset-0 z-[1] flex items-center justify-center pointer-events-none opacity-80">
        {/* <svg width="100%" height="100%" viewBox="0 0 1440 500" preserveAspectRatio="xMidYMid meet" fill="none" xmlns="http://www.w3.org/2000/svg">
        
          <path d="M400 50L900 250V550L400 350V50Z" fill="#F3FAFE" />
          <path d="M600 50L100 250V550L600 350V50Z" fill="#F3FAFE" />
          
        
          <path d="M1050 180V200M1040 190H1060" stroke="#F97415" strokeWidth="2" strokeLinecap="round"/>
          <path d="M1075 210V224M1068 217H1082" stroke="#F97415" strokeWidth="1.5" strokeLinecap="round"/>
        </svg> */}
      </div>

      <div className="relative z-10 w-full">
        {/* Header Section */}
        <div className="text-center mb-16 px-6">
          <h2 className="text-4xl font-bold text-gray-900 mb-3 tracking-tight">Explore UK Categories</h2>
          <p className="text-sm text-gray-500 max-w-[200px] mx-auto text-center leading-snug">
            High-margin categories ready for your store.
          </p>
        </div>

        {/* 3. Card Container */}
        <div className="w-full max-w-[1400px] mx-auto px-12 relative">
          {/* Floating Orange Decorators */}
          <div className="absolute z-20 pointer-events-none" style={{ top: '18%', right: '30%' }}>
            <span style={{ color: '#FB923C', fontWeight: 'bold', fontSize: '22px', position: 'absolute', top: 0, left: 0 }}>+</span>
            <span style={{ color: '#FB923C', fontWeight: 'bold', fontSize: '15px', position: 'absolute', top: '16px', left: '16px' }}>+</span>
          </div>

          <div className="flex flex-row gap-5 items-start overflow-hidden py-10 justify-center">
            {visibleCards.map((card, idx) => {
              const isFeatured = idx === 0; // The first card in the visible set is the featured card
              return (
                <div
                  key={card.title}
                  className={`
                    bg-white rounded-2xl border border-gray-100 overflow-hidden flex flex-col
                    transition-all duration-300 ease-in-out flex-shrink-0
                    ${isFeatured ? 'w-[300px] -mt-10 shadow-md' : 'w-[250px] mt-0'}
                  `}
                >
                  {isFeatured ? (
                    /* Featured Card: Edge-to-edge image */
                    <div className="relative w-full h-60 bg-gray-50 overflow-hidden rounded-t-2xl">
                      <img 
                        src={card.image} 
                        alt={card.title} 
                        className="absolute inset-0 w-full h-full object-cover" 
                      />
                    </div>
                  ) : (
                    /* Normal Card: Inset image with padding */
                    <div className="pt-3 px-3">
                      <div className="relative w-full h-44 bg-gray-50 rounded-xl overflow-hidden">
                        <img 
                          src={card.image} 
                          alt={card.title} 
                          className="absolute inset-0 w-full h-full object-cover" 
                        />
                      </div>
                    </div>
                  )}

                  <div className="p-4 flex flex-col flex-1">
                    <h3 className="text-base font-bold text-gray-900 mb-1.5">{card.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed mb-3 line-clamp-2">
                      {card.desc}
                    </p>
                    <div className="mt-auto">
                      <span className="text-blue-600 text-sm font-medium cursor-pointer flex items-center gap-1 group">
                        Show Now <span className="group-hover:translate-x-1 transition-transform">→</span>
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4. Navigation Controls */}
        <div className="flex flex-col items-center mt-4">
          {/* Dots */}
          <div className="flex items-center gap-2 mb-6">
            {cards.map((_, idx) => (
              <button
                key={idx}
                onClick={() => handleDotClick(idx)}
                className={`rounded-full transition-all duration-300 ${
                  featuredIdx === idx
                    ? 'w-6 h-2.5 bg-blue-600'
                    : 'w-2.5 h-2.5 bg-gray-300'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          {/* Manual Navigation Arrows */}
          <div className="flex gap-3">
            <button 
              onClick={() => handleManualNav('prev')}
              className="w-10 h-10 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-400 hover:text-blue-600 transition-colors"
            >
              <ArrowLeft size={18} />
            </button>
            <button 
              onClick={() => handleManualNav('next')}
              className="w-10 h-10 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-400 hover:text-blue-600 transition-colors"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}