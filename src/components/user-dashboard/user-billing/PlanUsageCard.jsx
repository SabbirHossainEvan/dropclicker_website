// // 'use client';

// // export default function PlanUsageCard({ planUsage }) {
// //   if (!planUsage) return null;
// //   return (
// //     <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
// //       <div className="mb-6">
// //         <h3 className="font-bold text-gray-900 text-lg">Plan Usage</h3>
// //         <p className="text-sm text-gray-400 capitalize">Current plan: {planUsage.planName}</p>
// //       </div>

// //       <div className="space-y-5">
// //         {planUsage.usages.map((item, idx) => (
// //           <div key={idx}>
// //             <div className="flex justify-between items-center mb-2">
// //               <span className="text-sm font-medium text-gray-600">{item.label}</span>
// //               <span className="text-sm font-bold text-gray-900">{item.percent}%</span>
// //             </div>
// //             <div className="h-3 w-full bg-gray-100 rounded-full overflow-hidden">
// //               <div
// //                 className="h-full bg-blue-600 rounded-full transition-all duration-1000"
// //                 style={{ width: `${item.percent}%` }}
// //               />
// //             </div>
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // }





// 'use client';

// export default function PlanUsageCard({ planUsage }) {
//   if (!planUsage) return null;

//   return (
//     <div style={{
//       background: '#ffffff',
//       borderRadius: '16px',
//       border: '1px solid #e5e7eb',
//       boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
//       padding: '24px',
//     }}>
//       {/* Header */}
//       <div style={{ marginBottom: '24px' }}>
//         <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#111827', margin: 0 }}>
//           Plan Usage
//         </h3>
//         <p style={{ fontSize: '13px', color: '#9ca3af', margin: '3px 0 0 0' }}>
//           Current plan: {planUsage.planName}
//         </p>
//       </div>

//       {/* Rows */}
//       <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
//         {planUsage.usages.map((item, idx) => (
//           <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>

//             {/* Label */}
//             <span style={{
//               fontSize: '13.5px',
//               color: '#6b7280',
//               flexShrink: 0,
//               width: '72px',
//             }}>
//               {item.label}
//             </span>

//             {/* Track */}
//             <div style={{
//               flex: 1,
//               height: '20px',
//               borderRadius: '999px',
//               background: '#dbeafe',
//               position: 'relative',
//               overflow: 'visible',
//             }}>
//               {/* Fill */}
//               <div style={{
//                 height: '100%',
//                 width: `${item.percent}%`,
//                 borderRadius: '999px',
//                 background: 'linear-gradient(90deg, #7dd3fc 0%, #93c5fd 100%)',
//                 transition: 'width 1s ease',
//               }} />
//             </div>

//             {/* Percentage — outside bar, right after fill */}
//             <span style={{
//               fontSize: '13px',
//               fontWeight: 600,
//               color: '#374151',
//               flexShrink: 0,
//               width: '36px',
//             }}>
//               {item.percent}%
//             </span>

//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }


'use client';

export default function PlanUsageCard({ planUsage }) {
  // Fallback data for demonstration
  const data = planUsage || {
    planName: 'free',
    usages: [
      { label: 'Products', percent: 40 },
      { label: 'Orders', percent: 80 },
      { label: 'AI Credits', percent: 10 },
    ]
  };

  return (
    <div className="max-w-xl bg-white border border-gray-200 rounded-[24px] p-8 shadow-sm font-sans">
      {/* Header */}
      <div className="mb-8">
        <h3 className="text-[17px] font-bold text-gray-900 m-0">
          Plan Usage
        </h3>
        <p className="text-[14px] text-gray-400 mt-1 capitalize">
          Current plan: {data.planName}
        </p>
      </div>

      {/* Rows */}
      <div className="flex flex-col gap-6">
        {data.usages.map((item, idx) => (
          <div key={idx} className="flex items-center gap-4">

            {/* Label */}
            <span className="text-[15px] font-semibold text-gray-900 w-24 shrink-0">
              {item.label}
            </span>

            {/* Track Container */}
            <div className="relative flex-1 h-[31px] bg-[#EBF5FF] rounded-full flex items-center overflow-hidden">

              {/* Progress Fill */}
              <div
                className="h-full bg-[#82C8F6] rounded-full transition-all duration-700 ease-in-out"
                style={{ width: `${item.percent}%` }}
              />

              {/* Percentage Label */}
              <span className="ml-3 text-[14px] font-bold text-gray-800">
                {item.percent}%
              </span>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}