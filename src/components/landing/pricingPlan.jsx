'use client';

import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    price: '28',
    oldPrice: '35',
    discount: '20% OFF',
    description: 'Best for growing businesses.',
    buttonText: 'Current Plan',
    buttonVariant: 'secondary',
    features: [
      '1,000 Products Imported',
      '500 Orders/month',
      '200 AI Credits/month',
      'Shopify Sync',
      'Email Support',
    ],
  },
  {
    name: 'Growth',
    price: '44',
    oldPrice: '55',
    discount: '20% OFF',
    highlighted: true,
    description: 'For scaling operations',
    buttonText: 'Get Started',
    buttonVariant: 'primary',
    features: [
      '10,000 Products Imported',
      '2,500 Orders/month',
      '600 AI Credits/month',
      'Shopify Sync',
      'Priority Support',
    ],
  },
  {
    name: 'Pro',
    price: '88',
    oldPrice: '110',
    discount: '20% OFF',
    description: 'Best for enterprises',
    buttonText: 'Get Started',
    buttonVariant: 'primary',
    features: [
      'Unlimited Products',
      '10,000 Orders/month',
      '2,000 AI Credits/month',
      'Shopify Sync',
      'Priority Support',
      'Dedicated Account Manager',
    ],
  },
];

export default function PricingPlan() {
  return (
    <section className="relative overflow-hidden bg-[#f8f2e8] py-20 lg:py-28" id="pricing">
      <div
        className="absolute inset-0 z-0 pointer-events-none opacity-[0.05]"
        style={{
          backgroundImage:
            'linear-gradient(#cfc4b6 1px, transparent 1px), linear-gradient(90deg, #cfc4b6 1px, transparent 1px)',
          backgroundSize: '112px 112px',
        }}
      />
      <div className="animate-soft-glow absolute left-[16%] top-28 h-24 w-24 rounded-full bg-white/60 blur-3xl" />
      <div className="animate-soft-glow animation-delay-300 absolute right-[14%] top-24 h-28 w-36 rounded-full bg-[#efe3ff] blur-3xl" />

      <div className="relative z-10 mx-auto max-w-[1600px] px-6">
        <div className="text-center mb-16 lg:mb-22">
          <h2 className="text-[34px] font-[500] leading-[1.02] tracking-[-0.05em] text-[#342f2b] lg:text-[58px]">
            Discover the Perfect Plan to Scale Your Store
          </h2>
          <p className="mx-auto mt-6 max-w-[800px] text-[16px] font-medium leading-relaxed text-[#7d746a] opacity-90 lg:text-[18px]">
            Choose the perfect plan to automate your growth. From first sale to
            full-scale, we have the tools to maximize your profit at every stage
          </p>
        </div>

        <div className="mx-auto grid max-w-[1140px] grid-cols-1 items-end gap-8 pt-8 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex w-full flex-col ${plan.highlighted ? 'z-10' : 'z-0'}`}
            >
              <div
                className={`relative flex flex-col rounded-[38px] p-[3px] transition-all duration-500 ${
                  plan.highlighted
                    ? 'scale-105 bg-gradient-to-b from-[#00A3FF] via-[#32D74B] to-[#FFD600] shadow-[0_20px_50px_rgba(0,163,255,0.2)]'
                    : 'border border-[#ddd0c0] bg-white shadow-[0_12px_34px_rgba(98,77,50,0.08)]'
                }`}
              >
                {plan.highlighted && (
                  <div className="flex items-center justify-center rounded-t-[35px] bg-gradient-to-r from-[#00A3FF] to-[#1D4ED8] py-4">
                    <span className="text-base font-bold tracking-wide text-white">
                      Most Popular
                    </span>
                  </div>
                )}

                <div
                  className={`flex flex-grow flex-col bg-white p-8 lg:p-10 ${
                    plan.highlighted ? 'rounded-b-[35px]' : 'rounded-[35px]'
                  }`}
                >
                  <div className="mb-2 flex items-center justify-between">
                    <h3 className="text-[30px] font-semibold tracking-[-0.04em] text-[#2f2a25]">
                      {plan.name}
                    </h3>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-gray-400 line-through">
                        {'\u00A3'}
                        {plan.oldPrice}
                      </span>
                      <span className="rounded-full border border-[#10B981]/20 bg-[#E0F9F1] px-3 py-1.5 text-[11px] font-bold text-[#10B981]">
                        {plan.discount}
                      </span>
                    </div>
                  </div>

                  <div className="mb-1 flex items-baseline">
                    <span className="text-[52px] font-[900] leading-none tracking-tighter text-[#2f2a25]">
                      {'\u00A3'}
                      {plan.price}
                    </span>
                    <span className="ml-1 text-lg font-semibold text-[#6f665d]">
                      /month
                    </span>
                  </div>

                  <p className="mb-8 text-[15px] font-medium text-[#7d746a]">
                    {plan.description}
                  </p>

                  <button
                    className={`mb-8 w-full rounded-2xl py-4 text-[16px] font-bold transition-all active:scale-[0.97] ${
                      plan.buttonVariant === 'primary'
                        ? 'bg-[#7550d8] text-white shadow-[0_10px_25px_rgba(117,80,216,0.25)] hover:bg-[#6844cb]'
                        : 'cursor-not-allowed bg-[#D1D5DB] text-[#6B7280]'
                    }`}
                  >
                    {plan.buttonText}
                  </button>

                  <div className="mb-8 h-px w-full bg-[#ece5d9]" />

                  <ul className="space-y-5">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-4 text-left">
                        <div className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#EBF5FF]">
                          <Check size={14} className="text-[#3B82F6]" strokeWidth={4} />
                        </div>
                        <span className="text-[15px] font-medium leading-tight text-[#6B7280]">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
