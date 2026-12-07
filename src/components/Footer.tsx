import React from 'react';
import { Instagram, MessageCircle, MapPin } from 'lucide-react';
import { BAKERY_ASSETS, BRAND } from '../data/bakeryData';
import { AntiqueCornerFlourish } from './PatisserieDecor';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="site-footer"
      className="bg-[#4D302B] text-[#FFF8ED] border-t-2 border-[#C5A17B]/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Antique Patisserie Postcard Frame */}
        <div className="relative border border-[#C5A17B]/45 rounded-2xl p-6 sm:p-10">
          <AntiqueCornerFlourish
            position="tl"
            className="w-6 h-6 text-[#C5A17B] absolute top-2.5 left-2.5 pointer-events-none"
          />
          <AntiqueCornerFlourish
            position="tr"
            className="w-6 h-6 text-[#C5A17B] absolute top-2.5 right-2.5 pointer-events-none"
          />
          <AntiqueCornerFlourish
            position="bl"
            className="w-6 h-6 text-[#C5A17B] absolute bottom-2.5 left-2.5 pointer-events-none"
          />
          <AntiqueCornerFlourish
            position="br"
            className="w-6 h-6 text-[#C5A17B] absolute bottom-2.5 right-2.5 pointer-events-none"
          />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#C5A17B]/25">
            {/* Brand Column */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3.5">
                <img
                  src={BAKERY_ASSETS.logo.src}
                  alt={BAKERY_ASSETS.logo.alt}
                  className="w-12 h-12 rounded-full object-cover border border-[#C5A17B]"
                  loading="lazy"
                />
                <div>
                  <p className="font-editorial text-2xl font-semibold text-[#FFF8ED]">
                    {BRAND.name}
                  </p>
                  <p className="text-xs text-[#C5A17B] tracking-wide">
                    100% Eggless Home Patisserie
                  </p>
                </div>
              </div>

              <p className="font-stationery text-sm text-[#FFF8ED]/80 leading-relaxed max-w-sm">
                Handcrafted, 100% eggless custom cakes, bento cakes, cheesecakes, dry cakes,
                brownies, and personalised bouquets &amp; gifting — crafted for your sweetest
                celebrations.
              </p>

              <p className="font-script text-3xl text-[#C5A17B] pt-1 leading-snug">
                With love and a little flour,
                <br />
                The Baking Heaven 12 ♡
              </p>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-3 space-y-3">
              <h2 className="font-editorial text-xl font-semibold text-[#C5A17B]">
                Patisserie Guide
              </h2>
              <ul className="space-y-2 text-sm text-[#FFF8ED]/85">
                <li>
                  <a href="#home" className="hover:text-[#F2D9DF] transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#collections" className="hover:text-[#F2D9DF] transition-colors">
                    The Sweet Collection
                  </a>
                </li>
                <li>
                  <a href="#menu" className="hover:text-[#F2D9DF] transition-colors">
                    The Flavour Book
                  </a>
                </li>
                <li>
                  <a href="#gallery" className="hover:text-[#F2D9DF] transition-colors">
                    The Cake Atelier
                  </a>
                </li>
                <li>
                  <a href="#bouquets" className="hover:text-[#F2D9DF] transition-colors">
                    The Bloom Atelier (Bouquets)
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-[#F2D9DF] transition-colors">
                    Behind the Whisk
                  </a>
                </li>
                <li>
                  <a href="#order" className="hover:text-[#F2D9DF] transition-colors">
                    Customise &amp; Order
                  </a>
                </li>
                <li>
                  <a href="#sweet-words" className="hover:text-[#F2D9DF] transition-colors">
                    Sweet Words
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact & Preorder Information */}
            <div className="md:col-span-4 space-y-3">
              <h2 className="font-editorial text-xl font-semibold text-[#C5A17B]">
                Postcard &amp; Inquiries
              </h2>
              <ul className="space-y-3 text-sm text-[#FFF8ED]/85">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#C5A17B] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{BRAND.location}</span>
                </li>
                <li>
                  <a
                    href={BRAND.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 hover:text-[#F2D9DF] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#C5A17B] shrink-0" aria-hidden="true" />
                    <span>WhatsApp: {BRAND.whatsappDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={BRAND.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 hover:text-[#F2D9DF] transition-colors"
                  >
                    <Instagram className="w-4 h-4 text-[#C5A17B] shrink-0" aria-hidden="true" />
                    <span>Instagram: {BRAND.instagramHandle}</span>
                  </a>
                </li>
              </ul>

              <div className="pt-3 mt-3 border-t border-[#C5A17B]/25 text-xs text-[#FFF8ED]/75 space-y-1">
                <p>Home-based, preorder-only bakery · Minimum 2 days advance notice.</p>
                <p>Text messages only via WhatsApp or Instagram DM — kindly avoid phone calls.</p>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#FFF8ED]/70">
            <p>
              &copy; {currentYear} {BRAND.name}. Crafted with care in Chitradurga.
            </p>
            <p>100% Eggless · Baked from Scratch</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
