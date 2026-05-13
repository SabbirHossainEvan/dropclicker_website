'use client';

import { useState } from 'react';
import { Check, Loader2, Mail, Phone } from 'lucide-react';

export default function ContactSection({ contactInfo, onSubmit }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Full name is required';
    if (!form.email.trim()) errs.email = 'Email address is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Please enter a valid email';
    if (!form.message.trim()) errs.message = 'Message cannot be empty';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setErrors({});
    setSubmitting(true);
    await onSubmit(form);
    setSubmitting(false);
    setSubmitted(true);
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 4000);
  };

  const inputClass = (field) =>
    `w-full rounded-[10px] border px-4 py-3 text-[13px] transition-all outline-none ${
      errors[field]
        ? 'border-red-300 bg-white focus:border-red-400'
        : 'border-[#e3ecf4] bg-[#f6fbff] focus:border-[#c7daf5]'
    }`;

  return (
    <div className="overflow-hidden rounded-[18px] border border-[#e6def7] bg-white shadow-[0_12px_30px_rgba(34,22,74,0.06)]">
      <div className="grid grid-cols-1 gap-0 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="p-6">
          <h2 className="text-[20px] font-semibold text-[#171923] sm:text-[34px]">Contact Us</h2>
          <p className="mt-2 max-w-[460px] text-[12px] leading-relaxed text-[#7b8795]">
            We&apos;ll show you self-help options first. Additional help is available if you need it, including live chat with our specialist.
          </p>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row">
            <div className="flex-1 rounded-[14px] border border-[#ece6f6] bg-white p-4 shadow-[0_6px_18px_rgba(37,27,74,0.04)]">
              <div className="mb-4 flex h-8 w-8 items-center justify-center rounded-[8px] bg-[#f1e9ff] text-[#9a73ff]">
                <Mail size={16} />
              </div>
              <p className="text-[13px] font-semibold text-[#20222a]">Our Email</p>
              <p className="mt-1 text-[11px] text-[#7b8795]">{contactInfo?.email}</p>
            </div>

            <div className="flex-1 rounded-[14px] border border-[#ece6f6] bg-white p-4 shadow-[0_6px_18px_rgba(37,27,74,0.04)]">
              <div className="mb-4 flex h-8 w-8 items-center justify-center rounded-[8px] bg-[#eaf2ff] text-[#5b95ff]">
                <Phone size={16} />
              </div>
              <p className="text-[13px] font-semibold text-[#20222a]">Phone</p>
              <p className="mt-1 text-[11px] text-[#7b8795]">{contactInfo?.phone}</p>
            </div>
          </div>
        </div>

        <div className="bg-[#f5fbff] p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-2 block text-[13px] font-medium text-[#31343d]">Full Name</label>
              <input
                type="text"
                placeholder="Full Name"
                className={inputClass('name')}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              {errors.name ? <p className="mt-1.5 text-[11px] text-red-500">{errors.name}</p> : null}
            </div>

            <div>
              <label className="mb-2 block text-[13px] font-medium text-[#31343d]">Email address</label>
              <input
                type="email"
                placeholder="Enter your email address"
                className={inputClass('email')}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              {errors.email ? <p className="mt-1.5 text-[11px] text-red-500">{errors.email}</p> : null}
            </div>

            <div>
              <label className="mb-2 block text-[13px] font-medium text-[#31343d]">About your inquiry</label>
              <textarea
                rows={4}
                placeholder="Enter your message"
                className={`${inputClass('message')} resize-none`}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
              {errors.message ? <p className="mt-1.5 text-[11px] text-red-500">{errors.message}</p> : null}
            </div>

            <button
              type="submit"
              disabled={submitting || submitted}
              className={`flex w-full items-center justify-center gap-2 rounded-[10px] py-3 text-[13px] font-medium transition-colors ${
                submitted
                  ? 'bg-green-500 text-white'
                  : 'bg-[#6f48c8] text-white hover:bg-[#613cb8]'
              }`}
            >
              {submitting ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Sending...
                </>
              ) : submitted ? (
                <>
                  <Check size={16} />
                  Message Sent!
                </>
              ) : (
                'Submit'
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
