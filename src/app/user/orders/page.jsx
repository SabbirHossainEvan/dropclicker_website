'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Calendar, ChevronDown, Plus } from 'lucide-react';
import OrderStatCards from '@/components/user-dashboard/user-orders/OrderStatCards';
import OrderFilterTabs from '@/components/user-dashboard/user-orders/OrderFilterTabs';
import OrdersTable from '@/components/user-dashboard/user-orders/OrdersTable';
import { fetchOrderStats, fetchOrders, exportOrders } from '@/services/userOrdersService';
import CreateOrderModal from '@/components/user-dashboard/user-orders/CreateOrderModal';

export default function UserOrdersPage() {
  const router = useRouter();
  const [stats, setStats] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [dateRange] = useState('Jan 1 - Jan 30, 2024');
  const [showCreateOrder, setShowCreateOrder] = useState(false);

  useEffect(() => {
    Promise.all([fetchOrderStats(), fetchOrders()])
      .then(([st, ord]) => {
        setStats(st);
        setOrders(ord);
      })
      .finally(() => setLoading(false));
  }, []);

  const filteredOrders = useMemo(() => {
    let data = [...orders];
    if (activeFilter !== 'All') {
      const map = { 'In Stock': 'Shipped', 'Low Stock': 'Processing', 'Out of Stock': 'Cancelled' };
      data = data.filter((o) => o.status === (map[activeFilter] || activeFilter));
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      data = data.filter((o) => o.id.toLowerCase().includes(q) || o.customer.toLowerCase().includes(q));
    }
    return data;
  }, [orders, activeFilter, searchQuery]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1600px] space-y-6 pb-10">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <button className="flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-bold text-gray-700 shadow-sm transition-all hover:bg-gray-50 md:w-auto">
          <Calendar size={15} className="text-gray-400" />
          {dateRange}
          <ChevronDown size={15} className="text-gray-400" />
        </button>

        <div className="flex w-full items-center gap-3 md:w-auto">
          <button
            onClick={exportOrders}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-2.5 text-sm font-black text-gray-700 shadow-sm transition-all hover:bg-gray-50 md:flex-none"
          >
            <Plus size={15} />
            Export
          </button>
          <button
            onClick={() => setShowCreateOrder(true)}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-black text-white shadow-lg shadow-blue-100 transition-all hover:bg-blue-700 active:scale-95 md:flex-none"
          >
            <Plus size={15} strokeWidth={3} />
            Create order
          </button>
        </div>
      </div>

      <OrderStatCards stats={stats} />

      <div className="overflow-visible rounded-[20px] border border-gray-100 bg-white pb-10 shadow-sm">
        <OrderFilterTabs
          activeFilter={activeFilter}
          onFilter={setActiveFilter}
          searchQuery={searchQuery}
          onSearch={setSearchQuery}
        />

        <OrdersTable
          orders={filteredOrders}
          onView={(order) => router.push(`/user/orders/${encodeURIComponent(order.id.replace('#', ''))}`)}
          onPay={(order) => router.push(`/user/orders/${encodeURIComponent(order.id.replace('#', ''))}`)}
        />
      </div>

      <CreateOrderModal isOpen={showCreateOrder} onClose={() => setShowCreateOrder(false)} />
    </div>
  );
}
