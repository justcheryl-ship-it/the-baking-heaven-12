import React from 'react';
import { Sparkles } from 'lucide-react';
import { BAKERY_ASSETS } from '../data/bakeryData';
import {
  AntiqueCornerFlourish,
  OrnamentalDivider,
  SatinRibbonBow,
  StitchedHeartSvg,
} from './PatisserieDecor';

interface PerfectPairSectionProps {
  onEnquirePerfectPair: () => void;
}

export const PerfectPairSection: React.FC<PerfectPairSectionProps> = ({
  onEnquirePerfectPair,
}) => {
  return (
    <section
      id="perfect-pair"
      className="py-16 sm:py-22 bg-[#FFF8ED] border-t border-[#C5A17B]/45 relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative stationery-paper border border-[#C9919F] rounded-2xl p-6 sm:p-10 lg:p-12 shadow-[0_18px_45px_-22px_rgba(77,48,43,0.18)]">
          <AntiqueCornerFlourish
            position="tl"
            className="w-6 h-6 text-[#C5A17B] absolute top-3 left-3 pointer-events-none"
          />
          <AntiqueCornerFlourish
            position="tr"
            className="w-6 h-6 text-[#C5A17B] absolute top-3 right-3 pointer-events-none"
          />
          <AntiqueCornerFlourish
            position="bl"
            className="w-6 h-6 text-[#C5A17B] absolute bottom-3 left-3 pointer-events-none"
          />
          <AntiqueCornerFlourish
            position="br"
            className="w-6 h-6 text-[#C5A17B] absolute bottom-3 right-3 pointer-events-none"
          />

          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#9B2335]">
              Bespoke Celebration Pairing
            </p>
            <h2
              className="font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#4D302B] leading-tight mt-1"
              style={{ textWrap: 'balance' }}
            >
              The Perfect Pair
            </h2>
            <p className="font-editorial italic text-xl sm:text-2xl text-[#9B2335] mt-2">
              &ldquo;A slice of sweetness. A bunch of happiness.&rdquo;
            </p>
            <p className="font-stationery text-sm sm:text-base text-[#4D302B]/80 mt-3 leading-relaxed">
              Planning something special? Ask us about pairing a personalised cake with a beautiful
              bouquet.
            </p>
            <OrnamentalDivider className="mt-5" />
          </div>

          {/* Side-by-side Cake + Bouquet Framed Pairing */}
          <div className="relative grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-center max-w-3xl mx-auto">
            {/* Cake Frame */}
            <figure className="relative bg-[#FFFCF6] border border-[#C5A17B]/85 rounded-t-[170px] rounded-b-2xl p-3 shadow-[0_12px_28px_-18px_rgba(77,48,43,0.18)]">
              <div className="aspect-[4/5] overflow-hidden rounded-t-[160px] rounded-b-xl border border-[#C5A17B]/50 bg-[#F2D9DF]/20">
                <img
                  src={BAKERY_ASSETS.pastelRoseAnniversary.src}
                  alt={BAKERY_ASSETS.pastelRoseAnniversary.alt}
                  loading="lazy"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <figcaption className="pt-3 pb-1 text-center">
                <span className="font-editorial text-lg font-semibold text-[#4D302B]">
                  Handcrafted Cake
                </span>
              </figcaption>
            </figure>

            {/* Connecting Satin Ribbon Bow */}
            <div
              className="flex md:absolute md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 z-10 items-center justify-center"
              aria-hidden="true"
            >
              <div className="w-16 h-16 rounded-full bg-[#FFF8ED] border border-[#C5A17B] shadow-md flex items-center justify-center">
                <SatinRibbonBow className="w-12 h-8" variant="blush" />
              </div>
            </div>

            {/* Bouquet Frame */}
            <figure className="relative bg-[#FFFCF6] border border-[#C5A17B]/85 rounded-t-[170px] rounded-b-2xl p-3 shadow-[0_12px_28px_-18px_rgba(77,48,43,0.18)]">
              <div className="aspect-[4/5] overflow-hidden rounded-t-[160px] rounded-b-xl border border-[#C5A17B]/50 bg-[#F2D9DF]/20">
                <img
                  src={BAKERY_ASSETS.bouquetTiedWithLove.src}
                  alt={BAKERY_ASSETS.bouquetTiedWithLove.alt}
                  loading="lazy"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <figcaption className="pt-3 pb-1 text-center">
                <span className="font-editorial text-lg font-semibold text-[#4D302B]">
                  Personalised Bouquet
                </span>
              </figcaption>
            </figure>
          </div>

          {/* CTA & Honest Availability Note */}
          <div className="mt-10 text-center space-y-4">
            <button
              type="button"
              onClick={onEnquirePerfectPair}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm sm:text-base font-medium text-[#FFF8ED] bg-[#9B2335] hover:bg-[#7F1B2A] rounded-full border border-[#C5A17B]/70 shadow-md transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#9B2335]"
            >
              <Sparkles className="w-4 h-4 text-[#F2D9DF]" aria-hidden="true" />
              <span>Enquire About a Cake &amp; Bouquet</span>
              <StitchedHeartSvg className="w-4 h-4 text-[#FFF8ED]" />
            </button>
            <p className="text-xs text-[#8A653E] max-w-xl mx-auto leading-relaxed">
              Every pairing is custom-quoted based on your chosen cake details, bouquet preferences,
              and date availability—no fixed bundle assumptions or pre-set pricing.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
