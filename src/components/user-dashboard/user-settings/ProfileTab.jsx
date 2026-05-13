'use client';
/* eslint-disable @next/next/no-img-element */

import { useRef } from 'react';
import { Loader2, Save, UserCircle2 } from 'lucide-react';

export default function ProfileTab({
  profile,
  onChange,
  onAvatarChange,
  onAvatarDelete,
  onSave,
  saving,
}) {
  const fileInputRef = useRef(null);
  const fields = [
    { label: 'Full Name', key: 'fullName' },
    { label: 'Email', key: 'email' },
    { label: 'Company', key: 'company' },
    { label: 'Website', key: 'website' },
  ];

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      onAvatarChange?.(reader.result);
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  return (
    <div className="rounded-[16px] border border-[#ece6f6] bg-white shadow-[0_8px_22px_rgba(37,27,74,0.04)]">
      <div className="flex flex-col gap-4 border-b border-[#efebf7] px-4 py-4 sm:flex-row sm:items-start sm:justify-between sm:px-5">
        <div>
          <h3 className="text-[15px] font-semibold text-[#20222a]">Billing History</h3>
          <p className="mt-1 text-[12px] text-[#8c8794]">Your recent invoices and payments</p>
        </div>
        <button
          onClick={onSave}
          disabled={saving}
          className="flex w-full items-center justify-center gap-2 rounded-[10px] bg-[#2296f3] px-5 py-2.5 text-[12px] font-medium text-white transition-colors hover:bg-[#1187e8] disabled:opacity-70 sm:w-auto"
        >
          {saving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
          Save Changes
        </button>
      </div>

      <div className="px-4 py-5 sm:px-5">
        <div className="mb-6 flex items-center gap-3">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-[#1f2024] text-white">
            {profile.avatar ? (
              <img src={profile.avatar} alt="Profile avatar" className="h-full w-full object-cover" />
            ) : (
              <UserCircle2 size={26} />
            )}
          </div>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="rounded-[10px] border border-[#ddd7e8] bg-white px-4 py-2 text-[12px] font-medium text-[#20222a] hover:bg-[#faf8fd]"
          >
            Change Photo
          </button>
          <button
            type="button"
            onClick={onAvatarDelete}
            className="text-[12px] font-medium text-[#ff6d6d] hover:underline"
          >
            Delete
          </button>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-4 md:grid-cols-2">
          {fields.map((field) => (
            <div key={field.key}>
              <label className="mb-2 block text-[12px] font-medium text-[#393c45]">{field.label}</label>
              <input
                type="text"
                value={profile[field.key] || ''}
                onChange={(e) => onChange(field.key, e.target.value)}
                className="w-full rounded-[10px] border border-[#e7edf4] bg-white px-4 py-3 text-[13px] text-[#20222a] outline-none placeholder:text-[#a29daa] focus:border-[#c6b2f0]"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
