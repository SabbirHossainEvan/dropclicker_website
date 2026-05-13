'use client';

import * as Icons from 'lucide-react';

export default function ReportStatCard({ stat }) {
  const Icon = Icons[stat.icon] || Icons.BarChart3;

  return (
    <div className="rounded-[14px] border border-[#ece6f6] bg-white p-4 shadow-[0_8px_22px_rgba(37,27,74,0.04)]">
      <div className="flex items-center gap-3">
        <div className={`flex h-9 w-9 items-center justify-center rounded-full ${stat.iconClassName}`}>
          <Icon size={18} />
        </div>
        <p className="text-[13px] font-medium text-[#2e2f38]">{stat.title}</p>
      </div>
      <p className="mt-3 text-[18px] font-semibold text-[#171923] sm:text-[32px]">{stat.value}</p>
      <p className="mt-1 text-[11px] text-[#22c55e]">{stat.change}</p>
    </div>
  );
}
