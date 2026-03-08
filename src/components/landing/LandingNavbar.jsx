'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, Menu, X } from 'lucide-react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

export default function LandingNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (path) => pathname === path;
  
  const activeUnderline = "absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 rounded-full";
  const hoverUnderline = "absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 rounded-full transition-all group-hover:w-full";

  const navLinks = [
    { name: 'How it Works', href: '#how-it-works' },
    { name: 'Product', href: '#product' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-6 lg:px-8">
        
        {/* LEFT: Logo + Name */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <Image 
            src="/logo.png" 
            alt="DropClicker" 
            width={40} 
            height={40} 
            className="object-contain group-hover:scale-105 transition-transform" 
            priority 
          />
          <span className="text-xl font-black italic bg-gradient-to-r from-blue-600 to-purple-500 bg-clip-text text-transparent select-none tracking-tight">
            DropClicker
          </span>
        </Link>

        {/* CENTER: Navigation Links */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              className={`relative py-2 text-sm font-bold group transition-colors ${
                isActive(link.href) ? 'text-blue-600' : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              {link.name}
              <div className={isActive(link.href) ? activeUnderline : hoverUnderline} />
            </Link>
          ))}
        </div>

        {/* RIGHT: Auth Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="/signin" className="text-sm font-bold text-blue-600 hover:text-blue-700 px-4 py-2 transition-colors">
            Log In
          </Link>
          <Link href="/signup" className="text-sm font-black bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl transition-all shadow-lg shadow-blue-100 active:scale-95">
            Sign Up
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden p-2 text-gray-600" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 p-6 space-y-4 animate-in slide-in-from-top-2">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.href} className="block text-base font-bold text-gray-700" onClick={() => setIsMenuOpen(false)}>
              {link.name}
            </Link>
          ))}
          <div className="pt-4 border-t border-gray-50 flex flex-col gap-3">
            <Link href="/signin" className="font-bold text-blue-600">Log In</Link>
            <Link href="/signup" className="bg-blue-600 text-white p-3 rounded-xl text-center font-bold">Sign Up</Link>
            <Link href="/dashboard" className="text-xs text-gray-400 mt-2">Dashboard (Dev)</Link>
          </div>
        </div>
      )}
    </nav>
  );
}