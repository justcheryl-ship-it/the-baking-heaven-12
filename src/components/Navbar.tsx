import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { BAKERY_ASSETS, BRAND } from '../data/bakeryData';
import { StitchedHeartSvg } from './PatisserieDecor';

const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'Collections', href: '#collections', id: 'collections' },
  { label: 'Menu', href: '#menu', id: 'menu' },
  { label: 'Gallery', href: '#gallery', id: 'gallery' },
  { label: 'Bouquets', href: '#bouquets', id: 'bouquets' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Order', href: '#order', id: 'order' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);

      const scrollPos = window.scrollY + 140;
      let current = 'home';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollPos) {
          current = link.id;
        }
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Main Compact Patisserie Header */}
      <div
        className={`transition-colors duration-200 border-b border-[#C5A17B]/45 ${
          scrolled
            ? 'bg-[#FFF8ED]/96 backdrop-blur-sm shadow-[0_6px_24px_-12px_rgba(77,48,43,0.14)]'
            : 'bg-[#FFF8ED]/96'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6 lg:gap-8">
          {/* Zone 1: Original Logo & Brand Name */}
          <a
            href="#home"
            className="flex items-center gap-3 whitespace-nowrap shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8C414D] rounded-md"
          >
            <img
              src={BAKERY_ASSETS.logo.src}
              alt={BAKERY_ASSETS.logo.alt}
              className="w-10 h-10 rounded-full object-cover border border-[#C5A17B] shadow-xs logo-entrance"
            />
            <span className="font-editorial text-xl sm:text-[1.4rem] font-semibold tracking-tight text-[#4D302B] group-hover:text-[#8C414D] transition-colors">
              {BRAND.name}
            </span>
          </a>

          {/* Zone 2: Clean Single-Line Navigation Links with Active State */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-7 text-sm font-medium text-[#4D302B]/80"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8C414D] rounded-xs after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-px after:bg-[#8C414D] after:transition-transform after:duration-200 after:origin-left ${
                    isActive
                      ? 'text-[#8C414D] font-semibold after:scale-x-100'
                      : 'hover:text-[#4D302B] after:scale-x-0 hover:after:scale-x-100'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary Berry Action + Mobile Menu Button */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#order"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2 text-sm font-medium text-[#FFF8ED] bg-[#8C414D] hover:bg-[#73323C] rounded-full border border-[#C5A17B]/60 shadow-xs transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#8C414D]"
            >
              <span>Order a Cake</span>
              <StitchedHeartSvg className="w-3.5 h-3.5 text-[#FFF8ED]" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#C5A17B]/80 text-[#4D302B] hover:bg-[#F2D9DF]/50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8C414D]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Delicate Pink & Cream Striped Awning Trim + Scalloped Lace Edge */}
      <div className="w-full pointer-events-none" aria-hidden="true">
        <div className="h-1.5 w-full awning-trim border-b border-[#C9919F]/35" />
        <div className="scalloped-awning-edge w-full" />
      </div>

      {/* Accessible Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden bg-[#FFF8ED] border-b border-[#C5A17B]/70 shadow-lg px-5 py-5"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className={`py-3 px-3.5 text-base rounded-lg transition-colors flex items-center justify-between ${
                    isActive
                      ? 'bg-[#F2D9DF]/55 text-[#8C414D] font-semibold'
                      : 'text-[#4D302B] font-medium hover:bg-[#F2D9DF]/35'
                  }`}
                >
                  <span>{link.label}</span>
                  <span className="text-[#C5A17B] text-xs" aria-hidden="true">→</span>
                </a>
              );
            })}
            <a
              href="#order"
              onClick={handleLinkClick}
              className="mt-3 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#FFF8ED] bg-[#8C414D] hover:bg-[#73323C] rounded-full transition-colors"
            >
              <span>Order a Cake</span>
              <StitchedHeartSvg className="w-3.5 h-3.5 text-[#FFF8ED]" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
