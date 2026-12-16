import React from 'react';
import { motion } from 'framer-motion';
import { Feather } from 'lucide-react';
import { TAHUKO_VERSE } from '../data/weddingData';
import { RoyalDivider } from './RoyalOrnaments';

const EASE_ROYAL: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const TahukoSection: React.FC = () => {
  return (
    <section id="tahuko" className="py-10 sm:py-16 px-4">
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: EASE_ROYAL }}
        style={{ willChange: 'transform, opacity' }}
        className="max-w-2xl mx-auto text-center"
      >
        <div className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#7A1C1C] text-[#E6CB78] border border-[#C59B27] mb-3 shadow-sm">
          <Feather className="w-5 h-5" />
        </div>

        <h2 className="font-royal text-2xl sm:text-3xl font-bold text-[#7A1C1C] mb-6">
          {TAHUKO_VERSE.title}
        </h2>

        {/* Open poetic centerpiece framed by subtle antique gold hairlines */}
        <div className="relative py-7 px-4 sm:px-10 border-y border-[#C59B27]/55 bg-[radial-gradient(ellipse_at_center,rgba(255,253,248,0.82)_0%,transparent_80%)]">
          <span
            aria-hidden="true"
            className="block font-royal text-4xl leading-none text-[#C59B27]/60 mb-2"
          >
            ❝
          </span>

          <blockquote className="space-y-2.5 text-base sm:text-xl font-medium italic text-[#2B1E1A] leading-relaxed">
            {TAHUKO_VERSE.lines.map((line, index) => (
              <p key={index}>
                {index === 0
                  ? `"${line}`
                  : index === TAHUKO_VERSE.lines.length - 1
                  ? `${line}"`
                  : line}
              </p>
            ))}
          </blockquote>

          <p className="mt-5 font-royal text-lg sm:text-xl font-bold text-[#7A1C1C]">
            {TAHUKO_VERSE.author}
          </p>
        </div>

        <RoyalDivider className="mt-12 mb-0" />
      </motion.div>
    </section>
  );
};
