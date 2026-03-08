'use client';

import React, { useState, useEffect, useRef } from 'react';
import { ShoppingBag, User, PenLine, Package } from 'lucide-react';

/**
 * JourneyStickyScroll Component
 * A pinned scroll section where cards transition by sliding up as the user scrolls.
 * Total scroll depth: 400vh (100vh per transition segment).
 */
export default function JourneyStickyScroll() {
  const sectionRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const sectionTop = window.scrollY + rect.top;
      const scrolled = window.scrollY - sectionTop;
      const totalScrollable = section.offsetHeight - window.innerHeight;

      // Calculate progress from 0 to 1
      const progress = Math.max(0, Math.min(1, scrolled / totalScrollable));

      if (progress < 0.33) {
        setActiveStep(0);
      } else if (progress < 0.66) {
        setActiveStep(1);
      } else {
        setActiveStep(2);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const steps = [
    {
      id: 0,
      year: "2020",
      badge: "BEGINNING",
      title: "Connect Store",
      desc: "Link your Shopify store in seconds with our secure integration.",
      bgColor: "bg-white/80",
      borderColor: "border-blue-100",
      icon: null
    },
    {
      id: 1,
      year: "2020",
      badge: "PLUGIN",
      title: "Pick Products",
      desc: "Choose from thousands of UK-stocked products and import with one click.",
      bgColor: "bg-[#FDF2F8]/90",
      borderColor: "border-pink-100",
      icon: <Package size={14} className="text-pink-500" />,
      iconBg: "bg-pink-200"
    },
    {
      id: 2,
      year: "2021",
      badge: "PLUGIN",
      title: "Start Selling",
      desc: "Orders are fulfilled automatically. Focus on growing your brand.",
      bgColor: "bg-[#EFF6FF]/90",
      borderColor: "border-blue-100",
      icon: <ShoppingBag size={14} className="text-blue-500" />,
      iconBg: "bg-blue-200"
    }
  ];

  const getTransform = (idx) => {
    if (idx === activeStep) return 'translateY(0%)';
    if (idx < activeStep) return 'translateY(-110%)';
    return 'translateY(110%)';
  };

  return (
    <div ref={sectionRef} className="relative" style={{ height: '400vh' }}>
      <section 
        className="sticky top-0 h-screen w-full overflow-hidden flex items-center"
        style={{ background: 'linear-gradient(135deg, #F0F5FF 0%, #E8F0FE 60%, #C7DDF5 100%)' }}
      >
        <div className="max-w-6xl w-full mx-auto px-8 flex flex-row items-center gap-16">
          
          {/* LEFT COLUMN: STATIC CONTENT */}
          <div className="w-[380px] flex-shrink-0 flex flex-col">
            <div className="flex items-center gap-3 mb-6">
              <div className="inline-flex items-center gap-2 border border-gray-300 rounded-full px-3 py-1 bg-white text-xs text-gray-600 shadow-sm">
                <div className="w-4 h-4 rounded-full bg-blue-100 flex items-center justify-center">
                  <User size={10} className="text-blue-600" />
                </div>
                Journey
              </div>
              <PenLine 
                size={28} 
                className="text-blue-400 opacity-70 ml-2" 
                style={{ transform: 'rotate(-20deg)' }}
              />
            </div>

            <h2 className="text-5xl font-black text-gray-900 leading-[1.1] mb-5">
              Start Selling <br /> in 3 Easy Steps
            </h2>
            
            <p className="text-sm text-gray-400 leading-relaxed max-w-[300px]">
              Our mission is to create innovative and reliable WordPress solutions that help websites reach their full potential.
            </p>
          </div>

          {/* RIGHT COLUMN: TIMELINE & ANIMATED CARDS */}
          <div className="flex-1 flex flex-row items-center gap-10 h-[400px]">
            
            {/* PROGRESS LINE */}
            <div className="relative flex flex-col items-center flex-shrink-0 pt-8">
              <div className="absolute -top-4 z-20">
                <ShoppingBag size={32} className="text-orange-400 stroke-[1.5]" />
              </div>
              <div className="relative w-[2px] bg-blue-100 rounded-full" style={{ height: '300px' }}>
                <div 
                  className="absolute top-0 left-0 w-full bg-blue-400 rounded-full transition-all duration-700 ease-out"
                  style={{ height: `${activeStep === 0 ? 33 : activeStep === 1 ? 66 : 100}%` }}
                />
              </div>
            </div>

            {/* YEAR & CARD STACK */}
            <div className="flex flex-row items-start gap-6 w-full">
              <div className="text-sm font-medium text-gray-400 w-12 pt-1 text-right transition-opacity duration-300">
                {steps[activeStep].year}
              </div>

              <div className="flex flex-col gap-2 flex-1">
                <div className="relative overflow-hidden w-[340px] h-[220px]">
                  {steps.map((step, idx) => (
                    <div
                      key={step.id}
                      className={`absolute inset-0 p-6 rounded-3xl border shadow-sm backdrop-blur-sm flex flex-col ${step.bgColor} ${step.borderColor}`}
                      style={{
                        transform: getTransform(idx),
                        opacity: idx === activeStep ? 1 : 0,
                        transition: 'transform 0.65s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.4s ease',
                        zIndex: idx === activeStep ? 20 : 10
                      }}
                    >
                      <span className="inline-block text-[10px] font-bold px-3 py-1 rounded-full bg-blue-600 text-white mb-4 self-start tracking-wider">
                        {step.badge}
                      </span>

                      {step.icon && (
                        <div className={`w-8 h-8 rounded-full ${step.iconBg} flex items-center justify-center mb-3`}>
                          {step.icon}
                        </div>
                      )}

                      <h3 className="text-lg font-bold text-gray-900 mb-2">
                        {step.title}
                      </h3>
                      <p className="text-sm text-gray-500 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>
    </div>
  );
}