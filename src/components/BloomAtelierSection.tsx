import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Sparkles, X } from 'lucide-react';
import {
  BOUQUET_ITEMS,
  BOUQUET_PAIRED_ARRANGEMENT,
  BouquetItem,
} from '../data/bakeryData';
import {
  BotanicalRoseSketchSvg,
  OrnamentalDivider,
  SatinRibbonBow,
  ScallopedSectionDivider,
} from './PatisserieDecor';

interface BloomAtelierSectionProps {
  selectedBouquetId?: string;
  onCustomiseBouquet: (bouquet: BouquetItem) => void;
}

export const BloomAtelierSection: React.FC<BloomAtelierSectionProps> = ({
  selectedBouquetId,
  onCustomiseBouquet,
}) => {
  const [pairedViewIdx, setPairedViewIdx] = useState<number>(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const activePairedView = BOUQUET_PAIRED_ARRANGEMENT.views[pairedViewIdx];

  const pairedAsBouquetItem: BouquetItem = {
    id: BOUQUET_PAIRED_ARRANGEMENT.id,
    name: `${activePairedView.label} (${BOUQUET_PAIRED_ARRANGEMENT.views.map((v) => v.label).join(' / ')})`,
    subtitle: BOUQUET_PAIRED_ARRANGEMENT.subtitle,
    src: activePairedView.src,
    alt: activePairedView.alt,
    defaultStyle: BOUQUET_PAIRED_ARRANGEMENT.defaultStyle,
    defaultWrapColour: BOUQUET_PAIRED_ARRANGEMENT.defaultWrapColour,
    defaultFlowerColour: BOUQUET_PAIRED_ARRANGEMENT.defaultFlowerColour,
  };

  // All 7 authentic bouquet photos available in the lightbox sequence
  const lightboxItems: BouquetItem[] = [
    ...BOUQUET_ITEMS,
    ...BOUQUET_PAIRED_ARRANGEMENT.views.map((v) => ({
      id: BOUQUET_PAIRED_ARRANGEMENT.id,
      name: v.label,
      subtitle: `${v.caption} · Alternate view of our heart-shaped rose gift arrangement.`,
      src: v.src,
      alt: v.alt,
      defaultStyle: BOUQUET_PAIRED_ARRANGEMENT.defaultStyle,
      defaultWrapColour: BOUQUET_PAIRED_ARRANGEMENT.defaultWrapColour,
      defaultFlowerColour: BOUQUET_PAIRED_ARRANGEMENT.defaultFlowerColour,
    })),
  ];

  const activeLightboxItem =
    lightboxIndex !== null ? lightboxItems[lightboxIndex] ?? null : null;

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + lightboxItems.length) % lightboxItems.length;
    });
  }, [lightboxItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % lightboxItems.length;
    });
  }, [lightboxItems.length]);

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
    <section
      id="bouquets"
      className="py-16 sm:py-24 bg-[#FFF8ED] border-t border-[#C5A17B]/45 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center justify-center gap-3 mb-2">
            <BotanicalRoseSketchSvg className="w-8 h-8" />
            <SatinRibbonBow className="w-14 h-9" variant="blush" />
            <BotanicalRoseSketchSvg className="w-8 h-8 scale-x-[-1]" />
          </div>
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#9B2335]">
            Personalised Bouquets &amp; Gifting
          </p>
          <h2
            className="font-editorial text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold text-[#4D302B] leading-tight mt-1"
            style={{ textWrap: 'balance' }}
          >
            The Bloom Atelier
          </h2>
          <p className="font-editorial italic text-xl sm:text-2xl text-[#9B2335] mt-2">
            &ldquo;Some feelings are better expressed in flowers.&rdquo;
          </p>
          <p className="font-stationery text-sm sm:text-base text-[#4D302B]/80 mt-3 leading-relaxed">
            From timeless roses to chocolate-filled surprises, discover thoughtfully arranged
            bouquets made for your special moments.
          </p>
          <OrnamentalDivider className="mt-5" />
        </div>

        {/* 6-Card Editorial Arched Gallery (5 Individual Bouquets + 1 Paired Alternate-View Arrangement) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {BOUQUET_ITEMS.map((bouquet, index) => {
            const isSelected = selectedBouquetId === bouquet.id;
            return (
              <article
                key={bouquet.id}
                className={`group relative flex flex-col bg-[#FFFCF6] border rounded-t-[185px] rounded-b-2xl pt-3 px-3 pb-5 transition-all duration-200 hover:-translate-y-1 shadow-[0_10px_30px_-18px_rgba(77,48,43,0.16)] ${
                  isSelected
                    ? 'border-[#9B2335] ring-1 ring-[#C9919F]'
                    : 'border-[#C5A17B]/80 hover:border-[#C9919F]'
                }`}
              >
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20 transition-transform duration-300 group-hover:rotate-3 pointer-events-none" aria-hidden="true">
                  <SatinRibbonBow className="w-12 h-8" variant="blush" />
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`View larger photo of ${bouquet.name}`}
                  className="relative block w-full aspect-[3/4] overflow-hidden rounded-t-[175px] rounded-b-xl bg-[#F2D9DF]/25 border border-[#C5A17B]/55 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9B2335]"
                >
                  <img
                    src={bouquet.src}
                    alt={bouquet.alt}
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

                <div className="flex flex-col flex-1 justify-between gap-4 pt-4 px-3">
                  <div>
                    <p className="text-xs font-medium text-[#9B2335]">
                      {bouquet.defaultStyle} · {bouquet.defaultWrapColour} Wrap
                    </p>
                    <h3 className="font-editorial text-2xl font-semibold text-[#4D302B] mt-1">
                      {bouquet.name}
                    </h3>
                    <p className="font-stationery text-xs sm:text-sm text-[#4D302B]/75 mt-1.5 leading-relaxed">
                      {bouquet.subtitle}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onCustomiseBouquet(bouquet)}
                    className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium rounded-full transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9B2335] ${
                      isSelected
                        ? 'bg-[#9B2335] text-[#FFF8ED]'
                        : 'bg-[#4D302B] text-[#FFF8ED] hover:bg-[#9B2335]'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#F2D9DF]" aria-hidden="true" />
                    <span>
                      {isSelected ? 'Selected for Customisation' : 'Customise this bouquet'}
                    </span>
                  </button>
                </div>
              </article>
            );
          })}

          {/* Final Card: Paired Gift Arrangement (Wrapped in Romance & The Heart of Heaven — Alternate Views) */}
          <article
            className={`group relative flex flex-col bg-[#FFFCF6] border rounded-t-[185px] rounded-b-2xl pt-3 px-3 pb-5 transition-all duration-200 hover:-translate-y-1 shadow-[0_10px_30px_-18px_rgba(77,48,43,0.16)] ${
              selectedBouquetId === BOUQUET_PAIRED_ARRANGEMENT.id
                ? 'border-[#9B2335] ring-1 ring-[#C9919F]'
                : 'border-[#C5A17B]/80 hover:border-[#C9919F]'
            }`}
          >
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20 transition-transform duration-300 group-hover:rotate-3 pointer-events-none" aria-hidden="true">
              <SatinRibbonBow className="w-12 h-8" variant="ivory" />
            </div>

            <button
              type="button"
              onClick={() => setLightboxIndex(BOUQUET_ITEMS.length + pairedViewIdx)}
              aria-label={`View larger photo of ${activePairedView.label}`}
              className="relative block w-full aspect-[3/4] overflow-hidden rounded-t-[175px] rounded-b-xl bg-[#F2D9DF]/25 border border-[#C5A17B]/55 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9B2335]"
            >
              <img
                src={activePairedView.src}
                alt={activePairedView.alt}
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

            <div className="flex flex-col flex-1 justify-between gap-3.5 pt-4 px-3">
              <div>
                <p className="text-xs font-medium text-[#9B2335]">
                  Alternate Views · {activePairedView.caption}
                </p>
                <h3 className="font-editorial text-2xl font-semibold text-[#4D302B] mt-1">
                  {activePairedView.label}
                </h3>
                <p className="font-stationery text-xs sm:text-sm text-[#4D302B]/75 mt-1.5 leading-relaxed">
                  {BOUQUET_PAIRED_ARRANGEMENT.subtitle}
                </p>

                {/* Interactive Alternate-View Switcher with Thumbnails */}
                <div
                  role="group"
                  aria-label="Switch gift arrangement view"
                  className="mt-3 grid grid-cols-2 gap-2"
                >
                  {BOUQUET_PAIRED_ARRANGEMENT.views.map((view, idx) => {
                    const active = pairedViewIdx === idx;
                    return (
                      <button
                        key={view.id}
                        type="button"
                        onClick={() => setPairedViewIdx(idx)}
                        aria-pressed={active}
                        className={`flex items-center gap-2 p-1.5 rounded-xl border text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9B2335] ${
                          active
                            ? 'bg-[#F2D9DF]/55 border-[#9B2335] text-[#4D302B]'
                            : 'bg-[#FFF8ED] border-[#C5A17B]/65 text-[#4D302B]/75 hover:bg-[#F2D9DF]/25'
                        }`}
                      >
                        <img
                          src={view.src}
                          alt={view.label}
                          loading="lazy"
                          className="w-8 h-10 rounded-md object-cover shrink-0 border border-[#C5A17B]/50"
                        />
                        <span className="text-[11px] font-medium leading-tight">{view.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onCustomiseBouquet(pairedAsBouquetItem)}
                className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium rounded-full transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9B2335] ${
                  selectedBouquetId === BOUQUET_PAIRED_ARRANGEMENT.id
                    ? 'bg-[#9B2335] text-[#FFF8ED]'
                    : 'bg-[#4D302B] text-[#FFF8ED] hover:bg-[#9B2335]'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-[#F2D9DF]" aria-hidden="true" />
                <span>
                  {selectedBouquetId === BOUQUET_PAIRED_ARRANGEMENT.id
                    ? 'Selected for Customisation'
                    : 'Customise this bouquet'}
                </span>
              </button>
            </div>
          </article>
        </div>

        {/* Section Closing Handwritten Line */}
        <div className="mt-14 text-center space-y-4">
          <ScallopedSectionDivider />
          <p className="font-script text-3xl sm:text-4xl text-[#9B2335] pt-2">
            For the moments that deserve a little more magic.
          </p>
        </div>
      </div>

      {/* Accessible Bouquet Lightbox */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.name}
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
              aria-label="Close bouquet preview"
              className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-[#4D302B] text-[#FFF8ED] hover:bg-[#9B2335] flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A17B]"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="md:col-span-7 relative bg-[#F2D9DF]/30 flex items-center justify-center min-h-[280px] sm:min-h-[420px] max-h-[62vh] md:max-h-[82vh]">
              <img
                src={activeLightboxItem.src}
                alt={activeLightboxItem.alt}
                className="w-full h-full max-h-[62vh] md:max-h-[82vh] object-contain p-2 sm:p-4"
              />

              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous bouquet photograph"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#FFF8ED]/95 hover:bg-[#FFF8ED] text-[#4D302B] border border-[#C5A17B] flex items-center justify-center shadow-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9B2335]"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Next bouquet photograph"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#FFF8ED]/95 hover:bg-[#FFF8ED] text-[#4D302B] border border-[#C5A17B] flex items-center justify-center shadow-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9B2335]"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-[#FFF8ED]">
              <div className="space-y-3 pt-4 md:pt-0">
                <p className="text-xs font-medium text-[#9B2335]">
                  {activeLightboxItem.defaultStyle} · {activeLightboxItem.defaultWrapColour} Wrap
                </p>
                <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#4D302B] leading-tight">
                  {activeLightboxItem.name}
                </h3>
                <p className="font-stationery text-sm text-[#4D302B]/80 leading-relaxed">
                  {activeLightboxItem.subtitle}
                </p>
                <p className="text-xs italic text-[#8A653E] pt-3 border-t border-[#C5A17B]/45">
                  Every bouquet is arranged to order—customise flower tones, chocolates, wrapping
                  sheet colours, and gift notes. Availability and quotation are confirmed directly
                  by the owner.
                </p>
              </div>

              <div className="pt-6 space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    onCustomiseBouquet(activeLightboxItem);
                    closeLightbox();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#FFF8ED] bg-[#9B2335] hover:bg-[#7F1B2A] rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9B2335]"
                >
                  <Sparkles className="w-4 h-4 text-[#F2D9DF]" aria-hidden="true" />
                  <span>Customise this bouquet</span>
                </button>

                <div className="flex items-center justify-between text-xs text-[#4D302B]/70 tabular-nums">
                  <span>
                    {lightboxIndex + 1} of {lightboxItems.length}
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
