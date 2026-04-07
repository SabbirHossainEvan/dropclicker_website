'use client';

import React from 'react';
import { useRouter, usePathname } from 'next/navigation';
import {
  LayoutDashboard, Users, Truck, Package, Layers,
  ShoppingCart, Megaphone, FileText, Settings, X, User,
} from 'lucide-react';
import { useNavigation } from '@/context/NavigationContext';
import Image from 'next/image';

const menuItems = [
  { name: 'Overview',      icon: LayoutDashboard, path: '/dashboard' },
  { name: 'Users',         icon: Users,           path: '/dashboard/users' },
  { name: 'Supplier Hub',  icon: Truck,           path: '/dashboard/suppliers' },
  { name: 'Products',      icon: Package,         path: '/dashboard/products' },
  { name: 'Collections',   icon: Layers,          path: '/dashboard/collections' },
  { name: 'Order',         icon: ShoppingCart,    path: '/dashboard/orders' },
  { name: 'Announcements', icon: Megaphone,       path: '/dashboard/announcements' },
  { name: 'Pages',         icon: FileText,        path: '/dashboard/pages' },
];

const accountItems = [
  { name: 'Settings',      icon: Settings,        path: '/dashboard/settings' },
];

const SidebarContent = ({ onNavigate, onClose }) => {
  const router   = useRouter();
  const pathname = usePathname();

  const NavItem = ({ item }) => {
    const isActive = pathname === item.path;
    const Icon = item.icon;

    return (
      <button
        onClick={() => onNavigate(item)}
        className={`
          group flex w-full items-center gap-3 px-4 py-2.5
          transition-all duration-200 rounded-xl text-sm font-medium
          ${item.name === 'Settings' 
            ? (isActive ? 'text-white' : 'text-gray-400 hover:text-white') 
            : (isActive ? 'bg-[#2d1b6b] text-white shadow-sm' : 'text-gray-400 hover:bg-[#2d1b6b]/40 hover:text-white')
          }
        `}
      >
        <Icon
          size={18}
          className={isActive ? 'text-white' : 'text-gray-400 group-hover:text-white'}
        />
        <span>{item.name}</span>
      </button>
    );
  };

  return (
    <div className="flex flex-col h-full lg:pt-8">

      {/* Logo - Mobile View Only (Header has it on Desktop) */}
      <div
        className="lg:hidden px-6 pt-8 pb-10 flex items-center justify-center cursor-pointer flex-shrink-0"
        onClick={() => { router.push('/'); onClose?.(); }}
      >
        <Image
          src="/logo.png"
          alt="DropClicker Logo"
          width={180}
          height={56}
          priority
          className="h-8 w-auto object-contain"
        />
      </div>

      {/* Nav */}
      <div className="flex-1 px-4 overflow-y-auto">
        <div className="mb-6">
          <p className="mb-3 px-4 text-[11px] font-semibold tracking-widest text-gray-400 uppercase">
            Menu
          </p>
          <nav className="space-y-1">
            {menuItems.map((item) => <NavItem key={item.name} item={item} />)}
          </nav>
        </div>
      </div>

      {/* Account - Bottom Section */}
      <div className="p-4 flex-shrink-0">
        <div className="space-y-1">
          {accountItems.map((item) => <NavItem key={item.name} item={item} />)}
        </div>
      </div>
    </div>
  );
};

const Sidebar = () => {
  const { setActivePage, sidebarOpen, setSidebarOpen } = useNavigation();
  const router = useRouter();

  const handleNavigation = (item) => {
    setActivePage(item.name);
    router.push(item.path);
    setSidebarOpen(false);
  };

  return (
    <>
      {/* ── DESKTOP (lg+): fixed sidebar drawer, below top header ── */}
      <aside className="hidden lg:flex fixed left-0 top-[70px] h-[calc(100vh-70px)] w-64 bg-[#1a0a4b] text-white shadow-xl flex-col z-[40] border-r border-white/5">
        <SidebarContent onNavigate={handleNavigation} />
      </aside>

      {/* ── MOBILE/TABLET (<lg): backdrop ── */}
      <div
        className={`
          lg:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-sm
          transition-opacity duration-300
          ${sidebarOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
        `}
        onClick={() => setSidebarOpen(false)}
        aria-hidden="true"
      />

      {/* ── MOBILE/TABLET (<lg): slide-in drawer from header ── */}
      <aside
        className={`
          lg:hidden fixed left-0 top-[64px] sm:top-[70px] h-[calc(100vh-64px)] sm:h-[calc(100vh-70px)] w-72 max-w-[85vw]
          bg-[#1a0a4b] text-white shadow-2xl flex flex-col z-[40]
          transition-transform duration-300 ease-in-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
        aria-label="Mobile navigation"
      >
        {/* Close button */}
        <button
          onClick={() => setSidebarOpen(false)}
          className="absolute top-4 right-4 h-8 w-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-10"
          aria-label="Close menu"
        >
          <X size={16} />
        </button>

        <SidebarContent
          onNavigate={handleNavigation}
          onClose={() => setSidebarOpen(false)}
        />
      </aside>
    </>
  );
};

export default Sidebar;