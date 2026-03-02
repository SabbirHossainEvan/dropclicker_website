'use client';

import React from 'react';

export default function StoreBuilderPage() {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-[#1a0a4b]">Store Builder</h1>
      <form className="bg-white rounded-xl shadow-sm p-6 space-y-4">
        <div>
          <label className="block font-medium">Store Name</label>
          <input type="text" className="border rounded p-2 w-full" />
        </div>
        <div>
          <label className="block font-medium">Theme</label>
          <select className="border rounded p-2 w-full">
            <option>Classic</option>
            <option>Modern</option>
            <option>Minimal</option>
          </select>
        </div>
        <div>
          <label className="block font-medium">Product Categories</label>
          <input
            type="text"
            className="border rounded p-2 w-full"
            placeholder="Electronics, Apparel"
          />
        </div>
        <button className="bg-[#1a0a4b] text-white px-4 py-2 rounded">
          Create Store
        </button>
      </form>
    </div>
  );
}
