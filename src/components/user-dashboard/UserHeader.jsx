'use client';

import { Search, Bell, Menu } from 'lucide-react';
import { useUserNavigation } from '@/context/UserNavigationContext';

export default function UserHeader() {
  const { setSidebarOpen } = useUserNavigation();

  return (
    <header className="sticky top-0 z-30 bg-[#35126f] shadow-[0_10px_24px_rgba(25,10,58,0.18)]">
      <div className="flex h-[68px] items-center gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSidebarOpen(true)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 lg:hidden"
            aria-label="Open menu"
          >
            <Menu size={20} />
          </button>
        </div>

        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#5e586f]" />
          <input
            type="text"
            placeholder="Search products"
            className="h-11 w-full rounded-[10px] border-none bg-white pl-12 pr-4 text-[15px] text-[#241f39] outline-none placeholder:text-[#8f8a9f]"
          />
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden h-11 items-center gap-2 rounded-full bg-white px-3.5 shadow-sm sm:flex">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#eef7df]">
              <svg width="16" height="18" viewBox="0 0 22 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18.5503 4.62136C18.5337 4.50018 18.4278 4.43293 18.3399 4.4256C18.2527 4.41828 16.5442 4.39231 16.5442 4.39231C16.5442 4.39231 15.1153 3.0047 14.9741 2.86354C14.8329 2.72238 14.5573 2.765 14.4501 2.79696C14.4488 2.79762 14.1818 2.88019 13.7323 3.01935C13.6571 2.77565 13.5465 2.47602 13.3887 2.17506C12.88 1.20427 12.135 0.690902 11.2347 0.68957C11.2334 0.68957 11.2327 0.68957 11.2314 0.68957C11.1688 0.68957 11.1069 0.695563 11.0443 0.700889C11.0177 0.668929 10.991 0.637634 10.9631 0.607006C10.5709 0.187526 10.0682 -0.0168873 9.4656 0.00109045C8.30304 0.0343825 7.14514 0.874008 6.2063 2.36549C5.54579 3.41486 5.04308 4.73322 4.90059 5.75396C3.56558 6.16745 2.63207 6.45642 2.61143 6.46308C1.9376 6.67482 1.91629 6.69546 1.8284 7.33067C1.76315 7.81074 0 21.4445 0 21.4445L14.7757 24L21.1797 22.408C21.1797 22.408 18.567 4.74254 18.5503 4.62136Z" fill="#95BF47" />
                <path d="M18.3399 4.4256C18.2527 4.41828 16.5442 4.39231 16.5442 4.39231C16.5442 4.39231 15.1153 3.0047 14.9741 2.86354C14.9215 2.81094 14.8509 2.78432 14.7763 2.773L14.777 23.9993L21.1797 22.408C21.1797 22.408 18.567 4.74254 18.5503 4.62136C18.5337 4.50018 18.4278 4.43293 18.3399 4.4256Z" fill="#5E8E3E" />
                <path d="M11.2267 7.71887L10.483 10.5014C10.483 10.5014 9.65336 10.1239 8.66991 10.1858C7.2277 10.277 7.21238 11.1866 7.22703 11.415C7.3056 12.6594 10.5795 12.9311 10.7633 15.8461C10.9078 18.1393 9.54682 19.708 7.58592 19.8318C5.23217 19.9803 3.93644 18.5921 3.93644 18.5921L4.43516 16.4707C4.43516 16.4707 5.73954 17.4548 6.78358 17.3889C7.4654 17.3456 7.7091 16.791 7.68446 16.3988C7.58192 14.7755 4.9159 14.8713 4.74744 12.204C4.60561 9.95943 6.07979 7.68491 9.33242 7.47983C10.5855 7.39927 11.2267 7.71887 11.2267 7.71887Z" fill="white" />
              </svg>
            </div>
            <span className="text-[14px] font-semibold text-[#1d1c21]">Connected</span>
            <span className="h-2.5 w-2.5 rounded-full bg-[#22c55e]" />
          </div>

          <button className="flex h-11 w-11 items-center justify-center rounded-full border border-white/70 text-white transition-colors hover:bg-white/10">
            <Bell size={18} strokeWidth={1.8} />
          </button>
        </div>
      </div>
    </header>
  );
}
