'use client';
/* eslint-disable @next/next/no-img-element */

import { useState } from 'react';
import { X, CreditCard } from 'lucide-react';

function cleanCurrency(value) {
  return String(value || '').replace(/Â£/g, '£').replace(/â€¢/g, '•');
}

export default function CompletePaymentModal({ supplier, onClose, onSubmit }) {
  const [processing, setProcessing] = useState(false);

  const handlePay = async () => {
    setProcessing(true);
    await new Promise((r) => setTimeout(r, 1500));
    setProcessing(false);
    onSubmit();
  };

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center bg-black/35 p-4 backdrop-blur-sm">
      <div className="max-h-[92vh] w-full max-w-[820px] overflow-y-auto rounded-[12px] bg-white shadow-[0_30px_80px_rgba(15,23,42,0.22)]">
        <div className="flex items-center justify-between border-b border-[#d9dce5] px-5 py-5">
          <h2 className="text-[18px] font-medium text-[#171923]">Complete Payment</h2>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-[#4b4e59] transition-colors hover:bg-[#f4f2f8]"
          >
            <X size={20} />
          </button>
        </div>

        {!supplier ? (
          <div className="flex min-h-[320px] flex-col items-center justify-center gap-4 p-12 text-center">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#6f48c8] border-t-transparent" />
            <p className="text-sm font-medium text-[#20222a]">Loading payment details...</p>
          </div>
        ) : (
          <div className="px-5 py-4">
            <section>
              <h4 className="mb-4 text-[16px] font-semibold text-[#20222a]">Order Item</h4>
              <div className="space-y-3">
                {supplier.products.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center gap-4 rounded-[12px] bg-[#fafbff] px-4 py-3"
                  >
                    <img
                      src={p.image}
                      className="h-[46px] w-[46px] rounded-[6px] object-cover"
                      alt={p.name}
                    />
                    <div className="flex-1">
                      <h5 className="text-[14px] font-semibold text-[#20222a]">{p.name}</h5>
                      <p className="text-[12px] text-[#8f8a97]">Qty: {p.qty}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[14px] font-medium text-[#20222a]">
                        £{p.price.toFixed(2)}
                      </p>
                      <p className="text-[12px] text-[#c0bcc8]">
                        Your Profit: £{p.profit.toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-5 space-y-3 border-t border-[#aeb2bf] pt-4">
              <div className="flex justify-between text-[15px] text-[#20222a]">
                <span className="text-[#6f7380]">Subtotal</span>
                <span>{cleanCurrency(supplier.subtotal)}</span>
              </div>
              <div className="flex justify-between text-[15px] text-[#20222a]">
                <span className="text-[#6f7380]">Shipping</span>
                <span>{cleanCurrency(supplier.shipping)}</span>
              </div>
              <div className="flex justify-between border-t border-[#aeb2bf] pt-2.5 text-[16px] font-semibold text-[#20222a]">
                <span>Total</span>
                <span>{cleanCurrency(supplier.total)}</span>
              </div>
            </section>

            <section className="mt-5">
              <h4 className="mb-4 text-[16px] font-semibold text-[#20222a]">Card Details</h4>
              <div className="space-y-4">
                <div className="relative">
                  <CreditCard
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9f9aaa]"
                  />
                  <input
                    placeholder="Card number"
                    className="w-full rounded-[10px] border border-[#e4e0ea] bg-[#f8f7fc] py-3.5 pl-11 pr-4 text-[15px] text-[#20222a] outline-none placeholder:text-[#9f9aaa] focus:border-[#d8c8f7]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <input
                    placeholder="MM / YY"
                    className="rounded-[10px] border border-[#e4e0ea] bg-[#f8f7fc] px-4 py-3.5 text-[15px] text-[#20222a] outline-none placeholder:text-[#9f9aaa] focus:border-[#d8c8f7]"
                  />
                  <input
                    placeholder="CVC"
                    className="rounded-[10px] border border-[#e4e0ea] bg-[#f8f7fc] px-4 py-3.5 text-[15px] text-[#20222a] outline-none placeholder:text-[#9f9aaa] focus:border-[#d8c8f7]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <input
                    placeholder="Country"
                    className="rounded-[10px] border border-[#e4e0ea] bg-[#f8f7fc] px-4 py-3.5 text-[15px] text-[#20222a] outline-none placeholder:text-[#9f9aaa] focus:border-[#d8c8f7]"
                  />
                  <input
                    placeholder="Postcode"
                    className="rounded-[10px] border border-[#e4e0ea] bg-[#f8f7fc] px-4 py-3.5 text-[15px] text-[#20222a] outline-none placeholder:text-[#9f9aaa] focus:border-[#d8c8f7]"
                  />
                </div>
              </div>
            </section>

            <div className="mt-5 flex gap-3 pb-1">
              <button
                onClick={onClose}
                className="flex-1 rounded-[12px] border border-[#e2d8cc] bg-white py-3.5 text-[15px] font-semibold text-[#20222a] transition-colors hover:bg-[#faf8fd]"
              >
                Cancel
              </button>
              <button
                onClick={handlePay}
                disabled={processing}
                className="flex-1 rounded-[12px] bg-[#6f48c8] py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#613cb8] disabled:opacity-70"
              >
                {processing ? 'Processing...' : 'Pay £44'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
