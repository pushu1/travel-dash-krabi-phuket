'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  ChevronDown,
  Plane,
  Hotel,
  MapPin,
  Calendar,
  CheckCircle2,
  Waves,
} from 'lucide-react';
import HeroEnquiryForm from './HeroEnquiryForm';
import { PACKAGE_INFO, HERO_HIGHLIGHTS } from '@/data/packageData';

interface HeroSectionProps {
  onHoldSeatsClick: () => void;
  selectedDate: string;
  onDateChange: (date: string) => void;
  selectedAddons: string[];
}

export default function HeroSection({
  onHoldSeatsClick,
  selectedDate,
  onDateChange,
  selectedAddons,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);

  const scrollToHighlights = () => {
    const el = document.querySelector('#highlights');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 sm:pt-28 sm:pb-24 overflow-hidden"
    >
      {/* Parallax Tropical Krabi Limestone Cliffs & Long-tail Boats Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          style={{ y: bgY, backgroundImage: `url('/images/hero-krabi-railay.jpg')` }}
          className="w-full h-[115%] -top-[5%] relative bg-cover bg-center bg-no-repeat scale-105"
        />
        {/* Layered Ocean Blue + Andaman Turquoise + Tropical Emerald Gradients */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#020C14]/95 via-[#041524]/82 to-[#041524]/65" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#041524] via-transparent to-[#020C14]/80" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_35%,rgba(20,184,166,0.20),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_75%,rgba(212,175,55,0.14),transparent_55%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Hero Copy, Package Highlights & Pricing */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-5"
          >
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#14B8A6]/15 border border-[#2DD4BF]/35 text-[#2DD4BF] text-[11px] sm:text-xs font-bold tracking-wider uppercase backdrop-blur-md">
              <Waves className="w-3.5 h-3.5 text-[#2DD4BF] shrink-0" />
              <span>{PACKAGE_INFO.eyebrow}</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-black text-white tracking-tight leading-[1.12] font-serif">
              Two Travellers. Two Beautiful Destinations.{' '}
              <span className="gold-gradient-text">One Unforgettable Thailand Trip!</span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg font-medium text-[#FAF6EE] font-serif italic tracking-wide">
              {PACKAGE_INFO.heroSubtitle}
            </p>

            {/* Supporting Narrative */}
            <p className="text-xs sm:text-sm text-[#FAF6EE]/80 leading-relaxed max-w-2xl">
              {PACKAGE_INFO.heroDescription}
            </p>

            {/* Quick Key Spec Chips */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
              <div className="p-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span className="text-xs font-bold text-white">4 Nights / 5 Days</span>
              </div>
              <div className="p-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#2DD4BF] shrink-0" />
                <span className="text-xs font-bold text-white">2N Krabi + 2N Phuket</span>
              </div>
              <div className="p-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex items-center gap-2">
                <Plane className="w-4 h-4 text-sky-300 shrink-0" />
                <span className="text-xs font-bold text-white">Non-Stop Air India</span>
              </div>
              <div className="p-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex items-center gap-2">
                <Hotel className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span className="text-xs font-bold text-white">4-Star Hotels</span>
              </div>
            </div>

            {/* Hero Bullet Highlights from PDF */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 pt-1">
              {HERO_HIGHLIGHTS.map((item) => (
                <div key={item} className="flex items-center gap-2 text-xs text-[#FAF6EE]/90">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#2DD4BF] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Package Price Card */}
            <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-[#061E31]/92 via-[#0A2B45]/92 to-[#061E31]/92 border border-[#D4AF37]/40 backdrop-blur-xl shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10">
                <span className="text-[11px] uppercase tracking-widest text-[#FAF6EE]/75 font-bold">
                  PACKAGE PRICE
                </span>
                <span className="text-[11px] text-[#2DD4BF] font-bold bg-[#14B8A6]/15 px-3 py-1 rounded-full border border-[#14B8A6]/35">
                  Island Tours &amp; Flights Included
                </span>
              </div>

              <div className="pt-3 flex flex-wrap items-baseline justify-between gap-3">
                <div>
                  <span className="text-3xl sm:text-5xl font-black text-[#E8CC70] tracking-tight font-serif">
                    {PACKAGE_INFO.pricePerPersonFormatted}
                  </span>
                  <span className="text-sm sm:text-base text-[#FAF6EE]/90 font-medium ml-1.5">
                    Per Person
                  </span>
                </div>
                <div className="text-left sm:text-right">
                  <div className="text-sm sm:text-base font-extrabold text-white">
                    {PACKAGE_INFO.totalPackagePriceFormatted} Total for 2 Travellers
                  </div>
                  <div className="text-[11px] text-[#FAF6EE]/65 max-w-xs">
                    {PACKAGE_INFO.pricingFootnote}
                  </div>
                </div>
              </div>

              {/* ₹500 Seat Hold Highlight */}
              <div className="mt-4 p-3 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/35 flex flex-wrap items-center justify-between gap-2 text-xs text-white">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span className="font-bold text-[#E8CC70]">
                    Hold Your Seats for Just ₹500!
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onHoldSeatsClick}
                  className="text-[11px] font-extrabold uppercase tracking-wider text-[#041524] bg-[#E8CC70] hover:bg-[#D4AF37] px-3 py-1 rounded-lg transition-colors"
                >
                  SECURE YOUR SEATS NOW
                </button>
              </div>
            </div>

            {/* Primary & Secondary Hero CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={onHoldSeatsClick}
                className="gold-luxury-btn text-[#041524] font-black text-sm sm:text-base px-8 py-4 rounded-xl flex items-center justify-center gap-2.5 shadow-2xl tracking-wider uppercase"
              >
                <span>RESERVE MY SEATS</span>
                <ArrowRight className="w-4 h-4 stroke-[3]" />
              </button>

              <button
                type="button"
                onClick={scrollToHighlights}
                className="px-6 py-4 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold text-xs sm:text-sm border border-white/20 transition-all flex items-center justify-center gap-2 hover:border-[#2DD4BF]/50"
              >
                <span>EXPLORE KRABI &amp; PHUKET ITINERARY</span>
                <ChevronDown className="w-4 h-4 text-[#2DD4BF]" />
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs text-[#FAF6EE]/70">
              <span className="inline-flex items-center gap-1.5 text-[#E8CC70] font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                Hold Your Seats for Just ₹500!
              </span>
              <span className="text-[#FAF6EE]/40 hidden sm:inline">•</span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#2DD4BF] animate-ping" />
                Quoted 23–27 Dec 2026 &amp; Jan Departures (subject to confirmation)
              </span>
            </div>
          </motion.div>

          {/* Right Column: Glassmorphism Enquiry Panel */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, delay: 0.15, ease: 'easeOut' }}
            className="lg:col-span-5 w-full"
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
