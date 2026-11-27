'use client';

import React, { useEffect, useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  CheckCircle2,
  Sparkles,
  Phone,
  MessageCircle,
  ArrowLeft,
  Compass,
  Loader2,
  Calendar,
  Users,
} from 'lucide-react';
import { PACKAGE_INFO, ADDONS } from '@/data/packageData';

interface LeadSummary {
  name?: string;
  date?: string;
  leadId?: string;
  travellingWith?: string;
  travellers?: string;
  addons?: string[];
}

function ThankYouContent() {
  const searchParams = useSearchParams();
  const [leadInfo, setLeadInfo] = useState<LeadSummary>({});

  useEffect(() => {
    const nameParam = searchParams.get('name');
    const dateParam = searchParams.get('date');
    const leadIdParam = searchParams.get('leadId');
    const withParam = searchParams.get('with');
    const travellersParam = searchParams.get('travellers');
    const addonsParam = searchParams.get('addons');

    if (nameParam || dateParam || leadIdParam) {
      setLeadInfo({
        name: nameParam || undefined,
        date: dateParam || undefined,
        leadId: leadIdParam || undefined,
        travellingWith: withParam || undefined,
        travellers: travellersParam || undefined,
        addons: addonsParam ? addonsParam.split(',').filter(Boolean) : undefined,
      });
      return;
    }

    try {
      const stored = localStorage.getItem('travel_dash_krabi_last_lead');
      if (stored) {
        const parsed = JSON.parse(stored);
        setLeadInfo({
          name: parsed.fullName,
          date: parsed.preferredDepartureDate,
          leadId: parsed.leadId,
          travellingWith: parsed.travellingWith,
          travellers: parsed.numberOfTravellers,
          addons: Array.isArray(parsed.selectedAddons) ? parsed.selectedAddons : undefined,
        });
      }
    } catch {
      // Ignore storage read error
    }
  }, [searchParams]);

  const selectedPackageItems = [
    '2 Nights in Krabi',
    '2 Nights in Phuket',
    'Return Air India flights from Delhi',
    'Phi Phi Island Tour',
    'Krabi 4 Island Tour',
    'Phuket City Tour',
    '4-Star Hotel Stays',
  ];

  const resolvedAddonNames = (leadInfo.addons || [])
    .map((id) => ADDONS.find((a) => a.id === id)?.name || id)
    .filter(Boolean);

  const whatsappDirectMessage = `Hi Travel Dash, I have submitted an enquiry for the Krabi + Phuket 4N/5D package${
    leadInfo.name ? ` (${leadInfo.name})` : ''
  }${leadInfo.date ? ` for ${leadInfo.date}` : ''}${
    leadInfo.travellingWith ? `, travelling with ${leadInfo.travellingWith}` : ''
  }${leadInfo.leadId ? ` [Ref: ${leadInfo.leadId}]` : ''}. Please share availability and ₹500 seat-hold details.`;

  const customizedWhatsappUrl = `https://wa.me/919057706333?text=${encodeURIComponent(
    whatsappDirectMessage
  )}`;

  return (
    <div className="max-w-3xl mx-auto relative z-10 space-y-7">
      {/* Confirmation Header Card */}
      <div className="text-center rounded-3xl bg-gradient-to-b from-[#061E31] via-[#0A2B45] to-[#041524] border-2 border-[#14B8A6]/45 p-7 sm:p-11 shadow-2xl relative overflow-hidden">
        <div className="w-16 h-16 rounded-2xl bg-[#14B8A6]/20 border border-[#2DD4BF]/45 text-[#2DD4BF] flex items-center justify-center mx-auto mb-5 shadow-lg shadow-[#14B8A6]/20">
          <CheckCircle2 className="w-9 h-9 stroke-[2.5]" />
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/35 text-[#E8CC70] text-xs font-bold uppercase tracking-wider mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>TRAVEL DASH • KRABI + PHUKET</span>
        </div>

        <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white font-serif tracking-tight mb-3">
          Thank You! Your Thailand Travel Enquiry Has Been Received.
        </h1>

        {leadInfo.name && (
          <p className="text-[#E8CC70] font-bold text-base sm:text-lg mb-2 font-serif">
            Hello {leadInfo.name},
          </p>
        )}

        <div className="space-y-2.5 text-[#FAF6EE]/85 text-sm sm:text-base leading-relaxed max-w-xl mx-auto font-light">
          <p className="font-medium text-white text-base">
            Your Krabi and Phuket getaway could be closer than you think!
          </p>
          <p>
            We&apos;ve received your details. A Travel Dash representative will contact you shortly on WhatsApp to discuss your preferred travel date, package availability and booking details.
          </p>
        </div>

        {/* Preserved Enquiry Details Badges */}
        {(leadInfo.leadId || leadInfo.date || leadInfo.travellingWith) && (
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 text-xs">
            {leadInfo.leadId && (
              <span className="px-3.5 py-2 rounded-xl bg-[#020C14]/80 border border-white/10 text-[#FAF6EE]/80">
                Reference: <strong className="text-[#E8CC70]">{leadInfo.leadId}</strong>
              </span>
            )}
            {leadInfo.date && (
              <span className="px-3.5 py-2 rounded-xl bg-[#020C14]/80 border border-white/10 text-[#FAF6EE]/80 inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#2DD4BF]" />
                Preferred Date: <strong className="text-white">{leadInfo.date}</strong>
              </span>
            )}
            {leadInfo.travellingWith && (
              <span className="px-3.5 py-2 rounded-xl bg-[#020C14]/80 border border-white/10 text-[#FAF6EE]/80 inline-flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-[#2DD4BF]" />
                <strong className="text-white">{leadInfo.travellingWith}</strong>
                {leadInfo.travellers ? ` (${leadInfo.travellers})` : ''}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Your Selected Package */}
      <div className="rounded-3xl bg-[#061E31]/90 border border-white/10 p-6 sm:p-8 shadow-xl space-y-4">
        <div className="border-b border-white/10 pb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#2DD4BF] block">
              YOUR SELECTED PACKAGE
            </span>
            <h2 className="text-xl font-bold text-white font-serif">
              Krabi + Phuket | 4 Nights / 5 Days
            </h2>
          </div>
          <span className="px-3.5 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-[#E8CC70] text-xs font-bold">
            4 Nights / 5 Days
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          {selectedPackageItems.map((item) => (
            <div
              key={item}
              className="flex items-start gap-2.5 p-3 rounded-2xl bg-white/5 border border-white/5 text-xs sm:text-sm text-white font-light"
            >
              <CheckCircle2 className="w-4 h-4 text-[#2DD4BF] shrink-0 mt-0.5" />
              <span>{item}</span>
            </div>
          ))}
        </div>

        {resolvedAddonNames.length > 0 && (
          <div className="p-3.5 rounded-2xl bg-[#14B8A6]/10 border border-[#2DD4BF]/30 text-xs text-[#FAF6EE]">
            <strong className="text-[#2DD4BF]">Requested Add-ons: </strong>
            {resolvedAddonNames.join(', ')}
          </div>
        )}
      </div>

      {/* Package Pricing Summary */}
      <div className="rounded-3xl bg-gradient-to-r from-[#061E31] to-[#0A2B45] border border-[#D4AF37]/40 p-6 sm:p-8 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <span className="text-xs uppercase tracking-widest text-[#E8CC70] font-bold block mb-1">
              Quoted Package Price
            </span>
            <div className="text-3xl sm:text-4xl font-black text-[#E8CC70] font-serif">
              ₹1,01,000{' '}
              <span className="text-sm sm:text-base text-[#FAF6EE]/80 font-medium">
                per person
              </span>
            </div>
          </div>

          <div className="text-center sm:text-right p-4 rounded-2xl bg-[#020C14]/80 border border-white/10 w-full sm:w-auto">
            <span className="text-xs text-[#FAF6EE]/65 block font-semibold">
              Total for Two Travellers
            </span>
            <span className="text-2xl sm:text-3xl font-black text-white font-serif">
              ₹2,02,000
            </span>
          </div>
        </div>

        <p className="text-xs text-[#FAF6EE]/70 italic text-center sm:text-left border-t border-white/10 pt-3">
          Based on the 23–27 December 2026 itinerary. Other departure dates may have different pricing.
        </p>
      </div>

      {/* Want to Speak with Our Travel Team? */}
      <div className="rounded-3xl bg-gradient-to-b from-[#061E31] to-[#041524] border-2 border-[#D4AF37]/45 p-6 sm:p-10 shadow-2xl text-center space-y-5">
        <span className="inline-block text-xs uppercase font-black tracking-widest text-[#E8CC70]">
          WANT TO SPEAK WITH OUR TRAVEL TEAM?
        </span>
        <h3 className="text-2xl sm:text-3xl font-black text-white font-serif">
          Hold Your Seats for Just ₹500!
        </h3>
        <p className="text-xs sm:text-sm text-[#FAF6EE]/85 max-w-lg mx-auto leading-relaxed font-light">
          Have questions about your preferred date, add-ons or booking process?
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1 max-w-md mx-auto">
          <a
            href={customizedWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="turquoise-luxury-btn py-4 px-4 rounded-xl text-white font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-xl tracking-wider uppercase"
          >
            <MessageCircle className="w-4 h-4 fill-white" />
            <span>CHAT WITH US ON WHATSAPP</span>
          </a>

          <a
            href={PACKAGE_INFO.phoneCallUrl}
            className="py-4 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm border border-white/20 flex items-center justify-center gap-2 transition-all"
          >
            <Phone className="w-4 h-4 text-[#D4AF37]" />
            <span>CALL {PACKAGE_INFO.contactPhone}</span>
          </a>
        </div>

        <div className="pt-2 text-xs text-[#FAF6EE]/75 font-light">
          Call / WhatsApp:{' '}
          <strong className="text-[#E8CC70] text-sm font-bold">{PACKAGE_INFO.contactPhone}</strong>
        </div>
      </div>

      {/* Closing Brand Note */}
      <div className="rounded-3xl bg-[#020C14]/85 border border-white/10 p-6 sm:p-8 text-center space-y-2.5">
        <p className="text-sm sm:text-base text-white font-medium font-serif">
          Thank you for choosing Travel Dash. We look forward to helping you plan your Thailand getaway!
        </p>
        <div className="text-xs font-bold text-[#E8CC70] uppercase tracking-widest">
          TRAVEL DASH • Call / WhatsApp: {PACKAGE_INFO.contactPhone}
        </div>
      </div>
    </div>
  );
}

export default function ThankYouPage() {
  return (
    <main className="min-h-screen bg-[#041524] text-[#FAF6EE] flex flex-col justify-between selection:bg-[#D4AF37] selection:text-[#041524]">
      {/* Top Header */}
      <header className="border-b border-[#14B8A6]/25 bg-[#041524]/95 backdrop-blur-xl py-4 px-4 sm:px-8 sticky top-0 z-30">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#E8CC70] via-[#D4AF37] to-[#14B8A6] p-[1.5px]">
              <div className="w-full h-full bg-[#041524] rounded-[10px] flex items-center justify-center">
                <Compass className="w-4 h-4 text-[#D4AF37]" />
              </div>
            </div>
            <span className="text-lg sm:text-xl font-black tracking-tight text-white font-serif">
              TRAVEL <span className="text-[#D4AF37]">DASH</span>
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <a
              href={PACKAGE_INFO.phoneCallUrl}
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-[#E8CC70] hover:underline"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{PACKAGE_INFO.contactPhone}</span>
            </a>

            <Link
              href="/"
              className="flex items-center gap-1.5 text-xs sm:text-sm text-[#FAF6EE]/85 hover:text-[#E8CC70] font-medium py-1.5 px-3 rounded-lg hover:bg-white/5 transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Package</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden flex-1">
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#14B8A6]/12 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />

        <Suspense
          fallback={
            <div className="max-w-md mx-auto text-center py-20 text-slate-400 flex flex-col items-center gap-3">
              <Loader2 className="w-8 h-8 animate-spin text-[#D4AF37]" />
              <span>Loading your enquiry summary...</span>
            </div>
          }
        >
          <ThankYouContent />
        </Suspense>
      </section>

      {/* Footer */}
      <footer className="py-6 border-t border-white/10 bg-[#020C14] text-center text-xs text-[#FAF6EE]/55">
        <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span>© {new Date().getFullYear()} TRAVEL DASH • Krabi + Phuket 4N/5D Getaway</span>
          <span>Call / WhatsApp: {PACKAGE_INFO.contactPhone}</span>
        </div>
      </footer>
    </main>
  );
}
