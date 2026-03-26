'use client';

import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';

const FAQ_DATA = {
    left: [
        { id: 'l1', q: "What is DropClicker?", a: "DropClicker is an all-in-one automation ecosystem specifically designed for UK-based dropshippers. We connect you with local suppliers to ensure 24-48 hour shipping speeds." },
        { id: 'l2', q: "Does DropClicker automate orders for me?", a: "Yes! Once a customer places an order on your store, our system automatically fulfills it with the UK supplier, handles the payment, and syncs the tracking number back to your customer." },
        { id: 'l3', q: "Does DropClicker come with a trial?", a: "We offer a 7-day full-access trial so you can explore our supplier network and test our automation tools before committing to a plan." },
        { id: 'l4', q: "Does DropClicker monitor price and stock for me?", a: "Absolutely. We monitor supplier stock levels and price changes every 15 minutes. If a supplier goes out of stock, we instantly unpublish the item from your store to protect your metrics." },
        { id: 'l5', q: "How much do I pay after a trial?", a: "Our professional plans start at £29/month, which includes unlimited automated orders and access to our premium verified UK supplier database." },
        { id: 'l6', q: "Can DropClicker help me with tracking?", a: "Yes, we provide real-time tracking updates. As soon as the UK carrier scans the package, the tracking ID is uploaded to your store and emailed to your customer automatically." },
    ],
    right: [
        { id: 'r1', q: "Can I cancel anytime?", a: "There are no long-term contracts. You can downgrade or cancel your subscription directly from your dashboard at any time with one click." },
        { id: 'r2', q: "Can I manage more than one dropship store?", a: "Yes, our Scale Plan allows you to connect up to 5 different Shopify or WooCommerce stores and manage them all from a single DropClicker dashboard." },
        { id: 'r3', q: "How does finding products work on DropClicker?", a: "Our 'Product Finder' tool lets you filter by category, margin, and shipping speed. You can add winning products to your store with a single click." },
        { id: 'r4', q: "Can I use DropClicker as a beginner?", a: "Definitely! We built this platform with simplicity in mind. Most of our successful users started with zero experience. <br/><br/>We provide a comprehensive 'Dropshipping Academy' and step-by-step onboarding to get your first sale within days. <br/><br/>If you ever get stuck, you can <a href='#' class='text-[#F59E0B] underline font-medium hover:text-[#D97706]'>contact our mentor team</a> for a free store review." },
        { id: 'r5', q: "Do you offer a full-scale order management service?", a: "Yes, for high-volume sellers, we offer a Managed Service where our team handles supplier disputes, returns, and custom packaging on your behalf." },
        { id: 'r6', q: "Is DropClicker chat support 24/7?", a: "Our UK-based support team is available via live chat 24/7 to assist with technical issues, supplier queries, or general dropshipping advice." },
    ]
};

export default function FAQ() {
    // Set 'r4' as open by default as requested
    const [openId, setOpenId] = useState('r4');

    const toggleFaq = (id) => {
        setOpenId(openId === id ? null : id);
    };

    const FaqCard = ({ item }) => {
        const isOpen = openId === item.id;

        return (
            <div
                className={`bg-white rounded-[12px] border border-slate-100 shadow-sm transition-all duration-200 overflow-hidden
          ${!isOpen ? 'hover:bg-[#F8FFFE]' : ''}`}
            >
                <button
                    onClick={() => toggleFaq(item.id)}
                    className="w-full flex items-center justify-between px-7 py-5 text-left focus:outline-none"
                >
                    <span className="text-[#0F172A] font-semibold text-[16px] pr-4">
                        {item.q}
                    </span>
                    <ChevronRight
                        size={20}
                        className={`text-[#F59E0B] transition-transform duration-300 flex-shrink-0 
              ${isOpen ? 'rotate-90' : 'rotate-0'}`}
                    />
                </button>

                <div className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                    <div className="overflow-hidden">
                        <div
                            className="px-7 pb-6 text-[#64748B] text-[14.5px] leading-[1.7]"
                            dangerouslySetInnerHTML={{ __html: item.a }}
                        />
                    </div>
                </div>
            </div>
        );
    };

    return (
        <section className="w-full py-24 bg-[#EEF6F5] font-sans">
            <div className="max-w-6xl mx-auto px-6">

                {/* HEADER */}
                <div className="text-center mb-16">
                    <h2 className="text-[48px] font-[800] text-[#0F172A] leading-tight">
                        Frequently asked questions
                    </h2>
                </div>

                {/* FAQ GRID */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3 items-start">

                    {/* LEFT COLUMN */}
                    <div className="flex flex-col gap-3">
                        {FAQ_DATA.left.map((item) => (
                            <FaqCard key={item.id} item={item} />
                        ))}
                    </div>

                    {/* RIGHT COLUMN */}
                    <div className="flex flex-col gap-3">
                        {FAQ_DATA.right.map((item) => (
                            <FaqCard key={item.id} item={item} />
                        ))}
                    </div>

                </div>

            </div>
        </section>
    );
}