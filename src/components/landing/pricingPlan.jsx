'use client';

import React from 'react';
import { Check } from 'lucide-react';

const PricingPlan = () => {
    const plans = [
        {
            name: 'Starter',
            price: '28',
            oldPrice: '35',
            discount: '20% OFF',
            description: 'Best for growing businesses.',
            buttonText: 'Current Plan',
            buttonVariant: 'secondary',
            features: [
                '1,000 Products Imported',
                '500 Orders/month',
                '200 AI Credits/month',
                'Shopify Sync',
                'Email Support'
            ]
        },
        {
            name: 'Growth',
            price: '44',
            oldPrice: '55',
            discount: '20% OFF',
            highlighted: true,
            description: 'For scaling operations.',
            buttonText: 'Get Started',
            buttonVariant: 'primary',
            features: [
                '10,000 Products Imported',
                '2,500 Orders/month',
                '600 AI Credits/month',
                'Shopify Sync',
                'Priority Support'
            ]
        },
        {
            name: 'Pro',
            price: '88',
            oldPrice: '110',
            discount: '20% OFF',
            description: 'Best for enterprises.',
            buttonText: 'Get Started',
            buttonVariant: 'primary',
            features: [
                'Unlimited Products',
                '10,000 Orders/month',
                '2,000 AI Credits/month',
                'Shopify Sync',
                'Priority Support',
                'Dedicated Account Manager'
            ]
        }
    ];

    return (
        <section className="relative w-full bg-[#FAFBFF] py-20 lg:py-32 overflow-hidden" id="pricing">
            {/* Background Decor */}
            <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.03]"
                style={{ backgroundImage: `linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)`, backgroundSize: '110px 110px' }} />

            <div className="relative z-10 max-w-[1600px] mx-auto px-6">
                {/* Header */}
                <div className="text-center mb-16 lg:mb-24">
                    <h2 className="text-[32px] lg:text-[48px] font-[400] text-[#111827] leading-[1.1] mb-6 tracking-tight">
                        Discover the Perfect Plan to Scale Your Store
                    </h2>
                    <p className="text-[16px] lg:text-[18px] text-gray-500 font-medium max-w-[800px] mx-auto leading-relaxed opacity-80">
                        Choose the perfect plan to automate your growth. From first sale to full-scale, we have the tools to maximize your profit at every stage
                    </p>
                </div>

                {/* Plans Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end justify-center pt-12 max-w-[1140px] mx-auto">
                    {plans.map((plan, index) => (
                        <div
                            key={index}
                            className={`relative w-full flex flex-col ${plan.highlighted ? 'z-10' : 'z-0'}`}
                        >
                            <div
                                className={`relative flex flex-col rounded-[38px] p-[3px] transition-all duration-500 ${plan.highlighted
                                    ? 'bg-gradient-to-b from-[#00A3FF] via-[#32D74B] to-[#FFD600] shadow-[0_20px_50px_rgba(0,163,255,0.2)] scale-105'
                                    : 'bg-white border border-gray-200 shadow-sm'
                                    }`}
                            >
                                {/* 1. MOST POPULAR HEADER */}
                                {plan.highlighted && (
                                    <div className="bg-gradient-to-r from-[#00A3FF] to-[#1D4ED8] py-4 flex items-center justify-center rounded-t-[35px]">
                                        <span className="text-white text-base font-bold tracking-wide">Most Popular</span>
                                    </div>
                                )}

                                <div className={`bg-white p-8 lg:p-10 flex flex-col flex-grow ${plan.highlighted ? 'rounded-b-[35px]' : 'rounded-[35px]'}`}>
                                    {/* 2. TITLE & DISCOUNT ROW */}
                                    <div className="flex justify-between items-center mb-2">
                                        <h3 className="text-2xl font-black text-gray-900 tracking-tight">{plan.name}</h3>
                                        <div className="flex items-center gap-2">
                                            <span className="text-sm text-gray-400 font-medium line-through">£{plan.oldPrice}</span>
                                            <span className="bg-[#E0F9F1] text-[#10B981] text-[11px] font-bold px-3 py-1.5 rounded-full border border-[#10B981]/20">
                                                {plan.discount}
                                            </span>
                                        </div>
                                    </div>

                                    {/* 3. PRICE SECTION */}
                                    <div className="flex items-baseline mb-1">
                                        <span className="text-[52px] font-[900] text-gray-900 leading-none tracking-tighter">£{plan.price}</span>
                                        <span className="text-gray-400 text-lg font-semibold ml-1">/month</span>
                                    </div>

                                    <p className="text-[15px] text-gray-400 font-medium mb-8">
                                        {plan.description}
                                    </p>

                                    {/* 4. CALL TO ACTION BUTTON */}
                                    <button
                                        className={`w-full py-4.5 rounded-2xl text-[16px] font-bold transition-all mb-8 active:scale-[0.97] ${plan.buttonVariant === 'primary'
                                            ? 'bg-gradient-to-r from-[#2563EB] to-[#3B82F6] text-white shadow-[0_10px_25px_rgba(37,99,235,0.3)] hover:brightness-110'
                                            : 'bg-[#D1D5DB] text-[#6B7280] cursor-not-allowed'
                                            }`}
                                    >
                                        {plan.buttonText}
                                    </button>

                                    <div className="h-[1px] bg-gray-100 w-full mb-8" />

                                    {/* 5. FEATURES LIST */}
                                    <ul className="space-y-5">
                                        {plan.features.map((feature, fIndex) => (
                                            <li key={fIndex} className="flex items-start gap-4 text-left">
                                                <div className="flex-shrink-0 mt-0.5 w-6 h-6 rounded-full bg-[#EBF5FF] flex items-center justify-center">
                                                    <Check size={14} className="text-[#3B82F6]" strokeWidth={4} />
                                                </div>
                                                <span className="text-[#6B7280] text-[15px] font-medium leading-tight">
                                                    {feature}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PricingPlan;
