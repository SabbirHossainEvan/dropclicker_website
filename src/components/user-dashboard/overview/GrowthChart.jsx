// 'use client';
// import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
// import { ChevronDown } from 'lucide-react';

// export default function GrowthChart({ data, period, onPeriodChange }) {
//   return (
//     <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 h-full">
//       <div className="flex items-center justify-between mb-8">
//         <h3 className="font-bold text-gray-900">Growth Trend</h3>
//         <div className="relative inline-block">
//           <select 
//             value={period}
//             onChange={(e) => onPeriodChange(e.target.value)}
//             className="appearance-none bg-gray-50 border border-gray-100 rounded-lg px-3 py-1.5 pr-8 text-sm font-semibold text-gray-600 focus:outline-none cursor-pointer"
//           >
//             <option value="month">This Month</option>
//             <option value="quarter">Last 3 Months</option>
//             <option value="year">This Year</option>
//           </select>
//           <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
//         </div>
//       </div>

//       <div className="h-[220px] w-full">
//         <ResponsiveContainer width="100%" height="100%">
//           <AreaChart data={data}>
//             <defs>
//               <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
//                 <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
//                 <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
//               </linearGradient>
//             </defs>
//             <XAxis 
//               dataKey="month" 
//               axisLine={false} 
//               tickLine={false} 
//               tick={{ fill: '#9ca3af', fontSize: 12 }} 
//               dy={10}
//             />
//             <YAxis 
//               axisLine={false} 
//               tickLine={false} 
//               tick={{ fill: '#9ca3af', fontSize: 12 }} 
//               tickFormatter={(value) => `${value / 1000}K`}
//             />
//             <Tooltip />
//             <Area 
//               type="monotone" 
//               dataKey="value" 
//               stroke="#3b82f6" 
//               strokeWidth={2}
//               fillOpacity={1} 
//               fill="url(#colorValue)" 
//             />
//           </AreaChart>
//         </ResponsiveContainer>
//       </div>
//     </div>
//   );
// }
'use client';
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { ChevronDown } from 'lucide-react';

export default function GrowthChart({ data, period, onPeriodChange }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6 h-full">
      <div className="flex items-center justify-between gap-3 mb-6 sm:mb-8">
        <h3 className="font-bold text-gray-900">Growth Trend</h3>
        <div className="relative inline-block flex-shrink-0">
          <select
            value={period}
            onChange={(e) => onPeriodChange(e.target.value)}
            className="appearance-none bg-gray-50 border border-gray-100 rounded-lg px-3 py-1.5 pr-8 text-sm font-semibold text-gray-600 focus:outline-none cursor-pointer"
          >
            <option value="month">This Month</option>
            <option value="quarter">Last 3 Months</option>
            <option value="year">This Year</option>
          </select>
          <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
        </div>
      </div>

      {/* Chart height: shorter on mobile */}
      <div className="h-[180px] sm:h-[220px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#3b82f6" stopOpacity={0.1} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#9ca3af', fontSize: 11 }}
              dy={10}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#9ca3af', fontSize: 11 }}
              tickFormatter={(v) => `${v / 1000}K`}
              width={36}
            />
            <Tooltip />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#3b82f6"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorValue)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}