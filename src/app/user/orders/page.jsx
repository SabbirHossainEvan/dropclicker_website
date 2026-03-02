'use client';

import React from 'react';

export default function OrdersPage() {
  const orders = [
    { id: 'ORD-001', product: 'Smartphone', date: '2026-02-20', amount: '$499', status: 'Delivered' },
    { id: 'ORD-002', product: 'Headphones', date: '2026-02-22', amount: '$89', status: 'Processing' },
    { id: 'ORD-003', product: 'Laptop', date: '2026-02-25', amount: '$1,299', status: 'Shipped' }
  ];

  const statusColor = status =>
    status === 'Delivered'
      ? 'bg-green-100 text-green-800'
      : status === 'Processing'
      ? 'bg-yellow-100 text-yellow-800'
      : status === 'Shipped'
      ? 'bg-blue-100 text-blue-800'
      : 'bg-gray-100 text-gray-800';

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-[#1a0a4b]">Orders</h1>
      <div className="bg-white rounded-xl shadow-sm p-6">
        <table className="w-full table-auto">
          <thead>
            <tr className="text-left border-b">
              <th className="pb-2">Order ID</th>
              <th className="pb-2">Product</th>
              <th className="pb-2">Date</th>
              <th className="pb-2">Amount</th>
              <th className="pb-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(o => (
              <tr key={o.id} className="border-b">
                <td className="py-2">{o.id}</td>
                <td className="py-2">{o.product}</td>
                <td className="py-2">{o.date}</td>
                <td className="py-2">{o.amount}</td>
                <td className="py-2">
                  <span className={`px-2 py-1 rounded ${statusColor(o.status)}`}>
                    {o.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
