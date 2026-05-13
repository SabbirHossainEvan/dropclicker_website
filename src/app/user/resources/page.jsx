'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { CirclePlay, LifeBuoy, Users } from 'lucide-react';
import { fetchResources } from '@/services/userResourcesService';
import ResourceCard from '@/components/user-dashboard/user-resources/ResourceCard';
import NeedMoreHelpBanner from '@/components/user-dashboard/user-resources/NeedMoreHelpBanner';

const highlightStats = [
  {
    id: 1,
    title: 'Active Users',
    value: '50,000+',
    description: 'Join thousands of successful entrepreneurs',
    icon: Users,
    iconClassName: 'bg-[#e8f8ed] text-[#2fb568]',
  },
  {
    id: 2,
    title: 'Video Tutorials',
    value: '200+',
    description: 'Step-by-step guidance for every feature',
    icon: CirclePlay,
    iconClassName: 'bg-[#eaf2ff] text-[#4f90f8]',
  },
  {
    id: 3,
    title: 'Support Available',
    value: '50,000+',
    description: "We're here whenever you need help",
    icon: LifeBuoy,
    iconClassName: 'bg-[#eef7ff] text-[#3da0ff]',
  },
];

export default function ResourcesPage() {
  const router = useRouter();
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const res = await fetchResources();
        setResources(res);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  const handleContactClick = () => {
    router.push('/user/resources/contact');
  };

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-4 pb-20">
      <section className="overflow-hidden rounded-[20px] border border-[#e6def7] bg-white shadow-[0_14px_34px_rgba(34,22,74,0.06)]">
        <div className="grid gap-4 border-b border-[#efebf7] bg-[linear-gradient(135deg,#4f2d96_0%,#2d2e88_45%,#2296f3_100%)] px-5 py-5 text-white lg:grid-cols-[1.2fr_0.8fr] lg:px-6">
          <div>
            <h1 className="text-[20px] font-semibold sm:text-[30px]">Welcome to Your Success Hub! 🚀</h1>
            <p className="mt-3 max-w-[520px] text-[13px] leading-relaxed text-white/80">
              Everything you need to start, grow, and scale your dropshipping business.
              Whether you&apos;re just starting out or looking to take your store to the next level,
              we&apos;ve got you covered.
            </p>
            <button className="mt-5 rounded-[10px] bg-white px-5 py-2.5 text-[13px] font-semibold text-[#3a2678] transition-colors hover:bg-[#f2edff]">
              Get Started Guide
            </button>
          </div>

          <div className="hidden min-h-[112px] rounded-[14px] bg-white/95 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.2)] lg:block" />
        </div>

        <div className="grid gap-4 px-5 py-4 lg:grid-cols-3 lg:px-6">
          {highlightStats.map((item) => (
            <div
              key={item.id}
              className="rounded-[14px] border border-[#ece6f6] bg-white px-4 py-4 shadow-[0_6px_20px_rgba(37,27,74,0.04)]"
            >
              <div className="flex items-center gap-3">
                <div className={`flex h-9 w-9 items-center justify-center rounded-full ${item.iconClassName}`}>
                  <item.icon size={18} />
                </div>
                <p className="text-[13px] font-medium text-[#2e2f38]">{item.title}</p>
              </div>
              <p className="mt-3 text-[18px] font-semibold text-[#171923] sm:text-[32px]">{item.value}</p>
              <p className="mt-1 text-[11px] text-[#8c8794]">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {resources.map((resource) => (
          <ResourceCard key={resource.id} resource={resource} />
        ))}
      </section>

      <NeedMoreHelpBanner onContactClick={handleContactClick} />
    </div>
  );
}
