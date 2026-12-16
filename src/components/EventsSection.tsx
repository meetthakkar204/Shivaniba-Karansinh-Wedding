import React from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  Clock,
  Flame,
  Heart,
  MapPin,
  Music,
  Sparkles,
  Tent,
  Utensils,
} from 'lucide-react';
import {
  EVENTS_NOTE_BANNER,
  WEDDING_EVENTS,
  type WeddingEvent,
} from '../data/weddingData';
import { RoyalDivider } from './RoyalOrnaments';

const EASE_ROYAL: [number, number, number, number] = [0.22, 1, 0.36, 1];

function renderEventIcon(iconKey: WeddingEvent['iconKey']) {
  const iconClass = 'w-5 h-5 text-[#FDF8F0]';
  switch (iconKey) {
    case 'music':
      return <Music className={iconClass} />;
    case 'flame':
      return <Flame className={iconClass} />;
    case 'tent':
      return <Tent className={iconClass} />;
    case 'utensils':
      return <Utensils className={iconClass} />;
    case 'heart':
      return <Heart className={iconClass} />;
  }
}

export const EventsSection: React.FC = () => {
  return (
    <section id="prasango" className="py-10 sm:py-16 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: EASE_ROYAL }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#7A1C1C]/10 border border-[#C59B27]/80 mb-3">
            <Sparkles className="w-5 h-5 text-[#7A1C1C]" />
          </div>
          <h2 className="font-royal text-2xl sm:text-4xl font-bold text-[#7A1C1C]">
            ॥ માંગલિક પ્રસંગો ॥
          </h2>
        </motion.div>

        {/* Open Architectural Timeline (No heavy rectangular card boxes) */}
        <div className="relative">
          {/* Central gold vertical thread on md+, left thread on mobile */}
          <div
            className="absolute left-5 md:left-1/2 md:-translate-x-1/2 top-3 bottom-3 w-[1.5px] bg-gradient-to-b from-transparent via-[#C59B27] to-transparent"
            aria-hidden="true"
          />

          <div className="space-y-8 sm:space-y-10">
            {WEDDING_EVENTS.map((event, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, x: isEven ? -20 : 20, y: 10 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{ duration: 0.6, delay: index * 0.05, ease: EASE_ROYAL }}
                  style={{ willChange: 'transform, opacity' }}
                  className={`relative flex items-start md:items-center ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Glowing medallion node on timeline */}
                  <motion.div
                    whileHover={{ scale: 1.12, rotate: 6 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 20 }}
                    className="absolute left-5 md:left-1/2 -translate-x-1/2 z-10 w-10 h-10 rounded-full bg-gradient-to-b from-[#8B2121] to-[#681313] border-2 border-[#C59B27] shadow-[0_4px_14px_rgba(122,28,28,0.28)] flex items-center justify-center"
                  >
                    {renderEventIcon(event.iconKey)}
                  </motion.div>

                  {/* Open Editorial Event Content (clean gold side accent, zero box border) */}
                  <div
                    className={`w-full pl-16 md:pl-0 md:w-[calc(50%-2.5rem)] ${
                      isEven
                        ? 'md:mr-auto md:text-right md:pr-4 md:border-r-2 md:border-[#C59B27]/45'
                        : 'md:ml-auto md:text-left md:pl-4 md:border-l-2 md:border-[#C59B27]/45'
                    }`}
                  >
                    <div className="py-1.5">
                      <h3 className="font-royal text-xl sm:text-2xl font-bold text-[#7A1C1C] mb-2.5">
                        {event.title}
                      </h3>

                      <div className="space-y-1.5 text-sm sm:text-base text-[#2B1E1A]">
                        <p
                          className={`flex items-center gap-2 ${
                            isEven ? 'md:justify-end' : 'md:justify-start'
                          }`}
                        >
                          <Calendar className="w-4 h-4 text-[#C59B27] shrink-0" />
                          <span>
                            <strong className="text-[#7A1C1C]">તારીખ:</strong>{' '}
                            {event.date}
                          </span>
                        </p>

                        <p
                          className={`flex items-center gap-2 ${
                            isEven ? 'md:justify-end' : 'md:justify-start'
                          }`}
                        >
                          <Clock className="w-4 h-4 text-[#C59B27] shrink-0" />
                          <span>
                            <strong className="text-[#7A1C1C]">સમય:</strong>{' '}
                            {event.time}
                          </span>
                        </p>

                        {event.location && (
                          <div
                            className={`flex flex-col gap-2 ${
                              isEven ? 'md:items-end' : 'md:items-start'
                            }`}
                          >
                            <p
                              className={`flex items-start gap-2 ${
                                isEven ? 'md:justify-end' : 'md:justify-start'
                              }`}
                            >
                              <MapPin className="w-4 h-4 text-[#C59B27] shrink-0 mt-1" />
                              <span>
                                <strong className="text-[#7A1C1C]">
                                  {event.locationLabel}:
                                </strong>{' '}
                                {event.location}
                              </span>
                            </p>

                            {event.mapUrl && (
                              <motion.a
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.97 }}
                                href={event.mapUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-[#7A1C1C] text-[#FDF8F0] border border-[#C59B27] hover:bg-[#571212] transition-colors shadow-sm w-fit"
                              >
                                <MapPin className="w-3.5 h-3.5 text-[#E6CB78]" />
                                <span>સ્થળ જુઓ</span>
                              </motion.a>
                            )}
                          </div>
                        )}

                        {event.description && (
                          <p className="pt-1.5 leading-relaxed text-[#2B1E1A]/90">
                            <strong className="text-[#7A1C1C]">
                              {event.locationLabel}:
                            </strong>{' '}
                            {event.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Highlight Banner below events */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 12 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease: EASE_ROYAL }}
          className="mt-12 max-w-md mx-auto text-center"
        >
          <div className="inline-block px-7 py-2.5 rounded-full bg-gradient-to-r from-[#7A1C1C] via-[#8F2323] to-[#7A1C1C] text-[#FDF8F0] border-2 border-[#C59B27] shadow-md font-royal text-base sm:text-lg font-bold tracking-wide">
            {EVENTS_NOTE_BANNER}
          </div>
        </motion.div>

        <RoyalDivider className="mt-12 mb-0" />
      </div>
    </section>
  );
};
