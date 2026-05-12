import UserSidebar from '@/components/user-dashboard/UserSidebar';
import UserHeader from '@/components/user-dashboard/UserHeader';
import { UserNavigationProvider } from '@/context/UserNavigationContext';

export default function DashboardLayout({ children }) {
  return (
    <UserNavigationProvider>
      <div className="min-h-screen bg-[#f3f0e8]">
        <div className="flex min-h-screen">
          <UserSidebar />
          <main className="w-full min-w-0 lg:ml-[280px]">
            <UserHeader />
            <div className="px-4 pb-6 pt-4 sm:px-6 sm:pb-8 lg:px-8">
              {children}
            </div>
          </main>
        </div>
      </div>
    </UserNavigationProvider>
  );
}
