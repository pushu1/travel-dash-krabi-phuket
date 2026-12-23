'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import IntroductionSection from '@/components/IntroductionSection';
import PackageHighlightsSection from '@/components/PackageHighlightsSection';
import DestinationsSection from '@/components/DestinationsSection';
import IncludedExperiencesSection from '@/components/IncludedExperiencesSection';
import ItinerarySection from '@/components/ItinerarySection';
import HotelDetailsSection from '@/components/HotelDetailsSection';
import AddonExperiencesSection from '@/components/AddonExperiencesSection';
import InclusionsExclusionsSection from '@/components/InclusionsExclusionsSection';
import DepartureDatesSection from '@/components/DepartureDatesSection';
import WhyBookSection from '@/components/WhyBookSection';
import FaqSection from '@/components/FaqSection';
import BookingSection from '@/components/BookingSection';
import FinalCtaSection from '@/components/FinalCtaSection';
import Footer from '@/components/Footer';
import FloatingActionBar from '@/components/FloatingActionBar';
import SeatHoldModal from '@/components/SeatHoldModal';
import { DEPARTURE_DATES } from '@/data/packageData';

export default function HomePage() {
  const [seatHoldModalOpen, setSeatHoldModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(DEPARTURE_DATES[0].date);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  const openSeatHoldModal = () => {
    setSeatHoldModalOpen(true);
  };

  const closeSeatHoldModal = () => {
    setSeatHoldModalOpen(false);
  };

  const scrollToEnquiryForm = () => {
    const el = document.getElementById('enquiry-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const nameInput = document.getElementById('hero-fullName') as HTMLInputElement | null;
      if (nameInput) {
        setTimeout(() => nameInput.focus({ preventScroll: true }), 550);
      }
    } else {
      openSeatHoldModal();
    }
  };

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <main className="min-h-screen bg-[#041524] text-[#FAF6EE] relative overflow-x-hidden">
      {/* 1. Navigation Bar */}
      <Navbar onHoldSeatsClick={scrollToEnquiryForm} />

      {/* 2. Full-Width Hero Section (No Form) */}
      <HeroSection onHoldSeatsClick={scrollToEnquiryForm} />

      {/* 3. Introduction */}
      <IntroductionSection
        onExploreClick={() => {
          document.querySelector('#highlights')?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* 4. Package Highlights */}
      <PackageHighlightsSection onHoldSeatsClick={scrollToEnquiryForm} />

      {/* 5. Destinations – Krabi and Phuket */}
      <DestinationsSection />

      {/* 6. Included Experiences */}
      <IncludedExperiencesSection />

      {/* 7. Day-by-Day Itinerary */}
      <ItinerarySection onHoldSeatsClick={scrollToEnquiryForm} />

      {/* 8. Hotel Details */}
      <HotelDetailsSection />

      {/* 9. Optional Add-ons */}
      <AddonExperiencesSection
        selectedAddons={selectedAddons}
        onToggleAddon={toggleAddon}
        onHoldSeatsClick={scrollToEnquiryForm}
      />

      {/* 10. Package Inclusions & Exclusions */}
      <InclusionsExclusionsSection />

      {/* 11. Departure Dates */}
      <DepartureDatesSection
        selectedDate={selectedDate}
        onSelectDate={setSelectedDate}
        onHoldSeatsClick={scrollToEnquiryForm}
      />

      {/* 12. Why Book With Travel Dash */}
      <WhyBookSection onHoldSeatsClick={scrollToEnquiryForm} />

      {/* 13. Frequently Asked Questions */}
      <FaqSection />

      {/* 14. Dedicated Booking & Enquiry Form Section */}
      <BookingSection
        selectedDate={selectedDate}
        onDateChange={setSelectedDate}
        selectedAddons={selectedAddons}
      />

      {/* 15. Final CTA */}
      <FinalCtaSection onHoldSeatsClick={scrollToEnquiryForm} />

      {/* 15. Premium Footer */}
      <Footer />

      {/* Floating WhatsApp & Mobile Sticky Bar */}
      <FloatingActionBar onHoldSeatsClick={scrollToEnquiryForm} />

      {/* Seat Hold Modal */}
      <SeatHoldModal
        isOpen={seatHoldModalOpen}
        onClose={closeSeatHoldModal}
        selectedDate={selectedDate}
        onDateChange={setSelectedDate}
        selectedAddons={selectedAddons}
      />
    </main>
  );
}
