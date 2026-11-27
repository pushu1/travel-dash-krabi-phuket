'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Phone, MessageCircle, Compass, X } from 'lucide-react';
import { PACKAGE_INFO } from '@/data/packageData';

export default function Footer() {
  const [activeModal, setActiveModal] = useState<'terms' | 'privacy' | 'cancellation' | null>(null);

  const quickLinks = [
    { name: 'Package Highlights', href: '#highlights' },
    { name: 'Krabi & Phuket', href: '#destinations' },
    { name: 'Included Tours', href: '#experiences' },
    { name: '5-Day Itinerary', href: '#itinerary' },
    { name: '4-Star Hotels', href: '#hotels' },
    { name: 'Optional Add-ons', href: '#addons' },
    { name: 'Inclusions', href: '#inclusions' },
    { name: 'Departure Dates', href: '#dates' },
    { name: 'FAQs', href: '#faqs' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer
      id="contact"
      className="bg-[#020C14] border-t border-[#14B8A6]/20 text-[#FAF6EE]/75 text-xs sm:text-sm pt-16 pb-28 lg:pb-14"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-5">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#E8CC70] via-[#D4AF37] to-[#14B8A6] p-[1.5px] shadow-lg">
                <div className="w-full h-full bg-[#041524] rounded-[14px] flex items-center justify-center">
                  <Compass className="w-5 h-5 text-[#D4AF37]" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-black tracking-tight text-white font-serif">
                  TRAVEL <span className="text-[#D4AF37]">DASH</span>
                </span>
                <span className="text-[9px] tracking-[0.22em] text-[#2DD4BF] uppercase font-bold">
                  Krabi &amp; Phuket Luxury Escape
                </span>
              </div>
            </Link>

            <p className="text-[#FAF6EE]/80 text-xs sm:text-sm leading-relaxed max-w-sm font-light">
              Curated 4 Nights / 5 Days Krabi &amp; Phuket getaway with non-stop Air India flights from Delhi, 4-star resorts, island boat tours, and OnTrip app support.
            </p>

            <div className="space-y-2.5">
              <div className="flex items-center gap-2.5 text-white font-medium">
                <Phone className="w-4 h-4 text-[#D4AF37]" />
                <span>Call: </span>
                <a
                  href={PACKAGE_INFO.phoneCallUrl}
                  className="hover:text-[#E8CC70] transition-colors text-[#E8CC70] font-bold"
                >
                  {PACKAGE_INFO.contactPhone}
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-[#FAF6EE]/85">
                <MessageCircle className="w-4 h-4 text-[#2DD4BF]" />
                <span>WhatsApp: </span>
                <a
                  href={PACKAGE_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#2DD4BF] transition-colors text-white font-semibold"
                >
                  {PACKAGE_INFO.contactPhone}
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider font-serif">
              Explore Package
            </h4>
            <ul className="grid grid-cols-2 gap-2 text-xs">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="hover:text-[#E8CC70] transition-colors flex items-center gap-1.5 py-1 text-[#FAF6EE]/75"
                  >
                    <span className="text-[#2DD4BF]">›</span> {link.name}
                  </a>
                </li>
              ))}
            </ul>

            <div className="p-3.5 rounded-2xl bg-[#041524] border border-white/10 text-xs">
              <strong className="text-white font-serif">Krabi + Phuket | 4N / 5D:</strong>
              <p className="text-[#FAF6EE]/75 mt-1">
                ₹1,01,000 / person • ₹2,02,000 for 2 travellers • Hold seats for ₹500.
              </p>
            </div>
          </div>

          {/* Policies */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider font-serif">
              Booking Terms &amp; Support
            </h4>
            <p className="text-xs text-[#FAF6EE]/70 leading-relaxed font-light">
              Non-stop Air India return flights from Delhi, 2N Krabi Resort + 2N Patong Bay Hill, and OnTrip app support throughout your journey.
            </p>

            <div className="flex flex-col gap-2 pt-1 text-xs">
              <button
                type="button"
                onClick={() => setActiveModal('terms')}
                className="text-left text-[#E8CC70] hover:underline"
              >
                Terms &amp; Conditions
              </button>
              <button
                type="button"
                onClick={() => setActiveModal('privacy')}
                className="text-left text-[#E8CC70] hover:underline"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setActiveModal('cancellation')}
                className="text-left text-[#E8CC70] hover:underline"
              >
                Cancellation &amp; Seat-Hold Policy
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF6EE]/60 text-center sm:text-left">
          <div>© {new Date().getFullYear()} TRAVEL DASH. All rights reserved.</div>
          <div>Non-Stop Air India Flights From Delhi • 2N Krabi + 2N Phuket</div>
        </div>
      </div>

      {/* Policy Modal */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="bg-[#041524] border border-[#D4AF37]/40 rounded-3xl max-w-lg w-full p-6 sm:p-8 text-[#FAF6EE] relative shadow-2xl max-h-[85vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setActiveModal(null)}
              aria-label="Close policy modal"
              className="absolute top-5 right-5 p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white"
            >
              <X className="w-5 h-5" />
            </button>

            {activeModal === 'terms' && (
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-white font-serif">Terms &amp; Conditions</h3>
                <div className="text-xs text-[#FAF6EE]/85 space-y-2.5 leading-relaxed font-light">
                  <p>1. The quoted price of ₹2,02,000 for 2 travellers (₹1,01,000 per person) is based on the 23–27 December 2026 itinerary. Other departure dates may have different pricing.</p>
                  <p>2. National Park Fees for the Phi Phi Island and Krabi 4 Island tours are excluded and payable locally.</p>
                  <p>3. Hotel check-in requirements and applicable identification rules apply for all travellers.</p>
                  <p>4. Travel years, availability, final package price and booking conditions will be confirmed by the Travel Dash team.</p>
                </div>
              </div>
            )}

            {activeModal === 'privacy' && (
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-white font-serif">Privacy Policy</h3>
                <div className="text-xs text-[#FAF6EE]/85 space-y-2.5 leading-relaxed font-light">
                  <p>1. Your Full Name, WhatsApp Number, and travel preferences are collected solely to share availability, pricing, and booking assistance for your Krabi &amp; Phuket trip.</p>
                  <p>2. Your contact details are never sold or shared with unrelated third-party marketers.</p>
                  <p>3. Official Travel Dash communication takes place via WhatsApp and phone at +91 90577 06333.</p>
                </div>
              </div>
            )}

            {activeModal === 'cancellation' && (
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-white font-serif">Cancellation &amp; Seat-Hold Policy</h3>
                <div className="text-xs text-[#FAF6EE]/85 space-y-2.5 leading-relaxed font-light">
                  <p>1. You can express your interest in reserving seats with a ₹500 seat-hold amount. Our travel team will confirm payment terms, availability, and booking conditions before you proceed.</p>
                  <p>2. Air India ticket and 4-star resort (Krabi Resort &amp; Patong Bay Hill) cancellation charges depend on airline and hotel fare policies for your confirmed departure date.</p>
                  <p>3. Contact Travel Dash on +91 90577 06333 for complete refund and rescheduling guidance.</p>
                </div>
              </div>
            )}

            <div className="mt-6 pt-4 border-t border-white/10 text-right">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="px-5 py-2.5 rounded-xl bg-[#D4AF37] text-[#041524] font-extrabold text-xs hover:brightness-110"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
