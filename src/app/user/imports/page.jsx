'use client';

import React from 'react';

export default function ImportsPage() {
  const history = [
    { id: 1, file: 'products.csv', date: '2026-02-20', count: 120, status: 'success' },
    { id: 2, file: 'orders.csv', date: '2026-02-22', count: 340, status: 'failed' },
    { id: 3, file: 'users.csv', date: '2026-02-25', count: 80, status: 'pending' }
  ];

  const statusColor = status =>
    status === 'success'
      ? 'bg-green-100 text-green-800'
      : status === 'failed'
      ? 'bg-red-100 text-red-800'
      : 'bg-yellow-100 text-yellow-800';

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-[#1a0a4b]">Import History</h1>
      <div className="bg-white rounded-xl shadow-sm p-6">
        <table className="w-full table-auto">
          <thead>
            <tr className="text-left border-b">
              <th className="pb-2">File</th>
              <th className="pb-2">Date</th>
              <th className="pb-2">Count</th>
              <th className="pb-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {history.map(h => (
              <tr key={h.id} className="border-b">
                <td className="py-2">{h.file}</td>
                <td className="py-2">{h.date}</td>
                <td className="py-2">{h.count}</td>
                <td className="py-2">
                  <span
                    className={`px-2 py-1 rounded ${statusColor(h.status)}`}
                  >
                    {h.status}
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
