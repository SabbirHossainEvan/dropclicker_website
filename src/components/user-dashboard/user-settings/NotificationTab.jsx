'use client';

import ToggleRow from './ToggleRow';

export default function NotificationTab({ notifications, onChange }) {
  return (
    <div className="overflow-hidden rounded-[16px] border border-[#ece6f6] bg-white shadow-[0_8px_22px_rgba(37,27,74,0.04)]">
      <div className="border-b border-[#efebf7] px-4 py-4 sm:px-5">
        <h3 className="text-[15px] font-semibold text-[#20222a]">Email Notifications</h3>
        <p className="mt-1 text-[12px] text-[#8c8794]">Choose what emails you receive</p>
      </div>
      <div className="space-y-3 p-3 sm:p-4">
        <ToggleRow
          title="New Orders"
          description="Get notified when you receive new orders"
          value={notifications.newOrders}
          onChange={(v) => onChange('newOrders', v)}
        />
        <ToggleRow
          title="Import Updates"
          description="Updates on your product imports"
          value={notifications.importUpdates}
          onChange={(v) => onChange('importUpdates', v)}
        />
        <ToggleRow
          title="Sync Alerts"
          description="Supplier sync status updates"
          value={notifications.syncAlerts}
          onChange={(v) => onChange('syncAlerts', v)}
        />
        <ToggleRow
          title="Marketing"
          description="Product updates and promotions"
          value={notifications.marketing}
          onChange={(v) => onChange('marketing', v)}
        />
        <ToggleRow
          title="Sync Notifications"
          description="Get notified when syncs complete"
          value={notifications.syncNotifications}
          onChange={(v) => onChange('syncNotifications', v)}
        />
      </div>
    </div>
  );
}
