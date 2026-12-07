import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/bakeryData';
import { AntiqueCornerFlourish, OrnamentalDivider } from './PatisserieDecor';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="py-16 sm:py-24 bg-[#FFFCF6] border-t border-[#C5A17B]/45">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-12">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8C414D]">
            Bakery Correspondence
          </p>
          <h2
            className="font-editorial text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold text-[#4D302B] leading-tight mt-2"
            style={{ textWrap: 'balance' }}
          >
            A few{' '}
            <span className="font-script text-[1.18em] text-[#8C414D] font-normal">
              sweet details.
            </span>
          </h2>
          <p className="font-stationery text-sm text-[#4D302B]/80 mt-2">
            Ordering policies, payment notes, and everything you need to know before preordering.
          </p>
          <OrnamentalDivider className="mt-5" />
        </div>

        {/* Vintage Stationery Accordion */}
        <div className="relative stationery-paper border border-[#C5A17B] rounded-2xl p-2 sm:p-3 shadow-[0_12px_36px_-20px_rgba(77,48,43,0.16)]">
          <AntiqueCornerFlourish
            position="tl"
            className="w-5 h-5 text-[#C5A17B] absolute top-2 left-2 pointer-events-none"
          />
          <AntiqueCornerFlourish
            position="tr"
            className="w-5 h-5 text-[#C5A17B] absolute top-2 right-2 pointer-events-none"
          />
          <AntiqueCornerFlourish
            position="bl"
            className="w-5 h-5 text-[#C5A17B] absolute bottom-2 left-2 pointer-events-none"
          />
          <AntiqueCornerFlourish
            position="br"
            className="w-5 h-5 text-[#C5A17B] absolute bottom-2 right-2 pointer-events-none"
          />

          <div className="divide-y divide-dotted divide-[#C5A17B]/70 border border-[#C5A17B]/45 rounded-xl overflow-hidden bg-[#FFF8ED]/70">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const buttonId = `faq-button-${idx}`;

              return (
                <div key={faq.question}>
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(idx)}
                      className="w-full px-5 sm:px-7 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#F2D9DF]/25 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#8C414D]"
                    >
                      <span className="font-editorial text-xl sm:text-[1.35rem] font-semibold text-[#4D302B]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#8C414D] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    hidden={!isOpen}
                    className="px-5 sm:px-7 pb-5 font-stationery text-sm sm:text-base text-[#4D302B]/80 leading-relaxed"
                  >
                    {faq.answer}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
