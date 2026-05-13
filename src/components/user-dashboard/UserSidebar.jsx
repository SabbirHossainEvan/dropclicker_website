'use client';

import Image from 'next/image';
import { useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import {
  LayoutDashboard, Package, Bot, Upload, ShoppingCart,
  CreditCard, Megaphone, BookOpen, Settings, BarChart3,
  ChevronRight, ChevronDown, X, LogOut
} from 'lucide-react';
import { useUserNavigation } from '@/context/UserNavigationContext';

const menuItems = [
  { name: 'Dashboard', icon: LayoutDashboard, path: '/user/dashboard' },
  { name: 'Product', icon: Package, path: '/user/products' },
  {
    name: 'AI Tools',
    icon: Bot,
    path: null,
    submenu: [
      { name: 'Store Builder', path: '/user/ai-tools/store-builder' },
      { name: 'Magic Studio', path: '/user/ai-tools/magic-studio' },
      { name: 'Engineering', path: '/user/ai-tools/engineering' },
    ],
  },
  { name: 'My Import', icon: Upload, path: '/user/imports' },
  { name: 'Order', icon: ShoppingCart, path: '/user/orders' },
  { name: 'Billing', icon: CreditCard, path: '/user/billing' },
  {
    name: 'Affiliate Program',
    icon: Megaphone,
    path: null,
    submenu: [
      { name: 'Overview', path: '/user/affiliate' },
      { name: 'Referral', path: '/user/affiliate/referral' },
    ],
  },
  { name: 'Resources', icon: BookOpen, path: '/user/resources' },
];

const accountItems = [
  { name: 'Reports & Analytics', icon: BarChart3, path: '/user/dashboard' },
  { name: 'Settings', icon: Settings, path: '/user/settings' },
];

function SidebarContent({ onClose }) {
  const { setActivePage } = useUserNavigation();
  const router = useRouter();
  const pathname = usePathname();
  const [openMenus, setOpenMenus] = useState(() => ({
    'AI Tools': false,
    'Affiliate Program': false,
  }));

  const navigate = (path, name) => {
    setActivePage(name);
    router.push(path);
    onClose?.();
  };

  const NavItem = ({ item, compact = false }) => {
    const isSubmenuActive = item.submenu?.some((sub) => pathname === sub.path);
    const isActive = item.path ? pathname === item.path : isSubmenuActive;
    const isOpen = !!openMenus[item.name];

    if (item.submenu) {
      return (
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() =>
              setOpenMenus((prev) => ({
                ...prev,
                [item.name]: !isOpen,
              }))
            }
            aria-expanded={isOpen}
            aria-haspopup="true"
            className={`group flex w-full items-center justify-between rounded-[12px] px-4 py-3 text-left transition-all ${
              isActive
                ? 'bg-white/18 text-white'
                : 'text-white/85 hover:bg-white/10 hover:text-white'
            }`}
          >
            <div className="flex items-center gap-3">
              <item.icon size={18} />
              <span className="text-[15px] font-medium">{item.name}</span>
            </div>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10">
              {isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
            </span>
          </button>

          {isOpen && (
            <div className="ml-5 border-l border-white/45 pl-3">
              <div className="space-y-1.5">
              {item.submenu.map((subItem) => {
                const isSubActive = pathname === subItem.path;

                return (
                  <button
                    key={subItem.name}
                    onClick={() => navigate(subItem.path, subItem.name)}
                    className={`flex w-full items-center rounded-[8px] px-3 py-2.5 text-left text-[13px] transition-all ${
                      isSubActive
                        ? 'bg-white/16 font-medium text-white'
                        : 'text-white/90 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {subItem.name}
                  </button>
                );
              })}
              </div>
            </div>
          )}
        </div>
      );
    }

    return (
      <button
        onClick={() => navigate(item.path, item.name)}
        className={`group flex w-full items-center gap-3 rounded-[12px] px-4 py-3 text-left transition-all ${
          isActive
            ? compact
              ? 'text-white'
              : 'bg-white/18 text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05)]'
            : 'text-white/85 hover:bg-white/10 hover:text-white'
        }`}
      >
        <item.icon size={18} />
        <span className="text-[15px] font-medium">{item.name}</span>
      </button>
    );
  };

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-white/10 px-5 pb-4 pt-5">
        <button onClick={() => router.push('/')} className="flex items-center">
          <Image
            src="/Dropclicker.png"
            alt="DropClicker"
            width={176}
            height={42}
            className="h-auto w-[176px] object-contain"
          />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-5">
        <div className="mb-6">
          <p className="mb-3 px-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55">
            Menu
          </p>
          <nav className="space-y-1.5">
            {menuItems.map((item) => (
              <NavItem key={item.name} item={item} />
            ))}
          </nav>
        </div>

        <div className="mt-8">
          <p className="mb-3 px-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55">
            Profile & Account
          </p>
          <div className="space-y-1.5">
            {accountItems.map((item) => (
              <NavItem key={item.name} item={item} compact />
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 p-4">
        <div className="mb-4 flex items-center gap-3 rounded-[14px] bg-white/8 p-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[13px] font-bold text-[#5c3eb1]">
            JW
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">Jenny Wilson</p>
            <p className="truncate text-[12px] text-white/65">jen.wilson@example.com</p>
          </div>
        </div>

        <button
          onClick={() => router.push('/')}
          className="flex w-full items-center justify-center gap-2 rounded-[12px] bg-white px-4 py-3 text-sm font-semibold text-[#2a1c57] transition-all hover:bg-[#f3efff]"
        >
          <LogOut size={16} />
          Log out
        </button>
      </div>
    </div>
  );
}

export default function UserSidebar() {
  const { sidebarOpen, setSidebarOpen } = useUserNavigation();

  return (
    <>
      <aside className="fixed left-0 top-0 z-40 hidden h-screen w-[280px] flex-col bg-[#35126f] text-white shadow-[18px_0_36px_rgba(31,13,72,0.18)] lg:flex">
        <SidebarContent />
      </aside>

      <div
        className={`fixed inset-0 z-40 bg-black/45 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          sidebarOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setSidebarOpen(false)}
        aria-hidden="true"
      />

      <aside
        className={`fixed left-0 top-0 z-50 h-screen w-[292px] max-w-[88vw] bg-[#35126f] text-white shadow-2xl transition-transform duration-300 ease-in-out lg:hidden ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-label="Mobile navigation"
      >
        <button
          onClick={() => setSidebarOpen(false)}
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
          aria-label="Close menu"
        >
          <X size={16} />
        </button>
        <SidebarContent onClose={() => setSidebarOpen(false)} />
      </aside>
    </>
  );
}
