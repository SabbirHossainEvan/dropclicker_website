'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';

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
      'Most orders are processed within 24 hours and delivered within 1-2 business days across the UK mainland.',
  },
  {
    id: 4,
    question: 'Can I use this with my existing store?',
    answer:
      'Absolutely. DropClicker integrates seamlessly with Shopify, WooCommerce, and other major platforms.',
  },
  {
    id: 5,
    question: 'Do you support branded invoicing?',
    answer:
      'Yes. You can keep your customer experience consistent with branded invoices, packing slips, and automated order updates.',
  },
  {
    id: 6,
    question: 'Can I track supplier stock automatically?',
    answer:
      'DropClicker syncs supplier inventory in near real time so you can reduce overselling and stay ahead of stock changes.',
  },
  {
    id: 7,
    question: 'Is this beginner-friendly?',
    answer:
      'Absolutely. The onboarding flow is designed for first-time sellers, with guided setup for products, pricing, and order sync.',
  },
  {
    id: 8,
    question: 'Do you integrate with Shopify?',
    answer:
      'Yes. Shopify is fully supported, and we also connect with other major ecommerce platforms used by UK sellers.',
  },
];

function FaqItem({ faq, isOpen, onClick, delayClass }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group animate-fade-up mb-5 w-full rounded-[24px] border px-6 py-6 text-left transition-all duration-300 ${
        isOpen
          ? 'border-[#ddd0bb] bg-white shadow-[0_22px_45px_rgba(101,78,39,0.10)]'
          : 'border-[#e9dece] bg-[#faf5ec]/92 shadow-[0_10px_24px_rgba(104,84,51,0.05)] hover:-translate-y-0.5 hover:border-[#d8cab4] hover:bg-white hover:shadow-[0_18px_36px_rgba(104,84,51,0.08)]'
      } ${delayClass}`}
    >
      <div className="flex items-start justify-between gap-5">
        <div className="flex-1">
          <h3 className="text-[22px] font-semibold leading-[1.25] tracking-[-0.03em] text-[#27211d]">
            {faq.question}
          </h3>

          <div
            className={`grid transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isOpen ? 'mt-3 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
            }`}
          >
            <p className="overflow-hidden text-[15px] leading-[1.6] text-[#786f66]">
              {faq.answer}
            </p>
          </div>
        </div>

        <div
          className={`mt-1 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
            isOpen
              ? 'border-[#7650d6] bg-[#7650d6] text-white shadow-[0_12px_24px_rgba(118,80,214,0.22)]'
              : 'border-[#e3d8f3] bg-white text-[#7650d6] group-hover:border-[#cdbcf2]'
          }`}
        >
          <span
            className={`transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isOpen ? 'rotate-180' : 'rotate-0'
            }`}
          >
            {isOpen ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
          </span>
        </div>
      </div>
    </button>
  );
}

export default function TestimonialsAndFAQ() {
  const [openFaq, setOpenFaq] = useState(1);

  const leftFaq = FAQ_ITEMS.filter((_, i) => i % 2 === 0);
  const rightFaq = FAQ_ITEMS.filter((_, i) => i % 2 !== 0);

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#fffdf8_0%,#fff9ef_100%)] py-20 font-[Nunito,sans-serif] sm:py-24">
      <div className="animate-soft-glow absolute left-[12%] top-20 h-32 w-44 rounded-full bg-[#ece4ff] blur-3xl" />
      <div className="animate-faq-pulse animation-delay-300 absolute bottom-12 right-[8%] h-36 w-52 rounded-full bg-[#dff0ff] blur-3xl" />
      <div className="animate-faq-drift pointer-events-none absolute -left-16 top-10 h-[360px] w-[420px] bg-[#e9f5ff] opacity-80 [clip-path:polygon(0_0,56%_0,100%_38%,52%_100%,0_100%)]" />
      <div className="animate-faq-drift animation-delay-400 pointer-events-none absolute right-[12%] top-28 hidden h-24 w-24 rounded-[28px] bg-[#efe4ff]/70 md:block" />

      <div className="relative z-10 mx-auto max-w-[1260px] px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[760px] text-center">
          <div className="animate-fade-up inline-flex rounded-full border border-[#e7dac5] bg-white/80 px-4 py-2 text-[13px] font-semibold uppercase tracking-[0.12em] text-[#8f7b63] shadow-[0_8px_20px_rgba(106,86,55,0.06)]">
            Support
          </div>
          <h2 className="animate-fade-up animation-delay-150 mt-5 text-[38px] font-semibold leading-[1.08] tracking-[-0.045em] text-[#2a2521] sm:text-[48px] lg:text-[58px]">
            Frequently Asked Questions
          </h2>
          <p className="animate-fade-up animation-delay-300 mx-auto mt-4 max-w-[560px] text-[17px] leading-[1.6] text-[#756c62]">
            Everything you need to know about UK suppliers, delivery, platform
            integrations, and how DropClicker fits into your workflow.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-10 md:grid-cols-2">
          <div>
            {leftFaq.map((faq, index) => (
              <FaqItem
                key={faq.id}
                faq={faq}
                isOpen={openFaq === faq.id}
                delayClass={index === 0 ? 'animation-delay-150' : index === 1 ? 'animation-delay-300' : 'animation-delay-400'}
                onClick={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
              />
            ))}
          </div>
          <div>
            {rightFaq.map((faq, index) => (
              <FaqItem
                key={faq.id}
                faq={faq}
                isOpen={openFaq === faq.id}
                delayClass={index === 0 ? 'animation-delay-200' : index === 1 ? 'animation-delay-300' : 'animation-delay-500'}
                onClick={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
