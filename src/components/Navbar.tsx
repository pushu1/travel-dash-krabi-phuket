'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, MessageCircle, Menu, X, Sparkles, Compass } from 'lucide-react';
import { PACKAGE_INFO } from '@/data/packageData';

interface NavbarProps {
  onHoldSeatsClick?: () => void;
}

export default function Navbar({ onHoldSeatsClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'Highlights', href: '#highlights', id: 'highlights' },
    { name: 'Destinations', href: '#destinations', id: 'destinations' },
    { name: 'Experiences', href: '#experiences', id: 'experiences' },
    { name: 'Itinerary', href: '#itinerary', id: 'itinerary' },
    { name: 'Hotels', href: '#hotels', id: 'hotels' },
    { name: 'Add-ons', href: '#addons', id: 'addons' },
    { name: 'Dates', href: '#dates', id: 'dates' },
    { name: 'FAQs', href: '#faqs', id: 'faqs' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);

      const sections = navLinks.map((l) => l.id);
      const scrollPosition = window.scrollY + 180;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (href === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookNow = () => {
    setMobileMenuOpen(false);
    if (onHoldSeatsClick) {
      onHoldSeatsClick();
    } else {
      document.querySelector('#enquiry-form')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-[#041524]/95 backdrop-blur-xl border-b border-[#14B8A6]/25 py-3 shadow-[0_12px_35px_rgba(2,12,20,0.85)]'
          : 'bg-gradient-to-b from-[#020C14]/90 via-[#041524]/55 to-transparent py-4 sm:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Travel Dash Brand Logo */}
          <Link
            href="/"
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center gap-3 group focus:outline-none shrink-0"
          >
            <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-br from-[#E8CC70] via-[#D4AF37] to-[#14B8A6] p-[1.5px] shadow-lg shadow-[#14B8A6]/20 group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full bg-[#041524] rounded-[14px] flex items-center justify-center">
                <Compass className="w-5 h-5 sm:w-6 sm:h-6 text-[#D4AF37] group-hover:rotate-45 transition-transform duration-500" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-lg sm:text-2xl font-black tracking-tight text-white font-serif flex items-center">
                TRAVEL <span className="text-[#D4AF37] ml-1.5 font-light tracking-wider">DASH</span>
              </span>
              <span className="text-[9px] tracking-[0.22em] text-[#2DD4BF] uppercase font-bold">
                Krabi &amp; Phuket Escape
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center space-x-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative px-3 py-1.5 text-[13px] font-medium tracking-wide transition-all duration-300 rounded-lg ${
                    isActive
                      ? 'text-[#2DD4BF] font-bold'
                      : 'text-[#FAF6EE]/80 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-2 right-2 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop Right Action Area */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <a
              href={PACKAGE_INFO.phoneCallUrl}
              className="hidden 2xl:flex items-center gap-2 text-xs font-semibold text-[#FAF6EE] hover:text-[#D4AF37] px-3 py-2 rounded-xl bg-white/5 border border-white/10 hover:border-[#D4AF37]/40 transition-all"
              title="Call Travel Dash"
            >
              <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{PACKAGE_INFO.contactPhone}</span>
            </a>

            <a
              href={PACKAGE_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-bold text-white px-3.5 py-2.5 rounded-xl bg-[#0EA5A4]/20 hover:bg-[#0EA5A4]/35 border border-[#14B8A6]/45 transition-all shadow-sm"
              title="WhatsApp Support"
            >
              <MessageCircle className="w-4 h-4 text-[#2DD4BF]" />
              <span className="hidden xl:inline">WhatsApp</span>
            </a>

            <button
              onClick={handleBookNow}
              className="gold-luxury-btn text-[#041524] font-extrabold text-xs px-4 sm:px-5 py-2.5 rounded-xl flex items-center gap-1.5 shadow-lg tracking-wide uppercase"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>RESERVE MY SEATS</span>
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={handleBookNow}
              className="gold-luxury-btn text-[#041524] font-extrabold text-[11px] px-3 py-2 rounded-xl flex items-center gap-1 shadow-md uppercase"
            >
              <Sparkles className="w-3 h-3" />
              <span>RESERVE SEATS</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-white/10 border border-white/15 text-[#FAF6EE] hover:text-white focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#D4AF37]" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Slide-in Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden bg-[#041524]/98 border-b border-[#14B8A6]/25 px-4 pt-3 pb-6 mt-3 shadow-2xl backdrop-blur-2xl overflow-hidden"
          >
            <div className="grid grid-cols-3 gap-2 pb-4 border-b border-white/10">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`px-2.5 py-2.5 text-xs font-semibold rounded-xl text-center transition-all ${
                      isActive
                        ? 'bg-[#D4AF37] text-[#041524] font-extrabold shadow-md'
                        : 'bg-white/5 text-[#FAF6EE] hover:bg-white/10'
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
            </div>

            <div className="pt-4 space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={PACKAGE_INFO.phoneCallUrl}
                  className="flex items-center justify-center gap-2 py-3 px-3 rounded-xl bg-white/10 text-white font-semibold text-xs border border-white/10"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Call Expert</span>
                </a>
                <a
                  href={PACKAGE_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 px-3 rounded-xl bg-[#0EA5A4] text-white font-bold text-xs shadow-md"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>WhatsApp</span>
                </a>
              </div>

              <button
                onClick={handleBookNow}
                className="w-full gold-luxury-btn text-[#041524] font-black text-xs sm:text-sm py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-xl tracking-wide uppercase"
              >
                <Sparkles className="w-4 h-4" />
                <span>RESERVE MY SEATS</span>
              </button>
              <p className="text-[11px] text-center text-[#E8CC70] font-semibold">
                Hold Your Seats for Just ₹500!
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
