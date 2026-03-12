

import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const LandingNavbar = () => {
  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl">
      <div className="bg-white/90 backdrop-blur-md border border-gray-100 shadow-sm rounded-full px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Link href="/">
            <Image
              src="/Dropclicker.png"
              alt="Dropclicker Logo"
              width={140}
              height={40}
              priority
              className="h-8 w-auto object-contain"
            />
          </Link>

        </div>

        {/* Links */}
        {/* <div className="hidden md:flex items-center gap-8">
          {['How it Works', 'Product', 'Pricing', 'Contact', 'Admin Dashboard', 'User Dashboard'].map((link) => (
            <a key={link} href="#" className="text-sm font-medium text-gray-500 hover:text-blue-600 transition-colors">
              {link}
            </a>
          ))}
        </div> */}
        <div className="hidden md:flex items-center gap-8">
          {[
            { name: "How it Works", href: "#how-it-works" },
            { name: "Product", href: "#product" },
            { name: "Pricing", href: "#pricing" },
            { name: "Contact", href: "#contact" },
            { name: "Admin Dashboard", href: "/dashboard" },
            { name: "User Dashboard", href: "/user" },
          ].map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-gray-500 hover:text-blue-600 transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="flex items-center gap-6">
          <Link href="/login" className="text-sm font-semibold text-blue-600 hover:text-blue-700">
            Log In
          </Link>
          <Link href="/signup" className="flex items-center justify-center bg-blue-600 text-white px-6 py-2.5 rounded-full text-sm font-semibold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all">
            Sign Up
          </button>
        </div>
      </div>
    </nav>
  );
};

export default LandingNavbar;