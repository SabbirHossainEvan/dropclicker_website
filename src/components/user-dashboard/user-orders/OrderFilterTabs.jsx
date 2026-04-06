import { Search } from 'lucide-react';

export default function OrderFilterTabs({ activeFilter, onFilter, searchQuery, onSearch }) {
  const tabs = ['All', 'In Stock', 'Low Stock', 'Out of Stock'];

  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 px-6 py-5">
      <div className="flex gap-1 bg-gray-100 rounded-xl p-1 overflow-x-auto scrollbar-hide">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => onFilter(tab)}
            className={`px-4 py-1.5 text-sm transition-all whitespace-nowrap ${activeFilter === tab
              ? 'bg-white  font-bold rounded-lg shadow-sm'
              : 'text-gray-500 font-bold hover:text-gray-700'
              }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="relative w-full md:w-auto">
        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search by Order# or Customer"
          className="bg-gray-50/50 border border-gray-100 rounded-xl pl-11 pr-4 py-2.5 text-sm w-full md:w-80 focus:outline-none focus:border-blue-400 focus:bg-white transition-all placeholder:text-gray-400 font-bold"
        />
      </div>
    </div>
  );
}