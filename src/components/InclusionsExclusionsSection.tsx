'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, XCircle, Sparkles } from 'lucide-react';
import { INCLUSIONS, EXCLUSIONS } from '@/data/packageData';

export default function InclusionsExclusionsSection() {
  return (
    <section
      id="inclusions"
      className="py-20 sm:py-28 bg-gradient-to-b from-[#041524] via-[#020C14] to-[#041524] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#14B8A6]/15 border border-[#2DD4BF]/30 text-[#2DD4BF] text-xs font-bold uppercase tracking-wider mb-3">
            <span>PACKAGE INCLUSIONS &amp; EXCLUSIONS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight font-serif mb-4 leading-tight">
            What&apos;s Included in Your{' '}
            <span className="gold-gradient-text">Package?</span>
          </h2>
          <p className="text-sm sm:text-base text-[#FAF6EE]/80 leading-relaxed font-light">
            Complete clarity on everything covered in your Krabi + Phuket getaway and what is payable locally.
          </p>
        </div>

        {/* Dual Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Inclusions Card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 rounded-3xl bg-[#061E31]/90 border border-[#14B8A6]/40 p-6 sm:p-9 shadow-2xl relative overflow-hidden"
          >
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#14B8A6]/20 border border-[#2DD4BF]/40 flex items-center justify-center text-[#2DD4BF]">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white font-serif">Inclusions</h3>
                  <span className="text-xs text-[#2DD4BF] font-semibold">10 Package Essentials Included</span>
                </div>
              </div>
              <span className="px-3.5 py-1 rounded-full bg-[#14B8A6]/20 text-[#2DD4BF] border border-[#2DD4BF]/40 text-xs font-bold">
                All Covered
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {INCLUSIONS.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-3.5 rounded-2xl bg-white/5 border border-white/5 hover:border-[#2DD4BF]/40 transition-colors"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#2DD4BF] shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-white font-normal leading-snug">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#FAF6EE]/65">
              <span className="flex items-center gap-1.5 text-white font-medium">
                <Sparkles className="w-4 h-4 text-[#D4AF37]" /> Flights, 4-Star Resorts, Island Tours &amp; eSIM
              </span>
              <span className="text-[#E8CC70] font-bold">₹1,01,000 / Person</span>
            </div>
          </motion.div>

          {/* Exclusions Card */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 rounded-3xl bg-[#061E31]/90 border border-white/15 p-6 sm:p-9 shadow-2xl relative"
          >
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                  <XCircle className="w-6 h-6 text-rose-400" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white font-serif">Exclusions</h3>
                  <span className="text-xs text-[#FAF6EE]/65 font-semibold">Transparent Conditions</span>
                </div>
              </div>
              <span className="px-3.5 py-1 rounded-full bg-white/5 text-[#FAF6EE]/75 border border-white/10 text-xs font-bold">
                Not Included
              </span>
            </div>

            <div className="space-y-3">
              {EXCLUSIONS.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-3.5 rounded-2xl bg-white/5 border border-white/5 text-xs sm:text-sm text-[#FAF6EE]/85"
                >
                  <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span className="leading-snug">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/25 text-xs text-[#FAF6EE]/90 leading-relaxed">
              <p className="font-bold text-[#E8CC70] mb-1 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Good to Know
              </p>
              National Park Fees for the Phi Phi Island and Krabi 4 Island tours are payable locally in Thailand. Optional add-ons like Siam Niramit &amp; Unlimited eSIM can be added on request.
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
