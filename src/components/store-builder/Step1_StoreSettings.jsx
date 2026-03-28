"use client";

import React, { useState } from 'react';
import { Upload, Sparkles } from 'lucide-react';

const Step1_StoreSettings = ({ onContinue, storeData = {}, updateStoreData }) => {
  const [niche, setNiche] = useState(storeData.niche || 'General');
  const [brandStyle, setBrandStyle] = useState(storeData.brandStyle || 'Bold & Modern');
  const [storeName, setStoreName] = useState(storeData.storeName || '');

  const niches = ["General", "Home & Living", "Fitness", "Electronics", "Pets", "Kids & Family"];

  const styles = [
    { name: "Clean & Minimal", classes: "bg-gray-100 border border-gray-200" },
    { name: "Bold & Modern", classes: "bg-gradient-to-br from-blue-500 to-purple-600" },
    { name: "Premium", classes: "bg-[#1a1f2c]" },
    {
      name: "Fidelity",
      classes: "bg-gradient-to-br from-orange-400 to-red-500",
      dot: true
    }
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
    <div className="flex flex-col gap-7 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Store Name */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-bold text-gray-900">Store Name *</label>
        <input
          type="text"
          value={storeName}
          onChange={handleStoreName}
          placeholder="My Amazing Store"
          className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm text-gray-800 placeholder-gray-400"
        />
      </div>

      {/* Logo */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-bold text-gray-900">Logo</label>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center bg-gray-50 text-gray-400 hover:border-blue-400 hover:bg-blue-50 transition-all cursor-pointer flex-shrink-0">
            <Upload size={18} />
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl text-sm font-bold text-gray-700 hover:bg-gray-50 transition-all whitespace-nowrap">
              <Upload size={14} />
              Upload
            </button>
            <button className="flex items-center gap-2 px-4 py-2 border border-purple-300 text-purple-600 rounded-xl text-sm font-bold hover:bg-purple-50 transition-all whitespace-nowrap">
              <Sparkles size={14} />
              Generate logo for me
            </button>
          </div>
        </div>
      </div>

      {/* Niche */}
      <div className="flex flex-col gap-3">
        <label className="text-sm font-bold text-gray-900">Niche *</label>
        <div className="grid grid-cols-2 gap-3">
          {niches.map((item) => (
            <button
              key={item}
              onClick={() => handleNiche(item)}
              className={`px-4 py-3 rounded-xl text-sm font-bold transition-all border-2
                ${niche === item
                  ? 'border-purple-500 bg-purple-50 text-purple-700'
                  : 'border-gray-100 bg-white text-gray-600 hover:border-gray-200'}
              `}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Brand Style */}
      <div className="flex flex-col gap-3">
        <label className="text-sm font-bold text-gray-900">Brand Style *</label>
        <div className="grid grid-cols-4 gap-3">
          {styles.map((style) => (
            <div key={style.name} className="flex flex-col gap-2 items-center">
              <button
                onClick={() => handleBrandStyle(style.name)}
                className={`w-full h-20 rounded-2xl transition-all relative overflow-hidden ${style.classes}
                  ${brandStyle === style.name ? 'ring-2 ring-blue-500 ring-offset-2' : ''}
                `}
              >
                {style.dot && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-3 h-3 rounded-full bg-white shadow-[0_0_8px_white]"></div>
                  </div>
                )}
              </button>
              <span className={`text-[10px] font-bold text-center leading-tight ${brandStyle === style.name ? 'text-blue-600' : 'text-gray-400'}`}>
                {style.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="pt-2">
        <button
          onClick={handleContinue}
          className="w-full bg-gradient-to-r from-blue-500 to-blue-700 text-white font-bold py-4 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all text-sm"
        >
          Continue to Products
        </button>
      </div>
    </div>
  );
};

export default Step1_StoreSettings;
