'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Compass, CheckCircle2, Clock, Sparkles, Info } from 'lucide-react';
import { INCLUDED_EXPERIENCES } from '@/data/packageData';

export default function IncludedExperiencesSection() {
  return (
    <section id="experiences" className="py-20 sm:py-28 bg-[#041524] relative overflow-hidden">
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#0D9488]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#E8CC70] text-xs font-bold uppercase tracking-wider mb-3">
            <Compass className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>INCLUDED EXPERIENCES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight font-serif mb-4 leading-tight">
            Explore Thailand&apos;s Most Popular{' '}
            <span className="gold-gradient-text">Island Experiences</span>
          </h2>
          <p className="text-sm sm:text-base text-[#FAF6EE]/80 leading-relaxed font-light">
            Three signature guided excursions — Phi Phi Islands by speedboat, Krabi 4 Islands by traditional long-tail boat, and the Phuket City Tour — are already included in your package.
          </p>
        </div>

        {/* 3 Large Experience Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {INCLUDED_EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="group rounded-3xl overflow-hidden bg-[#061E31] border border-white/10 hover:border-[#D4AF37]/45 shadow-2xl flex flex-col justify-between transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-60 w-full overflow-hidden">
                <div
                  className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url('${exp.image}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061E31] via-[#041524]/45 to-black/25" />

                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#14B8A6] text-[#041524] text-[10px] font-black uppercase tracking-wider shadow-md">
                    Included
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#020C14]/85 backdrop-blur-md text-[#E8CC70] text-[10px] font-bold border border-[#D4AF37]/30 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {exp.duration}
                  </span>
                </div>

                <div className="absolute bottom-4 left-5 right-5">
                  <span className="text-[10px] uppercase tracking-widest text-[#2DD4BF] font-bold block">
                    {exp.boatOrMode}
                  </span>
                  <h3 className="text-2xl font-black text-white font-serif tracking-tight">
                    {exp.title}
                  </h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <span className="inline-block text-[11px] font-bold text-[#E8CC70] bg-[#D4AF37]/10 border border-[#D4AF37]/25 px-3 py-1 rounded-lg">
                    {exp.badge}
                  </span>

                  <p className="text-xs sm:text-sm text-[#FAF6EE]/80 leading-relaxed font-light">
                    {exp.description}
                  </p>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    {exp.highlights.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-1.5 text-[11px] text-white bg-white/5 border border-white/5 px-2.5 py-2 rounded-xl"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#2DD4BF] shrink-0" />
                        <span className="truncate">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px]">
                  {exp.note ? (
                    <span className="flex items-center gap-1.5 text-[#FAF6EE]/65 italic">
                      <Info className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                      {exp.note}
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 text-[#2DD4BF] font-semibold">
                      <Sparkles className="w-3.5 h-3.5" /> Shared (SIC) Tour Included
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
