import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { COUPLE_INFO } from '../data/weddingData';
import { MandalaWatermark, SacredKalashEmblem } from './RoyalOrnaments';

interface EntryCurtainProps {
  isOpen: boolean;
  onOpen: () => void;
}

const EASE_ROYAL: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Royal Rajputana Palace Gate entry curtain with a circular Mandala crest (zero boxy card).
 * Uses strictly GPU-composited transform & opacity for 120fps smoothness.
 */
export const EntryCurtain: React.FC<EntryCurtainProps> = ({ isOpen, onOpen }) => {
  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="entry-curtain"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, delay: 0.65, ease: 'easeOut' } }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden select-none"
          role="dialog"
          aria-modal="true"
          aria-label="શુભ લગ્ન નિમંત્રણ પ્રવેશ દ્વાર"
        >
          {/* Left Royal Palace Door */}
          <motion.div
            initial={{ x: '0%' }}
            exit={{
              x: '-102%',
              transition: { duration: 1.05, ease: EASE_ROYAL },
            }}
            style={{ willChange: 'transform' }}
            className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-br from-[#6A1313] via-[#7A1C1C] to-[#470B0B] border-r-2 border-[#C59B27] shadow-[inset_-24px_0_48px_rgba(0,0,0,0.38)] overflow-hidden"
          >
            <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-[380px] h-[380px] sm:w-[560px] sm:h-[560px] opacity-25 pointer-events-none">
              <MandalaWatermark className="w-full h-full" />
            </div>
          </motion.div>

          {/* Right Royal Palace Door */}
          <motion.div
            initial={{ x: '0%' }}
            exit={{
              x: '102%',
              transition: { duration: 1.05, ease: EASE_ROYAL },
            }}
            style={{ willChange: 'transform' }}
            className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-bl from-[#6A1313] via-[#7A1C1C] to-[#470B0B] border-l-2 border-[#C59B27] shadow-[inset_24px_0_48px_rgba(0,0,0,0.38)] overflow-hidden"
          >
            <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-[380px] h-[380px] sm:w-[560px] sm:h-[560px] opacity-25 pointer-events-none">
              <MandalaWatermark className="w-full h-full" />
            </div>
          </motion.div>

          {/* Center Circular Royal Kankotri Medallion */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{
              opacity: 1,
              scale: 1,
              transition: { duration: 0.72, ease: EASE_ROYAL },
            }}
            exit={{
              opacity: 0,
              scale: 1.15,
              transition: { duration: 0.45, ease: 'easeInOut' },
            }}
            style={{ willChange: 'transform, opacity' }}
            className="relative z-10 w-[min(90vw,410px)] aspect-square rounded-full border-2 border-[#C59B27] bg-[radial-gradient(circle_at_50%_35%,#FFFDF9_0%,#FDF8F0_62%,#F3E1C0_100%)] flex flex-col items-center justify-center px-6 py-6 text-center shadow-[0_28px_72px_rgba(0,0,0,0.58),0_0_0_8px_rgba(197,155,39,0.2)]"
          >
            {/* Inner Concentric Gold Rings */}
            <div
              className="pointer-events-none absolute inset-3 rounded-full border border-[#C59B27]/65"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-5 rounded-full border border-dashed border-[#7A1C1C]/25"
              aria-hidden="true"
            />

            <div className="relative z-10 flex flex-col items-center">
              <p className="font-royal text-xs sm:text-sm font-bold text-[#7A1C1C] tracking-wide mb-1">
                ॥ શ્રી ગણેશાય નમઃ ॥
              </p>

              <div className="scale-90 sm:scale-95 -my-1">
                <SacredKalashEmblem />
              </div>

              <h1 className="mt-1 font-royal text-xl sm:text-2xl font-bold text-[#7A1C1C] leading-tight">
                {COUPLE_INFO.brideName}
                <span className="mx-2 text-sm sm:text-base text-[#9B7716] font-semibold">
                  {COUPLE_INFO.connector}
                </span>
                {COUPLE_INFO.groomName}
              </h1>

              <p className="mt-1.5 text-xs sm:text-sm font-semibold text-[#2B1E1A]/80">
                {COUPLE_INFO.weddingDateHighlight}
              </p>

              <motion.button
                type="button"
                onClick={onOpen}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative mt-4 inline-flex items-center justify-center gap-2 px-6 py-2.5 sm:px-7 sm:py-3 rounded-full bg-gradient-to-r from-[#7A1C1C] via-[#932222] to-[#7A1C1C] text-[#FDF8F0] font-royal text-sm sm:text-base font-bold border-2 border-[#C59B27] shadow-[0_10px_28px_-6px_rgba(122,28,28,0.55)] cursor-pointer overflow-hidden group"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-[#E6CB78]/35 to-transparent"
                />
                <Sparkles className="w-4 h-4 text-[#E6CB78]" />
                <span>શુભ નિમંત્રણ ખોલો</span>
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
