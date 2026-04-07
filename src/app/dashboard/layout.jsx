'use client';

import { NavigationProvider } from '@/context/NavigationContext';
import Header from '@/components/dashboard/Header';
import Sidebar from '@/components/dashboard/Sidebar';

export default function DashboardLayout({ children }) {
  return (
    <NavigationProvider>
      <div className="min-h-screen bg-[#f8f9fa]">
        {/* Full-width Header fixed at top */}
        <Header />

        <div className="flex min-h-screen pt-[64px] sm:pt-[70px]">
          {/* Sidebar Drawer starting below header */}
          <Sidebar />

          {/* Main content offset for fixed sidebar and top header */}
          <main className="flex-1 lg:ml-64 w-full min-w-0">
            <div className="p-4 sm:p-6 lg:p-8 w-full mx-auto max-w-[1600px]">
              {children}
            </div>
          </main>
        </div>
      </div>
    </NavigationProvider>
  );
}