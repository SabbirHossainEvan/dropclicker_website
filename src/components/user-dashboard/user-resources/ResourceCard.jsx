'use client';

import * as Icons from 'lucide-react';

export default function ResourceCard({ resource }) {
  const IconComponent = Icons[resource.typeIcon] || Icons.BookOpen;

  return (
    <button className="group rounded-[16px] border border-[#ece6f6] bg-white p-4 text-left shadow-[0_8px_22px_rgba(37,27,74,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_rgba(37,27,74,0.08)]">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-[8px] bg-[#edf4ff] text-[#53a0ff]">
            <IconComponent size={16} />
          </div>
          <span className="text-[12px] font-medium text-[#7f7a88]">{resource.type}</span>
        </div>
        <Icons.ExternalLink size={15} className="text-[#d1ccda] transition-colors group-hover:text-[#7f7a88]" />
      </div>

      <h3 className="text-[16px] font-semibold leading-tight text-[#20222a]">{resource.title}</h3>
      <p className="mt-3 text-[12px] leading-relaxed text-[#8c8794]">{resource.description}</p>
    </button>
  );
}
