'use client';
import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Bell, Menu, User, ChevronDown, LogOut, Settings } from 'lucide-react';
import { useUserNavigation } from '@/context/UserNavigationContext';
import Image from 'next/image';

/**
 * Pixel-perfect UserHeader based on the provided design.
 * Features a dark theme, pill-shaped layout, centered search, and right-side actions.
 * Now includes a user dropdown for logout and profile info.
 */
export default function UserHeader() {
  const { setSidebarOpen } = useUserNavigation();
  const router = useRouter();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const isConnected = true;

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="flex items-center justify-between gap-2 sm:gap-4 px-3 sm:px-6 md:px-10 h-[64px] sm:h-[70px] bg-[#14083A] shadow-xl fixed top-0 left-0 w-full z-[100]">

      {/* Left: Logo & Mobile Toggle */}
      <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
        <button
          onClick={() => setSidebarOpen(true)}
          className="lg:hidden flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
          aria-label="Open menu"
        >
          <Menu size={18} className="sm:size-5" />
        </button>

        <div
          role="button"
          tabIndex={0}
          onClick={() => router.push('/')}
          className="flex items-center justify-center h-full cursor-pointer hover:opacity-80 transition-opacity"
        >
          <Image
            src="/logo.png"
            width={180}
            height={56}
            priority
            alt="DropClicker Logo"
            className="h-7 sm:h-9 md:h-10 w-auto object-contain"
          />
        </div>
      </div>

      {/* Center: Search Bar - Hidden on mobile/tablet, centered on desktop */}
      <div className="flex-1 max-w-4xl hidden lg:block px-4">
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-3 w-4 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
          </div>
          <input
            type="text"
            className="block w-full bg-white rounded-full h-11 pl-11 pr-4 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all border-none"
            placeholder="Search products..."
          />
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-1.5 sm:gap-3 md:gap-6 flex-shrink-0">

        {/* Shopify Connected Pill */}
        <div className="flex items-center gap-1.5 sm:gap-2 bg-white rounded-full px-2.5 sm:px-4 h-9 sm:h-11 shadow-sm border border-gray-100">
          <svg width="18" height="20" viewBox="0 0 22 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
            <path d="M18.5503 4.62136C18.5337 4.50018 18.4278 4.43293 18.3399 4.4256C18.2527 4.41828 16.5442 4.39231 16.5442 4.39231C16.5442 4.39231 15.1153 3.0047 14.9741 2.86354C14.8329 2.72238 14.5573 2.765 14.4501 2.79696C14.4488 2.79762 14.1818 2.88019 13.7323 3.01935C13.6571 2.77565 13.5465 2.47602 13.3887 2.17506C12.88 1.20427 12.135 0.690902 11.2347 0.68957C11.2334 0.68957 11.2327 0.68957 11.2314 0.68957C11.1688 0.68957 11.1069 0.695563 11.0443 0.700889C11.0177 0.668929 10.991 0.637634 10.9631 0.607006C10.5709 0.187526 10.0682 -0.0168873 9.4656 0.00109045C8.30304 0.0343825 7.14514 0.874008 6.2063 2.36549C5.54579 3.41486 5.04308 4.73322 4.90059 5.75396C3.56558 6.16745 2.63207 6.45642 2.61143 6.46308C1.9376 6.67482 1.91629 6.69546 1.8284 7.33067C1.76315 7.81074 0 21.4445 0 21.4445L14.7757 24L21.1797 22.408C21.1797 22.408 18.567 4.74254 18.5503 4.62136ZM12.9926 3.2484C12.6523 3.3536 12.2655 3.47345 11.846 3.60329C11.8373 3.01469 11.7674 2.1957 11.4931 1.48791C12.3753 1.65504 12.8095 2.65314 12.9926 3.2484ZM11.0729 3.84299C10.2986 4.0827 9.45361 4.34437 8.606 4.60671C8.84437 3.69385 9.29647 2.78497 9.85178 2.18904C10.0582 1.96732 10.3472 1.72029 10.6894 1.57913C11.011 2.2503 11.0809 3.20046 11.0729 3.84299ZM9.4889 0.774798C9.7619 0.768805 9.99161 0.828731 10.188 0.957904C9.87376 1.12104 9.57013 1.35541 9.28515 1.66103C8.54674 2.45338 7.98077 3.68319 7.75505 4.86972C7.05126 5.08745 6.36278 5.30119 5.7289 5.49694C6.12907 3.62926 7.69446 0.826733 9.4889 0.774798Z" fill="#95BF47" />
            <path d="M18.3399 4.4256C18.2527 4.41828 16.5442 4.39231 16.5442 4.39231C16.5442 4.39231 15.1153 3.0047 14.9741 2.86354C14.9215 2.81094 14.8509 2.78432 14.7763 2.773L14.777 23.9993L21.1797 22.408C21.1797 22.408 18.567 4.74254 18.5503 4.62136C18.5337 4.50018 18.4278 4.43293 18.3399 4.4256Z" fill="#5E8E3E" />
            <path d="M11.2267 7.71887L10.483 10.5014C10.483 10.5014 9.65336 10.1239 8.66991 10.1858C7.2277 10.277 7.21238 11.1866 7.22703 11.415C7.3056 12.6594 10.5795 12.9311 10.7633 15.8461C10.9078 18.1393 9.54682 19.708 7.58592 19.8318C5.23217 19.9803 3.93644 18.5921 3.93644 18.5921L4.43516 16.4707C4.43516 16.4707 5.73954 17.4548 6.78358 17.3889C7.4654 17.3456 7.7091 16.791 7.68446 16.3988C7.58192 14.7755 4.9159 14.8713 4.74744 12.204C4.60561 9.95943 6.07979 7.68491 9.33242 7.47983C10.5855 7.39927 11.2267 7.71887 11.2267 7.71887Z" fill="white" />
          </svg>
          <span className="text-xs sm:text-sm font-bold text-[#0c0528] hidden sm:inline">Connected</span>
          <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#22c55e] shadow-[0_0_10px_rgba(34,197,94,0.5)]"></span>
        </div>

        {/* Bell Button */}
        <button className="h-9 w-9 sm:h-11 sm:w-11 flex items-center justify-center rounded-full bg-white text-white hover:bg-white/20 transition-all border border-white/10 active:scale-95 shadow-lg">
          <Bell size={18} className="sm:size-[22px] text-black" strokeWidth={1.5} />
        </button>

        {/* Profile with Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <div 
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2 sm:gap-4 group cursor-pointer pl-0.5"
          >
            <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-white flex items-center justify-center border-2 border-white/20 overflow-hidden shadow-2xl transition-transform group-hover:scale-105">
              <User size={18} className="text-black sm:size-[22px]" />
            </div>
            <div className="hidden md:flex items-center gap-1.5">
              <span className="text-xs sm:text-sm font-bold text-white tracking-wide">User140624</span>
              <ChevronDown 
                size={14} 
                className={`text-white/40 transition-all transform ${dropdownOpen ? 'rotate-180' : 'group-hover:translate-y-0.5'}`} 
              />
            </div>
          </div>

          {/* Dropdown Menu */}
          {dropdownOpen && (
            <div className="absolute right-0 mt-3 w-64 bg-white rounded-2xl shadow-2xl border border-gray-100 py-3 animate-in fade-in zoom-in duration-200 origin-top-right z-[110]">
              <div className="px-4 py-3 border-b border-gray-50 mb-2">
                <p className="text-xs text-gray-400 font-semibold tracking-widest uppercase mb-1">Signed in as</p>
                <p className="text-sm font-bold text-gray-900 truncate">Jenny Wilson</p>
                <p className="text-[11px] text-gray-500 truncate">jen.wilson@example.com</p>
              </div>
              
              <div className="px-2 space-y-1">
                <button 
                  onClick={() => { router.push('/user/settings'); setDropdownOpen(false); }}
                  className="flex w-full items-center gap-3 px-3 py-2.5 text-sm font-semibold text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all"
                >
                  <Settings size={18} />
                  Settings
                </button>
                
                <div className="h-px bg-gray-50 my-1 mx-2" />
                
                <button 
                  onClick={() => { router.push('/'); setDropdownOpen(false); }}
                  className="flex w-full items-center gap-3 px-3 py-2.5 text-sm font-bold text-red-500 hover:bg-red-50 rounded-xl transition-all"
                >
                  <LogOut size={18} />
                  Log out
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </header>
  );
}