"use client";

import React, { useState } from 'react';
import { Search, Plus, Box, Check } from 'lucide-react';

const allCollections = [
  "Appliances", "Appliances", "Appliances", "Appliances",
  "Appliances", "Appliances", "Appliances", "Baby & Kids",
  "Baby & Kids", "Baby & Kids", "Baby & Kids", "Baby & Kids",
  "Baby & Kids", "Baby & Kids", "Bath Products", "Bath + Daisy",
  "Bath + Floor",
];

// De-duplicated for display keys
const collectionOptions = [
  "Appliances", "Baby & Kids", "Bath + Floor", "Electronics",
  "Fitness", "Home & Living", "Pets", "Kids & Family",
  "Garden", "Kitchen", "Beauty", "Sports",
  "Toys", "Books", "Automotive", "Fashion",
];

const Step2_Products = ({ onContinue, onBack, storeData = {}, updateStoreData }) => {
  const [method, setMethod] = useState(storeData.productMethod || 'pick');
  const [selectedCollections, setSelectedCollections] = useState(storeData.selectedCollections || []);
  const [autoCreateMenu, setAutoCreateMenu] = useState(true);
  const [search, setSearch] = useState('');

  const toggleCollection = (name) => {
    const updated = selectedCollections.includes(name)
      ? selectedCollections.filter(c => c !== name)
      : [...selectedCollections, name];
    setSelectedCollections(updated);
    updateStoreData?.({ selectedCollections: updated });
  };

  const handleMethod = (m) => {
    setMethod(m);
    updateStoreData?.({ productMethod: m });
  };

  const filtered = collectionOptions.filter(c =>
    c.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-7 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Auto-save badge */}
      <div className="flex">
        <div className="bg-green-50 text-green-600 border border-green-200 rounded-full px-3 py-1 text-xs font-semibold flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
          Draft auto-saved
        </div>
      </div>

      {/* Product Selection Method */}
      <div className="flex flex-col gap-3">
        <label className="text-sm font-bold text-gray-900">Product Selection Method *</label>
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => handleMethod('browse')}
            className={`p-5 rounded-2xl border-2 text-center transition-all
              ${method === 'browse' ? 'border-blue-500 bg-blue-50 shadow-sm' : 'border-gray-100 bg-white hover:border-gray-200'}
            `}
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 mx-auto ${method === 'browse' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-400'}`}>
              <Box size={20} />
            </div>
            <p className="font-bold text-gray-900 text-sm mb-1">Browse 100+ million Products</p>
            <p className="text-xs text-gray-400">Import all products from categories</p>
          </button>

          <button
            onClick={() => handleMethod('pick')}
            className={`p-5 rounded-2xl border-2 text-center transition-all
              ${method === 'pick' ? 'border-blue-500 bg-blue-50 shadow-sm' : 'border-gray-100 bg-white hover:border-gray-200'}
            `}
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 mx-auto ${method === 'pick' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-400'}`}>
              <Plus size={20} />
            </div>
            <p className="font-bold text-gray-900 text-sm mb-1">Pick individual Products</p>
            <p className="text-xs text-gray-400">Choose specific products manually</p>
          </button>
        </div>
      </div>

      {method === 'browse' && (
        <div className="flex flex-col gap-5 animate-in fade-in zoom-in-95 duration-300">
          {/* Choose collections */}
          <div className="flex flex-col gap-3">
            <div>
              <label className="text-sm font-bold text-gray-900">Choose collections to sell *</label>
              <p className="text-xs text-gray-400 mt-0.5">All products from selected categories will be imported</p>
            </div>
            <div className="relative">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search collections..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              />
            </div>

            {/* Grid table layout - 4 columns */}
            <div className="grid grid-cols-4 border border-gray-200 rounded-xl overflow-hidden">
              {filtered.map((name, i) => {
                const isSelected = selectedCollections.includes(name);
                return (
                  <button
                    key={`${name}-${i}`}
                    onClick={() => toggleCollection(name)}
                    className={`px-3 py-2.5 text-xs font-semibold text-left border-b border-r border-gray-200 transition-all
                      ${isSelected
                        ? 'bg-blue-600 text-white'
                        : 'bg-white text-gray-700 hover:bg-gray-50'}
                      ${i % 4 === 3 ? 'border-r-0' : ''}
                      ${i >= filtered.length - (filtered.length % 4 || 4) ? 'border-b-0' : ''}
                    `}
                  >
                    {isSelected && (
                      <span className="inline-flex items-center gap-1">
                        <Check size={11} strokeWidth={3} className="flex-shrink-0" />
                        {name}
                      </span>
                    )}
                    {!isSelected && name}
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-gray-500 font-medium">{selectedCollections.length} collections selected</p>
          </div>
        </div>
      )}

      {/* Collection Images */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <div>
            <label className="text-sm font-bold text-gray-900">Collection Images</label>
            <p className="text-xs text-gray-400 mt-0.5">Add 3-5 images to showcase on homepage</p>
          </div>
          <button className="text-blue-600 text-xs font-bold hover:underline">+ Add</button>
        </div>
        <div className="w-full h-28 border border-gray-200 rounded-2xl bg-white flex flex-col items-center justify-center text-gray-400 gap-2">
          <Box size={22} className="text-gray-300" />
          <p className="text-xs font-medium text-gray-400">No collection images yet. Add 3-5 to showcase</p>
        </div>
      </div>

      {method === 'pick' && (
        <div className="flex flex-col gap-2">
          <label className="text-sm font-bold text-gray-900">Selected Products *</label>
          <div className="w-full h-28 border border-gray-200 rounded-2xl bg-white flex flex-col items-center justify-center text-gray-400 gap-3">
            <Box size={22} className="text-gray-300" />
            <p className="text-xs font-medium">No products selected yet</p>
            <button className="px-5 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold hover:bg-blue-700 transition-all">
              + Select Products
            </button>
          </div>
        </div>
      )}

      {/* Store Menu */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-bold text-gray-900">Store Menu</label>
        <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
          <label className="flex items-start gap-3 cursor-pointer group">
            <div
              onClick={() => setAutoCreateMenu(!autoCreateMenu)}
              className={`w-5 h-5 rounded flex items-center justify-center transition-all border-2 flex-shrink-0 mt-0.5
                ${autoCreateMenu ? 'bg-blue-600 border-blue-600' : 'border-gray-300 bg-white group-hover:border-blue-400'}
              `}
            >
              {autoCreateMenu && <Check size={13} className="text-white" strokeWidth={3} />}
            </div>
            <div>
              <span className="text-sm font-bold text-gray-900">Auto-create menu structure</span>
              <p className="text-xs text-gray-500 mt-0.5">AI will organize navigation automatically</p>
            </div>
          </label>
        </div>
      </div>

      {/* Footer */}
      <div className="pt-2 flex items-center gap-4">
        <button
          onClick={onBack}
          className="px-6 py-3.5 border border-gray-200 rounded-xl text-gray-700 font-bold hover:bg-gray-50 transition-all text-sm flex items-center gap-2"
        >
          ← Back
        </button>
        <button
          onClick={onContinue}
          className="flex-1 bg-gradient-to-r from-blue-500 to-blue-700 text-white font-bold py-3.5 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all text-sm"
        >
          Continue to Design →
        </button>
      </div>
    </div>
  );
};

export default Step2_Products;
