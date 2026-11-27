'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Waves, Palmtree, Check, Sparkles, MapPin } from 'lucide-react';
import { DESTINATIONS } from '@/data/packageData';

export default function DestinationsSection() {
  const [activeTab, setActiveTab] = useState<'all' | 'krabi' | 'phuket'>('all');

  return (
    <section
      id="destinations"
      className="py-20 sm:py-28 bg-gradient-to-b from-[#041524] via-[#020C14] to-[#041524] relative overflow-hidden"
    >
      {/* Decorative Ocean & Turquoise Glows */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-[#0EA5A4]/12 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#14B8A6]/15 border border-[#2DD4BF]/30 text-[#2DD4BF] text-xs font-bold uppercase tracking-wider mb-3">
            <span>DESTINATIONS — KRABI &amp; PHUKET</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight font-serif mb-4 leading-tight">
            Discover Two Beautiful{' '}
            <span className="gold-gradient-text">Sides of Thailand</span>
          </h2>
          <p className="text-sm sm:text-base text-[#FAF6EE]/80 font-light leading-relaxed">
            Begin amidst Krabi&apos;s dramatic limestone karsts and emerald bays, then continue to Phuket for world-famous island hopping, heritage architecture, and vibrant evenings.
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex flex-wrap justify-center gap-1 p-1.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl">
            <button
              type="button"
              onClick={() => setActiveTab('all')}
              className={`px-4 sm:px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all duration-300 ${
                activeTab === 'all'
                  ? 'bg-[#D4AF37] text-[#041524] shadow-lg font-black'
                  : 'text-[#FAF6EE]/75 hover:text-white'
              }`}
            >
              Both Destinations
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('krabi')}
              className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all duration-300 ${
                activeTab === 'krabi'
                  ? 'bg-[#14B8A6] text-[#041524] shadow-lg font-black'
                  : 'text-[#FAF6EE]/75 hover:text-white'
              }`}
            >
              <Palmtree className="w-4 h-4" />
              <span>Krabi (2 Nights)</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('phuket')}
              className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all duration-300 ${
                activeTab === 'phuket'
                  ? 'bg-[#14B8A6] text-[#041524] shadow-lg font-black'
                  : 'text-[#FAF6EE]/75 hover:text-white'
              }`}
            >
              <Waves className="w-4 h-4" />
              <span>Phuket (2 Nights)</span>
            </button>
          </div>
        </div>

        {/* Destination Cards Grid */}
        <div className={`grid grid-cols-1 ${activeTab === 'all' ? 'lg:grid-cols-2' : 'max-w-4xl mx-auto'} gap-8 lg:gap-10 items-stretch`}>
          <AnimatePresence mode="popLayout">
            {DESTINATIONS.filter((d) => activeTab === 'all' || d.id === activeTab).map((dest) => (
              <motion.div
                key={dest.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45 }}
                className="group relative rounded-3xl overflow-hidden border border-[#14B8A6]/30 bg-[#061E31]/90 shadow-[0_24px_60px_rgba(0,0,0,0.75)] flex flex-col justify-between"
              >
                {/* Hero Destination Banner */}
                <div className="relative h-72 sm:h-80 w-full overflow-hidden">
                  <div
                    className="w-full h-full bg-cover bg-center transition-transform duration-1000 ease-out group-hover:scale-105"
                    style={{ backgroundImage: `url('${dest.heroImage}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#061E31] via-[#041524]/45 to-black/30" />

                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="px-3.5 py-1.5 rounded-full bg-[#020C14]/85 backdrop-blur-md text-[#E8CC70] text-xs font-black border border-[#D4AF37]/35 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                      {dest.city} — {dest.stayNights}
                    </span>
                    <span className="px-3.5 py-1.5 rounded-full bg-[#0EA5A4]/85 backdrop-blur-md text-white text-xs font-bold border border-[#2DD4BF]/40">
                      4-Star Resort Stay
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-6 right-6">
                    <span className="text-[11px] uppercase tracking-[0.22em] text-[#2DD4BF] font-extrabold block mb-1">
                      {dest.tagline}
                    </span>
                    <h3 className="text-3xl sm:text-4xl font-black text-white font-serif tracking-tight">
                      {dest.city} — {dest.stayNights}
                    </h3>
                  </div>
                </div>

                {/* Scenic Mini Photo Grid */}
                <div className="px-6 pt-5 grid grid-cols-3 gap-2.5">
                  {dest.galleryImages.map((img) => (
                    <div
                      key={img.label}
                      className="relative h-24 sm:h-28 rounded-2xl overflow-hidden border border-white/10 group/img"
                    >
                      <div
                        className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover/img:scale-110"
                        style={{ backgroundImage: `url('${img.src}')` }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#020C14]/90 via-transparent to-transparent" />
                      <span className="absolute bottom-1.5 left-2 right-2 text-[10px] font-bold text-white leading-tight truncate">
                        {img.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Destination Details Body */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-5">
                  <p className="text-sm text-[#FAF6EE]/85 leading-relaxed font-light">
                    {dest.description}
                  </p>

                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E8CC70]">
                      <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                      <span>What Awaits You in {dest.city}:</span>
                    </div>
                    <div className="grid grid-cols-1 gap-2">
                      {dest.highlights.map((h) => (
                        <div
                          key={h}
                          className="flex items-start gap-2.5 p-3 rounded-2xl bg-white/5 border border-white/5 text-xs sm:text-sm text-white hover:border-[#2DD4BF]/35 transition-colors"
                        >
                          <Check className="w-4 h-4 text-[#2DD4BF] shrink-0 mt-0.5" />
                          <span className="font-normal">{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Hotel Footer */}
                  <div className="p-4 rounded-2xl bg-[#020C14]/80 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                    <div>
                      <span className="text-[#FAF6EE]/60 block text-[10px] uppercase font-bold">
                        Confirmed 4-Star Stay
                      </span>
                      <span className="font-bold text-white text-sm">{dest.hotelName}</span>
                      <span className="block text-[11px] text-[#2DD4BF]">{dest.roomType}</span>
                    </div>
                    <span className="text-[#E8CC70] font-bold text-xs sm:text-right shrink-0">
                      {dest.stayDates}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
