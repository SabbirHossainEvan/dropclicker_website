'use client';
import { TrendingUp, Package, ShoppingCart, ArrowUp } from 'lucide-react';

const icons = { Package, ShoppingCart };

export default function RevenueCard({ revenue, stats }) {
  return (
    <div className="flex gap-4">
      {/* Revenue Card */}
      <div className="flex-1 bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <p className="text-sm font-bold text-gray-900 mb-1">Revenue</p>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">{revenue.amount}</h2>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-blue-50 text-blue-600 rounded-full px-2 py-0.5 text-xs font-bold">
            <TrendingUp size={12} /> {revenue.growthPercent}
          </div>
          <div className="bg-blue-50 text-blue-600 rounded-full px-2 py-0.5 text-xs font-bold">
            {revenue.growthAmount}
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      {stats.map((stat) => {
        const Icon = icons[stat.icon];
        const iconColor = stat.color === 'blue' ? 'text-blue-600 bg-blue-50' : 
                          stat.color === 'green' ? 'text-green-600 bg-green-50' : 
                          'text-orange-500 bg-orange-50';
        
        return (
          <div key={stat.id} className="w-64 bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-2 rounded-xl ${iconColor}`}>
                <Icon size={20} />
              </div>
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{stat.label}</span>
            </div>
            <div className="flex items-end justify-between">
              <span className="text-2xl font-bold text-gray-900">{stat.value}</span>
              {stat.trend && (
                <div className="flex items-center gap-0.5 text-green-500 font-bold text-xs mb-1">
                  <ArrowUp size={12} /> {stat.trend}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}