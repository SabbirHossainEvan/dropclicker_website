'use client';

import { CheckCircle2 } from 'lucide-react';

const benefits = [
  '14-day free trial',
  'No credit card required',
  'Cancel anytime',
];

export default function ResourcesFooterCTA() {
  return (
    <section className="bg-[#f8f2e8] px-5 pb-0 pt-8 sm:px-6 sm:pt-10 lg:px-8 lg:pt-12">
      <div className="mx-auto max-w-[1180px]">
        <div className="group animate-fade-up relative overflow-hidden rounded-[14px] bg-[linear-gradient(135deg,#bfa7ea_0%,#b4c0ef_42%,#afe0e4_100%)] px-8 py-8 shadow-[0_18px_42px_rgba(92,77,153,0.14)] transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[0_24px_56px_rgba(92,77,153,0.18)] sm:px-10 lg:px-12 lg:py-9">
          <div className="absolute inset-y-0 right-0 hidden w-[54%] bg-[linear-gradient(135deg,rgba(255,255,255,0.12)_0%,rgba(255,255,255,0.03)_100%)] [clip-path:polygon(22%_0,100%_0,100%_100%,0_100%)] lg:block" />
          <div className="animate-soft-glow absolute -bottom-8 left-10 h-20 w-32 rounded-full bg-white/24 blur-3xl" />

          <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-[760px]">
              <h2 className="text-[28px] font-semibold leading-[1.12] tracking-[-0.04em] text-[#2d2926] sm:text-[34px] lg:text-[42px]">
                Get started with UK products on autopilot
              </h2>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-[15px] text-[#3f3935] lg:text-[16px]">
                {benefits.map((benefit, index) => (
                  <div
                    key={benefit}
                    className="animate-fade-up flex items-center gap-2.5"
                    style={{ animationDelay: `${0.12 + index * 0.08}s` }}
                  >
                    <CheckCircle2 className="h-5 w-5 text-[#4b4240]" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="animate-fade-up animation-delay-300 flex shrink-0">
              <button className="rounded-[16px] bg-[#7751d8] px-7 py-3.5 text-[16px] font-semibold text-white shadow-[0_16px_30px_rgba(119,81,216,0.24)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#6945ca] hover:shadow-[0_22px_38px_rgba(119,81,216,0.3)]">
                Start your trial
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
