"use client";

import React, { useState } from 'react';
import { Check, Wand2, ArrowLeft, Image as ImageIcon } from 'lucide-react';

const layouts = [
  {
    name: "Hero Banner",
    image: "/heroBanner.png" // Placeholder
  },
  {
    name: "50/50 Split",
    image: "/heroBanner.png" // Placeholder
  },
  {
    name: "Product-first Grid",
    image: "/div.png" // Placeholder
  },
];

const conversionFeatures = [
  "Announcement bar", "Featured collections", "Promo banner", "Reviews section",
  "Trust badges", "Product rows", "FAQs"
];

const Step3_Design = ({ onContinue, onBack, storeData = {}, updateStoreData }) => {
  const [layout, setLayout] = useState(storeData.layout || 'Product-first Grid');
  const [features, setFeatures] = useState(storeData.features || []);
  const [heroPrompt, setHeroPrompt] = useState(storeData.heroPrompt || '');

  const handleLayout = (name) => {
    setLayout(name);
    updateStoreData?.({ layout: name });
  };

  const toggleFeature = (name) => {
    const updated = features.includes(name)
      ? features.filter(f => f !== name)
      : [...features, name];
    setFeatures(updated);
    updateStoreData?.({ features: updated });
  };

  const handleContinue = () => {
    updateStoreData?.({ layout, features, heroPrompt });
    onContinue();
  };

  return (
    <div className="flex flex-col gap-8 animate-in fade-in duration-500 w-full">
      {/* Homepage Layout */}
      <div className="flex flex-col gap-4 p-5 md:p-6 bg-white rounded-2xl border border-[#E5E7EB] shadow-sm">
        <div>
          <label className="text-[15px] font-bold text-[#1F2937]">Homepage Layout</label>
          <p className="text-[13px] text-[#6B7280] mt-1">Choose your preferred homepage design</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {layouts.map(({ name, image }) => {
            const isSelected = layout === name;
            return (
              <button
                key={name}
                onClick={() => handleLayout(name)}
                className={`relative group rounded-xl border-2 transition-all overflow-hidden bg-[#F9FAFB]
                  ${isSelected ? 'border-[#3B82F6] ring-1 ring-blue-500 shadow-md' : 'border-[#E5E7EB] hover:border-[#D1D5DB]'}
                `}
              >
                <div className="aspect-[16/9] w-full bg-[#EAEEF4] overflow-hidden">
                  <img 
                    src={image} 
                    alt={name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className={`py-3 text-[13px] font-bold text-center ${isSelected ? 'text-[#1F2937]' : 'text-[#6B7280]'}`}>
                  {name}
                </div>
                {isSelected && (
                  <div className="absolute top-2 right-2 w-5 h-5 bg-[#3B82F6] rounded-full flex items-center justify-center shadow-lg border border-white">
                    <Check size={12} className="text-white" strokeWidth={4} />
                  </div>
                )}
              </button>
            );
          })}
        </div>
        <p className="text-[12px] text-[#6B7280] font-medium mt-1">
          AI will generate collection banners and use product images automatically
        </p>
      </div>

      {/* Conversion Features */}
      <div className="flex flex-col gap-4 p-5 md:p-6 bg-white rounded-2xl border border-[#E5E7EB] shadow-sm">
        <div>
          <label className="text-[15px] font-bold text-[#1F2937]">Conversion Features</label>
          <p className="text-[13px] text-[#6B7280] mt-1">Select features to include on your site (select)</p>
        </div>

        <div className="grid grid-cols-2 gap-x-12 gap-y-3.5">
          {conversionFeatures.map(feature => (
            <label key={feature} className="flex items-center gap-3 cursor-pointer group w-max">
              <input
                type="checkbox"
                checked={features.includes(feature)}
                onChange={() => toggleFeature(feature)}
                className="w-4 h-4 rounded border-[#D1D5DB] text-[#3B82F6] focus:ring-blue-500 cursor-pointer"
              />
              <span className={`text-[13px] font-medium text-[#374151] transition-colors group-hover:text-[#1F2937]`}>
                {feature}
              </span>
            </label>
          ))}
        </div>

        <p className="text-[13px] text-[#2563EB] font-medium mt-1">
          No features selected – AI will choose the best conversion elements for your store
        </p>
      </div>

      {/* AI Image Generation */}
      <div className="flex flex-col gap-4 p-5 md:p-6 bg-white rounded-2xl border border-[#E5E7EB] shadow-sm">
        <div>
          <label className="text-[15px] font-bold text-[#1F2937]">AI Image Generation</label>
          <p className="text-[13px] text-[#6B7280] mt-1">Generate hero banner and collection images</p>
        </div>

        <div className="p-5 bg-white rounded-2xl border border-[#F3F4F6] shadow-sm flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <div className="w-[44px] h-[44px] rounded-lg bg-[#6366F1] flex items-center justify-center text-white shadow-sm flex-shrink-0">
              <ImageIcon size={22} />
            </div>
            <div>
              <h3 className="text-[14px] font-bold text-[#1F2937]">Hero Banner</h3>
              <p className="text-[13px] text-[#6B7280]">Generate main banner for your homepage</p>
            </div>
          </div>

          <div className="relative">
            <textarea
              value={heroPrompt}
              onChange={e => setHeroPrompt(e.target.value)}
              placeholder="E.g., Modern minimalist furniture showroom with neutral tones"
              rows={1}
              className="w-full px-4 py-3.5 bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all resize-none placeholder-[#9CA3AF] text-[#374151]"
            ></textarea>
          </div>

          <button className="w-full bg-[#1D75F2] hover:bg-blue-600 active:bg-blue-700 text-white font-bold py-3.5 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2 text-[15px]">
            <Wand2 size={18} />
            Generate Banner
          </button>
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
          onClick={handleContinue}
          className="w-full md:w-max bg-[#1D75F2] text-white font-bold px-10 py-3.5 rounded-xl shadow-lg hover:bg-blue-600 active:bg-blue-700 transition-all text-[16px] flex items-center justify-center gap-2"
        >
          Create My Store
        </button>
      </div>
    </div>
  );
};

export default Step3_Design;
