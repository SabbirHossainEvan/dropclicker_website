// 'use client';
// import React, { useState } from 'react';
// import Link from 'next/link';
// import Image from 'next/image';
// import { Menu, X } from 'lucide-react';

// export default function LandingNavbar() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   const navLinks = [
//     { name: 'How it Works', href: '#how-it-works' },
//     { name: 'Product', href: '#product' },
//     { name: 'Pricing', href: '#pricing' },
//     { name: 'Contact', href: '#contact' },
//   ];

//   return (
//     <div className="w-full fixed top-0 left-0 right-0 z-50 pt-4 px-4">
//       <nav className="max-w-7xl mx-auto bg-white/90 backdrop-blur-md border border-gray-100 shadow-sm rounded-full px-6 py-3 flex items-center justify-between">

//         {/* LEFT: Logo + Name */}
//         <Link href="/" className="flex items-center gap-2">
//           <Image
//             src="/logo.png"
//             alt="DropClicker Logo"
//             width={32}
//             height={32}
//             className="object-contain"
//             priority
//           />
//           <span className="text-xl font-bold text-slate-800 tracking-tight">
//             DropClicker
//           </span>
//         </Link>

//         {/* CENTER: Navigation Links */}
//         <div className="hidden md:flex items-center gap-8">
//           {navLinks.map((link) => (
//             <Link
//               key={link.name}
//               href={link.href}
//               className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
//             >
//               {link.name}
//             </Link>
//           ))}
//         </div>

//         {/* RIGHT: Auth Buttons */}
//         <div className="hidden md:flex items-center gap-4">
//           <Link href="/signin" className="text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors px-3">
//             Log In
//           </Link>
//           <Link href="/signup" className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-6 py-2.5 text-sm font-semibold transition-colors shadow-md shadow-blue-200">
//             Sign Up
//           </Link>
//         </div>

//         {/* Mobile Toggle */}
//         <button className="md:hidden text-gray-600" onClick={() => setIsMenuOpen(!isMenuOpen)}>
//           {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
//         </button>
//       </nav>

//       {/* Mobile Menu */}
//       {isMenuOpen && (
//         <div className="absolute top-20 left-4 right-4 bg-white border border-gray-100 rounded-2xl p-6 md:hidden shadow-lg">
//           <div className="flex flex-col gap-4">
//             {navLinks.map((link) => (
//               <Link
//                 key={link.name}
//                 href={link.href}
//                 className="text-sm font-medium text-gray-700"
//                 onClick={() => setIsMenuOpen(false)}
//               >
//                 {link.name}
//               </Link>
//             ))}
//             <hr className="border-gray-100 my-2" />
//             <Link href="/signin" className="text-sm font-medium text-blue-600" onClick={() => setIsMenuOpen(false)}>
//               Log In
//             </Link>
//             <Link href="/signup" className="text-sm font-semibold bg-blue-600 text-white rounded-full px-5 py-2.5 text-center mt-2 shadow-md" onClick={() => setIsMenuOpen(false)}>
//               Sign Up
//             </Link>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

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
              alt="DropClicker Logo"
              width={140}
              height={40}
              priority
              className="h-8 w-auto object-contain cursor-pointer"
            />
          </Link>
        </div>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8">
          {['How it Works', 'Product', 'Pricing', 'Contact'].map((link) => (
            <a key={link} href="#" className="text-sm font-medium text-gray-500 hover:text-blue-600 transition-colors">
              {link}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="flex items-center gap-6">
          <Link href="/login" className="text-sm font-semibold text-blue-600 hover:text-blue-700">
            Log In
          </Link>
          <Link href="/signup" className="flex items-center justify-center bg-blue-600 text-white px-6 py-2.5 rounded-full text-sm font-semibold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all">
            Sign Up
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default LandingNavbar;