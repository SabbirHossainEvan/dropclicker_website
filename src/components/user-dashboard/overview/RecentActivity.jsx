// 'use client';
// import { ShoppingCart, Package, CreditCard, AlertCircle } from 'lucide-react';

// const activityIcons = { ShoppingCart, Package, CreditCard, AlertCircle };

// export default function RecentActivity({ activities }) {
//   return (
//     <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
//       <div className="mb-6">
//         <h3 className="font-bold text-gray-900">Recent Activity</h3>
//         <p className="text-xs text-gray-400">Latest events and updates from your dashboard</p>
//       </div>

//       <div className="relative space-y-6">
//         {/* The Timeline Line */}
//         <div className="absolute left-[17px] top-2 bottom-2 w-0.5 bg-gray-50" />

//         {activities.map((item) => {
//           const Icon = activityIcons[item.icon];
//           return (
//             <div key={item.id} className="relative flex items-start gap-3 z-10">
//               <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${item.bgColor} ${item.color}`}>
//                 <Icon size={18} />
//               </div>
//               <div className="flex-1 min-w-0">
//                 <p className="text-sm font-bold text-gray-900">{item.title}</p>
//                 <p className="text-xs text-gray-400">{item.subtitle}</p>
//               </div>
//               <span className="text-[10px] font-medium text-gray-400 whitespace-nowrap pt-1">
//                 {item.time}
//               </span>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }

'use client';
import { ShoppingCart, Package, CreditCard, AlertCircle } from 'lucide-react';

const activityIcons = { ShoppingCart, Package, CreditCard, AlertCircle };

export default function RecentActivity({ activities }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6">
      <div className="mb-4 sm:mb-6">
        <h3 className="font-bold text-gray-900">Recent Activity</h3>
        <p className="text-xs text-gray-400">Latest events and updates from your dashboard</p>
      </div>

      <div className="relative space-y-4 sm:space-y-6">
        {/* Timeline line */}
        <div className="absolute left-[17px] top-2 bottom-2 w-0.5 bg-gray-50" />

        {activities.map((item) => {
          const Icon = activityIcons[item.icon];
          return (
            <div key={item.id} className="relative flex items-start gap-3 z-10">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${item.bgColor} ${item.color}`}>
                <Icon size={16} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-gray-900 leading-tight">{item.title}</p>
                <p className="text-xs text-gray-400 mt-0.5">{item.subtitle}</p>
              </div>
              <span className="text-[10px] font-medium text-gray-400 whitespace-nowrap pt-1 flex-shrink-0">
                {item.time}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}