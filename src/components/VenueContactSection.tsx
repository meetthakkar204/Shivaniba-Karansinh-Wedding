import React from 'react';
import { motion } from 'framer-motion';
import {
  Building2,
  Crown,
  ExternalLink,
  MapPin,
  Phone,
  PhoneCall,
  Store,
} from 'lucide-react';
import { FOOTER_CONTENT, VENUE_AND_CONTACT } from '../data/weddingData';

const EASE_ROYAL: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const VenueContactSection: React.FC = () => {
  return (
    <>
      <section id="sampark" className="py-10 sm:py-16 px-4">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{ duration: 0.7, ease: EASE_ROYAL }}
          style={{ willChange: 'transform, opacity' }}
          className="max-w-4xl mx-auto"
        >
          {/* Section Heading */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#7A1C1C]/10 border border-[#C59B27]/80 mb-3">
              <MapPin className="w-5 h-5 text-[#7A1C1C]" />
            </div>
            <h2 className="font-royal text-2xl sm:text-4xl font-bold text-[#7A1C1C]">
              {VENUE_AND_CONTACT.sectionTitle}
            </h2>
          </div>

          {/* Open Editorial Two-Column Split with Gold Hairline Divider */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-0 md:divide-x md:divide-[#C59B27]/45 border-y border-[#C59B27]/50 py-8 sm:py-10 bg-[radial-gradient(ellipse_at_center,rgba(255,253,248,0.8)_0%,transparent_82%)]">
            {/* Left Column: Host & Address */}
            <div className="md:pr-10 space-y-7 text-center md:text-left">
              <div>
                <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#8C5B12] mb-2">
                  <Crown className="w-4 h-4 text-[#C59B27]" />
                  <span>{VENUE_AND_CONTACT.hostLabel}</span>
                </div>
                <h3 className="font-royal text-2xl sm:text-3xl font-bold text-[#7A1C1C]">
                  {VENUE_AND_CONTACT.hostName}
                </h3>
                <p className="text-sm sm:text-base font-medium text-[#2B1E1A]/85 mt-0.5">
                  {VENUE_AND_CONTACT.hostAlias}
                </p>
                <p className="mt-2 font-royal text-base sm:text-lg font-semibold text-[#8C5B12]">
                  {VENUE_AND_CONTACT.hostEstate}
                </p>
              </div>

              <div className="h-[1px] w-24 mx-auto md:mx-0 bg-[#C59B27]/55" />

              <div>
                <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#8C5B12] mb-2">
                  <MapPin className="w-4 h-4 text-[#7A1C1C]" />
                  <span>{VENUE_AND_CONTACT.addressLabel}</span>
                </div>
                <p className="text-base sm:text-lg leading-relaxed text-[#2B1E1A] font-medium">
                  {VENUE_AND_CONTACT.addressText}
                </p>

                <div className="mt-5">
                  <motion.a
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    href={VENUE_AND_CONTACT.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#7A1C1C] to-[#902222] text-[#FDF8F0] font-semibold text-sm sm:text-base border-2 border-[#C59B27] hover:from-[#571212] hover:to-[#7A1C1C] transition-colors shadow-md"
                  >
                    <MapPin className="w-4 h-4 text-[#E6CB78]" />
                    <span>{VENUE_AND_CONTACT.mapsButtonLabel}</span>
                    <ExternalLink className="w-4 h-4 text-[#E6CB78]" />
                  </motion.a>
                </div>
              </div>
            </div>

            {/* Right Column: Clickable Phone Lines & Firms */}
            <div className="md:pl-10 space-y-7">
              <div>
                <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#8C5B12] mb-3">
                  <Phone className="w-4 h-4 text-[#7A1C1C]" />
                  <span>{VENUE_AND_CONTACT.contactsLabel}</span>
                </div>

                <div className="divide-y divide-[#C59B27]/35">
                  {VENUE_AND_CONTACT.phones.map((phone) => (
                    <motion.a
                      key={phone.rawDigits}
                      href={phone.telHref}
                      whileHover={{ x: 5 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 26 }}
                      className="group flex items-center justify-between gap-3 py-3 transition-colors"
                    >
                      <span className="inline-flex items-center gap-3">
                        <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#7A1C1C] text-[#E6CB78] border border-[#C59B27] shadow-sm group-hover:scale-105 transition-transform">
                          <Phone className="w-4 h-4" />
                        </span>
                        <span className="font-royal text-xl sm:text-2xl font-bold text-[#7A1C1C] tracking-wide">
                          {phone.gujaratiDisplay}
                        </span>
                      </span>

                      <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#8C5B12] group-hover:text-[#7A1C1C] transition-colors">
                        <PhoneCall className="w-4 h-4" />
                        <span>કૉલ કરો</span>
                      </span>
                    </motion.a>
                  ))}
                </div>
              </div>

              <div className="h-[1px] w-24 bg-[#C59B27]/55" />

              {/* Business Firms (॥ ફર્મ ॥) */}
              <div>
                <div className="inline-flex items-center gap-2 text-sm sm:text-base font-royal font-bold text-[#7A1C1C] mb-3">
                  <Building2 className="w-4 h-4 text-[#C59B27]" />
                  <span>{VENUE_AND_CONTACT.firmTitle}</span>
                </div>

                <div className="space-y-3">
                  {VENUE_AND_CONTACT.firms.map((firm) => (
                    <div key={firm.name} className="flex items-start gap-2.5">
                      <Store className="w-4 h-4 text-[#C59B27] shrink-0 mt-1" />
                      <div>
                        <span className="font-royal font-bold text-base sm:text-lg text-[#7A1C1C]">
                          {firm.name}
                        </span>
                        <span className="text-sm sm:text-base font-medium text-[#2B1E1A]/85 ml-2">
                          — {firm.city}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer & Respectful Bottom Note */}
      <footer className="mt-8 bg-gradient-to-b from-[#7A1C1C] via-[#661515] to-[#4E0E0E] text-[#FDF8F0] border-t-4 border-[#C59B27] py-10 px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: EASE_ROYAL }}
          className="max-w-3xl mx-auto space-y-4"
        >
          <div className="inline-block px-6 py-2 rounded-full bg-[#FDF8F0]/10 border border-[#C59B27] text-[#E6CB78] font-semibold text-sm sm:text-base">
            {FOOTER_CONTENT.respectfulNote}
          </div>

          <p className="font-royal text-lg sm:text-2xl font-bold text-[#FDF8F0] tracking-wide">
            {FOOTER_CONTENT.closingMessage}
          </p>

          <div className="pt-2 flex items-center justify-center gap-2 text-xs text-[#E6CB78]/85">
            <span>॥ શુભમ્ ભવતુ ॥</span>
          </div>
        </motion.div>
      </footer>
    </>
  );
};
