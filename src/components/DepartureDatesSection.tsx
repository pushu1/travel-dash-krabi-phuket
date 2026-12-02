'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight, AlertCircle, Sparkles } from 'lucide-react';
import { DEPARTURE_DATES } from '@/data/packageData';

interface DepartureDatesSectionProps {
  selectedDate: string;
  onSelectDate: (date: string) => void;
  onHoldSeatsClick?: () => void;
}

export default function DepartureDatesSection({
  selectedDate,
  onSelectDate,
  onHoldSeatsClick,
}: DepartureDatesSectionProps) {
  const handleDateCardClick = (dateStr: string) => {
    onSelectDate(dateStr);
    const el = document.querySelector('#enquiry-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else if (onHoldSeatsClick) {
      onHoldSeatsClick();
    }
  };

  return (
    <section id="dates" className="py-20 sm:py-28 bg-[#041524] relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#E8CC70] text-xs font-bold uppercase tracking-wider mb-3">
            <span>DEPARTURE DATES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight font-serif mb-4 leading-tight">
            Choose Your Preferred{' '}
            <span className="gold-gradient-text">Thailand Departure</span>
          </h2>
          <p className="text-sm sm:text-base text-[#FAF6EE]/80 leading-relaxed font-light">
            Available departure dates for your 4 Nights / 5 Days Krabi &amp; Phuket escape:
          </p>
        </div>

        {/* 4 Departure Date Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {DEPARTURE_DATES.map((dep, index) => {
            const isSelected = selectedDate === dep.date;

            return (
              <motion.button
                key={dep.id}
                type="button"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                onClick={() => handleDateCardClick(dep.date)}
                className={`p-6 rounded-3xl border text-left transition-all duration-300 flex flex-col justify-between group ${
                  isSelected
                    ? 'bg-[#0A2B45] border-[#D4AF37] ring-2 ring-[#D4AF37]/40 shadow-2xl -translate-y-1'
                    : 'bg-[#061E31]/90 border-white/10 hover:border-[#2DD4BF]/50 hover:-translate-y-1 shadow-lg'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#E8CC70]">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <span
                      className={`text-[10px] font-black px-2.5 py-1 rounded-full ${
                        dep.peakSeason
                          ? 'bg-[#D4AF37]/20 text-[#E8CC70] border border-[#D4AF37]/35'
                          : 'bg-[#14B8A6]/20 text-[#2DD4BF] border border-[#2DD4BF]/35'
                      }`}
                    >
                      {dep.status}
                    </span>
                  </div>

                  <div className="text-[10px] uppercase font-bold text-[#FAF6EE]/60 tracking-wider">
                    Departure Date
                  </div>
                  <h3 className="text-2xl font-black text-white font-serif mt-1 group-hover:text-[#E8CC70] transition-colors">
                    {dep.date}
                  </h3>
                  <p className="text-xs text-[#FAF6EE]/70 mt-1 font-light">{dep.description}</p>
                </div>

                <div className="mt-6 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                  <span className="text-[11px] text-[#FAF6EE]/75">
                    Seat Hold: <strong className="text-[#E8CC70]">₹500</strong>
                  </span>
                  <span className="text-[#2DD4BF] font-bold group-hover:translate-x-1 transition-transform">
                    {isSelected ? 'Selected ✓' : 'Select Date →'}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Limited Seats Banner */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto rounded-3xl bg-gradient-to-r from-[#061E31] via-[#0A2B45] to-[#061E31] border border-[#D4AF37]/40 p-7 sm:p-9 text-center space-y-4 shadow-2xl"
        >
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-[#E8CC70]">
            <Sparkles className="w-4 h-4" />
            <span>Limited Seats Available</span>
          </div>

          <h4 className="text-2xl sm:text-3xl font-black text-white font-serif">
            Limited Seats Available — Hold Your Seats for Just ₹500!
          </h4>

          <div className="pt-1">
            <button
              type="button"
              onClick={
                onHoldSeatsClick ||
                (() => {
                  document.querySelector('#enquiry-form')?.scrollIntoView({ behavior: 'smooth' });
                })
              }
              className="gold-luxury-btn text-[#041524] font-black text-xs sm:text-sm px-8 py-4 rounded-xl inline-flex items-center gap-2 shadow-xl tracking-wider uppercase"
            >
              <span>BOOK YOUR THAILAND GETAWAY</span>
              <ArrowRight className="w-4 h-4 stroke-[3]" />
            </button>
          </div>

          <div className="pt-4 border-t border-white/10 flex items-center justify-center gap-2 text-xs text-[#FAF6EE]/70 italic">
            <AlertCircle className="w-4 h-4 text-[#D4AF37] shrink-0" />
            <span>
              Travel years, availability, final package price and booking conditions will be confirmed by the travel team.
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
