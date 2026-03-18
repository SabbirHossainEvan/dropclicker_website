

'use client';
import { TrendingUp, Package, ShoppingCart, ArrowUp } from 'lucide-react';

const icons = { Package, ShoppingCart };

export default function RevenueCard({ revenue, stats }) {
  if (!revenue) return null;

  return (
    <div className="flex flex-col lg:flex-row gap-4 sm:gap-6">
      {/* Revenue Card - Wider */}
      <div className="flex-[1.5]  rounded-2xl  p-5 flex flex-col justify-between">
        <div>
          <p className="text-[30px] font-bold text-[#000000] mb-1">Revenue</p>
          
        </div>
        <div className="flex items-center  gap-2">
          <h2 className="text-[28px]  text-gray-900 ">{revenue.amount}</h2>
          <div className="flex items-center gap-1 bg-[#1093F1] h-[32px] text-white rounded-full px-3 py-1 text-xs font-bold whitespace-nowrap">
              <svg
    className="w-3 h-3"
    viewBox="0 0 14 15"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12.1949 7.59301C12.1633 7.55067 12.0697 7.4251 12.0091 7.34489C11.8879 7.18441 11.7124 6.95426 11.4966 6.67772C11.0641 6.1236 10.4739 5.38813 9.83791 4.6556C9.19759 3.9181 8.53044 3.20637 7.9425 2.68687C7.64739 2.42612 7.39571 2.23487 7.19559 2.11422C7.10025 2.05675 7.0363 2.02738 7.00011 2.01266C6.96392 2.02738 6.89996 2.05675 6.80461 2.11423C6.60448 2.23488 6.3528 2.42613 6.05768 2.68688C5.46974 3.20638 4.80258 3.9181 4.16224 4.6556C3.52622 5.38812 2.93599 6.12358 2.50355 6.6777C2.28774 6.95423 1.92644 7.43249 1.80523 7.59297C1.47772 8.03766 0.851718 8.13266 0.407024 7.80514C-0.0376695 7.47763 -0.13226 6.85108 0.195255 6.40639L0.1976 6.40329C0.32653 6.23259 0.705054 5.73145 0.926863 5.44723C1.37238 4.87636 1.9857 4.11183 2.65205 3.34437C3.31409 2.58187 4.04813 1.79361 4.73342 1.18811C5.07492 0.886372 5.42787 0.608877 5.77204 0.401397C6.08876 0.210464 6.52398 3.60719e-06 7.00011 -3.0597e-07C7.47625 -4.45742e-06 7.91145 0.210458 8.22817 0.401392C8.57234 0.608874 8.92529 0.886372 9.26678 1.18811C9.95207 1.79362 10.6861 2.58189 11.3481 3.34439C12.0145 4.11186 12.6278 4.8764 13.0733 5.44727C13.2964 5.73324 13.4785 5.97184 13.6051 6.13949C13.6679 6.22261 13.7691 6.35851 13.804 6.40524L13.8049 6.40645C14.1324 6.85115 14.0378 7.47769 13.5931 7.8052C13.1484 8.1327 12.5224 8.03769 12.1949 7.59301Z"
      fill="white"
    />
    <path
      opacity="0.4"
      d="M13.8925 14.4511C13.7223 14.7878 13.3772 15 13 15L1.00002 15C0.622819 15 0.277709 14.7877 0.107553 14.4511C-0.0626033 14.1144 -0.0288508 13.7107 0.194838 13.4069L0.196736 13.4044C0.232475 13.3564 0.332841 13.2218 0.395034 13.1394C0.521658 12.9718 0.703677 12.7332 0.926847 12.4472C1.37236 11.8764 1.98569 11.1118 2.65204 10.3444C3.31408 9.58187 4.04811 8.79361 4.7334 8.18811C5.0749 7.88637 5.42785 7.60888 5.77202 7.4014C6.08874 7.21046 6.52394 7 7.00007 7C7.4762 7 7.9114 7.21046 8.22812 7.40139C8.57229 7.60887 8.92524 7.88637 9.26674 8.18811C9.95202 8.79362 10.686 9.58189 11.3481 10.3444C12.0144 11.1119 12.6277 11.8764 13.0732 12.4473C13.2964 12.7332 13.4784 12.9718 13.605 13.1395C13.6678 13.2226 13.7691 13.3585 13.8039 13.4052L13.8048 13.4065C14.0285 13.7102 14.0627 14.1145 13.8925 14.4511Z"
      fill="white"
    />
  </svg> {revenue.growthPercent}
          </div>
          <div className="bg-[#1093F1] flex items-center h-[32px] text-white rounded-full px-3 py-1 text-xs font-bold">
            {revenue.growthAmount}
          </div>
        </div>
      </div>

      {/* Stat Cards */}
      {stats.map((stat) => {
        const Icon = icons[stat.icon] || Package;
        const iconColor =
          stat.color === 'blue' ? 'text-blue-600 bg-blue-50' :
            stat.color === 'green' ? 'text-green-600 bg-green-50' :
              stat.color === 'orange' ? 'text-orange-500 bg-orange-50' :
                'text-blue-600 bg-blue-50';

        return (
          <div
            key={stat.id}
            className="flex-1 bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex flex-col justify-between"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className={`p-2.5 rounded-lg ${iconColor}`}>
                <Icon size={20} />
              </div>
              <span className="text-sm font-bold text-gray-600 truncate">{stat.label}</span>
            </div>
            <div className="flex items-end justify-between">
              <span className="text-3xl font-bold text-gray-900">{stat.value}</span>
              {stat.trend && (
                <div className="flex items-center gap-0.5 text-green-500 font-bold text-sm mb-1">
                  <ArrowUp size={14} /> {stat.trend}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}