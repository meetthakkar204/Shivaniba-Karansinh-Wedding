import React from 'react';
import { motion } from 'framer-motion';
import { HeartHandshake } from 'lucide-react';
import { FORMAL_INVITATION } from '../data/weddingData';
import { RoyalDivider } from './RoyalOrnaments';

const EASE_ROYAL: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const InvitationSection: React.FC = () => {
  return (
    <section id="nimantran" className="py-10 sm:py-16 px-4">
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.14 }}
        transition={{ duration: 0.72, ease: EASE_ROYAL }}
        style={{ willChange: 'transform, opacity' }}
        className="max-w-2xl mx-auto text-center"
      >
        {/* Section Heading */}
        <div className="mb-8">
          <div className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#7A1C1C]/10 border border-[#C59B27]/80 mb-3">
            <HeartHandshake className="w-5 h-5 text-[#7A1C1C]" />
          </div>
          <h2 className="font-royal text-2xl sm:text-4xl font-bold text-[#7A1C1C]">
            ॥ સ્નેહભર્યું નિમંત્રણ ॥
          </h2>
        </div>

        {/* Open Royal Scroll Typography (No outer or inner rectangular boxes) */}
        <div className="relative py-8 sm:py-10 px-3 sm:px-8 border-y border-[#C59B27]/50 bg-[radial-gradient(ellipse_at_center,rgba(255,253,248,0.82)_0%,transparent_80%)]">
          <h3 className="font-royal text-xl sm:text-2xl font-bold text-[#7A1C1C] mb-6">
            {FORMAL_INVITATION.salutation}
          </h3>

          <div className="space-y-6 text-base sm:text-lg leading-loose text-[#2B1E1A]">
            <p>
              સહર્ષ ખુશાલી સાથે જણાવવાનું કે અમારા કુળદેવી{' '}
              <strong className="text-[#7A1C1C] font-bold">
                શ્રી ચામુંડા માતાજી
              </strong>
              ની અસિમ કૃપાથી તેમજ રમાબાના આશીર્વાદથી અને સ્વજનોની લાગણીના સથવારે,
            </p>

            {/* Bride & Groom lineage separated by delicate lotus flourishes */}
            <div className="py-4 space-y-2">
              <p>
                {FORMAL_INVITATION.brideLinePrefix}
                <strong className="text-[#7A1C1C] font-bold">
                  {FORMAL_INVITATION.brideParents}
                </strong>
                {FORMAL_INVITATION.brideLineSuffix}
              </p>
              <p className="font-royal text-2xl sm:text-3xl font-bold text-[#7A1C1C] pt-1">
                {FORMAL_INVITATION.brideFullTitle}
              </p>

              <div className="flex items-center justify-center gap-3 py-2 text-[#8C5B12]">
                <span className="h-[1px] w-10 bg-[#C59B27]/60" />
                <span className="text-sm sm:text-base font-semibold">
                  {FORMAL_INVITATION.marriageBridge}
                </span>
                <span className="h-[1px] w-10 bg-[#C59B27]/60" />
              </div>

              <p>
                {FORMAL_INVITATION.groomLinePrefix}
                <strong className="text-[#7A1C1C] font-bold">
                  {FORMAL_INVITATION.groomParents}
                </strong>
                {FORMAL_INVITATION.groomLineSuffix}
              </p>
              <p className="font-royal text-2xl sm:text-3xl font-bold text-[#7A1C1C] pt-1">
                {FORMAL_INVITATION.groomFullTitle}
              </p>
            </div>

            <p>
              {FORMAL_INVITATION.datePreText}
              <strong className="text-[#7A1C1C] font-bold">
                {FORMAL_INVITATION.dateBoldText}
              </strong>
              {FORMAL_INVITATION.datePostText}
            </p>

            <p className="font-royal text-lg sm:text-xl font-semibold text-[#7A1C1C] pt-2">
              {FORMAL_INVITATION.closingBlessing}
            </p>
          </div>
        </div>

        <RoyalDivider className="mt-12 mb-0" />
      </motion.div>
    </section>
  );
};
