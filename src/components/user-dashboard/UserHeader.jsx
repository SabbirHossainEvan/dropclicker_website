'use client';

import { Search, Bell, ShoppingBag } from 'lucide-react';
import { useUserNavigation } from '@/context/UserNavigationContext';

/**
 * UserHeader Component
 * * A rounded "pill-style" header for the user dashboard.
 * Matches the white card aesthetic with Shopify connection status.
 */
export default function UserHeader() {
  const { activePage } = useUserNavigation();

  // TODO: Fetch Shopify connection status from API on mount
  // This state will drive the badge text and the color of the status dot
  const isConnected = false; 

  return (
    <header className="flex items-center justify-between px-6 py-3 bg-white rounded-2xl border border-gray-100 shadow-sm mb-6">
      {/* Left Side: Dynamic Page Title */}
      <div>
        <h1 className="text-[20px] font-bold text-[#2d2d2d] tracking-tight">
          {activePage || 'Dashboard Overview'}
          {/* TODO: Implement a route-to-title mapper once Next.js dynamic routing is finalized */}
        </h1>
      </div>

      {/* Right Side: Shopify Badge & Action Buttons */}
      <div className="flex items-center gap-3">
        
        {/* Shopify Connection Badge */}
        <div className="flex items-center gap-2.5 border border-gray-200 rounded-full px-4 py-2 transition-all duration-200">
          <ShoppingBag size={18} className="text-[#5e8e3e] fill-current opacity-90" />
          <span className="text-[14px] text-gray-800 font-semibold">
            {isConnected ? 'Connected' : 'Not Connected'}
          </span>
          {/* Status Dot: Grey for disconnected, Green for connected */}
          <span 
            className={`w-2 h-2 rounded-full mt-0.5 ${
              isConnected ? 'bg-green-500' : 'bg-[#535a66]'
            }`} 
          />
        </div>

        {/* Action Buttons Group */}
        <div className="flex items-center gap-2.5">
          {/* Search Button */}
          <button 
            className="rounded-full border border-gray-200 p-2.5 hover:bg-gray-50 transition-colors group"
            aria-label="Search"
          >
            <Search size={18} className="text-gray-400 group-hover:text-gray-600" />
            {/* TODO: Add onClick handler to trigger global search modal */}
          </button>

          {/* Notification Bell */}
          <button 
            className="rounded-full border border-gray-200 p-2.5 hover:bg-gray-50 transition-colors group relative"
            aria-label="Notifications"
          >
            <Bell size={18} className="text-gray-400 group-hover:text-gray-600" />
            {/* TODO: Add unread notification dot indicator based on real-time API state */}
          </button>
        </div>

      </div>
    </header>
  );
}