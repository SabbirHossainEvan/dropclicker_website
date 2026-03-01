'use client';
import { useState } from 'react';
import { X, Plus, Sparkles } from 'lucide-react';
import { categoryOptions, stockStatusOptions, statusOptions } from '@/data/supplierHubData';

export default function UploadProductModal({ isOpen, onClose }) {
  const [seoTitle, setSeoTitle] = useState('');
  const [seoDesc, setSeoDesc] = useState('');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4 backdrop-blur-xs">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-[560px] max-h-[90vh] overflow-y-auto p-6 relative">
        <div className="flex justify-between items-center mb-6 sticky top-0 bg-white z-10 pb-2">
          <h2 className="text-xl font-bold text-gray-900">Product Variants</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
        </div>

        <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="text-sm font-bold text-gray-700 mb-2 block">Product Images</label>
            <div className="w-16 h-16 border-2 border-dashed border-gray-200 rounded-xl flex items-center justify-center text-gray-400 cursor-pointer hover:border-blue-400 hover:text-blue-500 transition-all">
              <Plus size={20} />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-bold text-gray-700">Product Title <span className="text-red-500">*</span></label>
            <input type="text" placeholder="Enter product title" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-100 outline-none" />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-bold text-gray-700">Description</label>
            <textarea rows={3} placeholder="Product description" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-100 outline-none resize-none" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-sm font-bold text-gray-700">Category</label>
              <select className="w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none bg-white">
                <option value="">Select category</option>
                {categoryOptions.map(opt => <option key={opt}>{opt}</option>)}
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-sm font-bold text-gray-700">Supplier (defaults to ECOMBUILDS)</label>
              <select className="w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none bg-white font-medium">
                <option>ECOMBUILDS</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-sm font-bold text-gray-700">Product SKU</label>
              <input type="text" placeholder="SKU-001" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none" />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-bold text-gray-700">Supplier SKU</label>
              <input type="text" placeholder="SUP-SKU-001" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-sm font-bold text-gray-700">Stock Quantity</label>
              <input type="number" defaultValue={0} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none" />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-bold text-gray-700">Cost Price (£)</label>
              <input type="number" defaultValue={0.00} step="0.01" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-sm font-bold text-gray-700">Retail Price (£)</label>
              <input type="number" defaultValue={0.00} step="0.01" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none" />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-bold text-gray-700">Stock Status</label>
              <select className="w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none bg-white">
                {stockStatusOptions.map(opt => <option key={opt}>{opt}</option>)}
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-bold text-gray-700">Status</label>
            <select className="w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none bg-white font-medium">
              {statusOptions.map(opt => <option key={opt}>{opt}</option>)}
            </select>
          </div>

          {/* SEO SECTION */}
          <div className="pt-4 space-y-4 border-t border-gray-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                <label className="text-sm font-bold text-gray-700">Search Engine Optimization (SEO)</label>
              </div>
              <button className="text-xs font-bold text-blue-600 flex items-center gap-1 hover:text-blue-700 transition-colors">
                <Sparkles size={14} className="fill-blue-600" /> Generate AI Metadata
              </button>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between"><label className="text-sm font-bold text-gray-700">SEO Title</label> <span className="text-xs text-gray-400">{seoTitle.length}/60</span></div>
              <input maxLength={60} value={seoTitle} onChange={(e) => setSeoTitle(e.target.value)} type="text" placeholder="Search engine title" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none" />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between"><label className="text-sm font-bold text-gray-700">Meta Description</label> <span className="text-xs text-gray-400">{seoDesc.length}/160</span></div>
              <textarea maxLength={160} value={seoDesc} onChange={(e) => setSeoDesc(e.target.value)} rows={2} placeholder="Description for search results" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none resize-none" />
            </div>

            <div className="space-y-1">
              <label className="text-sm font-bold text-gray-700">URL Slug (Handle)</label>
              <input type="text" placeholder="/product - my-product-handle" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none bg-gray-50 text-gray-500" />
            </div>
          </div>

          <div className="flex gap-4 pt-4 sticky bottom-0 bg-white border-t border-gray-100 pb-2">
            <button onClick={onClose} type="button" className="flex-1 px-6 py-3 rounded-xl border border-gray-200 font-bold text-gray-700 hover:bg-gray-50 transition-colors">Cancel</button>
            <button type="submit" className="flex-1 px-6 py-3 rounded-xl bg-blue-600 font-bold text-white hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200">Add Product</button>
          </div>
        </form>
      </div>
    </div>
  );
}