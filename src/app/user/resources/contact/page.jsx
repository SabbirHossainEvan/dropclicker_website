'use client';

import { useEffect, useState } from 'react';
import { fetchContactInfo, submitContactForm } from '@/services/userResourcesService';
import ContactSection from '@/components/user-dashboard/user-resources/ContactSection';

export default function ResourcesContactPage() {
  const [contactInfo, setContactInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const contact = await fetchContactInfo();
        setContactInfo(contact);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl pb-20">
      <ContactSection contactInfo={contactInfo} onSubmit={submitContactForm} />
    </div>
  );
}
