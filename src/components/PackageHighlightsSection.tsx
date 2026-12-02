'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  Plane,
  Hotel,
  Ship,
  Palmtree,
  Landmark,
  Car,
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { PACKAGE_HIGHLIGHTS } from '@/data/packageData';

interface PackageHighlightsSectionProps {
  onHoldSeatsClick?: () => void;
}

export default function PackageHighlightsSection({ onHoldSeatsClick }: PackageHighlightsSectionProps) {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Plane':
        return <Plane className="w-5 h-5 text-[#E8CC70]" />;
      case 'Hotel':
        return <Hotel className="w-5 h-5 text-[#2DD4BF]" />;
      case 'Ship':
        return <Ship className="w-5 h-5 text-sky-300" />;
      case 'Palmtree':
        return <Palmtree className="w-5 h-5 text-[#2DD4BF]" />;
      case 'Landmark':
        return <Landmark className="w-5 h-5 text-[#E8CC70]" />;
      case 'Car':
        return <Car className="w-5 h-5 text-emerald-300" />;
      default:
        return <Sparkles className="w-5 h-5 text-[#D4AF37]" />;
    }
  };

  return (
    <section id="highlights" className="py-20 sm:py-28 bg-[#041524] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#E8CC70] text-xs font-bold uppercase tracking-wider mb-3">
            <span>PACKAGE HIGHLIGHTS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight font-serif mb-4 leading-tight">
            Everything You Need for a{' '}
            <span className="gold-gradient-text">Thailand Getaway</span>
          </h2>
          <p className="text-sm sm:text-base text-[#FAF6EE]/80 leading-relaxed font-light">
            Direct Air India flights from Delhi, 4-star stays in Krabi &amp; Phuket, iconic island boat tours with lunch, and seamless transfers — all bundled together.
          </p>
        </div>

        {/* 6 Luxury Highlight Photography Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PACKAGE_HIGHLIGHTS.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className="group relative rounded-3xl overflow-hidden border border-white/10 hover:border-[#2DD4BF]/50 bg-[#061E31] shadow-2xl flex flex-col justify-between transition-all duration-300"
            >
              {/* Photo Header */}
              <div className="relative h-52 w-full overflow-hidden">
                <div
                  className="w-full h-full bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-110"
                  style={{ backgroundImage: `url('${item.image}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061E31] via-[#041524]/50 to-black/25" />

                <div className="absolute top-3.5 left-3.5">
                  <span className="px-3 py-1 rounded-full bg-[#041524]/90 backdrop-blur-md text-[#E8CC70] text-[10px] font-bold border border-[#D4AF37]/35 uppercase tracking-wider">
                    {item.tag}
                  </span>
                </div>

                <div className="absolute bottom-3 right-4 w-10 h-10 rounded-xl bg-[#041524]/90 backdrop-blur-md border border-white/15 flex items-center justify-center shadow-lg group-hover:border-[#2DD4BF]/60 transition-colors">
                  {getIcon(item.icon)}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#2DD4BF] font-bold block mb-1">
                    Highlight 0{index + 1}
                  </span>
                  <h3 className="text-xl font-bold text-white font-serif group-hover:text-[#E8CC70] transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#FAF6EE]/75 mt-2 leading-relaxed font-light">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px]">
                  <span className="flex items-center gap-1.5 text-[#2DD4BF] font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Included in Package
                  </span>
                  <span className="text-[10px] uppercase font-bold text-[#D4AF37]">
                    Travel Dash
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA Callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#061E31] via-[#0A2B45] to-[#061E31] border border-[#D4AF37]/35 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl"
        >
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-xl sm:text-2xl font-bold text-white font-serif">
              ₹1,01,000 Per Person • ₹2,02,000 for 2 Travellers
            </h4>
            <p className="text-xs sm:text-sm text-[#FAF6EE]/80">
              Reserve your spot today — <strong className="text-[#E8CC70]">Hold Your Seats for Just ₹500!</strong>
            </p>
          </div>
          <button
            type="button"
            onClick={
              onHoldSeatsClick ||
              (() => {
                document.querySelector('#enquiry-form')?.scrollIntoView({ behavior: 'smooth' });
              })
            }
            className="gold-luxury-btn text-[#041524] font-black text-xs sm:text-sm px-7 py-3.5 rounded-xl flex items-center gap-2 shrink-0 tracking-wider uppercase"
          >
            <span>SECURE YOUR SEATS NOW</span>
            <ArrowRight className="w-4 h-4 stroke-[3]" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
