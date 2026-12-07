import React from 'react';
import { Check, Image as ImageIcon, Sparkles, X } from 'lucide-react';
import {
  BOUQUET_ITEMS,
  BOUQUET_PAIRED_ARRANGEMENT,
  BouquetItem,
  WRAPPING_COLOUR_SWATCHES,
} from '../data/bakeryData';

export const BOUQUET_OCCASIONS = [
  'Birthday',
  'Anniversary',
  'Engagement',
  'Congratulations',
  'Thank You',
  'Just Because',
  'Other',
] as const;

export const BOUQUET_STYLES = [
  'Floral bouquet',
  'Chocolate bouquet',
  'Flowers and chocolates',
  'Custom gift arrangement',
] as const;

export const FLOWER_TYPES = [
  'Real flowers',
  'Satin ribbon flowers',
  'No flowers',
  'Not sure yet',
] as const;

export const FLOWER_COLOURS = ['Red', 'Pink', 'White', 'Mixed', 'Other'] as const;

export const CHOCOLATE_OPTIONS = ['Dairy Milk', 'KitKat', 'Ferrero Rocher', 'Other'] as const;

export const BOUQUET_TIME_SLOTS = [
  'Morning (10:00 AM – 1:00 PM)',
  'Afternoon (1:00 PM – 5:00 PM)',
  'Evening (5:00 PM – 8:00 PM)',
  'Flexible / To be discussed',
] as const;

export interface BouquetReferenceChoice {
  id: string;
  label: string;
  src: string;
  alt: string;
  defaultStyle: string;
  defaultWrapColour: string;
  defaultFlowerColour: string;
}

export const BOUQUET_REFERENCE_CHOICES: BouquetReferenceChoice[] = [
  ...BOUQUET_ITEMS.map((item) => ({
    id: item.id,
    label: item.name,
    src: item.src,
    alt: item.alt,
    defaultStyle: item.defaultStyle,
    defaultWrapColour: item.defaultWrapColour,
    defaultFlowerColour: item.defaultFlowerColour,
  })),
  {
    id: BOUQUET_PAIRED_ARRANGEMENT.id,
    label: 'Wrapped in Romance / The Heart of Heaven',
    src: BOUQUET_PAIRED_ARRANGEMENT.views[0].src,
    alt: BOUQUET_PAIRED_ARRANGEMENT.views[0].alt,
    defaultStyle: BOUQUET_PAIRED_ARRANGEMENT.defaultStyle,
    defaultWrapColour: BOUQUET_PAIRED_ARRANGEMENT.defaultWrapColour,
    defaultFlowerColour: BOUQUET_PAIRED_ARRANGEMENT.defaultFlowerColour,
  },
];

export interface BouquetInquiryState {
  customerName: string;
  occasion: string;
  customOccasion: string;
  bouquetStyle: string;
  flowerType: string;
  flowerCount: string;
  flowerColour: string;
  customFlowerColour: string;
  chocolatePreferences: string[];
  noChocolates: boolean;
  customChocolateNote: string;
  chocolateQuantity: string;
  wrappingColour: string;
  customWrappingColour: string;
  referenceDesignId: string; // 'own-photo' or id in BOUQUET_REFERENCE_CHOICES
  requiredDate: string;
  preferredTime: string;
  handoverPreference: 'Pickup (Recommended)' | 'Delivery (Subject to confirmation)';
  budgetInr: string;
  personalisedMessage: string;
  additionalNotes: string;
}

export function getTodayIST(): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

export function formatReadableDateIST(dateStr: string): string {
  if (!dateStr) return 'Not specified';
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return dateStr;
  const [y, m, d] = parts;
  const dt = new Date(Date.UTC(y, m - 1, d));
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(dt);
}

export function shouldShowFlowerFields(bouquetStyle: string): boolean {
  return bouquetStyle !== 'Chocolate bouquet';
}

export function shouldShowChocolateFields(bouquetStyle: string): boolean {
  return (
    bouquetStyle === 'Chocolate bouquet' ||
    bouquetStyle === 'Flowers and chocolates' ||
    bouquetStyle === 'Custom gift arrangement'
  );
}

export function resolveBouquetDisplayValues(form: BouquetInquiryState) {
  const occasion =
    form.occasion === 'Other' && form.customOccasion.trim()
      ? form.customOccasion.trim()
      : form.occasion;

  const showFlowers = shouldShowFlowerFields(form.bouquetStyle);
  const hasFlowers = showFlowers && form.flowerType !== 'No flowers';

  const flowerColour =
    form.flowerColour === 'Other' && form.customFlowerColour.trim()
      ? form.customFlowerColour.trim()
      : form.flowerColour;

  const showChocolates = shouldShowChocolateFields(form.bouquetStyle);

  let chocolateSummary = 'Not included';
  if (showChocolates) {
    if (form.noChocolates) {
      chocolateSummary = 'No chocolates';
    } else if (form.chocolatePreferences.length > 0) {
      chocolateSummary = form.chocolatePreferences
        .map((c) =>
          c === 'Other' && form.customChocolateNote.trim()
            ? `Other (${form.customChocolateNote.trim()})`
            : c,
        )
        .join(', ');
    } else {
      chocolateSummary = 'Open to suggestions';
    }
  }

  const wrappingColour =
    form.wrappingColour === 'Other' && form.customWrappingColour.trim()
      ? form.customWrappingColour.trim()
      : form.wrappingColour;

  const selectedRef =
    form.referenceDesignId === 'own-photo'
      ? null
      : BOUQUET_REFERENCE_CHOICES.find((r) => r.id === form.referenceDesignId) ?? null;

  const referenceLabel =
    form.referenceDesignId === 'own-photo'
      ? 'Customer will share own reference photo on WhatsApp'
      : selectedRef?.label ?? 'None selected';

  return {
    occasion,
    showFlowers,
    hasFlowers,
    flowerColour,
    showChocolates,
    chocolateSummary,
    wrappingColour,
    selectedRef,
    referenceLabel,
  };
}

interface BuildYourBloomFieldsProps {
  form: BouquetInquiryState;
  setForm: React.Dispatch<React.SetStateAction<BouquetInquiryState>>;
  errors: Record<string, string>;
  clearError: (field: string) => void;
  selectedBouquet: BouquetItem | null;
  onClearBouquet: () => void;
  /** When true (in Cake & Bouquet combined mode), shared Name/Occasion/Date/Time/Handover are rendered in the shared parent block */
  hideSharedCelebrationFields?: boolean;
  minDate?: string;
}

export const BuildYourBloomFields: React.FC<BuildYourBloomFieldsProps> = ({
  form,
  setForm,
  errors,
  clearError,
  selectedBouquet,
  onClearBouquet,
  hideSharedCelebrationFields = false,
  minDate,
}) => {
  const showFlowers = shouldShowFlowerFields(form.bouquetStyle);
  const showFlowerCountAndColour = showFlowers && form.flowerType !== 'No flowers';
  const showChocolates = shouldShowChocolateFields(form.bouquetStyle);
  const effectiveMinDate = minDate || getTodayIST();

  const toggleChocolatePref = (opt: string) => {
    setForm((prev) => {
      const exists = prev.chocolatePreferences.includes(opt);
      const next = exists
        ? prev.chocolatePreferences.filter((item) => item !== opt)
        : [...prev.chocolatePreferences, opt];
      return {
        ...prev,
        noChocolates: false,
        chocolatePreferences: next,
      };
    });
  };

  return (
    <div className="space-y-6">
      {/* Attached Bouquet Reference Banner (when launched from Bloom Atelier and still matching) */}
      {selectedBouquet && form.referenceDesignId === selectedBouquet.id && (
        <div className="bg-[#F2D9DF]/45 border border-[#C9919F] rounded-xl p-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={selectedBouquet.src}
              alt={selectedBouquet.alt}
              loading="lazy"
              className="w-12 h-14 rounded-lg object-cover border border-[#C5A17B] shrink-0"
            />
            <div className="min-w-0">
              <p className="text-[11px] font-medium uppercase tracking-wider text-[#9B2335]">
                Selected Bloom Atelier Reference
              </p>
              <p className="font-editorial text-lg font-semibold text-[#4D302B] truncate">
                {selectedBouquet.name}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              onClearBouquet();
              setForm((prev) => ({ ...prev, referenceDesignId: 'own-photo' }));
            }}
            aria-label="Remove selected bouquet design"
            className="p-2 rounded-full text-[#4D302B]/70 hover:text-[#4D302B] hover:bg-[#FFF8ED] transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Customer Name & Occasion (standalone Bouquet mode) */}
      {!hideSharedCelebrationFields && (
        <>
          <div>
            <label
              htmlFor="bouquet-customer-name"
              className="block text-sm font-medium text-[#4D302B] mb-2"
            >
              Your Name <span className="text-[#9B2335]">*</span>
            </label>
            <input
              id="bouquet-customer-name"
              type="text"
              value={form.customerName}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, customerName: e.target.value }));
                clearError('customerName');
              }}
              placeholder="e.g., Meera Kulkarni"
              className="w-full px-4 py-3 rounded-xl bg-[#FFF8ED] border border-[#C5A17B] text-[#4D302B] placeholder:text-[#4D302B]/40 focus:outline-none focus:ring-2 focus:ring-[#9B2335]"
            />
            {errors.customerName && (
              <p role="alert" className="text-xs text-[#9B2335] mt-1.5 font-semibold">
                {errors.customerName}
              </p>
            )}
          </div>

          <div>
            <span className="block text-sm font-medium text-[#4D302B] mb-2.5">Occasion</span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {BOUQUET_OCCASIONS.map((occ) => {
                const active = form.occasion === occ;
                return (
                  <button
                    key={occ}
                    type="button"
                    onClick={() => {
                      setForm((prev) => ({ ...prev, occasion: occ }));
                      clearError('customOccasion');
                    }}
                    aria-pressed={active}
                    className={`px-3.5 py-2.5 text-sm font-medium rounded-xl border transition-all text-left flex items-center justify-between ${
                      active
                        ? 'bg-[#9B2335] text-[#FFF8ED] border-[#9B2335]'
                        : 'bg-[#FFF8ED] text-[#4D302B] border-[#C5A17B]/75 hover:bg-[#F2D9DF]/45'
                    }`}
                  >
                    <span>{occ}</span>
                    {active && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>

            {form.occasion === 'Other' && (
              <div className="mt-3">
                <label htmlFor="bouquet-custom-occasion" className="sr-only">
                  Specify your bouquet occasion
                </label>
                <input
                  id="bouquet-custom-occasion"
                  type="text"
                  value={form.customOccasion}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, customOccasion: e.target.value }));
                    clearError('customOccasion');
                  }}
                  placeholder="e.g., Graduation, Farewell, Proposal"
                  className="w-full px-4 py-3 rounded-xl bg-[#FFF8ED] border border-[#C5A17B] text-[#4D302B] placeholder:text-[#4D302B]/40 focus:outline-none focus:ring-2 focus:ring-[#9B2335]"
                />
                {errors.customOccasion && (
                  <p role="alert" className="text-xs text-[#9B2335] mt-1.5 font-semibold">
                    {errors.customOccasion}
                  </p>
                )}
              </div>
            )}
          </div>
        </>
      )}

      {/* Bouquet Style */}
      <div>
        <span className="block text-sm font-medium text-[#4D302B] mb-2.5">Bouquet Style</span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {BOUQUET_STYLES.map((style) => {
            const active = form.bouquetStyle === style;
            return (
              <button
                key={style}
                type="button"
                onClick={() => {
                  setForm((prev) => ({
                    ...prev,
                    bouquetStyle: style,
                    // Reset chocolate opt-out when entering chocolate style
                    noChocolates: style === 'Chocolate bouquet' ? false : prev.noChocolates,
                  }));
                }}
                aria-pressed={active}
                className={`px-4 py-3 text-sm font-medium rounded-xl border transition-all text-left flex items-center justify-between ${
                  active
                    ? 'bg-[#9B2335] text-[#FFF8ED] border-[#9B2335]'
                    : 'bg-[#FFF8ED] text-[#4D302B] border-[#C5A17B]/75 hover:bg-[#F2D9DF]/45'
                }`}
              >
                <span>{style}</span>
                {active && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Conditional Flower Fields (Hidden for Chocolate-only bouquet) */}
      {showFlowers && (
        <div className="p-4 sm:p-5 rounded-xl bg-[#FFFCF6] border border-[#C5A17B]/65 space-y-5">
          <div>
            <span className="block text-sm font-medium text-[#4D302B] mb-2.5">Flower Type</span>
            <div className="grid grid-cols-2 gap-2">
              {FLOWER_TYPES.map((type) => {
                const active = form.flowerType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setForm((prev) => ({ ...prev, flowerType: type }))}
                    aria-pressed={active}
                    className={`px-3.5 py-2.5 text-sm font-medium rounded-xl border transition-all text-left flex items-center justify-between ${
                      active
                        ? 'bg-[#8C414D] text-[#FFF8ED] border-[#8C414D]'
                        : 'bg-[#FFF8ED] text-[#4D302B] border-[#C5A17B]/75 hover:bg-[#F2D9DF]/45'
                    }`}
                  >
                    <span>{type}</span>
                    {active && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          </div>

          {showFlowerCountAndColour && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="flower-count"
                  className="block text-sm font-medium text-[#4D302B] mb-2"
                >
                  Number of Flowers
                </label>
                <input
                  id="flower-count"
                  type="number"
                  min={1}
                  step={1}
                  inputMode="numeric"
                  value={form.flowerCount}
                  onChange={(e) => {
                    const digitsOnly = e.target.value.replace(/[^\d]/g, '');
                    setForm((prev) => ({
                      ...prev,
                      flowerCount: digitsOnly === '0' ? '1' : digitsOnly,
                    }));
                  }}
                  placeholder="e.g., 7, 12, 24"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FFF8ED] border border-[#C5A17B] text-[#4D302B] placeholder:text-[#4D302B]/40 focus:outline-none focus:ring-2 focus:ring-[#9B2335]"
                />
              </div>

              <div>
                <span className="block text-sm font-medium text-[#4D302B] mb-2">
                  Preferred Flower Colour
                </span>
                <div className="flex flex-wrap gap-2">
                  {FLOWER_COLOURS.map((col) => {
                    const active = form.flowerColour === col;
                    return (
                      <button
                        key={col}
                        type="button"
                        onClick={() => {
                          setForm((prev) => ({ ...prev, flowerColour: col }));
                          clearError('customFlowerColour');
                        }}
                        aria-pressed={active}
                        className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-full border transition-all ${
                          active
                            ? 'bg-[#9B2335] text-[#FFF8ED] border-[#9B2335]'
                            : 'bg-[#FFF8ED] text-[#4D302B] border-[#C5A17B]/80 hover:bg-[#F2D9DF]/45'
                        }`}
                      >
                        {col}
                      </button>
                    );
                  })}
                </div>

                {form.flowerColour === 'Other' && (
                  <div className="mt-2.5">
                    <label htmlFor="custom-flower-colour" className="sr-only">
                      Specify preferred flower colour
                    </label>
                    <input
                      id="custom-flower-colour"
                      type="text"
                      value={form.customFlowerColour}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, customFlowerColour: e.target.value }));
                        clearError('customFlowerColour');
                      }}
                      placeholder="e.g., Peach, Lavender, Yellow"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#FFF8ED] border border-[#C5A17B] text-[#4D302B] placeholder:text-[#4D302B]/40 focus:outline-none focus:ring-2 focus:ring-[#9B2335]"
                    />
                    {errors.customFlowerColour && (
                      <p role="alert" className="text-xs text-[#9B2335] mt-1 font-semibold">
                        {errors.customFlowerColour}
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Conditional Chocolate Preferences */}
      {showChocolates && (
        <div className="p-4 sm:p-5 rounded-xl bg-[#FFFCF6] border border-[#C5A17B]/65 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-medium text-[#4D302B]">Chocolate Preferences</span>
            {form.bouquetStyle !== 'Chocolate bouquet' && (
              <button
                type="button"
                onClick={() =>
                  setForm((prev) => ({
                    ...prev,
                    noChocolates: !prev.noChocolates,
                    chocolatePreferences: !prev.noChocolates ? [] : prev.chocolatePreferences,
                  }))
                }
                aria-pressed={form.noChocolates}
                className={`px-3 py-1 text-xs font-medium rounded-full border transition-colors ${
                  form.noChocolates
                    ? 'bg-[#4D302B] text-[#FFF8ED] border-[#4D302B]'
                    : 'bg-[#FFF8ED] text-[#4D302B]/80 border-[#C5A17B]/75 hover:bg-[#F2D9DF]/40'
                }`}
              >
                No chocolates
              </button>
            )}
          </div>

          {!form.noChocolates && (
            <>
              <div className="flex flex-wrap gap-2">
                {CHOCOLATE_OPTIONS.map((choc) => {
                  const active = form.chocolatePreferences.includes(choc);
                  return (
                    <button
                      key={choc}
                      type="button"
                      onClick={() => toggleChocolatePref(choc)}
                      aria-pressed={active}
                      className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-full border transition-all inline-flex items-center gap-1.5 ${
                        active
                          ? 'bg-[#8C414D] text-[#FFF8ED] border-[#8C414D]'
                          : 'bg-[#FFF8ED] text-[#4D302B] border-[#C5A17B]/80 hover:bg-[#F2D9DF]/45'
                      }`}
                    >
                      {active && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                      <span>{choc}</span>
                    </button>
                  );
                })}
              </div>

              {form.chocolatePreferences.includes('Other') && (
                <div>
                  <label htmlFor="custom-chocolate-note" className="sr-only">
                    Specify other chocolates
                  </label>
                  <input
                    id="custom-chocolate-note"
                    type="text"
                    value={form.customChocolateNote}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, customChocolateNote: e.target.value }))
                    }
                    placeholder="e.g., Lindt, Kinder Joy, Five Star, Dark Chocolate"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FFF8ED] border border-[#C5A17B] text-[#4D302B] placeholder:text-[#4D302B]/40 focus:outline-none focus:ring-2 focus:ring-[#9B2335]"
                  />
                </div>
              )}

              <div>
                <label
                  htmlFor="chocolate-quantity"
                  className="block text-sm font-medium text-[#4D302B] mb-2"
                >
                  Preferred Chocolate Quantity
                </label>
                <input
                  id="chocolate-quantity"
                  type="text"
                  value={form.chocolateQuantity}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, chocolateQuantity: e.target.value }))
                  }
                  placeholder="e.g., 8–10 bars, 12 pcs, or open to suggestion"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FFF8ED] border border-[#C5A17B] text-[#4D302B] placeholder:text-[#4D302B]/40 focus:outline-none focus:ring-2 focus:ring-[#9B2335]"
                />
              </div>
            </>
          )}
        </div>
      )}

      {/* Wrapping Sheet Colour Swatches */}
      <div>
        <span className="block text-sm font-medium text-[#4D302B] mb-2.5">
          Wrapping Sheet Colour
        </span>
        <div className="flex flex-wrap gap-2.5">
          {WRAPPING_COLOUR_SWATCHES.map((swatch) => {
            const active = form.wrappingColour === swatch.label;
            return (
              <button
                key={swatch.label}
                type="button"
                onClick={() => {
                  setForm((prev) => ({ ...prev, wrappingColour: swatch.label }));
                  clearError('customWrappingColour');
                }}
                aria-pressed={active}
                className={`inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full border text-xs sm:text-sm font-medium transition-all ${
                  active
                    ? 'bg-[#4D302B] text-[#FFF8ED] border-[#4D302B] ring-2 ring-[#C5A17B]'
                    : 'bg-[#FFF8ED] text-[#4D302B] border-[#C5A17B]/85 hover:bg-[#F2D9DF]/40'
                }`}
              >
                <span
                  className="w-4 h-4 rounded-full border shrink-0"
                  style={{
                    background: swatch.hex,
                    borderColor: swatch.ring,
                  }}
                  aria-hidden="true"
                />
                <span>{swatch.label}</span>
              </button>
            );
          })}
        </div>

        {form.wrappingColour === 'Other' && (
          <div className="mt-3">
            <label htmlFor="custom-wrapping-colour" className="sr-only">
              Specify custom wrapping sheet colour
            </label>
            <input
              id="custom-wrapping-colour"
              type="text"
              value={form.customWrappingColour}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, customWrappingColour: e.target.value }));
                clearError('customWrappingColour');
              }}
              placeholder="e.g., Lavender, Sage green, Wine red & gold"
              className="w-full px-4 py-2.5 rounded-xl bg-[#FFF8ED] border border-[#C5A17B] text-[#4D302B] placeholder:text-[#4D302B]/40 focus:outline-none focus:ring-2 focus:ring-[#9B2335]"
            />
            {errors.customWrappingColour && (
              <p role="alert" className="text-xs text-[#9B2335] mt-1.5 font-semibold">
                {errors.customWrappingColour}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Reference Design Picker */}
      <div>
        <span className="block text-sm font-medium text-[#4D302B] mb-2.5">
          Reference Design
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {BOUQUET_REFERENCE_CHOICES.map((ref) => {
            const active = form.referenceDesignId === ref.id;
            return (
              <button
                key={ref.id}
                type="button"
                onClick={() => {
                  if (selectedBouquet && selectedBouquet.id !== ref.id) {
                    onClearBouquet();
                  }
                  setForm((prev) => ({
                    ...prev,
                    referenceDesignId: ref.id,
                    bouquetStyle: ref.defaultStyle,
                    wrappingColour: ref.defaultWrapColour,
                    flowerColour: ref.defaultFlowerColour,
                  }));
                }}
                aria-pressed={active}
                className={`flex items-center gap-2.5 p-2 rounded-xl border text-left transition-all ${
                  active
                    ? 'bg-[#F2D9DF]/55 border-[#9B2335] ring-1 ring-[#9B2335]'
                    : 'bg-[#FFF8ED] border-[#C5A17B]/75 hover:bg-[#F2D9DF]/30'
                }`}
              >
                <img
                  src={ref.src}
                  alt={ref.label}
                  loading="lazy"
                  className="w-10 h-12 rounded-lg object-cover shrink-0 border border-[#C5A17B]/50"
                />
                <span className="text-xs font-medium text-[#4D302B] leading-tight line-clamp-2">
                  {ref.label}
                </span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => {
              onClearBouquet();
              setForm((prev) => ({ ...prev, referenceDesignId: 'own-photo' }));
            }}
            aria-pressed={form.referenceDesignId === 'own-photo'}
            className={`col-span-2 sm:col-span-3 flex items-center gap-3 p-3 rounded-xl border text-left transition-all ${
              form.referenceDesignId === 'own-photo'
                ? 'bg-[#8C414D] text-[#FFF8ED] border-[#8C414D]'
                : 'bg-[#FFF8ED] text-[#4D302B] border-[#C5A17B]/75 hover:bg-[#F2D9DF]/40'
            }`}
          >
            <ImageIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="text-xs sm:text-sm font-medium">
              I will share my own reference photo on WhatsApp
            </span>
          </button>
        </div>
      </div>

      {/* Standalone Date, Time & Handover (hidden in combined Cake & Bouquet mode) */}
      {!hideSharedCelebrationFields && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="bouquet-required-date"
                className="block text-sm font-medium text-[#4D302B] mb-2"
              >
                Required Date <span className="text-[#9B2335]">*</span>
              </label>
              <input
                id="bouquet-required-date"
                type="date"
                min={effectiveMinDate}
                value={form.requiredDate}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, requiredDate: e.target.value }));
                  clearError('requiredDate');
                }}
                className="w-full px-4 py-3 rounded-xl bg-[#FFF8ED] border border-[#C5A17B] text-[#4D302B] focus:outline-none focus:ring-2 focus:ring-[#9B2335]"
              />
              <p className="text-xs text-[#8A653E] mt-1">
                Availability &amp; preparation time are confirmed directly by Niyathi on WhatsApp.
              </p>
              {errors.requiredDate && (
                <p role="alert" className="text-xs text-[#9B2335] mt-1.5 font-semibold">
                  {errors.requiredDate}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="bouquet-preferred-time"
                className="block text-sm font-medium text-[#4D302B] mb-2"
              >
                Preferred Time
              </label>
              <select
                id="bouquet-preferred-time"
                value={form.preferredTime}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, preferredTime: e.target.value }))
                }
                className="w-full px-4 py-3 rounded-xl bg-[#FFF8ED] border border-[#C5A17B] text-[#4D302B] focus:outline-none focus:ring-2 focus:ring-[#9B2335]"
              >
                {BOUQUET_TIME_SLOTS.map((slot) => (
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
                    note: 'Safest collection from our Chitradurga kitchen.',
                  },
                  {
                    value: 'Delivery (Subject to confirmation)',
                    note: 'Delivery feasibility & fee are confirmed on WhatsApp.',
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
        </>
      )}

      {/* Optional Budget in INR & Personalised Message */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="bouquet-budget"
            className="block text-sm font-medium text-[#4D302B] mb-2"
          >
            Optional Budget (₹ INR)
          </label>
          <input
            id="bouquet-budget"
            type="text"
            value={form.budgetInr}
            onChange={(e) => setForm((prev) => ({ ...prev, budgetInr: e.target.value }))}
            placeholder="e.g., ₹1,200 (optional)"
            className="w-full px-4 py-3 rounded-xl bg-[#FFF8ED] border border-[#C5A17B] text-[#4D302B] placeholder:text-[#4D302B]/40 focus:outline-none focus:ring-2 focus:ring-[#9B2335]"
          />
        </div>

        <div>
          <label
            htmlFor="bouquet-message"
            className="block text-sm font-medium text-[#4D302B] mb-2"
          >
            Personalised Gift Card / Ribbon Note
          </label>
          <input
            id="bouquet-message"
            type="text"
            value={form.personalisedMessage}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, personalisedMessage: e.target.value }))
            }
            placeholder='e.g., "Happy Birthday, Always Yours"'
            className="w-full px-4 py-3 rounded-xl bg-[#FFF8ED] border border-[#C5A17B] text-[#4D302B] placeholder:text-[#4D302B]/40 focus:outline-none focus:ring-2 focus:ring-[#9B2335]"
          />
        </div>
      </div>

      {/* Additional Instructions */}
      <div>
        <label
          htmlFor="bouquet-notes"
          className="block text-sm font-medium text-[#4D302B] mb-2"
        >
          Additional Bouquet Instructions
        </label>
        <textarea
          id="bouquet-notes"
          rows={2}
          value={form.additionalNotes}
          onChange={(e) => setForm((prev) => ({ ...prev, additionalNotes: e.target.value }))}
          placeholder="Ribbon colour, baby's breath accents, special keepsake items, or custom instructions..."
          className="w-full px-4 py-3 rounded-xl bg-[#FFF8ED] border border-[#C5A17B] text-[#4D302B] placeholder:text-[#4D302B]/40 focus:outline-none focus:ring-2 focus:ring-[#9B2335]"
        />
      </div>
    </div>
  );
};

interface BouquetLiveSummaryCardProps {
  form: BouquetInquiryState;
  title?: string;
}

export const BouquetLiveSummaryCard: React.FC<BouquetLiveSummaryCardProps> = ({
  form,
  title = 'Your Little Bundle of Joy',
}) => {
  const resolved = resolveBouquetDisplayValues(form);

  return (
    <div className="bg-[#FFF8ED] border border-[#C5A17B] rounded-xl p-5 shadow-xs space-y-4">
      <div className="border-b border-[#C5A17B]/50 pb-3 flex items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#9B2335]">
            Live Bouquet Summary
          </p>
          <h4 className="font-editorial text-2xl font-semibold text-[#4D302B]">{title}</h4>
        </div>
        <Sparkles className="w-5 h-5 text-[#C5A17B] shrink-0" aria-hidden="true" />
      </div>

      {resolved.selectedRef && (
        <div className="flex items-center gap-3 p-2.5 rounded-lg bg-[#F2D9DF]/35 border border-[#C9919F]/70">
          <img
            src={resolved.selectedRef.src}
            alt={resolved.selectedRef.alt}
            loading="lazy"
            className="w-11 h-14 rounded-md object-cover border border-[#C5A17B] shrink-0"
          />
          <div className="min-w-0">
            <span className="text-[11px] text-[#9B2335] font-medium block">Reference Design</span>
            <span className="font-editorial text-base font-semibold text-[#4D302B] block truncate">
              {resolved.selectedRef.label}
            </span>
          </div>
        </div>
      )}

      <dl className="space-y-2 text-xs sm:text-sm">
        <div className="flex justify-between gap-3 py-1 border-b border-dotted border-[#C5A17B]/55">
          <dt className="text-[#8C414D]">Name</dt>
          <dd className="font-medium text-[#4D302B] text-right">
            {form.customerName.trim() || '—'}
          </dd>
        </div>
        <div className="flex justify-between gap-3 py-1 border-b border-dotted border-[#C5A17B]/55">
          <dt className="text-[#8C414D]">Occasion</dt>
          <dd className="font-medium text-[#4D302B] text-right">{resolved.occasion}</dd>
        </div>
        <div className="flex justify-between gap-3 py-1 border-b border-dotted border-[#C5A17B]/55">
          <dt className="text-[#8C414D]">Style</dt>
          <dd className="font-medium text-[#4D302B] text-right">{form.bouquetStyle}</dd>
        </div>
        {resolved.showFlowers && (
          <>
            <div className="flex justify-between gap-3 py-1 border-b border-dotted border-[#C5A17B]/55">
              <dt className="text-[#8C414D]">Flowers</dt>
              <dd className="font-medium text-[#4D302B] text-right">
                {form.flowerType}
                {resolved.hasFlowers && form.flowerCount.trim()
                  ? ` (${form.flowerCount.trim()})`
                  : ''}
              </dd>
            </div>
            {resolved.hasFlowers && (
              <div className="flex justify-between gap-3 py-1 border-b border-dotted border-[#C5A17B]/55">
                <dt className="text-[#8C414D]">Flower Colour</dt>
                <dd className="font-medium text-[#4D302B] text-right">{resolved.flowerColour}</dd>
              </div>
            )}
          </>
        )}
        {resolved.showChocolates && (
          <>
            <div className="flex justify-between gap-3 py-1 border-b border-dotted border-[#C5A17B]/55">
              <dt className="text-[#8C414D]">Chocolates</dt>
              <dd className="font-medium text-[#4D302B] text-right">
                {resolved.chocolateSummary}
              </dd>
            </div>
            {!form.noChocolates && form.chocolateQuantity.trim() && (
              <div className="flex justify-between gap-3 py-1 border-b border-dotted border-[#C5A17B]/55">
                <dt className="text-[#8C414D]">Chocolate Qty</dt>
                <dd className="font-medium text-[#4D302B] text-right">
                  {form.chocolateQuantity.trim()}
                </dd>
              </div>
            )}
          </>
        )}
        <div className="flex justify-between gap-3 py-1 border-b border-dotted border-[#C5A17B]/55">
          <dt className="text-[#8C414D]">Wrapping Sheet</dt>
          <dd className="font-medium text-[#4D302B] text-right">{resolved.wrappingColour}</dd>
        </div>
        <div className="flex justify-between gap-3 py-1 border-b border-dotted border-[#C5A17B]/55">
          <dt className="text-[#8C414D]">Date &amp; Time</dt>
          <dd className="font-medium text-[#4D302B] text-right">
            {formatReadableDateIST(form.requiredDate)}
          </dd>
        </div>
        <div className="flex justify-between gap-3 py-1 border-b border-dotted border-[#C5A17B]/55">
          <dt className="text-[#8C414D]">Handover</dt>
          <dd className="font-medium text-[#4D302B] text-right">{form.handoverPreference}</dd>
        </div>
        {form.budgetInr.trim() && (
          <div className="flex justify-between gap-3 py-1 border-b border-dotted border-[#C5A17B]/55">
            <dt className="text-[#8C414D]">Budget</dt>
            <dd className="font-medium text-[#4D302B] text-right">{form.budgetInr.trim()}</dd>
          </div>
        )}
        {form.personalisedMessage.trim() && (
          <div className="py-1 border-b border-dotted border-[#C5A17B]/55">
            <dt className="text-[#8C414D]">Gift Card / Message</dt>
            <dd className="font-medium text-[#4D302B] mt-0.5">
              &ldquo;{form.personalisedMessage.trim()}&rdquo;
            </dd>
          </div>
        )}
      </dl>
    </div>
  );
};
