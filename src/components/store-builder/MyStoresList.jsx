"use client";

import React, { useState } from 'react';
import { Search, Eye, Download, Users, ShoppingBag, Store, ChevronDown } from 'lucide-react';

const MyStoresList = ({ stores = [] }) => {
  const [search, setSearch] = useState('');

  const stats = [
    { label: "Trial Stores", value: "5,420", icon: <Store className="text-green-600" size={20} />, iconBg: "bg-green-100" },
    { label: "Total Orders", value: "5,420", icon: <ShoppingBag className="text-blue-600" size={20} />, iconBg: "bg-blue-100" },
    { label: "Total Users", value: "85,420", icon: <Users className="text-purple-600" size={20} />, iconBg: "bg-purple-100" },
  ];

  const filtered = stores.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.niche.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="w-full mt-2">
      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-2xl border border-gray-100 p-5 flex items-center gap-4 shadow-sm">
            <div className={`w-12 h-12 ${stat.iconBg} rounded-xl flex items-center justify-center flex-shrink-0`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
        <h2 className="text-xl font-bold text-gray-900">My Stores</h2>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search projects..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-9 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-56 transition-all"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-all">
            All Status
            <ChevronDown size={15} />
          </button>
        </div>
      </div>

      {/* Stores Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400 text-sm font-medium">
          No stores found. Create your first AI store!
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((store) => (
            <div key={store.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:border-blue-200 transition-all group">
              <div className="mb-1">
                <h3 className="font-bold text-gray-900 text-lg leading-tight">{store.name}</h3>
                <p className="text-sm text-gray-500 font-medium mt-0.5">{store.niche}</p>
              </div>

              <div className="flex items-center gap-2 my-4">
                <div className="w-2 h-2 bg-green-500 rounded-full flex-shrink-0"></div>
                <span className="text-xs text-gray-500 font-medium">
                  {store.status} • {store.date}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-bold text-gray-700 hover:bg-gray-50 transition-colors">
                  <Eye size={15} />
                  Preview
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-500 to-blue-700 rounded-xl text-sm font-bold text-white shadow-md hover:shadow-lg transition-all">
                  <Download size={15} />
                  Download
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyStoresList;
