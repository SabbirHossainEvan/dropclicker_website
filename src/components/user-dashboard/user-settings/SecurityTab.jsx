'use client';

import { Loader2, Save } from 'lucide-react';
import ToggleRow from './ToggleRow';

export default function SecurityTab({ security, onChange, onSave, saving }) {
  return (
    <div className="rounded-[16px] border border-[#ece6f6] bg-white shadow-[0_8px_22px_rgba(37,27,74,0.04)]">
      <div className="border-b border-[#efebf7] px-4 py-4 sm:px-5">
        <h3 className="text-[15px] font-semibold text-[#20222a]">Email Notifications</h3>
        <p className="mt-1 text-[12px] text-[#8c8794]">Choose what emails you receive</p>
      </div>
      <div className="space-y-3 p-3 sm:p-4">
        <ToggleRow
          title="New Orders"
          description="Get notified when you receive new orders"
          value={security.newOrdersAlert}
          onChange={(v) => onChange('newOrdersAlert', v)}
          bgColor="bg-[#ffeceb] border-[#ffbeb8]"
        />
      </div>
      <div className="flex justify-end px-4 pb-4">
        <button
          onClick={onSave}
          disabled={saving}
          className="flex items-center justify-center gap-2 rounded-[10px] bg-[#2296f3] px-5 py-2.5 text-[12px] font-medium text-white transition-colors hover:bg-[#1187e8] disabled:opacity-70"
        >
          {saving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
          Save Security Setting
        </button>
      </div>
    </div>
  );
}
