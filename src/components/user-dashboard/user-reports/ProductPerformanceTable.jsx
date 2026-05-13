'use client';

import { Search, SlidersHorizontal } from 'lucide-react';

export default function ProductPerformanceTable({ rows }) {
  const headers = [
    'Product Name',
    'Sales',
    'Revenue',
    'Cost',
    'Profit',
    'Margin %',
    'Orders',
    'Refunds',
    'category',
  ];

  return (
    <div className="rounded-[18px] border border-[#ece6f6] bg-white p-4 shadow-[0_8px_22px_rgba(37,27,74,0.04)]">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-[18px] font-semibold text-[#20222a]">Product Performance</h2>
          <p className="mt-1 text-[12px] text-[#8c8794]">
            Detailed breakdown of each product&apos;s metrics
          </p>
        </div>

        <div className="flex gap-3">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#b2abb8]"
            />
            <input
              placeholder="Search by Order# or Customer"
              className="w-[314px] rounded-[12px] border border-[#d7c8f5] bg-white py-3 pl-11 pr-4 text-[14px] text-[#2a2f3a] outline-none placeholder:text-[#d3ccd9] focus:border-[#c6b2f0] focus:ring-1 focus:ring-[#efe7ff]"
            />
          </div>

          <button className="flex items-center gap-2 rounded-[12px] border border-[#e8dfd3] bg-white px-5 py-3 text-[14px] font-semibold text-[#1f2329] transition-colors hover:bg-[#faf8f3]">
            <SlidersHorizontal size={16} />
            Filter
          </button>
        </div>
      </div>

      <div className="mt-4 overflow-hidden rounded-[14px] border border-[#ccd7e5]">
        <div className="max-h-[350px] overflow-auto">
          <table className="min-w-full border-collapse">
            <thead className="sticky top-0 z-10 bg-[#f7f9fc]">
              <tr className="text-left">
                {headers.map((head, index) => (
                  <th
                    key={head}
                    className={`px-4 py-4 text-[12px] font-medium text-[#5f6675] ${
                      index < headers.length - 1 ? 'border-r border-[#d9e2ec]' : ''
                    }`}
                  >
                    {head}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {rows.map((row) => (
                <tr key={row.id} className="border-b border-dashed border-[#d9e2ec] last:border-b-0">
                  <td className="px-4 py-6 text-[14px] text-[#2a2f3a]">{row.name}</td>
                  <td className="px-4 py-6 text-[14px] text-[#2a2f3a]">{row.sales}</td>
                  <td className="px-4 py-6 text-[14px] text-[#2a2f3a]">{row.revenue}</td>
                  <td className="px-4 py-6 text-[14px] text-[#2a2f3a]">{row.cost}</td>
                  <td className="px-4 py-6 text-[14px] font-semibold text-[#08a34b]">{row.profit}</td>
                  <td className="px-4 py-6 text-[14px] text-[#2a2f3a]">{row.margin}</td>
                  <td className="px-4 py-6 text-[14px] text-[#2a2f3a]">{row.orders}</td>
                  <td className="px-4 py-6 text-[14px] text-[#2a2f3a]">{row.refunds}</td>
                  <td className="px-4 py-6 text-[14px] text-[#2a2f3a]">{row.category}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
