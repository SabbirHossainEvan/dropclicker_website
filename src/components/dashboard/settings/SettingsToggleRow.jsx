'use client'
import IOSToggle from './IOSToggle';

export default function SettingsToggleRow({ title, description, value, onChange, bgColor = 'bg-white' }) {
  return (
    <div className={`flex items-center justify-between px-4 py-4 rounded-xl border border-transparent transition-all ${bgColor}`}>
      <div>
        <p className="text-sm font-bold text-gray-900">{title}</p>
        <p className="text-sm text-gray-500">{description}</p>
      </div>
      <IOSToggle value={value} onChange={onChange} />
    </div>
  );
}