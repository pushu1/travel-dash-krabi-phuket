'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { X, User, Calendar, Users, Sparkles, ArrowRight, Loader2 } from 'lucide-react';
import { DEPARTURE_DATES, TRAVELLING_WITH_OPTIONS, ADDONS, PACKAGE_INFO } from '@/data/packageData';
import { trackLeadConversion } from '@/lib/tracking';

interface SeatHoldModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedDate?: string;
  onDateChange?: (date: string) => void;
  selectedAddons?: string[];
}

export default function SeatHoldModal({
  isOpen,
  onClose,
  selectedDate,
  onDateChange,
  selectedAddons = [],
}: SeatHoldModalProps) {
  const router = useRouter();
  const isSubmittingRef = useRef(false);

  const [formData, setFormData] = useState({
    fullName: '',
    whatsappNumber: '',
    preferredDepartureDate: selectedDate || DEPARTURE_DATES[0].date,
    travellingWith: TRAVELLING_WITH_OPTIONS[0],
    numberOfTravellers: '2 Travellers',
  });

  useEffect(() => {
    if (selectedDate) {
      setFormData((prev) => ({ ...prev, preferredDepartureDate: selectedDate }));
    }
  }, [selectedDate]);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiErrorMessage, setApiErrorMessage] = useState('');

  if (!isOpen) return null;

  const addonsTotal = selectedAddons.reduce((sum, addonId) => {
    const found = ADDONS.find((a) => a.id === addonId);
    return sum + (found ? found.price : 0);
  }, 0);
  const totalEstimatedPrice = PACKAGE_INFO.totalPackagePrice + addonsTotal;

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Please enter your full name (minimum 2 characters).';
    }
    const cleanPhone = formData.whatsappNumber.replace(/[^0-9]/g, '');
    if (!cleanPhone || cleanPhone.length < 10) {
      newErrors.whatsappNumber = 'Please enter a valid 10-digit WhatsApp number.';
    }
    if (!formData.preferredDepartureDate) {
      newErrors.preferredDepartureDate = 'Please select your preferred travel date.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmittingRef.current) return;
    setApiErrorMessage('');

    if (!validate()) return;
    isSubmittingRef.current = true;
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: formData.fullName.trim(),
          whatsappNumber: formData.whatsappNumber.trim(),
          preferredDepartureDate: formData.preferredDepartureDate,
          travellingWith: formData.travellingWith,
          numberOfTravellers: formData.numberOfTravellers,
          selectedAddons,
          totalEstimatedPrice,
          source: 'Seat Hold Modal (₹500)',
        }),
      });

      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Failed to submit enquiry.');
      }

      if (typeof window !== 'undefined') {
        try {
          localStorage.setItem(
            'travel_dash_krabi_last_lead',
            JSON.stringify({
              leadId: result.leadId,
              fullName: formData.fullName.trim(),
              whatsappNumber: formData.whatsappNumber.trim(),
              preferredDepartureDate: formData.preferredDepartureDate,
              travellingWith: formData.travellingWith,
              numberOfTravellers: formData.numberOfTravellers,
              selectedAddons,
              totalEstimatedPrice,
              submittedAt: new Date().toISOString(),
            })
          );
        } catch {
          // Ignore storage errors
        }
      }

      // Fire Google Ads conversion ONLY after confirmed backend submission (deduplicated by leadId)
      trackLeadConversion({
        leadId: result.leadId,
        value: totalEstimatedPrice,
        departureDate: formData.preferredDepartureDate,
        travellingWith: formData.travellingWith,
        source: 'Seat Hold Modal (₹500)',
      });

      onClose();

      const fallbackParams = new URLSearchParams({
        leadId: result.leadId,
        name: formData.fullName.trim(),
        date: formData.preferredDepartureDate,
        with: formData.travellingWith,
        travellers: formData.numberOfTravellers,
      });
      if (selectedAddons.length > 0) {
        fallbackParams.set('addons', selectedAddons.join(','));
      }

      router.push(result.redirectUrl || `/thank-you-thailand?${fallbackParams.toString()}`);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Submission failed. Please try again.';
      setApiErrorMessage(message);
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl">
      <div className="relative w-full max-w-lg rounded-3xl bg-gradient-to-b from-[#061E31] via-[#0A2B45] to-[#041524] border-2 border-[#D4AF37]/45 p-6 sm:p-8 shadow-2xl text-white max-h-[92vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl bg-white/10 hover:bg-white/20 text-[#FAF6EE] hover:text-white transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="mb-5 pr-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/35 text-[#E8CC70] text-xs font-bold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Hold Your Seats for Just ₹500!</span>
          </div>
          <h3 className="text-2xl font-bold font-serif text-white">
            Plan Your Thailand Getaway
          </h3>
          <p className="text-xs text-[#FAF6EE]/75 mt-1 font-light">
            4 Nights / 5 Days in Krabi &amp; Phuket • Non-stop Air India Flights • 4-Star Hotels
          </p>
        </div>

        {apiErrorMessage && (
          <div role="alert" className="mb-4 p-3 rounded-xl bg-red-950/85 border border-red-500/50 text-red-200 text-xs">
            {apiErrorMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
          <div>
            <label htmlFor="modal-fullName" className="block text-[11px] font-semibold text-[#FAF6EE] uppercase tracking-wider mb-1">
              Full Name *
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-[#2DD4BF]/80 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="modal-fullName"
                type="text"
                placeholder="Your full name"
                value={formData.fullName}
                onChange={(e) => {
                  setFormData({ ...formData, fullName: e.target.value });
                  if (errors.fullName) setErrors({ ...errors, fullName: '' });
                }}
                className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-[#020C14]/80 border border-white/15 text-white text-xs sm:text-sm focus:outline-none focus:border-[#14B8A6]"
              />
            </div>
            {errors.fullName && <p className="text-[11px] text-red-400 mt-1">{errors.fullName}</p>}
          </div>

          <div>
            <label htmlFor="modal-whatsapp" className="block text-[11px] font-semibold text-[#FAF6EE] uppercase tracking-wider mb-1">
              WhatsApp Number *
            </label>
            <div className="relative">
              <span className="text-[#D4AF37] absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold pr-2 border-r border-white/15">
                +91
              </span>
              <input
                id="modal-whatsapp"
                type="tel"
                inputMode="numeric"
                placeholder="10-digit WhatsApp number"
                maxLength={14}
                value={formData.whatsappNumber}
                onChange={(e) => {
                  setFormData({ ...formData, whatsappNumber: e.target.value });
                  if (errors.whatsappNumber) setErrors({ ...errors, whatsappNumber: '' });
                }}
                className="w-full pl-14 pr-3 py-2.5 rounded-xl bg-[#020C14]/80 border border-white/15 text-white text-xs sm:text-sm focus:outline-none focus:border-[#14B8A6]"
              />
            </div>
            {errors.whatsappNumber && <p className="text-[11px] text-red-400 mt-1">{errors.whatsappNumber}</p>}
          </div>

          <div>
            <label htmlFor="modal-date" className="block text-[11px] font-semibold text-[#FAF6EE] uppercase tracking-wider mb-1">
              Preferred Travel Date *
            </label>
            <div className="relative">
              <Calendar className="w-4 h-4 text-[#2DD4BF]/80 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                id="modal-date"
                value={formData.preferredDepartureDate}
                onChange={(e) => {
                  const val = e.target.value;
                  setFormData({ ...formData, preferredDepartureDate: val });
                  if (onDateChange) onDateChange(val);
                }}
                className="w-full pl-10 py-2.5 pr-4 rounded-xl bg-[#020C14]/90 border border-white/15 text-white text-xs sm:text-sm focus:outline-none focus:border-[#14B8A6]"
              >
                {DEPARTURE_DATES.map((d) => (
                  <option key={d.id} value={d.date} className="bg-[#041524] text-white">
                    {d.date} — {d.description}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <span className="block text-[11px] font-semibold text-[#FAF6EE] uppercase tracking-wider mb-1">
              Travelling With *
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              {TRAVELLING_WITH_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setFormData({ ...formData, travellingWith: opt })}
                  className={`p-2 rounded-xl text-[11px] text-left border transition-all ${
                    formData.travellingWith === opt
                      ? 'bg-[#14B8A6]/20 border-[#2DD4BF] text-[#2DD4BF] font-bold'
                      : 'bg-white/5 border-white/10 text-[#FAF6EE]/75'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#020C14]/80 border border-white/10 flex items-center justify-between text-xs gap-2">
            <span className="text-[#FAF6EE]/75 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-[#2DD4BF]" />
              {formData.numberOfTravellers}
            </span>
            <span className="text-[#E8CC70] font-bold text-right">
              ₹1,01,000 / person (₹{totalEstimatedPrice.toLocaleString('en-IN')} total)
            </span>
          </div>

          <div className="pt-1.5">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full gold-luxury-btn text-[#041524] font-black text-xs sm:text-sm py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-xl tracking-wider uppercase disabled:opacity-75"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#041524]" />
                  <span>Reserving Your Request...</span>
                </>
              ) : (
                <>
                  <span>RESERVE MY SEATS</span>
                  <ArrowRight className="w-4 h-4 stroke-[3]" />
                </>
              )}
            </button>
          </div>

          <p className="text-[11px] text-[#FAF6EE]/70 text-center leading-normal font-light">
            <strong className="text-[#E8CC70]">Hold Your Seats for Just ₹500!</strong> Subject to availability &amp; confirmation by our travel team on WhatsApp.
          </p>
        </form>
      </div>
    </div>
  );
}
