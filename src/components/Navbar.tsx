import React, { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { ASSETS } from '../data/assets';
import { BUSINESS, buildWhatsAppUrl } from '../data/business';

interface NavLinkItem {
  label: string;
  href: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Collection', href: '#featured' },
  { label: 'Services', href: '#services' },
  { label: 'Sell Your Car', href: '#sell-your-car' },
  { label: 'Happy Customers', href: '#testimonials' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const enquireUrl = buildWhatsAppUrl(
    'Hello Singh Car Bazar, I would like to enquire about your pre-owned automobile collection.'
  );

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        scrolled || mobileOpen
          ? 'bg-[#FFFFFF]/96 backdrop-blur-md border-b border-[#173F6B]/15 shadow-[0_6px_26px_rgba(11,31,58,0.08)]'
          : 'bg-[#FFFFFF]/90 backdrop-blur-xs border-b border-[#173F6B]/10'
      } text-[#0C1829]`}
    >
      {/* Signature Deep Navy to Heritage Crimson top hairline */}
      <div
        className="h-[2px] w-full bg-gradient-to-r from-[#0B1F3A] via-[#173F6B] to-[#C62935]"
        aria-hidden="true"
      />

      <div className="scb-container flex items-center justify-between gap-4 lg:gap-6 h-[68px] lg:h-[82px]">
        {/* Zone 1: Preserved Singh Car Bazar Logo + Sculptural Wordmark */}
        <a
          href="#home"
          onClick={() => setMobileOpen(false)}
          className="group flex items-center gap-3 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#173F6B]"
          aria-label="Singh Car Bazar — Home"
        >
          <span className="inline-flex items-center justify-center rounded-[5px] overflow-hidden shrink-0 bg-[#0B0C0F] p-0.5 border border-[#173F6B]/25 transition-transform duration-300 group-hover:scale-105">
            <img
              src={ASSETS.logo}
              alt="Singh Car Bazar logo"
              referrerPolicy="no-referrer"
              className="h-9 w-9 lg:h-10 lg:w-10 object-contain block"
            />
          </span>
          <div className="leading-none">
            <span className="block font-marque text-[12px] lg:text-[13.5px] font-bold tracking-[0.16em] uppercase text-[#0B1F3A] whitespace-nowrap">
              Singh Car <span className="text-[#C62935]">Bazar</span>
            </span>
            <span className="hidden sm:block font-mono-label text-[9px] tracking-[0.22em] uppercase text-[#66758A] mt-1">
              Est. 1993 · Jalandhar
            </span>
          </div>
        </a>

        {/* Zone 2: Minimal uppercase links */}
        <nav
          className="hidden xl:flex items-center gap-6 2xl:gap-8"
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="scb-nav-link text-[11px] font-semibold tracking-[0.13em] uppercase text-[#435266] hover:text-[#0B1F3A] whitespace-nowrap shrink-0 transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Interactive Colorful CTA Buttons + Mobile Trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={BUSINESS.phoneHref}
            className="hidden md:inline-flex scb-btn scb-btn-outline items-center justify-center gap-1.5 px-4 py-2.5 font-mono-label text-[10px] font-semibold tracking-[0.14em] uppercase whitespace-nowrap shrink-0"
          >
            <Phone className="w-3.5 h-3.5 text-[#C62935]" />
            <span>Call Now</span>
          </a>

          <a
            href="#contact"
            className="hidden sm:inline-flex scb-btn scb-btn-royal items-center justify-center px-5 py-2.5 font-mono-label text-[10.5px] font-semibold tracking-[0.16em] uppercase whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173F6B]"
          >
            Enquire Now
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="xl:hidden inline-flex items-center justify-center w-11 h-11 border border-[#173F6B]/25 text-[#173F6B] hover:bg-[#173F6B] hover:text-white transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Full-height Light Mobile Drawer */}
      <div
        id="mobile-nav-drawer"
        className={`xl:hidden fixed inset-x-0 top-[70px] bottom-0 bg-[#FFFFFF] text-[#0C1829] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-y-auto ${
          mobileOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        <div className="scb-container py-8 flex flex-col justify-between min-h-full gap-10">
          <nav className="flex flex-col divide-y divide-[#173F6B]/10" aria-label="Mobile navigation">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-baseline justify-between py-4 font-serif-editorial text-[24px] font-medium tracking-[-0.01em] text-[#0C1829] hover:text-[#173F6B] transition-colors"
              >
                <span>{link.label}</span>
                <span className="font-serif-editorial italic text-[22px] text-[#C62935] tabular-nums">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="space-y-4 pt-4 border-t border-[#173F6B]/15">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={BUSINESS.phoneHref}
                className="scb-btn scb-btn-outline inline-flex items-center justify-center gap-2.5 px-5 py-3.5 font-mono-label text-[11px] font-semibold tracking-[0.14em] uppercase"
              >
                <Phone className="w-4 h-4 text-[#C62935]" />
                <span>{BUSINESS.phoneDisplay}</span>
              </a>
              <a
                href={enquireUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="scb-btn scb-btn-emerald inline-flex items-center justify-center px-5 py-3.5 font-mono-label text-[11px] font-semibold tracking-[0.14em] uppercase"
              >
                WhatsApp Enquiry
              </a>
            </div>
            <p className="font-mono-label text-[10.5px] text-[#66758A] leading-relaxed">
              {BUSINESS.addressSingleLine} · {BUSINESS.openingHoursDays}, {BUSINESS.openingHoursTime}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};
