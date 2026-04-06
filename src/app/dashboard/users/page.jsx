'use client';
import { useState, useMemo } from 'react';
import UserStatCard from '@/components/dashboard/users/UserStatCard';
import UserSearchBar from '@/components/dashboard/users/UserSearchBar';
import UsersTable from '@/components/dashboard/users/UsersTable';
import { userStatsData, usersTableData } from '@/data/usersData';

export default function UsersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredUsers = useMemo(() => {
    return usersTableData.filter(user => {
      const matchesSearch = 
        user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email.toLowerCase().includes(searchQuery.toLowerCase());
      
      const roleFilter = activeFilter === 'All' || 
                         user.role === activeFilter || 
                         user.plan === activeFilter;
      
      return matchesSearch && roleFilter;
    });
  }, [searchQuery, activeFilter]);

  return (
    <div className="p-4 sm:p-6 bg-gray-50/50 min-h-screen space-y-6">
      {/* SECTION 1: Stat Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {userStatsData.map(stat => (
          <UserStatCard key={stat.id} {...stat} />
        ))}
      </div>

      {/* SECTION 2 & 3: Search Bar & Users Table inside same div for Perfect Alignment */}
      <div className="bg-white rounded-[20px] border border-gray-100 shadow-sm overflow-visible pb-2">
        <UserSearchBar 
          onSearch={setSearchQuery} 
          activeFilter={activeFilter} 
          onFilter={setActiveFilter} 
        />
        <UsersTable data={filteredUsers} />
      </div>
    </div>
  );
}