'use client';

export default function ResourcesTrialCTA() {
  return (
    <section className="bg-[#f8f2e8] py-8 sm:py-10 lg:py-12">
      <div className="mx-auto">
        <div className="relative overflow-hidden rounded-[10px] bg-[linear-gradient(135deg,#bfa7ea_0%,#b4c0ef_42%,#afe0e4_100%)] px-6 py-12 shadow-[0_24px_50px_rgba(111,94,167,0.12)] sm:px-10 lg:px-14 lg:py-14">
          <div className="absolute inset-y-0 right-0 hidden w-[38%] bg-[linear-gradient(180deg,rgba(134,164,210,0.18)_0%,rgba(134,164,210,0.24)_100%)] [clip-path:polygon(14%_0,100%_0,100%_100%,0_100%)] lg:block" />
          <div className="animate-soft-glow absolute -left-8 bottom-0 h-32 w-32 rounded-full bg-white/18 blur-3xl" />
          <div className="animate-soft-glow animation-delay-300 absolute right-12 top-10 h-32 w-40 rounded-full bg-white/16 blur-3xl" />

          <div className="relative z-10 mx-auto max-w-[860px] text-center">
            <h2 className="animate-fade-up text-[30px] font-semibold leading-[1.18] tracking-[-0.05em] text-[#342f2b] sm:text-[38px] lg:text-[44px]">
              Ready to make
              <br />
              Drop shipping easy?
            </h2>

            <p className="animate-fade-up animation-delay-150 mx-auto mt-4 max-w-[840px] text-[17px] leading-[1.55] text-[#3f3b37] sm:text-[20px]">
              Get started with UK products on autopilot. Start your free 14- day trial.
            </p>

            <p className="animate-fade-up animation-delay-300 mt-2 text-[16px] leading-[1.5] text-[#3f3b37] sm:text-[18px]">
              No credit card required.
            </p>

            <button className="animate-fade-up animation-delay-400 mt-6 inline-flex items-center justify-center rounded-[14px] bg-[#7550d8] px-6 py-3.5 text-[14px] font-extrabold uppercase tracking-[0.02em] text-white shadow-[0_16px_32px_rgba(117,80,216,0.24)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#6947ca] hover:shadow-[0_22px_40px_rgba(117,80,216,0.3)]">
              Start your free trial
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
