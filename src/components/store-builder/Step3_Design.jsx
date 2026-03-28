"use client";

import React, { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';

// Inline SVG store mockup thumbnails (purple/dark mini store previews)
const HeroBannerThumb = ({ selected }) => (
  <div className={`w-full aspect-[4/3] rounded-xl overflow-hidden bg-[#1e1b4b] relative flex flex-col`}>
    <div className="h-3 bg-[#312e81] flex items-center px-1.5 gap-1">
      <div className="w-4 h-1 bg-white/30 rounded-full"></div>
      <div className="w-3 h-1 bg-white/20 rounded-full"></div>
    </div>
    <div className="flex-1 bg-gradient-to-br from-purple-700 to-indigo-800 flex items-center justify-center">
      <div className="text-center">
        <div className="w-8 h-1.5 bg-white/80 rounded mx-auto mb-1"></div>
        <div className="w-6 h-1 bg-white/50 rounded mx-auto mb-2"></div>
        <div className="w-5 h-1.5 bg-orange-400 rounded mx-auto"></div>
      </div>
    </div>
    <div className="h-4 bg-[#0f0c29] grid grid-cols-3 gap-px p-px">
      <div className="bg-purple-900/60 rounded-sm"></div>
      <div className="bg-purple-900/60 rounded-sm"></div>
      <div className="bg-purple-900/60 rounded-sm"></div>
    </div>
    {selected && (
      <div className="absolute inset-0 bg-blue-500/15 flex items-start justify-end p-1.5">
        <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center shadow-lg">
          <Check size={11} className="text-white" strokeWidth={3} />
        </div>
      </div>
    )}
  </div>
);

const SplitThumb = ({ selected }) => (
  <div className={`w-full aspect-[4/3] rounded-xl overflow-hidden bg-[#1e1b4b] relative flex flex-col`}>
    <div className="h-3 bg-[#312e81] flex items-center px-1.5 gap-1">
      <div className="w-4 h-1 bg-white/30 rounded-full"></div>
      <div className="w-3 h-1 bg-white/20 rounded-full"></div>
    </div>
    <div className="flex-1 flex">
      <div className="w-1/2 bg-gradient-to-b from-purple-700 to-indigo-800 flex items-center justify-center p-1">
        <div className="space-y-1">
          <div className="w-7 h-1 bg-white/70 rounded"></div>
          <div className="w-5 h-0.5 bg-white/40 rounded"></div>
          <div className="w-4 h-1.5 bg-orange-400 rounded mt-1"></div>
        </div>
      </div>
      <div className="w-1/2 bg-[#0f0c29] grid grid-cols-2 gap-0.5 p-0.5">
        <div className="bg-purple-900/70 rounded-sm"></div>
        <div className="bg-purple-900/70 rounded-sm"></div>
        <div className="bg-purple-900/70 rounded-sm"></div>
        <div className="bg-purple-900/70 rounded-sm"></div>
      </div>
    </div>
    {selected && (
      <div className="absolute inset-0 bg-blue-500/15 flex items-start justify-end p-1.5">
        <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center shadow-lg">
          <Check size={11} className="text-white" strokeWidth={3} />
        </div>
      </div>
    )}
  </div>
);

const GridThumb = ({ selected }) => (
  <div className={`w-full aspect-[4/3] rounded-xl overflow-hidden bg-[#1e1b4b] relative flex flex-col`}>
    <div className="h-3 bg-[#312e81] flex items-center px-1.5 gap-1">
      <div className="w-4 h-1 bg-white/30 rounded-full"></div>
      <div className="w-3 h-1 bg-white/20 rounded-full"></div>
    </div>
    <div className="flex-1 grid grid-cols-3 gap-0.5 p-0.5 bg-[#0f0c29]">
      <div className="bg-purple-900/80 rounded-sm col-span-3 row-span-1" style={{height: '30%'}}></div>
      <div className="bg-purple-800/70 rounded-sm"></div>
      <div className="bg-indigo-800/70 rounded-sm"></div>
      <div className="bg-purple-900/70 rounded-sm"></div>
      <div className="bg-indigo-700/70 rounded-sm"></div>
      <div className="bg-purple-800/70 rounded-sm"></div>
      <div className="bg-purple-900/70 rounded-sm"></div>
    </div>
    {selected && (
      <div className="absolute inset-0 bg-blue-500/15 flex items-start justify-end p-1.5">
        <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center shadow-lg">
          <Check size={11} className="text-white" strokeWidth={3} />
        </div>
      </div>
    )}
  </div>
);

const layouts = [
  { name: "Hero Banner", Thumb: HeroBannerThumb },
  { name: "50/50 Split", Thumb: SplitThumb },
  { name: "Product-first Grid", Thumb: GridThumb },
];

const conversionFeatures = [
  "Announcement bar", "Trust badges",
  "Featured collections", "Product rows",
  "Promo banner", "FAQs",
  "Reviews section",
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

  // Split into 2 columns
  const leftFeatures = conversionFeatures.filter((_, i) => i % 2 === 0);
  const rightFeatures = conversionFeatures.filter((_, i) => i % 2 === 1);

  return (
    <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Homepage Layout */}
      <div className="flex flex-col gap-3">
        <div>
          <label className="text-sm font-bold text-gray-900">Homepage Layout</label>
          <p className="text-xs text-gray-400 mt-0.5">Choose your preferred homepage design</p>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {layouts.map(({ name, Thumb }) => (
            <button
              key={name}
              onClick={() => handleLayout(name)}
              className={`flex flex-col gap-2 p-1.5 rounded-2xl border-2 transition-all
                ${layout === name ? 'border-blue-500' : 'border-gray-100 bg-white hover:border-gray-200'}
              `}
            >
              <Thumb selected={layout === name} />
              <span className={`text-[10px] font-bold text-center pb-1 ${layout === name ? 'text-blue-600' : 'text-gray-500'}`}>
                {name}
              </span>
            </button>
          ))}
        </div>
        <p className="text-[10px] text-gray-400 italic">
          AI will generate collection banners and use product images automatically
        </p>
      </div>

      {/* Conversion Features */}
      <div className="flex flex-col gap-3">
        <div>
          <label className="text-sm font-bold text-gray-900">Conversion Features</label>
          <p className="text-xs text-gray-400 mt-0.5">Select features to include on your site (select)</p>
        </div>
        <div className="grid grid-cols-2 gap-x-8 gap-y-3">
          <div className="flex flex-col gap-3">
            {leftFeatures.map(feature => (
              <label key={feature} className="flex items-center gap-3 cursor-pointer group">
                <div
                  onClick={() => toggleFeature(feature)}
                  className={`w-4 h-4 rounded flex items-center justify-center transition-all border-2 flex-shrink-0
                    ${features.includes(feature) ? 'bg-blue-600 border-blue-600' : 'border-gray-300 bg-white group-hover:border-blue-400'}
                  `}
                >
                  {features.includes(feature) && <Check size={10} className="text-white" strokeWidth={3} />}
                </div>
                <span className={`text-sm ${features.includes(feature) ? 'text-gray-900 font-bold' : 'text-gray-600 font-medium'}`}>
                  {feature}
                </span>
              </label>
            ))}
          </div>
          <div className="flex flex-col gap-3">
            {rightFeatures.map(feature => (
              <label key={feature} className="flex items-center gap-3 cursor-pointer group">
                <div
                  onClick={() => toggleFeature(feature)}
                  className={`w-4 h-4 rounded flex items-center justify-center transition-all border-2 flex-shrink-0
                    ${features.includes(feature) ? 'bg-blue-600 border-blue-600' : 'border-gray-300 bg-white group-hover:border-blue-400'}
                  `}
                >
                  {features.includes(feature) && <Check size={10} className="text-white" strokeWidth={3} />}
                </div>
                <span className={`text-sm ${features.includes(feature) ? 'text-gray-900 font-bold' : 'text-gray-600 font-medium'}`}>
                  {feature}
                </span>
              </label>
            ))}
          </div>
        </div>
        <p className="text-xs text-blue-600 font-medium mt-1">
          No features selected – AI will choose the best conversion elements for your store
        </p>
      </div>

      {/* AI Image Generation */}
      <div className="flex flex-col gap-3">
        <div>
          <label className="text-sm font-bold text-gray-900">AI Image Generation</label>
          <p className="text-xs text-gray-400 mt-0.5">Generate hero banner and collection images</p>
        </div>
        <div className="flex flex-col gap-4 p-5 bg-white rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white shadow-sm flex-shrink-0">
              <Sparkles size={18} />
            </div>
            <div>
              <p className="text-sm font-bold text-gray-900">Hero Banner</p>
              <p className="text-[10px] text-gray-400">Generate main banner for your homepage</p>
            </div>
          </div>

          <textarea
            value={heroPrompt}
            onChange={e => setHeroPrompt(e.target.value)}
            placeholder="E.g., Modern minimalist furniture showroom with neutral tones"
            rows={2}
            className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all resize-none placeholder-gray-400"
          ></textarea>

          <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold py-3 px-4 rounded-xl text-sm flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all">
            <Sparkles size={15} />
            ✦ Generate Banner
          </button>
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
          onClick={handleContinue}
          className="flex-1 bg-gradient-to-r from-blue-500 to-blue-700 text-white font-bold py-3.5 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all text-sm"
        >
          Create My Store
        </button>
      </div>
    </div>
  );
};

export default Step3_Design;
