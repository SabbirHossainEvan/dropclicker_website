'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronRight, ArrowLeft, ArrowRight } from 'lucide-react';

/* ── Data ──────────────────────────────────────────────────────────────── */
const TESTIMONIALS = [
  {
    id: 1,
    name: 'Ahmad Saugi',
    role: 'Mahasiswa',
    avatar: 'https://i.pravatar.cc/150?img=11',
    review:
      'Buku ini membantu banget buat kalian yang mau cobain tailwind, lengkap mulai dari instalasi sampai ke penggunaannya. Penjelasannya lengkap & enak dibaca kok :)',
  },
  {
    id: 2,
    name: 'Dedik Sugiharto',
    role: 'Front-end Engineer',
    avatar: 'https://i.pravatar.cc/150?img=14',
    review:
      'Terimakasih atas bukunya mas. Sangat membantu saya yang masih pemula dalam proses memahami tailwindcss. Isinya cukup lengkap dan detail.',
  },
  {
    id: 3,
    name: 'Lutfi Hanafiah Ramadhan',
    role: 'IT Support',
    avatar: 'https://i.pravatar.cc/150?img=17',
    review:
      'Sebagai pemula yang tidak memiliki latar belakang pemrograman, buku ini sangat cocok untuk dijadikan referensi belajar. Penjelasannya ringkas tapi mudah dipahami.',
  },
  {
    id: 4,
    name: 'Rina Kusuma',
    role: 'UI Designer',
    avatar: 'https://i.pravatar.cc/150?img=20',
    review:
      'Buku ini membantu banget buat kalian yang mau cobain tailwind, lengkap mulai dari instalasi sampai ke penggunaannya. Isinya lengkap & enak dibaca kok.',
  },
  {
    id: 5,
    name: 'Budi Santoso',
    role: 'Web Developer',
    avatar: 'https://i.pravatar.cc/150?img=22',
    review:
      'Sangat membantu dalam memahami konsep utility-first CSS. Buku yang wajib dimiliki oleh setiap front-end developer yang ingin menguasai Tailwind CSS.',
  },
];

const FAQ_ITEMS = [
  {
    id: 1,
    question: 'Are all suppliers really based in the UK?',
    answer:
      'Yes, every supplier in our network is UK-based and vetted for quality, reliability, and fast dispatch. We verify stock availability and delivery times before listing.',
  },
  {
    id: 2,
    question: 'How does VAT work with DropClicker?',
    answer:
      'DropClicker automatically calculates VAT where applicable and generates compliant invoices for your accounting needs.',
  },
  {
    id: 3,
    question: 'Average shipping time?',
    answer:
      'Most orders are processed within 24 hours and delivered within 1–2 business days across the UK mainland.',
  },
  {
    id: 4,
    question: 'Can I use this with my existing store?',
    answer:
      'Absolutely. DropClicker integrates seamlessly with Shopify, WooCommerce, and other major platforms.',
  },
  {
    id: 5,
    question: 'Are all suppliers really based in the UK?',
    answer:
      'Yes, every supplier in our network is UK-based and vetted for quality, reliability, and fast dispatch.',
  },
  {
    id: 6,
    question: 'How does VAT work with DropClicker?',
    answer:
      'DropClicker automatically calculates VAT where applicable and generates compliant invoices.',
  },
  {
    id: 7,
    question: 'Average shipping time?',
    answer: 'Most orders are processed within 24 hours and delivered within 1–2 business days.',
  },
  {
    id: 8,
    question: 'Can I use this with my existing store?',
    answer:
      'Absolutely. DropClicker integrates seamlessly with Shopify, WooCommerce, and other major platforms.',
  },
];

/* ── Testimonial Card ──────────────────────────────────────────────────── */
function TestimonialCard({ item }) {
  return (
    <div className="flex-shrink-0 w-[380px] bg-white rounded-2xl p-8 border border-gray-100 shadow-sm flex flex-col mx-2">
      <p className="text-[16px] sm:text-[17px] text-gray-600 leading-relaxed flex-1 mb-6">
        &ldquo;{item.review}&rdquo;
      </p>
      <div className="flex items-center gap-4">
        <img
          src={item.avatar}
          alt={item.name}
          className="w-14 h-14 rounded-full object-cover flex-shrink-0"
          onError={(e) => {
            e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
              item.name
            )}&background=3b82f6&color=fff&size=64`;
          }}
        />
        <div className="flex flex-col justify-center">
          <p className="text-[16px] xl:text-[17px] font-bold text-gray-900 leading-tight">{item.name}</p>
          <p className="text-[14px] text-gray-500 mt-1">{item.role}</p>
        </div>
      </div>
    </div>
  );
}

/* ── FAQ Item ──────────────────────────────────────────────────────────── */
function FaqItem({ faq, isOpen, onClick }) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-[20px] px-6 py-6 mb-4 border border-gray-100 shadow-sm cursor-pointer transition-shadow duration-200 hover:shadow-md"
    >
      {/* Question + chevron */}
      <div className="flex items-center justify-between gap-4">
        <p className="text-[17px] xl:text-[18px] font-bold text-gray-900 flex-1 leading-snug m-0">
          {faq.question}
        </p>
        <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0">
          {isOpen ? (
            <ChevronDown size={18} className="text-white" />
          ) : (
            <ChevronRight size={18} className="text-white" />
          )}
        </div>
      </div>

      {/* Static subtext — always visible */}
      <p className={`text-[14px] text-gray-400 mt-2 ${isOpen ? 'mb-4' : 'mb-0'}`}>
        Can I use this with my existing store?
      </p>

      {/* Answer — only when open */}
      {isOpen && (
        <p className="text-[15px] xl:text-[16px] text-gray-500 leading-relaxed pt-4 border-t border-gray-100">
          {faq.answer}
        </p>
      )}
    </div>
  );
}

/* ── Main Component ────────────────────────────────────────────────────── */
export default function TestimonialsAndFAQ() {
  const [offset, setOffset] = useState(0);
  const [openFaq, setOpenFaq] = useState(null);

  const CARD_W = 380;
  const GAP = 32;
  const STEP = CARD_W + GAP;
  const MAX_OFFSET = (TESTIMONIALS.length - 3) * STEP;

  const handlePrev = () => setOffset((o) => Math.max(0, o - STEP));
  const handleNext = () => setOffset((o) => Math.min(MAX_OFFSET, o + STEP));

  const leftFaq = FAQ_ITEMS.filter((_, i) => i % 2 === 0);
  const rightFaq = FAQ_ITEMS.filter((_, i) => i % 2 !== 0);

  return (
    <section className="relative w-full overflow-hidden bg-white font-[Nunito,sans-serif]">

      {/* ── Background SVGs (Testimonials & FAQ) ── */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden flex flex-col items-start">
        {/* Testimonials BG */}
        <svg className="w-full lg:w-[1232px] h-auto" preserveAspectRatio="xMinYMin slice" viewBox="0 0 1232 582" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path opacity="0.88" d="M-237.889 -79.5291C-225.267 -104.09 -195.124 -113.768 -170.563 -101.145L1203.89 605.227C1228.45 617.849 1238.13 647.992 1225.5 672.552L860.262 1383.24C847.641 1407.79 817.599 1417.52 793.04 1404.9C673.679 1343.58 339.051 1171.66 106.223 1051.92C-126.06 932.46 -461.924 759.9 -581.587 698.424C-606.153 685.804 -615.747 655.702 -603.123 631.138L-237.889 -79.5291Z" fill="url(#paint0_linear_3281_18137)" />
          <defs>
            <linearGradient id="paint0_linear_3281_18137" x1="938.5" y1="963" x2="82.5" y2="-15.4999" gradientUnits="userSpaceOnUse">
              <stop stop-color="#CFE9FC" />
              <stop offset="1" stop-color="#CFE9FC" stop-opacity="0" />
              <stop offset="1" stop-color="#CFE9FC" stop-opacity="0.096144" />
            </linearGradient>
          </defs>
        </svg>

        {/* FAQ BG */}
        <svg className="w-full lg:w-[1179px] h-auto -mt-2 md:-mt-10" preserveAspectRatio="xMinYMin slice" viewBox="0 0 1179 703" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path opacity="0.88" d="M-290.889 -787.529C-278.267 -812.09 -248.124 -821.768 -223.563 -809.145L1150.89 -102.773C1175.45 -90.1508 1185.13 -60.0081 1172.5 -35.4475L807.262 675.236C794.641 699.793 764.599 709.521 740.04 696.904C620.679 635.584 286.051 463.659 53.2228 343.919C-179.06 224.46 -514.924 51.9005 -634.587 -9.57606C-659.153 -22.1965 -668.747 -52.2979 -656.123 -76.8615L-290.889 -787.529Z" fill="url(#paint0_linear_3281_18197)" />
          <defs>
            <linearGradient id="paint0_linear_3281_18197" x1="885.5" y1="255" x2="29.5" y2="-723.5" gradientUnits="userSpaceOnUse">
              <stop stop-color="#CFE9FC" />
              <stop offset="1" stop-color="#CFE9FC" stop-opacity="0" />
              <stop offset="1" stop-color="#CFE9FC" stop-opacity="0.096144" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* ── Orange + decorators ── */}
      <div className="absolute top-7 left-[150px] z-10 pointer-events-none select-none">
        <span className="absolute top-0 left-0 text-orange-400 font-black text-[22px] leading-none">+</span>
        <span className="absolute top-5 left-[22px] text-orange-400 font-black text-sm leading-none">+</span>
      </div>

      {/* ── Page content ── */}
      <div className="relative z-10 pt-14 pb-20">

        {/* ══ TESTIMONIALS SECTION ══ */}
        <div className="text-center mb-10">
          <h2 className="text-5xl font-bold text-gray-900 leading-tight tracking-tight mb-3 px-4">
            Rated 4.9/5 by UK Sellers
          </h2>
          <p className="text-[15px] text-gray-500 max-w-xs mx-auto leading-relaxed px-4">
            Join over 5,000+ entrepreneurs scaling their brands with DropClicker.
          </p>
        </div>

        {/* Slider — full-width */}
        <div className="w-full overflow-hidden">
          <div
            className="flex gap-[32px] px-8 transition-transform duration-[450ms] ease-[cubic-bezier(0.4,0,0.2,1)]"
            style={{ transform: `translateX(-${offset}px)` }}
          >
            {TESTIMONIALS.map((t) => (
              <TestimonialCard key={t.id} item={t} />
            ))}
          </div>
        </div>

        {/* Navigation arrows */}
        <div className="flex items-center justify-center gap-3 mt-7">
          <button
            onClick={handlePrev}
            disabled={offset === 0}
            className="w-10 h-10 rounded-full border border-gray-200 bg-white flex items-center justify-center shadow-sm transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed hover:border-blue-300 hover:text-blue-500 text-gray-500"
          >
            <ArrowLeft size={17} />
          </button>
          <button
            onClick={handleNext}
            disabled={offset >= MAX_OFFSET}
            className="w-10 h-10 rounded-full border border-gray-200 bg-white flex items-center justify-center shadow-sm transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed hover:border-blue-300 hover:text-blue-500 text-gray-500"
          >
            <ArrowRight size={17} />
          </button>
        </div>

        {/* ══ FAQ SECTION ══ */}
        <div className="max-w-[1100px] mx-auto mt-24 px-6 relative z-10">
          <h2 className="text-[46px] font-bold text-gray-900 text-center tracking-tight leading-snug mb-12">
            Frequently Ask Questions
          </h2>

          {/* 2-column grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
            {/* Left column */}
            <div>
              {leftFaq.map((faq) => (
                <FaqItem
                  key={faq.id}
                  faq={faq}
                  isOpen={openFaq === faq.id}
                  onClick={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
                />
              ))}
            </div>
            {/* Right column */}
            <div>
              {rightFaq.map((faq) => (
                <FaqItem
                  key={faq.id}
                  faq={faq}
                  isOpen={openFaq === faq.id}
                  onClick={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
                />
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
