import React from 'react';
import { Instagram, ArrowUpRight } from 'lucide-react';
import { BRAND, INSTAGRAM_POSTCARDS } from '../data/bakeryData';
import { OrnamentalDivider } from './PatisserieDecor';

export const InstagramSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 bg-[#FFF8ED] border-t border-[#C5A17B]/45">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8C414D]">
            {BRAND.instagramHandle}
          </p>
          <h2
            className="font-editorial text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold text-[#4D302B] leading-tight mt-2"
            style={{ textWrap: 'balance' }}
          >
            Vintage postcards from{' '}
            <span className="font-script text-[1.18em] text-[#8C414D] font-normal">
              our kitchen.
            </span>
          </h2>
          <p className="font-stationery text-sm sm:text-base text-[#4D302B]/80 mt-2">
            A glimpse of our recent handcrafted celebrations shared on Instagram.
          </p>
          <OrnamentalDivider className="mt-5" />
        </div>

        {/* Compact 4-Postcard Strip (Zero Duplicate Repetition) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-7">
          {INSTAGRAM_POSTCARDS.map((card, idx) => (
            <a
              key={card.id}
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${card.caption} on The Baking Heaven 12 Instagram`}
              className={`group block bg-[#FFFCF6] border border-[#C5A17B] rounded-xl p-2.5 sm:p-3 pb-4 shadow-[0_12px_28px_-18px_rgba(77,48,43,0.22)] transition-transform duration-200 hover:-translate-y-1 ${
                idx % 2 === 0 ? 'sm:-rotate-1 hover:rotate-0' : 'sm:rotate-1 hover:rotate-0'
              } focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8C414D]`}
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-lg border border-[#C5A17B]/45 bg-[#F2D9DF]/25">
                <img
                  src={card.src}
                  alt={card.alt}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="pt-3 px-1 flex items-center justify-between gap-2">
                <span className="font-script text-xl text-[#8C414D] truncate">{card.caption}</span>
                <Instagram className="w-3.5 h-3.5 text-[#8A653E] shrink-0" aria-hidden="true" />
              </div>
            </a>
          ))}
        </div>

        <div className="mt-11 text-center">
          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-medium text-[#FFF8ED] bg-[#4D302B] hover:bg-[#8C414D] rounded-full border border-[#C5A17B]/65 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#8C414D]"
          >
            <Instagram className="w-4 h-4 text-[#F2D9DF]" aria-hidden="true" />
            <span>Follow {BRAND.instagramHandle}</span>
            <ArrowUpRight className="w-4 h-4 text-[#C5A17B]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
