'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Search, MessageCircle, Phone } from 'lucide-react';
import { FAQS, PACKAGE_INFO } from '@/data/packageData';

export default function FaqSection() {
  const [openId, setOpenId] = useState<number | null>(1);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleFaq = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  const filteredFaqs = FAQS.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section
      id="faqs"
      className="py-20 sm:py-28 bg-gradient-to-b from-[#041524] via-[#020C14] to-[#041524] relative"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#E8CC70] text-xs font-bold uppercase tracking-wider mb-3">
            <span>FREQUENTLY ASKED QUESTIONS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight font-serif mb-4 leading-tight">
            Frequently Asked Questions About{' '}
            <span className="gold-gradient-text">This Thailand Package</span>
          </h2>
          <p className="text-sm sm:text-base text-[#FAF6EE]/80 leading-relaxed font-light">
            All 20 questions answered — flights, Krabi &amp; Phuket stays, island tours, national park fees, ₹500 seat-hold, add-ons, and booking steps.
          </p>

          {/* Search Input */}
          <div className="mt-7 max-w-lg mx-auto relative">
            <Search className="w-4 h-4 text-[#D4AF37] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search all 20 FAQs (e.g. Phi Phi, Krabi, eSIM, Siam Niramit, couple)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-[#061E31]/90 border border-white/15 text-white placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:border-[#14B8A6] transition-all shadow-lg backdrop-blur-md"
            />
          </div>
        </div>

        {/* 20 FAQs Accordion */}
        <div className="space-y-3">
          {filteredFaqs.length === 0 ? (
            <div className="p-8 rounded-2xl bg-[#061E31] border border-white/10 text-center text-sm text-[#FAF6EE]/75">
              No matching FAQ found for &ldquo;{searchQuery}&rdquo;. Try clearing the search or message us on WhatsApp.
            </div>
          ) : (
            filteredFaqs.map((faq) => {
              const isOpen = openId === faq.id;

              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? 'bg-[#061E31] border-[#D4AF37]/50 shadow-2xl'
                      : 'bg-[#041524]/85 border-white/10 hover:border-white/20'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(faq.id)}
                    aria-expanded={isOpen}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 focus:outline-none"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={`w-7 h-7 rounded-full text-xs font-black flex items-center justify-center shrink-0 border transition-colors ${
                          isOpen
                            ? 'bg-[#D4AF37] text-[#041524] border-[#D4AF37]'
                            : 'bg-white/5 text-[#E8CC70] border-[#D4AF37]/30'
                        }`}
                      >
                        {faq.id}
                      </span>
                      <span className="font-bold text-white text-sm sm:text-base leading-snug font-serif">
                        {faq.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#D4AF37] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22 }}
                        className="px-4 sm:px-5 pb-4 sm:pb-5 pt-1 text-[#FAF6EE]/85 text-xs sm:text-sm leading-relaxed border-t border-white/5"
                      >
                        <div className="p-4 rounded-xl bg-[#020C14]/65 border border-white/5 text-white font-light">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })
          )}
        </div>

        {/* Help Strip */}
        <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#061E31] via-[#0A2B45] to-[#061E31] border border-white/10 text-center space-y-4 shadow-xl">
          <p className="text-xs sm:text-sm text-[#FAF6EE] font-light">
            Have a question about custom travel dates or hotel check-in details? Our Thailand team is ready to assist.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={PACKAGE_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold px-5 py-3 rounded-xl bg-[#0EA5A4] text-white hover:brightness-110 transition-all flex items-center gap-2 shadow-md"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Ask on WhatsApp</span>
            </a>
            <a
              href={PACKAGE_INFO.phoneCallUrl}
              className="text-xs font-bold px-5 py-3 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-all border border-white/20 flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-[#D4AF37]" />
              <span>Call {PACKAGE_INFO.contactPhone}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
