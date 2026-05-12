import Image from 'next/image';
import { CheckCircle2 } from 'lucide-react';

const benefits = ['No credit card required', '14-day free trial'];

export default function CTABanner() {
  return (
    <section className="relative overflow-hidden bg-[#2fa5ad] py-12 text-white sm:py-16 lg:py-20">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-faq-drift absolute -left-12 top-4 h-[280px] w-[280px] rounded-[46%] border-[5px] border-[#7042c8]" />
        <div className="absolute -left-16 bottom-[-86px] h-[180px] w-[240px] rounded-t-full border-[34px] border-[#ffc52d]" />
        <div className="absolute -right-14 top-[-88px] h-[180px] w-[260px] rounded-b-full border-[34px] border-[#ffc52d]" />
        <div className="animate-soft-glow absolute left-[44%] top-[18%] h-28 w-28 rounded-full bg-white/12 blur-3xl" />
        <div className="absolute bottom-14 right-[11%] grid grid-cols-6 gap-4 opacity-75">
          {Array.from({ length: 30 }).map((_, index) => (
            <span key={index} className="h-1.5 w-1.5 rounded-full bg-white/90" />
          ))}
        </div>
        <div className="absolute left-[26%] top-0 h-full w-px rotate-[32deg] bg-[#6d42c8]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.94fr)_minmax(0,1.06fr)] lg:gap-8">
          <div className="animate-fade-up relative flex justify-center lg:justify-end">
            <div className="animate-soft-glow absolute bottom-3 left-1/2 hidden h-10 w-[72%] -translate-x-1/2 rounded-full bg-white/35 blur-[28px] lg:block" />
            <div className="animate-gentle-float relative w-full max-w-[520px] rounded-[20px] border border-white/70 bg-white/96 p-2 shadow-[0_28px_60px_rgba(10,54,58,0.26)]">
              <Image
                src="/dashboard-mockup.png"
                alt="DropClicker dashboard preview"
                width={1040}
                height={128}
                className="h-auto w-full rounded-[14px] object-cover"
              />
            </div>
          </div>

          <div className="max-w-[620px] lg:pl-4">
            <h2 className="animate-fade-up animation-delay-150 text-[40px] font-semibold leading-[0.98] tracking-[-0.045em] sm:text-[52px] lg:text-[66px]">
              Start your AutoDS trial
              <br />
              today
            </h2>

            <p className="animate-fade-up animation-delay-300 mt-6 max-w-[640px] text-[18px] leading-[1.55] text-white/90 sm:text-[21px]">
              The only tool you need to start and grow your dropshipping business.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3 text-[18px] text-white/95">
              {benefits.map((item, index) => (
                <div
                  key={item}
                  className="animate-fade-up flex items-center gap-3"
                  style={{ animationDelay: `${0.4 + index * 0.12}s` }}
                >
                  <CheckCircle2 className="h-6 w-6 text-[#7a42d3]" strokeWidth={2.3} />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <button className="animate-fade-up animation-delay-600 mt-10 rounded-[14px] bg-[#7847d6] px-10 py-4 text-[16px] font-bold text-white shadow-[0_18px_34px_rgba(81,36,165,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#6b3ec6] hover:shadow-[0_24px_40px_rgba(81,36,165,0.34)]">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
