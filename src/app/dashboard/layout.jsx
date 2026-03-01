'use client';

import { NavigationProvider } from '@/context/NavigationContext';
import Header from '@/components/dashboard/Header';
import Sidebar from '@/components/dashboard/Sidebar';

export default function DashboardLayout({ children }) {
  return (
    <NavigationProvider>
      <div className="flex min-h-screen bg-white">
        {/* Sidebar (fixed width: 64) */}
        <Sidebar />

        {/* Main layout container adjusted for sidebar */}
        <div className="flex flex-1 flex-col ml-64">
          <Header />

          <main className="p-8">
            {children}
          </main>
        </div>
      </div>
    </NavigationProvider>
  );
}