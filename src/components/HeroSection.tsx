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
  MessageCircle,
} from 'lucide-react';
import { PACKAGE_INFO, HERO_HIGHLIGHTS } from '@/data/packageData';

interface HeroSectionProps {
  onHoldSeatsClick: () => void;
}

export default function HeroSection({ onHoldSeatsClick }: HeroSectionProps) {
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
      className="relative min-h-[92vh] flex items-center pt-28 pb-16 sm:pt-36 sm:pb-24 overflow-hidden"
    >
      {/* Parallax Tropical Krabi Limestone Cliffs & Long-tail Boats Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          style={{ y: bgY, backgroundImage: `url('/images/hero-krabi-railay.jpg')` }}
          className="w-full h-[115%] -top-[5%] relative bg-cover bg-center bg-no-repeat scale-105"
        />
        {/* Layered Ocean Blue + Andaman Turquoise + Tropical Emerald Gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#020C14]/88 via-[#041524]/75 to-[#041524]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#020C14]/85 via-[#041524]/55 to-[#020C14]/80" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_30%,rgba(20,184,166,0.22),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_75%,rgba(212,175,55,0.16),transparent_55%)]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="space-y-6"
        >
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#14B8A6]/15 border border-[#2DD4BF]/40 text-[#2DD4BF] text-[11px] sm:text-xs font-bold tracking-wider uppercase backdrop-blur-md shadow-lg">
            <Waves className="w-3.5 h-3.5 text-[#2DD4BF] shrink-0" />
            <span>{PACKAGE_INFO.eyebrow}</span>
          </div>

          {/* Spacious Full-Width Main Heading */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-[60px] font-black text-white tracking-tight leading-[1.1] font-serif max-w-4xl mx-auto">
            Two Travellers. Two Beautiful Destinations.{' '}
            <span className="gold-gradient-text block sm:inline">
              One Unforgettable Thailand Trip!
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-xl font-medium text-[#FAF6EE] font-serif italic tracking-wide max-w-3xl mx-auto">
            {PACKAGE_INFO.heroSubtitle}
          </p>

          {/* Supporting Narrative */}
          <p className="text-xs sm:text-base text-[#FAF6EE]/85 leading-relaxed max-w-2xl mx-auto font-light">
            {PACKAGE_INFO.heroDescription}
          </p>

          {/* 4 Quick Key Spec Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3.5 max-w-3xl mx-auto pt-1">
            <div className="p-3 sm:p-3.5 rounded-2xl bg-white/5 border border-white/15 backdrop-blur-md flex items-center justify-center gap-2">
              <Calendar className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <span className="text-xs sm:text-sm font-bold text-white">4 Nights / 5 Days</span>
            </div>
            <div className="p-3 sm:p-3.5 rounded-2xl bg-white/5 border border-white/15 backdrop-blur-md flex items-center justify-center gap-2">
              <MapPin className="w-4 h-4 text-[#2DD4BF] shrink-0" />
              <span className="text-xs sm:text-sm font-bold text-white">2N Krabi + 2N Phuket</span>
            </div>
            <div className="p-3 sm:p-3.5 rounded-2xl bg-white/5 border border-white/15 backdrop-blur-md flex items-center justify-center gap-2">
              <Plane className="w-4 h-4 text-sky-300 shrink-0" />
              <span className="text-xs sm:text-sm font-bold text-white">Non-Stop Air India</span>
            </div>
            <div className="p-3 sm:p-3.5 rounded-2xl bg-white/5 border border-white/15 backdrop-blur-md flex items-center justify-center gap-2">
              <Hotel className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <span className="text-xs sm:text-sm font-bold text-white">4-Star Hotels</span>
            </div>
          </div>

          {/* Package Highlights Pills */}
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 max-w-4xl mx-auto pt-1">
            {HERO_HIGHLIGHTS.map((item) => (
              <div key={item} className="flex items-center gap-1.5 text-xs sm:text-[13px] text-[#FAF6EE]/90">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#2DD4BF] shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          {/* Prominent Package Pricing Showcase */}
          <div className="max-w-3xl mx-auto p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#061E31]/92 via-[#0A2B45]/92 to-[#041524]/92 border-2 border-[#D4AF37]/45 backdrop-blur-xl shadow-[0_24px_70px_rgba(2,12,20,0.9)]">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-white/10">
              <span className="text-[11px] uppercase tracking-widest text-[#FAF6EE]/75 font-bold">
                COMPLETE PACKAGE PRICE
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-[#041524] font-black bg-gradient-to-r from-[#E8CC70] to-[#D4AF37] px-3.5 py-1 rounded-full shadow-md">
                <Sparkles className="w-3.5 h-3.5" />
                Hold Your Seats for Just ₹500!
              </span>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
              <div>
                <span className="text-4xl sm:text-5xl md:text-6xl font-black text-[#E8CC70] tracking-tight font-serif">
                  {PACKAGE_INFO.pricePerPersonFormatted}
                </span>
                <span className="text-sm sm:text-lg text-[#FAF6EE]/90 font-semibold ml-2">
                  Per Person
                </span>
              </div>

              <div className="px-5 py-3 rounded-2xl bg-[#020C14]/75 border border-white/10 sm:text-right">
                <div className="text-base sm:text-xl font-black text-white font-serif">
                  {PACKAGE_INFO.totalPackagePriceFormatted}{' '}
                  <span className="text-xs sm:text-sm font-semibold text-[#2DD4BF]">
                    Total for 2 Travellers
                  </span>
                </div>
                <div className="text-[11px] text-[#FAF6EE]/70 mt-0.5">
                  {PACKAGE_INFO.pricingFootnote}
                </div>
              </div>
            </div>
          </div>

          {/* Primary CTAs: RESERVE MY SEATS & WHATSAPP US */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 max-w-xl mx-auto pt-2">
            <button
              type="button"
              onClick={onHoldSeatsClick}
              className="flex-1 gold-luxury-btn text-[#041524] font-black text-sm sm:text-base px-8 py-4 rounded-xl flex items-center justify-center gap-2.5 shadow-2xl tracking-wider uppercase"
            >
              <span>RESERVE MY SEATS</span>
              <ArrowRight className="w-4 h-4 stroke-[3]" />
            </button>

            <a
              href={PACKAGE_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 turquoise-luxury-btn text-white font-black text-sm sm:text-base px-8 py-4 rounded-xl flex items-center justify-center gap-2.5 shadow-2xl tracking-wider uppercase"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>WHATSAPP US</span>
            </a>
          </div>

          {/* Subtle Explore Link & Supporting Note */}
          <div className="pt-1 flex flex-col sm:flex-row items-center justify-center gap-3 text-xs text-[#FAF6EE]/75">
            <button
              type="button"
              onClick={scrollToHighlights}
              className="inline-flex items-center gap-1.5 text-[#2DD4BF] hover:text-white font-semibold transition-colors"
            >
              <span>Explore Full 5-Day Itinerary &amp; Resorts</span>
              <ChevronDown className="w-4 h-4" />
            </button>
            <span className="hidden sm:inline text-white/30">•</span>
            <span>Quoted 23–27 Dec 2026 &amp; Jan Departures (subject to confirmation)</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
