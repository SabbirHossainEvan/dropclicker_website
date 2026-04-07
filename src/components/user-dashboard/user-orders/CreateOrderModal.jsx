'use client';
import { useState, useEffect } from 'react';
import { X, Plus, Package, ChevronDown } from 'lucide-react';

export default function CreateOrderModal({ isOpen, onClose }) {
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('ECOMBUILDS');
  const [phone, setPhone] = useState('Active');
  const [orderNotes, setOrderNotes] = useState('');

  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleEscape);
    }
    return () => {
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 z-[150] animate-in fade-in duration-300" 
        onClick={onClose} 
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 h-full w-full max-w-[460px]
        bg-white shadow-2xl z-[200] flex flex-col
        animate-in slide-in-from-right duration-300 overflow-y-auto">

        {/* Header */}
        <div className="sticky top-0 bg-white z-10 px-6 py-5 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">Add Product</h2>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors p-1"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="px-6 py-6 space-y-6 flex-1">
          {/* Section 1: Customer Information */}
          <div>
            <h3 className="text-base font-bold text-gray-900 mb-4">Customer Information</h3>
            
            <div className="grid grid-cols-2 gap-4 mb-4">
              {/* Customer Name */}
              <div className="relative">
                <label className="text-sm font-semibold text-gray-700 mb-1.5 block">
                  Customer Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select 
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-400 bg-white appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all"
                  >
                    <option value="" disabled hidden>Select catego</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 size={16} pointer-events-none" />
                </div>
              </div>

              {/* Email */}
              <div className="relative">
                <label className="text-sm font-semibold text-gray-700 mb-1.5 block">
                  Email <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 bg-white appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all"
                  >
                    <option value="ECOMBUILDS">ECOMBUILDS</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 size={16} pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Phone</label>
              <input 
                type="text" 
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm bg-gray-50 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all"
              />
            </div>
          </div>

          {/* Section 2: Select Products */}
          <div>
            <h3 className="text-base font-bold text-gray-900 mb-1">Select Products</h3>
            <p className="text-sm text-gray-400 font-normal mb-3">Choose from your imported products</p>
            
            <div className="border-2 border-dashed border-gray-200 rounded-2xl py-10 flex flex-col items-center justify-center gap-2 bg-white">
              <Package size={40} strokeWidth={1.2} className="text-gray-300" />
              <p className="text-sm font-semibold text-gray-500 mt-1">No imported products available</p>
              <p className="text-xs text-gray-400 font-normal">Import products from the catalog first</p>
            </div>
          </div>

          {/* Section 3: Order Notes */}
          <div>
            <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Order Notes</label>
            <textarea 
              rows={4}
              value={orderNotes}
              onChange={(e) => setOrderNotes(e.target.value)}
              placeholder="Add any special notes or instructions..."
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-gray-50 text-gray-700 resize-none placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-white border-t border-gray-100 px-6 py-4 grid grid-cols-2 gap-3">
          <button 
            onClick={onClose}
            className="border border-gray-200 rounded-xl py-3 text-sm font-bold text-gray-700 hover:bg-gray-50 transition-colors w-full"
          >
            Cancel
          </button>
          <button 
            className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-3 text-sm font-bold w-full transition-colors shadow-lg shadow-blue-100 flex items-center justify-center gap-2"
          >
            <Plus size={16} />
            Create Order
          </button>
        </div>

      </div>
    </>
  );
}
