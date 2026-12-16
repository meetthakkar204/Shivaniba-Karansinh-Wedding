import React from 'react';
import { NAV_ITEMS } from '../data/weddingData';

export const QuickNav: React.FC = () => {
  return (
    <nav
      aria-label="મુખ્ય વિભાગો"
      className="sticky top-0 z-30 backdrop-blur-md bg-[#FDF8F0]/90 border-b border-[#C59B27]/40 shadow-[0_4px_16px_-10px_rgba(91,18,18,0.16)]"
    >
      <div className="max-w-5xl mx-auto px-4 py-2.5 flex items-center justify-start sm:justify-center gap-3 sm:gap-6 overflow-x-auto no-scrollbar">
        {NAV_ITEMS.map((item, idx) => (
          <React.Fragment key={item.id}>
            <a
              href={`#${item.id}`}
              className="shrink-0 py-1 text-xs sm:text-sm font-semibold text-[#7A1C1C] hover:text-[#571212] border-b-2 border-transparent hover:border-[#C59B27] transition-colors duration-200"
            >
              {item.label}
            </a>
            {idx < NAV_ITEMS.length - 1 && (
              <span className="text-[#C59B27]/60 text-[10px] shrink-0" aria-hidden="true">
                ✦
              </span>
            )}
          </React.Fragment>
        ))}
      </div>
    </nav>
  );
};
