'use client';

import IOSToggle from './IOSToggle';

export default function ToggleRow({
  title,
  description,
  value,
  onChange,
  bgColor = 'bg-white',
  borderColor = 'border-[#ece6f6]',
}) {
  const customBorderClass = bgColor.includes('border-') ? '' : borderColor;

  return (
    <div className={`flex items-center justify-between gap-4 rounded-[10px] border px-4 py-3 ${bgColor} ${customBorderClass}`}>
      <div>
        <h4 className="text-[13px] font-medium text-[#20222a]">{title}</h4>
        <p className="mt-1 text-[11px] text-[#8c8794]">{description}</p>
      </div>
      <IOSToggle value={value} onChange={onChange} />
    </div>
  );
}
