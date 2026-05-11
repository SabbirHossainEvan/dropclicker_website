'use client';

import Image from 'next/image';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const cards = [
  {
    title: 'Outdoor & Garden',
    desc: 'Transform your backyard into a sanctuary with weather-resistant furniture and lush garden accents.',
    image: '/image/b6fbbebf47948751d56da3bf87674f505e5eccd5.jpg',
  },
  {
    title: 'Furniture',
    desc: 'Upgrade your living space with stylish, high-quality pieces designed for modern homes.',
    image: '/image/35348757cae46117920ebf568d94426ad6e70148.png',
  },
  {
    title: 'Sports & Fitness',
    desc: 'Get ready for the game with pro-grade sports equipment and active lifestyle essentials.',
    image: '/image/b6fbbebf47948751d56da3bf87674f505e5eccd5 (1).jpg',
  },
  {
    title: 'Home & Kitchen',
    desc: 'Cook like a pro and organize with ease using premium tools and home upgrades.',
    image: '/image/b6fbbebf47948751d56da3bf87674f505e5eccd5 (2).jpg',
  },
  {
    title: 'Electronics',
    desc: 'Smart gadgets and reliable accessories to keep your store stocked with everyday demand.',
    image: '/image/b6fbbebf47948751d56da3bf87674f505e5eccd5 (1).jpg',
  },
  {
    title: 'Beauty & Health',
    desc: 'Trending self-care and wellness products customers keep coming back for.',
    image: '/image/35348757cae46117920ebf568d94426ad6e70148.png',
  },
];

const GAP = 24;
const AUTO_ADVANCE_MS = 3500;

function getCardWidth(width) {
  if (width >= 1280) return 272;
  if (width >= 768) return 300;
  return Math.min(width - 56, 320);
}

function getVisibleCards(width) {
  if (width >= 1280) return 4;
  if (width >= 768) return 2;
  return 1;
}

export default function ExploreCategories() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [viewportWidth, setViewportWidth] = useState(1440);
  const timerRef = useRef(null);

  useEffect(() => {
    const updateViewport = () => setViewportWidth(window.innerWidth);

    updateViewport();
    window.addEventListener('resize', updateViewport);

    return () => window.removeEventListener('resize', updateViewport);
  }, []);

  const visibleCards = getVisibleCards(viewportWidth);
  const cardWidth = getCardWidth(viewportWidth);
  const maxIndex = Math.max(cards.length - visibleCards, 0);

  const startAutoAdvance = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    if (maxIndex === 0) return;

    timerRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, AUTO_ADVANCE_MS);
  }, [maxIndex]);

  useEffect(() => {
    startAutoAdvance();

    return () => clearInterval(timerRef.current);
  }, [startAutoAdvance]);

  const handleNav = (direction) => {
    setCurrentIndex((prev) => {
      if (direction === 'prev') {
        return prev <= 0 ? maxIndex : prev - 1;
      }

      return prev >= maxIndex ? 0 : prev + 1;
    });

    startAutoAdvance();
  };

  const handleDotClick = (idx) => {
    setCurrentIndex(idx);
    startAutoAdvance();
  };

  const dotCount = maxIndex + 1;
  const safeIndex = Math.min(currentIndex, maxIndex);
  const translateX = safeIndex * (cardWidth + GAP);

  return (
    <section
      id="explore-categories"
      className="relative overflow-hidden bg-white py-16 sm:py-20"
    >
      <div className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(180deg,#ffffff_0%,#f7fbff_100%)]" />
      <div className="pointer-events-none absolute -left-12 top-0 z-0 h-[420px] w-[420px] rounded-[44px] bg-[#dff2f6] opacity-90 [clip-path:polygon(0_0,58%_0,100%_38%,46%_100%,0_100%)]" />
      <div className="pointer-events-none absolute bottom-0 right-0 z-0 h-[360px] w-[760px] bg-[#d6dff8] opacity-80 [clip-path:polygon(24%_0,100%_0,100%_100%,0_100%)]" />
      <div className="pointer-events-none absolute left-1/2 top-[118px] z-0 h-[120px] w-[150px] -translate-x-1/2 rounded-[36px] bg-[#e7ddfb] opacity-80 [clip-path:polygon(24%_0,100%_26%,74%_100%,0_78%)]" />
      <div className="pointer-events-none absolute right-[24%] top-[170px] z-10 hidden text-[#ff7a1a] md:block">
        <span className="absolute left-0 top-0 text-[24px] leading-none">+</span>
        <span className="absolute left-8 top-4 text-[18px] leading-none">+</span>
        <span className="absolute left-12 -top-3 text-[14px] leading-none">+</span>
      </div>

      <div className="relative z-20 mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[420px] text-center">
          <h2 className="text-[32px] font-semibold tracking-[-0.04em] text-[#282320] sm:text-[44px]">
            Explore UK Categories
          </h2>
          <p className="mt-3 text-[18px] leading-[1.45] text-[#4c4641]">
            High-margin categories ready for your store.
          </p>
        </div>

        <div className="relative mt-12 overflow-hidden pb-6">
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{
              gap: `${GAP}px`,
              transform: `translateX(-${translateX}px)`,
            }}
          >
            {cards.map((card) => (
              <article
                key={card.title}
                className="flex-shrink-0 overflow-hidden rounded-[14px] bg-white shadow-[0_18px_40px_rgba(90,107,139,0.08)]"
                style={{ width: `${cardWidth}px` }}
              >
                <div className="relative h-[176px] overflow-hidden sm:h-[186px]">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(min-width: 1280px) 272px, (min-width: 768px) 300px, calc(100vw - 56px)"
                    className="object-cover"
                  />
                </div>

                <div className="flex min-h-[188px] flex-col px-5 pb-6 pt-5">
                  <h3 className="text-[18px] font-semibold leading-tight text-[#181413]">
                    {card.title}
                  </h3>
                  <p className="mt-3 line-clamp-3 text-[15px] leading-[1.55] text-[#5f5955]">
                    {card.desc}
                  </p>
                  <button className="mt-auto pt-5 text-left text-[15px] font-medium text-[#6f4bd8] transition-transform duration-300 hover:translate-x-1">
                    Show Now <span aria-hidden="true">{'\u2192'}</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-2 flex flex-col items-center">
          <div className="flex items-center gap-3">
            {Array.from({ length: dotCount }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleDotClick(idx)}
                aria-label={`Go to category group ${idx + 1}`}
                className={`rounded-full transition-all duration-300 ${
                  safeIndex === idx
                    ? 'h-2.5 w-6 bg-[#7b5ad5]'
                    : 'h-2.5 w-2.5 bg-[#b9a7ea]'
                }`}
              />
            ))}
          </div>

          <div className="mt-6 flex items-center gap-4">
            <button
              type="button"
              onClick={() => handleNav('prev')}
              aria-label="Previous categories"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#7250d7] shadow-[0_10px_24px_rgba(90,107,139,0.14)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#f6f1ff]"
            >
              <ArrowLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => handleNav('next')}
              aria-label="Next categories"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#7250d7] shadow-[0_10px_24px_rgba(90,107,139,0.14)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#f6f1ff]"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
