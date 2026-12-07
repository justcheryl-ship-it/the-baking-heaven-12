import React from 'react';
import { PACKAGING_HIGHLIGHTS } from '../data/bakeryData';
import {
  FloralLaceBorder,
  OrnamentalDivider,
  SatinRibbonBow,
  SewingButtonDetail,
} from './PatisserieDecor';

export const PackagingSection: React.FC = () => {
  return (
    <section className="relative bg-[#F2D9DF]/50 border-y border-[#C9919F]/60 overflow-hidden">
      {/* Delicate floral lace trim at top */}
      <FloralLaceBorder className="w-full h-5 opacity-85" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex justify-center mb-2">
            <SatinRibbonBow className="w-20 h-12" variant="ivory" />
          </div>
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8C414D]">
            Wrapped with Love
          </p>
          <h2
            className="font-editorial text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold text-[#4D302B] leading-tight mt-2"
            style={{ textWrap: 'balance' }}
          >
            Beautiful{' '}
            <span className="font-script text-[1.18em] text-[#8C414D] font-normal">
              inside and out.
            </span>
          </h2>
          <p className="font-stationery text-sm sm:text-base text-[#4D302B]/80 mt-3 leading-relaxed">
            From the final swirl of frosting to the careful placement inside each box, every order
            is packed thoughtfully for its journey to your table.
          </p>
          <OrnamentalDivider className="mt-5" />
        </div>

        {/* Curated Vintage Postcards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
          {PACKAGING_HIGHLIGHTS.map((item, idx) => (
            <article
              key={item.title}
              className="group relative bg-[#FFF8ED] border border-[#C5A17B] rounded-xl p-3.5 pb-6 flex flex-col shadow-[0_12px_30px_-18px_rgba(77,48,43,0.22)] transition-transform duration-200 hover:-translate-y-1"
            >
              {/* Subtle sewing button stamp detail */}
              <div className="absolute top-2.5 right-2.5 z-10" aria-hidden="true">
                <SewingButtonDetail
                  className="w-4 h-4"
                  tone={idx === 1 ? 'blush' : 'cream'}
                />
              </div>

              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg border border-[#C5A17B]/50 bg-[#F2D9DF]/25">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="pt-5 px-2 text-center">
                <p className="text-[11px] font-medium tracking-[0.15em] uppercase text-[#8C414D]">
                  {item.postmark}
                </p>
                <h3 className="font-editorial text-2xl font-semibold text-[#4D302B] mt-1">
                  {item.title}
                </h3>
                <p className="font-stationery text-xs sm:text-sm text-[#4D302B]/80 mt-2 leading-relaxed">
                  {item.caption}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Delicate floral lace trim at bottom */}
      <FloralLaceBorder className="w-full h-5 opacity-85 rotate-180" />
    </section>
  );
};
