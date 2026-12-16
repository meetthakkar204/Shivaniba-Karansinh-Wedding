import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, CalendarHeart } from 'lucide-react';
import {
  COUPLE_INFO,
  SACRED_VERSE_LINES,
  TOP_MANTRAS,
} from '../data/weddingData';
import {
  JharokhaArchAccent,
  MandalaWatermark,
  RoyalDivider,
  SacredKalashEmblem,
} from './RoyalOrnaments';
import { CountdownTimer } from './CountdownTimer';

interface HeroSectionProps {
  hasEntered: boolean;
}

const EASE_ROYAL: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const HeroSection: React.FC<HeroSectionProps> = ({ hasEntered }) => {
  const entrance = (delay: number) => ({
    initial: { opacity: 0, y: 24, scale: 0.985 },
    animate: hasEntered
      ? { opacity: 1, y: 0, scale: 1 }
      : { opacity: 0, y: 24, scale: 0.985 },
    transition: { duration: 0.72, delay, ease: EASE_ROYAL },
  });

  return (
    <section
      id="mangal-prarambh"
      className="relative overflow-hidden pt-8 pb-16 sm:pt-12 sm:pb-22 px-4 text-center"
    >
      {/* Luminous rotating Mandala watermark behind Hero */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[540px] h-[540px] sm:w-[760px] sm:h-[760px] opacity-25 pointer-events-none">
        <MandalaWatermark className="w-full h-full" />
      </div>

      {/* Soft warm radial aura without any rectangular card edge */}
      <div
        className="pointer-events-none absolute top-24 left-1/2 -translate-x-1/2 w-[92%] max-w-3xl h-[540px] rounded-full bg-[radial-gradient(circle,rgba(255,252,244,0.92)_0%,rgba(253,248,240,0.45)_55%,transparent_100%)] blur-xl"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-3xl mx-auto">
        {/* Top Sacred Mantras Strip */}
        <motion.div
          {...entrance(0.22)}
          className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 mb-7 text-center"
        >
          {TOP_MANTRAS.map((mantra, idx) => (
            <React.Fragment key={mantra}>
              <span
                className={`font-royal font-semibold tracking-wide ${
                  idx === 0
                    ? 'text-[#7A1C1C] text-base sm:text-lg'
                    : 'text-[#8C5B12] text-sm sm:text-base'
                }`}
              >
                {mantra}
              </span>
              {idx < TOP_MANTRAS.length - 1 && (
                <span className="text-[#C59B27] text-xs" aria-hidden="true">
                  ✦
                </span>
              )}
            </React.Fragment>
          ))}
        </motion.div>

        <motion.div {...entrance(0.32)}>
          <SacredKalashEmblem />
        </motion.div>

        {/* Sacred Verse (પ્રાર્થના) — Open editorial lines with delicate top/bottom hairlines */}
        <motion.blockquote
          {...entrance(0.42)}
          className="mt-5 max-w-lg mx-auto py-3.5 px-4 border-y border-[#C59B27]/45"
        >
          <p className="font-royal italic text-sm sm:text-base md:text-lg text-[#7A1C1C] leading-relaxed font-semibold">
            "{SACRED_VERSE_LINES[0]}
            <br />
            {SACRED_VERSE_LINES[1]}"
          </p>
        </motion.blockquote>

        {/* Rajputana Jharokha Arch + Subtitle */}
        <motion.div {...entrance(0.52)} className="mt-8">
          <JharokhaArchAccent />
          <div className="inline-flex items-center gap-2 text-[#8C5B12] text-xs sm:text-sm font-bold tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#C59B27]" />
            <span>શુભ લગ્ન નિમંત્રણ</span>
            <Sparkles className="w-3.5 h-3.5 text-[#C59B27]" />
          </div>
        </motion.div>

        {/* Bride & Groom Grand Calligraphy Title */}
        <motion.div {...entrance(0.62)} className="space-y-4 sm:space-y-5 py-2">
          <div>
            <h1 className="font-royal text-4xl sm:text-6xl md:text-7xl font-bold text-[#7A1C1C] tracking-tight drop-shadow-[0_2px_10px_rgba(122,28,28,0.12)]">
              {COUPLE_INFO.brideName}
            </h1>
            <p className="mt-1.5 text-sm sm:text-base font-medium text-[#2B1E1A]/80 italic">
              {COUPLE_INFO.brideDegree}
            </p>
          </div>

          <div className="flex items-center justify-center gap-4 py-1">
            <span className="h-[1px] w-16 sm:w-28 bg-gradient-to-r from-transparent to-[#C59B27]" />
            <span className="px-6 py-1.5 rounded-full bg-gradient-to-b from-[#8A2222] to-[#6B1515] text-[#FDF8F0] font-royal text-lg sm:text-xl font-bold shadow-md border border-[#C59B27]">
              {COUPLE_INFO.connector}
            </span>
            <span className="h-[1px] w-16 sm:w-28 bg-gradient-to-l from-transparent to-[#C59B27]" />
          </div>

          <div>
            <h2 className="font-royal text-4xl sm:text-6xl md:text-7xl font-bold text-[#7A1C1C] tracking-tight drop-shadow-[0_2px_10px_rgba(122,28,28,0.12)]">
              {COUPLE_INFO.groomName}
            </h2>
            <p className="mt-1.5 text-sm sm:text-base font-medium text-[#2B1E1A]/80 italic">
              {COUPLE_INFO.groomDegree}
            </p>
          </div>
        </motion.div>

        {/* Wedding Date Highlight Pill with GPU gold shimmer */}
        <motion.div {...entrance(0.72)} className="mt-8 flex justify-center">
          <div className="relative overflow-hidden inline-flex items-center gap-2.5 px-7 py-2.5 rounded-full bg-gradient-to-r from-[#7A1C1C] via-[#922424] to-[#7A1C1C] text-[#FDF8F0] border-2 border-[#C59B27] shadow-lg">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-[#E6CB78]/35 to-transparent animate-gold-sweep"
            />
            <CalendarHeart className="relative z-10 w-4 h-4 sm:w-5 sm:h-5 text-[#E6CB78]" />
            <span className="relative z-10 font-royal text-base sm:text-lg font-bold tracking-wide">
              {COUPLE_INFO.weddingDateHighlight}
            </span>
          </div>
        </motion.div>

        {/* Open Editorial Countdown Timer */}
        <motion.div {...entrance(0.82)}>
          <CountdownTimer />
        </motion.div>

        <RoyalDivider className="mt-12 mb-0" />
      </div>
    </section>
  );
};
