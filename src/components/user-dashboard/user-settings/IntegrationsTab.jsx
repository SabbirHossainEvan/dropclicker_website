'use client';

import { ExternalLink, Loader2 } from 'lucide-react';

export default function IntegrationsTab({ integrations, onChange, onConnect, connecting }) {
  return (
    <div className="space-y-6">
      <div className="rounded-[16px] border border-[#ece6f6] bg-white shadow-[0_8px_22px_rgba(37,27,74,0.04)]">
        <div className="border-b border-[#efebf7] px-4 py-4 sm:px-5">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#f3fbe8] text-[#8ebc3c]">
              <svg width="18" height="22" viewBox="0 0 18 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15.56 4.24C15.52 3.95 15.27 3.79 15.06 3.77C14.86 3.75 10.9 3.69 10.9 3.69C10.9 3.69 7.59 0.48 7.27 0.16C6.94 -0.16 6.31 0.03 6.06 0.1C6.05 0.1 5.43 0.3 4.4 0.62C4.22 0.05 3.97 -0.65 3.61 -1.35C2.45 -3.56 0.75 -4.73 -1.29 -4.73H-1.3C-1.45 -4.73 -1.59 -4.72 -1.73 -4.69C-1.79 -4.76 -1.85 -4.84 -1.91 -4.91C-2.8 -5.86 -3.95 -6.32 -5.33 -6.28C-7.98 -6.2 -10.62 -4.28 -12.75 -0.87C-14.26 1.53 -15.4 4.54 -15.73 6.88C-18.77 7.82 -20.89 8.48 -20.94 8.5C-22.47 8.98 -22.52 9.03 -22.72 10.48C-22.87 11.58 -26.9 42.81 -26.9 42.81L6.95 48.67L21.63 45.02C21.63 45.02 15.6 4.53 15.56 4.24Z" fill="currentColor"/>
              </svg>
            </div>
            <div>
              <h3 className="text-[15px] font-semibold text-[#20222a]">Email Notifications</h3>
              <p className="mt-1 text-[12px] text-[#8c8794]">Choose what emails you receive</p>
            </div>
          </div>
        </div>

        <div className="p-4 sm:p-5">
          <div className="flex flex-col gap-4 rounded-[12px] border border-[#ece6f6] bg-white p-4 shadow-[0_6px_18px_rgba(37,27,74,0.04)] sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[22px] font-semibold text-[#20222a]">Don&apos;t have a store yet?</p>
              <p className="mt-1 text-[13px] text-[#6f7380]">Start your free trial Shopify today.</p>
            </div>
            <button className="flex w-full items-center justify-center gap-2 rounded-[10px] bg-[#6f48c8] px-5 py-3 text-[13px] font-medium text-white transition-colors hover:bg-[#613cb8] sm:w-auto">
              Create New Shopify Store
              <ExternalLink size={15} />
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[420px] rounded-[16px] border border-[#ece6f6] bg-white p-5 text-center shadow-[0_8px_22px_rgba(37,27,74,0.04)] sm:p-6">
        <div className="mb-5 flex justify-center text-[#8ebc3c]">
          <svg width="54" height="62" viewBox="0 0 54 62" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M46.72 11.94C46.67 11.63 46.4 11.45 46.17 11.43C45.94 11.41 41.61 11.34 41.61 11.34C41.61 11.34 37.98 7.82 37.62 7.46C37.26 7.1 36.56 7.21 36.28 7.29C36.28 7.29 35.6 7.5 34.45 7.86C34.25 7.24 33.97 6.47 33.58 5.69C32.31 3.28 30.46 2.01 28.22 2H28.21C28.05 2 27.89 2.02 27.74 2.04C27.67 1.96 27.6 1.89 27.53 1.81C26.56 0.76 25.3 0.25 23.8 0.29C20.9 0.37 18.03 2.47 15.68 6.2C14.02 8.83 12.76 12.13 12.4 14.69C9.08 15.72 6.76 16.44 6.71 16.46C5.04 16.98 4.99 17.03 4.77 18.63C4.61 19.84 0.2 54.09 0.2 54.09L37.25 60.49L53.36 56.49C53.36 56.49 46.77 12.25 46.72 11.94Z" fill="currentColor"/>
          </svg>
        </div>
        <h2 className="text-[18px] font-semibold text-[#20222a] sm:text-[20px]">Connect your Store</h2>
        <p className="mx-auto mt-2 max-w-[280px] text-[12px] leading-relaxed text-[#8c8794]">
          Enter your store URL to enable automatic product syncing and order fulfillment.
        </p>
        <div className="mt-5 text-left">
          <label className="mb-2 block text-[12px] font-medium text-[#393c45]">Store Domain</label>
          <input
            type="text"
            placeholder="mystore.myshopify.com"
            value={integrations.shopifyDomain || ''}
            onChange={(e) => onChange('shopifyDomain', e.target.value)}
            className="w-full rounded-[10px] border border-[#e7edf4] bg-white px-4 py-3 text-[13px] text-[#20222a] outline-none placeholder:text-[#a29daa] focus:border-[#c6b2f0]"
          />
        </div>
        <button
          onClick={onConnect}
          disabled={connecting}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-[10px] bg-[#6f48c8] py-3 text-[13px] font-medium text-white transition-colors hover:bg-[#613cb8] disabled:opacity-70"
        >
          {connecting ? <Loader2 size={16} className="animate-spin" /> : null}
          Connect Shopify
        </button>
      </div>
    </div>
  );
}
