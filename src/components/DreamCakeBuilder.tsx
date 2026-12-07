import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Image as ImageIcon,
  MessageCircle,
  Sparkles,
  X,
} from 'lucide-react';
import { BRAND, BouquetItem, FLAVOUR_MENU, GalleryCake } from '../data/bakeryData';
import {
  AntiqueCornerFlourish,
  OrnamentalDivider,
  SatinRibbonBow,
  StitchedHeartSvg,
} from './PatisserieDecor';
import {
  BOUQUET_TIME_SLOTS,
  BouquetInquiryState,
  BouquetLiveSummaryCard,
  BuildYourBloomFields,
  formatReadableDateIST,
  getTodayIST,
  resolveBouquetDisplayValues,
} from './BuildYourBloomFields';

export type InquiryType = 'Cake' | 'Bouquet' | 'Cake & Bouquet';

const OCCASIONS = [
  'Birthday',
  'Anniversary',
  'Engagement',
  'Wedding',
  'Just Because',
  'Other',
];

const PRODUCT_CATEGORIES = [
  'Celebration cake',
  'Bento cake',
  'Premium or tiered cake',
  'Cheesecake',
  'Dry cake',
  'Brownies',
  'Other',
];

const SIZE_OPTIONS_BY_CATEGORY: Record<string, string[]> = {
  'Bento cake': ['Bento (250g – 300g)', 'Heart-Shaped Bento', 'Custom Bento Size'],
  'Celebration cake': ['500g (Half kg)', '1 kg', '1.5 kg', '2 kg'],
  'Premium or tiered cake': [
    '1.5 kg (2-Tier)',
    '2 kg (2-Tier)',
    '3 kg+ (3-Tier)',
    'Custom Tiered Size',
  ],
  Cheesecake: ['500g (Half kg)', '1 kg', 'Mini Portions / Jars'],
  'Dry cake': ['250g Pack', '500g Loaf / Clamshell', '1 kg Gift Pack'],
  Brownies: [
    'Box of 3 Brownies',
    'Box of 6 Brownies',
    'Box of 9 Brownies',
    'Box of 12 Brownies',
  ],
  Other: ['500g (Half kg)', '1 kg', 'Custom Weight / Quantity'],
};

const DESIGN_STYLES = [
  'I have my own inspiration!',
  'Floral',
  'Minimal',
  'Vintage',
  'Cute and Playful',
  'Chocolate',
  'Elegant and Grand',
  'Custom Theme',
];

const TIME_SLOTS = [
  'Morning (10:00 AM – 1:00 PM)',
  'Afternoon (1:00 PM – 5:00 PM)',
  'Evening (5:00 PM – 8:00 PM)',
  'Flexible / To be discussed',
];

const STEP_LABELS = ['Celebration', 'Creation', 'Make It Yours', 'Sweet Details', 'Review'];

export interface CakeInquiryState {
  customerName: string;
  occasion: string;
  customOccasion: string;
  productCategory: string;
  flavour: string;
  sizeWeight: string;
  designStyles: string[];
  preferredColours: string;
  cakeMessage: string;
  additionalDesignNotes: string;
  requiredDate: string;
  preferredTime: string;
  handoverPreference: 'Pickup (Recommended)' | 'Delivery (To be discussed)';
  extraNotes: string;
}

interface DreamCakeBuilderProps {
  inquiryType: InquiryType;
  onInquiryTypeChange: (next: InquiryType) => void;
  selectedInspiration: GalleryCake | null;
  onClearInspiration: () => void;
  presetCategory?: string;
  presetFlavour?: string;
  presetVersion: number;
  selectedBouquet: BouquetItem | null;
  onClearBouquet: () => void;
  bouquetVersion: number;
}

function getMinPreorderDateIST(): string {
  const istToday = getTodayIST();
  const [y, m, d] = istToday.split('-').map(Number);
  const utcPlusTwo = new Date(Date.UTC(y, m - 1, d + 2));
  return utcPlusTwo.toISOString().slice(0, 10);
}

function formatReadableDate(dateStr: string): string {
  return formatReadableDateIST(dateStr);
}

function getDefaultFlavourForCategory(category: string, currentFlavour: string): string {
  if (category === 'Brownies') return 'Brownies';
  if (category === 'Dry cake') {
    return currentFlavour.includes('Dry Cake') || currentFlavour === 'No Maida No Sugar'
      ? currentFlavour
      : 'Tutti Frutti Dry Cake';
  }
  if (category === 'Cheesecake') {
    const cheesecakeItems = FLAVOUR_MENU.find((t) => t.id === 'cheesecakes')?.items ?? [];
    return cheesecakeItems.includes(currentFlavour) ? currentFlavour : 'Lotus Biscoff';
  }
  return currentFlavour === 'Brownies' ? 'Signature Chocolate' : currentFlavour;
}

export const DreamCakeBuilder: React.FC<DreamCakeBuilderProps> = ({
  inquiryType,
  onInquiryTypeChange,
  selectedInspiration,
  onClearInspiration,
  presetCategory,
  presetFlavour,
  presetVersion,
  selectedBouquet,
  onClearBouquet,
  bouquetVersion,
}) => {
  const minDateIST = getMinPreorderDateIST();
  const todayIST = getTodayIST();

  const [step, setStep] = useState<number>(1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [bouquetErrors, setBouquetErrors] = useState<Record<string, string>>({});
  const [combinedErrors, setCombinedErrors] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);
  const [showReadyCelebration, setShowReadyCelebration] = useState(false);

  const [form, setForm] = useState<CakeInquiryState>({
    customerName: '',
    occasion: 'Birthday',
    customOccasion: '',
    productCategory: 'Celebration cake',
    flavour: 'Signature Chocolate',
    sizeWeight: '500g (Half kg)',
    designStyles: ['Floral'],
    preferredColours: '',
    cakeMessage: '',
    additionalDesignNotes: '',
    requiredDate: minDateIST,
    preferredTime: 'Evening (5:00 PM – 8:00 PM)',
    handoverPreference: 'Pickup (Recommended)',
    extraNotes: '',
  });

  const [bouquetForm, setBouquetForm] = useState<BouquetInquiryState>({
    customerName: '',
    occasion: 'Birthday',
    customOccasion: '',
    bouquetStyle: 'Flowers and chocolates',
    flowerType: 'Real flowers',
    flowerCount: '',
    flowerColour: 'Red',
    customFlowerColour: '',
    chocolatePreferences: ['Dairy Milk'],
    noChocolates: false,
    customChocolateNote: '',
    chocolateQuantity: '',
    wrappingColour: 'Pink',
    customWrappingColour: '',
    referenceDesignId: 'own-photo',
    requiredDate: minDateIST,
    preferredTime: BOUQUET_TIME_SLOTS[2],
    handoverPreference: 'Pickup (Recommended)',
    budgetInr: '',
    personalisedMessage: '',
    additionalNotes: '',
  });

  // Sync Cake preset updates from Gallery / Collections / Flavour Book
  useEffect(() => {
    if (presetVersion === 0) return;

    setForm((prev) => {
      const nextCat =
        presetCategory || selectedInspiration?.defaultProductCategory || prev.productCategory;
      const catSizes =
        SIZE_OPTIONS_BY_CATEGORY[nextCat] ?? SIZE_OPTIONS_BY_CATEGORY['Celebration cake'];
      const nextSize = catSizes.includes(prev.sizeWeight) ? prev.sizeWeight : catSizes[0];
      const nextFlavour = presetFlavour
        ? presetFlavour
        : getDefaultFlavourForCategory(nextCat, prev.flavour);

      return {
        ...prev,
        productCategory: nextCat,
        sizeWeight: nextSize,
        flavour: nextFlavour,
        designStyles: selectedInspiration
          ? Array.from(new Set([selectedInspiration.suggestedStyle, ...prev.designStyles]))
          : prev.designStyles,
      };
    });

    setStep((prevStep) => (prevStep === 5 ? 1 : prevStep));
  }, [presetVersion, presetCategory, presetFlavour, selectedInspiration]);

  // Sync Bouquet reference prefill from The Bloom Atelier
  useEffect(() => {
    if (bouquetVersion === 0 || !selectedBouquet) return;

    setBouquetForm((prev) => ({
      ...prev,
      referenceDesignId: selectedBouquet.id,
      bouquetStyle: selectedBouquet.defaultStyle,
      wrappingColour: selectedBouquet.defaultWrapColour,
      flowerColour: selectedBouquet.defaultFlowerColour,
      noChocolates: selectedBouquet.defaultStyle === 'Floral bouquet' ? prev.noChocolates : false,
    }));
    setBouquetErrors({});
  }, [bouquetVersion, selectedBouquet]);

  useEffect(() => {
    if (step !== 5 || inquiryType !== 'Cake') {
      setShowReadyCelebration(false);
      return;
    }
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    setShowReadyCelebration(true);
    const timer = window.setTimeout(() => setShowReadyCelebration(false), 2000);
    return () => window.clearTimeout(timer);
  }, [step, inquiryType]);

  const activeSizeOptions =
    SIZE_OPTIONS_BY_CATEGORY[form.productCategory] ?? SIZE_OPTIONS_BY_CATEGORY['Celebration cake'];

  const handleCategoryChange = (cat: string) => {
    const nextSizes = SIZE_OPTIONS_BY_CATEGORY[cat] ?? SIZE_OPTIONS_BY_CATEGORY['Celebration cake'];
    setForm((prev) => ({
      ...prev,
      productCategory: cat,
      sizeWeight: nextSizes.includes(prev.sizeWeight) ? prev.sizeWeight : nextSizes[0],
      flavour: getDefaultFlavourForCategory(cat, prev.flavour),
    }));
  };

  const toggleDesignStyle = (style: string) => {
    setForm((prev) => {
      const exists = prev.designStyles.includes(style);
      const next = exists
        ? prev.designStyles.filter((s) => s !== style)
        : [...prev.designStyles, style];
      return { ...prev, designStyles: next };
    });
  };

  const validateStep = (targetStep: number): boolean => {
    const nextErrors: Record<string, string> = {};

    if (targetStep === 1) {
      if (!form.customerName.trim()) {
        nextErrors.customerName = 'Please enter your name so we know who we are baking for.';
      }
      if (form.occasion === 'Other' && !form.customOccasion.trim()) {
        nextErrors.customOccasion = 'Please tell us briefly what you are celebrating.';
      }
    }

    if (targetStep === 2) {
      if (!form.productCategory) {
        nextErrors.productCategory = 'Please select a product category.';
      }
      if (!form.flavour) {
        nextErrors.flavour = 'Please choose a flavour from our menu.';
      }
      if (!form.sizeWeight.trim()) {
        nextErrors.sizeWeight = 'Please indicate an approximate weight, size, or quantity.';
      }
    }

    if (targetStep === 3) {
      if (form.designStyles.length === 0 && !selectedInspiration) {
        nextErrors.designStyles =
          'Please pick at least one design preference (or select "I have my own inspiration!").';
      }
    }

    if (targetStep === 4) {
      if (!form.requiredDate) {
        nextErrors.requiredDate = 'Please choose your required date.';
      } else if (form.requiredDate < minDateIST) {
        nextErrors.requiredDate = `Good things take time. Great cakes take two days — please choose ${formatReadableDate(minDateIST)} or later (IST).`;
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const validateBouquetForm = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (!bouquetForm.customerName.trim()) {
      nextErrors.customerName = 'Please enter your name so we know who we are crafting this for.';
    }
    if (bouquetForm.occasion === 'Other' && !bouquetForm.customOccasion.trim()) {
      nextErrors.customOccasion = 'Please specify the occasion.';
    }
    if (
      bouquetForm.bouquetStyle !== 'Chocolate bouquet' &&
      bouquetForm.flowerType !== 'No flowers' &&
      bouquetForm.flowerColour === 'Other' &&
      !bouquetForm.customFlowerColour.trim()
    ) {
      nextErrors.customFlowerColour = 'Please specify your preferred flower colour.';
    }
    if (bouquetForm.wrappingColour === 'Other' && !bouquetForm.customWrappingColour.trim()) {
      nextErrors.customWrappingColour = 'Please specify your preferred wrapping sheet colour.';
    }
    if (!bouquetForm.requiredDate) {
      nextErrors.requiredDate = 'Please select your required date.';
    } else if (bouquetForm.requiredDate < todayIST) {
      nextErrors.requiredDate = `Please select today (${formatReadableDate(todayIST)}) or a future date.`;
    }

    setBouquetErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const validateCombinedForm = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (!form.customerName.trim()) {
      nextErrors.customerName = 'Please enter your name.';
    }
    if (form.occasion === 'Other' && !form.customOccasion.trim()) {
      nextErrors.customOccasion = 'Please specify the occasion.';
    }
    if (!form.sizeWeight.trim()) {
      nextErrors.sizeWeight = 'Please indicate an approximate cake size or quantity.';
    }
    if (!form.requiredDate) {
      nextErrors.requiredDate = 'Please choose your required date.';
    } else if (form.requiredDate < minDateIST) {
      nextErrors.requiredDate = `Since this pairing includes a freshly baked cake, please select ${formatReadableDate(minDateIST)} or later (IST).`;
    }
    if (
      bouquetForm.bouquetStyle !== 'Chocolate bouquet' &&
      bouquetForm.flowerType !== 'No flowers' &&
      bouquetForm.flowerColour === 'Other' &&
      !bouquetForm.customFlowerColour.trim()
    ) {
      nextErrors.customFlowerColour = 'Please specify your preferred flower colour.';
    }
    if (bouquetForm.wrappingColour === 'Other' && !bouquetForm.customWrappingColour.trim()) {
      nextErrors.customWrappingColour = 'Please specify your preferred wrapping sheet colour.';
    }

    setCombinedErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const scrollToFirstError = () => {
    window.requestAnimationFrame(() => {
      const firstAlert = document.querySelector('#order [role="alert"]');
      if (firstAlert) {
        firstAlert.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((s) => Math.min(5, s + 1));
    }
  };

  const handleBack = () => {
    setErrors({});
    setStep((s) => Math.max(1, s - 1));
  };

  // --- Resolved Cake Data ---
  const resolvedOccasion =
    form.occasion === 'Other' && form.customOccasion.trim()
      ? form.customOccasion.trim()
      : form.occasion;

  const resolvedDesignStyle = [
    ...(selectedInspiration ? [`Inspired by: ${selectedInspiration.title}`] : []),
    ...form.designStyles,
  ].join(', ');

  const resolvedRequirements = [form.additionalDesignNotes.trim(), form.extraNotes.trim()]
    .filter(Boolean)
    .join(' | ');

  // --- Resolved Bouquet Data ---
  const resolvedBouquet = resolveBouquetDisplayValues(bouquetForm);

  // Build Cake-only WhatsApp message
  const cakeWhatsappMessage = `Hello The Baking Heaven 12!

I'd love to enquire about a customised cake creation.

Name: ${form.customerName.trim() || 'Not provided'}
Occasion: ${resolvedOccasion}
Product: ${form.productCategory}
Flavour: ${form.flavour}
Approximate Size/Weight: ${form.sizeWeight}
Design Style: ${resolvedDesignStyle || 'Open to suggestions'}
Preferred Colours: ${form.preferredColours.trim() || 'Not specified'}
Cake Message: ${form.cakeMessage.trim() || 'None'}
Required Date: ${formatReadableDate(form.requiredDate)} (${form.requiredDate})
Preferred Time: ${form.preferredTime}
Pickup/Delivery: ${form.handoverPreference}
Additional Requirements: ${resolvedRequirements || 'None'}

Please let me know the availability and personalised quotation. Thank you!`;

  // Build Bouquet-only WhatsApp message
  const bouquetFlowerLines = resolvedBouquet.showFlowers
    ? `Flower Type: ${bouquetForm.flowerType}${
        resolvedBouquet.hasFlowers && bouquetForm.flowerCount.trim()
          ? `\nNumber of Flowers: ${bouquetForm.flowerCount.trim()}`
          : ''
      }${resolvedBouquet.hasFlowers ? `\nPreferred Flower Colour: ${resolvedBouquet.flowerColour}` : ''}`
    : '';

  const bouquetChocolateLines = resolvedBouquet.showChocolates
    ? `Chocolate Preferences: ${resolvedBouquet.chocolateSummary}${
        !bouquetForm.noChocolates && bouquetForm.chocolateQuantity.trim()
          ? `\nPreferred Chocolate Quantity: ${bouquetForm.chocolateQuantity.trim()}`
          : ''
      }`
    : '';

  const bouquetWhatsappMessage = `Hello The Baking Heaven 12!

I'd love to enquire about a personalised bouquet.

Name: ${bouquetForm.customerName.trim() || 'Not provided'}
Occasion: ${resolvedBouquet.occasion}
Bouquet Style: ${bouquetForm.bouquetStyle}
${bouquetFlowerLines ? `${bouquetFlowerLines}\n` : ''}${bouquetChocolateLines ? `${bouquetChocolateLines}\n` : ''}Wrapping Sheet Colour: ${resolvedBouquet.wrappingColour}
Reference Design: ${resolvedBouquet.referenceLabel}
Required Date: ${formatReadableDate(bouquetForm.requiredDate)} (${bouquetForm.requiredDate})
Preferred Time: ${bouquetForm.preferredTime}
Pickup/Delivery: ${bouquetForm.handoverPreference}${
    bouquetForm.budgetInr.trim() ? `\nOptional Budget (INR): ${bouquetForm.budgetInr.trim()}` : ''
  }
Personalised Gift Message: ${bouquetForm.personalisedMessage.trim() || 'None'}
Additional Bouquet Instructions: ${bouquetForm.additionalNotes.trim() || 'None'}

Please let me know the availability, preparation timeline, and personalised quotation. Thank you!`;

  // Build Combined Cake & Bouquet WhatsApp message
  const combinedWhatsappMessage = `Hello The Baking Heaven 12!

I'd love to enquire about pairing a customised cake and a personalised bouquet ("The Perfect Pair").

Name: ${form.customerName.trim() || 'Not provided'}
Occasion: ${resolvedOccasion}
Required Date: ${formatReadableDate(form.requiredDate)} (${form.requiredDate})
Preferred Time: ${form.preferredTime}
Pickup/Delivery: ${form.handoverPreference}

--- CAKE DETAILS ---
Product: ${form.productCategory}
Flavour: ${form.flavour}
Approximate Size/Weight: ${form.sizeWeight}
Design Style: ${resolvedDesignStyle || 'Open to suggestions'}
Preferred Colours: ${form.preferredColours.trim() || 'Not specified'}
Cake Message: ${form.cakeMessage.trim() || 'None'}
Cake Notes: ${resolvedRequirements || 'None'}

--- BOUQUET DETAILS ---
Bouquet Style: ${bouquetForm.bouquetStyle}
${bouquetFlowerLines ? `${bouquetFlowerLines}\n` : ''}${bouquetChocolateLines ? `${bouquetChocolateLines}\n` : ''}Wrapping Sheet Colour: ${resolvedBouquet.wrappingColour}
Reference Design: ${resolvedBouquet.referenceLabel}${
    bouquetForm.budgetInr.trim() ? `\nOptional Bouquet Budget (INR): ${bouquetForm.budgetInr.trim()}` : ''
  }
Gift Card / Ribbon Note: ${bouquetForm.personalisedMessage.trim() || 'None'}
Bouquet Instructions: ${bouquetForm.additionalNotes.trim() || 'None'}

Please let me know the availability, preparation details, and personalised quotation. Thank you!`;

  const activeWhatsappMessage =
    inquiryType === 'Cake'
      ? cakeWhatsappMessage
      : inquiryType === 'Bouquet'
        ? bouquetWhatsappMessage
        : combinedWhatsappMessage;

  const whatsappHref = `${BRAND.whatsappUrl}?text=${encodeURIComponent(activeWhatsappMessage)}`;

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(activeWhatsappMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSwitchInquiryType = (nextType: InquiryType) => {
    if (nextType === 'Bouquet') {
      setBouquetForm((prev) => ({
        ...prev,
        customerName: form.customerName.trim() ? form.customerName : prev.customerName,
      }));
    } else {
      setForm((prev) => ({
        ...prev,
        customerName:
          !prev.customerName.trim() && bouquetForm.customerName.trim()
            ? bouquetForm.customerName
            : prev.customerName,
      }));
    }
    setErrors({});
    setBouquetErrors({});
    setCombinedErrors({});
    onInquiryTypeChange(nextType);
  };

  const isBrownieOrDry =
    form.productCategory === 'Brownies' || form.productCategory === 'Dry cake';

  const combinedBouquetPreviewForm: BouquetInquiryState = {
    ...bouquetForm,
    customerName: form.customerName,
    occasion: form.occasion,
    customOccasion: form.customOccasion,
    requiredDate: form.requiredDate,
    preferredTime: form.preferredTime,
    handoverPreference:
      form.handoverPreference === 'Pickup (Recommended)'
        ? 'Pickup (Recommended)'
        : 'Delivery (Subject to confirmation)',
  };

  return (
    <section id="order" className="py-16 sm:py-24 bg-[#FFF8ED] relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex justify-center mb-2">
            <SatinRibbonBow className="w-16 h-10" variant="blush" />
          </div>
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8C414D]">
            {inquiryType === 'Bouquet'
              ? 'Customise Your Bouquet'
              : inquiryType === 'Cake & Bouquet'
                ? 'Combined Celebration Inquiry'
                : 'Design Your Dream Cake'}
          </p>
          <h2
            className="font-editorial text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold text-[#4D302B] leading-tight mt-1"
            style={{ textWrap: 'balance' }}
          >
            {inquiryType === 'Bouquet' ? (
              <>
                Build Your{' '}
                <span className="font-script text-[1.18em] text-[#9B2335] font-normal">
                  Bloom.
                </span>
              </>
            ) : inquiryType === 'Cake & Bouquet' ? (
              <>
                Your Cake &amp;{' '}
                <span className="font-script text-[1.18em] text-[#9B2335] font-normal">
                  Bouquet Pairing.
                </span>
              </>
            ) : (
              <>
                Let&apos;s bake{' '}
                <span className="font-script text-[1.18em] text-[#8C414D] font-normal">
                  something beautiful.
                </span>
              </>
            )}
          </h2>
          <p className="font-stationery italic text-base sm:text-lg text-[#8A653E] mt-2">
            {inquiryType === 'Bouquet'
              ? 'A little love, a few petals, and everything in between.'
              : inquiryType === 'Cake & Bouquet'
                ? 'A slice of sweetness. A bunch of happiness.'
                : 'Your occasion. Your imagination. Your little slice of heaven.'}
          </p>
          <OrnamentalDivider className="mt-5" />
        </div>

        {/* 3-Way Inquiry Type Selector */}
        <div className="mb-8 flex justify-center">
          <div
            role="group"
            aria-label="Select Inquiry Type"
            className="inline-grid grid-cols-[minmax(0,0.85fr)_minmax(0,0.95fr)_minmax(0,1.4fr)] sm:grid-cols-3 p-1.5 rounded-full bg-[#FFFCF6] border border-[#C5A17B] shadow-xs gap-1 w-full max-w-md"
          >
            {(['Cake', 'Bouquet', 'Cake & Bouquet'] as InquiryType[]).map((mode) => {
              const active = inquiryType === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => handleSwitchInquiryType(mode)}
                  aria-pressed={active}
                  className={`px-2 sm:px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all whitespace-nowrap ${
                    active
                      ? mode === 'Cake'
                        ? 'bg-[#8C414D] text-[#FFF8ED] shadow-xs'
                        : 'bg-[#9B2335] text-[#FFF8ED] shadow-xs'
                      : 'text-[#4D302B] hover:bg-[#F2D9DF]/45'
                  }`}
                >
                  {mode}
                </button>
              );
            })}
          </div>
        </div>

        {/* Attached Gallery Cake Inspiration Card (Cake & Combined Modes) */}
        {inquiryType !== 'Bouquet' && selectedInspiration && (
          <div className="mb-6 max-w-4xl mx-auto bg-[#F2D9DF]/45 border border-[#C9919F] rounded-2xl p-4 flex items-center justify-between gap-4 shadow-xs">
            <div className="flex items-center gap-4 min-w-0">
              <img
                src={selectedInspiration.src}
                alt={selectedInspiration.alt}
                loading="lazy"
                className="w-14 h-16 rounded-lg object-cover border border-[#C5A17B] shrink-0"
              />
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#8C414D]">Cake Inspiration Attached</p>
                <p className="font-editorial text-lg sm:text-xl font-semibold text-[#4D302B] truncate">
                  {selectedInspiration.title}
                </p>
                <p className="text-xs text-[#4D302B]/75">
                  Pair this design reference with any flavour from our Flavour Book.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClearInspiration}
              aria-label="Remove attached design inspiration"
              className="p-2 rounded-full text-[#4D302B]/70 hover:text-[#4D302B] hover:bg-[#FFF8ED] transition-colors shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* ============================================================
            MODE 1: CAKE (Original V2.0 5-Step Dream Cake Builder)
           ============================================================ */}
        {inquiryType === 'Cake' && (
          <div className="max-w-4xl mx-auto relative stationery-paper border border-[#C9919F] rounded-2xl overflow-hidden shadow-[0_20px_50px_-22px_rgba(77,48,43,0.18)]">
            <div className="h-2.5 w-full bg-[#F2D9DF]/70 relative" aria-hidden="true">
              <div className="scallop-top-trim w-full absolute bottom-0" />
            </div>

            <div className="p-4 sm:p-6">
              <div className="relative border border-[#C5A17B]/75 rounded-xl p-5 sm:p-8">
                <AntiqueCornerFlourish
                  position="tl"
                  className="w-5 h-5 text-[#C5A17B] absolute top-2 left-2 pointer-events-none"
                />
                <AntiqueCornerFlourish
                  position="tr"
                  className="w-5 h-5 text-[#C5A17B] absolute top-2 right-2 pointer-events-none"
                />

                {showReadyCelebration && (
                  <div
                    className="pointer-events-none absolute top-4 right-10 flex items-center gap-2 z-20"
                    aria-hidden="true"
                  >
                    <span className="heart-float inline-flex items-center gap-1 text-[#8C414D]">
                      <StitchedHeartSvg className="w-5 h-5" />
                      <StitchedHeartSvg className="w-4 h-4" />
                    </span>
                  </div>
                )}

                <nav aria-label="Cake Inquiry Steps" className="mb-8 pb-6 border-b border-[#C5A17B]/45">
                  <ol className="grid grid-cols-5 gap-2">
                    {STEP_LABELS.map((label, idx) => {
                      const stepNum = idx + 1;
                      const isCurrent = step === stepNum;
                      const isCompleted = step > stepNum;
                      return (
                        <li key={label} className="flex flex-col items-center text-center">
                          <button
                            type="button"
                            onClick={() => {
                              if (stepNum < step) {
                                setErrors({});
                                setStep(stepNum);
                              }
                            }}
                            disabled={stepNum > step}
                            className={`w-10 h-10 rounded-full flex items-center justify-center font-editorial text-sm font-semibold tabular-nums transition-colors ${
                              isCurrent
                                ? 'bg-[#8C414D] text-[#FFF8ED] ring-2 ring-[#C5A17B]'
                                : isCompleted
                                  ? 'bg-[#4D302B] text-[#FFF8ED] hover:bg-[#8C414D] cursor-pointer'
                                  : 'bg-[#FFF8ED] text-[#4D302B]/45 border border-[#C5A17B]/70 cursor-default'
                            }`}
                            aria-current={isCurrent ? 'step' : undefined}
                          >
                            {isCompleted ? <Check className="w-4 h-4" /> : `0${stepNum}`}
                          </button>
                          <span
                            className={`mt-2 text-[11px] sm:text-xs font-medium leading-tight hidden sm:block ${
                              isCurrent ? 'text-[#8C414D] font-semibold' : 'text-[#4D302B]/65'
                            }`}
                          >
                            {label}
                          </span>
                        </li>
                      );
                    })}
                  </ol>
                  <p className="sm:hidden text-center text-xs font-medium text-[#8C414D] mt-3">
                    Step {step} of 5 · {STEP_LABELS[step - 1]}
                  </p>
                </nav>

                {step === 1 && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#4D302B]">
                        Step 1: Tell us about your celebration
                      </h3>
                      <p className="font-stationery text-sm text-[#4D302B]/75 mt-1">
                        Who are we baking for, and what sweet occasion are we celebrating?
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor="customer-name"
                        className="block text-sm font-medium text-[#4D302B] mb-2"
                      >
                        Your Name <span className="text-[#8C414D]">*</span>
                      </label>
                      <input
                        id="customer-name"
                        type="text"
                        value={form.customerName}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, customerName: e.target.value }));
                          if (errors.customerName)
                            setErrors((prev) => ({ ...prev, customerName: '' }));
                        }}
                        placeholder="e.g., Ananya Sharma"
                        className="w-full px-4 py-3 rounded-xl bg-[#FFF8ED] border border-[#C5A17B] text-[#4D302B] placeholder:text-[#4D302B]/40 focus:outline-none focus:ring-2 focus:ring-[#8C414D]"
                      />
                      {errors.customerName && (
                        <p role="alert" className="text-xs text-[#8C414D] mt-1.5 font-semibold">
                          {errors.customerName}
                        </p>
                      )}
                    </div>

                    <div>
                      <span className="block text-sm font-medium text-[#4D302B] mb-2.5">
                        Occasion
                      </span>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                        {OCCASIONS.map((occ) => {
                          const active = form.occasion === occ;
                          return (
                            <button
                              key={occ}
                              type="button"
                              onClick={() => setForm((prev) => ({ ...prev, occasion: occ }))}
                              aria-pressed={active}
                              className={`px-4 py-3 text-sm font-medium rounded-xl border transition-all text-left flex items-center justify-between ${
                                active
                                  ? 'bg-[#8C414D] text-[#FFF8ED] border-[#8C414D]'
                                  : 'bg-[#FFF8ED] text-[#4D302B] border-[#C5A17B]/75 hover:bg-[#F2D9DF]/45'
                              }`}
                            >
                              <span>{occ}</span>
                              {active && <Check className="w-4 h-4 text-[#FFF8ED]" aria-hidden="true" />}
                            </button>
                          );
                        })}
                      </div>

                      {form.occasion === 'Other' && (
                        <div className="mt-3">
                          <label htmlFor="custom-occasion" className="sr-only">
                            Specify your occasion
                          </label>
                          <input
                            id="custom-occasion"
                            type="text"
                            value={form.customOccasion}
                            onChange={(e) => {
                              setForm((prev) => ({ ...prev, customOccasion: e.target.value }));
                              if (errors.customOccasion)
                                setErrors((prev) => ({ ...prev, customOccasion: '' }));
                            }}
                            placeholder="e.g., Baby Shower, Farewell, Housewarming"
                            className="w-full px-4 py-3 rounded-xl bg-[#FFF8ED] border border-[#C5A17B] text-[#4D302B] placeholder:text-[#4D302B]/40 focus:outline-none focus:ring-2 focus:ring-[#8C414D]"
                          />
                          {errors.customOccasion && (
                            <p role="alert" className="text-xs text-[#8C414D] mt-1.5 font-semibold">
                              {errors.customOccasion}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#4D302B]">
                        Step 2: Choose your creation
                      </h3>
                      <p className="font-stationery text-sm text-[#4D302B]/75 mt-1">
                        Select a category, your favourite menu flavour, and approximate size or box
                        quantity.
                      </p>
                    </div>

                    <div>
                      <span className="block text-sm font-medium text-[#4D302B] mb-2.5">
                        Product Category
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                        {PRODUCT_CATEGORIES.map((cat) => {
                          const active = form.productCategory === cat;
                          return (
                            <button
                              key={cat}
                              type="button"
                              onClick={() => handleCategoryChange(cat)}
                              aria-pressed={active}
                              className={`px-4 py-2.5 text-sm font-medium rounded-xl border transition-all text-left flex items-center justify-between ${
                                active
                                  ? 'bg-[#8C414D] text-[#FFF8ED] border-[#8C414D]'
                                  : 'bg-[#FFF8ED] text-[#4D302B] border-[#C5A17B]/75 hover:bg-[#F2D9DF]/45'
                              }`}
                            >
                              <span>{cat}</span>
                              {active && <Check className="w-4 h-4 text-[#FFF8ED]" aria-hidden="true" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="flavour-select"
                          className="block text-sm font-medium text-[#4D302B] mb-2"
                        >
                          Flavour Selection
                        </label>
                        <select
                          id="flavour-select"
                          value={form.flavour}
                          onChange={(e) => setForm((prev) => ({ ...prev, flavour: e.target.value }))}
                          className="w-full px-4 py-3 rounded-xl bg-[#FFF8ED] border border-[#C5A17B] text-[#4D302B] focus:outline-none focus:ring-2 focus:ring-[#8C414D]"
                        >
                          {FLAVOUR_MENU.map((group) => (
                            <optgroup key={group.id} label={group.label}>
                              {group.items.map((item) => (
                                <option key={`${group.id}-${item}`} value={item}>
                                  {item}
                                </option>
                              ))}
                            </optgroup>
                          ))}
                          <optgroup label="Custom / Consultation">
                            <option value="Not sure yet — open to recommendations">
                              Not sure yet — open to recommendations
                            </option>
                          </optgroup>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="size-weight-preset"
                          className="block text-sm font-medium text-[#4D302B] mb-2"
                        >
                          {form.productCategory === 'Brownies'
                            ? 'Box Quantity'
                            : form.productCategory === 'Dry cake'
                              ? 'Pack Size / Weight'
                              : 'Approximate Weight or Size'}
                        </label>
                        <select
                          id="size-weight-preset"
                          value={
                            activeSizeOptions.includes(form.sizeWeight)
                              ? form.sizeWeight
                              : 'Custom'
                          }
                          onChange={(e) => {
                            if (e.target.value !== 'Custom') {
                              setForm((prev) => ({ ...prev, sizeWeight: e.target.value }));
                            } else {
                              setForm((prev) => ({ ...prev, sizeWeight: '' }));
                            }
                          }}
                          className="w-full px-4 py-3 rounded-xl bg-[#FFF8ED] border border-[#C5A17B] text-[#4D302B] focus:outline-none focus:ring-2 focus:ring-[#8C414D]"
                        >
                          {activeSizeOptions.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                          <option value="Custom">Enter custom weight / quantity</option>
                        </select>

                        {!activeSizeOptions.includes(form.sizeWeight) && (
                          <input
                            id="size-weight"
                            type="text"
                            value={form.sizeWeight}
                            onChange={(e) =>
                              setForm((prev) => ({ ...prev, sizeWeight: e.target.value }))
                            }
                            placeholder={
                              form.productCategory === 'Brownies'
                                ? 'e.g., 15 assorted brownies'
                                : 'e.g., 2.5 kg or custom dimensions'
                            }
                            className="mt-2.5 w-full px-4 py-2.5 rounded-xl bg-[#FFF8ED] border border-[#C5A17B] text-[#4D302B] placeholder:text-[#4D302B]/40 focus:outline-none focus:ring-2 focus:ring-[#8C414D]"
                          />
                        )}
                        {errors.sizeWeight && (
                          <p role="alert" className="text-xs text-[#8C414D] mt-1.5 font-semibold">
                            {errors.sizeWeight}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-6">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#4D302B]">
                          Step 3: Make it yours
                        </h3>
                        <p className="font-stationery text-sm text-[#4D302B]/75 mt-1">
                          {isBrownieOrDry
                            ? 'Tell us about any preferred toppings, gift notes, or presentation preferences.'
                            : 'Select a design style, bring your own inspiration, or pick a cake from our Atelier.'}
                        </p>
                      </div>

                      {!selectedInspiration && (
                        <a
                          href="#gallery"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8C414D] hover:text-[#4D302B] underline underline-offset-4 shrink-0"
                        >
                          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Browse Cake Atelier</span>
                        </a>
                      )}
                    </div>

                    <div>
                      <span className="block text-sm font-medium text-[#4D302B] mb-2.5">
                        Design Preferences (Select one or more)
                      </span>
                      <div className="flex flex-wrap gap-2.5">
                        {DESIGN_STYLES.map((style) => {
                          const active = form.designStyles.includes(style);
                          return (
                            <button
                              key={style}
                              type="button"
                              onClick={() => {
                                toggleDesignStyle(style);
                                if (errors.designStyles)
                                  setErrors((prev) => ({ ...prev, designStyles: '' }));
                              }}
                              aria-pressed={active}
                              className={`px-4 py-2 text-sm font-medium rounded-full border transition-all flex items-center gap-1.5 ${
                                active
                                  ? 'bg-[#8C414D] text-[#FFF8ED] border-[#8C414D]'
                                  : 'bg-[#FFF8ED] text-[#4D302B] border-[#C5A17B]/80 hover:bg-[#F2D9DF]/45'
                              }`}
                            >
                              {active && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                              <span>{style}</span>
                            </button>
                          );
                        })}
                      </div>
                      {errors.designStyles && (
                        <p role="alert" className="text-xs text-[#8C414D] mt-1.5 font-semibold">
                          {errors.designStyles}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="preferred-colours"
                          className="block text-sm font-medium text-[#4D302B] mb-2"
                        >
                          {isBrownieOrDry
                            ? 'Preferred Toppings / Finish'
                            : 'Preferred Colours'}
                        </label>
                        <input
                          id="preferred-colours"
                          type="text"
                          value={form.preferredColours}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, preferredColours: e.target.value }))
                          }
                          placeholder={
                            form.productCategory === 'Brownies'
                              ? 'e.g., Roasted hazelnuts, dark ganache & white choc'
                              : 'e.g., Dusty blush, ivory & antique gold'
                          }
                          className="w-full px-4 py-3 rounded-xl bg-[#FFF8ED] border border-[#C5A17B] text-[#4D302B] placeholder:text-[#4D302B]/40 focus:outline-none focus:ring-2 focus:ring-[#8C414D]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="cake-message"
                          className="block text-sm font-medium text-[#4D302B] mb-2"
                        >
                          {isBrownieOrDry
                            ? 'Gift Note (Optional)'
                            : 'Personalised Message on the Cake'}
                        </label>
                        <input
                          id="cake-message"
                          type="text"
                          value={form.cakeMessage}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, cakeMessage: e.target.value }))
                          }
                          placeholder='e.g., "Happy 25th Anniversary"'
                          className="w-full px-4 py-3 rounded-xl bg-[#FFF8ED] border border-[#C5A17B] text-[#4D302B] placeholder:text-[#4D302B]/40 focus:outline-none focus:ring-2 focus:ring-[#8C414D]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="design-notes"
                        className="block text-sm font-medium text-[#4D302B] mb-2"
                      >
                        Additional Design Requirements
                      </label>
                      <textarea
                        id="design-notes"
                        rows={3}
                        value={form.additionalDesignNotes}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, additionalDesignNotes: e.target.value }))
                        }
                        placeholder="Describe toppers, florals, buttercream textures, or any changes to an inspiration photograph..."
                        className="w-full px-4 py-3 rounded-xl bg-[#FFF8ED] border border-[#C5A17B] text-[#4D302B] placeholder:text-[#4D302B]/40 focus:outline-none focus:ring-2 focus:ring-[#8C414D]"
                      />
                    </div>

                    <div className="bg-[#F2D9DF]/45 border border-[#C9919F] rounded-xl p-4 flex items-start gap-3">
                      <ImageIcon
                        className="w-5 h-5 text-[#8C414D] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="text-xs sm:text-sm text-[#4D302B]/85 leading-relaxed">
                        <strong className="font-semibold text-[#4D302B]">
                          Have reference photographs?
                        </strong>{' '}
                        Files are not uploaded through this form—please attach and send your
                        reference photos manually inside our WhatsApp chat.
                      </div>
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#4D302B]">
                        Step 4: The sweet details
                      </h3>
                      <p className="font-stationery text-sm text-[#4D302B]/75 mt-1">
                        Good things take time. Please select a date at least two calendar days in
                        advance (Indian Standard Time).
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="required-date"
                          className="block text-sm font-medium text-[#4D302B] mb-2"
                        >
                          Required Date <span className="text-[#8C414D]">*</span>
                        </label>
                        <input
                          id="required-date"
                          type="date"
                          min={minDateIST}
                          value={form.requiredDate}
                          onChange={(e) => {
                            setForm((prev) => ({ ...prev, requiredDate: e.target.value }));
                            if (errors.requiredDate)
                              setErrors((prev) => ({ ...prev, requiredDate: '' }));
                          }}
                          className="w-full px-4 py-3 rounded-xl bg-[#FFF8ED] border border-[#C5A17B] text-[#4D302B] focus:outline-none focus:ring-2 focus:ring-[#8C414D]"
                        />
                        <p className="text-xs text-[#8A653E] mt-1">
                          Earliest preorder date (IST): {formatReadableDate(minDateIST)}
                        </p>
                        {errors.requiredDate && (
                          <p role="alert" className="text-xs text-[#8C414D] mt-1.5 font-semibold">
                            {errors.requiredDate}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="preferred-time"
                          className="block text-sm font-medium text-[#4D302B] mb-2"
                        >
                          Preferred Time
                        </label>
                        <select
                          id="preferred-time"
                          value={form.preferredTime}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, preferredTime: e.target.value }))
                          }
                          className="w-full px-4 py-3 rounded-xl bg-[#FFF8ED] border border-[#C5A17B] text-[#4D302B] focus:outline-none focus:ring-2 focus:ring-[#8C414D]"
                        >
                          {TIME_SLOTS.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <span className="block text-sm font-medium text-[#4D302B] mb-2.5">
                        Pickup or Delivery Preference
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {(
                          [
                            {
                              value: 'Pickup (Recommended)',
                              note: 'Safest option for delicate & tiered creations in Chitradurga.',
                            },
                            {
                              value: 'Delivery (To be discussed)',
                              note: 'Delivery arrangements are discussed directly on WhatsApp.',
                            },
                          ] as const
                        ).map((opt) => {
                          const active = form.handoverPreference === opt.value;
                          return (
                            <button
                              key={opt.value}
                              type="button"
                              onClick={() =>
                                setForm((prev) => ({ ...prev, handoverPreference: opt.value }))
                              }
                              aria-pressed={active}
                              className={`p-4 rounded-xl border text-left transition-all ${
                                active
                                  ? 'bg-[#8C414D] text-[#FFF8ED] border-[#8C414D]'
                                  : 'bg-[#FFF8ED] text-[#4D302B] border-[#C5A17B]/80 hover:bg-[#F2D9DF]/45'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-sm font-semibold">{opt.value}</span>
                                {active && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
                              </div>
                              <p
                                className={`text-xs mt-1 ${
                                  active ? 'text-[#FFF8ED]/85' : 'text-[#4D302B]/70'
                                }`}
                              >
                                {opt.note}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="extra-notes"
                        className="block text-sm font-medium text-[#4D302B] mb-2"
                      >
                        Additional Notes (Allergies, dietary requests, etc.)
                      </label>
                      <textarea
                        id="extra-notes"
                        rows={2}
                        value={form.extraNotes}
                        onChange={(e) => setForm((prev) => ({ ...prev, extraNotes: e.target.value }))}
                        placeholder="Any dietary preferences or special instructions..."
                        className="w-full px-4 py-3 rounded-xl bg-[#FFF8ED] border border-[#C5A17B] text-[#4D302B] placeholder:text-[#4D302B]/40 focus:outline-none focus:ring-2 focus:ring-[#8C414D]"
                      />
                    </div>
                  </div>
                )}

                {step === 5 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <p className="font-script text-3xl text-[#8C414D] leading-none">
                        Order Inquiry Card
                      </p>
                      <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#4D302B] mt-1">
                        Review your little creation
                      </h3>
                      <p className="font-stationery text-sm text-[#4D302B]/75 mt-1">
                        Review and edit any detail before sending your inquiry to Niyathi on WhatsApp.
                      </p>
                    </div>

                    <div className="bg-[#FFF8ED] border border-[#C5A17B] rounded-xl p-5 sm:p-6 space-y-4">
                      {selectedInspiration && (
                        <div className="flex items-center gap-3 pb-4 border-b border-[#C5A17B]/50">
                          <img
                            src={selectedInspiration.src}
                            alt={selectedInspiration.alt}
                            loading="lazy"
                            className="w-12 h-14 rounded-lg object-cover border border-[#C5A17B]"
                          />
                          <div>
                            <span className="text-xs text-[#8C414D] font-medium">
                              Inspiration Reference
                            </span>
                            <p className="font-editorial text-lg font-semibold text-[#4D302B]">
                              {selectedInspiration.title}
                            </p>
                          </div>
                        </div>
                      )}

                      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
                        <div className="py-1.5 border-b border-dotted border-[#C5A17B]/60">
                          <dt className="text-xs text-[#8C414D]">Name</dt>
                          <dd className="font-medium text-[#4D302B] mt-0.5">{form.customerName}</dd>
                        </div>
                        <div className="py-1.5 border-b border-dotted border-[#C5A17B]/60">
                          <dt className="text-xs text-[#8C414D]">Occasion</dt>
                          <dd className="font-medium text-[#4D302B] mt-0.5">{resolvedOccasion}</dd>
                        </div>
                        <div className="py-1.5 border-b border-dotted border-[#C5A17B]/60">
                          <dt className="text-xs text-[#8C414D]">Product Category</dt>
                          <dd className="font-medium text-[#4D302B] mt-0.5">
                            {form.productCategory}
                          </dd>
                        </div>
                        <div className="py-1.5 border-b border-dotted border-[#C5A17B]/60">
                          <dt className="text-xs text-[#8C414D]">Flavour</dt>
                          <dd className="font-medium text-[#4D302B] mt-0.5">{form.flavour}</dd>
                        </div>
                        <div className="py-1.5 border-b border-dotted border-[#C5A17B]/60">
                          <dt className="text-xs text-[#8C414D]">Approximate Size / Quantity</dt>
                          <dd className="font-medium text-[#4D302B] mt-0.5">{form.sizeWeight}</dd>
                        </div>
                        <div className="py-1.5 border-b border-dotted border-[#C5A17B]/60">
                          <dt className="text-xs text-[#8C414D]">Design Style</dt>
                          <dd className="font-medium text-[#4D302B] mt-0.5">
                            {resolvedDesignStyle || 'Open to suggestions'}
                          </dd>
                        </div>
                        <div className="py-1.5 border-b border-dotted border-[#C5A17B]/60">
                          <dt className="text-xs text-[#8C414D]">
                            {isBrownieOrDry ? 'Preferred Toppings / Finish' : 'Preferred Colours'}
                          </dt>
                          <dd className="font-medium text-[#4D302B] mt-0.5">
                            {form.preferredColours.trim() || 'Not specified'}
                          </dd>
                        </div>
                        <div className="py-1.5 border-b border-dotted border-[#C5A17B]/60">
                          <dt className="text-xs text-[#8C414D]">Message / Note</dt>
                          <dd className="font-medium text-[#4D302B] mt-0.5">
                            {form.cakeMessage.trim() || 'None'}
                          </dd>
                        </div>
                        <div className="py-1.5 border-b border-dotted border-[#C5A17B]/60">
                          <dt className="text-xs text-[#8C414D]">Required Date &amp; Time</dt>
                          <dd className="font-medium text-[#4D302B] mt-0.5">
                            {formatReadableDate(form.requiredDate)} · {form.preferredTime}
                          </dd>
                        </div>
                        <div className="py-1.5 border-b border-dotted border-[#C5A17B]/60">
                          <dt className="text-xs text-[#8C414D]">Pickup / Delivery</dt>
                          <dd className="font-medium text-[#4D302B] mt-0.5">
                            {form.handoverPreference}
                          </dd>
                        </div>
                        {resolvedRequirements && (
                          <div className="sm:col-span-2 py-1.5">
                            <dt className="text-xs text-[#8C414D]">Additional Requirements</dt>
                            <dd className="font-medium text-[#4D302B] mt-0.5">
                              {resolvedRequirements}
                            </dd>
                          </div>
                        )}
                      </dl>

                      <div className="pt-2 flex flex-wrap gap-3 text-xs">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="text-[#8C414D] hover:text-[#4D302B] underline underline-offset-4"
                        >
                          Edit Celebration
                        </button>
                        <span className="text-[#C5A17B]" aria-hidden="true">·</span>
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="text-[#8C414D] hover:text-[#4D302B] underline underline-offset-4"
                        >
                          Edit Creation
                        </button>
                        <span className="text-[#C5A17B]" aria-hidden="true">·</span>
                        <button
                          type="button"
                          onClick={() => setStep(3)}
                          className="text-[#8C414D] hover:text-[#4D302B] underline underline-offset-4"
                        >
                          Edit Design
                        </button>
                        <span className="text-[#C5A17B]" aria-hidden="true">·</span>
                        <button
                          type="button"
                          onClick={() => setStep(4)}
                          className="text-[#8C414D] hover:text-[#4D302B] underline underline-offset-4"
                        >
                          Edit Date &amp; Handover
                        </button>
                      </div>
                    </div>

                    <div className="bg-[#F2D9DF]/45 border border-[#C9919F] rounded-xl p-4 text-xs sm:text-sm text-[#4D302B]/85 leading-relaxed">
                      <strong>Please note:</strong> This inquiry is <strong>not</strong> a confirmed
                      order or automatic payment. Any reference photographs must be shared manually
                      in WhatsApp. The owner will confirm availability, final pricing, and timelines
                      (a 50% advance confirms your order).
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-4 text-sm sm:text-base font-medium text-[#FFF8ED] bg-[#8C414D] hover:bg-[#73323C] rounded-full border border-[#C5A17B]/70 shadow-md transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#8C414D]"
                      >
                        <MessageCircle className="w-4 h-4 text-[#F2D9DF]" aria-hidden="true" />
                        <span>Request a Quote on WhatsApp</span>
                        <StitchedHeartSvg className="w-4 h-4 text-[#FFF8ED]" />
                      </a>

                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-4 text-sm font-medium text-[#4D302B] bg-[#FFF8ED] hover:bg-[#F2D9DF]/45 rounded-full border border-[#C5A17B] transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8C414D]"
                      >
                        {copied ? (
                          <>
                            <Check className="w-4 h-4 text-[#8C414D]" aria-hidden="true" />
                            <span>Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" aria-hidden="true" />
                            <span>Copy Inquiry</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}

                <div className="mt-8 pt-6 border-t border-[#C5A17B]/45 flex items-center justify-between gap-4">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={handleBack}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#4D302B] bg-[#FFF8ED] hover:bg-[#F2D9DF]/45 rounded-full border border-[#C5A17B] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8C414D]"
                    >
                      <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                      <span>Back</span>
                    </button>
                  ) : (
                    <span className="text-xs text-[#8A653E]">
                      Text-only inquiries · WhatsApp {BRAND.whatsappDisplay}
                    </span>
                  )}

                  {step < 5 && (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-[#FFF8ED] bg-[#4D302B] hover:bg-[#8C414D] rounded-full border border-[#C5A17B]/55 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8C414D]"
                    >
                      <span>{step === 4 ? 'Review My Creation' : 'Next Step'}</span>
                      <ArrowRight className="w-4 h-4 text-[#C5A17B]" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            MODE 2: BOUQUET (Build Your Bloom Interactive Customiser)
           ============================================================ */}
        {inquiryType === 'Bouquet' && (
          <div className="relative stationery-paper border border-[#C9919F] rounded-2xl overflow-hidden shadow-[0_20px_50px_-22px_rgba(77,48,43,0.18)]">
            <div className="h-2.5 w-full bg-[#F2D9DF]/70 relative" aria-hidden="true">
              <div className="scallop-top-trim w-full absolute bottom-0" />
            </div>

            <div className="p-4 sm:p-6">
              <div className="relative border border-[#C5A17B]/75 rounded-xl p-5 sm:p-8">
                <AntiqueCornerFlourish
                  position="tl"
                  className="w-5 h-5 text-[#C5A17B] absolute top-2 left-2 pointer-events-none"
                />
                <AntiqueCornerFlourish
                  position="tr"
                  className="w-5 h-5 text-[#C5A17B] absolute top-2 right-2 pointer-events-none"
                />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Left: Build Your Bloom Controls */}
                  <div className="lg:col-span-7 space-y-6">
                    <div>
                      <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#4D302B]">
                        Build Your Bloom
                      </h3>
                      <p className="font-stationery text-sm text-[#4D302B]/75 mt-1">
                        Choose your style, flowers, chocolates, and wrapping sheet colours.
                      </p>
                    </div>

                    <BuildYourBloomFields
                      form={bouquetForm}
                      setForm={setBouquetForm}
                      errors={bouquetErrors}
                      clearError={(field) =>
                        setBouquetErrors((prev) => ({ ...prev, [field]: '' }))
                      }
                      selectedBouquet={selectedBouquet}
                      onClearBouquet={onClearBouquet}
                    />
                  </div>

                  {/* Right: Live Summary "Your Little Bundle of Joy" & Quote Request */}
                  <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
                    <BouquetLiveSummaryCard form={bouquetForm} title="Your Little Bundle of Joy" />

                    <div className="bg-[#F2D9DF]/45 border border-[#C9919F] rounded-xl p-4 text-xs text-[#4D302B]/85 leading-relaxed space-y-1.5">
                      <p>
                        <strong>Important Notice:</strong> Availability, preparation time, final
                        pricing, and inclusions are confirmed directly by Niyathi Jain.
                      </p>
                      <p>
                        Submitting this inquiry opens WhatsApp with your details—it does{' '}
                        <strong>not</strong> confirm an order or transfer image files automatically.
                        Please attach any own reference photo inside the WhatsApp chat.
                      </p>
                    </div>

                    {Object.values(bouquetErrors).some(Boolean) && (
                      <div
                        role="alert"
                        className="p-3 rounded-xl bg-[#9B2335]/10 border border-[#9B2335] text-xs text-[#9B2335] font-medium"
                      >
                        Please complete the highlighted required fields before opening WhatsApp.
                      </div>
                    )}

                    <div className="space-y-2.5">
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => {
                          if (!validateBouquetForm()) {
                            e.preventDefault();
                            scrollToFirstError();
                          }
                        }}
                        className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 text-sm sm:text-base font-medium text-[#FFF8ED] bg-[#9B2335] hover:bg-[#7F1B2A] rounded-full border border-[#C5A17B]/70 shadow-md transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#9B2335]"
                      >
                        <MessageCircle className="w-4 h-4 text-[#F2D9DF]" aria-hidden="true" />
                        <span>Request a Quote on WhatsApp</span>
                        <StitchedHeartSvg className="w-4 h-4 text-[#FFF8ED]" />
                      </a>

                      <button
                        type="button"
                        onClick={() => {
                          if (validateBouquetForm()) {
                            handleCopySummary();
                          } else {
                            scrollToFirstError();
                          }
                        }}
                        className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm font-medium text-[#4D302B] bg-[#FFF8ED] hover:bg-[#F2D9DF]/45 rounded-full border border-[#C5A17B] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9B2335]"
                      >
                        {copied ? (
                          <>
                            <Check className="w-4 h-4 text-[#9B2335]" aria-hidden="true" />
                            <span>Bouquet Inquiry Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" aria-hidden="true" />
                            <span>Copy Bouquet Summary</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            MODE 3: CAKE & BOUQUET (Combined Perfect Pair Inquiry)
           ============================================================ */}
        {inquiryType === 'Cake & Bouquet' && (
          <div className="relative stationery-paper border border-[#C9919F] rounded-2xl overflow-hidden shadow-[0_20px_50px_-22px_rgba(77,48,43,0.18)]">
            <div className="h-2.5 w-full bg-[#F2D9DF]/70 relative" aria-hidden="true">
              <div className="scallop-top-trim w-full absolute bottom-0" />
            </div>

            <div className="p-4 sm:p-6">
              <div className="relative border border-[#C5A17B]/75 rounded-xl p-5 sm:p-8">
                <AntiqueCornerFlourish
                  position="tl"
                  className="w-5 h-5 text-[#C5A17B] absolute top-2 left-2 pointer-events-none"
                />
                <AntiqueCornerFlourish
                  position="tr"
                  className="w-5 h-5 text-[#C5A17B] absolute top-2 right-2 pointer-events-none"
                />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Left: Combined Cake + Bouquet Form */}
                  <div className="lg:col-span-7 space-y-8">
                    {/* Shared Celebration & Schedule Details */}
                    <div className="space-y-4 pb-6 border-b border-[#C5A17B]/50">
                      <div>
                        <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#4D302B]">
                          1. Celebration &amp; Schedule
                        </h3>
                        <p className="font-stationery text-sm text-[#4D302B]/75 mt-1">
                          Because this pairing includes a freshly baked cake, please choose a date
                          at least two calendar days in advance (IST).
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="combined-name"
                            className="block text-sm font-medium text-[#4D302B] mb-2"
                          >
                            Your Name <span className="text-[#9B2335]">*</span>
                          </label>
                          <input
                            id="combined-name"
                            type="text"
                            value={form.customerName}
                            onChange={(e) => {
                              setForm((prev) => ({ ...prev, customerName: e.target.value }));
                              setCombinedErrors((prev) => ({ ...prev, customerName: '' }));
                            }}
                            placeholder="e.g., Ananya Sharma"
                            className="w-full px-4 py-3 rounded-xl bg-[#FFF8ED] border border-[#C5A17B] text-[#4D302B] placeholder:text-[#4D302B]/40 focus:outline-none focus:ring-2 focus:ring-[#9B2335]"
                          />
                          {combinedErrors.customerName && (
                            <p role="alert" className="text-xs text-[#9B2335] mt-1 font-semibold">
                              {combinedErrors.customerName}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="combined-occasion"
                            className="block text-sm font-medium text-[#4D302B] mb-2"
                          >
                            Occasion
                          </label>
                          <select
                            id="combined-occasion"
                            value={form.occasion}
                            onChange={(e) => {
                              setForm((prev) => ({ ...prev, occasion: e.target.value }));
                              setCombinedErrors((prev) => ({ ...prev, customOccasion: '' }));
                            }}
                            className="w-full px-4 py-3 rounded-xl bg-[#FFF8ED] border border-[#C5A17B] text-[#4D302B] focus:outline-none focus:ring-2 focus:ring-[#9B2335]"
                          >
                            {OCCASIONS.map((occ) => (
                              <option key={occ} value={occ}>
                                {occ}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {form.occasion === 'Other' && (
                        <div>
                          <label htmlFor="combined-custom-occasion" className="sr-only">
                            Specify occasion
                          </label>
                          <input
                            id="combined-custom-occasion"
                            type="text"
                            value={form.customOccasion}
                            onChange={(e) => {
                              setForm((prev) => ({ ...prev, customOccasion: e.target.value }));
                              setCombinedErrors((prev) => ({ ...prev, customOccasion: '' }));
                            }}
                            placeholder="Specify what you are celebrating..."
                            className="w-full px-4 py-2.5 rounded-xl bg-[#FFF8ED] border border-[#C5A17B] text-[#4D302B] focus:outline-none focus:ring-2 focus:ring-[#9B2335]"
                          />
                          {combinedErrors.customOccasion && (
                            <p role="alert" className="text-xs text-[#9B2335] mt-1 font-semibold">
                              {combinedErrors.customOccasion}
                            </p>
                          )}
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="combined-date"
                            className="block text-sm font-medium text-[#4D302B] mb-2"
                          >
                            Required Date <span className="text-[#9B2335]">*</span>
                          </label>
                          <input
                            id="combined-date"
                            type="date"
                            min={minDateIST}
                            value={form.requiredDate}
                            onChange={(e) => {
                              setForm((prev) => ({ ...prev, requiredDate: e.target.value }));
                              setCombinedErrors((prev) => ({ ...prev, requiredDate: '' }));
                            }}
                            className="w-full px-4 py-3 rounded-xl bg-[#FFF8ED] border border-[#C5A17B] text-[#4D302B] focus:outline-none focus:ring-2 focus:ring-[#9B2335]"
                          />
                          <p className="text-xs text-[#8A653E] mt-1">
                            Earliest cake preorder (IST): {formatReadableDate(minDateIST)}
                          </p>
                          {combinedErrors.requiredDate && (
                            <p role="alert" className="text-xs text-[#9B2335] mt-1 font-semibold">
                              {combinedErrors.requiredDate}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="combined-time"
                            className="block text-sm font-medium text-[#4D302B] mb-2"
                          >
                            Preferred Time
                          </label>
                          <select
                            id="combined-time"
                            value={form.preferredTime}
                            onChange={(e) =>
                              setForm((prev) => ({ ...prev, preferredTime: e.target.value }))
                            }
                            className="w-full px-4 py-3 rounded-xl bg-[#FFF8ED] border border-[#C5A17B] text-[#4D302B] focus:outline-none focus:ring-2 focus:ring-[#9B2335]"
                          >
                            {TIME_SLOTS.map((slot) => (
                              <option key={slot} value={slot}>
                                {slot}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <span className="block text-sm font-medium text-[#4D302B] mb-2.5">
                          Pickup or Delivery Preference
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {(
                            [
                              {
                                value: 'Pickup (Recommended)',
                                note: 'Safest option for cakes & bouquets in Chitradurga.',
                              },
                              {
                                value: 'Delivery (To be discussed)',
                                note: 'Delivery arrangements are discussed directly on WhatsApp.',
                              },
                            ] as const
                          ).map((opt) => {
                            const active = form.handoverPreference === opt.value;
                            return (
                              <button
                                key={opt.value}
                                type="button"
                                onClick={() =>
                                  setForm((prev) => ({ ...prev, handoverPreference: opt.value }))
                                }
                                aria-pressed={active}
                                className={`p-3.5 rounded-xl border text-left transition-all ${
                                  active
                                    ? 'bg-[#8C414D] text-[#FFF8ED] border-[#8C414D]'
                                    : 'bg-[#FFF8ED] text-[#4D302B] border-[#C5A17B]/80 hover:bg-[#F2D9DF]/45'
                                }`}
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-sm font-semibold">{opt.value}</span>
                                  {active && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
                                </div>
                                <p
                                  className={`text-xs mt-1 ${
                                    active ? 'text-[#FFF8ED]/85' : 'text-[#4D302B]/70'
                                  }`}
                                >
                                  {opt.note}
                                </p>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Part 2: Cake Selection */}
                    <div className="space-y-4 pb-6 border-b border-[#C5A17B]/50">
                      <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#4D302B]">
                        2. Your Cake Preferences
                      </h3>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="combined-cake-cat"
                            className="block text-sm font-medium text-[#4D302B] mb-2"
                          >
                            Product Category
                          </label>
                          <select
                            id="combined-cake-cat"
                            value={form.productCategory}
                            onChange={(e) => handleCategoryChange(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl bg-[#FFF8ED] border border-[#C5A17B] text-[#4D302B] focus:outline-none focus:ring-2 focus:ring-[#8C414D]"
                          >
                            {PRODUCT_CATEGORIES.map((cat) => (
                              <option key={cat} value={cat}>
                                {cat}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="combined-cake-flavour"
                            className="block text-sm font-medium text-[#4D302B] mb-2"
                          >
                            Cake Flavour
                          </label>
                          <select
                            id="combined-cake-flavour"
                            value={form.flavour}
                            onChange={(e) =>
                              setForm((prev) => ({ ...prev, flavour: e.target.value }))
                            }
                            className="w-full px-4 py-3 rounded-xl bg-[#FFF8ED] border border-[#C5A17B] text-[#4D302B] focus:outline-none focus:ring-2 focus:ring-[#8C414D]"
                          >
                            {FLAVOUR_MENU.map((group) => (
                              <optgroup key={group.id} label={group.label}>
                                {group.items.map((item) => (
                                  <option key={`${group.id}-${item}`} value={item}>
                                    {item}
                                  </option>
                                ))}
                              </optgroup>
                            ))}
                            <option value="Not sure yet — open to recommendations">
                              Not sure yet — open to recommendations
                            </option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="combined-cake-size"
                            className="block text-sm font-medium text-[#4D302B] mb-2"
                          >
                            Approximate Cake Size / Quantity
                          </label>
                          <select
                            id="combined-cake-size"
                            value={
                              activeSizeOptions.includes(form.sizeWeight)
                                ? form.sizeWeight
                                : 'Custom'
                            }
                            onChange={(e) => {
                              if (e.target.value !== 'Custom') {
                                setForm((prev) => ({ ...prev, sizeWeight: e.target.value }));
                              } else {
                                setForm((prev) => ({ ...prev, sizeWeight: '' }));
                              }
                            }}
                            className="w-full px-4 py-3 rounded-xl bg-[#FFF8ED] border border-[#C5A17B] text-[#4D302B] focus:outline-none focus:ring-2 focus:ring-[#8C414D]"
                          >
                            {activeSizeOptions.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                            <option value="Custom">Custom weight / quantity</option>
                          </select>
                          {!activeSizeOptions.includes(form.sizeWeight) && (
                            <input
                              type="text"
                              value={form.sizeWeight}
                              onChange={(e) => {
                                setForm((prev) => ({ ...prev, sizeWeight: e.target.value }));
                                setCombinedErrors((prev) => ({ ...prev, sizeWeight: '' }));
                              }}
                              placeholder="Enter size or quantity"
                              className="mt-2 w-full px-4 py-2.5 rounded-xl bg-[#FFF8ED] border border-[#C5A17B] text-[#4D302B]"
                            />
                          )}
                          {combinedErrors.sizeWeight && (
                            <p role="alert" className="text-xs text-[#9B2335] mt-1 font-semibold">
                              {combinedErrors.sizeWeight}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="combined-cake-message"
                            className="block text-sm font-medium text-[#4D302B] mb-2"
                          >
                            Message on Cake
                          </label>
                          <input
                            id="combined-cake-message"
                            type="text"
                            value={form.cakeMessage}
                            onChange={(e) =>
                              setForm((prev) => ({ ...prev, cakeMessage: e.target.value }))
                            }
                            placeholder='e.g., "Happy Anniversary"'
                            className="w-full px-4 py-3 rounded-xl bg-[#FFF8ED] border border-[#C5A17B] text-[#4D302B] placeholder:text-[#4D302B]/40 focus:outline-none focus:ring-2 focus:ring-[#8C414D]"
                          />
                        </div>
                      </div>

                      <div>
                        <span className="block text-sm font-medium text-[#4D302B] mb-2">
                          Cake Design Style
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {DESIGN_STYLES.map((style) => {
                            const active = form.designStyles.includes(style);
                            return (
                              <button
                                key={style}
                                type="button"
                                onClick={() => toggleDesignStyle(style)}
                                aria-pressed={active}
                                className={`px-3.5 py-1.5 text-xs font-medium rounded-full border transition-all inline-flex items-center gap-1.5 ${
                                  active
                                    ? 'bg-[#8C414D] text-[#FFF8ED] border-[#8C414D]'
                                    : 'bg-[#FFF8ED] text-[#4D302B] border-[#C5A17B]/80 hover:bg-[#F2D9DF]/45'
                                }`}
                              >
                                {active && <Check className="w-3 h-3" aria-hidden="true" />}
                                <span>{style}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="combined-cake-colours"
                            className="block text-sm font-medium text-[#4D302B] mb-2"
                          >
                            Cake Preferred Colours
                          </label>
                          <input
                            id="combined-cake-colours"
                            type="text"
                            value={form.preferredColours}
                            onChange={(e) =>
                              setForm((prev) => ({ ...prev, preferredColours: e.target.value }))
                            }
                            placeholder="e.g., Ivory & crimson roses"
                            className="w-full px-4 py-3 rounded-xl bg-[#FFF8ED] border border-[#C5A17B] text-[#4D302B] placeholder:text-[#4D302B]/40 focus:outline-none focus:ring-2 focus:ring-[#8C414D]"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="combined-cake-notes"
                            className="block text-sm font-medium text-[#4D302B] mb-2"
                          >
                            Cake Design / Dietary Notes
                          </label>
                          <input
                            id="combined-cake-notes"
                            type="text"
                            value={form.additionalDesignNotes}
                            onChange={(e) =>
                              setForm((prev) => ({
                                ...prev,
                                additionalDesignNotes: e.target.value,
                              }))
                            }
                            placeholder="Toppers, allergies, or special instructions"
                            className="w-full px-4 py-3 rounded-xl bg-[#FFF8ED] border border-[#C5A17B] text-[#4D302B] placeholder:text-[#4D302B]/40 focus:outline-none focus:ring-2 focus:ring-[#8C414D]"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Part 3: Bouquet Selection */}
                    <div className="space-y-4">
                      <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#4D302B]">
                        3. Build Your Bloom
                      </h3>

                      <BuildYourBloomFields
                        form={bouquetForm}
                        setForm={setBouquetForm}
                        errors={combinedErrors}
                        clearError={(field) =>
                          setCombinedErrors((prev) => ({ ...prev, [field]: '' }))
                        }
                        selectedBouquet={selectedBouquet}
                        onClearBouquet={onClearBouquet}
                        hideSharedCelebrationFields
                      />
                    </div>
                  </div>

                  {/* Right: Combined Sticky Summary & WhatsApp Quote Request */}
                  <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
                    {/* Cake Summary Snippet */}
                    <div className="bg-[#FFF8ED] border border-[#C5A17B] rounded-xl p-5 shadow-xs space-y-3">
                      <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#8C414D]">
                        Cake Summary
                      </p>
                      <dl className="space-y-1.5 text-xs sm:text-sm">
                        <div className="flex justify-between gap-3 py-1 border-b border-dotted border-[#C5A17B]/55">
                          <dt className="text-[#8C414D]">Category</dt>
                          <dd className="font-medium text-[#4D302B] text-right">
                            {form.productCategory}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-3 py-1 border-b border-dotted border-[#C5A17B]/55">
                          <dt className="text-[#8C414D]">Flavour</dt>
                          <dd className="font-medium text-[#4D302B] text-right">{form.flavour}</dd>
                        </div>
                        <div className="flex justify-between gap-3 py-1 border-b border-dotted border-[#C5A17B]/55">
                          <dt className="text-[#8C414D]">Size / Qty</dt>
                          <dd className="font-medium text-[#4D302B] text-right">
                            {form.sizeWeight || '—'}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-3 py-1 border-b border-dotted border-[#C5A17B]/55">
                          <dt className="text-[#8C414D]">Design Style</dt>
                          <dd className="font-medium text-[#4D302B] text-right">
                            {resolvedDesignStyle || 'Open to suggestions'}
                          </dd>
                        </div>
                        {form.cakeMessage.trim() && (
                          <div className="flex justify-between gap-3 py-1">
                            <dt className="text-[#8C414D]">Cake Message</dt>
                            <dd className="font-medium text-[#4D302B] text-right">
                              &ldquo;{form.cakeMessage.trim()}&rdquo;
                            </dd>
                          </div>
                        )}
                      </dl>
                    </div>

                    {/* Bouquet Live Summary */}
                    <BouquetLiveSummaryCard
                      form={combinedBouquetPreviewForm}
                      title="Your Little Bundle of Joy"
                    />

                    <div className="bg-[#F2D9DF]/45 border border-[#C9919F] rounded-xl p-4 text-xs text-[#4D302B]/85 leading-relaxed space-y-1.5">
                      <p>
                        <strong>Please note:</strong> Availability, preparation timelines, and
                        combined custom quotation are confirmed directly by Niyathi Jain (50% advance
                        confirms orders once quoted).
                      </p>
                      <p>
                        This does <strong>not</strong> confirm an order automatically. Please attach
                        any custom reference photos manually inside WhatsApp.
                      </p>
                    </div>

                    {Object.values(combinedErrors).some(Boolean) && (
                      <div
                        role="alert"
                        className="p-3 rounded-xl bg-[#9B2335]/10 border border-[#9B2335] text-xs text-[#9B2335] font-medium"
                      >
                        Please complete the highlighted required fields before opening WhatsApp.
                      </div>
                    )}

                    <div className="space-y-2.5">
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => {
                          if (!validateCombinedForm()) {
                            e.preventDefault();
                            scrollToFirstError();
                          }
                        }}
                        className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 text-sm sm:text-base font-medium text-[#FFF8ED] bg-[#9B2335] hover:bg-[#7F1B2A] rounded-full border border-[#C5A17B]/70 shadow-md transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#9B2335]"
                      >
                        <MessageCircle className="w-4 h-4 text-[#F2D9DF]" aria-hidden="true" />
                        <span>Request a Quote on WhatsApp</span>
                        <StitchedHeartSvg className="w-4 h-4 text-[#FFF8ED]" />
                      </a>

                      <button
                        type="button"
                        onClick={() => {
                          if (validateCombinedForm()) {
                            handleCopySummary();
                          } else {
                            scrollToFirstError();
                          }
                        }}
                        className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm font-medium text-[#4D302B] bg-[#FFF8ED] hover:bg-[#F2D9DF]/45 rounded-full border border-[#C5A17B] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9B2335]"
                      >
                        {copied ? (
                          <>
                            <Check className="w-4 h-4 text-[#9B2335]" aria-hidden="true" />
                            <span>Combined Inquiry Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" aria-hidden="true" />
                            <span>Copy Combined Inquiry</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
