'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Phone, MessageCircle, ArrowRight, Heart } from 'lucide-react';
import { PACKAGE_INFO } from '@/data/packageData';

interface FinalCtaSectionProps {
  onHoldSeatsClick?: () => void;
}

export default function FinalCtaSection({ onHoldSeatsClick }: FinalCtaSectionProps) {
  const handlePrimaryClick = () => {
    if (onHoldSeatsClick) {
      onHoldSeatsClick();
    } else {
      document.querySelector('#enquiry-form')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      {/* Cinematic Phi Phi / Maya Bay Full-Width Background */}
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-full bg-cover bg-center bg-no-repeat scale-105"
          style={{ backgroundImage: `url('/images/phi-phi-maya-bay.jpg')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#020C14] via-[#041524]/88 to-[#020C14]" />
        <div className="absolute inset-0 bg-[#041524]/55" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#14B8A6]/15 border border-[#2DD4BF]/35 text-[#2DD4BF] text-xs font-bold uppercase tracking-widest backdrop-blur-md">
            <Heart className="w-3.5 h-3.5 fill-[#2DD4BF] text-[#2DD4BF]" />
            <span>4 Nights / 5 Days | Krabi + Phuket | Flights Included</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight font-serif leading-[1.12]">
            Your Krabi &amp; Phuket Getaway{' '}
            <span className="gold-gradient-text">Is Waiting!</span>
          </h2>

          <p className="max-w-2xl mx-auto text-[#FAF6EE]/90 text-sm sm:text-lg leading-relaxed font-light">
            Explore beautiful islands, enjoy comfortable hotel stays and experience Thailand with your favourite travel companion.
          </p>

          {/* Price & Seat-Hold Showcase */}
          <div className="max-w-2xl mx-auto p-6 sm:p-8 rounded-3xl bg-[#041524]/88 border border-[#D4AF37]/45 shadow-2xl backdrop-blur-xl space-y-3">
            <p className="text-xs sm:text-sm uppercase tracking-widest text-[#2DD4BF] font-extrabold">
              4 Nights / 5 Days | Krabi + Phuket | Flights Included
            </p>
            <div className="text-3xl sm:text-5xl font-black text-[#E8CC70] font-serif">
              {PACKAGE_INFO.pricePerPersonFormatted}{' '}
              <span className="text-sm sm:text-lg text-[#FAF6EE]/85 font-medium">
                Per Person
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#FAF6EE]/85 font-medium">
              Starting from the quoted price of ₹1,01,000 per person for two travellers (₹2,02,000 total).
            </p>
            <div className="pt-2 text-sm sm:text-base font-bold text-white flex items-center justify-center gap-2">
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
              <span className="text-[#E8CC70]">Hold Your Seats for Just ₹500!</span>
            </div>
          </div>

          {/* Primary & Secondary CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-lg mx-auto pt-2">
            <button
              type="button"
              onClick={handlePrimaryClick}
              className="w-full sm:w-auto gold-luxury-btn text-[#041524] font-black text-sm sm:text-base px-9 py-4 rounded-xl flex items-center justify-center gap-2.5 shadow-2xl tracking-wider uppercase"
            >
              <span>PLAN MY THAILAND TRIP</span>
              <ArrowRight className="w-4 h-4 stroke-[3]" />
            </button>

            <a
              href={PACKAGE_INFO.phoneCallUrl}
              className="w-full sm:w-auto px-7 py-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/25 transition-all flex items-center justify-center gap-2 shadow-lg"
            >
              <Phone className="w-4 h-4 text-[#D4AF37]" />
              <span>{PACKAGE_INFO.contactPhone}</span>
            </a>
          </div>

          <div className="pt-2">
            <a
              href={PACKAGE_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs text-[#2DD4BF] hover:text-white font-bold transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat directly on WhatsApp: {PACKAGE_INFO.contactPhone}</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
