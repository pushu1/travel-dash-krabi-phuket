'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Plus, Check, Sparkles, ArrowRight, Info } from 'lucide-react';
import { ADDONS } from '@/data/packageData';

interface AddonExperiencesSectionProps {
  selectedAddons: string[];
  onToggleAddon: (id: string) => void;
  onHoldSeatsClick?: () => void;
}

export default function AddonExperiencesSection({
  selectedAddons,
  onToggleAddon,
  onHoldSeatsClick,
}: AddonExperiencesSectionProps) {
  const addonTotal = selectedAddons.reduce((sum, id) => {
    const addon = ADDONS.find((a) => a.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  const handleProceed = () => {
    if (onHoldSeatsClick) {
      onHoldSeatsClick();
    } else {
      const el = document.querySelector('#enquiry-form');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="addons"
      className="py-20 sm:py-28 bg-gradient-to-b from-[#041524] via-[#061E31] to-[#041524] relative"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#E8CC70] text-xs font-bold uppercase tracking-wider mb-3">
            <span>OPTIONAL ADD-ONS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight font-serif mb-4 leading-tight">
            Make Your Thailand Experience{' '}
            <span className="gold-gradient-text">Even Better</span>
          </h2>
          <p className="text-sm sm:text-base text-[#FAF6EE]/80 leading-relaxed font-light">
            Enhance your trip with these optional experiences and travel add-ons.
          </p>
        </div>

        {/* 2 Add-on Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {ADDONS.map((addon, index) => {
            const isSelected = selectedAddons.includes(addon.id);

            return (
              <motion.div
                key={addon.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                onClick={() => onToggleAddon(addon.id)}
                className={`rounded-3xl overflow-hidden border transition-all duration-300 flex flex-col justify-between cursor-pointer group ${
                  isSelected
                    ? 'bg-[#0A2B45] border-[#D4AF37] ring-2 ring-[#D4AF37]/40 shadow-2xl'
                    : 'bg-[#061E31]/90 border-white/10 hover:border-[#2DD4BF]/45 shadow-xl'
                }`}
              >
                {/* Photo & Badges */}
                <div className="relative h-56 w-full overflow-hidden">
                  <div
                    className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url('${addon.image}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#061E31] via-[#041524]/40 to-black/25" />

                  {addon.offerBadge ? (
                    <div className="absolute top-4 left-4 px-3.5 py-1 rounded-full bg-[#D4AF37] text-[#041524] text-[11px] font-black uppercase tracking-wider shadow-lg">
                      {addon.offerBadge}
                    </div>
                  ) : addon.badge ? (
                    <div className="absolute top-4 left-4 px-3.5 py-1 rounded-full bg-[#14B8A6] text-[#041524] text-[11px] font-black uppercase tracking-wider shadow-lg">
                      {addon.badge}
                    </div>
                  ) : null}

                  <div className="absolute top-4 right-4">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center transition-all shadow-md ${
                        isSelected
                          ? 'bg-[#D4AF37] text-[#041524] scale-110'
                          : 'bg-[#020C14]/85 text-white border border-white/25'
                      }`}
                    >
                      {isSelected ? <Check className="w-4 h-4 stroke-[3]" /> : <Plus className="w-4 h-4" />}
                    </div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <h3 className="font-bold text-white text-xl font-serif group-hover:text-[#E8CC70] transition-colors">
                        {addon.name}
                      </h3>
                      {addon.offerBadge && (
                        <span className="text-[11px] font-extrabold text-[#2DD4BF] bg-[#14B8A6]/15 border border-[#2DD4BF]/35 px-2.5 py-0.5 rounded-full shrink-0">
                          {addon.offerBadge}
                        </span>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm text-[#FAF6EE]/80 leading-relaxed font-light">
                      {addon.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase text-[#FAF6EE]/60 block font-semibold">
                        Add-on Price
                      </span>
                      <span className="text-2xl font-black text-[#E8CC70] font-serif">
                        {addon.priceLabel}
                      </span>
                    </div>

                    <button
                      type="button"
                      className={`text-xs font-bold px-4 py-2.5 rounded-xl border transition-all ${
                        isSelected
                          ? 'bg-[#D4AF37] text-[#041524] border-[#D4AF37] font-black'
                          : 'bg-white/5 text-white border-white/15 hover:border-[#2DD4BF]/50'
                      }`}
                    >
                      {isSelected ? 'Added to Enquiry ✓' : '+ Select Add-on'}
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Live Selection Summary Bar */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 max-w-4xl mx-auto p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#061E31] via-[#0A2B45] to-[#061E31] border border-[#14B8A6]/35 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-2xl"
        >
          <div className="space-y-1 text-center lg:text-left">
            <div className="text-xs font-bold text-[#2DD4BF] uppercase tracking-wider flex items-center justify-center lg:justify-start gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>PERSONALIZE YOUR TRIP</span>
            </div>
            <h4 className="text-lg sm:text-xl font-bold text-white font-serif">
              {selectedAddons.length > 0
                ? `${selectedAddons.length} Optional Add-on${selectedAddons.length > 1 ? 's' : ''} Included in Your Enquiry`
                : 'Select optional add-ons above to include in your enquiry'}
            </h4>
            <p className="text-xs text-[#FAF6EE]/70 font-light flex items-center justify-center lg:justify-start gap-1.5">
              <Info className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
              <span>Add-on prices and offer conditions should be confirmed at the time of booking.</span>
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
            {selectedAddons.length > 0 && (
              <div className="text-center sm:text-right px-3">
                <span className="text-[10px] uppercase tracking-wider text-[#FAF6EE]/65 block font-bold">
                  Add-ons Total
                </span>
                <span className="text-2xl font-black text-[#E8CC70] font-serif">
                  +₹{addonTotal.toLocaleString('en-IN')}
                </span>
              </div>
            )}

            <button
              type="button"
              onClick={handleProceed}
              className="w-full sm:w-auto gold-luxury-btn text-[#041524] font-black text-xs sm:text-sm px-7 py-4 rounded-xl flex items-center justify-center gap-2 shadow-xl tracking-wider uppercase shrink-0"
            >
              <span>RESERVE MY SEATS</span>
              <ArrowRight className="w-4 h-4 stroke-[3]" />
            </button>
          </div>
        </motion.div>

        <p className="mt-4 text-center text-xs text-[#E8CC70] font-semibold">
          Hold Your Seats for Just ₹500! Selected add-ons will be confirmed with our travel team.
        </p>
      </div>
    </section>
  );
}
