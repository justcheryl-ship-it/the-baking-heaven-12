import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ChevronLeft, ChevronRight, X, Sparkles, Maximize2 } from 'lucide-react';
import {
  GALLERY_CAKES,
  GALLERY_FILTERS,
  GalleryCake,
  GalleryCategory,
} from '../data/bakeryData';
import { OrnamentalDivider, SatinRibbonBow } from './PatisserieDecor';

interface CakeAtelierSectionProps {
  activeFilter: GalleryCategory;
  onFilterChange: (filter: GalleryCategory) => void;
  selectedInspirationId?: string;
  onUseAsInspiration: (cake: GalleryCake) => void;
}

export const CakeAtelierSection: React.FC<CakeAtelierSectionProps> = ({
  activeFilter,
  onFilterChange,
  selectedInspirationId,
  onUseAsInspiration,
}) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const filteredCakes =
    activeFilter === 'All'
      ? GALLERY_CAKES
      : GALLERY_CAKES.filter((cake) => cake.categories.includes(activeFilter));

  const activeCake = lightboxIndex !== null ? filteredCakes[lightboxIndex] ?? null : null;

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredCakes.length === 0) return null;
      return (prev - 1 + filteredCakes.length) % filteredCakes.length;
    });
  }, [filteredCakes.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredCakes.length === 0) return null;
      return (prev + 1) % filteredCakes.length;
    });
  }, [filteredCakes.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    if (Math.abs(delta) > 45) {
      if (delta > 0) showPrev();
      else showNext();
    }
    touchStartX.current = null;
  };

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-[#FFFCF6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex justify-center mb-2">
            <SatinRibbonBow className="w-14 h-9" variant="blush" />
          </div>
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8C414D]">
            The Cake Atelier
          </p>
          <h2
            className="font-editorial text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold text-[#4D302B] leading-tight mt-1"
            style={{ textWrap: 'balance' }}
          >
            Little works of{' '}
            <span className="font-script text-[1.18em] text-[#8C414D] font-normal">
              edible art.
            </span>
          </h2>
          <p className="font-stationery text-sm sm:text-base text-[#4D302B]/80 mt-3 leading-relaxed">
            Every cake tells a story. Here are a few past creations from our kitchen—love a design
            but prefer a different flavour? Select any photograph as inspiration.
          </p>
          <OrnamentalDivider className="mt-5" />
        </div>

        {/* Category Filter Controls */}
        <div
          role="group"
          aria-label="Filter cake atelier portfolio"
          className="flex flex-wrap items-center justify-center gap-2 mb-10 sm:mb-12"
        >
          {GALLERY_FILTERS.map((filter) => {
            const isActive = filter === activeFilter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => {
                  onFilterChange(filter);
                  setLightboxIndex(null);
                }}
                aria-pressed={isActive}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-full transition-all duration-200 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8C414D] ${
                  isActive
                    ? 'bg-[#8C414D] text-[#FFF8ED] shadow-xs'
                    : 'bg-[#FFF8ED] text-[#4D302B]/85 border border-[#C5A17B]/75 hover:bg-[#F2D9DF]/50 hover:text-[#4D302B]'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Balanced Editorial Portfolio Grid (No Uneven Column Gaps) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredCakes.map((cake, index) => {
            const isArch = cake.frame === 'arch';
            const isScallop = cake.frame === 'scallop';
            const isSelected = selectedInspirationId === cake.id;

            return (
              <article
                key={cake.id}
                className={`flex flex-col bg-[#FFF8ED] border transition-all duration-200 overflow-hidden shadow-[0_8px_28px_-16px_rgba(77,48,43,0.14)] ${
                  isSelected
                    ? 'border-[#8C414D] ring-1 ring-[#C9919F]'
                    : 'border-[#C5A17B]/75 hover:border-[#C9919F]'
                } ${
                  isArch
                    ? 'rounded-t-[180px] rounded-b-2xl pt-3 px-3 pb-5'
                    : 'rounded-2xl overflow-hidden'
                }`}
              >
                {isScallop && (
                  <div className="h-2.5 w-full bg-[#F2D9DF]/70 relative" aria-hidden="true">
                    <div className="scallop-top-trim w-full absolute bottom-0" />
                  </div>
                )}

                <div className={isArch ? '' : 'p-3 pb-0'}>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    aria-label={`View larger photo of ${cake.title}`}
                    className={`group relative block w-full overflow-hidden bg-[#F2D9DF]/25 border border-[#C5A17B]/45 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8C414D] ${
                      isArch
                        ? 'rounded-t-[170px] rounded-b-xl aspect-[4/5]'
                        : 'rounded-xl aspect-[4/5]'
                    }`}
                  >
                    <img
                      src={cake.src}
                      alt={cake.alt}
                      loading="lazy"
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                    <span
                      className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#4D302B]/85 text-[#FFF8ED] text-[11px] font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                      aria-hidden="true"
                    >
                      <Maximize2 className="w-3 h-3" />
                      <span>Enlarge</span>
                    </span>
                  </button>
                </div>

                <div className={`flex flex-col flex-1 justify-between gap-3 ${isArch ? 'pt-4 px-3' : 'p-5 pt-4'}`}>
                  <div className="space-y-1.5">
                    <p className="text-xs font-medium text-[#8C414D]">
                      {cake.categories.join(' · ')}
                    </p>
                    <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#4D302B] leading-snug">
                      {cake.title}
                    </h3>
                    <p className="font-stationery text-xs sm:text-sm text-[#4D302B]/75 leading-relaxed">
                      {cake.subtitle}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onUseAsInspiration(cake)}
                    className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium rounded-full transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8C414D] ${
                      isSelected
                        ? 'bg-[#8C414D] text-[#FFF8ED]'
                        : 'bg-[#4D302B] text-[#FFF8ED] hover:bg-[#8C414D]'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#F2D9DF]" aria-hidden="true" />
                    <span>{isSelected ? 'Selected as Inspiration' : 'Use as Inspiration'}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Accessible Lightbox */}
      {activeCake && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeCake.title}
          onClick={closeLightbox}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-50 bg-[#261513]/92 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-[#FFF8ED] border border-[#C5A17B] rounded-2xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12"
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close gallery preview"
              className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-[#4D302B] text-[#FFF8ED] hover:bg-[#8C414D] flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A17B]"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="md:col-span-7 relative bg-[#F2D9DF]/30 flex items-center justify-center min-h-[280px] sm:min-h-[420px] max-h-[62vh] md:max-h-[82vh]">
              <img
                src={activeCake.src}
                alt={activeCake.alt}
                className="w-full h-full max-h-[62vh] md:max-h-[82vh] object-contain p-2 sm:p-4"
              />

              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous cake photograph"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#FFF8ED]/95 hover:bg-[#FFF8ED] text-[#4D302B] border border-[#C5A17B] flex items-center justify-center shadow-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8C414D]"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Next cake photograph"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#FFF8ED]/95 hover:bg-[#FFF8ED] text-[#4D302B] border border-[#C5A17B] flex items-center justify-center shadow-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8C414D]"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-[#FFF8ED]">
              <div className="space-y-3 pt-4 md:pt-0">
                <p className="text-xs font-medium text-[#8C414D]">
                  {activeCake.categories.join(' · ')}
                </p>
                <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#4D302B] leading-tight">
                  {activeCake.title}
                </h3>
                <p className="font-stationery text-sm text-[#4D302B]/80 leading-relaxed">
                  {activeCake.subtitle}
                </p>
                <p className="text-xs italic text-[#8A653E] pt-3 border-t border-[#C5A17B]/45">
                  Design inspiration only — pair this aesthetic with any flavour from our menu and
                  customise colours, size, and message.
                </p>
              </div>

              <div className="pt-6 space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    onUseAsInspiration(activeCake);
                    closeLightbox();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#FFF8ED] bg-[#8C414D] hover:bg-[#73323C] rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8C414D]"
                >
                  <Sparkles className="w-4 h-4 text-[#F2D9DF]" aria-hidden="true" />
                  <span>Use as Inspiration</span>
                </button>

                <div className="flex items-center justify-between text-xs text-[#4D302B]/70 tabular-nums">
                  <span>
                    {lightboxIndex + 1} of {filteredCakes.length}
                  </span>
                  <span>Swipe or arrow keys</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
