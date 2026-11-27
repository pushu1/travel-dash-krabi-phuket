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

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <main className="min-h-screen bg-[#041524] text-[#FAF6EE] relative overflow-x-hidden">
      {/* 1. Navigation Bar */}
      <Navbar onHoldSeatsClick={openSeatHoldModal} />

      {/* 2. Hero Section with Enquiry Form */}
      <HeroSection
        onHoldSeatsClick={openSeatHoldModal}
        selectedDate={selectedDate}
        onDateChange={setSelectedDate}
        selectedAddons={selectedAddons}
      />

      {/* 3. Introduction */}
      <IntroductionSection
        onExploreClick={() => {
          document.querySelector('#highlights')?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* 4. Package Highlights */}
      <PackageHighlightsSection onHoldSeatsClick={openSeatHoldModal} />

      {/* 5. Destinations – Krabi and Phuket */}
      <DestinationsSection />

      {/* 6. Included Experiences */}
      <IncludedExperiencesSection />

      {/* 7. Day-by-Day Itinerary */}
      <ItinerarySection onHoldSeatsClick={openSeatHoldModal} />

      {/* 8. Hotel Details */}
      <HotelDetailsSection />

      {/* 9. Optional Add-ons */}
      <AddonExperiencesSection
        selectedAddons={selectedAddons}
        onToggleAddon={toggleAddon}
        onHoldSeatsClick={openSeatHoldModal}
      />

      {/* 10. Package Inclusions & Exclusions */}
      <InclusionsExclusionsSection />

      {/* 11. Departure Dates */}
      <DepartureDatesSection
        selectedDate={selectedDate}
        onSelectDate={setSelectedDate}
        onHoldSeatsClick={openSeatHoldModal}
      />

      {/* 12. Why Book With Travel Dash */}
      <WhyBookSection onHoldSeatsClick={openSeatHoldModal} />

      {/* 13. Frequently Asked Questions */}
      <FaqSection />

      {/* 14. Final CTA */}
      <FinalCtaSection onHoldSeatsClick={openSeatHoldModal} />

      {/* 15. Premium Footer */}
      <Footer />

      {/* Floating WhatsApp & Mobile Sticky Bar */}
      <FloatingActionBar onHoldSeatsClick={openSeatHoldModal} />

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
