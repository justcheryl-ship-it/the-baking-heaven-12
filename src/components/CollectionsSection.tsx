import React from 'react';
import { ArrowRight } from 'lucide-react';
import { COLLECTIONS, GalleryCategory } from '../data/bakeryData';
import {
  OrnamentalDivider,
  SatinRibbonBow,
} from './PatisserieDecor';

interface CollectionsSectionProps {
  onSelectGalleryFilter: (category: GalleryCategory) => void;
  onStartOrderWithCategory: (productCategory: string) => void;
}

export const CollectionsSection: React.FC<CollectionsSectionProps> = ({
  onSelectGalleryFilter,
  onStartOrderWithCategory,
}) => {
  return (
    <section id="collections" className="py-16 sm:py-24 bg-[#FFFCF6] border-b border-[#C5A17B]/45">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8C414D]">
            The Sweet Collection
          </p>
          <h2
            className="font-editorial text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold text-[#4D302B] leading-tight mt-2"
            style={{ textWrap: 'balance' }}
          >
            Curated patisserie{' '}
            <span className="font-script text-[1.15em] text-[#8C414D] font-normal">
              creations
            </span>{' '}
            for every celebration.
          </h2>
          <p className="font-stationery text-sm sm:text-base text-[#4D302B]/80 mt-3 leading-relaxed">
            Every cake is baked to order, because no two celebrations are quite the same. Browse
            our six signature categories to begin your bespoke inquiry.
          </p>
          <OrnamentalDivider className="mt-5" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {COLLECTIONS.map((item) => {
            const isCheesecakeTile = item.cardVariant === 'typographic-cheesecake';
            const isScallop = item.cardVariant === 'scallop';
            const isArch = item.cardVariant === 'arch';
            const isRibbon = item.cardVariant === 'ribbon';

            return (
              <article
                key={item.id}
                className={`group relative flex flex-col bg-[#FFF8ED] border border-[#C5A17B]/75 transition-all duration-200 hover:-translate-y-1 shadow-[0_8px_28px_-16px_rgba(77,48,43,0.14)] ${
                  isArch
                    ? 'rounded-t-[180px] rounded-b-2xl pt-3 px-3 pb-6'
                    : 'rounded-2xl overflow-hidden'
                }`}
              >
                {/* Scalloped decorative top band for scallop cards */}
                {isScallop && (
                  <div className="h-2.5 w-full bg-[#F2D9DF]/70 relative" aria-hidden="true">
                    <div className="scallop-top-trim w-full absolute bottom-0" />
                  </div>
                )}

                {/* Tiny satin ribbon bow crest for ribbon cards */}
                {isRibbon && (
                  <div
                    className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20 transition-transform duration-300 group-hover:rotate-3"
                    aria-hidden="true"
                  >
                    <SatinRibbonBow className="w-14 h-9" variant="blush" />
                  </div>
                )}

                {/* Image Container (Skipped for typography-led Cheesecake card) */}
                {!isCheesecakeTile && (
                  <div
                    className={`relative w-full overflow-hidden bg-[#F2D9DF]/25 ${
                      isArch
                        ? 'aspect-[4/3] rounded-t-[170px] rounded-b-xl border border-[#C5A17B]/50'
                        : 'aspect-[4/3] border-b border-[#C5A17B]/45'
                    }`}
                  >
                    <img
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      loading="lazy"
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                )}

                {/* Card Copy */}
                <div
                  className={`flex flex-col flex-1 ${
                    isArch ? 'pt-5 px-3' : isCheesecakeTile ? 'p-7 sm:p-8 justify-between' : 'p-6'
                  }`}
                >
                  <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#8C414D]">
                    {item.editionLabel}
                  </p>
                  <h3 className="font-editorial text-2xl font-semibold text-[#4D302B] mt-1">
                    {item.title}
                  </h3>
                  <p className="font-editorial italic text-base text-[#8A653E] mt-0.5">
                    &ldquo;{item.tagline}&rdquo;
                  </p>
                  <p className="font-stationery text-xs sm:text-sm text-[#4D302B]/80 mt-2.5 leading-relaxed flex-1">
                    {item.description}
                  </p>

                  <div className="pt-4 mt-4 border-t border-dotted border-[#C5A17B]/65 flex items-center justify-between gap-3">
                    {item.galleryFilter ? (
                      <button
                        type="button"
                        onClick={() => onSelectGalleryFilter(item.galleryFilter!)}
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#4D302B] hover:text-[#8C414D] transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8C414D] rounded-sm"
                      >
                        <span>View Gallery</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    ) : (
                      <a
                        href="#menu"
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#4D302B] hover:text-[#8C414D] transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8C414D] rounded-sm"
                      >
                        <span>View Menu</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => onStartOrderWithCategory(item.orderCategory)}
                      className="px-4 py-2 text-xs font-medium text-[#FFF8ED] bg-[#4D302B] hover:bg-[#8C414D] rounded-full transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8C414D]"
                    >
                      Enquire Now
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
