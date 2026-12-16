import React from 'react';
import { motion } from 'framer-motion';
import { Users } from 'lucide-react';
import { FAMILY_DIRECTORY } from '../data/weddingData';
import { RoyalDivider } from './RoyalOrnaments';

const EASE_ROYAL: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const FamilyDirectorySection: React.FC = () => {
  return (
    <section id="parivar" className="py-10 sm:py-16 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: EASE_ROYAL }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#7A1C1C]/10 border border-[#C59B27]/80 mb-3">
            <Users className="w-5 h-5 text-[#7A1C1C]" />
          </div>
          <h2 className="font-royal text-2xl sm:text-4xl font-bold text-[#7A1C1C]">
            ॥ સ્નેહી પરિવારજનો ॥
          </h2>
        </motion.div>

        {/* Open Editorial Directory (All groups & names visible directly without dropdowns) */}
        <div className="divide-y divide-[#C59B27]/45 border-y border-[#C59B27]/55">
          {FAMILY_DIRECTORY.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.14 }}
              transition={{ duration: 0.5, delay: index * 0.04, ease: EASE_ROYAL }}
              style={{ willChange: 'transform, opacity' }}
              className="py-6 sm:py-7 px-2 sm:px-4"
            >
              <h3 className="font-royal text-lg sm:text-xl font-bold text-[#7A1C1C] text-center mb-4">
                {category.title}
              </h3>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 max-w-2xl mx-auto">
                {category.members.map((member) => (
                  <li
                    key={member}
                    className="flex items-center gap-2.5 py-0.5 text-sm sm:text-base text-[#2B1E1A] font-medium"
                  >
                    <span
                      className="text-[#C59B27] text-xs shrink-0"
                      aria-hidden="true"
                    >
                      ✦
                    </span>
                    <span>{member}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <RoyalDivider className="mt-12 mb-0" />
      </div>
    </section>
  );
};
