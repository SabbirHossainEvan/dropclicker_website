'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Twitter, Instagram, Linkedin, Youtube } from 'lucide-react';

const platformLinks = [
  { label: 'How it Works', href: '/how-it-works' },
  { label: 'Product', href: '#' },
  { label: 'Pricing', href: '#' },
  { label: 'Resources', href: '#' },
];

const legalLinks = [
  { label: 'Privacy Policy', href: '#' },
  { label: 'Terms of Service', href: '#' },
  { label: 'Help Center', href: '#' },
  { label: 'Contact', href: '#' },
];

const socialLinks = [
  { label: 'Twitter', href: '#', icon: Twitter },
  { label: 'Instagram', href: '#', icon: Instagram },
  { label: 'LinkedIn', href: '#', icon: Linkedin },
  { label: 'YouTube', href: '#', icon: Youtube },
];

function FooterColumn({ title, links }) {
  return (
    <div>
      <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-white">
        {title}
      </h3>
      <div className="mt-6 space-y-4">
        {links.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            className="block text-[15px] text-[#94a3b8] transition-colors duration-300 hover:text-white"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-[#081b33] text-white">
      <div className="mx-auto max-w-[1300px] px-6 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid gap-14 lg:grid-cols-[1.35fr_0.52fr_0.52fr] lg:gap-20">
          <div className="max-w-[330px]">
            <Link href="/" className="animate-fade-up inline-flex items-center">
              <Image
                src="/Dropclicker.png"
                alt="DropClicker"
                width={182}
                height={44}
                className="h-auto w-[182px] object-contain"
              />
            </Link>

            <p className="animate-fade-up animation-delay-150 mt-6 text-[16px] leading-[1.65] text-[#9da8b8]">
              The #1 UK-only dropshipping automation tool. Scale your ecommerce business
              with fast UK fulfillment.
            </p>

            <div className="mt-8 flex items-center gap-3">
              {socialLinks.map(({ label, href, icon: Icon }, index) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="animate-fade-up flex h-11 w-11 items-center justify-center rounded-[12px] bg-white/[0.06] text-white/90 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/[0.12] hover:text-white"
                  style={{ animationDelay: `${0.2 + index * 0.08}s` }}
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          <div className="animate-fade-up animation-delay-200">
            <FooterColumn title="Platform" links={platformLinks} />
          </div>

          <div className="animate-fade-up animation-delay-300">
            <FooterColumn title="Legal" links={legalLinks} />
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-5 text-center">
          <p className="text-[15px] text-white/88">{'\u00A9'} 2025 DropClicker. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
