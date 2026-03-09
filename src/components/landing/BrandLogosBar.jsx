// import React from 'react';
// import { Asterisk, Component, Shield, Eye, Box, Cloud, Zap, Leaf } from 'lucide-react';

// const logos = [
//   { name: 'Snowflake', icon: <Asterisk size={18} strokeWidth={2.5} /> },
//   { name: 'hues', icon: <Component size={18} strokeWidth={3} /> },
//   { name: 'Cactus', icon: <Shield size={18} strokeWidth={2.5} /> },
//   { name: 'vision', icon: <Eye size={18} strokeWidth={2.5} /> },
//   { name: 'Greenish', icon: <Box size={18} strokeWidth={2.5} /> },
//   { name: 'Cloud', icon: <Cloud size={18} strokeWidth={2.5} fill="currentColor" /> },
//   { name: 'Proline', icon: <Zap size={18} strokeWidth={2.5} fill="currentColor" /> },
//   { name: 'Leaf', icon: <Leaf size={18} strokeWidth={2.5} fill="currentColor" /> },
// ];

// export default function BrandLogosBar() {
//   return (
//     <div className="w-full bg-white border-y border-gray-100 py-6 overflow-hidden relative">
//       {/* Left fade */}
//       <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
//       {/* Right fade */}
//       <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

//       {/* Marquee track */}
//       <div className="flex items-center w-max" style={{ animation: 'marquee 28s linear infinite' }}>
//         {/* Render logos twice for seamless loop */}
//         {[...logos, ...logos].map((logo, idx) => (
//           <div
//             key={idx}
//             className="flex items-center gap-2 text-[1rem] font-bold text-slate-600 opacity-70 grayscale hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer mx-10 whitespace-nowrap flex-shrink-0"
//           >
//             {logo.icon}
//             <span>{logo.name}</span>
//           </div>
//         ))}
//       </div>

//       <style>{`
//         @keyframes marquee {
//           0%   { transform: translateX(0); }
//           100% { transform: translateX(-50%); }
//         }
//         .marquee-track:hover {
//           animation-play-state: paused;
//         }
//       `}</style>
//     </div>
//   );
// }
import React from 'react';
import { Asterisk, Component, Shield, Eye, Box, Cloud, Zap, Leaf } from 'lucide-react';

const brands = [
  { name: 'Snowflake', icon: Asterisk },
  { name: 'hues', icon: Component },
  { name: 'Cactus', icon: Shield },
  { name: 'vision', icon: Eye },
  { name: 'Greenish', icon: Box },
  { name: 'Cloud', icon: Cloud },
  { name: 'Proline', icon: Zap },
  { name: 'Leafe', icon: Leaf },
];

const BrandLogosBar = () => {
  return (
    <div className="relative border-y border-gray-100 py-8 overflow-hidden bg-transparent">
      {/* Edge Fades */}
      <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-white to-transparent z-10" />
      <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-white to-transparent z-10" />
      
      <div className="flex animate-marquee whitespace-nowrap">
        {[...brands, ...brands].map((brand, i) => (
          <div key={i} className="flex items-center gap-2 mx-12 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all cursor-default">
            <brand.icon className="w-6 h-6 text-slate-900" />
            <span className="text-xl font-bold text-slate-700 tracking-tight lowercase">
              {brand.name}
            </span>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 28s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default BrandLogosBar;