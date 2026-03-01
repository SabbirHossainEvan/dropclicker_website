'use client'
import { useState, useMemo } from 'react';
import { Calendar, Download, ExternalLink } from 'lucide-react';
import { orderStatsData, ordersTableData } from '@/data/ordersData';
import OrderStatusBadge from '@/components/dashboard/orders/OrderStatusBadge';
import SupplierDetailsModal from '@/components/dashboard/orders/SupplierDetailsModal';
import SendEmailModal from '@/components/dashboard/orders/SendEmailModal';
import OrdersToolbar from '@/components/dashboard/orders/OrdersToolbar';


export default function OrdersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('All Status');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showSupplierModal, setShowSupplierModal] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false);

  const filteredData = useMemo(() => {
    let data = [...ordersTableData];
    if (searchQuery) {
      data = data.filter(o => 
        o.customerName.toLowerCase().includes(searchQuery.toLowerCase()) || 
        o.orderNo.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    if (filterStatus !== 'All Status') data = data.filter(o => o.status === filterStatus);
    return data;
  }, [searchQuery, filterStatus]);

  const openOrder = (order) => {
    setSelectedOrder(order);
    setShowSupplierModal(true);
  };

  return (
    <div className="p-6 bg-[#F9FAFB] min-h-screen space-y-6">
      {/* Top Header */}
      <div className="flex justify-between items-center">
        <button className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-bold text-gray-700">
          <Calendar size={18} className="text-gray-400" /> Jan 1 - Jan 30, 2024
        </button>
        <button className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-bold text-gray-700 hover:bg-gray-50 shadow-sm">
          <Download size={18} /> Export Orders
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-4 gap-4">
        {orderStatsData.map(stat => (
          <div key={stat.id} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
             <div className="flex justify-between items-start mb-4">
               <p className="text-sm font-bold text-gray-500">{stat.label}</p>
               {stat.trend && <span className="bg-green-50 text-green-600 text-[10px] font-bold px-2 py-0.5 rounded-full">{stat.trend}%</span>}
             </div>
             <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
          </div>
        ))}
      </div>

      <OrdersToolbar 
        searchQuery={searchQuery} onSearch={setSearchQuery} 
        onFilterToggle={() => {}} // TODO: Add logic
      />

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 border-b border-gray-100 text-xs font-bold text-gray-500 uppercase">
              <th className="px-6 py-4">Order</th>
              <th className="px-6 py-4">Customer</th>
              <th className="px-6 py-4">Stats</th>
              <th className="px-6 py-4">Items</th>
              <th className="px-6 py-4">Total</th>
              <th className="px-6 py-4 text-right pr-10">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filteredData.map(order => (
              <tr key={order.id} className="hover:bg-gray-50/50">
                <td className="px-6 py-4">
                  <p className="text-sm font-bold">{order.orderNo}</p>
                  <p className="text-xs text-gray-400">{order.date}</p>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img src={order.avatar} className="w-10 h-10 rounded-full" />
                    <div>
                      <p className="text-sm font-bold">{order.customerName}</p>
                      <p className="text-xs text-gray-400">{order.customerEmail}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4"><OrderStatusBadge status={order.status} /></td>
                <td className="px-6 py-4 text-sm font-medium text-gray-500">{order.items} Items</td>
                <td className="px-6 py-4 text-sm font-bold text-gray-900">{order.total}</td>
                <td className="px-6 py-4 text-right pr-6">
                  <button onClick={() => openOrder(order)} className="bg-blue-100 text-blue-600 p-2 rounded-full hover:bg-blue-200 transition-colors">
                    <ExternalLink size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <SupplierDetailsModal 
        isOpen={showSupplierModal} onClose={() => setShowSupplierModal(false)} 
        order={selectedOrder} onOpenEmail={() => setShowEmailModal(true)}
      />
      <SendEmailModal 
        isOpen={showEmailModal} onClose={() => setShowEmailModal(false)} 
      />
    </div>
  );
}