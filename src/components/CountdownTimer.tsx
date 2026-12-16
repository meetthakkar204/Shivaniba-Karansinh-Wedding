import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  COUPLE_INFO,
  WEDDING_TARGET_ISO,
  formatGujaratiTwoDigits,
  toGujaratiDigits,
} from '../data/weddingData';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
}

function calculateTimeLeft(): TimeLeft {
  const targetMs = new Date(WEDDING_TARGET_ISO).getTime();
  const nowMs = Date.now();
  const diff = targetMs - nowMs;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isComplete: true };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, isComplete: false };
}

export const CountdownTimer: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => calculateTimeLeft());

  useEffect(() => {
    const timerId = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => window.clearInterval(timerId);
  }, []);

  const units = [
    { label: 'દિવસ', value: toGujaratiDigits(timeLeft.days) },
    { label: 'કલાક', value: formatGujaratiTwoDigits(timeLeft.hours) },
    { label: 'મિનિટ', value: formatGujaratiTwoDigits(timeLeft.minutes) },
    { label: 'સેકન્ડ', value: formatGujaratiTwoDigits(timeLeft.seconds) },
  ];

  return (
    <div className="mt-10 w-full max-w-xl mx-auto">
      <p className="text-xs sm:text-sm tracking-wide text-[#8C5B12] font-semibold mb-4">
        ॥ શુભ લગ્ન ઘડિયાળ — {COUPLE_INFO.countdownCaption} ॥
      </p>

      {timeLeft.isComplete ? (
        <div className="py-4 px-6 border-y border-[#C59B27]/60">
          <p className="font-royal text-lg sm:text-xl font-bold text-[#7A1C1C]">
            શુભ લગ્ન મંગલ પ્રસંગે આપનું હાર્દિક સ્વાગત છે!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-4 divide-x divide-[#C59B27]/45 border-y border-[#C59B27]/45 py-4 sm:py-5 bg-gradient-to-r from-transparent via-[#FFFDF8]/65 to-transparent">
          {units.map((unit) => (
            <div key={unit.label} className="px-2 flex flex-col items-center justify-center">
              <div className="relative h-9 sm:h-12 flex items-center justify-center overflow-hidden">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={unit.value}
                    initial={{ y: 12, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -12, opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    style={{ willChange: 'transform, opacity' }}
                    className="font-royal text-3xl sm:text-5xl font-bold text-[#7A1C1C] leading-none tabular-nums"
                  >
                    {unit.value}
                  </motion.span>
                </AnimatePresence>
              </div>
              <span className="mt-2 text-xs sm:text-sm font-semibold text-[#2B1E1A]/80">
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
