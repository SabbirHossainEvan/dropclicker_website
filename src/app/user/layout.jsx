

import UserSidebar from '@/components/user-dashboard/UserSidebar';
import UserHeader from '@/components/user-dashboard/UserHeader';
import { UserNavigationProvider } from '@/context/UserNavigationContext';

export default function DashboardLayout({ children }) {
  return (
    <UserNavigationProvider>
      <div className="min-h-screen bg-[#f8f9fa]">
        <UserHeader />
        
        <div className="flex min-h-screen pt-[70px]">
          <UserSidebar />

          {/* lg:ml-64 — only offset on desktop where sidebar is always visible */}
          <main className="flex-1 lg:ml-64 w-full min-w-0">
            <div className="p-4 sm:p-6 lg:p-8 w-full mx-auto">
              {children}
            </div>
          </main>
        </div>
      </div>
    </UserNavigationProvider>
  );
}