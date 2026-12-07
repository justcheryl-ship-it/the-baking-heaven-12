import React from 'react';
import {
  BakedScratchIcon,
  CakeSliceSketchIcon,
  OrnamentalDivider,
  PipingBagIcon,
  SewingButtonDetail,
  StrawberrySketchIcon,
} from './PatisserieDecor';

const STEPS = [
  {
    number: '01',
    title: 'Dream It',
    description: 'Choose your occasion, favourite flavour and cake inspiration.',
    Icon: StrawberrySketchIcon,
    buttonTone: 'blush' as const,
  },
  {
    number: '02',
    title: 'Tell Us About It',
    description:
      'Share your preferences and design requirements through our cake inquiry form or WhatsApp.',
    Icon: PipingBagIcon,
    buttonTone: 'cream' as const,
  },
  {
    number: '03',
    title: 'Make It Official',
    description:
      'Receive your personalised quotation and confirm your order with a 50% advance payment.',
    Icon: BakedScratchIcon,
    buttonTone: 'chocolate' as const,
  },
  {
    number: '04',
    title: 'Enjoy Your Little Heaven',
    description: 'Collect your freshly prepared cake or arrange delivery as agreed.',
    Icon: CakeSliceSketchIcon,
    buttonTone: 'blush' as const,
  },
];

export const HowItWorksSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 bg-[#FFFCF6] border-b border-[#C5A17B]/45">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8C414D]">
            How It Works
          </p>
          <h2
            className="font-editorial text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold text-[#4D302B] leading-tight mt-2"
            style={{ textWrap: 'balance' }}
          >
            Four simple steps to{' '}
            <span className="font-script text-[1.18em] text-[#8C414D] font-normal">
              your little heaven.
            </span>
          </h2>
          <p className="font-stationery italic text-base sm:text-lg text-[#8A653E] mt-2">
            Good things take time. Great cakes take two days.
          </p>
          <OrnamentalDivider className="mt-5" />
        </div>

        <div className="relative">
          {/* Delicate stitched connector line across desktop cards */}
          <div
            className="hidden lg:block absolute top-11 left-[12%] right-[12%] border-t-2 border-dashed border-[#C9919F]/65 pointer-events-none"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7 relative z-10">
            {STEPS.map(({ number, title, description, Icon, buttonTone }) => (
              <article
                key={number}
                className="relative stationery-paper border border-[#C5A17B]/80 rounded-2xl p-6 text-center flex flex-col items-center shadow-[0_8px_24px_-16px_rgba(77,48,43,0.14)]"
              >
                {/* Tiny sewing-button detail on recipe card corner */}
                <div className="absolute top-3 right-3 opacity-80" aria-hidden="true">
                  <SewingButtonDetail className="w-4 h-4" tone={buttonTone} />
                </div>

                {/* Ornamental numbered seal */}
                <div className="w-14 h-14 rounded-full bg-[#8C414D] text-[#FFF8ED] border-2 border-[#C5A17B] shadow-xs flex items-center justify-center mb-4">
                  <span className="font-editorial text-lg font-semibold tabular-nums tracking-wide">
                    {number}
                  </span>
                </div>

                <div className="text-[#4D302B] mb-2" aria-hidden="true">
                  <Icon className="w-6 h-6" />
                </div>

                <h3 className="font-editorial text-2xl font-semibold text-[#4D302B]">{title}</h3>
                <p className="font-stationery text-xs sm:text-sm text-[#4D302B]/80 mt-2 leading-relaxed">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-10 text-center">
          <p className="inline-block px-6 py-3 rounded-full bg-[#F2D9DF]/55 border border-[#C9919F] text-xs sm:text-sm text-[#4D302B] font-medium">
            Preorder only: Please place your order at least two days in advance · 50% advance
            confirms your booking.
          </p>
        </div>
      </div>
    </section>
  );
};
