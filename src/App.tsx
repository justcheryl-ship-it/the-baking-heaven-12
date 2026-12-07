import React, { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import { BRAND, BouquetItem, GalleryCake, GalleryCategory } from './data/bakeryData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SweetPromiseSection } from './components/SweetPromiseSection';
import { CollectionsSection } from './components/CollectionsSection';
import { FlavourBookSection } from './components/FlavourBookSection';
import { CakeAtelierSection } from './components/CakeAtelierSection';
import { BloomAtelierSection } from './components/BloomAtelierSection';
import { PerfectPairSection } from './components/PerfectPairSection';
import { PackagingSection } from './components/PackagingSection';
import { FounderSection } from './components/FounderSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { DreamCakeBuilder, InquiryType } from './components/DreamCakeBuilder';
import { SweetWordsSection } from './components/SweetWordsSection';
import { FaqSection } from './components/FaqSection';
import { InstagramSection } from './components/InstagramSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { CupcakeIcon } from './components/PatisserieDecor';

export default function App() {
  const [galleryFilter, setGalleryFilter] = useState<GalleryCategory>('All');
  const [selectedInspiration, setSelectedInspiration] = useState<GalleryCake | null>(null);
  const [presetCategory, setPresetCategory] = useState<string | undefined>(undefined);
  const [presetFlavour, setPresetFlavour] = useState<string | undefined>(undefined);
  const [presetVersion, setPresetVersion] = useState<number>(0);

  const [inquiryType, setInquiryType] = useState<InquiryType>('Cake');
  const [selectedBouquet, setSelectedBouquet] = useState<BouquetItem | null>(null);
  const [bouquetVersion, setBouquetVersion] = useState<number>(0);

  const [showBackToTop, setShowBackToTop] = useState(false);
  const [hideFloatingWhatsApp, setHideFloatingWhatsApp] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 520);

      const ctaEl = document.getElementById('final-cta');
      if (ctaEl) {
        const rect = ctaEl.getBoundingClientRect();
        // Hide floating WhatsApp when the Final CTA / Footer (which already feature WhatsApp buttons) enter the bottom viewport
        setHideFloatingWhatsApp(rect.top < window.innerHeight - 60);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectGalleryFilter = (category: GalleryCategory) => {
    setGalleryFilter(category);
    scrollToId('gallery');
  };

  const handleStartOrderWithCategory = (productCategory: string) => {
    setPresetCategory(productCategory);
    setPresetVersion((v) => v + 1);
    setInquiryType((prev) => (prev === 'Bouquet' ? 'Cake' : prev));
    scrollToId('order');
  };

  const handleSelectFlavourForOrder = (flavour: string, categoryHint?: string) => {
    setPresetFlavour(flavour);
    if (categoryHint) {
      setPresetCategory(categoryHint);
    }
    setPresetVersion((v) => v + 1);
    setInquiryType((prev) => (prev === 'Bouquet' ? 'Cake' : prev));
    scrollToId('order');
  };

  const handleUseAsInspiration = (cake: GalleryCake) => {
    setSelectedInspiration(cake);
    setPresetCategory(cake.defaultProductCategory);
    setPresetVersion((v) => v + 1);
    setInquiryType((prev) => (prev === 'Bouquet' ? 'Cake' : prev));
    scrollToId('order');
  };

  const handleCustomiseBouquet = (bouquet: BouquetItem) => {
    setSelectedBouquet(bouquet);
    setBouquetVersion((v) => v + 1);
    setInquiryType((prev) => (prev === 'Cake & Bouquet' ? 'Cake & Bouquet' : 'Bouquet'));
    scrollToId('order');
  };

  const handleEnquirePerfectPair = () => {
    setInquiryType('Cake & Bouquet');
    scrollToId('order');
  };

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF8ED] text-[#4D302B] overflow-x-clip">
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <SweetPromiseSection />
        <CollectionsSection
          onSelectGalleryFilter={handleSelectGalleryFilter}
          onStartOrderWithCategory={handleStartOrderWithCategory}
        />
        <FlavourBookSection
          selectedFlavour={presetFlavour}
          onSelectFlavourForOrder={handleSelectFlavourForOrder}
        />
        <CakeAtelierSection
          activeFilter={galleryFilter}
          onFilterChange={setGalleryFilter}
          selectedInspirationId={selectedInspiration?.id}
          onUseAsInspiration={handleUseAsInspiration}
        />
        <BloomAtelierSection
          selectedBouquetId={selectedBouquet?.id}
          onCustomiseBouquet={handleCustomiseBouquet}
        />
        <PerfectPairSection onEnquirePerfectPair={handleEnquirePerfectPair} />
        <PackagingSection />
        <FounderSection />
        <HowItWorksSection />
        <DreamCakeBuilder
          inquiryType={inquiryType}
          onInquiryTypeChange={setInquiryType}
          selectedInspiration={selectedInspiration}
          onClearInspiration={() => setSelectedInspiration(null)}
          presetCategory={presetCategory}
          presetFlavour={presetFlavour}
          presetVersion={presetVersion}
          selectedBouquet={selectedBouquet}
          onClearBouquet={() => setSelectedBouquet(null)}
          bouquetVersion={bouquetVersion}
        />
        <SweetWordsSection />
        <FaqSection />
        <InstagramSection />
        <FinalCtaSection />
      </main>

      <Footer />

      {/* Tiny Cupcake Back-to-Top Button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={handleScrollTop}
          aria-label="Back to top"
          title="Back to top"
          className="fixed bottom-4 left-4 z-30 w-11 h-11 rounded-full bg-[#FFF8ED]/95 text-[#4D302B] border border-[#C5A17B] shadow-md hover:bg-[#F2D9DF] transition-all duration-200 flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8C414D]"
        >
          <CupcakeIcon className="w-6 h-6" />
        </button>
      )}

      {/* Unobtrusive Floating WhatsApp Inquiry Button (automatically hides at Final CTA & Footer) */}
      {!hideFloatingWhatsApp && (
        <a
          href={BRAND.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Enquire on WhatsApp"
          title="Enquire on WhatsApp"
          className="fixed bottom-4 right-4 z-30 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#4D302B] text-[#FFF8ED] border border-[#C5A17B]/80 shadow-lg hover:bg-[#8C414D] transition-all duration-200 hover:-translate-y-0.5 text-xs sm:text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A17B]"
        >
          <MessageCircle className="w-4 h-4 text-[#F2D9DF]" aria-hidden="true" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      )}
    </div>
  );
}
