'use client';

import { Pie, PieChart, ResponsiveContainer, Cell } from 'recharts';

export default function ProfitMarginGauge({ gauge }) {
  const chartData = [
    { name: 'Used', value: gauge.value },
    { name: 'Remaining', value: gauge.total - gauge.value },
  ];

  return (
    <div className="rounded-[16px] border border-[#ece6f6] bg-white p-4 shadow-[0_8px_22px_rgba(37,27,74,0.04)]">
      <h2 className="text-[18px] font-semibold text-[#20222a]">Profit Margin Distribution</h2>
      <div className="relative mt-4 h-[220px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              innerRadius={64}
              outerRadius={82}
              startAngle={90}
              endAngle={-270}
              stroke="none"
            >
              <Cell fill="#2490ea" />
              <Cell fill="#686b73" />
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="text-[28px] font-semibold text-[#20222a]">
            {gauge.value}/{gauge.total}
          </span>
        </div>
      </div>
      <p className="mt-2 text-[11px] text-[#5d5964]">{gauge.note}</p>
    </div>
  );
}
