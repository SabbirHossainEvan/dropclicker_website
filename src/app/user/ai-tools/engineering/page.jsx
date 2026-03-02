'use client';

import React from 'react';

export default function EngineeringPage() {
  const tools = [
    { id: 1, name: 'JSON Formatter' },
    { id: 2, name: 'Regex Tester' },
    { id: 3, name: 'API Request Builder' }
  ];
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-[#1a0a4b]">Engineering Tools</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {tools.map(t => (
          <div key={t.id} className="bg-white rounded-xl shadow-sm p-6 text-center">
            {t.name}
          </div>
        ))}
      </div>
    </div>
  );
}
