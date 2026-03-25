'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Youtube } from 'lucide-react';

const INFLUENCERS = [
    {
        id: 1,
        name: "Jordan Welch",
        handle: "@JordanWelch",
        title: "8 Figure E-com Owner, SaaS Founder",
        subscribers: "1.25M",
        image: "https://i.pravatar.cc/400?img=11",
        quote: "I used to waste hours doing everything manually. This platform let me scale without burning out - wish I had it sooner because that would've been extra millions for me."
    },
    {
        id: 2,
        name: "Baddie In Business",
        handle: "@BaddieInBiz",
        title: "Millionaire Entrepreneur, YouTuber",
        subscribers: "1.34M",
        image: "https://i.pravatar.cc/400?img=5",
        quote: "I'm amazed by the results! Wish I had it when I started dropshipping. Clearly designed by dropshippers, it covers everything needed for a successful journey."
    },
    {
        id: 3,
        name: "Yomi Denzel",
        handle: "@YomiDenzel",
        title: "8 Figure Entrepreneur, Influencer",
        subscribers: "1.35M",
        image: "https://i.pravatar.cc/400?img=12",
        quote: "Hustling makes money, but systems build wealth. This runs the backend so I can focus on scaling like a real business."
    },
    {
        id: 4,
        name: "Sebastian Ghiorghiu",
        handle: "@sebb",
        title: "Digital Entrepreneur, E-com Owner",
        subscribers: "997K",
        image: "https://i.pravatar.cc/400?img=3",
        quote: "This isn't just another tool - it's the partner that took my dropshipping game to the next level. Its automation let me scale faster than I ever thought possible."
    },
    {
        id: 5,
        name: "Jordan Bown",
        handle: "@JordanBown",
        title: "E-com Entrepreneur, Influencer",
        subscribers: "339K",
        image: "https://i.pravatar.cc/400?img=13",
        quote: "My go-to solution for running my dropshipping business. It's an all-in-one platform that's ahead of the game, offering AI dropshipping and making my life easier."
    }
];

export default function InfluencerTestimonials() {
    const [activeIndex, setActiveIndex] = useState(2);
    const [isPaused, setIsPaused] = useState(false);

    const handleNext = useCallback(() => {
        setActiveIndex((prev) => (prev + 1) % INFLUENCERS.length);
    }, []);

    const handlePrev = () => {
        setActiveIndex((prev) => (prev - 1 + INFLUENCERS.length) % INFLUENCERS.length);
    };

    // Auto-scroll logic
    useEffect(() => {
        if (isPaused) return;
        const interval = setInterval(handleNext, 4000); // 4 seconds per slide
        return () => clearInterval(interval);
    }, [handleNext, isPaused]);

    return (
        <section className="w-full bg-white py-24 overflow-hidden select-none">
            <div className="max-w-7xl mx-auto px-6 text-center mb-20">
                <h2 className="text-[32px] md:text-[42px] font-extrabold text-[#111827] tracking-tight">
                    What do other entrepreneurs <br className="hidden md:block" /> say about us?
                </h2>
            </div>

            <div
                className="relative flex flex-col items-center"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
            >
                <div className="relative w-full h-[580px] flex items-center justify-center">
                    {INFLUENCERS.map((person, index) => {
                        let position = index - activeIndex;

                        // Circular logic
                        if (position < -2) position += INFLUENCERS.length;
                        if (position > 2) position -= INFLUENCERS.length;

                        const isActive = position === 0;
                        const isAdjacent = Math.abs(position) === 1;
                        const isEdge = Math.abs(position) === 2;

                        return (
                            <div
                                key={person.id}
                                className="absolute w-[320px] transition-all duration-700 ease-in-out cursor-pointer"
                                style={{
                                    transform: `translateX(${position * 340}px) scale(${isActive ? 1 : isAdjacent ? 0.92 : 0.85})`,
                                    opacity: isActive ? 1 : isAdjacent ? 0.6 : 0.2,
                                    zIndex: isActive ? 30 : isAdjacent ? 20 : 10,
                                    filter: !isActive ? 'blur(1px)' : 'none',
                                }}
                                onClick={() => setActiveIndex(index)}
                            >
                                {/* IMAGE PORTRAIT */}
                                <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden mb-6 shadow-sm">
                                    <img
                                        src={person.image}
                                        alt={person.name}
                                        className="w-full h-full object-cover"
                                    />
                                    {!isActive && <div className="absolute inset-0 bg-white/20" />}
                                </div>

                                {/* TEXT CONTENT */}
                                <div className="text-left px-1">
                                    <div className="flex items-center gap-1 mb-1">
                                        <h4 className="text-[17px] font-bold text-[#111827]">{person.name}</h4>
                                        <CheckCircle2 size={16} className="text-black fill-white" strokeWidth={3} />
                                    </div>

                                    <p className="text-[#6B7280] text-[13px] font-medium mb-3">
                                        {person.title}
                                    </p>

                                    <div className="flex items-center gap-2 mb-4">
                                        <div className="w-5 h-5 bg-[#FF0000] rounded flex items-center justify-center">
                                            <Youtube size={12} className="text-white fill-white" />
                                        </div>
                                        <span className="text-[12px] font-bold text-[#111827]">
                                            {person.handle} <span className="mx-1 text-gray-300">|</span> {person.subscribers} subscribers
                                        </span>
                                    </div>

                                    <p className="text-[#374151] text-[14px] leading-[1.6] line-clamp-4">
                                        "{person.quote}"
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* NAVIGATION */}
                <div className="flex items-center gap-4 mt-8">
                    <button
                        onClick={handlePrev}
                        className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-black hover:text-black transition-all"
                    >
                        <ArrowLeft size={18} />
                    </button>
                    <button
                        onClick={handleNext}
                        className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-black hover:text-black transition-all"
                    >
                        <ArrowRight size={18} />
                    </button>
                </div>
            </div>
        </section>
    );
}