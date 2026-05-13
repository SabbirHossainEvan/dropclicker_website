'use client';

import { useMemo, useState } from 'react';
import { Download, Image as ImageIcon } from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

const performanceDataByRange = {
  Day: [
    { label: '6AM', value: 18 },
    { label: '9AM', value: 42 },
    { label: '12PM', value: 76 },
    { label: '3PM', value: 64 },
    { label: '6PM', value: 98 },
    { label: '9PM', value: 121 },
  ],
  Week: [
    { label: 'Mon', value: 120 },
    { label: 'Tue', value: 180 },
    { label: 'Wed', value: 240 },
    { label: 'Thu', value: 210 },
    { label: 'Fri', value: 310 },
    { label: 'Sat', value: 360 },
    { label: 'Sun', value: 420 },
  ],
  Month: [
    { label: 'Jan', value: 100 },
    { label: 'Feb', value: 230 },
    { label: 'Mar', value: 330 },
    { label: 'Apr', value: 490 },
    { label: 'May', value: 560 },
    { label: 'Jun', value: 740 },
    { label: 'Jul', value: 920 },
  ],
  Custom: [
    { label: 'Q1', value: 320 },
    { label: 'Q2', value: 540 },
    { label: 'Q3', value: 770 },
    { label: 'Q4', value: 980 },
  ],
};

const assetTabs = ['Recent Referrals', 'Instagram', 'Tiktok', 'Youtube', 'Email'];

const assetCards = [
  { id: 1, title: 'Story Template', size: '1080x1920' },
  { id: 2, title: 'Post Template', size: '1080x1080' },
  { id: 3, title: 'Reel Cover', size: '1080x1920' },
];

const captionTemplates = [
  'Just discovered DropClicker - the easiest way to start your dropshipping business! Use my link and get started today: https://dropclicker.com/ref/affiliate',
  'Making money online has never been easier with DropClicker! No inventory, no headaches. Click my link to try it: https://dropclicker.com/ref/affiliate',
  'Stop scrolling and start earning! DropClicker helped me launch my online store in minutes. Join me: https://dropclicker.com/ref/affiliate',
  'Want to start your own business? DropClicker makes dropshipping simple and profitable. Get 20% off with my link: https://dropclicker.com/ref/affiliate',
];

export default function AffiliatePage() {
  const [selectedRange, setSelectedRange] = useState('Month');
  const [selectedTab, setSelectedTab] = useState('Instagram');
  const [copiedCaption, setCopiedCaption] = useState('');

  const chartData = useMemo(
    () => performanceDataByRange[selectedRange] || performanceDataByRange.Month,
    [selectedRange]
  );

  const handleAssetDownload = (asset) => {
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1080" viewBox="0 0 1080 1080">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#b4e3e8" />
            <stop offset="100%" stop-color="#e8f4ff" />
          </linearGradient>
        </defs>
        <rect width="1080" height="1080" rx="48" fill="url(#bg)" />
        <text x="80" y="130" font-family="Arial, sans-serif" font-size="52" font-weight="700" fill="#2b2452">
          DropClicker
        </text>
        <text x="80" y="540" font-family="Arial, sans-serif" font-size="68" font-weight="700" fill="#2b2452">
          ${asset.title}
        </text>
        <text x="80" y="620" font-family="Arial, sans-serif" font-size="34" fill="#6f48c8">
          Size: ${asset.size}
        </text>
        <text x="80" y="920" font-family="Arial, sans-serif" font-size="32" fill="#5f6070">
          Share your DropClicker referral link and earn commissions
        </text>
      </svg>
    `.trim();

    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${asset.title.toLowerCase().replace(/\s+/g, '-')}.svg`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleCaptionCopy = async (caption) => {
    try {
      await navigator.clipboard.writeText(caption);
      setCopiedCaption(caption);
      setTimeout(() => {
        setCopiedCaption((current) => (current === caption ? '' : current));
      }, 2000);
    } catch (error) {
      console.error('Failed to copy caption', error);
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-4 p-4 sm:p-6 lg:pb-20">
      <section className="rounded-[18px] border border-[#e9e4f4] bg-white p-4 shadow-[0_10px_28px_rgba(29,20,61,0.05)] sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <h1 className="text-[18px] font-semibold text-[#20222a] sm:text-[22px]">
              Performance Overview
            </h1>
            <p className="mt-1 text-[12px] text-[#8c8794]">
              Track your affiliate earnings and referrals over time
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {['Day', 'Week', 'Month', 'Custom'].map((range) => (
              <button
                key={range}
                onClick={() => setSelectedRange(range)}
                className={`rounded-[8px] px-4 py-2 text-[12px] font-medium transition-colors ${
                  selectedRange === range
                    ? 'bg-[#2296f3] text-white'
                    : 'border border-[#ebe7f3] bg-white text-[#5f6070] hover:bg-[#f8f7fb]'
                }`}
              >
                {range}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 h-[260px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 12, right: 6, left: -18, bottom: 0 }}>
              <defs>
                <linearGradient id="affiliateFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7ce5a5" stopOpacity={0.75} />
                  <stop offset="100%" stopColor="#7ce5a5" stopOpacity={0.06} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} stroke="#f1edf7" />
              <XAxis
                dataKey="label"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#8b8794', fontSize: 12 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#8b8794', fontSize: 12 }}
                tickFormatter={(value) => `£${value}`}
              />
              <Tooltip formatter={(value) => [`£${value}`, `${selectedRange} Earnings`]} />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#00c950"
                strokeWidth={2.2}
                fill="url(#affiliateFill)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="rounded-[18px] border border-[#e9e4f4] bg-white shadow-[0_10px_28px_rgba(29,20,61,0.05)]">
        <div className="border-b border-[#efebf7] px-4 py-4 sm:px-5">
          <h2 className="text-[18px] font-semibold text-[#20222a] sm:text-[22px]">
            Content & Promotional Assets
          </h2>
          <p className="mt-1 text-[12px] text-[#8c8794]">
            Download ready-made graphics and templates to promote your referral link across social media
          </p>

          <div className="mt-4 flex flex-wrap gap-5">
            {assetTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setSelectedTab(tab)}
                className={`border-b-2 pb-2 text-[12px] font-medium transition-colors ${
                  selectedTab === tab
                    ? 'border-[#2296f3] text-[#2296f3]'
                    : 'border-transparent text-[#7f7a88] hover:text-[#20222a]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-5 p-4 sm:p-5">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {assetCards.map((asset) => (
              <div
                key={asset.id}
                className="rounded-[12px] border border-[#e9e4f4] bg-[#f8f7fc] p-3"
              >
                <div className="flex h-[124px] items-center justify-center rounded-[8px] bg-[#a9dbe0] text-white">
                  <ImageIcon size={30} strokeWidth={1.7} />
                </div>
                <div className="mt-3">
                  <h3 className="text-[13px] font-semibold text-[#20222a]">{asset.title}</h3>
                  <p className="mt-1 text-[10px] text-[#8c8794]">{asset.size}</p>
                </div>
                <button
                  onClick={() => handleAssetDownload(asset)}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-[6px] bg-[#6f48c8] py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-[#613cb8]"
                >
                  <Download size={14} />
                  Download
                </button>
              </div>
            ))}
          </div>

          <div>
            <h3 className="text-[18px] font-semibold text-[#20222a]">Caption Templates</h3>
            <div className="mt-3 space-y-3">
              {captionTemplates.map((caption, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 rounded-[10px] border border-[#ece8f4] bg-[#faf9fd] px-3 py-3"
                >
                  <p className="flex-1 truncate text-[12px] text-[#716d78]">{caption}</p>
                  <button
                    onClick={() => handleCaptionCopy(caption)}
                    className={`rounded-[6px] px-4 py-2 text-[12px] font-medium text-white transition-colors ${
                      copiedCaption === caption
                        ? 'bg-[#23b26d] hover:bg-[#1ea05f]'
                        : 'bg-[#2296f3] hover:bg-[#1187e8]'
                    }`}
                  >
                    {copiedCaption === caption ? 'Copied' : 'Copy'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
