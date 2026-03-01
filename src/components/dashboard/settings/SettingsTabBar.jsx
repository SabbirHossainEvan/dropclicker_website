'use client'

export default function SettingsTabBar({ tabs, activeTab, onTabChange }) {
  return (
    <div className="flex gap-1 bg-gray-200/60 rounded-xl p-1 w-fit mb-8">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => onTabChange(tab)}
          className={`px-5 py-1.5 rounded-lg text-sm font-medium transition-all cursor-pointer ${
            activeTab === tab 
              ? 'bg-white text-gray-900 shadow-sm font-bold' 
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}