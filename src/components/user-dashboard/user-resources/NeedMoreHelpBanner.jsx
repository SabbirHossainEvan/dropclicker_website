'use client';

import { Mail } from 'lucide-react';

export default function NeedMoreHelpBanner({ onContactClick }) {
  return (
    <div className="rounded-[18px] border border-[#d8e8f7] bg-[#eaf5ff] px-6 py-10 text-center shadow-[0_10px_24px_rgba(41,87,140,0.06)]">
      <h2 className="text-[24px] font-semibold text-[#171923] sm:text-[36px]">Need more help?</h2>
      <p className="mx-auto mt-3 max-w-[620px] text-[13px] leading-relaxed text-[#7b8795]">
        Our support team is available 24/7 to assist you with any questions or issues you might have.
      </p>
      <button
        onClick={onContactClick}
        className="mx-auto mt-6 flex items-center gap-2 rounded-[10px] bg-[#6f48c8] px-6 py-3 text-[13px] font-medium text-white transition-colors hover:bg-[#613cb8]"
      >
        <Mail size={16} />
        Contact Support
      </button>
    </div>
  );
}
