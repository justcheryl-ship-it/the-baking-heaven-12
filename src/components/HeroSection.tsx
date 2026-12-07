import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BAKERY_ASSETS, BRAND } from '../data/bakeryData';
import {
  AntiqueCornerFlourish,
  CakeSliceSketchIcon,
  SatinRibbonBow,
  StrawberrySketchIcon,
} from './PatisserieDecor';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="home"
      className="relative overflow-hidden patisserie-blush-stripes pt-8 pb-16 sm:pt-12 sm:pb-24 lg:pt-14 lg:pb-28 border-b border-[#C5A17B]/45"
    >
      {/* Subtle cream radial wash so striped backdrop stays airy and refined */}
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,248,237,0.88)_25%,rgba(255,248,237,0.45)_100%)] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Stationery Column */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-3 text-xs sm:text-[13px] font-medium tracking-[0.18em] text-[#8C414D] uppercase">
              <span className="w-6 h-px bg-[#C5A17B]" aria-hidden="true" />
              <span>Chitradurga · Boutique Home Patisserie</span>
              <span className="w-6 h-px bg-[#C5A17B] lg:hidden" aria-hidden="true" />
            </div>

            {/* Split Editorial Serif + Edwardian Script Headline */}
            <h1 className="text-[#4D302B] leading-[1.04]" style={{ textWrap: 'balance' }}>
              <span
                className="block font-editorial font-semibold tracking-tight"
                style={{ fontSize: 'clamp(2.65rem, 4.8vw, 4.35rem)' }}
              >
                Life is sweeter
              </span>
              <span
                className="block font-script text-[#8C414D] leading-[1.05] mt-1"
                style={{ fontSize: 'clamp(2.85rem, 5.4vw, 4.85rem)' }}
              >
                with a little heaven.
              </span>
            </h1>

            <p className="font-stationery text-base sm:text-lg text-[#4D302B]/85 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Handcrafted, 100% eggless creations, baked from scratch for your sweetest
              celebrations.
            </p>

            {/* Primary & Secondary Editorial Actions */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#order"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-medium text-[#FFF8ED] bg-[#4D302B] hover:bg-[#3A221E] rounded-full border border-[#C5A17B]/70 shadow-sm transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#4D302B]"
              >
                <span>Design Your Dream Cake</span>
                <ArrowRight className="w-4 h-4 text-[#C5A17B]" aria-hidden="true" />
              </a>

              <a
                href="#menu"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-medium text-[#4D302B] bg-[#FFF8ED]/95 hover:bg-[#F2D9DF]/55 rounded-full border border-[#C5A17B] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#8C414D]"
              >
                <span>Explore Our Flavours</span>
              </a>
            </div>

            {/* Subtle Vintage Sketch Accents & Quiet Policy Line */}
            <div className="pt-3 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs sm:text-[13px] text-[#4D302B]/75">
              <div className="flex items-center gap-2" aria-hidden="true">
                <StrawberrySketchIcon className="w-5 h-5" />
                <CakeSliceSketchIcon className="w-5 h-5 text-[#4D302B]" />
              </div>
              <span>Preorder Only (Min. 2 Days)</span>
              <span aria-hidden="true">·</span>
              <span>{BRAND.supportingMessage}</span>
            </div>
          </div>

          {/* Right Asymmetrical Arched Portrait Frame */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end pt-4 lg:pt-0">
            <div className="relative w-full max-w-[430px] mx-auto lg:mx-0 group">
              {/* Realistic Satin Ribbon Bow at Arch Crest */}
              <div
                className="absolute -top-6 left-1/2 -translate-x-1/2 z-20 transition-transform duration-300 group-hover:rotate-3"
                aria-hidden="true"
              >
                <SatinRibbonBow className="w-24 h-14 drop-shadow-xs" variant="blush" />
              </div>

              {/* Fine Antique Corner Flourishes framing bottom corners */}
              <AntiqueCornerFlourish
                position="bl"
                className="hidden sm:block w-8 h-8 text-[#C5A17B] absolute -bottom-3 -left-3 z-10 pointer-events-none"
              />
              <AntiqueCornerFlourish
                position="br"
                className="hidden sm:block w-8 h-8 text-[#C5A17B] absolute -bottom-3 -right-3 z-10 pointer-events-none"
              />

              {/* Outer Antique Gold & Dusty Rose Double Frame */}
              <div className="p-3 rounded-t-[999px] rounded-b-3xl bg-[#FFF8ED] border border-[#C5A17B] shadow-[0_24px_60px_-20px_rgba(77,48,43,0.2)]">
                <div className="p-1.5 rounded-t-[999px] rounded-b-2xl border border-[#C9919F]/60">
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[999px] rounded-b-xl bg-[#F2D9DF]/35">
                    <img
                      src={BAKERY_ASSETS.heroRingCeremony.src}
                      alt={BAKERY_ASSETS.heroRingCeremony.alt}
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.02]"
                      loading="eager"
                    />
                  </div>
                </div>
              </div>

              {/* Tasteful Vintage Seal: 100% Eggless · Made to Order */}
              <div
                className="absolute -bottom-4 -left-2 sm:-left-6 z-20 w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-[#8C414D] text-[#FFF8ED] border-2 border-[#C5A17B] shadow-md flex flex-col items-center justify-center text-center p-2.5 -rotate-6"
                aria-label="100% Eggless, Made to Order"
              >
                <div className="w-full h-full rounded-full border border-dashed border-[#F2D9DF]/70 flex flex-col items-center justify-center px-2">
                  <span className="text-[10px] tracking-[0.14em] uppercase text-[#F2D9DF] font-semibold">
                    100% Eggless
                  </span>
                  <span className="font-script text-xl sm:text-2xl leading-none text-[#FFF8ED] mt-1">
                    Made to Order
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
