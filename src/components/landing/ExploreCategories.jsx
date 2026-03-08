"use client";

import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function ExploreCategories() {
  const [activeDot, setActiveDot] = useState(2);

  const cardsData = [
    {
      title: "Furniture",
      description: "Home Nursing services provide various medical help and support",
      imageSrc: "/images/furniture.jpg",
      cardBg: "/cardbg1.png",
      isSpecial: true,
    },
    {
      title: "Outdoor & Garden",
      description: "Physical therapy sessions at home for rehabilitation.",
      imageSrc: "/images/outdoor-garden.jpg",
      cardBg: "/cardbg2.png",
      isSpecial: false,
    },
    {
      title: "Sports & Fitness",
      description: "Physical therapy sessions at home for rehabilitation.",
      imageSrc: "/images/sports-fitness.jpg",
      cardBg: null,
      isSpecial: false,
    },
    {
      title: "Home & Kitchen",
      description: "Physical therapy sessions at home for rehabilitation.",
      imageSrc: "/images/home-kitchen.jpg",
      cardBg: null,
      isSpecial: false,
    },
  ];

  return (
    <section className="relative w-full overflow-hidden bg-white py-16">

      {/* LAYER 0: BACKGROUND GRID */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div
          className="w-full h-full grid"
          style={{
            gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))',
            gridTemplateRows: 'repeat(auto-fill, minmax(110px, 1fr))',
          }}
        >
          {[...Array(150)].map((_, i) => (
            <div key={i} className="border-r border-b border-gray-200" />
          ))}
        </div>
      </div>

      {/* LAYER 1: DIAGONAL SHAPE DECORATORS */}
      <img
        src="/cardbg1.png"
        alt=""
        className="absolute bottom-0 left-0 w-[45%] z-[1] pointer-events-none select-none"
      />
      <img
        src="/cardbg2.png"
        alt=""
        className="absolute top-0 right-0 w-[45%] z-[1] pointer-events-none select-none"
      />

      {/* LAYER 2: CONTENT */}
      <div className="relative z-10 w-full flex flex-col items-center">

        {/* SECTION HEADER */}
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold text-gray-900 mb-3">
            Explore UK Categories
          </h2>
          <p className="text-sm text-gray-500 leading-snug max-w-[190px] mx-auto text-center">
            High-margin categories ready for your store.
          </p>
        </div>

        {/* CARDS ROW */}
        <div className="max-w-7xl w-full mx-auto px-8 flex flex-row gap-5 items-start relative">

          {/* ORANGE PLUS DECORATORS */}
          <div
            className="absolute pointer-events-none select-none z-20"
            style={{ top: '-14px', left: '71%' }}
          >
            <span style={{ position: 'absolute', color: '#FB923C', fontWeight: 'bold', fontSize: '20px', top: 0, left: 0 }}>+</span>
            <span style={{ position: 'absolute', color: '#FB923C', fontWeight: 'bold', fontSize: '14px', top: '14px', left: '14px' }}>+</span>
          </div>

          {cardsData.map((card, idx) => (
            <div
              key={idx}
              className={`flex flex-col flex-1 overflow-hidden rounded-2xl border border-gray-100 shadow-md ${card.isSpecial ? '-mt-10' : ''}`}
              style={
                card.cardBg
                  ? { backgroundImage: `url(${card.cardBg})`, backgroundSize: 'cover', backgroundPosition: 'center' }
                  : { backgroundColor: '#ffffff' }
              }
            >
              {/* Card image — full bleed, no padding */}
              <div className={`w-full overflow-hidden relative ${card.isSpecial ? 'h-52' : 'h-44'}`}>
                <img
                  src={card.imageSrc}
                  alt={card.title}
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
                {/* Fallback gray placeholder */}
                <div className="absolute inset-0 bg-gray-200 flex items-center justify-center text-gray-400 text-xs -z-10">
                  {card.title}
                </div>
              </div>

              {/* Card body */}
              <div
                className="p-4 flex flex-col flex-grow"
                style={card.cardBg ? { backgroundColor: 'rgba(255,255,255,0.90)' } : {}}
              >
                <h3 className="text-base font-bold text-gray-900 mb-2">{card.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">{card.description}</p>
                <button className="text-blue-600 text-sm font-medium hover:underline mt-auto self-start cursor-pointer inline-flex items-center gap-1">
                  Show Now →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CAROUSEL DOTS */}
        <div className="flex flex-row items-center justify-center gap-2 mt-8">
          {[...Array(9)].map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveDot(i)}
              className={`rounded-full transition-all duration-300 cursor-pointer ${
                i === activeDot ? 'w-2.5 h-2.5 bg-blue-600' : 'w-2 h-2 bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>

        {/* CAROUSEL ARROWS */}
        <div className="flex flex-row items-center justify-center gap-4 mt-3 mb-6">
          <button className="w-9 h-9 rounded-full border border-gray-300 bg-white flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors shadow-sm cursor-pointer">
            <ArrowLeft size={18} />
          </button>
          <button className="w-9 h-9 rounded-full border border-gray-300 bg-white flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors shadow-sm cursor-pointer">
            <ArrowRight size={18} />
          </button>
        </div>

      </div>
    </section>
  );
}