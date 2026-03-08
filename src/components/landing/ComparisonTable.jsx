"use client";

import React from 'react';
import { X, Check } from 'lucide-react';

/**
 * ComparisonTable Component
 * Reconstructs the "DropClicker vs Manual Work" section with pixel-perfect accuracy.
 * Features a background grid and a stylized 3-column comparison grid.
 */
export default function ComparisonTable() {
  const tableRows = [
    {
      feature: "Product Importing",
      manualText: "Hours of copy/paste",
      manualType: "negative",
      dropText: "1-click import",
      dropType: "positive"
    },
    {
      feature: "Order Fulfillment",
      manualText: "Manual supplier contact",
      manualType: "negative",
      dropText: "Fully automated",
      dropType: "positive"
    },
    {
      feature: "Inventory Management",
      manualText: "Spreadsheet tracking",
      manualType: "negative",
      dropText: "Real-time sync",
      dropType: "positive"
    },
    {
      feature: "Time Saved per Week",
      manualText: "—",
      manualType: "dash",
      dropText: "20+ hours",
      dropType: "highlight"
    }
  ];

  return (
    <section className="relative w-full overflow-hidden bg-white py-20">
      
      {/* LAYER 0: BACKGROUND GRID (Standardized) */}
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

      {/* LAYER 1: CONTENT */}
      <div className="relative z-10 w-full flex flex-col items-center px-8">
        
        {/* SECTION HEADER */}
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">DropClicker vs Manual Work</h2>
          <p className="text-sm text-gray-500">See why UK sellers are switching to automation.</p>
        </div>

        {/* TABLE WRAPPER */}
        <div className="max-w-3xl w-full mx-auto rounded-2xl overflow-hidden border border-gray-200 shadow-sm bg-white">
          
          {/* HEADER ROW */}
          <div className="grid grid-cols-3">
            <div className="bg-[#1F2937] text-white text-sm font-semibold px-6 py-4 flex items-center">
              Feature
            </div>
            <div className="bg-[#9CA3AF] text-white text-sm font-semibold px-6 py-4 text-center">
              Manual Way
            </div>
            <div className="bg-[#38BDF8] text-white text-sm font-semibold px-6 py-4 text-center">
              DropClicker
            </div>
          </div>

          {/* DATA ROWS */}
          {tableRows.map((row, idx) => (
            <div key={idx} className="grid grid-cols-3 border-t border-gray-100">
              
              {/* Feature Name */}
              <div className="px-6 py-4 text-sm text-gray-700 font-medium bg-white flex items-center">
                {row.feature}
              </div>

              {/* Manual Column */}
              <div className="px-6 py-4 text-sm text-center flex items-center justify-center bg-white">
                {row.manualType === 'negative' ? (
                  <span className="inline-flex items-center gap-1.5 text-red-400 font-medium">
                    <X size={14} strokeWidth={3} />
                    {row.manualText}
                  </span>
                ) : (
                  <span className="text-gray-400 text-base">{row.manualText}</span>
                )}
              </div>

              {/* DropClicker Column */}
              <div className="px-6 py-4 text-sm text-center flex items-center justify-center bg-white">
                {row.dropType === 'positive' && (
                  <span className="inline-flex items-center gap-1.5 text-green-500 font-medium">
                    <Check size={14} strokeWidth={3} />
                    {row.dropText}
                  </span>
                )}
                {row.dropType === 'highlight' && (
                  <span className="text-[#38BDF8] font-bold text-base">
                    {row.dropText}
                  </span>
                )}
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}