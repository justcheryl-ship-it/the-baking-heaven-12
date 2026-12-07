import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle, RotateCcw, X } from 'lucide-react';
import {
  BRAND,
  CUSTOMER_TESTIMONIALS,
  CustomerTestimonial,
  FEEDBACK_WHATSAPP_MESSAGE,
} from '../data/bakeryData';
import {
  AntiqueCornerFlourish,
  OrnamentalDivider,
  SatinRibbonBow,
  StitchedHeartSvg,
} from './PatisserieDecor';

const LoveNoteCard: React.FC<{
  item: CustomerTestimonial;
  index: number;
}> = ({ item, index }) => {
  const bowVariant = index % 2 === 0 ? 'blush' : 'ivory';

  return (
    <article
      className="group relative h-full flex flex-col stationery-paper border border-[#C9919F]/90 rounded-2xl p-2.5 shadow-[0_12px_32px_-20px_rgba(77,48,43,0.2)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_-18px_rgba(77,48,43,0.26)] soft-reveal"
      style={{ animationDelay: `${index * 90}ms` }}
    >
      {/* Delicate satin ribbon bow perched at the top */}
      <div
        className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20 transition-transform duration-300 group-hover:rotate-3 pointer-events-none"
        aria-hidden="true"
      >
        <SatinRibbonBow className="w-12 h-8" variant={bowVariant} />
      </div>

      {/* Inner fine champagne-gold stationery frame */}
      <div className="relative flex-1 flex flex-col border border-[#C5A17B]/65 rounded-xl px-5 pt-7 pb-5">
        <AntiqueCornerFlourish
          position="tl"
          className="w-4 h-4 text-[#C5A17B] absolute top-2 left-2 pointer-events-none"
        />
        <AntiqueCornerFlourish
          position="br"
          className="w-4 h-4 text-[#C5A17B] absolute bottom-2 right-2 pointer-events-none"
        />

        {/* Ornamental quotation flourish & honest feedback-summary label */}
        <div className="flex items-center justify-between gap-2 mb-2">
          <span
            className="font-editorial text-4xl leading-none text-[#C9919F] select-none -mt-2"
            aria-hidden="true"
          >
            &ldquo;
          </span>
          <span className="inline-flex items-center gap-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[#8A653E]">
            <span>Feedback Note</span>
            <StitchedHeartSvg className="w-3 h-3 text-[#8C414D]" />
          </span>
        </div>

        <h3 className="font-editorial text-xl sm:text-[1.4rem] font-semibold text-[#4D302B] leading-snug">
          {item.title}
        </h3>

        <p className="font-stationery text-sm text-[#4D302B]/85 leading-relaxed mt-3 flex-1">
          {item.summary}
        </p>

        <dl className="pt-4 mt-5 border-t border-dotted border-[#C5A17B]/75 space-y-1.5 text-xs">
          <div>
            <dt className="text-[10px] uppercase tracking-[0.12em] text-[#8C414D] font-medium">
              Product
            </dt>
            <dd className="font-stationery text-sm font-medium text-[#4D302B] mt-0.5">
              {item.product}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-2 pt-1 text-[#8A653E]">
            <dt className="sr-only">Source</dt>
            <dd className="italic">{item.source}</dd>
            <StitchedHeartSvg className="w-3.5 h-3.5 text-[#C9919F] shrink-0" />
          </div>
        </dl>
      </div>
    </article>
  );
};

export const SweetWordsSection: React.FC = () => {
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const [activeSlide, setActiveSlide] = useState(0);
  const [composerOpen, setComposerOpen] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState(FEEDBACK_WHATSAPP_MESSAGE);

  const totalSlides = CUSTOMER_TESTIMONIALS.length;

  const scrollToSlide = (index: number) => {
    const wrappedIndex = ((index % totalSlides) + totalSlides) % totalSlides;
    setActiveSlide(wrappedIndex);

    const track = carouselRef.current;
    if (!track) return;
    const cardEl = track.children[wrappedIndex] as HTMLElement | undefined;
    if (cardEl) {
      const targetLeft = cardEl.offsetLeft - (track.clientWidth - cardEl.clientWidth) / 2;
      track.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: 'smooth',
      });
    }
  };

  const handleCarouselScroll = () => {
    const track = carouselRef.current;
    if (!track) return;
    const trackCenter = track.scrollLeft + track.clientWidth / 2;
    let closestIdx = 0;
    let minDistance = Infinity;

    Array.from(track.children).forEach((child, idx) => {
      const el = child as HTMLElement;
      const elCenter = el.offsetLeft + el.clientWidth / 2;
      const distance = Math.abs(trackCenter - elCenter);
      if (distance < minDistance) {
        minDistance = distance;
        closestIdx = idx;
      }
    });

    if (closestIdx !== activeSlide) {
      setActiveSlide(closestIdx);
    }
  };

  const handleCarouselKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollToSlide(activeSlide - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollToSlide(activeSlide + 1);
    }
  };

  const handleOpenComposer = () => {
    setComposerOpen((prev) => {
      const next = !prev;
      if (next) {
        window.requestAnimationFrame(() => {
          textareaRef.current?.focus();
        });
      }
      return next;
    });
  };

  const feedbackWhatsappHref = `${BRAND.whatsappUrl}?text=${encodeURIComponent(
    feedbackMessage.trim() || FEEDBACK_WHATSAPP_MESSAGE,
  )}`;

  return (
    <section
      id="sweet-words"
      aria-labelledby="sweet-words-heading"
      className="py-16 sm:py-24 gingham-linen border-t border-[#C5A17B]/45 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center justify-center gap-2.5 mb-2" aria-hidden="true">
            <StitchedHeartSvg className="w-4 h-4 text-[#8C414D]" />
            <SatinRibbonBow className="w-16 h-10" variant="blush" />
            <StitchedHeartSvg className="w-4 h-4 text-[#8C414D]" />
          </div>
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8C414D]">
            Love letters to our little bakery
          </p>
          <h2
            id="sweet-words-heading"
            className="font-editorial text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold text-[#4D302B] leading-tight mt-1"
            style={{ textWrap: 'balance' }}
          >
            Sweet{' '}
            <span className="font-script text-[1.18em] text-[#8C414D] font-normal">Words</span>
          </h2>
          <p className="font-stationery italic text-base sm:text-lg text-[#8A653E] mt-2">
            Every celebration has a story. Here are a few we&apos;re grateful to be part of.
          </p>
          <OrnamentalDivider className="mt-5" />
        </div>

        {/* Desktop & Tablet: 4 Balanced Stationery Love-Note Cards */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7 items-stretch pt-4">
          {CUSTOMER_TESTIMONIALS.map((item, idx) => (
            <LoveNoteCard key={item.id} item={item} index={idx} />
          ))}
        </div>

        {/* Mobile: Accessible Swipeable Stationery Carousel */}
        <div
          role="region"
          tabIndex={0}
          aria-roledescription="carousel"
          aria-label="Customer feedback notes"
          onKeyDown={handleCarouselKeyDown}
          className="md:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8C414D] rounded-2xl"
        >
          <div
            ref={carouselRef}
            onScroll={handleCarouselScroll}
            className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth gap-4 pt-5 pb-3 px-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
          >
            {CUSTOMER_TESTIMONIALS.map((item, idx) => (
              <div
                key={item.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${idx + 1} of ${totalSlides}: ${item.title}`}
                className="w-[86%] sm:w-[72%] shrink-0 snap-center flex"
              >
                <div className="w-full">
                  <LoveNoteCard item={item} index={idx} />
                </div>
              </div>
            ))}
          </div>

          {/* Accessible Mobile Carousel Navigation Controls */}
          <div className="mt-5 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => scrollToSlide(activeSlide - 1)}
              aria-label="Previous feedback note"
              className="w-10 h-10 rounded-full bg-[#FFF8ED] border border-[#C5A17B] text-[#4D302B] hover:bg-[#F2D9DF]/55 flex items-center justify-center shadow-xs transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8C414D]"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-0.5" role="group" aria-label="Choose feedback note">
              {CUSTOMER_TESTIMONIALS.map((item, idx) => {
                const isActive = idx === activeSlide;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSlide(idx)}
                    aria-label={`View feedback note ${idx + 1}: ${item.title}`}
                    aria-current={isActive ? 'true' : undefined}
                    className="min-w-[28px] min-h-[36px] inline-flex items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8C414D]"
                  >
                    <span
                      className={`h-2.5 rounded-full transition-all block ${
                        isActive ? 'w-7 bg-[#8C414D]' : 'w-2.5 bg-[#C5A17B]/65 hover:bg-[#C9919F]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => scrollToSlide(activeSlide + 1)}
              aria-label="Next feedback note"
              className="w-10 h-10 rounded-full bg-[#FFF8ED] border border-[#C5A17B] text-[#4D302B] hover:bg-[#F2D9DF]/55 flex items-center justify-center shadow-xs transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8C414D]"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <p className="text-center text-xs text-[#8A653E] mt-2 tabular-nums" aria-live="polite">
            {activeSlide + 1} of {totalSlides} · Swipe or use arrows
          </p>
        </div>

        {/* Customer Feedback CTA Card ("Have we sweetened your day?") */}
        <div className="max-w-2xl mx-auto mt-14 sm:mt-16">
          <div className="relative stationery-paper border border-[#C9919F] rounded-2xl p-3 shadow-[0_14px_38px_-20px_rgba(77,48,43,0.18)]">
            <div className="relative border border-[#C5A17B]/75 rounded-xl px-5 py-8 sm:px-9 sm:py-10 text-center">
              <AntiqueCornerFlourish
                position="tl"
                className="w-5 h-5 text-[#C5A17B] absolute top-2.5 left-2.5 pointer-events-none"
              />
              <AntiqueCornerFlourish
                position="tr"
                className="w-5 h-5 text-[#C5A17B] absolute top-2.5 right-2.5 pointer-events-none"
              />
              <AntiqueCornerFlourish
                position="bl"
                className="w-5 h-5 text-[#C5A17B] absolute bottom-2.5 left-2.5 pointer-events-none"
              />
              <AntiqueCornerFlourish
                position="br"
                className="w-5 h-5 text-[#C5A17B] absolute bottom-2.5 right-2.5 pointer-events-none"
              />

              <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#4D302B]">
                Have we sweetened your day?
              </h3>
              <p className="font-stationery italic text-sm sm:text-base text-[#8A653E] mt-1.5">
                We&apos;d love to hear your little story, too.
              </p>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={handleOpenComposer}
                  aria-expanded={composerOpen}
                  aria-controls="feedback-note-composer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm sm:text-base font-medium text-[#FFF8ED] bg-[#8C414D] hover:bg-[#73323C] rounded-full border border-[#C5A17B]/70 shadow-sm transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#8C414D]"
                >
                  <span>Leave a Little Love ♡</span>
                </button>
              </div>

              {/* Editable Prefilled Love-Note Composer before sending on WhatsApp */}
              {composerOpen && (
                <div
                  id="feedback-note-composer"
                  className="mt-7 pt-6 border-t border-dotted border-[#C5A17B] text-left space-y-4 soft-reveal"
                >
                  <div className="flex items-center justify-between gap-3">
                    <label
                      htmlFor="feedback-message-textarea"
                      className="text-xs sm:text-sm font-medium text-[#4D302B]"
                    >
                      Personalise your message before opening WhatsApp:
                    </label>
                    <button
                      type="button"
                      onClick={() => setComposerOpen(false)}
                      aria-label="Close feedback note editor"
                      className="p-1.5 rounded-full text-[#4D302B]/70 hover:text-[#4D302B] hover:bg-[#F2D9DF]/45 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <textarea
                    ref={textareaRef}
                    id="feedback-message-textarea"
                    rows={8}
                    value={feedbackMessage}
                    onChange={(e) => setFeedbackMessage(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#FFF8ED] border border-[#C5A17B] font-stationery text-sm text-[#4D302B] leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#8C414D]"
                  />

                  <div className="flex flex-col sm:flex-row items-center gap-3">
                    <a
                      href={feedbackWhatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-[#FFF8ED] bg-[#8C414D] hover:bg-[#73323C] rounded-full border border-[#C5A17B]/70 shadow-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#8C414D]"
                    >
                      <MessageCircle className="w-4 h-4 text-[#F2D9DF]" aria-hidden="true" />
                      <span>Send on WhatsApp ♡</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setFeedbackMessage(FEEDBACK_WHATSAPP_MESSAGE)}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-3 text-xs font-medium text-[#4D302B] bg-[#FFF8ED] hover:bg-[#F2D9DF]/45 rounded-full border border-[#C5A17B] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8C414D]"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Reset Note</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
