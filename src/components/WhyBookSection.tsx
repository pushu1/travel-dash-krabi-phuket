'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  Compass,
  Plane,
  Hotel,
  Sparkles,
  Headphones,
  Phone,
  MessageCircle,
  ArrowRight,
} from 'lucide-react';
import { WHY_BOOK, PACKAGE_INFO } from '@/data/packageData';

interface WhyBookSectionProps {
  onHoldSeatsClick?: () => void;
}

export default function WhyBookSection({ onHoldSeatsClick }: WhyBookSectionProps) {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Compass':
        return <Compass className="w-6 h-6 text-[#E8CC70]" />;
      case 'Plane':
        return <Plane className="w-6 h-6 text-sky-300" />;
      case 'Hotel':
        return <Hotel className="w-6 h-6 text-[#2DD4BF]" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-[#E8CC70]" />;
      case 'Headphones':
        return <Headphones className="w-6 h-6 text-[#2DD4BF]" />;
      default:
        return <Sparkles className="w-6 h-6 text-[#D4AF37]" />;
    }
  };

  return (
    <section
      className="py-20 sm:py-28 bg-gradient-to-b from-[#041524] via-[#061E31] to-[#041524] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#14B8A6]/15 border border-[#2DD4BF]/30 text-[#2DD4BF] text-xs font-bold uppercase tracking-wider mb-3">
            <span>WHY BOOK WITH TRAVEL DASH</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight font-serif mb-4 leading-tight">
            Travel Planning Made Easier with{' '}
            <span className="gold-gradient-text">Travel Dash</span>
          </h2>
          <p className="text-sm sm:text-base text-[#FAF6EE]/80 leading-relaxed font-light">
            Your holiday should be about enjoying the experience, not worrying about every travel detail. With Travel Dash, your package brings together flights, hotel stays, sightseeing and transfers in one planned itinerary.
          </p>
        </div>

        {/* 5 Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {WHY_BOOK.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
              className="p-6 rounded-3xl bg-[#061E31]/90 border border-white/10 hover:border-[#D4AF37]/45 transition-all duration-300 shadow-xl flex flex-col justify-between group"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  {getIcon(item.icon)}
                </div>
                <div className="text-[10px] font-bold tracking-widest text-[#2DD4BF] uppercase mb-1.5">
                  0{idx + 1}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white mb-2 group-hover:text-[#E8CC70] transition-colors font-serif leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-[#FAF6EE]/75 leading-relaxed font-light">
                  {item.description}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-white/10 text-[11px] text-[#E8CC70] font-bold flex items-center justify-between">
                <span>Travel Dash</span>
                <span>✦</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Travel Dash Direct Support Strip */}
        <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-[#020C14]/85 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 max-w-4xl mx-auto shadow-xl">
          <div className="text-center md:text-left">
            <span className="text-[11px] uppercase tracking-widest text-[#2DD4BF] font-bold block">
              TRAVEL DASH CONCIERGE
            </span>
            <p className="text-base sm:text-lg font-bold text-white font-serif mt-1">
              Call / WhatsApp: <span className="text-[#E8CC70]">{PACKAGE_INFO.contactPhone}</span>
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={PACKAGE_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="turquoise-luxury-btn text-white font-bold text-xs px-5 py-3 rounded-xl inline-flex items-center gap-2 uppercase tracking-wider"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>WhatsApp Us</span>
            </a>
            <a
              href={PACKAGE_INFO.phoneCallUrl}
              className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold text-xs border border-white/20 inline-flex items-center gap-2 uppercase tracking-wider"
            >
              <Phone className="w-4 h-4 text-[#D4AF37]" />
              <span>Call Team</span>
            </a>
            {onHoldSeatsClick && (
              <button
                type="button"
                onClick={onHoldSeatsClick}
                className="gold-luxury-btn text-[#041524] font-black text-xs px-5 py-3 rounded-xl inline-flex items-center gap-1.5 uppercase tracking-wider"
              >
                <span>RESERVE MY SEATS</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
