'use client';

import { useState } from 'react';

import { Search, ChevronUp, ChevronDown, X, Star, Clock } from 'lucide-react';

import DualRangeSlider from './DualRangeSlider';



export default function FilterPanel({ filters, onApply, onReset, onClose }) {

  const [local, setLocal] = useState({ ...filters });

  const [open, setOpen] = useState({ price: true, rating: true, stock: true, supplier: false });



  const toggle = (key) => setOpen(prev => ({ ...prev, [key]: !prev[key] }));



  return (

    <aside className="w-[280px] bg-white rounded-[24px] border border-[#F0F2F5] shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-5 flex-shrink-0 sticky top-4 max-h-[95vh] overflow-y-auto scrollbar-hide select-none lg:mr-4">

      {/* Header */}

      <div className="flex items-center justify-between mb-5 px-1">

        <span className="text-[18px] font-semibold text-[#1A1C1E]">Filters</span>

        <button onClick={onClose} className="text-[#6C7278] hover:bg-gray-50 p-1 rounded-md transition-colors">

          <X size={20} />

        </button>

      </div>



      {/* Search & History */}

      <div className="space-y-4 mb-6 px-1">

        <div className="relative">

          <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9EA3AE]" />

          <input

            type="text"

            placeholder="Search products"

            className="w-full pl-11 pr-4 py-3 bg-white border border-[#E9EAEC] rounded-[14px] text-[14px] placeholder:text-[#9EA3AE] focus:border-blue-400 outline-none transition-all"

          />

        </div>

        <div className="flex items-center gap-2 text-[#4D5461] bg-[#F8F9FA] px-3 py-2 rounded-full w-fit cursor-pointer hover:bg-gray-100 transition-colors">

          <Clock size={14} />

          <span className="text-[12px] font-medium">Men Cloths</span>

        </div>

      </div>



      {/* Price Section */}

      <div className={`mb-4 rounded-[18px] transition-all overflow-hidden ${open.price ? 'bg-[#F0F7FF]' : ''}`}>

        <button

          onClick={() => toggle('price')}

          className="flex items-center justify-between w-full px-4 py-4 text-[#1A1C1E]"

        >

          <div className="text-left">

            <span className="text-[15px] font-bold block">Price Range</span>

            {open.price && <span className="text-[12px] text-[#6C7278] font-normal">The average price is $250</span>}

          </div>

          {open.price ? <ChevronUp size={20} className="text-[#1A1C1E]"/> : <ChevronDown size={20} className="text-[#1A1C1E]"/>}

        </button>



        {open.price && (

          <div className="px-4 pb-5 space-y-4">

            {[

              { label: 'All Price', count: '18,425' },

              { label: 'Below £200', count: '145' },

              { label: '£200 - £500', count: '645' },

              { label: '£500 - £800', count: '12,215' },

              { label: 'Custom Price', count: null }

            ].map((opt) => (

              <label key={opt.label} className="flex items-center justify-between cursor-pointer group">

                <div className="flex items-center gap-3">

                  <div

                    onClick={() => setLocal({...local, priceType: opt.label})}

                    className={`w-[18px] h-[18px] rounded-[4px] border-2 flex items-center justify-center transition-all ${local.priceType === opt.label ? 'bg-[#3B82F6] border-[#3B82F6]' : 'bg-white border-[#D1D5DB]'}`}

                  >

                    {local.priceType === opt.label && (

                      <svg width="10" height="8" viewBox="0 0 10 8" fill="none" xmlns="http://www.w3.org/2000/svg">

                        <path d="M1.5 4.5L3.5 6.5L8.5 1.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>

                      </svg>

                    )}

                  </div>

                  <span className={`text-[13px] ${local.priceType === opt.label ? 'text-[#1A1C1E] font-medium' : 'text-[#4D5461]'}`}>{opt.label}</span>

                </div>

                {opt.count && <span className="text-[12px] text-[#4D5461]">{opt.count}</span>}

              </label>

            ))}



            {local.priceType === 'Custom Price' && (

              <div className="mt-4 bg-white p-4 rounded-[16px] border border-[#E1EFFF]">

                <div className="flex justify-between mb-6">

                   <span className="text-[12px] font-bold text-[#1A1C1E]">Price Range</span>

                   <span className="text-[12px] text-[#9EA3AE] cursor-pointer hover:text-blue-500">Resets</span>

                </div>

                <DualRangeSlider

                   min={0} max={2000}

                   initialMin={local.customPriceMin}

                   initialMax={local.customPriceMax}

                   onChange={(min, max) => setLocal({...local, customPriceMin: min, customPriceMax: max})}

                />

              </div>

            )}

          </div>

        )}

      </div>



      {/* Star Rating Section */}

      <div className="mb-4 bg-[#F0F7FF] rounded-[18px]">

         <button onClick={() => toggle('rating')} className="flex items-center justify-between w-full px-4 py-4">

           <span className="text-[15px] font-bold text-[#1A1C1E]">Star Rating</span>

           {open.rating ? <ChevronUp size={20}/> : <ChevronDown size={20}/>}

         </button>

         {open.rating && (

           <div className="px-4 pb-5 flex items-center justify-between">

              <div className="flex gap-1">

                 {[1,2,3,4].map(s => <Star key={s} size={18} fill="#FFC107" color="#FFC107" />)}

                 <Star size={18} fill="#D1D5DB" color="#D1D5DB" />

              </div>

              <span className="text-[11px] text-[#6C7278]">4 Stars & up</span>

           </div>

         )}

      </div>



      {/* Stock Status Section */}

      <div className="mb-4 bg-[#F0F7FF] rounded-[18px]">

        <button onClick={() => toggle('stock')} className="flex items-center justify-between w-full px-4 py-4">

          <span className="text-[15px] font-bold text-[#1A1C1E]">Stock Status</span>

          <ChevronDown size={20}/>

        </button>

        {open.stock && (

          <div className="px-4 pb-5 space-y-4 max-h-[160px] overflow-y-auto pr-2 scrollbar-thin">

            {['All', 'In Stock', 'Low Stock', 'Out of Stock'].map(status => (

              <label key={status} className="flex items-center justify-between cursor-pointer">

                <div className="flex items-center gap-3">

                   <div

                    onClick={() => setLocal({...local, stockStatus: status})}

                    className={`w-[18px] h-[18px] rounded-full border-2 flex items-center justify-center transition-all ${local.stockStatus === status ? 'border-[#3B82F6]' : 'border-[#D1D5DB]'}`}

                   >

                     {local.stockStatus === status && <div className="w-[10px] h-[10px] bg-[#3B82F6] rounded-full" />}

                   </div>

                   <span className={`text-[13px] ${local.stockStatus === status ? 'text-[#1A1C1E] font-medium' : 'text-[#4D5461]'}`}>{status}</span>

                </div>

                <span className="text-[12px] text-[#4D5461]">(15)</span>

              </label>

            ))}

          </div>

        )}

      </div>



      {/* Supplier Section (Collapsed) */}

      <div className="mb-6 bg-[#F0F7FF] rounded-[18px]">

        <button onClick={() => toggle('supplier')} className="flex items-center justify-between w-full px-4 py-4">

          <span className="text-[15px] font-bold text-[#1A1C1E]">Supplier</span>

          <ChevronDown size={20}/>

        </button>

      </div>



      {/* Actions */}

      <div className="space-y-3">

        <button

          onClick={() => onApply(local)}

          className="w-full bg-gradient-to-b from-[#3B82F6] to-[#2563EB] hover:from-[#2563EB] hover:to-[#1D4ED8] text-white font-bold py-4 rounded-[16px] text-[15px] shadow-[0_4px_12px_rgba(59,130,246,0.3)] transition-all active:scale-[0.98]"

        >

          Apply Filters

        </button>

        <button

          onClick={onReset}

          className="w-full text-[13px] font-medium text-[#9EA3AE] hover:text-[#6C7278] py-2 transition-colors text-center block"

        >

          Reset All Filters

        </button>

      </div>

    </aside>

  );

}