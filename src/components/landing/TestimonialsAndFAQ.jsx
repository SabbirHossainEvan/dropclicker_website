// 'use client';
// import React, { useState } from 'react';
// import { ChevronDown, ChevronRight, MessageSquare, Star, ArrowLeft, ArrowRight } from 'lucide-react';

// export default function TestimonialsAndFAQ() {
//   const [openFaq, setOpenFaq] = useState(0);

//   const faqData = [
//     {
//       question: "Are all suppliers really based in the UK?",
//       answer: "Can I use this with my existing store?"
//     },
//     {
//       question: "How does VAT work with DropClicker?",
//       answer: "DropClicker automatically calculates VAT where applicable and generates compliant invoices for your accounting."
//     },
//     {
//       question: "Average shipping time?",
//       answer: "Most orders are processed within 24 hours and delivered within 1-2 business days across the UK mainland."
//     },
//     {
//       question: "Can I use this with my existing store?",
//       answer: "Absolutely. DropClicker integrates seamlessly with Shopify, WooCommerce, and other major platforms."
//     }
//   ];

//   return (
//     <section className="relative w-full overflow-hidden">
//       {/* SVG Background */}
//       <div className="absolute inset-0 z-0 pointer-events-none" style={{ left: 0, marginLeft: 0 }}>
//         <svg
//           viewBox="0 0 1440 1581"
//           fill="none"
//           xmlns="http://www.w3.org/2000/svg"
//           className="w-full h-full"
//           preserveAspectRatio="xMidYMid slice"
//           style={{ display: 'block', marginLeft: 0 }}
//         >
//           <g clipPath="url(#clip0_1_3)">
//             <path opacity="0.88" d="M-237.889 -79.5291C-225.267 -104.09 -195.124 -113.768 -170.563 -101.145L1203.89 605.227C1228.45 617.849 1238.13 647.992 1225.5 672.552L860.262 1383.24C847.641 1407.79 817.599 1417.52 793.04 1404.9C673.679 1343.58 339.051 1171.66 106.223 1051.92C-126.06 932.46 -461.924 759.9 -581.587 698.424C-606.153 685.804 -615.747 655.702 -603.123 631.138L-237.889 -79.5291Z" fill="url(#paint0_linear_1_3)" />
//           </g>
//           <rect width="1440" height="770" transform="matrix(1 0 0 -1 0 1581)" fill="white" />
//           <mask id="mask0_1_3" style={{ maskType: 'alpha' }} maskUnits="userSpaceOnUse" x="0" y="811" width="1440" height="770">
//             <rect width="1440" height="770" transform="matrix(1 0 0 -1 0 1581)" fill="white" />
//           </mask>
//           <g mask="url(#mask0_1_3)">
//             <path d="M-290.096 23.4965C-277.502 -1.07821 -247.393 -10.745 -222.847 1.90507L1147.6 708.177C1172.15 720.827 1181.84 751.003 1169.24 775.578L805.039 1486.21C792.446 1510.78 762.443 1520.5 737.898 1507.86C618.788 1446.49 285.198 1274.63 53.0755 1154.92C-178.504 1035.49 -513.324 862.99 -632.737 801.472C-657.288 788.823 -666.888 758.691 -654.292 734.113L-290.096 23.4965Z" fill="url(#paint1_linear_1_3)" />
//             <path opacity="0.88" d="M-290.096 23.4965C-277.502 -1.07821 -247.393 -10.745 -222.847 1.90507L1147.6 708.177C1172.15 720.827 1181.84 751.003 1169.24 775.578L805.039 1486.21C792.446 1510.78 762.443 1520.5 737.898 1507.86C618.788 1446.49 285.198 1274.63 53.0755 1154.92C-178.504 1035.49 -513.324 862.99 -632.737 801.472C-657.288 788.823 -666.888 758.691 -654.292 734.113L-290.096 23.4965Z" fill="url(#paint2_linear_1_3)" />
//           </g>
//           <defs>
//             <linearGradient id="paint0_linear_1_3" x1="938.5" y1="963" x2="82.5" y2="-15.4999" gradientUnits="userSpaceOnUse">
//               <stop stopColor="#CFE9FC" />
//               <stop offset="1" stopColor="#CFE9FC" stopOpacity="0" />
//             </linearGradient>
//             <linearGradient id="paint1_linear_1_3" x1="883.047" y1="1066" x2="26.7347" y2="89.8544" gradientUnits="userSpaceOnUse">
//               <stop stopColor="#F5F2FD" />
//               <stop offset="1" stopColor="#F5F2FD" stopOpacity="0" />
//             </linearGradient>
//             <linearGradient id="paint2_linear_1_3" x1="883.047" y1="1066" x2="26.7347" y2="89.8544" gradientUnits="userSpaceOnUse">
//               <stop stopColor="#CFE9FC" />
//               <stop offset="1" stopColor="#CFE9FC" stopOpacity="0" />
//             </linearGradient>
//             <clipPath id="clip0_1_3">
//               <rect width="1440" height="811" fill="white" />
//             </clipPath>
//           </defs>
//         </svg>
//       </div>

//       {/* ===== CONTENT ===== */}
//       <div className="relative z-10 flex flex-col items-center px-4 sm:px-8 lg:px-16 py-24 pb-36 w-full min-h-[900px]">

//         {/* ================= TESTIMONIALS ================= */}
//         <div className="w-full max-w-2xl mx-auto mb-20">

//           {/* Header */}
//           <div className="text-center mb-10">
//             <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3 leading-tight">
//               Rated 4.9/5 by UK Sellers
//             </h2>
//             <p className="text-sm sm:text-base text-gray-500 max-w-xs sm:max-w-sm mx-auto leading-relaxed">
//               Join over 5,000+ entrepreneurs scaling their brands with DropClicker.
//             </p>
//           </div>

//           {/* Card group */}
//           <div className="relative">
//             {/* Orange sparkle decorators */}
//             <div className="absolute -top-5 -left-2 pointer-events-none select-none z-20">
//               <span className="absolute text-[#FB923C] font-black text-xl leading-none" style={{ top: 0, left: 0 }}>+</span>
//               <span className="absolute text-[#FB923C] font-black text-sm leading-none" style={{ top: '16px', left: '18px' }}>+</span>
//             </div>

//             {/* Reviewer header card */}
//             <div className="bg-white rounded-2xl px-5 py-4 shadow-sm flex flex-row items-center justify-between border border-gray-100">
//               <div className="flex items-center gap-3">
//                 <img
//                   src="/images/avatar1.jpg"
//                   alt="Tanvir Ahmed"
//                   className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover bg-gray-200 border-2 border-gray-100"
//                   onError={(e) => { e.target.src = 'https://i.pravatar.cc/150?img=11'; }}
//                 />
//                 <div className="flex flex-col">
//                   <span className="font-bold text-gray-900 text-sm sm:text-base">Tanvir Ahmed</span>
//                   <span className="text-xs text-gray-400 mt-0.5">Dhaka, Bangladesh</span>
//                 </div>
//               </div>

//               <div className="flex flex-col items-end">
//                 <div className="flex items-baseline gap-1 mb-1">
//                   <span className="text-2xl sm:text-3xl font-black text-gray-900 leading-none">4.8</span>
//                   <span className="text-sm text-gray-400 font-bold">/5</span>
//                 </div>
//                 <div className="flex items-center gap-0.5">
//                   {[...Array(5)].map((_, i) => (
//                     <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
//                   ))}
//                 </div>
//               </div>
//             </div>

//             {/* Review text card */}
//             <div className="relative bg-white rounded-2xl p-5 sm:p-6 mt-3 shadow-md border border-gray-100">
//               {/* Blue chat icon, top-right */}
//               <div className="absolute -top-4 -right-3 w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center shadow-md border-2 border-white z-10">
//                 <MessageSquare size={18} className="text-white" />
//               </div>
//               <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed mb-3">
//                 "I was incredibly impressed with the home nursing services from Shebok. After my surgery, I needed professional care and support at home. The nurse was compassionate, skilled, and made my recovery process so much easier.
//               </p>
//               <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
//                 I felt safe and well-cared for throughout the entire experience. Thank you, Shebok!"
//               </p>
//             </div>
//           </div>

//           {/* Navigation Arrows */}
//           <div className="flex items-center justify-center gap-3 mt-6">
//             <button className="w-10 h-10 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors shadow-sm">
//               <ArrowLeft size={16} />
//             </button>
//             <button className="w-10 h-10 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors shadow-sm">
//               <ArrowRight size={16} />
//             </button>
//           </div>
//         </div>

//         {/* ================= FAQ ================= */}
//         <div className="w-full max-w-2xl mx-auto flex flex-col items-center">
//           <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8 sm:mb-10 text-center leading-tight">
//             Frequently Ask Questions
//           </h2>

//           <div className="w-full flex flex-col gap-3">
//             {faqData.map((faq, idx) => {
//               const isOpen = openFaq === idx;
//               return (
//                 <div
//                   key={idx}
//                   className={`w-full rounded-2xl px-5 py-4 cursor-pointer transition-all duration-200 border ${isOpen
//                     ? 'bg-white shadow-md border-transparent'
//                     : 'bg-white/70 border-white/60 hover:bg-white/90 hover:shadow-sm'
//                     }`}
//                   onClick={() => setOpenFaq(isOpen ? -1 : idx)}
//                 >
//                   <div className="flex items-center justify-between w-full gap-4">
//                     <h3 className="text-sm sm:text-base font-semibold text-gray-900 leading-snug">
//                       {faq.question}
//                     </h3>
//                     {isOpen ? (
//                       <div className="w-7 h-7 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0 shadow-sm">
//                         <ChevronRight size={15} className="text-white" />
//                       </div>
//                     ) : (
//                       <div className="w-7 h-7 flex items-center justify-center flex-shrink-0 text-gray-400">
//                         <ChevronDown size={18} />
//                       </div>
//                     )}
//                   </div>

//                   {isOpen && (
//                     <div className="mt-3 pt-3 border-t border-gray-100">
//                       <p className="text-sm text-gray-500 leading-relaxed">{faq.answer}</p>
//                     </div>
//                   )}
//                 </div>
//               );
//             })}
//           </div>

//           {/* Bottom decorative gradient bars */}
//           {/* <div className="w-full mt-12 flex flex-col items-center gap-2 opacity-50">
//             <div className="h-2 rounded-full w-4/5 bg-gradient-to-r from-transparent via-blue-200 to-transparent" />
//             <div className="h-1.5 rounded-full w-3/5 bg-gradient-to-r from-transparent via-blue-300 to-transparent" />
//             <div className="h-1 rounded-full w-2/5 bg-gradient-to-r from-transparent via-blue-400 to-transparent" />
//           </div> */}
//         </div>

//       </div>
//     </section>
//   );
// }


'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronRight, MessageSquare, Star, ArrowLeft, ArrowRight } from 'lucide-react';

// TESTIMONIALS — replace with API fetch later
const DEMO_TESTIMONIALS = [
  {
    id: 1,
    name: "Tanvir Ahmed",
    location: "Dhaka, Bangladesh",
    avatar: "/images/avatar1.jpg",
    avatarFallback: "https://i.pravatar.cc/150?img=11",
    rating: 4.8,
    review: "I was incredibly impressed with the home nursing services from Shebok. After my surgery, I needed professional care and support at home. The nurse was compassionate, skilled, and made my recovery process so much easier.\n\nI felt safe and well-cared for throughout the entire experience. Thank you, Shebok!"
  },
  {
    id: 2,
    name: "Sarah Mitchell",
    location: "London, UK",
    avatar: "/images/avatar2.jpg",
    avatarFallback: "https://i.pravatar.cc/150?img=5",
    rating: 5.0,
    review: "DropClicker has completely transformed my dropshipping business. The automation tools save me hours every week and the UK supplier network is fantastic.\n\nHighly recommend to anyone serious about scaling their store!"
  },
  {
    id: 3,
    name: "James Carter",
    location: "Manchester, UK",
    avatar: "/images/avatar3.jpg",
    avatarFallback: "https://i.pravatar.cc/150?img=8",
    rating: 4.9,
    review: "The real-time inventory sync alone is worth the subscription. No more overselling or angry customers.\n\nThe support team is also incredibly responsive. Best tool I've used for UK dropshipping."
  }
];

// FAQ — replace with API fetch or CMS later
const DEMO_FAQ = [
  {
    id: 1,
    question: "Are all suppliers really based in the UK?",
    answer: "Yes, every supplier in our network is UK-based and vetted for quality, reliability, and fast dispatch. We verify stock availability and delivery times before listing."
  },
  {
    id: 2,
    question: "How does VAT work with DropClicker?",
    answer: "DropClicker automatically calculates VAT where applicable and generates compliant invoices for your accounting."
  },
  {
    id: 3,
    question: "Average shipping time?",
    answer: "Most orders are processed within 24 hours and delivered within 1-2 business days across the UK mainland."
  },
  {
    id: 4,
    question: "Can I use this with my existing store?",
    answer: "Absolutely. DropClicker integrates seamlessly with Shopify, WooCommerce, and other major platforms."
  }
];

/**
 * TestimonialsAndFAQ Component
 * Pixel-perfect implementation featuring dynamic testimonial cycling,
 * accordion FAQ, and a multi-layered SVG background.
 */
export default function TestimonialsAndFAQ() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  const testimonials = DEMO_TESTIMONIALS;
  const faqItems = DEMO_FAQ;
  const current = testimonials[activeTestimonial];

  const handlePrev = () => setActiveTestimonial(i => (i - 1 + testimonials.length) % testimonials.length);
  const handleNext = () => setActiveTestimonial(i => (i + 1) % testimonials.length);

  return (
    <section className="relative w-full overflow-hidden bg-white">
      {/* FIX 1 — SVG BACKGROUND: VISIBLE & CORRECT */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* <svg
          width="1440"
          height="1581"
          viewBox="0 0 1440 1581"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute inset-0 w-full h-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <g clipPath="url(#clip0_1_3)">
            <path opacity="0.88" d="M-237.889 -79.5291C-225.267 -104.09 -195.124 -113.768 -170.563 -101.145L1203.89 605.227C1228.45 617.849 1238.13 647.992 1225.5 672.552L860.262 1383.24C847.641 1407.79 817.599 1417.52 793.04 1404.9C673.679 1343.58 339.051 1171.66 106.223 1051.92C-126.06 932.46 -461.924 759.9 -581.587 698.424C-606.153 685.804 -615.747 655.702 -603.123 631.138L-237.889 -79.5291Z" fill="url(#paint0_linear_1_3)"/>
          </g>
          <rect width="1440" height="770" transform="matrix(1 0 0 -1 0 1581)" fill="white"/>
          <mask id="mask0_1_3" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="811" width="1440" height="770">
            <rect width="1440" height="770" transform="matrix(1 0 0 -1 0 1581)" fill="white"/>
          </mask>
          <g mask="url(#mask0_1_3)">
            <path d="M-290.096 23.4965C-277.502 -1.07821 -247.393 -10.745 -222.847 1.90507L1147.6 708.177C1172.15 720.827 1181.84 751.003 1169.24 775.578L805.039 1486.21C792.446 1510.78 762.443 1520.5 737.898 1507.86C618.788 1446.49 285.198 1274.63 53.0755 1154.92C-178.504 1035.49 -513.324 862.99 -632.737 801.472C-657.288 788.823 -666.888 758.691 -654.292 734.113L-290.096 23.4965Z" fill="url(#paint1_linear_1_3)"/>
            <path opacity="0.88" d="M-290.096 23.4965C-277.502 -1.07821 -247.393 -10.745 -222.847 1.90507L1147.6 708.177C1172.15 720.827 1181.84 751.003 1169.24 775.578L805.039 1486.21C792.446 1510.78 762.443 1520.5 737.898 1507.86C618.788 1446.49 285.198 1274.63 53.0755 1154.92C-178.504 1035.49 -513.324 862.99 -632.737 801.472C-657.288 788.823 -666.888 758.691 -654.292 734.113L-290.096 23.4965Z" fill="url(#paint2_linear_1_3)"/>
          </g>
          <defs>
            <linearGradient id="paint0_linear_1_3" x1="938.5" y1="963" x2="82.5" y2="-15.4999" gradientUnits="userSpaceOnUse">
              <stop stop-color="#CFE9FC"/>
              <stop offset="1" stop-color="#CFE9FC" stop-opacity="0"/>
              <stop offset="1" stop-color="#CFE9FC" stop-opacity="0.096144"/>
            </linearGradient>
            <linearGradient id="paint1_linear_1_3" x1="883.047" y1="1066" x2="26.7347" y2="89.8544" gradientUnits="userSpaceOnUse">
              <stop stop-color="#F5F2FD"/>
              <stop offset="1" stop-color="#F5F2FD" stop-opacity="0"/>
              <stop offset="1" stop-color="#F5F2FD" stop-opacity="0.096144"/>
            </linearGradient>
            <linearGradient id="paint2_linear_1_3" x1="883.047" y1="1066" x2="26.7347" y2="89.8544" gradientUnits="userSpaceOnUse">
              <stop stop-color="#CFE9FC"/>
              <stop offset="1" stop-color="#CFE9FC" stop-opacity="0"/>
              <stop offset="1" stop-color="#CFE9FC" stop-opacity="0.096144"/>
            </linearGradient>
            <clipPath id="clip0_1_3">
              <rect width="1440" height="811" fill="white"/>
            </clipPath>
          </defs>
        </svg> */}
        
      </div>

      {/* CONTENT WRAPPER */}
      <div className="relative z-10 flex flex-col items-center px-6 pt-20 pb-16 w-full">
        
        {/* TESTIMONIALS SECTION */}
        <div className="w-full max-w-lg mx-auto mb-24">
          {/* HEADER */}
          <div className="text-center mb-10">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-3 leading-tight tracking-tight">
              Rated 4.9/5 by UK Sellers
            </h2>
            <p className="text-base text-gray-500 max-w-sm mx-auto leading-relaxed">
              Join over 5,000+ entrepreneurs scaling their brands with DropClicker.
            </p>
          </div>

          {/* CARD GROUP */}
          <div className="relative">
            {/* ORANGE + DECORATORS — top-left */}
            <div className="absolute -top-6 -left-2 pointer-events-none select-none z-20">
              <span className="absolute text-[#FB923C] font-black text-2xl" style={{ top: 0, left: 0 }}>+</span>
              <span className="absolute text-[#FB923C] font-black text-base" style={{ top: '20px', left: '22px' }}>+</span>
            </div>

            {/* REVIEWER HEADER CARD */}
            <div className="bg-white rounded-2xl px-6 py-5 shadow-sm border border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <img
                  src={current.avatar}
                  alt={current.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-gray-100 flex-shrink-0 bg-gray-50"
                  onError={(e) => { e.currentTarget.src = current.avatarFallback; }}
                />
                <div className="flex flex-col">
                  <p className="font-bold text-gray-900 text-base leading-none">{current.name}</p>
                  <p className="text-sm text-gray-400 mt-1.5">{current.location}</p>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <div className="flex items-baseline gap-1 mb-1">
                  <span className="text-4xl font-black text-gray-900 leading-none">{current.rating}</span>
                  <span className="text-base text-gray-400 font-semibold">/5</span>
                </div>
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>
            </div>

            {/* REVIEW TEXT CARD */}
            <div className="relative bg-white rounded-2xl p-6 sm:p-7 mt-3 shadow-md border border-gray-100">
              {/* Blue icon top-right */}
              <div className="absolute -top-4 -right-3 w-11 h-11 rounded-full bg-blue-500 flex items-center justify-center shadow-md border-2 border-white z-10">
                <MessageSquare size={20} className="text-white fill-white/20" />
              </div>
              
              {current.review.split('\n\n').map((para, i) => (
                <p key={i} className={`text-sm sm:text-base text-gray-600 leading-relaxed italic ${i > 0 ? 'mt-4' : ''}`}>
                  {i === 0 ? `"${para}` : para}{i === current.review.split('\n\n').length - 1 ? '"' : ''}
                </p>
              ))}
            </div>

            {/* NAVIGATION ARROWS */}
            <div className="flex items-center justify-center gap-3 mt-8">
              <button
                onClick={handlePrev}
                className="w-10 h-10 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-400 hover:text-blue-500 hover:border-blue-200 transition-all shadow-sm active:scale-95"
              >
                <ArrowLeft size={18} />
              </button>
              <button
                onClick={handleNext}
                className="w-10 h-10 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-400 hover:text-blue-500 hover:border-blue-200 transition-all shadow-sm active:scale-95"
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* FAQ SECTION */}
        <div className="w-full max-w-lg mx-auto flex flex-col items-center pb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-10 text-center leading-tight tracking-tight">
            Frequently Ask Questions
          </h2>

          <div className="w-full flex flex-col gap-4">
            {faqItems.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.id}
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className={`w-full rounded-2xl px-6 py-5 cursor-pointer transition-all duration-300 border ${
                    isOpen
                      ? 'bg-white shadow-md border-gray-100'
                      : 'bg-white/70 border-white/50 hover:bg-white hover:shadow-sm'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 w-full">
                    <h3 className={`text-base sm:text-lg font-semibold leading-snug transition-colors ${isOpen ? 'text-gray-900' : 'text-gray-700'}`}>
                      {faq.question}
                    </h3>
                    {isOpen ? (
                      <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0 shadow-sm animate-in fade-in zoom-in duration-300">
                        <ChevronRight size={16} className="text-white" />
                      </div>
                    ) : (
                      <div className="w-8 h-8 flex items-center justify-center flex-shrink-0 text-gray-400">
                        <ChevronDown size={20} />
                      </div>
                    )}
                  </div>
                  
                  {isOpen && (
                    <div className="mt-4 pt-4 border-t border-gray-50 animate-in fade-in slide-in-from-top-2 duration-300">
                      <p className="text-sm sm:text-base text-gray-500 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        
        </div>
      </div>
    </section>
  );
}