'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, CheckCircle2, Phone, MessageCircle, ShieldCheck, Plane, Hotel } from 'lucide-react';
import HeroEnquiryForm from './HeroEnquiryForm';
import { PACKAGE_INFO, HERO_HIGHLIGHTS } from '@/data/packageData';

interface BookingSectionProps {
  selectedDate: string;
  onDateChange: (date: string) => void;
  selectedAddons: string[];
}

export default function BookingSection({
  selectedDate,
  onDateChange,
  selectedAddons,
}: BookingSectionProps) {
  return (
    <section
      id="book-now"
      className="py-20 sm:py-28 bg-gradient-to-b from-[#041524] via-[#061E31] to-[#041524] relative overflow-hidden"
    >
      {/* Ambient Tropical Glows */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-[#14B8A6]/12 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-[#D4AF37]/12 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/35 text-[#E8CC70] text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>RESERVE YOUR THAILAND GETAWAY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight font-serif mb-3 leading-tight">
            Ready to Plan Your{' '}
            <span className="gold-gradient-text">Krabi &amp; Phuket Trip?</span>
          </h2>
          <p className="text-sm sm:text-base text-[#FAF6EE]/80 font-light leading-relaxed">
            Share your preferred travel date and companion details below. Our Travel Dash team will confirm availability and guide you through the ₹500 seat-hold process on WhatsApp.
          </p>
        </div>

        {/* Two-Column Booking Grid: Package Summary + Existing Enquiry Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Package & Pricing Summary */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="p-6 sm:p-8 rounded-3xl bg-[#041524]/85 border border-[#14B8A6]/35 shadow-2xl space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
                <div>
                  <span className="text-[11px] uppercase tracking-widest text-[#2DD4BF] font-bold block">
                    COMPLETE 4N / 5D PACKAGE
                  </span>
                  <h3 className="text-2xl font-black text-white font-serif mt-0.5">
                    Krabi (2N) + Phuket (2N)
                  </h3>
                </div>
                <span className="px-3.5 py-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/35 text-[#E8CC70] text-xs font-extrabold">
                  Hold Seats for ₹500!
                </span>
              </div>

              {/* Price Summary */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-[#061E31] via-[#0A2B45] to-[#061E31] border border-[#D4AF37]/35 flex flex-wrap items-baseline justify-between gap-3">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#FAF6EE]/65 font-bold block">
                    Quoted Price
                  </span>
                  <span className="text-3xl sm:text-4xl font-black text-[#E8CC70] font-serif">
                    {PACKAGE_INFO.pricePerPersonFormatted}
                  </span>
                  <span className="text-xs sm:text-sm text-[#FAF6EE]/85 ml-1.5">/ Person</span>
                </div>
                <div className="text-left sm:text-right">
                  <div className="text-sm sm:text-base font-extrabold text-white">
                    {PACKAGE_INFO.totalPackagePriceFormatted} Total for 2 Travellers
                  </div>
                  <div className="text-[11px] text-[#FAF6EE]/65">
                    23–27 Dec 2026 quoted itinerary
                  </div>
                </div>
              </div>

              {/* Key Inclusions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {HERO_HIGHLIGHTS.map((item) => (
                  <div key={item} className="flex items-start gap-2 text-xs text-[#FAF6EE]/90">
                    <CheckCircle2 className="w-4 h-4 text-[#2DD4BF] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Quick Trust Strip */}
              <div className="grid grid-cols-3 gap-2.5 pt-2 border-t border-white/10 text-[11px] text-center">
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                  <Plane className="w-4 h-4 text-sky-300 mx-auto mb-1" />
                  <span className="font-semibold text-white block">Air India Non-Stop</span>
                </div>
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                  <Hotel className="w-4 h-4 text-[#E8CC70] mx-auto mb-1" />
                  <span className="font-semibold text-white block">4-Star Resorts</span>
                </div>
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                  <ShieldCheck className="w-4 h-4 text-[#2DD4BF] mx-auto mb-1" />
                  <span className="font-semibold text-white block">OnTrip Support</span>
                </div>
              </div>

              {/* Direct WhatsApp / Call Help */}
              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <a
                  href={PACKAGE_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 turquoise-luxury-btn text-white font-bold text-xs py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 uppercase tracking-wider"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>WHATSAPP US</span>
                </a>
                <a
                  href={PACKAGE_INFO.phoneCallUrl}
                  className="flex-1 py-3.5 px-4 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold text-xs border border-white/20 flex items-center justify-center gap-2 transition-all"
                >
                  <Phone className="w-4 h-4 text-[#D4AF37]" />
                  <span>{PACKAGE_INFO.contactPhone}</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Existing Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-6 w-full"
          >
            <HeroEnquiryForm
              selectedDate={selectedDate}
              onDateChange={onDateChange}
              selectedAddons={selectedAddons}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
