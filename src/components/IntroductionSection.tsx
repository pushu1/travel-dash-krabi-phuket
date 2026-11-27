'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Heart, Compass, Plane, Hotel, Sparkles } from 'lucide-react';

interface IntroductionSectionProps {
  onExploreClick?: () => void;
}

function AnimatedCounter({
  target,
  prefix = '',
  suffix = '',
}: {
  target: number;
  prefix?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 900;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {prefix}
      {value.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}

export default function IntroductionSection({ onExploreClick }: IntroductionSectionProps) {
  const handleClick = () => {
    if (onExploreClick) {
      onExploreClick();
    } else {
      document.querySelector('#highlights')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const stats = [
    { label: 'Nights / 5 Days', value: 4, suffix: 'N / 5D', icon: Compass },
    { label: 'Andaman Destinations', value: 2, suffix: ' Islands', icon: Sparkles },
    { label: '4-Star Resort Stays', value: 4, suffix: '-Star', icon: Hotel },
    { label: 'Seat Hold Token', value: 500, prefix: '₹', icon: Plane },
  ];

  return (
    <section className="py-20 sm:py-28 bg-gradient-to-b from-[#041524] via-[#061E31] to-[#041524] relative overflow-hidden">
      {/* Decorative Ambient Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[340px] bg-[#14B8A6]/10 blur-[140px] pointer-events-none" />
      <div className="absolute top-1/4 right-8 w-72 h-72 bg-[#D4AF37]/10 blur-[110px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Animated Highlights Counter Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mb-14">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="p-5 rounded-2xl glass-panel-turquoise text-center hover:border-[#D4AF37]/45 transition-all"
              >
                <div className="w-9 h-9 rounded-xl bg-[#14B8A6]/15 border border-[#2DD4BF]/30 flex items-center justify-center mx-auto mb-2.5 text-[#2DD4BF]">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="text-2xl sm:text-3xl font-black text-[#E8CC70] font-serif">
                  <AnimatedCounter
                    target={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                  />
                </div>
                <div className="text-[11px] sm:text-xs text-[#FAF6EE]/75 font-medium mt-1">
                  {stat.label}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Introduction Narrative */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mx-auto text-center space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[#2DD4BF] text-xs font-bold uppercase tracking-widest">
            <Heart className="w-3.5 h-3.5 fill-[#2DD4BF] text-[#2DD4BF]" />
            <span>KRABI + PHUKET ESCAPE</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight font-serif leading-[1.16]">
            Your Thailand Escape Starts with{' '}
            <span className="gold-gradient-text">Krabi and Phuket</span>
          </h2>

          <div className="max-w-3xl mx-auto space-y-4 text-[#FAF6EE]/85 text-sm sm:text-lg leading-relaxed font-light">
            <p>
              Imagine exploring beautiful tropical islands, relaxing on stunning beaches, enjoying scenic boat rides and discovering the charm of Thailand with your favourite travel companion.
            </p>
            <p>
              This 4-night, 5-day Thailand package brings together two amazing destinations. Start your journey in Krabi, known for its limestone cliffs and island scenery, and continue to Phuket for beautiful beaches, sightseeing and memorable evenings.
            </p>

            <div className="p-6 rounded-3xl bg-gradient-to-r from-[#0A2B45] via-[#0E3A5C]/80 to-[#0A2B45] border border-[#14B8A6]/35 text-white shadow-xl my-4">
              <p className="text-sm sm:text-base font-normal leading-relaxed text-[#FAF6EE]">
                With flights from Delhi, comfortable 4-star hotel stays, sightseeing tours and transfers included, you can focus on enjoying the journey together.
              </p>
              <p className="mt-2 text-base sm:text-lg font-bold font-serif text-[#E8CC70]">
                Your next Thailand memory is waiting!
              </p>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={handleClick}
              className="turquoise-luxury-btn text-white font-extrabold text-xs sm:text-sm px-8 py-4 rounded-xl inline-flex items-center gap-2.5 shadow-xl tracking-wider uppercase"
            >
              <span>EXPLORE PACKAGE HIGHLIGHTS</span>
              <ArrowRight className="w-4 h-4 stroke-[3]" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
