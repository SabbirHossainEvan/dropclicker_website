'use client';
import UserRoleBadge from './UserRoleBadge';
import UserPlanBadge from './UserPlanBadge';
import UserActionMenu from './UserActionMenu';

export default function UsersTable({ data }) {
  // TODO: replace data from usersData.js with paginated API response
  return (
    <div className="overflow-x-auto scrollbar-hide px-4 pb-12">
      <table className="w-full text-left border-collapse min-w-[900px]">
        <thead>
          <tr className="bg-[#EBF5FF]">
            <th className="px-6 py-4 text-sm font-bold text-gray-900 first:rounded-l-xl">User</th>
            <th className="px-6 py-4 text-sm font-bold text-gray-900 text-center">Role</th>
            <th className="px-6 py-4 text-sm font-bold text-gray-900 text-center">Plan</th>
            <th className="px-6 py-4 text-sm font-bold text-gray-900 text-center">Joined</th>
            <th className="px-6 py-4 text-sm font-bold text-gray-900 text-right pr-10 last:rounded-r-xl">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {data.map((user) => (
            <tr key={user.id} className="hover:bg-gray-50/50 transition-colors">
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <img src={user.avatar} alt="" className="w-10 h-10 rounded-full border border-gray-100" />
                  <div>
                    <p className="text-sm font-bold text-gray-900 leading-tight">{user.name}</p>
                    <p className="text-xs text-gray-500 font-medium">{user.email}</p>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4"><div className="flex justify-center items-center"><UserRoleBadge role={user.role} /></div></td>
              <td className="px-6 py-4 text-center"><div className="flex justify-center"><UserPlanBadge plan={user.plan} /></div></td>
              <td className="px-6 py-4 text-sm font-bold text-gray-700 text-center">{user.joined}</td>
              <td className="px-6 py-4 text-right pr-10 min-w-[120px]"><UserActionMenu /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}