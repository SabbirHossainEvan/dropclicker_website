'use client';

import React from 'react';
import { Twitter, Instagram, Youtube, BarChart2 } from 'lucide-react';

/**
 * Footer Component
 * A deep navy footer with 4-column navigation and social connectivity.
 */
export default function Footer() {
  const navColumns = [
    {
      heading: "Platform",
      links: ["How it Works", "UK Products", "Pricing", "Integrations"]
    },
    {
      heading: "Resources",
      links: ["Help Center", "Blog", "Case Studies", "Contact"]
    },
    {
      heading: "Legal",
      links: ["Privacy Policy", "Terms of Service", "UK VAT Info", "Cookie Policy"]
    }
  ];

  const socialIcons = [
    { icon: <Twitter size={16} />, name: "Twitter" },
    { icon: <Instagram size={16} />, name: "Instagram" },
    { icon: <BarChart2 size={16} />, name: "LinkedIn" },
    { icon: <Youtube size={16} />, name: "Youtube" }
  ];

  return (
    <footer className="w-full flex flex-col" style={{ backgroundColor: '#0D1B2A' }}>
      
      {/* TOP SECTION: BRAND & NAVIGATION */}
      <div className="w-full max-w-7xl mx-auto px-8 py-16 grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
        
        {/* COL 1: BRANDING */}
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-blue-500 flex items-center justify-center shadow-lg shadow-blue-500/20">
              <div className="w-3 h-3 bg-white rounded-sm rotate-45" />
            </div>
            <span className="text-white font-bold text-xl tracking-tight">DropClicker</span>
          </div>
          
          <p className="text-sm text-gray-400 leading-relaxed max-w-[240px]">
            The #1 UK-only dropshipping automation tool. Scale your ecommerce business with fast UK fulfillment.
          </p>

          <div className="flex flex-row gap-3 mt-2">
            {socialIcons.map((social, idx) => (
              <button 
                key={idx}
                aria-label={social.name}
                className="w-9 h-9 rounded-xl border border-gray-700 flex items-center justify-center text-gray-400 hover:text-white hover:border-gray-500 hover:bg-gray-800/50 transition-all cursor-pointer group"
              >
                <span className="group-hover:scale-110 transition-transform">
                  {social.icon}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* COLUMNS 2, 3, 4: LINKS */}
        {navColumns.map((column, idx) => (
          <div key={idx}>
            <h4 className="text-white font-semibold text-sm mb-6 tracking-wide">
              {column.heading}
            </h4>
            <ul className="flex flex-col gap-4">
              {column.links.map((link, lIdx) => (
                <li key={lIdx}>
                  <a className="text-gray-400 text-sm hover:text-white transition-colors cursor-pointer inline-block">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

      </div>

      {/* DIVIDER */}
      <div className="w-full border-t border-gray-800" />

      {/* BOTTOM BAR */}
      <div className="w-full max-w-7xl mx-auto px-8 py-7 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-gray-500">
          © 2025 DropClicker. All rights reserved.
        </p>

        <div className="flex flex-row gap-8">
          {["Privacy", "Terms", "Cookies"].map((link) => (
            <a 
              key={link} 
              className="text-sm text-gray-500 hover:text-white transition-colors cursor-pointer"
            >
              {link}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}