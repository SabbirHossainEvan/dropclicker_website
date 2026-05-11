'use client';

import { CheckCircle2 } from 'lucide-react';

const benefits = [
  '14-day free trial',
  'No credit card required',
  'Cancel anytime',
];

export default function AutopilotBanner() {
  return (
    <section className="relative overflow-hidden bg-white ">
      <div className="mx-auto">
        <div className="group animate-fade-up relative overflow-hidden  bg-[linear-gradient(135deg,#c9b8ff_0%,#b9c9ff_38%,#b2d7dd_100%)] px-10 py-18 shadow-[0_18px_48px_rgba(92,77,153,0.16)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_64px_rgba(92,77,153,0.22)] sm:px-8 lg:px-12 lg:py-20">
          <div className="absolute inset-y-0 right-0 w-[58%] bg-[linear-gradient(135deg,rgba(255,255,255,0.15)_0%,rgba(255,255,255,0.04)_100%)] [clip-path:polygon(26%_0,100%_0,100%_100%,0_100%)]" />
          <div className="animate-soft-glow absolute -bottom-10 left-20 h-24 w-40 rounded-full bg-white/30 blur-3xl" />

          <div className="relative z-10 flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-[760px]">
              <h2 className="text-[30px] font-semibold leading-[1.08] tracking-[-0.04em] text-[#2d2926] sm:text-[36px] lg:text-[42px]">
                Get started with UK products on autopilot
              </h2>

              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 text-[15px] text-[#3f3935] lg:text-[16px]">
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
              <button className="rounded-[18px] bg-[#7751d8] px-8 py-4 text-[16px] font-semibold text-white shadow-[0_16px_30px_rgba(119,81,216,0.24)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#6945ca] hover:shadow-[0_22px_38px_rgba(119,81,216,0.3)]">
                Start your trial
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
