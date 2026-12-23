'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { User, Calendar, Users, ArrowRight, Loader2, Sparkles, CheckCircle2 } from 'lucide-react';
import { DEPARTURE_DATES, TRAVELLING_WITH_OPTIONS, ADDONS, PACKAGE_INFO } from '@/data/packageData';
import { trackLeadConversion } from '@/lib/tracking';

interface HeroEnquiryFormProps {
  id?: string;
  className?: string;
  selectedDate?: string;
  onDateChange?: (date: string) => void;
  selectedAddons?: string[];
}

export default function HeroEnquiryForm({
  id = 'enquiry-form',
  className = '',
  selectedDate,
  onDateChange,
  selectedAddons = [],
}: HeroEnquiryFormProps) {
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
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [apiErrorMessage, setApiErrorMessage] = useState('');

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

    if (!formData.travellingWith) {
      newErrors.travellingWith = 'Please select who you are travelling with.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleDateSelection = (dateValue: string) => {
    setFormData((prev) => ({ ...prev, preferredDepartureDate: dateValue }));
    if (onDateChange) onDateChange(dateValue);
    if (errors.preferredDepartureDate) {
      setErrors((prev) => ({ ...prev, preferredDepartureDate: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmittingRef.current || submitSuccess) return;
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
          source: 'Landing Page Booking Form',
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Failed to submit enquiry.');
      }

      // Preserve enquiry summary locally before redirecting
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
          // Ignore storage quota errors
        }
      }

      // Fire Google Ads conversion ONLY after confirmed backend submission (deduplicated by leadId)
      trackLeadConversion({
        leadId: result.leadId,
        value: totalEstimatedPrice,
        departureDate: formData.preferredDepartureDate,
        travellingWith: formData.travellingWith,
        source: 'Landing Page Booking Form',
      });

      setSubmitSuccess(true);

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

      const targetUrl = result.redirectUrl || `/thank-you-thailand?${fallbackParams.toString()}`;
      setTimeout(() => {
        router.push(targetUrl);
      }, 350);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Something went wrong. Please WhatsApp +91 90577 06333.';
      setApiErrorMessage(message);
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <div
      id={id}
      className={`relative rounded-3xl p-5 sm:p-7 bg-[#041524]/88 border border-[#14B8A6]/35 shadow-[0_24px_60px_rgba(2,12,20,0.9)] backdrop-blur-2xl ${className}`}
    >
      {/* Subtle decorative glow */}
      <div className="absolute -top-6 -right-6 w-32 h-32 bg-[#14B8A6]/15 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute -bottom-6 -left-6 w-28 h-28 bg-[#D4AF37]/10 rounded-full blur-2xl pointer-events-none" />

      {/* Top Seat-Hold Badge */}
      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#E8CC70] text-[11px] font-bold tracking-wider uppercase mb-3">
        <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
        <span>Hold Your Seats for Just ₹500!</span>
      </div>

      <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight font-serif mb-1 leading-snug">
        Plan Your Thailand Getaway
      </h3>
      <p className="text-xs text-[#FAF6EE]/75 mb-4 leading-relaxed">
        Share your details and our travel team will contact you with package information and availability.
      </p>

      {apiErrorMessage && (
        <div role="alert" className="mb-4 p-3 rounded-xl bg-red-950/85 border border-red-500/50 text-red-200 text-xs">
          {apiErrorMessage}
        </div>
      )}

      {submitSuccess && (
        <div className="mb-4 p-3 rounded-xl bg-emerald-950/85 border border-emerald-500/50 text-emerald-200 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>Enquiry received! Redirecting to your confirmation summary...</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
        {/* Full Name */}
        <div>
          <label htmlFor="hero-fullName" className="block text-[11px] font-semibold text-[#FAF6EE] uppercase tracking-wider mb-1">
            Full Name <span className="text-[#D4AF37]">*</span>
          </label>
          <div className="relative">
            <User className="w-4 h-4 text-[#2DD4BF]/80 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="hero-fullName"
              type="text"
              name="fullName"
              required
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={(e) => {
                setFormData({ ...formData, fullName: e.target.value });
                if (errors.fullName) setErrors({ ...errors, fullName: '' });
              }}
              className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[#020C14]/75 border ${
                errors.fullName ? 'border-red-500' : 'border-white/15 focus:border-[#14B8A6]'
              } text-white placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-[#14B8A6]/40 transition-all`}
            />
          </div>
          {errors.fullName && <p className="mt-1 text-[11px] text-red-400">{errors.fullName}</p>}
        </div>

        {/* WhatsApp Number */}
        <div>
          <label htmlFor="hero-whatsapp" className="block text-[11px] font-semibold text-[#FAF6EE] uppercase tracking-wider mb-1">
            WhatsApp Number <span className="text-[#D4AF37]">*</span>
          </label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-[#D4AF37] pr-2 border-r border-white/15">
              +91
            </span>
            <input
              id="hero-whatsapp"
              type="tel"
              name="whatsappNumber"
              required
              inputMode="numeric"
              placeholder="98765 43210"
              maxLength={14}
              value={formData.whatsappNumber}
              onChange={(e) => {
                setFormData({ ...formData, whatsappNumber: e.target.value });
                if (errors.whatsappNumber) setErrors({ ...errors, whatsappNumber: '' });
              }}
              className={`w-full pl-14 pr-3.5 py-2.5 rounded-xl bg-[#020C14]/75 border ${
                errors.whatsappNumber ? 'border-red-500' : 'border-white/15 focus:border-[#14B8A6]'
              } text-white placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-[#14B8A6]/40 transition-all`}
            />
          </div>
          {errors.whatsappNumber && <p className="mt-1 text-[11px] text-red-400">{errors.whatsappNumber}</p>}
        </div>

        {/* Preferred Travel Date */}
        <div>
          <label htmlFor="hero-date" className="block text-[11px] font-semibold text-[#FAF6EE] uppercase tracking-wider mb-1 flex items-center justify-between">
            <span>Preferred Travel Date <span className="text-[#D4AF37]">*</span></span>
            <span className="text-[10px] text-[#2DD4BF] font-normal">4 departure batches</span>
          </label>
          <div className="relative">
            <Calendar className="w-4 h-4 text-[#2DD4BF]/80 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              id="hero-date"
              name="preferredDepartureDate"
              value={formData.preferredDepartureDate}
              onChange={(e) => handleDateSelection(e.target.value)}
              className="w-full pl-10 pr-8 py-2.5 rounded-xl bg-[#020C14]/85 border border-white/15 text-white text-xs sm:text-sm focus:outline-none focus:border-[#14B8A6] transition-all appearance-none cursor-pointer"
            >
              {DEPARTURE_DATES.map((dep) => (
                <option key={dep.id} value={dep.date} className="bg-[#041524] text-white">
                  {dep.date} — {dep.description}
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-slate-400 text-xs">
              ▼
            </div>
          </div>

          <div className="mt-2 grid grid-cols-4 gap-1.5">
            {DEPARTURE_DATES.map((dep) => (
              <button
                key={dep.id}
                type="button"
                onClick={() => handleDateSelection(dep.date)}
                className={`text-[10px] px-1.5 py-1.5 rounded-lg border transition-all text-center truncate ${
                  formData.preferredDepartureDate === dep.date
                    ? 'bg-[#D4AF37] text-[#041524] font-extrabold border-[#D4AF37] shadow-sm'
                    : 'bg-white/5 text-[#FAF6EE]/80 border-white/10 hover:border-[#14B8A6]/50'
                }`}
              >
                {dep.date}
              </button>
            ))}
          </div>
        </div>

        {/* Travelling With */}
        <div>
          <span className="block text-[11px] font-semibold text-[#FAF6EE] uppercase tracking-wider mb-1">
            Travelling With <span className="text-[#D4AF37]">*</span>
          </span>
          <div className="grid grid-cols-2 gap-1.5">
            {TRAVELLING_WITH_OPTIONS.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setFormData({ ...formData, travellingWith: option })}
                className={`py-2 px-2.5 rounded-xl text-[11px] font-medium border text-left flex items-center gap-1.5 transition-all ${
                  formData.travellingWith === option
                    ? 'bg-[#14B8A6]/20 border-[#2DD4BF] text-[#2DD4BF] font-bold shadow-inner'
                    : 'bg-white/5 border-white/10 text-[#FAF6EE]/75 hover:border-white/25'
                }`}
              >
                <span
                  className={`w-3 h-3 rounded-full border flex items-center justify-center shrink-0 ${
                    formData.travellingWith === option ? 'border-[#2DD4BF] bg-[#2DD4BF]' : 'border-slate-500'
                  }`}
                >
                  {formData.travellingWith === option && (
                    <span className="w-1 h-1 rounded-full bg-[#041524]" />
                  )}
                </span>
                <span className="truncate">{option}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Number of Travellers */}
        <div>
          <label htmlFor="hero-travellers" className="block text-[11px] font-semibold text-[#FAF6EE] uppercase tracking-wider mb-1 flex items-center justify-between">
            <span>Number of Travellers</span>
            <span className="text-[10px] text-[#2DD4BF] font-bold">Twin Sharing Package</span>
          </label>
          <div className="relative">
            <Users className="w-4 h-4 text-[#2DD4BF]/80 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="hero-travellers"
              type="text"
              readOnly
              value={formData.numberOfTravellers}
              className="w-full pl-10 pr-28 py-2.5 rounded-xl bg-[#020C14]/75 border border-white/15 text-white text-xs sm:text-sm cursor-default select-none focus:outline-none"
            />
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-[11px] text-[#E8CC70] font-extrabold">
              ₹{totalEstimatedPrice.toLocaleString('en-IN')} Total
            </div>
          </div>
          {selectedAddons.length > 0 && (
            <p className="mt-1 text-[10px] text-[#2DD4BF]">
              Includes {selectedAddons.length} selected optional add-on{selectedAddons.length > 1 ? 's' : ''} (+₹{addonsTotal.toLocaleString('en-IN')})
            </p>
          )}
        </div>

        {/* Submit Button */}
        <div className="pt-1.5">
          <button
            type="submit"
            disabled={isSubmitting || submitSuccess}
            className="w-full gold-luxury-btn text-[#041524] font-black text-xs sm:text-sm py-3.5 px-5 rounded-xl flex items-center justify-center gap-2 shadow-2xl tracking-wider uppercase transition-all disabled:opacity-75"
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

        <p className="text-[11px] text-[#FAF6EE]/70 text-center leading-normal pt-0.5">
          <strong className="text-[#E8CC70]">Hold Your Seats for Just ₹500!</strong> Availability and seat-hold terms will be confirmed by our travel team on WhatsApp.
        </p>
      </form>
    </div>
  );
}
