'use client';

import { RefreshCcw, ShieldCheck, Truck } from 'lucide-react';

const reliabilityItems = [
  {
    title: 'Fast UK Shipping',
    description:
      "Get your orders delivered quickly and reliably. From our UK warehouses to your customer's door in just 1-3 days.",
    icon: Truck,
    iconClassName: 'text-[#7650d6]',
  },
  {
    title: 'Quality Assured',
    description:
      'Every product is carefully checked by our UK team to meet high standards before it ever leaves the warehouse.',
    icon: ShieldCheck,
    iconClassName: 'text-[#2c9397]',
  },
  {
    title: 'Easy UK Returns',
    description:
      'A quick and simple return process with no international shipping stress involved. Local returns for local sellers.',
    icon: RefreshCcw,
    iconClassName: 'text-[#7650d6]',
  },
];

export default function ProductReliability() {
  return (
    <section className="bg-white py-18 sm:py-20">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[860px] text-center">
          <h2 className="animate-fade-up text-[30px] font-semibold tracking-[-0.04em] text-[#36312d] sm:text-[40px]">
            Reliability in Every Shipment
          </h2>
          <p className="animate-fade-up animation-delay-150 mx-auto mt-4 max-w-[760px] text-[18px] leading-[1.55] text-[#71695e]">
            We&apos;ve optimized our supply chain to ensure your customers receive
            high-quality products with the speed of a local brand.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {reliabilityItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="animate-fade-up rounded-[14px] border border-[#ece3d5] bg-[#f8f2e8]/72 p-6 shadow-[0_14px_32px_rgba(94,73,46,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(94,73,46,0.08)]"
                style={{ animationDelay: `${0.18 + index * 0.1}s` }}
              >
                <div className={`mb-5 ${item.iconClassName}`}>
                  <Icon size={64} strokeWidth={1.8} />
                </div>

                <h3 className="text-[20px] font-semibold tracking-[-0.03em] text-[#221f1b]">
                  {item.title}
                </h3>

                <p className="mt-3 max-w-[310px] text-[15px] leading-[1.65] text-[#7f7569]">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
