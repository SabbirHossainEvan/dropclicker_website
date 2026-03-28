"use client";

import React, { useState } from 'react';
import { Sparkles, Trash2 } from 'lucide-react';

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
    <div className="flex flex-col gap-7 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Hero Banner Section */}
      <div className="flex flex-col gap-4 p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#7c3aed] to-[#4f46e5] flex items-center justify-center text-white shadow-md flex-shrink-0">
            <Sparkles size={20} />
          </div>
          <div>
            <h3 className="text-base font-bold text-gray-900">Hero Banner</h3>
            <p className="text-xs text-gray-400">Create a banner for your store homepage</p>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs font-bold text-gray-700">AI Prompt</label>
          <textarea
            value={heroPrompt}
            onChange={e => setHeroPrompt(e.target.value)}
            placeholder="E.g., Modern minimalist furniture showroom with neutral tones and natural lighting"
            rows={3}
            className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all resize-none placeholder-gray-400"
          ></textarea>
        </div>

        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 text-sm">
          <Sparkles size={16} />
          ✦ Generate Hero Banner
        </button>
      </div>

      {/* Collection Banners Section */}
      <div className="flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-pink-100 flex items-center justify-center text-pink-500 flex-shrink-0">
              <Sparkles size={18} />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-sm">Collection Banners</h3>
              <p className="text-xs text-gray-400">Custom banners for each collection</p>
            </div>
          </div>
          <button
            onClick={addBanner}
            className="text-blue-600 text-sm font-bold hover:underline"
          >
            + Add
          </button>
        </div>

        {collectionBanners.map((banner, index) => (
          <div key={banner.id} className="flex flex-col gap-4 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-gray-900">Banner {index + 1}</span>
              <button
                onClick={() => removeBanner(banner.id)}
                className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
              >
                <Trash2 size={16} />
              </button>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-gray-700">Collection Name</label>
              <input
                type="text"
                value={banner.name}
                onChange={e => updateBanner(banner.id, 'name', e.target.value)}
                placeholder="Select a collection..."
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-gray-700">AI Prompt</label>
              <textarea
                value={banner.prompt}
                onChange={e => updateBanner(banner.id, 'prompt', e.target.value)}
                placeholder="Describe the image you want for this collection"
                rows={3}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all resize-none placeholder-gray-400"
              ></textarea>
            </div>

            <button className="w-full border-2 border-blue-500 text-blue-600 font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-blue-50 transition-all text-sm">
              <Sparkles size={15} />
              ✦ Generate Banner
            </button>
          </div>
        ))}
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
          onClick={handleContinue}
          className="flex-1 bg-gradient-to-r from-blue-500 to-blue-700 text-white font-bold py-3.5 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all text-sm"
        >
          Continue to Design →
        </button>
      </div>
    </div>
  );
};

export default Step4_AIImages;
