import React from 'react';
import { MessageCircle } from 'lucide-react';
import { BRAND } from '../data/bakeryData';
import {
  AntiqueCornerFlourish,
  SatinRibbonBow,
  StitchedHeartSvg,
} from './PatisserieDecor';

export const FinalCtaSection: React.FC = () => {
  return (
    <section
      id="final-cta"
      className="relative patisserie-blush-stripes border-t border-[#C5A17B]/60 py-16 sm:py-24 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cream Ornamental Invitation Card */}
        <div className="relative stationery-paper border border-[#C5A17B] rounded-2xl p-4 sm:p-6 shadow-[0_20px_50px_-22px_rgba(77,48,43,0.2)]">
          <div className="relative border border-[#C9919F]/70 rounded-xl px-6 py-12 sm:px-12 sm:py-14 text-center space-y-6">
            <AntiqueCornerFlourish
              position="tl"
              className="w-7 h-7 text-[#C5A17B] absolute top-3 left-3"
            />
            <AntiqueCornerFlourish
              position="tr"
              className="w-7 h-7 text-[#C5A17B] absolute top-3 right-3"
            />
            <AntiqueCornerFlourish
              position="bl"
              className="w-7 h-7 text-[#C5A17B] absolute bottom-3 left-3"
            />
            <AntiqueCornerFlourish
              position="br"
              className="w-7 h-7 text-[#C5A17B] absolute bottom-3 right-3"
            />

            <div className="inline-flex justify-center">
              <SatinRibbonBow className="w-20 h-12" variant="blush" />
            </div>

            <h2
              className="font-editorial text-[#4D302B] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              <span className="block text-3xl sm:text-5xl font-semibold">Life is sweeter</span>
              <span className="block font-script text-4xl sm:text-6xl text-[#8C414D] font-normal mt-1">
                with a little heaven.
              </span>
            </h2>

            <p className="font-stationery text-base sm:text-lg text-[#4D302B]/85 max-w-xl mx-auto leading-relaxed">
              Big milestones, little joys or simply because — let&apos;s make your next moment a
              little sweeter.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#order"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-medium text-[#FFF8ED] bg-[#8C414D] hover:bg-[#73323C] rounded-full border border-[#C5A17B]/65 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#8C414D]"
              >
                <span>Design Your Dream Cake</span>
                <StitchedHeartSvg className="w-4 h-4 text-[#FFF8ED]" />
              </a>

              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-medium text-[#4D302B] bg-[#FFF8ED] hover:bg-[#F2D9DF]/50 rounded-full border border-[#C5A17B] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#8C414D]"
              >
                <MessageCircle className="w-4 h-4 text-[#4D302B]" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
