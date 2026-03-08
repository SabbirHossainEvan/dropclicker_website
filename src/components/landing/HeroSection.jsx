// 'use client';
// import Link from 'next/link';
// import { ArrowRight, Package } from 'lucide-react';
// import ScrollingCardColumn from './ScrollingCardColumn';

// const products = [
//   { id:1, name:'3 Seater Sofa with USB Ports & Cup Holders', category:'Furniture', price:'£99.00', profit:'£19.00', rating:4.4, reviews:'22k', image:'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop' },
//   { id:2, name:'Minimalist Oak Desk - 120cm', category:'Office', price:'£85.00', profit:'£18.00', rating:4.7, reviews:'1.2k', image:'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=400&h=300&fit=crop' },
//   { id:3, name:'Ergonomic Velvet Armchair', category:'Furniture', price:'£120.00', profit:'£22.00', rating:4.9, reviews:'5k', image:'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=300&fit=crop' },
//   { id:4, name:'Modern Ceramic Lamp - Matte Black', category:'Home', price:'£45.00', profit:'£12.00', rating:4.5, reviews:'900', image:'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=300&fit=crop' },
//   { id:5, name:'Designer Coffee Table', category:'Living', price:'£110.00', profit:'£25.00', rating:4.6, reviews:'12k', image:'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=400&h=300&fit=crop' },
//   { id:6, name:'Luxury Fabric Headboard', category:'Bedroom', price:'£199.00', profit:'£40.00', rating:4.8, reviews:'3k', image:'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop' },
// ];

// export default function HeroSection() {
//   return (
//     <section className="relative overflow-hidden bg-white" style={{ minHeight: 'calc(100vh - 72px)' }}>
//       {/* Background Gradients */}
//       <div className="absolute inset-0 bg-gradient-to-br from-white via-white to-orange-50/70 pointer-events-none" />
//       <div className="absolute -top-20 -right-20 w-[600px] h-[600px] bg-orange-100/40 rounded-full blur-3xl pointer-events-none" />
//       <div className="absolute top-1/2 left-[45%] -translate-y-1/2 w-[350px] h-[550px] bg-blue-50/40 rounded-[100px] rotate-12 blur-3xl pointer-events-none" />

//       <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-72px)] py-12">
        
//         {/* LEFT: Text Content */}
//         <div className="flex flex-col items-start max-w-xl">
//           <div className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-2 mb-8 shadow-sm">
//             <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
//               <Package size={12} strokeWidth={3} className="text-blue-600" />
//             </div>
//             <span className="text-xs font-black text-gray-700 tracking-tight">Exclusive UK Suppliers</span>
//           </div>

//           <h1 className="text-5xl xl:text-7xl font-black text-gray-900 leading-[1.05] mb-8 tracking-tighter">
//             Your All-in-One Tool <br />
//             for UK <span className="relative inline-block mt-2">
//               <span className="text-blue-600">Dropshipping</span>
//               <span className="absolute border-2 border-blue-400 border-dashed rounded-sm pointer-events-none" 
//                     style={{ inset: '-6px 0px -4px -2px' }} />
//               <div className="absolute -top-1.5 -left-1.5 w-2 h-2 bg-blue-400 rounded-full" />
//               <div className="absolute -bottom-1.5 -right-1.5 w-2 h-2 bg-blue-400 rounded-full" />
//             </span> <br />
//             Success
//           </h1>

//           <p className="text-lg text-gray-500 leading-relaxed mb-12 max-w-[480px] font-medium">
//             Save time and boost profits with DropClicker. Automate everything from finding high-margin UK products to fulfilling orders with 24–48 hour delivery.
//           </p>

//           <div className="flex flex-wrap items-center gap-5">
//             <Link href="/signup" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-black px-10 py-5 rounded-full text-base transition-all shadow-xl shadow-blue-100 hover:-translate-y-1 active:scale-95">
//               Join Us <ArrowRight size={20} strokeWidth={3} />
//             </Link>
//             <button className="inline-flex items-center bg-white border-2 border-gray-100 text-gray-800 font-bold px-10 py-5 rounded-full text-base hover:bg-gray-50 transition-all">
//               Meet the Team
//             </button>
//           </div>
//         </div>

//         {/* RIGHT: Animated Card Grid */}
//         <div className="hidden lg:grid grid-cols-3 gap-4 h-[650px] relative">
//           <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-orange-50/80 z-20 pointer-events-none h-full" />
          
//           {/* Column 1 - UP */}
//           <ScrollingCardColumn 
//             products={[products[0], products[3], products[5]]} 
//             direction="up" 
//             duration={25} 
//           />
//           {/* Column 2 - DOWN */}
//           <ScrollingCardColumn 
//             products={[products[1], products[4], products[2]]} 
//             direction="down" 
//             duration={30} 
//           />
//           {/* Column 3 - UP */}
//           <ScrollingCardColumn 
//             products={[products[5], products[0], products[4]]} 
//             direction="up" 
//             duration={22} 
//           />
//         </div>
//       </div>
//     </section>
//   );
// }

'use client';
import Link from 'next/link';
import { ArrowRight, Package } from 'lucide-react';
import ScrollingCardColumn from './ScrollingCardColumn';

const products = [
  { id: 1, name: '3 Seater Sofa with USB Ports & Cup Holders', category: 'Furniture', price: '£99.00', profit: '£19.00', rating: 4.4, reviews: '22k', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400' },
  { id: 2, name: 'Velvet Accent Armchair', category: 'Furniture', price: '£85.00', profit: '£15.00', rating: 4.8, reviews: '1.5k', image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400' },
  { id: 3, name: 'Minimalist Coffee Table', category: 'Furniture', price: '£45.00', profit: '£12.00', rating: 4.5, reviews: '800', image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=400' },
  { id: 4, name: 'Modern Oak Desk', category: 'Office', price: '£110.00', profit: '£22.00', rating: 4.7, reviews: '2k', image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=400' },
];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white min-h-[calc(100vh-72px)] flex items-center">
      {/* ── BACKGROUND LAYER ── */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Main background gradient: White to very soft orange */}
        <div className="absolute inset-0 bg-gradient-to-br from-white via-white to-[#fff8f1]" />
        
        {/* Large Decorative SVG Blob (Top Right) */}
        <svg className="absolute -top-20 -right-20 w-[700px] h-[700px] opacity-40 blur-3xl" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path fill="#FFD2A8" d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,79.6,-45.8C87.4,-32.5,90,-16.3,88.5,-0.9C87,14.6,81.4,29.2,72.4,41.4C63.4,53.6,51,63.5,37.5,70.1C24,76.7,9.3,80.1,-5.2,79.1C-19.7,78.1,-34,72.7,-46.8,64.4C-59.5,56.1,-70.6,44.9,-77.8,31.7C-84.9,18.5,-88,3.3,-85.4,-10.8C-82.7,-24.9,-74.3,-38,-63.3,-47.9C-52.2,-57.8,-38.4,-64.5,-25.1,-72.1C-11.8,-79.8,1.1,-88.4,14.6,-86.3C28.2,-84.2,30.6,-83.6,44.7,-76.4Z" transform="translate(100 100)" />
        </svg>

        {/* Rotated Rounded Rectangle (Center/Blue Accent) */}
        <div className="absolute top-1/2 left-[45%] -translate-y-1/2 w-[400px] h-[600px] bg-blue-50/50 rounded-[100px] rotate-[15deg] blur-2xl" />
        
        {/* Subtle Grainy Texture Overlay */}
        <div className="absolute inset-0 opacity-[0.03] mix-blend-multiply pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      </div>

      {/* ── CONTENT LAYER ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center w-full py-12">
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-2 mb-8 shadow-sm">
            <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center">
              <Package size={12} strokeWidth={3} className="text-blue-600" />
            </div>
            <span className="text-xs font-black text-gray-700 tracking-tight">Exclusive UK Suppliers</span>
          </div>

          <h1 className="text-5xl lg:text-7xl font-black text-gray-900 leading-[1.05] mb-8 tracking-tighter">
            Your All-in-One Tool <br />
            for UK <span className="relative inline-block">
              <span className="text-blue-600">Dropshipping</span>
              {/* The "Selection Box" dashed border */}
              <span className="absolute border-2 border-blue-400 border-dashed rounded-sm" style={{ inset: '-6px -2px -4px -4px' }} />
              {/* Corner handles */}
              <div className="absolute -top-1.5 -left-1.5 w-2.5 h-2.5 bg-blue-500 rounded-full border-2 border-white shadow-sm" />
              <div className="absolute -bottom-1.5 -right-1.5 w-2.5 h-2.5 bg-blue-500 rounded-full border-2 border-white shadow-sm" />
            </span> <br />
            Success
          </h1>

          <p className="text-lg text-gray-500 mb-12 max-w-[460px] font-medium leading-relaxed">
            Save time and boost profits with DropClicker. Automate everything from finding high-margin UK products to fulfilling orders with 24–48 hour delivery.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <Link href="/signup" className="bg-blue-600 hover:bg-blue-700 text-white font-black px-10 py-5 rounded-full flex items-center gap-2 shadow-2xl shadow-blue-200 transition-all hover:-translate-y-1 active:scale-95">
              Join Us <ArrowRight size={20} strokeWidth={3} />
            </Link>
            <button className="bg-white border-2 border-gray-100 text-gray-800 font-bold px-10 py-5 rounded-full hover:bg-gray-50 transition-colors">
              Meet the Team
            </button>
          </div>
        </div>

        {/* RIGHT SIDE: Product Columns with specific directions */}
        <div className="hidden lg:grid grid-cols-3 gap-4 h-[650px] relative">
          {/* Top and Bottom Fades to blend cards into background */}
          <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-white to-transparent z-20 pointer-events-none" />
          <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#fff8f1] via-[#fff8f1]/80 to-transparent z-20 pointer-events-none" />

          {/* Left Column - UP */}
          <ScrollingCardColumn products={[products[0], products[1], products[2], products[3]]} direction="up" duration={22} />
          
          {/* Middle Column - DOWN (Inverse direction) */}
          <ScrollingCardColumn products={[products[3], products[2], products[1], products[0]]} direction="down" duration={28} />
          
          {/* Right Column - UP */}
          <ScrollingCardColumn products={[products[1], products[3], products[0], products[2]]} direction="up" duration={19} />
        </div>
      </div>
    </section>
  );
}