'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, X } from 'lucide-react';
import DualRangeSlider from './DualRangeSlider';

function Checkbox({ checked, onChange }) {
  return (
    <button
      type="button"
      onClick={onChange}
      className={`flex h-[17px] w-[17px] items-center justify-center rounded-[5px] border transition-all ${
        checked ? 'border-[#4b8cff] bg-[#4b8cff]' : 'border-[#d3cec6] bg-[#fdfcf9]'
      }`}
    >
      {checked ? (
        <svg width="9" height="7" viewBox="0 0 10 8" fill="none">
          <path
            d="M1.5 4.5L3.5 6.5L8.5 1.5"
            stroke="white"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ) : null}
    </button>
  );
}

function Section({ open, onToggle, label, subtitle, children, muted }) {
  return (
    <div className={`overflow-hidden rounded-[18px] ${open ? 'bg-[#f2eadf]' : 'bg-[#f5efe6]'}`}>
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between px-[14px] py-[12px] text-left"
      >
        <div>
          <div className={`text-[12px] font-semibold ${muted ? 'text-[#7d756b]' : 'text-[#211d19]'}`}>
            {label}
          </div>
          {open && subtitle ? <div className="mt-1 text-[10px] text-[#8e877e]">{subtitle}</div> : null}
        </div>
        {open ? (
          <ChevronUp size={16} className="text-[#2c2925]" />
        ) : (
          <ChevronDown size={16} className="text-[#2c2925]" />
        )}
      </button>
      {open ? children : null}
    </div>
  );
}

function FilterOption({ selected, label, onSelect }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className="flex w-full items-center justify-between rounded-[10px] px-2 py-1.5 text-left transition-colors hover:bg-white/70"
    >
      <div className="flex items-center gap-[9px]">
        <Checkbox checked={selected} onChange={onSelect} />
        <span className={`text-[12px] ${selected ? 'font-medium text-[#3c3630]' : 'text-[#6f685f]'}`}>
          {label}
        </span>
      </div>
    </button>
  );
}

export default function FilterPanel({
  filters = {},
  onApply,
  onReset,
  onClose,
  categoryOptions = [],
  colorOptions = [],
  sizeOptions = [],
}) {
  const [local, setLocal] = useState({
    priceType: filters.priceType ?? 'Custom Price',
    customPriceMin: filters.customPriceMin ?? 20,
    customPriceMax: filters.customPriceMax ?? 1120,
    stockStatus: filters.stockStatus ?? 'In Stock',
    category: filters.category ?? 'All',
    color: filters.color ?? 'All',
    size: filters.size ?? 'All',
    ...filters,
  });

  const [open, setOpen] = useState({
    price: true,
    stock: true,
    category: false,
    color: false,
    size: false,
  });

  const toggle = (key) => setOpen((prev) => ({ ...prev, [key]: !prev[key] }));

  const priceOptions = [
    { label: 'All Price', count: '18,425' },
    { label: 'Below £200', count: '145' },
    { label: '£200 - £500', count: '645' },
    { label: '£500 - £800', count: '12,215' },
    { label: 'Custom Price', count: null },
  ];

  const stockOptions = ['All', 'In Stock', 'Low Stock', 'Out of Stock'];

  return (
    <aside className="w-[260px] rounded-[16px] border border-[#ddd7cf] bg-white shadow-[0_10px_22px_rgba(98,77,50,0.05)]">
      <div className="flex items-center justify-between border-b border-[#e6e0d6] px-4 py-3.5">
        <span className="text-[16px] font-medium text-[#26221f]">Filters</span>
        <button
          type="button"
          onClick={onClose}
          className="rounded-md p-1 text-[#5f5952] transition-colors hover:bg-[#f3ede3]"
        >
          <X size={18} strokeWidth={2} />
        </button>
      </div>

      <div className="space-y-4 px-[8px] py-[10px]">
        <Section
          open={open.price}
          onToggle={() => toggle('price')}
          label="Price Range"
          subtitle="The average price is $250"
        >
          <div className="space-y-3 px-[14px] pb-[14px]">
            {priceOptions.map((opt) => (
              <div key={opt.label} className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setLocal({ ...local, priceType: opt.label })}
                  className="flex items-center gap-[9px]"
                >
                  <Checkbox
                    checked={local.priceType === opt.label}
                    onChange={() => setLocal({ ...local, priceType: opt.label })}
                  />
                  <span
                    className={`text-[12px] ${
                      local.priceType === opt.label ? 'font-medium text-[#3c3630]' : 'text-[#6f685f]'
                    }`}
                  >
                    {opt.label}
                  </span>
                </button>
                {opt.count ? (
                  <span className="rounded-full bg-[#dcecff] px-[7px] py-[2px] text-[10px] font-medium leading-none text-[#4f6f9c]">
                    {opt.count}
                  </span>
                ) : null}
              </div>
            ))}

            {local.priceType === 'Custom Price' ? (
              <div className="mt-1 rounded-[16px] bg-white px-3 py-3 shadow-[0_0_0_1px_rgba(239,235,228,1)]">
                <div className="mb-2.5 flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-[#2c2824]">Price Range</span>
                  <button
                    type="button"
                    onClick={() => setLocal({ ...local, customPriceMin: 20, customPriceMax: 1120 })}
                    className="text-[10px] font-medium text-[#c3bbb0]"
                  >
                    Resets
                  </button>
                </div>
                <DualRangeSlider
                  min={0}
                  max={2000}
                  initialMin={local.customPriceMin}
                  initialMax={local.customPriceMax}
                  onChange={(min, max) => setLocal({ ...local, customPriceMin: min, customPriceMax: max })}
                />
              </div>
            ) : null}
          </div>
        </Section>

        <Section open={open.stock} onToggle={() => toggle('stock')} label="Stock Status">
          <div className="space-y-3 px-[14px] pb-[14px]">
            {stockOptions.map((status) => (
              <div key={status} className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setLocal({ ...local, stockStatus: status })}
                  className="flex items-center gap-[9px]"
                >
                  <Checkbox
                    checked={local.stockStatus === status}
                    onChange={() => setLocal({ ...local, stockStatus: status })}
                  />
                  <span
                    className={`text-[12px] ${
                      local.stockStatus === status ? 'font-medium text-[#3c3630]' : 'text-[#6f685f]'
                    }`}
                  >
                    {status}
                  </span>
                </button>
                <span className="text-[11px] text-[#4c453f]">(15)</span>
              </div>
            ))}
          </div>
        </Section>

        <Section open={open.category} onToggle={() => toggle('category')} label="Category" muted>
          <div className="space-y-1 px-[10px] pb-[10px]">
            {categoryOptions.map((option) => (
              <FilterOption
                key={option}
                label={option}
                selected={local.category === option}
                onSelect={() => setLocal({ ...local, category: option })}
              />
            ))}
          </div>
        </Section>

        <Section open={open.color} onToggle={() => toggle('color')} label="Color" muted>
          <div className="space-y-1 px-[10px] pb-[10px]">
            {colorOptions.map((option) => (
              <FilterOption
                key={option}
                label={option}
                selected={local.color === option}
                onSelect={() => setLocal({ ...local, color: option })}
              />
            ))}
          </div>
        </Section>

        <Section open={open.size} onToggle={() => toggle('size')} label="Size" muted>
          <div className="space-y-1 px-[10px] pb-[10px]">
            {sizeOptions.map((option) => (
              <FilterOption
                key={option}
                label={option}
                selected={local.size === option}
                onSelect={() => setLocal({ ...local, size: option })}
              />
            ))}
          </div>
        </Section>

        <div className="pt-1">
          <button
            type="button"
            onClick={() => onApply?.(local)}
            className="w-full rounded-[10px] bg-[#6f48c8] py-3.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#613cb8]"
          >
            Apply Filters
          </button>
          <button
            type="button"
            onClick={onReset}
            className="mt-3 w-full text-center text-[12px] text-[#847c72]"
            style={{ fontFamily: 'cursive' }}
          >
            Reset All Filters
          </button>
        </div>
      </div>
    </aside>
  );
}
