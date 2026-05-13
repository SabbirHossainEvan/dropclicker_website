'use client';

import { useState, useEffect } from 'react';
import {
  fetchAffiliateStats,
  fetchReferralLink,
  fetchRecentReferrals,
} from '@/services/userAffiliateService';
import AffiliateStatCard from '@/components/user-dashboard/user-affiliate/AffiliateStatCard';
import ReferralLinkCard from '@/components/user-dashboard/user-affiliate/ReferralLinkCard';
import RecentReferralsCard from '@/components/user-dashboard/user-affiliate/RecentReferralsCard';

export default function AffiliateReferralPage() {
  const [stats, setStats] = useState([]);
  const [referralLink, setReferralLink] = useState(null);
  const [referrals, setReferrals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    async function loadData() {
      try {
        const [st, link, refs] = await Promise.all([
          fetchAffiliateStats(),
          fetchReferralLink(),
          fetchRecentReferrals(),
        ]);
        setStats(st);
        setReferralLink(link);
        setReferrals(refs);
      } catch (error) {
        console.error('Failed to load affiliate data', error);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const handleCopyLink = async () => {
    if (!referralLink?.link) return;
    try {
      await navigator.clipboard.writeText(referralLink.link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center py-20">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl animate-in space-y-6 p-4 fade-in duration-500 sm:p-6 lg:pb-20">
      <div className="mb-2 flex flex-col gap-1">
        <h1 className="text-2xl font-black tracking-tight text-gray-900">Referral</h1>
        <p className="text-sm font-medium tracking-tight text-gray-400">
          Share your referral link and monitor recent signups
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {stats.map((stat) => (
          <AffiliateStatCard key={stat.id} {...stat} />
        ))}
      </div>

      <ReferralLinkCard referralLink={referralLink} copied={copied} onCopy={handleCopyLink} />
      <RecentReferralsCard referrals={referrals} />
    </div>
  );
}
