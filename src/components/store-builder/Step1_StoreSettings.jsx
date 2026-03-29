"use client";

import React, { useState } from 'react';
import { Upload, Sparkles } from 'lucide-react';

const Step1_StoreSettings = ({ onContinue, storeData = {}, updateStoreData }) => {
  const [niche, setNiche] = useState(storeData.niche || 'General');
  const [brandStyle, setBrandStyle] = useState(storeData.brandStyle || 'Fidelity');
  const [storeName, setStoreName] = useState(storeData.storeName || '');

  const niches = ["General", "Home & Living", "Fitness", "Electronics", "Pets", "Kids & Family"];

  const styles = [
    { name: "Clean & Minimal", classes: "bg-[#F3F4F6] border border-gray-200" },
    { name: "Bold & Modern", classes: "bg-gradient-to-br from-[#1E40AF] to-[#9333EA]" },
    { name: "Premium", classes: "bg-[#111827]" },
    { name: "Fidelity", classes: "bg-gradient-to-br from-[#F97316] to-[#E11D48]" }
  ];

  const handleNiche = (item) => {
    setNiche(item);
    updateStoreData?.({ niche: item });
  };

  const handleBrandStyle = (name) => {
    setBrandStyle(name);
    updateStoreData?.({ brandStyle: name });
  };

  const handleStoreName = (e) => {
    setStoreName(e.target.value);
    updateStoreData?.({ storeName: e.target.value });
  };

  const handleContinue = () => {
    updateStoreData?.({ storeName, niche, brandStyle });
    onContinue();
  };

  return (
    <div className="flex flex-col gap-8 animate-in fade-in duration-500 w-full">
      {/* Store Name */}
      <div className="flex flex-col gap-2">
        <label className="text-[14px] font-bold text-[#1F2937]">Store Name <span className="text-red-500">*</span></label>
        <input
          type="text"
          value={storeName}
          onChange={handleStoreName}
          placeholder="My Amazing Store"
          className="w-full px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all text-sm text-[#374151] placeholder-[#9CA3AF]"
        />
      </div>

      {/* Logo */}
      <div className="flex flex-col gap-2">
        <label className="text-[14px] font-bold text-[#1F2937]">Logo</label>
        <div className="flex items-center gap-4">
          <div className="w-[84px] h-[84px] border border-[#E5E7EB] rounded-xl flex items-center justify-center bg-[#F9FAFB] text-[#9CA3AF] hover:bg-gray-100 transition-all cursor-pointer flex-shrink-0">
            <Upload size={20} className="text-[#9CA3AF]" />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 border border-[#E5E7EB] rounded-lg text-sm font-semibold text-[#4B5563] hover:bg-[#F9FAFB] transition-all whitespace-nowrap bg-white shadow-sm">
              <Upload size={16} />
              Upload
            </button>
            <button className="flex items-center gap-2 px-4 py-2 border border-[#E9D5FF] bg-[#FAF5FF] text-[#9333EA] rounded-lg text-sm font-semibold hover:bg-[#F3E8FF] transition-all whitespace-nowrap shadow-sm">
              <Sparkles size={16} />
              Generate logo for me
            </button>
          </div>
        </div>
      </div>

      {/* Niche */}
      <div className="flex flex-col gap-3">
        <label className="text-[14px] font-bold text-[#1F2937]">Niche <span className="text-red-500">*</span></label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {niches.map((item) => (
            <button
              key={item}
              onClick={() => handleNiche(item)}
              className={`px-4 py-3.5 rounded-lg text-sm transition-all border flex items-center justify-center
                ${niche === item
                  ? 'border-[#9333EA] text-[#9333EA] shadow-[0_0_0_1px_#9333EA] font-semibold bg-[#FAFAFA]'
                  : 'border-[#E5E7EB] bg-white text-[#4B5563] font-medium hover:border-[#D1D5DB]'}
              `}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Brand Style */}
      <div className="flex flex-col gap-3">
        <label className="text-[14px] font-bold text-[#1F2937]">Brand Style <span className="text-red-500">*</span></label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {styles.map((style) => (
            <div key={style.name} className="flex flex-col gap-3 items-center w-full">
              <button
                onClick={() => handleBrandStyle(style.name)}
                className={`w-full h-[88px] rounded-xl transition-all relative shadow-sm border border-black/5 hover:border-black/10
                  ${style.classes}
                `}
              >
                {brandStyle === style.name && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-[18px] h-[18px] rounded-full bg-white flex items-center justify-center shadow-sm">
                        <div className="w-[8px] h-[8px] bg-[#3B82F6] rounded-full"></div>
                    </div>
                  </div>
                )}
              </button>
              <span className={`text-[12px] font-semibold text-center leading-tight ${brandStyle === style.name ? 'text-[#374151]' : 'text-[#4B5563]'}`}>
                {style.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer / Continue */}
      <div className="pt-4 flex justify-end w-full">
        <button
          onClick={handleContinue}
          className="w-full md:w-max bg-[#2563EB] text-white font-medium px-8 py-3.5 rounded-lg shadow-sm hover:bg-blue-600 active:bg-blue-700 transition-all text-[15px] hover:-translate-y-0.5"
        >
          Continue to Products
        </button>
      </div>
    </div>
  );
};

export default Step1_StoreSettings;
