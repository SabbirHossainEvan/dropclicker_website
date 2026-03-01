// 'use client';

// import React, { useState } from 'react';
// import Link from 'next/link';
// import { 
//   LayoutDashboard, 
//   Users, 
//   Truck, 
//   Package, 
//   Layers, 
//   ShoppingCart, 
//   Megaphone, 
//   FileText, 
//   Settings, 
//   LogOut,
//   ChevronRight
// } from 'lucide-react';

// const Sidebar = () => {
//   // Setting "Products" as active by default to match your requirement
//   const [activeItem, setActiveItem] = useState('Products');

//   const menuItems = [
//     { name: 'Overview', icon: LayoutDashboard },
//     { name: 'Users', icon: Users },
//     { name: 'Supplier Hub', icon: Truck },
//     { name: 'Products', icon: Package },
//     { name: 'Collections', icon: Layers },
//     { name: 'Order', icon: ShoppingCart },
//     { name: 'Announcements', icon: Megaphone },
//     { name: 'Pages', icon: FileText },
//     { name: 'Settings', icon: Settings },
//   ];

//   return (
//     <aside className="fixed left-0 top-0 flex h-screen w-64 flex-col bg-[#1a0a4b] text-white shadow-xl">
//       {/* Header / Logo */}
//       <div className="flex items-center gap-3 px-6 pt-8 pb-10">
//         <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-400">
//           <div className="grid grid-cols-2 gap-0.5">
//             <div className="h-2 w-2 rounded-sm bg-[#1a0a4b]"></div>
//             <div className="h-2 w-2 rounded-sm bg-[#1a0a4b]"></div>
//             <div className="h-2 w-2 rounded-sm bg-[#1a0a4b]"></div>
//             <div className="h-2 w-2 rounded-sm bg-[#1a0a4b]"></div>
//           </div>
//         </div>
//         <span className="text-xl font-bold tracking-tight">DropClicker</span>
//       </div>

//       {/* Navigation Menu */}
//       <div className="flex-1 px-4">
//         <p className="mb-4 px-4 text-[11px] font-semibold tracking-widest text-gray-400 uppercase">
//           Menu
//         </p>
//         <nav className="space-y-1">
//           {menuItems.map((item) => {
//             const isActive = activeItem === item.name;
//             return (
//               <button
//                 key={item.name}
//                 onClick={() => setActiveItem(item.name)}
//                 className={`
//                   group flex w-full items-center gap-3 py-2.5 transition-all duration-200
//                   ${isActive 
//                     ? 'bg-[#2d1b6b] text-white border-l-4 border-purple-400 rounded-r-xl px-3' 
//                     : 'text-gray-400 hover:bg-[#2d1b6b]/40 hover:text-white rounded-lg px-4'}
//                 `}
//               >
//                 <item.icon 
//                   size={18} 
//                   className={`${isActive ? 'text-white' : 'text-gray-400 group-hover:text-white'}`} 
//                 />
//                 <span className="text-sm font-medium">{item.name}</span>
//               </button>
//             );
//           })}
//         </nav>
//       </div>

//       {/* Bottom Profile Section */}
//       <div className="p-4 border-t border-white/5 bg-[#14083a]">
//         <p className="mb-4 px-2 text-[11px] font-semibold tracking-widest text-gray-400 uppercase">
//           Profile
//         </p>
        
//         <div className="mb-6 flex items-center gap-3 px-2">
//           <div className="h-10 w-10 overflow-hidden rounded-full border border-purple-400/30">
//             <img 
//               src="https://api.dicebear.com/7.x/avataaars/svg?seed=Jenny" 
//               alt="Avatar" 
//               className="h-full w-full object-cover"
//             />
//           </div>
//           <div className="flex flex-col min-w-0">
//             <span className="text-sm font-bold truncate">Jenny Wilson</span>
//             <span className="text-[11px] text-gray-400 truncate">jen.wilson@example.c...</span>
//           </div>
//         </div>

//         <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-white/90 py-2.5 text-sm font-bold text-[#1a0a4b] transition-all hover:bg-white">
//           <LogOut size={16} />
//           Log out
//         </button>
//       </div>
//     </aside>
//   );
// };

// export default Sidebar;

'use client';

import React from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { 
  LayoutDashboard, Users, Truck, Package, Layers, 
  ShoppingCart, Megaphone, FileText, Settings, LogOut 
} from 'lucide-react';
import { useNavigation } from '@/context/NavigationContext';

const Sidebar = () => {
  // Context wiring: replaces local useState('Products')
  // TODO: activePage will eventually be derived from the current URL path
  const { activePage, setActivePage } = useNavigation();
  const router = useRouter();
  const pathname = usePathname();

  const menuItems = [
    { name: 'Overview', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'Users', icon: Users, path: '/dashboard/users' },
    { name: 'Supplier Hub', icon: Truck, path: '/dashboard/suppliers' },
    { name: 'Products', icon: Package, path: '/dashboard/products' },
    { name: 'Collections', icon: Layers, path: '/dashboard/collections' },
    { name: 'Order', icon: ShoppingCart, path: '/dashboard/orders' },
    { name: 'Announcements', icon: Megaphone, path: '/dashboard/announcements' },
    { name: 'Pages', icon: FileText, path: '/dashboard/pages' },
    { name: 'Settings', icon: Settings, path: '/dashboard/settings' },
  ];

  return (
    <aside className="fixed left-0 top-0 flex h-screen w-64 flex-col bg-[#1a0a4b] text-white shadow-xl">
      {/* Header / Logo */}
      <div
        role="link"
        tabIndex={0}
        onClick={() => router.push('/')}
        onKeyDown={e => {
          if (e.key === 'Enter') router.push('/');
        }}
        className="flex items-center gap-3 px-6 pt-8 pb-10 cursor-pointer"
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-400">
          <div className="grid grid-cols-2 gap-0.5">
            <div className="h-2 w-2 rounded-sm bg-[#1a0a4b]"></div>
            <div className="h-2 w-2 rounded-sm bg-[#1a0a4b]"></div>
            <div className="h-2 w-2 rounded-sm bg-[#1a0a4b]"></div>
            <div className="h-2 w-2 rounded-sm bg-[#1a0a4b]"></div>
          </div>
        </div>
        <span className="text-xl font-bold tracking-tight">DropClicker</span>
      </div>

      {/* Navigation Menu */}
      <div className="flex-1 px-4">
        <p className="mb-4 px-4 text-[11px] font-semibold tracking-widest text-gray-400 uppercase">
          Menu
        </p>
        <nav className="space-y-1">
          {menuItems.map((item) => {
            // menu is active if current pathname starts with its path
            const isActive = pathname === item.path || pathname?.startsWith(item.path + '/');

            return (
              <button
                key={item.name}
                onClick={() => {
                  setActivePage(item.name);
                  router.push(item.path);
                }}
                className={`
                  group flex w-full items-center gap-3 py-2.5 transition-all duration-200
                  ${isActive 
                    ? 'bg-[#2d1b6b] text-white border-l-4 border-purple-400 rounded-r-xl px-3' 
                    : 'text-gray-400 hover:bg-[#2d1b6b]/40 hover:text-white rounded-lg px-4'}
                `}
              >
                <item.icon 
                  size={18} 
                  className={`${isActive ? 'text-white' : 'text-gray-400 group-hover:text-white'}`} 
                />
                <span className="text-sm font-medium">{item.name}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Profile Section */}
      <div className="p-4 border-t border-white/5 bg-[#14083a]">
        <p className="mb-4 px-2 text-[11px] font-semibold tracking-widest text-gray-400 uppercase">
          Profile
        </p>
        
        <div className="mb-6 flex items-center gap-3 px-2">
          <div className="h-10 w-10 overflow-hidden rounded-full border border-purple-400/30">
            {/* TODO: Replace static avatar with dynamic user profile image from Auth API */}
            <img 
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Jenny" 
              alt="Avatar" 
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col min-w-0">
            {/* TODO: Replace static user data with AuthContext user name and email */}
            <span className="text-sm font-bold truncate">Jenny Wilson</span>
            <span className="text-[11px] text-gray-400 truncate">jen.wilson@example.c...</span>
          </div>
        </div>

        <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-white/90 py-2.5 text-sm font-bold text-[#1a0a4b] transition-all hover:bg-white">
          <LogOut size={16} />
          Log out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;