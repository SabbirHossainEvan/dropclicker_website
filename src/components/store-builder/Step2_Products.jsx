"use client";

import React, { useState } from 'react';
import { Search, Plus, Box, Check, ArrowRight, ArrowLeft } from 'lucide-react';

const collectionOptions = [
  "Appliances", "Appliances", "Appliances", "Appliances",
  "Appliances", "Appliances", "Appliances", "Baby & Kids",
  "Baby & Kids", "Baby & Kids", "Baby & Kids", "Baby & Kids",
  "Baby & Kids", "Baby & Kids", "Bath Products", "Bath + Daisy",
  "Bath + Floor",
];

const Step2_Products = ({ onContinue, onBack, storeData = {}, updateStoreData }) => {
  const [method, setMethod] = useState(storeData.productMethod || 'browse');
  const [selectedCollections, setSelectedCollections] = useState(storeData.selectedCollections || ["Appliances", "Appliances"]); // Defaulting some for visual match
  const [search, setSearch] = useState('');

  const handleMethod = (m) => {
    setMethod(m);
    updateStoreData?.({ productMethod: m });
  };

  const filtered = collectionOptions.filter(c =>
    c.toLowerCase().includes(search.toLowerCase())
  );

  const toggleCollection = (name) => {
    setSelectedCollections(prev => 
      prev.includes(name) ? [] : [name]
    );
  };

  return (
    <div className="flex flex-col gap-8 animate-in fade-in duration-500 w-full max-w-full">
      {/* Auto-save badge */}
      <div className="flex">
        <div className="bg-[#E6F9F3] text-[#00B67A] border border-[#C2F2E4] rounded-lg px-3 py-1.5 text-[13px] font-semibold flex items-center gap-2">
          <div className="w-5 h-5 rounded-full bg-[#00B67A] flex items-center justify-center">
             <Check size={12} strokeWidth={4} className="text-white" />
          </div>
          Draft auto-saved
        </div>
      </div>

      {/* Product Selection Method */}
      <div className="flex flex-col gap-4">
        <label className="text-[14px] font-bold text-[#1F2937]">Product Selection Method <span className="text-red-500">*</span></label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            onClick={() => handleMethod('browse')}
            className={`p-6 rounded-[12px] border-2 text-center transition-all flex flex-col items-center justify-center gap-3
              ${method === 'browse' ? 'border-[#3B82F6] bg-[#EFF6FF] shadow-sm' : 'border-[#E5E7EB] bg-white hover:border-[#D1D5DB]'}
            `}
          >
            <div className={`${method === 'browse' ? 'text-[#3B82F6]' : 'text-[#9CA3AF]'}`}>
              <Box size={32} strokeWidth={1.5} />
            </div>
            <div>
                <p className="font-bold text-[#1F2937] text-[15px] mb-1">Browse 100+ million Products</p>
                <p className="text-[13px] text-[#6B7280]">Import all products from categories</p>
            </div>
          </button>

          <button
            onClick={() => handleMethod('pick')}
            className={`p-6 rounded-[12px] border-2 text-center transition-all flex flex-col items-center justify-center gap-3
              ${method === 'pick' ? 'border-[#3B82F6] bg-[#EFF6FF] shadow-sm' : 'border-[#E5E7EB] bg-white hover:border-[#D1D5DB]'}
            `}
          >
            <div className={`${method === 'pick' ? 'text-[#3B82F6]' : 'text-[#9CA3AF]'}`}>
              <Plus size={32} strokeWidth={1.5} />
            </div>
            <div>
                <p className="font-bold text-[#1F2937] text-[15px] mb-1">Pick individual Products</p>
                <p className="text-[13px] text-[#6B7280]">Choose specific products manually</p>
            </div>
          </button>
        </div>
      </div>

      {/* Choose collections / Selected Products conditional section */}
      {method === 'browse' ? (
        <div className="flex flex-col gap-4 animate-in fade-in duration-300">
          <div>
            <label className="text-[14px] font-bold text-[#1F2937]">Choose collections to sell <span className="text-red-500">*</span></label>
            <p className="text-[13px] text-[#6B7280] mt-1">All products from selected categories will be imported</p>
          </div>
          
          <div className="relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
            <input
              type="text"
              placeholder="Search collections..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all placeholder-[#9CA3AF]"
            />
          </div>

          <div className="border border-[#E5E7EB] rounded-xl overflow-hidden bg-white shadow-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
              {filtered.map((name, i) => {
                const isSelected = selectedCollections.includes(name);
                return (
                  <button
                    key={`${name}-${i}`}
                    onClick={() => toggleCollection(name)}
                    className={`px-4 py-3.5 text-[13px] font-medium text-center border-b border-r border-[#F3F4F6] transition-all flex items-center justify-center gap-2
                      ${isSelected
                        ? 'bg-[#3B82F6] text-white'
                        : 'bg-[#F9FAFB] text-[#4B5563] hover:bg-gray-100'}
                    `}
                  >
                    {isSelected && <Check size={14} strokeWidth={3} />}
                    {name}
                  </button>
                );
              })}
            </div>
          </div>
          <p className="text-[13px] text-[#6B7280] font-medium">{selectedCollections.length} collections selected</p>
        </div>
      ) : (
        <div className="flex flex-col gap-4 animate-in fade-in duration-300">
           <label className="text-[14px] font-bold text-[#1F2937]">Selected Products <span className="text-red-500">*</span></label>
           <div className="w-full h-[180px] border border-[#D1D5DB] rounded-xl bg-white flex flex-col items-center justify-center text-[#9CA3AF] gap-4">
              <div className="w-12 h-12 bg-white flex items-center justify-center">
                <Box size={40} strokeWidth={1} className="text-[#D1D5DB]" />
              </div>
              <p className="text-[14px] font-medium text-[#6B7280]">No products selected yet</p>
              <button className="bg-[#1D75F2] text-white font-bold px-6 py-2.5 rounded-lg shadow-sm hover:bg-blue-600 active:bg-blue-700 transition-all text-[14px] flex items-center gap-2">
                <Plus size={18} strokeWidth={3} />
                Select Products
              </button>
           </div>
        </div>
      )}

      {/* Collection Images */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div>
            <label className="text-[14px] font-bold text-[#1F2937]">Collection Images</label>
            <p className="text-[13px] text-[#6B7280] mt-1">Add 3-5 images to showcase on homepage</p>
          </div>
          <button className="text-[#3B82F6] text-[14px] font-bold hover:underline flex items-center gap-1">
            + Add
          </button>
        </div>
        <div className="w-full h-[160px] border border-[#D1D5DB] rounded-xl bg-white flex flex-col items-center justify-center text-[#9CA3AF] gap-3 border-dashed">
          <div className="w-12 h-12 bg-white flex items-center justify-center">
             <Box size={40} strokeWidth={1} className="text-[#D1D5DB]" />
          </div>
          <p className="text-[14px] font-medium text-[#6B7280]">No collection images yet. Add 3-5 to showcase</p>
        </div>
      </div>

      {/* Store Menu */}
      <div className="flex flex-col gap-3">
        <label className="text-[14px] font-bold text-[#1F2937]">Store Menu</label>
        <div className="bg-[#EBF3FF] rounded-lg p-5 border border-[#D0E3FF] flex items-center gap-3">
           <input 
             type="checkbox" 
             checked={true} 
             readOnly 
             className="w-4 h-4 rounded border-[#3B82F6] text-[#3B82F6]"
           />
           <div className="flex flex-col gap-0.5">
             <span className="text-[14px] font-bold text-[#1F2937]">Auto-create menu structure</span>
             <p className="text-[13px] text-[#6B7280]">AI will organize navigation automatically</p>
           </div>
        </div>
      </div>

      {/* Footer / Buttons */}
      <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <button
          onClick={onBack}
          className="w-full md:w-max px-8 py-3 bg-white border border-[#E5E7EB] rounded-xl text-[#4B5563] font-bold hover:bg-gray-50 transition-all text-[15px] flex items-center justify-center gap-2 shadow-sm"
        >
          <ArrowLeft size={18} />
          Back
        </button>
        <button
          onClick={onContinue}
          className="w-full md:w-max bg-[#1D75F2] text-white font-bold px-10 py-3.5 rounded-xl shadow-lg hover:bg-blue-600 active:bg-blue-700 transition-all text-[16px] flex items-center justify-center gap-2"
        >
          Continue to Design
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};

export default Step2_Products;
