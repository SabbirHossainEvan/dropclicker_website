'use client';
/* eslint-disable @next/next/no-img-element */

import { useEffect, useMemo, useState } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { CreditCard, Mail, MapPin, MessageSquare, Phone, X } from 'lucide-react';
import { fetchOrders, fetchSupplierDetails } from '@/services/userOrdersService';
import CompletePaymentModal from '@/components/user-dashboard/user-orders/CompletePaymentModal';

function cleanCurrency(value) {
  return String(value || '').replace(/Â£/g, '£').replace(/â€¢/g, '•');
}

export default function OrderDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [order, setOrder] = useState(null);
  const [supplier, setSupplier] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState(() => searchParams.get('tab') || 'product');
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  useEffect(() => {
    let isMounted = true;

    Promise.all([fetchOrders(), fetchSupplierDetails(id)]).then(([orders, supplierDetails]) => {
      if (!isMounted) return;
      const foundOrder = orders.find((item) => item.id.replace('#', '') === String(id));
      setOrder(foundOrder || null);
      setSupplier(supplierDetails);
      setLoading(false);
    });

    return () => {
      isMounted = false;
    };
  }, [id]);

  const pageTitle = useMemo(() => order?.id || `#${id}`, [order, id]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#6f48c8] border-t-transparent" />
      </div>
    );
  }

  if (!supplier) {
    return (
      <div className="rounded-[22px] border border-[#ebe7f3] bg-white p-8 text-sm text-[#8f8a97]">
        Order details not found.
      </div>
    );
  }

  return (
    <>
      <div className="overflow-hidden rounded-[22px] border border-[#ebe7f3] bg-white shadow-[0_18px_44px_rgba(32,41,64,0.06)]">
        <div className="flex items-center justify-between border-b border-[#f0eef6] px-6 py-5">
          <div>
            <div className="text-[18px] font-semibold text-[#20222a]">Oder details</div>
          </div>
          <button
            onClick={() => router.push('/user/orders')}
            className="rounded-full p-2 text-[#7e7b87] transition-colors hover:bg-[#f4f2f8]"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-6 py-6">
          <div className="flex items-center gap-4">
            <div className={`${supplier.avatarColor} flex h-10 w-10 items-center justify-center rounded-full text-base font-bold text-white shadow-inner`}>
              {supplier.avatarInitial}
            </div>
            <div>
              <h3 className="text-[18px] font-semibold leading-tight text-[#20222a]">{supplier.name}</h3>
              <p className="text-[12px] font-medium text-[#8f8a97]">Order ID {supplier.orderId}</p>
            </div>
          </div>

          <div className="mt-5">
            <h4 className="mb-1 text-[13px] font-semibold text-[#20222a]">Note</h4>
            <p className="text-[12px] leading-relaxed text-[#8f8a97]">{supplier.note}</p>
          </div>

          <div className="mt-8 flex border-b border-[#f0eef6]">
            {['Overview', 'Product', 'Order Updates'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab.toLowerCase().replace(' ', ''))}
                className={`mr-8 border-b-2 pb-3 text-[13px] font-medium transition-all ${
                  activeTab === tab.toLowerCase().replace(' ', '')
                    ? 'border-[#4590ff] text-[#4590ff]'
                    : 'border-transparent text-[#8f8a97] hover:text-[#20222a]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="py-7">
            {activeTab === 'overview' ? (
              <div className="space-y-6">
                <section>
                  <h4 className="mb-4 text-[15px] font-semibold text-[#20222a]">Order Details</h4>
                  <div className="space-y-4">
                    {[
                      { label: 'Order Status', value: supplier.overview.orderStatus, color: 'text-[#4590ff]', dot: 'bg-[#4590ff]' },
                      { label: 'Payment Status', value: supplier.overview.paymentStatus, color: 'text-[#f2a33a]', dot: 'bg-[#f2a33a]' },
                      { label: 'Total', value: supplier.overview.total, color: 'text-[#20222a] font-semibold' },
                      { label: 'Your Profit', value: supplier.overview.profit, color: 'text-[#25a45a] font-semibold' },
                      { label: 'Tracking Information', value: supplier.overview.trackingCode, color: 'text-[#20222a] font-medium' },
                    ].map((row) => (
                      <div key={row.label} className="flex items-center justify-between text-[15px]">
                        <span className="font-medium text-[#8f8a97]">{row.label}</span>
                        <div className={`flex items-center gap-2 ${row.color}`}>
                          {row.dot ? <div className={`h-1.5 w-1.5 rounded-full ${row.dot}`} /> : null}
                          {cleanCurrency(row.value)}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <section>
                  <h4 className="mb-4 text-[15px] font-semibold text-[#20222a]">Select Supplier</h4>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-[#faf8fd] p-2 text-[#8f8a97]"><Mail size={16} /></div>
                      <div className="flex-1">
                        <p className="text-[11px] text-[#8f8a97]">Email Address</p>
                        <p className="text-[14px] font-medium text-[#4590ff]">{supplier.overview.supplier.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-[#faf8fd] p-2 text-[#8f8a97]"><Phone size={16} /></div>
                      <div className="flex-1">
                        <p className="text-[11px] text-[#8f8a97]">Phone Number</p>
                        <p className="text-[14px] font-medium text-[#8f8a97]">{supplier.overview.supplier.phone}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-[#faf8fd] p-2 text-[#8f8a97]"><MapPin size={16} /></div>
                      <div className="flex-1">
                        <p className="text-[11px] text-[#8f8a97]">Location</p>
                        <p className="text-[14px] font-medium text-[#20222a]">{cleanCurrency(supplier.overview.supplier.location)}</p>
                      </div>
                    </div>
                  </div>
                </section>
              </div>
            ) : null}

            {activeTab === 'product' ? (
              <div className="space-y-5">
                <h4 className="mb-3 text-[17px] font-semibold text-[#20222a]">Order Item</h4>
                {supplier.products.map((product) => (
                  <div key={product.id} className="flex items-center gap-4 rounded-[12px] bg-[#f8f9fc] px-3 py-3.5">
                    <img src={product.image} className="h-[48px] w-[48px] rounded-[6px] object-cover" alt={product.name} />
                    <div className="flex-1">
                      <h5 className="text-[15px] font-semibold tracking-[-0.01em] text-[#20222a]">{product.name}</h5>
                      <p className="text-[12px] text-[#8f8a97]">Qty: {product.qty}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[15px] font-medium text-[#20222a]">£{product.price.toFixed(2)}</p>
                      <p className="text-[12px] text-[#b3afbb]">Your Profit: £{product.profit.toFixed(2)}</p>
                    </div>
                  </div>
                ))}
                <div className="mt-5 space-y-3 border-t border-[#a5a8b2] pt-4">
                  <div className="flex justify-between text-[15px] text-[#20222a]"><span className="text-[#6f7380]">Subtotal</span><span className="text-[#20222a]">{cleanCurrency(supplier.subtotal)}</span></div>
                  <div className="flex justify-between text-[15px] text-[#20222a]"><span className="text-[#6f7380]">Shipping</span><span className="text-[#20222a]">{cleanCurrency(supplier.shipping)}</span></div>
                  <div className="flex justify-between border-t border-[#a5a8b2] pt-2.5 text-[16px] font-semibold text-[#20222a]"><span className="text-[#20222a]">Total</span><span className="text-[#20222a]">{cleanCurrency(supplier.total)}</span></div>
                  <div className="mt-4 flex items-center justify-between rounded-[8px] bg-[#e3f1e8] px-4 py-3">
                    <span className="text-[16px] font-semibold text-[#149647]">Your Profit</span>
                    <span className="text-[17px] font-semibold text-[#149647]">{cleanCurrency(supplier.yourProfit)}</span>
                  </div>
                </div>
              </div>
            ) : null}

            {activeTab === 'orderupdates' ? (
              <div className="space-y-3">
                {supplier.orderUpdates.map((update) => (
                  <div key={update.id} className="relative flex gap-4 rounded-xl border border-[#f0eef6] p-4 transition-colors hover:bg-[#fcfbfe]">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#fff5eb] text-[#f2a33a]">
                      <MessageSquare size={16} />
                    </div>
                    <div className="flex-1">
                      <h5 className="text-[14px] font-semibold text-[#20222a]">{update.title}</h5>
                      <p className="mb-1 text-[12px] leading-snug text-[#8f8a97]">{update.desc}</p>
                      <p className="text-[11px] text-[#8f8a97]">{cleanCurrency(update.time)}</p>
                    </div>
                    {update.unread ? <div className="absolute right-4 top-5 h-2 w-2 rounded-full bg-[#4590ff]" /> : null}
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        <div className="border-t border-[#f0eef6] p-6">
          <button
            onClick={() => setShowPaymentModal(true)}
            className="flex w-full items-center justify-center gap-2 rounded-[10px] bg-[#6f48c8] py-3.5 text-[15px] font-medium text-white transition-all hover:bg-[#613cb8] active:scale-[0.99]"
          >
            <CreditCard size={15} strokeWidth={2.2} /> Pay Order • {cleanCurrency(supplier.payOrderAmount)}
          </button>
        </div>
      </div>

      {showPaymentModal ? (
        <CompletePaymentModal
          supplier={supplier}
          onClose={() => setShowPaymentModal(false)}
          onSubmit={() => {
            setShowPaymentModal(false);
            router.push('/user/orders');
          }}
        />
      ) : null}
    </>
  );
}
