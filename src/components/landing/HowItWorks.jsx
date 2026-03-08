import React from 'react';
import { Zap, RefreshCw, Package, ShieldCheck } from 'lucide-react';

/**
 * HowItWorks Component
 * Pixel-perfect reconstruction of the DropClicker landing page.
 * Features a full-section background grid and a flush-right dashboard preview.
 */
export default function HowItWorks() {
  const features = [
    {
      icon: Zap,
      label: "One-click product imports",
      iconColor: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      icon: RefreshCw,
      label: "Real-time inventory sync",
      iconColor: "text-orange-500",
      bgColor: "bg-orange-50",
    },
    {
      icon: Package,
      label: "Automatic order fulfillment",
      iconColor: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      icon: ShieldCheck,
      label: "UK VAT compliance built-in",
      iconColor: "text-green-600",
      bgColor: "bg-green-50",
    },
  ];

  return (
    <section className="relative w-full overflow-hidden bg-white min-h-[600px] flex items-center">
      
      {/* BACKGROUND GRID LAYER */}
      {/* This creates the tile/graph paper pattern across the entire section */}
      <div className="absolute inset-0 z-0 pointer-events-none border-t border-l border-gray-200">
        <div 
          className="grid w-full h-full" 
          style={{ 
            gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
            gridTemplateRows: 'repeat(auto-fill, minmax(160px, 1fr))' 
          }}
        >
          {/* Generating a sufficient number of grid cells to cover standard screen heights */}
          {[...Array(40)].map((_, i) => (
            <div key={i} className="border-r border-b border-gray-100" />
          ))}
        </div>
      </div>

      {/* CONTENT LAYER */}
      <div className="relative z-10 w-full flex flex-col lg:flex-row items-stretch">
        
        {/* Left Column: Text Content */}
        <div className="flex-1 flex flex-col justify-center pl-8 pr-8 lg:pl-24 py-20 max-w-2xl">
          <div>
            <span className="inline-block border border-gray-300 rounded-full px-3 py-1 text-xs font-medium text-gray-600 mb-5 bg-white shadow-sm">
              How It Works
            </span>
            
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-4">
              Run your store on autopilot
            </h2>
            
            <p className="text-base text-gray-500 leading-relaxed mb-8 max-w-md">
              Connect your store, import products from verified UK suppliers, and let our system handle orders, tracking, and inventory automatically.
            </p>

            <div className="space-y-5">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${feature.bgColor} border border-white/50`}>
                    <feature.icon className={`w-5 h-5 ${feature.iconColor}`} strokeWidth={2.5} />
                  </div>
                  <span className="text-sm font-semibold text-gray-700">
                    {feature.label}
                  </span>
                </div>
              ))}
            </div>

            <button className="mt-8 inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-7 py-3.5 rounded-full transition-all shadow-lg shadow-blue-100 cursor-pointer">
              Join Us Free Trial <span className="ml-1">→</span>
            </button>
          </div>
        </div>

        {/* Right Column: Flush Dashboard Image */}
        <div className="flex-1 flex items-center justify-end pr-0 mr-0 self-stretch">
          <div className="relative h-full flex items-center justify-end w-full">
            {/* The image spans the height, rounded only on the left side, flush to the right edge */}
            <img 
              src="/dashboard-mockup.png" 
              alt="Dashboard preview" 
              className="h-[80%] lg:h-[90%] w-auto max-w-none object-cover object-left rounded-l-2xl shadow-[-20px_20px_50px_rgba(0,0,0,0.1)] border-y border-l border-gray-100"
            />
          </div>
        </div>

      </div>
    </section>
  );
}