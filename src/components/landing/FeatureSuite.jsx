"use client";

import React from 'react';
import { RefreshCw, Truck, FileText, Bell } from 'lucide-react';

/**
 * FeatureSuite Component
 * A pixel-perfect reconstruction of the "Full Automation Suite" section.
 * Features a background grid, a vertical dashed connector line, and specific icon styling.
 */
export default function FeatureSuite() {
  const features = [
    {
      icon: RefreshCw,
      title: "Real-time Inventory Sync",
      description: "Suppliers update stock or prices anytime. Your store syncs automatically in real time."
    },
    {
      icon: Truck,
      title: "Next-Day UK Fulfillment",
      description: "Orders are instantly forwarded to suppliers. Fast dispatch with automatic tracking sync."
    },
    {
      icon: FileText,
      title: "Integrated VAT Invoicing",
      description: "Automatic VAT calculation on every order. Invoices ready for accounting and reports."
    },
    {
      icon: Bell,
      title: "Instant Stock Alerts",
      description: "Immediate alerts for low stock and restocks. Never miss a product update again."
    }
  ];

  return (
    <section className="relative w-full overflow-hidden bg-white py-20">
      
      {/* LAYER 0: BACKGROUND GRID — Standardized across sections */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div 
          className="grid w-full h-full" 
          style={{ 
            gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))',
            gridTemplateRows: 'repeat(auto-fill, minmax(110px, 1fr))' 
          }}
        >
          {[...Array(150)].map((_, i) => (
            <div key={i} className="border-r border-b border-gray-200 bg-transparent" />
          ))}
        </div>
      </div>

      {/* LAYER 1: CONTENT CONTENT */}
      <div className="relative z-10 w-full flex flex-col items-center">
        
        {/* SECTION HEADER */}
        <div className="text-center mb-14">
          <span className="inline-block border border-gray-300 rounded-full px-4 py-1 text-xs text-gray-500 mb-4 bg-white">
            Feature Suite
          </span>
          <h2 className="text-4xl font-bold text-gray-900 mb-3">
            The Full Automation Suite
          </h2>
          <p className="text-sm text-gray-500 max-w-sm mx-auto text-center">
            Scale your operations without increasing your workload.
          </p>
        </div>

        {/* FEATURES LIST CONTAINER */}
        <div className="max-w-2xl w-full mx-auto px-6 flex flex-col relative">
          
          {/* VERTICAL DASHED CONNECTOR LINE */}
          <div 
            className="absolute left-[34px] sm:left-[50px] top-6 bottom-6 w-[2px] border-l-2 border-dashed border-blue-200 z-0" 
            style={{ left: 'calc(1.5rem + 23px)' }} // Adjusted for container padding + icon center
          />

          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div key={idx} className="flex flex-row items-start gap-6 mb-10 relative last:mb-0">
                
                {/* ICON COLUMN */}
                <div className="flex flex-col items-center flex-shrink-0 relative z-10">
                  <div className="w-12 h-12 rounded-2xl border border-blue-100 bg-white shadow-sm flex items-center justify-center transition-transform hover:scale-105">
                    <Icon size={22} color="#3B82F6" strokeWidth={2.5} />
                  </div>
                </div>

                {/* TEXT COLUMN */}
                <div className="flex flex-col pt-1">
                  <h3 className="text-lg font-bold text-gray-900 mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed max-w-xs sm:max-w-md">
                    {feature.description}
                  </p>
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}