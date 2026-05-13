'use client';
/* eslint-disable @next/next/no-img-element */

import { useState } from 'react';
import { X, Mail, Phone, MapPin, MessageSquare, CreditCard } from 'lucide-react';

export default function SupplierDetailsPanel({
  supplier,
  onClose,
  onPayOrder,
  loading,
  initialTab = 'overview',
}) {
  const [activeTab, setActiveTab] = useState(initialTab);

  if (loading || !supplier) {
    return (
      <div className="fixed right-0 top-0 z-[140] flex h-full w-full max-w-[700px] flex-col items-center justify-center border-l border-[#ebe7f3] bg-white p-10 shadow-2xl">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#6f48c8] border-t-transparent" />
        <p className="mt-4 text-sm font-semibold text-[#8e879f]">Loading order details...</p>
      </div>
    );
  }

  return (
    <div className="fixed right-0 top-0 z-[140] flex h-full w-full max-w-[700px] flex-col border-l border-[#ebe7f3] bg-white shadow-2xl">
      <div className="flex items-center justify-between border-b border-[#f0eef6] px-6 py-5">
        <h2 className="text-[15px] font-medium text-[#20222a]">Oder details</h2>
        <button onClick={onClose} className="rounded-full p-2 text-[#7e7b87] transition-colors hover:bg-[#f4f2f8]">
          <X size={20} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="flex items-center gap-4 px-6 py-6">
          <div className={`${supplier.avatarColor} flex h-10 w-10 items-center justify-center rounded-full text-base font-bold text-white shadow-inner`}>
            {supplier.avatarInitial}
          </div>
          <div>
            <h3 className="text-[15px] font-semibold leading-tight text-[#20222a]">{supplier.name}</h3>
            <p className="text-[10px] font-medium text-[#8f8a97]">Order ID {supplier.orderId}</p>
          </div>
        </div>

        <div className="mb-5 px-6">
          <h4 className="mb-1 text-[11px] font-semibold text-[#20222a]">Note</h4>
          <p className="text-[10px] leading-relaxed text-[#8f8a97]">{supplier.note}</p>
        </div>

        <div className="flex border-b border-[#f0eef6] px-6">
          {['Overview', 'Product', 'Order Updates'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab.toLowerCase().replace(' ', ''))}
              className={`mr-8 border-b-2 pb-3 text-[11px] font-medium transition-all ${
                activeTab === tab.toLowerCase().replace(' ', '')
                  ? 'border-[#4590ff] text-[#4590ff]'
                  : 'border-transparent text-[#8f8a97] hover:text-[#20222a]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="p-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <section>
                <h4 className="mb-4 text-[12px] font-semibold text-[#20222a]">Order Details</h4>
                <div className="space-y-4">
                  {[
                    { label: 'Order Status', value: supplier.overview.orderStatus, color: 'text-[#4590ff]', dot: 'bg-[#4590ff]' },
                    { label: 'Payment Status', value: supplier.overview.paymentStatus, color: 'text-[#f2a33a]', dot: 'bg-[#f2a33a]' },
                    { label: 'Total', value: supplier.overview.total, color: 'text-[#20222a] font-semibold' },
                    { label: 'Your Profit', value: supplier.overview.profit, color: 'text-[#25a45a] font-semibold' },
                    { label: 'Tracking Information', value: supplier.overview.trackingCode, color: 'text-[#20222a] font-medium' },
                  ].map((row, i) => (
                    <div key={i} className="flex items-center justify-between text-[13px]">
                      <span className="font-medium text-[#8f8a97]">{row.label}</span>
                      <div className={`flex items-center gap-2 ${row.color}`}>
                        {row.dot ? <div className={`h-1.5 w-1.5 rounded-full ${row.dot}`} /> : null}
                        {row.value}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h4 className="mb-4 text-[12px] font-semibold text-[#20222a]">Select Supplier</h4>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-[#faf8fd] p-2 text-[#8f8a97]"><Mail size={16} /></div>
                    <div className="flex-1">
                      <p className="text-[10px] text-[#8f8a97]">Email Address</p>
                      <p className="text-[12px] font-medium text-[#4590ff]">{supplier.overview.supplier.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-[#faf8fd] p-2 text-[#8f8a97]"><Phone size={16} /></div>
                    <div className="flex-1">
                      <p className="text-[10px] text-[#8f8a97]">Phone Number</p>
                      <p className="text-[12px] font-medium text-[#8f8a97]">{supplier.overview.supplier.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-[#faf8fd] p-2 text-[#8f8a97]"><MapPin size={16} /></div>
                    <div className="flex-1">
                      <p className="text-[10px] text-[#8f8a97]">Location</p>
                      <p className="text-[12px] font-medium text-[#20222a]">{supplier.overview.supplier.location}</p>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          )}

          {activeTab === 'product' && (
            <div className="space-y-4">
              <h4 className="mb-2 text-[12px] font-semibold text-[#20222a]">Order Item</h4>
              {supplier.products.map((p) => (
                <div key={p.id} className="flex items-center gap-3 border-b border-[#f0eef6] py-3">
                  <img src={p.image} className="h-12 w-12 rounded-lg border border-[#f0eef6] object-cover" alt={p.name} />
                  <div className="flex-1">
                    <h5 className="text-[11px] font-semibold text-[#20222a]">{p.name}</h5>
                    <p className="text-[10px] text-[#8f8a97]">Qty: {p.qty}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[12px] font-medium text-[#20222a]">£{p.price.toFixed(2)}</p>
                    <p className="text-[10px] text-[#8f8a97]">Your Profit: £{p.profit.toFixed(2)}</p>
                  </div>
                </div>
              ))}
              <div className="mt-5 space-y-2 border-t border-[#f0eef6] pt-4">
                <div className="flex justify-between text-[11px]"><span className="text-[#8f8a97]">Subtotal</span><span>{supplier.subtotal}</span></div>
                <div className="flex justify-between text-[11px]"><span className="text-[#8f8a97]">Shipping</span><span>{supplier.shipping}</span></div>
                <div className="flex justify-between border-t border-[#f0eef6] pt-2 text-[12px] font-medium"><span>Total</span><span>{supplier.total}</span></div>
                <div className="mt-3 flex items-center justify-between rounded-[6px] bg-[#e7f5ea] px-3 py-2">
                  <span className="text-[11px] font-semibold text-[#25a45a]">Your Profit</span>
                  <span className="text-[13px] font-semibold text-[#25a45a]">{supplier.yourProfit}</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'orderupdates' && (
            <div className="space-y-3">
              {supplier.orderUpdates.map((update) => (
                <div key={update.id} className="relative flex gap-4 rounded-xl border border-[#f0eef6] p-4 transition-colors hover:bg-[#fcfbfe]">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#fff5eb] text-[#f2a33a]">
                    <MessageSquare size={16} />
                  </div>
                  <div className="flex-1">
                    <h5 className="text-[12px] font-semibold text-[#20222a]">{update.title}</h5>
                    <p className="mb-1 text-[10px] leading-snug text-[#8f8a97]">{update.desc}</p>
                    <p className="text-[10px] text-[#8f8a97]">{update.time}</p>
                  </div>
                  {update.unread ? <div className="absolute right-4 top-5 h-2 w-2 rounded-full bg-[#4590ff]" /> : null}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-[#f0eef6] p-6">
        <button
          onClick={onPayOrder}
          className="flex w-full items-center justify-center gap-2 rounded-[6px] bg-[#6f48c8] py-3 text-[13px] font-medium text-white transition-all hover:bg-[#613cb8] active:scale-[0.99]"
        >
          <CreditCard size={15} strokeWidth={2.2} /> Pay Order • {supplier.payOrderAmount}
        </button>
      </div>
    </div>
  );
}
