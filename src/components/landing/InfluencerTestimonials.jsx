// 'use client';

// import React, { useState, useEffect, useCallback } from 'react';
// import { ArrowLeft, ArrowRight, CheckCircle2, Youtube } from 'lucide-react';

// const INFLUENCERS = [
//     {
//         id: 1,
//         name: "Jordan Welch",
//         handle: "@JordanWelch",
//         title: "8 Figure E-com Owner, SaaS Founder",
//         subscribers: "1.25M",
//         image: "https://i.pravatar.cc/400?img=11",
//         quote: "I used to waste hours doing everything manually. This platform let me scale without burning out - wish I had it sooner because that would've been extra millions for me."
//     },
//     {
//         id: 2,
//         name: "Baddie In Business",
//         handle: "@BaddieInBiz",
//         title: "Millionaire Entrepreneur, YouTuber",
//         subscribers: "1.34M",
//         image: "https://i.pravatar.cc/400?img=5",
//         quote: "I'm amazed by the results! Wish I had it when I started dropshipping. Clearly designed by dropshippers, it covers everything needed for a successful journey."
//     },
//     {
//         id: 3,
//         name: "Yomi Denzel",
//         handle: "@YomiDenzel",
//         title: "8 Figure Entrepreneur, Influencer",
//         subscribers: "1.35M",
//         image: "https://i.pravatar.cc/400?img=12",
//         quote: "Hustling makes money, but systems build wealth. This runs the backend so I can focus on scaling like a real business."
//     },
//     {
//         id: 4,
//         name: "Sebastian Ghiorghiu",
//         handle: "@sebb",
//         title: "Digital Entrepreneur, E-com Owner",
//         subscribers: "997K",
//         image: "https://i.pravatar.cc/400?img=3",
//         quote: "This isn't just another tool - it's the partner that took my dropshipping game to the next level. Its automation let me scale faster than I ever thought possible."
//     },
//     {
//         id: 5,
//         name: "Jordan Bown",
//         handle: "@JordanBown",
//         title: "E-com Entrepreneur, Influencer",
//         subscribers: "339K",
//         image: "https://i.pravatar.cc/400?img=13",
//         quote: "My go-to solution for running my dropshipping business. It's an all-in-one platform that's ahead of the game, offering AI dropshipping and making my life easier."
//     }
// ];

// export default function InfluencerTestimonials() {
//     const [activeIndex, setActiveIndex] = useState(2);
//     const [isPaused, setIsPaused] = useState(false);

//     const handleNext = useCallback(() => {
//         setActiveIndex((prev) => (prev + 1) % INFLUENCERS.length);
//     }, []);

//     const handlePrev = () => {
//         setActiveIndex((prev) => (prev - 1 + INFLUENCERS.length) % INFLUENCERS.length);
//     };

//     // Auto-scroll logic
//     useEffect(() => {
//         if (isPaused) return;
//         const interval = setInterval(handleNext, 4000); // 4 seconds per slide
//         return () => clearInterval(interval);
//     }, [handleNext, isPaused]);

//     return (
//         <section className="w-full bg-white py-24 overflow-hidden select-none">
//             <div className="max-w-7xl mx-auto px-6 text-center mb-20">
//                 <h2 className="text-[32px] md:text-[42px] font-extrabold text-[#111827] tracking-tight">
//                     What do other entrepreneurs <br className="hidden md:block" /> say about us?
//                 </h2>
//             </div>

//             <div
//                 className="relative flex flex-col items-center"
//                 onMouseEnter={() => setIsPaused(true)}
//                 onMouseLeave={() => setIsPaused(false)}
//             >
//                 <div className="relative w-full h-[580px] flex items-center justify-center">
//                     {INFLUENCERS.map((person, index) => {
//                         let position = index - activeIndex;

//                         // Circular logic
//                         if (position < -2) position += INFLUENCERS.length;
//                         if (position > 2) position -= INFLUENCERS.length;

//                         const isActive = position === 0;
//                         const isAdjacent = Math.abs(position) === 1;
//                         const isEdge = Math.abs(position) === 2;

//                         return (
//                             <div
//                                 key={person.id}
//                                 className="absolute w-[320px] transition-all duration-700 ease-in-out cursor-pointer"
//                                 style={{
//                                     transform: `translateX(${position * 340}px) scale(${isActive ? 1 : isAdjacent ? 0.92 : 0.85})`,
//                                     opacity: isActive ? 1 : isAdjacent ? 0.6 : 0.2,
//                                     zIndex: isActive ? 30 : isAdjacent ? 20 : 10,
//                                     filter: !isActive ? 'blur(1px)' : 'none',
//                                 }}
//                                 onClick={() => setActiveIndex(index)}
//                             >
//                                 {/* IMAGE PORTRAIT */}
//                                 <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden mb-6 shadow-sm">
//                                     <img
//                                         src={person.image}
//                                         alt={person.name}
//                                         className="w-full h-full object-cover"
//                                     />
//                                     {!isActive && <div className="absolute inset-0 bg-white/20" />}
//                                 </div>

//                                 {/* TEXT CONTENT */}
//                                 <div className="text-left px-1">
//                                     <div className="flex items-center gap-1 mb-1">
//                                         <h4 className="text-[17px] font-bold text-[#111827]">{person.name}</h4>
//                                         <CheckCircle2 size={16} className="text-black fill-white" strokeWidth={3} />
//                                     </div>

//                                     <p className="text-[#6B7280] text-[13px] font-medium mb-3">
//                                         {person.title}
//                                     </p>

//                                     <div className="flex items-center gap-2 mb-4">
//                                         <div className="w-5 h-5 bg-[#FF0000] rounded flex items-center justify-center">
//                                             <Youtube size={12} className="text-white fill-white" />
//                                         </div>
//                                         <span className="text-[12px] font-bold text-[#111827]">
//                                             {person.handle} <span className="mx-1 text-gray-300">|</span> {person.subscribers} subscribers
//                                         </span>
//                                     </div>

//                                     <p className="text-[#374151] text-[14px] leading-[1.6] line-clamp-4">
//                                         "{person.quote}"
//                                     </p>
//                                 </div>
//                             </div>
//                         );
//                     })}
//                 </div>

//                 {/* NAVIGATION */}
//                 <div className="flex items-center gap-4 mt-8">
//                     <button
//                         onClick={handlePrev}
//                         className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-black hover:text-black transition-all"
//                     >
//                         <ArrowLeft size={18} />
//                     </button>
//                     <button
//                         onClick={handleNext}
//                         className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-black hover:text-black transition-all"
//                     >
//                         <ArrowRight size={18} />
//                     </button>
//                 </div>
//             </div>
//         </section>
//     );
// }

'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const INFLUENCERS = [
    {
        id: 1,
        name: "Jordan Welch",
        handle: "@JordanWelch",
        title: "8 Figure E-com Owner, SaaS Founder",
        subscribers: "1.75M subscribers",
        image: "https://i.pravatar.cc/600?img=11",
        quote:
            "I used to waste hours doing everything manually. DropClicker let me scale without burning out – wish I had it sooner – because it would've been extra millions for me.",
    },
    {
        id: 2,
        name: "Baddie In Business",
        handle: "@Baddieinbiz",
        title: "Millionaire Entrepreneur, Youtuber",
        subscribers: "1.34M subscribers",
        image: "https://i.pravatar.cc/600?img=5",
        quote:
            "I'm amazed by DropClicker! Wish I had it when I started dropshipping. Clearly designed by dropshippers, it covers everything needed for a successful dropshipping journey.",
    },
    // {
    //     id: 3,
    //     name: "Yomi Denzel",
    //     handle: "@YomiDenzel",
    //     title: "8 Figure Entrepreneur, Influencer",
    //     subscribers: "1.35M subscribers",
    //     image: "https://i.pravatar.cc/600?img=15",
    //     quote:
    //         "Hustling makes money, but systems build wealth. DropClicker runs the backend so I can focus on scaling like a real business.",
    // },
    {
        id: 4,
        name: "Sebastian Ghiorghiu",
        handle: "@sebb",
        title: "Digital Entrepreneur, E-com Owner",
        subscribers: "997K subscribers",
        image: "https://i.pravatar.cc/600?img=68",
        quote:
            "DropClicker isn't just another tool – it's the partner that took my dropshipping game to the next level. Its automation let me scale faster than I ever thought possible.",
    },
    {
        id: 5,
        name: "Jordan Bown",
        handle: "@JordanBown",
        title: "E-com Entrepreneur, Influencer",
        subscribers: "339K subscribers",
        image: "https://i.pravatar.cc/600?img=52",
        quote:
            "DropClicker is my go-to solution for running a dropshipping business. It's an all-in-one platform that's ahead of the game, making my life easier every single day.",
    },
    {
        id: 6,
        name: "Tanvir Ahmed",
        handle: "@tanvirahmed",
        title: "UK Dropshipping Expert",
        subscribers: "210K subscribers",
        image: "https://i.pravatar.cc/600?img=33",
        quote:
            "The real-time stock sync alone is worth it. My customers get orders in 1–2 days and I never oversell. DropClicker transformed how I run my store.",
    },
];

// Duplicate array for seamless infinite scroll
const ITEMS = [...INFLUENCERS, ...INFLUENCERS, ...INFLUENCERS];

const CARD_WIDTH = 300;
const CARD_GAP = 28;
const STEP = CARD_WIDTH + CARD_GAP;
const AUTO_SPEED = 3500; // ms per slide

function VerifiedIcon() {
    return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
            <circle cx="12" cy="12" r="12" fill="#111827" />
            <polyline points="7,12.5 10.5,16 17,9" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
    );
}

function YouTubeIcon() {
    return (
        <span style={{
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            width: 20, height: 20, borderRadius: 4, background: '#FF0000', flexShrink: 0,
        }}>
            <svg width="11" height="11" viewBox="0 0 11 11" fill="white">
                <polygon points="3,2 9,5.5 3,9" />
            </svg>
        </span>
    );
}

export default function InfluencerTestimonials() {
    const [offset, setOffset] = useState(INFLUENCERS.length * STEP); // start at clone set
    const [isAnimating, setIsAnimating] = useState(true);
    const [isPaused, setIsPaused] = useState(false);
    const trackRef = useRef(null);
    const intervalRef = useRef(null);
    const totalOriginal = INFLUENCERS.length;

    const slideBy = useCallback((direction) => {
        setIsAnimating(true);
        setOffset(prev => prev + direction * STEP);
    }, []);

    // Seamless loop: when we drift too far, jump silently
    const handleTransitionEnd = useCallback(() => {
        const maxOffset = totalOriginal * 2 * STEP;
        const minOffset = totalOriginal * STEP;

        if (offset >= maxOffset) {
            setIsAnimating(false);
            setOffset(minOffset);
        } else if (offset <= minOffset - STEP) {
            setIsAnimating(false);
            setOffset(maxOffset - STEP);
        }
    }, [offset, totalOriginal]);

    // Re-enable animation after silent jump
    useEffect(() => {
        if (!isAnimating) {
            requestAnimationFrame(() => {
                requestAnimationFrame(() => setIsAnimating(true));
            });
        }
    }, [isAnimating]);

    // Auto-scroll
    useEffect(() => {
        if (isPaused) { clearInterval(intervalRef.current); return; }
        intervalRef.current = setInterval(() => slideBy(1), AUTO_SPEED);
        return () => clearInterval(intervalRef.current);
    }, [isPaused, slideBy]);

    return (
        <section
            style={{
                width: '100%',
                background: '#ffffff',
                padding: '88px 0 72px',
                overflow: 'hidden',
                fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
                userSelect: 'none',
            }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
        >
            {/* HEADING */}
            <div style={{ textAlign: 'center', padding: '0 24px', marginBottom: '64px' }}>
                <h2 style={{
                    fontSize: 'clamp(28px, 4.5vw, 46px)',
                    fontWeight: 800,
                    color: '#0F172A',
                    lineHeight: 1.18,
                    letterSpacing: '-0.025em',
                    margin: 0,
                }}>
                    What do other entrepreneurs<br />say about DropClicker?
                </h2>
            </div>

            {/* CAROUSEL TRACK */}
            <div style={{ position: 'relative', width: '100%' }}>
                {/* Left fade edge */}
                <div style={{
                    position: 'absolute', top: 0, left: 0, width: '120px', height: '100%',
                    background: 'linear-gradient(to right, #ffffff, transparent)',
                    zIndex: 10, pointerEvents: 'none',
                }} />
                {/* Right fade edge */}
                <div style={{
                    position: 'absolute', top: 0, right: 0, width: '120px', height: '100%',
                    background: 'linear-gradient(to left, #ffffff, transparent)',
                    zIndex: 10, pointerEvents: 'none',
                }} />

                <div
                    ref={trackRef}
                    onTransitionEnd={handleTransitionEnd}
                    style={{
                        display: 'flex',
                        gap: `${CARD_GAP}px`,
                        transform: `translateX(-${offset}px)`,
                        transition: isAnimating ? `transform 0.65s cubic-bezier(0.25, 0.46, 0.45, 0.94)` : 'none',
                        paddingLeft: '60px',
                        willChange: 'transform',
                    }}
                >
                    {ITEMS.map((person, i) => (
                        <div
                            key={i}
                            style={{
                                flexShrink: 0,
                                width: `${CARD_WIDTH}px`,
                                cursor: 'pointer',
                            }}
                            onClick={() => {
                                // clicking a card jumps to it
                                const clickedOffset = i * STEP;
                                setIsAnimating(true);
                                setOffset(clickedOffset);
                            }}
                        >
                            {/* PHOTO — tall portrait, no border/shadow, just rounded */}
                            <div style={{
                                width: '100%',
                                aspectRatio: '4 / 5',
                                borderRadius: '16px',
                                overflow: 'hidden',
                                marginBottom: '20px',
                                background: '#e2e8f0',
                            }}>
                                <img
                                    src={person.image}
                                    alt={person.name}
                                    draggable={false}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                                    onError={e => { e.currentTarget.src = `https://i.pravatar.cc/600?img=${(i % 20) + 1}`; }}
                                />
                            </div>

                            {/* NAME + VERIFIED */}
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                                <span style={{ fontSize: '17px', fontWeight: 800, color: '#111827', lineHeight: 1.2 }}>
                                    {person.name}
                                </span>
                                <VerifiedIcon />
                            </div>

                            {/* TITLE */}
                            <p style={{ fontSize: '13px', color: '#6B7280', fontWeight: 500, marginBottom: '10px', lineHeight: 1.4 }}>
                                {person.title}
                            </p>

                            {/* YOUTUBE ROW */}
                            <div style={{ display: 'flex', alignItems: 'center', gap: '7px', marginBottom: '14px' }}>
                                <YouTubeIcon />
                                <span style={{ fontSize: '12px', color: '#6B7280', fontWeight: 500 }}>{person.handle}</span>
                                <span style={{ fontSize: '12px', color: '#111827', fontWeight: 700 }}>{person.subscribers}</span>
                            </div>

                            {/* QUOTE */}
                            <p style={{
                                fontSize: '14px',
                                color: '#374151',
                                lineHeight: 1.65,
                                margin: 0,
                                display: '-webkit-box',
                                WebkitLineClamp: 4,
                                WebkitBoxOrient: 'vertical',
                                overflow: 'hidden',
                            }}>
                                "{person.quote}"
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* NAV ARROWS */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', marginTop: '52px' }}>
                <button
                    onClick={() => slideBy(-1)}
                    aria-label="Previous"
                    style={{
                        width: 44, height: 44, borderRadius: '50%',
                        border: '1.5px solid #D1D5DB',
                        background: 'transparent',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        cursor: 'pointer', color: '#374151',
                        transition: 'border-color 0.2s, color 0.2s',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = '#111827'; e.currentTarget.style.color = '#111827'; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = '#D1D5DB'; e.currentTarget.style.color = '#374151'; }}
                >
                    <ArrowLeft size={18} />
                </button>
                <button
                    onClick={() => slideBy(1)}
                    aria-label="Next"
                    style={{
                        width: 44, height: 44, borderRadius: '50%',
                        border: '1.5px solid #D1D5DB',
                        background: 'transparent',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        cursor: 'pointer', color: '#374151',
                        transition: 'border-color 0.2s, color 0.2s',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = '#111827'; e.currentTarget.style.color = '#111827'; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = '#D1D5DB'; e.currentTarget.style.color = '#374151'; }}
                >
                    <ArrowRight size={18} />
                </button>
            </div>

            <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700;800&display=swap');`}</style>
        </section>
    );
}