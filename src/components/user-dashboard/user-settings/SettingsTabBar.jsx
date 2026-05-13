'use client';

export default function SettingsTabBar({ tabs, activeTab, onTabChange }) {
  return (
    <div className="inline-flex gap-1 rounded-[10px] bg-[#f4f3f8] p-1">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => onTabChange(tab)}
          className={`rounded-[8px] px-5 py-2 text-[12px] font-medium transition-all ${
            activeTab === tab
              ? 'bg-white text-[#20222a] shadow-[0_4px_12px_rgba(29,18,66,0.08)]'
              : 'text-[#7c7784] hover:text-[#20222a]'
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
