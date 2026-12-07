import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { FLAVOUR_MENU, MenuTabId } from '../data/bakeryData';
import {
  AntiqueCornerFlourish,
  CakeSliceSketchIcon,
  OrnamentalDivider,
  PipingBagIcon,
  StrawberrySketchIcon,
} from './PatisserieDecor';

interface FlavourBookSectionProps {
  selectedFlavour?: string;
  onSelectFlavourForOrder: (flavour: string, categoryHint?: string) => void;
}

export const FlavourBookSection: React.FC<FlavourBookSectionProps> = ({
  selectedFlavour,
  onSelectFlavourForOrder,
}) => {
  const [activeTab, setActiveTab] = useState<MenuTabId>('bestsellers');
  const currentTab = FLAVOUR_MENU.find((t) => t.id === activeTab) ?? FLAVOUR_MENU[0];

  const getCategoryHint = (tabId: MenuTabId, item: string): string => {
    if (tabId === 'cheesecakes') return 'Cheesecake';
    if (item.toLowerCase().includes('dry cake')) return 'Dry cake';
    if (item.toLowerCase().includes('brownie')) return 'Brownies';
    return 'Celebration cake';
  };

  return (
    <section id="menu" className="py-16 sm:py-24 bg-[#FFF8ED] border-b border-[#C5A17B]/45">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center justify-center gap-3 text-[#4D302B] mb-2">
            <PipingBagIcon className="w-6 h-6" />
            <span className="text-xs font-medium tracking-[0.2em] uppercase text-[#8C414D]">
              The Flavour Book
            </span>
            <StrawberrySketchIcon className="w-6 h-6" />
          </div>

          <h2
            className="font-editorial text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold text-[#4D302B] leading-tight"
            style={{ textWrap: 'balance' }}
          >
            Find your favourite{' '}
            <span className="font-script text-[1.18em] text-[#8C414D] font-normal">
              little indulgence.
            </span>
          </h2>
          <p className="font-stationery text-sm sm:text-base text-[#4D302B]/80 mt-3 leading-relaxed">
            Choose a flavour, bring your inspiration, and let us create something uniquely yours.
          </p>
          <OrnamentalDivider className="mt-5" />
        </div>

        {/* Antique Printed-Menu Stationery Ledger */}
        <div className="relative stationery-paper border border-[#C5A17B] rounded-2xl p-3 sm:p-5 shadow-[0_18px_48px_-20px_rgba(77,48,43,0.16)]">
          <div className="relative border border-[#C5A17B]/70 rounded-xl px-5 py-8 sm:px-11 sm:py-11">
            {/* Corner Flourishes */}
            <AntiqueCornerFlourish
              position="tl"
              className="w-6 h-6 text-[#C5A17B] absolute top-2.5 left-2.5"
            />
            <AntiqueCornerFlourish
              position="tr"
              className="w-6 h-6 text-[#C5A17B] absolute top-2.5 right-2.5"
            />
            <AntiqueCornerFlourish
              position="bl"
              className="w-6 h-6 text-[#C5A17B] absolute bottom-2.5 left-2.5"
            />
            <AntiqueCornerFlourish
              position="br"
              className="w-6 h-6 text-[#C5A17B] absolute bottom-2.5 right-2.5"
            />

            {/* Patisserie Menu Category Tabs */}
            <div
              role="tablist"
              aria-label="Flavour Menu Categories"
              className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 pb-7 border-b border-[#C5A17B]/45"
            >
              {FLAVOUR_MENU.map((tab) => {
                const isActive = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`panel-${tab.id}`}
                    id={`tab-${tab.id}`}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-5 py-2.5 text-sm font-medium rounded-full transition-all duration-200 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8C414D] ${
                      isActive
                        ? 'bg-[#8C414D] text-[#FFF8ED] shadow-xs border border-[#8C414D]'
                        : 'bg-[#FFF8ED] text-[#4D302B] border border-[#C5A17B]/80 hover:bg-[#F2D9DF]/50'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Menu Ledger Content */}
            <div
              role="tabpanel"
              id={`panel-${currentTab.id}`}
              aria-labelledby={`tab-${currentTab.id}`}
              className="pt-8"
            >
              <div className="text-center mb-8">
                <p className="font-script text-3xl text-[#8C414D] leading-none">
                  Carte des Saveurs
                </p>
                <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#4D302B] mt-1">
                  {currentTab.label}
                </h3>
                <p className="font-stationery italic text-sm sm:text-base text-[#8A653E] mt-1">
                  {currentTab.subtitle}
                </p>
              </div>

              <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-2.5">
                {currentTab.items.map((item, idx) => {
                  const isSelected = selectedFlavour === item;
                  return (
                    <li
                      key={item}
                      className="flex items-center justify-between gap-3 py-3 border-b border-dotted border-[#C5A17B]/75"
                    >
                      <div className="flex items-baseline gap-3 min-w-0">
                        <span className="text-xs font-medium text-[#8C414D] tabular-nums shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="font-stationery text-base sm:text-[1.06rem] font-medium text-[#4D302B] truncate">
                          {item}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          onSelectFlavourForOrder(item, getCategoryHint(currentTab.id, item))
                        }
                        className={`inline-flex items-center gap-1 px-3 py-1 text-xs font-medium rounded-full transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8C414D] ${
                          isSelected
                            ? 'bg-[#8C414D] text-[#FFF8ED]'
                            : 'text-[#8C414D] hover:text-[#4D302B] hover:bg-[#F2D9DF]/55'
                        }`}
                        title={`Select ${item} in Dream Cake Builder`}
                      >
                        {isSelected ? (
                          <>
                            <Check className="w-3 h-3" aria-hidden="true" />
                            <span>Chosen</span>
                          </>
                        ) : (
                          <span>Select</span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>

              {/* Quotation Notice & CTA */}
              <div className="mt-10 pt-7 border-t border-[#C5A17B]/55 text-center space-y-5">
                <div className="inline-flex items-center gap-2 text-[#4D302B]" aria-hidden="true">
                  <CakeSliceSketchIcon className="w-6 h-6" />
                </div>
                <p className="font-stationery text-sm sm:text-base text-[#4D302B]/85 max-w-2xl mx-auto leading-relaxed">
                  Every creation is unique. Pricing depends on flavour, size, design and
                  customisation. Contact us for your personalised quotation.
                </p>

                <div>
                  <a
                    href="#order"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3 text-sm font-medium text-[#FFF8ED] bg-[#4D302B] hover:bg-[#8C414D] rounded-full border border-[#C5A17B]/65 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#8C414D]"
                  >
                    <span>Request a Quote</span>
                    <ArrowRight className="w-4 h-4 text-[#C5A17B]" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
