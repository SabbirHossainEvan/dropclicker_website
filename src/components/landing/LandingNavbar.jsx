"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { name: "How it Works", href: "/how-it-works" },
  { name: "Product", href: "#product" },
  { name: "Resources", href: "#resources" },
  { name: "Pricing", href: "#pricing" },
];

export default function LandingNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-[1600px]">
        <div className="rounded-b-[20px] border border-[#e7ddcd] bg-[#f8f2e8]/96 px-6 py-3 shadow-[0_6px_22px_rgba(76,60,34,0.05)] backdrop-blur md:px-10">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex shrink-0 items-center">
              <Image
                src="/Dropclicker.png"
                alt="DropClicker Logo"
                width={196}
                height={44}
                priority
                className="h-[42px] w-auto object-contain"
              />
            </Link>

            <div className="hidden items-center gap-[52px] md:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-[14px] font-normal text-[#1f1d1a] transition-colors hover:text-[#6d49cb]"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            <div className="hidden items-center gap-5 md:flex">
              <Link
                href="/login"
                className="text-[14px] font-semibold text-[#6d49cb] transition-colors hover:text-[#5d39bc]"
              >
                Log In
              </Link>
              <Link
                href="/signup"
                className="rounded-[14px] bg-[#7550d8] px-7 py-3 text-[14px] font-semibold text-white shadow-[0_10px_20px_rgba(117,80,216,0.18)] transition-colors hover:bg-[#6844cb]"
              >
                Sign Up
              </Link>
            </div>

            <button
              type="button"
              onClick={() => setIsMenuOpen((open) => !open)}
              className="rounded-full p-2 text-[#2b2723] hover:bg-white/70 md:hidden"
              aria-label="Toggle navigation menu"
            >
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

          {isMenuOpen && (
            <div className="mt-4 rounded-[18px] border border-[#eadfce] bg-white/95 p-4 shadow-lg md:hidden">
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="rounded-xl px-4 py-3 text-sm text-[#1f1d1a] transition-colors hover:bg-[#f6efe3] hover:text-[#6d49cb]"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>

              <div className="mt-4 flex flex-col gap-3 border-t border-[#f0e7d7] pt-4">
                <Link
                  href="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="rounded-xl border border-[#eadfce] px-4 py-3 text-center text-sm font-semibold text-[#6d49cb]"
                >
                  Log In
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setIsMenuOpen(false)}
                  className="rounded-xl bg-[#7550d8] px-4 py-3 text-center text-sm font-semibold text-white"
                >
                  Sign Up
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
