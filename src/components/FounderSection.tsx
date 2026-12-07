import React from 'react';
import { BAKERY_ASSETS, BRAND } from '../data/bakeryData';
import {
  AntiqueCornerFlourish,
  BakedScratchIcon,
  OrnamentalDivider,
  SatinRibbonBow,
  StitchedHeartSvg,
} from './PatisserieDecor';

export const FounderSection: React.FC = () => {
  return (
    <section id="about" className="py-16 sm:py-24 gingham-linen border-b border-[#C5A17B]/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative stationery-paper border border-[#C5A17B] rounded-2xl p-5 sm:p-10 lg:p-12 shadow-[0_18px_48px_-22px_rgba(77,48,43,0.18)]">
          {/* Antique Stationery Corner Flourishes */}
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

          {/* Centered Bow Crest at Top of Letter */}
          <div className="flex justify-center -mt-10 sm:-mt-14 mb-4" aria-hidden="true">
            <SatinRibbonBow className="w-20 h-12" variant="blush" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Curated Single Cake Portrait */}
            <div className="lg:col-span-5">
              <div className="p-2.5 rounded-t-[200px] rounded-b-2xl border border-[#C5A17B] bg-[#FFF8ED] shadow-sm max-w-[360px] mx-auto">
                <div className="aspect-[3/4] overflow-hidden rounded-t-[190px] rounded-b-xl bg-[#F2D9DF]/30 border border-[#C9919F]/45">
                  <img
                    src={BAKERY_ASSETS.whiteRedRoses.src}
                    alt={BAKERY_ASSETS.whiteRedRoses.alt}
                    loading="lazy"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <p className="font-script text-2xl text-[#8C414D] text-center pt-3 pb-1">
                  Baked from the heart
                </p>
              </div>
            </div>

            {/* Handwritten-Style Stationery Letter */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-2.5 text-[#8C414D]">
                <BakedScratchIcon className="w-6 h-6" />
                <span className="text-xs font-medium tracking-[0.2em] uppercase">
                  Behind the Whisk · A Note from the Baker
                </span>
              </div>

              <h2
                className="font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#4D302B] leading-tight"
                style={{ textWrap: 'balance' }}
              >
                Meet the hands{' '}
                <span className="font-script text-[1.15em] text-[#8C414D] font-normal">
                  behind the sweetness.
                </span>
              </h2>

              <p className="text-xs sm:text-sm font-medium text-[#8A653E] tracking-wide">
                {BRAND.founder} · Home Baker, {BRAND.location}
              </p>

              <div className="space-y-4 font-stationery text-sm sm:text-base text-[#4D302B]/85 leading-[1.8] pt-1">
                <p>
                  Hi, I&apos;m Niyathi, a law student and the home baker behind The Baking Heaven
                  12. What began as a love for baking has grown into a little space where
                  creativity, passion and sweetness come together.
                </p>
                <p>
                  Every creation is freshly made from scratch, completely eggless and thoughtfully
                  customised to make your special moments even sweeter.
                </p>
                <p>
                  From small celebrations to unforgettable milestones, I believe every occasion
                  deserves a little heaven.
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-dotted border-[#C5A17B] flex items-end justify-between gap-4">
                <div>
                  <p className="font-script text-3xl sm:text-4xl text-[#4D302B] leading-none">
                    With love and a little flour,
                  </p>
                  <p className="font-script text-3xl sm:text-4xl text-[#8C414D] mt-1 inline-flex items-center gap-2">
                    <span>Niyathi</span>
                    <StitchedHeartSvg className="w-5 h-5 text-[#8C414D]" />
                  </p>
                </div>

                <span className="text-[11px] uppercase tracking-[0.16em] text-[#8A653E] hidden sm:inline">
                  Chitradurga
                </span>
              </div>

              <OrnamentalDivider className="pt-2 !justify-start" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
