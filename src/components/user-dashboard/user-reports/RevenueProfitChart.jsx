'use client';

import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

export default function RevenueProfitChart({ data }) {
  return (
    <div className="rounded-[16px] border border-[#ece6f6] bg-white p-4 shadow-[0_8px_22px_rgba(37,27,74,0.04)]">
      <h2 className="text-[18px] font-semibold text-[#20222a]">Revenue vs Profit</h2>
      <div className="mt-4 h-[220px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="#f1edf7" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#8b8794', fontSize: 10 }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#8b8794', fontSize: 12 }} />
            <Tooltip />
            <Legend iconType="circle" wrapperStyle={{ fontSize: '11px' }} />
            <Bar dataKey="revenue" fill="#2490ea" radius={[4, 4, 0, 0]} />
            <Bar dataKey="profit" fill="#22c55e" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
