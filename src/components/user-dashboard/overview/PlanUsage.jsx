// 'use client';

// export default function PlanUsage({ planUsage }) {
//   if (!planUsage) return null;

//   return (
//     <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
//       <div className="mb-6">
//         <h3 className="font-bold text-gray-900">Plan Usage</h3>
//         <p className="text-xs text-gray-400">Current plan: {planUsage.planName}</p>
//       </div>

//       <div className="space-y-5 mb-6">
//         {planUsage.usages.map((usage, idx) => (
//           <div key={idx}>
//             <div className="flex justify-between text-sm font-semibold text-gray-700 mb-1.5">
//               <span>{usage.label}</span>
//               <span>{usage.percent}%</span>
//             </div>
//             <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
//               <div 
//                 className={`h-full ${usage.color} rounded-full transition-all duration-700`}
//                 style={{ width: `${usage.percent}%` }}
//               />
//             </div>
//           </div>
//         ))}
//       </div>

//       <button className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold text-sm shadow-md shadow-blue-200 hover:from-blue-600 hover:to-blue-700 transition-all active:scale-[0.98]">
//         Upgrade Plan
//       </button>
//     </div>
//   );
// }

'use client';

export default function PlanUsage({ planUsage }) {
  if (!planUsage) return null;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6">
      <div className="mb-4 sm:mb-6">
        <h3 className="font-bold text-gray-900">Plan Usage</h3>
        <p className="text-xs text-gray-400">Current plan: {planUsage.planName}</p>
      </div>

      <div className="space-y-4 sm:space-y-5 mb-5 sm:mb-6">
        {planUsage.usages.map((usage, idx) => (
          <div key={idx}>
            <div className="flex justify-between text-sm font-semibold text-gray-700 mb-1.5">
              <span>{usage.label}</span>
              <span>{usage.percent}%</span>
            </div>
            <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
              <div
                className={`h-full ${usage.color} rounded-full transition-all duration-700`}
                style={{ width: `${usage.percent}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <button className="w-full py-2.5 sm:py-3 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold text-sm shadow-md shadow-blue-200 hover:from-blue-600 hover:to-blue-700 transition-all active:scale-[0.98]">
        Upgrade Plan
      </button>
    </div>
  );
}