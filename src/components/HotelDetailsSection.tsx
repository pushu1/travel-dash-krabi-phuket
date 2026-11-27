'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Star, Coffee, CheckCircle2, Info } from 'lucide-react';
import { HOTELS } from '@/data/packageData';

export default function HotelDetailsSection() {
  return (
    <section id="hotels" className="py-20 sm:py-28 bg-[#041524] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#14B8A6]/15 border border-[#2DD4BF]/30 text-[#2DD4BF] text-xs font-bold uppercase tracking-wider mb-3">
            <span>HOTEL DETAILS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight font-serif mb-4 leading-tight">
            Comfortable Stays in{' '}
            <span className="gold-gradient-text">Both Destinations</span>
          </h2>
          <p className="text-sm sm:text-base text-[#FAF6EE]/80 leading-relaxed font-light">
            Enjoy 2 nights at Krabi Resort and 2 nights at Patong Bay Hill — handpicked 4-star stays with daily breakfast included.
          </p>
        </div>

        {/* 2 Hotel Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
          {HOTELS.map((hotel, index) => (
            <motion.div
              key={hotel.name}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.12 }}
              className="group rounded-3xl bg-[#061E31]/90 border border-white/10 hover:border-[#D4AF37]/45 transition-all duration-300 shadow-2xl overflow-hidden flex flex-col justify-between"
            >
              {/* Photo */}
              <div className="relative h-72 sm:h-80 w-full overflow-hidden">
                <div
                  className="w-full h-full bg-cover bg-center transition-transform duration-1000 ease-out group-hover:scale-105"
                  style={{ backgroundImage: `url('${hotel.image}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061E31] via-[#041524]/45 to-black/25" />

                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="px-3.5 py-1.5 rounded-full bg-[#020C14]/85 backdrop-blur-md text-[#2DD4BF] text-xs font-black border border-[#2DD4BF]/35">
                    {hotel.city}
                  </span>
                  <div className="px-3.5 py-1.5 rounded-full bg-[#D4AF37] text-[#041524] text-xs font-black flex items-center gap-1 shadow-md">
                    <Star className="w-3.5 h-3.5 fill-[#041524] text-[#041524]" />
                    <span>4-STAR HOTEL</span>
                  </div>
                </div>

                <div className="absolute bottom-4 left-6 right-6">
                  <span className="text-[11px] uppercase tracking-widest text-[#E8CC70] font-bold">
                    {hotel.stayDuration} • {hotel.city}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black text-white font-serif tracking-tight">
                    {hotel.name} — {hotel.city}
                  </h3>
                </div>
              </div>

              {/* Specs Body */}
              <div className="p-6 sm:p-8 space-y-5 flex-1 flex flex-col justify-between">
                <div className="grid grid-cols-2 gap-3 p-4 rounded-2xl bg-[#020C14]/80 border border-white/10 text-xs">
                  <div>
                    <span className="text-[#FAF6EE]/60 block text-[10px] uppercase font-bold">Category</span>
                    <span className="font-bold text-[#E8CC70] text-sm">{hotel.category}</span>
                  </div>
                  <div>
                    <span className="text-[#FAF6EE]/60 block text-[10px] uppercase font-bold">Duration</span>
                    <span className="font-bold text-white text-sm">{hotel.stayDuration}</span>
                  </div>
                  <div>
                    <span className="text-[#FAF6EE]/60 block text-[10px] uppercase font-bold">Room Type</span>
                    <span className="font-bold text-white text-sm">{hotel.roomType}</span>
                  </div>
                  <div>
                    <span className="text-[#FAF6EE]/60 block text-[10px] uppercase font-bold">Meals</span>
                    <span className="font-bold text-[#2DD4BF] text-sm">{hotel.mealPlan}</span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#FAF6EE]/80 leading-relaxed font-light">
                  {hotel.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {hotel.features.map((feat) => (
                    <span
                      key={feat}
                      className="text-[11px] px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-white flex items-center gap-1.5"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#2DD4BF]" />
                      {feat}
                    </span>
                  ))}
                </div>

                <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="flex items-center gap-1.5 text-white font-medium">
                    <Coffee className="w-4 h-4 text-[#D4AF37]" /> {hotel.mealPlan}
                  </span>
                  <span className="text-[#2DD4BF] font-semibold text-[11px]">{hotel.stayDates}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer Note from PDF */}
        <div className="mt-8 text-center">
          <p className="inline-flex items-center gap-2 text-xs text-[#FAF6EE]/70 italic bg-white/5 border border-white/10 px-4 py-2.5 rounded-xl">
            <Info className="w-4 h-4 text-[#D4AF37] shrink-0" />
            <span>Hotels and stay dates for other departures will be confirmed with your travel team.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
