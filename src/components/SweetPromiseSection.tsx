import React from 'react';
import {
  EgglessPromiseIcon,
  FreshlyMadeIcon,
  CustomisedLoveIcon,
  BakedScratchIcon,
  SewingButtonDetail,
} from './PatisserieDecor';

const PROMISES = [
  {
    title: '100% Eggless',
    subtitle: 'Pure vegetarian patisserie craft in every single bake.',
    Icon: EgglessPromiseIcon,
    buttonTone: 'cream' as const,
  },
  {
    title: 'Freshly Made',
    subtitle: 'Prepared exclusively to preorder, never frozen or stored.',
    Icon: FreshlyMadeIcon,
    buttonTone: 'blush' as const,
  },
  {
    title: 'Customised with Love',
    subtitle: 'Tailored flavours, shades, and details for your milestone.',
    Icon: CustomisedLoveIcon,
    buttonTone: 'chocolate' as const,
  },
  {
    title: 'Baked from Scratch',
    subtitle: 'Thoughtful ingredients, rich fillings, and patient finishing.',
    Icon: BakedScratchIcon,
    buttonTone: 'cream' as const,
  },
];

export const SweetPromiseSection: React.FC = () => {
  return (
    <section
      aria-label="Our Sweet Promise"
      className="bg-[#FFF8ED] border-b border-[#C5A17B]/45 py-12 sm:py-14"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-9">
          <p className="font-editorial italic text-2xl sm:text-[1.65rem] text-[#4D302B]">
            Because every little detail matters.
          </p>
          <p className="text-xs tracking-[0.18em] uppercase text-[#8C414D] mt-1">
            Baked from scratch, made from the heart
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {PROMISES.map(({ title, subtitle, Icon, buttonTone }) => (
            <div
              key={title}
              className="relative flex flex-col items-center text-center px-5 py-6 stationery-paper border border-[#C5A17B]/60 rounded-xl shadow-[0_6px_20px_-14px_rgba(77,48,43,0.1)]"
            >
              {/* Tiny sewing-button detail */}
              <div className="absolute top-2.5 right-2.5 opacity-75" aria-hidden="true">
                <SewingButtonDetail className="w-4 h-4" tone={buttonTone} />
              </div>

              <div className="w-12 h-12 rounded-full bg-[#F2D9DF]/45 border border-[#C5A17B]/70 flex items-center justify-center text-[#4D302B] mb-3">
                <Icon className="w-7 h-7" />
              </div>
              <h2 className="font-editorial text-xl font-semibold text-[#4D302B]">{title}</h2>
              <p className="font-stationery text-xs sm:text-sm text-[#4D302B]/75 mt-1.5 leading-relaxed">
                {subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
