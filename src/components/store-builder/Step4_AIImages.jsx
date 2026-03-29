"use client";

import React, { useState } from 'react';
import { Sparkles, Trash2, Image as ImageIcon, Plus, ArrowLeft, ArrowRight, Wand2 } from 'lucide-react';

const Step4_AIImages = ({ onContinue, onBack, storeData = {}, updateStoreData }) => {
  const [heroPrompt, setHeroPrompt] = useState(storeData.heroPrompt || '');
  const [collectionBanners, setCollectionBanners] = useState(
    storeData.collectionBanners?.length
      ? storeData.collectionBanners
      : [
          { id: 1, name: 'Appliances > Laundry Appliances > Washing Machines', prompt: '' },
          { id: 2, name: '', prompt: '' },
        ]
  );

  const addBanner = () => {
    const updated = [...collectionBanners, { id: Date.now(), name: '', prompt: '' }];
    setCollectionBanners(updated);
    updateStoreData?.({ collectionBanners: updated });
  };

  const removeBanner = (id) => {
    const updated = collectionBanners.filter(b => b.id !== id);
    setCollectionBanners(updated);
    updateStoreData?.({ collectionBanners: updated });
  };

  const updateBanner = (id, field, value) => {
    const updated = collectionBanners.map(b => b.id === id ? { ...b, [field]: value } : b);
    setCollectionBanners(updated);
    updateStoreData?.({ collectionBanners: updated });
  };

  const handleContinue = () => {
    updateStoreData?.({ heroPrompt, collectionBanners });
    onContinue();
  };

  return (
    <div className="flex flex-col gap-8 animate-in fade-in duration-500 w-full">
      {/* Hero Banner Section */}
      <div className="flex flex-col gap-5 p-5 md:p-6 bg-white rounded-2xl border border-[#E5E7EB] shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-[44px] h-[44px] rounded-lg bg-[#6366F1] flex items-center justify-center text-white shadow-sm flex-shrink-0">
            <ImageIcon size={22} />
          </div>
          <div>
            <h3 className="text-[15px] font-bold text-[#1F2937]">Hero Banner</h3>
            <p className="text-[13px] text-[#6B7280]">Create a banner for your store homepage</p>
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          <label className="text-[13px] font-bold text-[#374151]">AI Prompt</label>
          <div className="relative">
            <textarea
              value={heroPrompt}
              onChange={e => setHeroPrompt(e.target.value)}
              placeholder="E.g., Modern minimalist furniture showroom with neutral tones and natural lighting"
              rows={3}
              className="w-full px-4 py-3.5 bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all resize-none placeholder-[#9CA3AF] text-[#374151]"
            ></textarea>
          </div>
        </div>

        <button className="w-full bg-[#1D75F2] hover:bg-blue-600 active:bg-blue-700 text-white font-bold py-3.5 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2 text-[15px]">
          <Wand2 size={18} />
          Generate Hero Banner
        </button>
      </div>

      {/* Collection Banners Section */}
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-[44px] h-[44px] rounded-lg bg-[#D946EF] flex items-center justify-center text-white flex-shrink-0 shadow-sm">
              <ImageIcon size={22} />
            </div>
            <div>
              <h3 className="text-[15px] font-bold text-[#1F2937]">Collection Banners</h3>
              <p className="text-[13px] text-[#6B7280]">Custom banners for each collection</p>
            </div>
          </div>
          <button
            onClick={addBanner}
            className="text-[#1D75F2] text-[14px] font-bold hover:underline flex items-center gap-1.5 px-4 py-2 border border-[#E5E7EB] rounded-lg shadow-sm bg-white"
          >
            <Plus size={16} strokeWidth={3} />
            Add
          </button>
        </div>

        {collectionBanners.map((banner, index) => (
          <div key={banner.id} className="flex flex-col gap-5 p-5 md:p-6 bg-white rounded-2xl border border-[#E5E7EB] shadow-sm animate-in fade-in slide-in-from-right-4 duration-300 relative">
            <div className="flex items-center justify-between">
              <span className="text-[14px] font-bold text-[#1F2937]">Banner {index + 1}</span>
              <button
                onClick={() => removeBanner(banner.id)}
                className="p-1 px-1.5 text-[#EF4444] hover:bg-red-50 rounded-lg transition-colors"
              >
                <Trash2 size={18} strokeWidth={2} />
              </button>
            </div>

            <div className="flex flex-col gap-2.5">
              <label className="text-[13px] font-bold text-[#374151]">Collection Name</label>
              <input
                type="text"
                value={banner.name}
                onChange={e => updateBanner(banner.id, 'name', e.target.value)}
                placeholder="Select a collection..."
                className="w-full px-4 py-3 bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all text-[#374151]"
              />
            </div>

            <div className="flex flex-col gap-2.5">
              <label className="text-[13px] font-bold text-[#374151]">AI Prompt</label>
              <textarea
                value={banner.prompt}
                onChange={e => updateBanner(banner.id, 'prompt', e.target.value)}
                placeholder="Describe the image you want for this collection"
                rows={3}
                className="w-full px-4 py-3.5 bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all resize-none placeholder-[#9CA3AF] text-[#374151]"
              ></textarea>
            </div>

            <button className="w-full bg-[#1D75F2] hover:bg-blue-600 active:bg-blue-700 text-white font-bold py-3.5 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2 text-[15px]">
              <Wand2 size={18} />
              Generate Banner
            </button>
          </div>
        ))}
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
          onClick={handleContinue}
          className="w-full md:w-max bg-[#1D75F2] text-white font-bold px-10 py-3.5 rounded-xl shadow-lg hover:bg-blue-600 active:bg-blue-700 transition-all text-[16px] flex items-center justify-center gap-2"
        >
          Continue to Design
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};

export default Step4_AIImages;
