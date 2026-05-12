'use client';

import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import trialShowcaseImage from '../../../public/newSection/Frame 2147238568.png';

const highlights = ['Verified UK Suppliers', 'Secure Checkout', '100k+ Products'];

export default function TrialReadyBanner() {
  return (
    <section className="relative overflow-hidden bg-[#b4e6e7] py-10 sm:py-14">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[34px]  px-6 py-10  sm:px-8 lg:px-12 lg:py-0">
          <div className="absolute inset-y-0 right-0 hidden w-[42%] bg-[linear-gradient(180deg,rgba(255,255,255,0.94)_0%,rgba(255,255,255,0.98)_100%)] lg:block" />
          <div className="absolute -left-12 top-12 h-28 w-28 rounded-full bg-white/25 blur-3xl" />
          <div className="absolute bottom-0 right-[18%] hidden h-40 w-40 rounded-full bg-[#8bd4d7]/40 blur-3xl lg:block" />

          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[minmax(0,520px)_minmax(0,1fr)] lg:gap-10">
            <div className="max-w-[520px] py-2 lg:py-14">
              <h2 className="text-[34px] font-semibold leading-[1.14] tracking-[-0.045em] text-[#2d2926] sm:text-[42px] lg:text-[48px]">
                Ready to make
                <br />
                Drop shipping easy?
              </h2>

              <p className="mt-5 max-w-[500px] text-[18px] leading-[1.45] text-[#3e504f] sm:text-[20px]">
                Get started with UK products on autopilot. Start your free 14-day trial.
                No credit card required.
              </p>

              <button className="group mt-8 inline-flex items-center gap-3 rounded-[14px] bg-[#7351d8] px-7 py-4 text-[15px] font-extrabold uppercase tracking-[0.02em] text-white shadow-[0_18px_34px_rgba(115,81,216,0.24)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#6946ca] hover:shadow-[0_22px_40px_rgba(115,81,216,0.3)]">
                Start your free trial
                <ArrowRight
                  size={18}
                  strokeWidth={2.4}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>

              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-[14px] font-semibold text-[#2f696d] sm:text-[15px]">
                {highlights.map((item) => (
                  <div key={item} className="flex items-center gap-2.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#27848b]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative flex items-center bg-[#b4e6e7] justify-center self-end lg:min-h-[400px] lg:justify-end">
              <div className="relative w-full max-w-[570px]">
                <Image
                  src={trialShowcaseImage}
                  alt="Seller managing orders and profits in DropClicker"
                  className="h-auto w-full object-contain"
                  priority={false}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
