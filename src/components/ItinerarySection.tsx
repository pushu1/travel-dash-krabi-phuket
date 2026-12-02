'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  ChevronDown,
  Sparkles,
  BedDouble,
  ArrowRight,
  Info,
  Calendar,
} from 'lucide-react';
import { ITINERARY_DAYS, PACKAGE_INFO } from '@/data/packageData';

interface ItinerarySectionProps {
  onHoldSeatsClick?: () => void;
}

export default function ItinerarySection({ onHoldSeatsClick }: ItinerarySectionProps) {
  const [activeDay, setActiveDay] = useState(1);
  const [expandedMobileDay, setExpandedMobileDay] = useState<number | null>(1);

  const toggleMobileDay = (day: number) => {
    setExpandedMobileDay(expandedMobileDay === day ? null : day);
  };

  const currentDayData = ITINERARY_DAYS.find((d) => d.day === activeDay) || ITINERARY_DAYS[0];

  return (
    <section
      id="itinerary"
      className="py-20 sm:py-28 bg-gradient-to-b from-[#041524] via-[#061E31] to-[#041524] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#E8CC70] text-xs font-bold uppercase tracking-wider mb-3">
            <Calendar className="w-3.5 h-3.5" />
            <span>DAY-BY-DAY ITINERARY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight font-serif mb-4 leading-tight">
            Your 5-Day Thailand <span className="gold-gradient-text">Travel Plan</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#FAF6EE]/75 italic leading-relaxed">
            The following itinerary is based on the quoted {PACKAGE_INFO.quotedDatesLabel} departure. The schedule may vary for other travel dates.
          </p>
        </div>

        {/* Desktop Interactive Timeline Rail */}
        <div className="hidden lg:block mb-10">
          <div className="relative">
            {/* Timeline connector line */}
            <div className="absolute top-1/2 left-10 right-10 h-[2px] bg-white/10 -translate-y-1/2 z-0" />
            <div className="grid grid-cols-5 gap-3 p-2.5 rounded-3xl bg-[#020C14]/85 border border-white/10 backdrop-blur-xl relative z-10">
              {ITINERARY_DAYS.map((d) => {
                const isActive = activeDay === d.day;
                return (
                  <button
                    key={d.day}
                    type="button"
                    onClick={() => setActiveDay(d.day)}
                    className={`p-4 rounded-2xl text-left transition-all duration-300 relative ${
                      isActive
                        ? 'bg-gradient-to-br from-[#E8CC70] via-[#D4AF37] to-[#B69121] text-[#041524] shadow-xl scale-[1.02]'
                        : 'hover:bg-white/5 text-[#FAF6EE]/80'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span
                        className={`text-[10px] font-black uppercase tracking-widest ${
                          isActive ? 'text-[#041524]' : 'text-[#2DD4BF]'
                        }`}
                      >
                        DAY 0{d.day}
                      </span>
                      {isActive && <span className="text-xs">✦</span>}
                    </div>
                    <h4
                      className={`text-sm font-bold font-serif line-clamp-1 ${
                        isActive ? 'text-[#041524]' : 'text-white'
                      }`}
                    >
                      {d.title}
                    </h4>
                    <p
                      className={`text-[11px] mt-0.5 line-clamp-1 ${
                        isActive ? 'text-[#041524]/80 font-semibold' : 'text-[#FAF6EE]/60'
                      }`}
                    >
                      {d.overnight}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Desktop Active Day Card */}
        <div className="hidden lg:block">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeDay}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35 }}
              className="rounded-3xl bg-gradient-to-br from-[#061E31] via-[#0A2B45] to-[#041524] border border-[#14B8A6]/35 p-8 lg:p-10 shadow-2xl overflow-hidden relative"
            >
              <div className="grid grid-cols-12 gap-8 items-center">
                {/* Left Details */}
                <div className="col-span-7 space-y-5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="px-4 py-1.5 rounded-full bg-[#D4AF37] text-[#041524] text-xs font-black tracking-wider uppercase">
                      DAY {currentDayData.day}
                    </span>
                    <span className="px-3.5 py-1.5 rounded-full bg-white/10 text-white text-xs font-semibold">
                      {currentDayData.badge}
                    </span>
                    <span className="px-3.5 py-1.5 rounded-full bg-[#14B8A6]/20 border border-[#2DD4BF]/40 text-[#2DD4BF] text-xs font-bold flex items-center gap-1.5">
                      <BedDouble className="w-3.5 h-3.5" /> {currentDayData.overnight}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-3xl font-black text-white font-serif tracking-tight">
                      {currentDayData.title}
                    </h3>
                    <p className="text-sm font-semibold text-[#E8CC70] mt-1 font-serif italic">
                      {currentDayData.subtitle}
                    </p>
                    <p className="text-xs sm:text-sm text-[#FAF6EE]/80 mt-2.5 leading-relaxed font-light">
                      {currentDayData.description}
                    </p>
                  </div>

                  {/* Activities */}
                  <div className="space-y-2 pt-1">
                    {currentDayData.activities.map((act, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-3 p-3 rounded-2xl bg-white/5 border border-white/5 text-xs sm:text-sm text-white hover:border-[#2DD4BF]/35 transition-colors"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#2DD4BF] shrink-0 mt-0.5" />
                        <span>{act}</span>
                      </div>
                    ))}
                  </div>

                  {currentDayData.note && (
                    <div className="p-3 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-xs text-[#E8CC70] flex items-center gap-2">
                      <Info className="w-4 h-4 shrink-0" />
                      <span className="italic">{currentDayData.note}</span>
                    </div>
                  )}

                  <div className="pt-3 flex items-center justify-between text-xs text-[#FAF6EE]/65 border-t border-white/10">
                    <span className="font-bold text-[#E8CC70]">
                      Stay / Route: {currentDayData.overnight}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveDay(activeDay < 5 ? activeDay + 1 : 1)}
                      className="text-xs text-white hover:text-[#2DD4BF] flex items-center gap-1.5 transition-colors font-bold"
                    >
                      <span>{activeDay < 5 ? `Next: Day ${activeDay + 1}` : 'Back to Day 1'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Right Photo */}
                <div className="col-span-5 relative h-[430px] rounded-3xl overflow-hidden border border-white/15 shadow-2xl">
                  <div
                    className="w-full h-full bg-cover bg-center transition-transform duration-700 hover:scale-105"
                    style={{ backgroundImage: `url('${currentDayData.image}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#020C14]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl bg-[#041524]/90 backdrop-blur-md border border-white/15 text-xs text-white">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#2DD4BF]">
                      Day 0{currentDayData.day} Highlight
                    </div>
                    <div className="font-serif font-bold text-sm text-white mt-0.5">
                      {currentDayData.title}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Mobile Vertical Accordion Timeline */}
        <div className="lg:hidden space-y-3.5">
          {ITINERARY_DAYS.map((d) => {
            const isExpanded = expandedMobileDay === d.day;

            return (
              <div
                key={d.day}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isExpanded
                    ? 'bg-[#061E31] border-[#D4AF37]/45 shadow-xl'
                    : 'bg-[#041524] border-white/10'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleMobileDay(d.day)}
                  className="w-full p-4 text-left flex items-center justify-between gap-3 focus:outline-none"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-9 h-9 rounded-xl bg-[#D4AF37] text-[#041524] text-xs font-black flex items-center justify-center shrink-0">
                      0{d.day}
                    </span>
                    <div className="min-w-0">
                      <h4 className="font-bold text-white text-sm font-serif truncate">{d.title}</h4>
                      <p className="text-[11px] text-[#2DD4BF] font-medium truncate">{d.subtitle}</p>
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-[#D4AF37] shrink-0 transition-transform ${
                      isExpanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isExpanded && (
                  <div className="px-4 pb-5 pt-2 space-y-3.5 border-t border-white/10">
                    <div className="relative h-44 rounded-xl overflow-hidden border border-white/10">
                      <div
                        className="w-full h-full bg-cover bg-center"
                        style={{ backgroundImage: `url('${d.image}')` }}
                      />
                    </div>

                    <div className="space-y-2">
                      {d.activities.map((act, i) => (
                        <div key={i} className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white/5 text-xs text-white">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#2DD4BF] shrink-0 mt-0.5" />
                          <span>{act}</span>
                        </div>
                      ))}
                    </div>

                    {d.note && (
                      <div className="p-2.5 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[11px] text-[#E8CC70] italic flex items-center gap-2">
                        <Info className="w-3.5 h-3.5 shrink-0" />
                        <span>{d.note}</span>
                      </div>
                    )}

                    <div className="p-2.5 rounded-xl bg-white/5 text-xs flex items-center justify-between text-[#FAF6EE]/80">
                      <span>Overnight:</span>
                      <strong className="text-[#E8CC70]">{d.overnight}</strong>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center space-y-2.5">
          <button
            type="button"
            onClick={
              onHoldSeatsClick ||
              (() => {
                document.querySelector('#enquiry-form')?.scrollIntoView({ behavior: 'smooth' });
              })
            }
            className="gold-luxury-btn text-[#041524] font-black text-xs sm:text-sm px-8 py-4 rounded-xl inline-flex items-center gap-2 tracking-wider uppercase shadow-xl"
          >
            <Sparkles className="w-4 h-4" />
            <span>PLAN MY THAILAND TRIP</span>
          </button>
          <p className="text-xs text-[#E8CC70] font-semibold">
            Hold Your Seats for Just ₹500! (Subject to availability &amp; confirmation by our travel team)
          </p>
        </div>
      </div>
    </section>
  );
}
