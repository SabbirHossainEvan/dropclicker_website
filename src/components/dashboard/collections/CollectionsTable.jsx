'use client'
import CollectionStatsBadge from './CollectionStatsBadge';
import CollectionActionMenu from './CollectionActionMenu';

export default function CollectionsTable({ data }) {
  return (
    <div className="overflow-visible px-4 pb-10">
      {/* ── Desktop/Tablet Table (md+) ── */}
      <div className="hidden md:block">
        <table className="w-full text-left border-collapse min-w-[700px]">
          <thead>
            <tr className="bg-[#EBF5FF]">
              <th className="px-6 py-4 text-sm font-bold text-gray-900 first:rounded-l-xl">Customer</th>
              <th className="px-6 py-4 text-sm font-bold text-gray-900 text-center">Stats</th>
              <th className="px-6 py-4 text-sm font-bold text-gray-900 text-center">Type</th>
              <th className="px-6 py-4 text-sm font-bold text-gray-900 text-center">Total</th>
              <th className="px-6 py-4 text-sm font-bold text-gray-900 text-right pr-6 last:rounded-r-xl">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {data.map((row) => (
              <tr key={row.id} className="hover:bg-gray-50/20 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img src={row.avatar} alt="" className="w-10 h-10 rounded-full border border-gray-100 bg-gray-50 flex-shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-gray-900 leading-tight truncate">{row.name}</p>
                      <p className="text-xs font-medium text-gray-400 truncate">{row.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex justify-center"><CollectionStatsBadge status={row.status} /></div>
                </td>
                <td className="px-6 py-4 text-sm font-bold text-gray-600 text-center">{row.type}</td>
                <td className="px-6 py-4 text-sm font-bold text-gray-900 text-center">{row.total}</td>
                <td className="px-6 py-4 text-right pr-2"><CollectionActionMenu /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ── Mobile Card View (< md) ── */}
      <div className="md:hidden space-y-4">
        {data.map((row) => (
          <div key={row.id} className="bg-white rounded-2xl border border-gray-100 p-4 active:bg-gray-50 transition-colors relative">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3 min-w-0">
                <img src={row.avatar} alt="" className="w-10 h-10 rounded-full border border-gray-100 bg-gray-50 flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-sm font-bold text-gray-900 leading-tight truncate">{row.name}</p>
                  <p className="text-xs font-medium text-gray-400 truncate mt-0.5">{row.email}</p>
                </div>
              </div>
              <CollectionActionMenu />
            </div>

            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-gray-50">
              <div className="bg-gray-50/50 rounded-xl p-3">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Collection Status</p>
                <CollectionStatsBadge status={row.status} />
              </div>
              <div className="bg-gray-50/50 rounded-xl p-3">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Collection Type</p>
                <p className="text-sm font-bold text-gray-700">{row.type}</p>
              </div>
            </div>

            <div className="mt-3 bg-blue-50/30 rounded-xl p-3 flex items-center justify-between">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">Total Value</span>
              <span className="text-sm font-bold text-blue-600">{row.total}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}