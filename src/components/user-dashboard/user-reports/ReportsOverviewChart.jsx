'use client';

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

export default function ReportsOverviewChart({ activeMetric, series, onMetricChange }) {
  const data = series[activeMetric] || [];

  return (
    <div className="rounded-[16px] border border-[#ece6f6] bg-white p-4 shadow-[0_8px_22px_rgba(37,27,74,0.04)]">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-[18px] font-semibold text-[#20222a]">Performance Overview</h2>
          <p className="mt-1 text-[12px] text-[#8c8794]">Track your key metrics over time</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {['Revenue', 'Profit', 'Orders', 'Margin'].map((metric) => (
            <button
              key={metric}
              onClick={() => onMetricChange(metric)}
              className={`rounded-[8px] px-3 py-1.5 text-[11px] font-medium transition-colors ${
                activeMetric === metric
                  ? 'bg-[#2296f3] text-white'
                  : 'border border-[#e8e2f3] bg-white text-[#6c6875] hover:bg-[#f8f7fb]'
              }`}
            >
              {metric}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 12, right: 8, left: -18, bottom: 0 }}>
            <defs>
              <linearGradient id="reportsFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2c8cf4" stopOpacity={0.65} />
                <stop offset="100%" stopColor="#2c8cf4" stopOpacity={0.08} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke="#f1edf7" />
            <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fill: '#8b8794', fontSize: 12 }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#8b8794', fontSize: 12 }} tickFormatter={(value) => `£${value}`} />
            <Tooltip formatter={(value) => [`£${value}`, activeMetric]} />
            <Area type="monotone" dataKey="value" stroke="#2c8cf4" strokeWidth={2.4} fill="url(#reportsFill)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
