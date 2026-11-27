'use client';

import React from 'react';
import { MessageCircle, Sparkles } from 'lucide-react';
import { PACKAGE_INFO } from '@/data/packageData';

interface FloatingActionBarProps {
  onHoldSeatsClick: () => void;
}

export default function FloatingActionBar({ onHoldSeatsClick }: FloatingActionBarProps) {
  return (
    <>
      {/* Mobile Sticky Bottom Action Bar */}
      <aside
        aria-label="Quick mobile booking bar"
        className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-[#041524]/95 backdrop-blur-2xl border-t border-[#14B8A6]/35 py-2.5 px-4 shadow-[0_-10px_35px_rgba(0,0,0,0.85)]"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase font-bold tracking-wider text-[#2DD4BF]">
              Krabi + Phuket • 4N/5D
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-base font-black text-[#E8CC70] font-serif">
                {PACKAGE_INFO.pricePerPersonFormatted}
              </span>
              <span className="text-[10px] text-[#FAF6EE]/75 font-medium">/ Person</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={PACKAGE_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-[#0EA5A4] text-white shadow-md active:scale-95"
              aria-label="Chat on WhatsApp"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
            </a>

            <button
              type="button"
              onClick={onHoldSeatsClick}
              className="gold-luxury-btn text-[#041524] font-black text-xs px-4 py-2.5 rounded-xl flex items-center gap-1.5 shadow-lg active:scale-95 uppercase tracking-wider"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>HOLD SEATS • ₹500</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Desktop Floating WhatsApp Button */}
      <div className="hidden lg:block fixed bottom-7 right-7 z-40">
        <a
          href={PACKAGE_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-2.5 pl-3.5 pr-4 py-3 rounded-full bg-[#0EA5A4] hover:bg-[#14B8A6] text-white shadow-[0_12px_32px_rgba(14,165,164,0.45)] transition-all duration-300 hover:scale-105"
        >
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
            <MessageCircle className="w-4 h-4 fill-white" />
          </div>
          <div className="flex flex-col text-left">
            <span className="text-[10px] uppercase tracking-wider font-semibold opacity-90">
              +91 90577 06333
            </span>
            <span className="text-xs font-black tracking-wide">WhatsApp Travel Dash</span>
          </div>
        </a>
      </div>
    </>
  );
}
