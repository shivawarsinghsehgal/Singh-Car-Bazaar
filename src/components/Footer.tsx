import React from 'react';
import { ArrowUpRight, Instagram, MapPin } from 'lucide-react';
import { ASSETS } from '../data/assets';
import { BUSINESS, SERVICES, buildWhatsAppUrl } from '../data/business';

const FOOTER_NAV = [
  { label: 'Home', href: '#home' },
  { label: 'Our Collection', href: '#featured' },
  { label: 'Vehicle Inventory', href: '#inventory' },
  { label: 'Happy Customers', href: '#testimonials' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Services', href: '#services' },
  { label: 'Sell Your Car', href: '#sell-your-car' },
  { label: 'Contact', href: '#contact' },
];

export const Footer: React.FC = () => {
  const generalWhatsApp = buildWhatsAppUrl(
    'Hello Singh Car Bazar, I am visiting your website and would like to enquire about your vehicles.'
  );

  return (
    <footer className="relative bg-[#F3F6FA] text-[#0C1829] pt-16 sm:pt-20 pb-10 border-t border-[#173F6B]/15">
      <div
        className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#173F6B] via-[#173F6B] to-[#C62935]"
        aria-hidden="true"
      />

      <div className="scb-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10 pb-14 border-b border-[#173F6B]/15">
          <div className="lg:col-span-4 space-y-6">
            <a href="#home" className="inline-flex items-center gap-3.5 group">
              <span className="inline-flex items-center justify-center bg-[#0B0C0F] border border-[#173F6B]/25 p-1 shrink-0 rounded-[4px]">
                <img
                  src={ASSETS.logo}
                  alt="Singh Car Bazar logo"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-12 w-12 object-contain"
                />
              </span>
              <div>
                <span className="block font-marque text-[13.5px] font-bold tracking-[0.18em] uppercase text-[#173F6B]">
                  Singh Car <span className="text-[#C62935]">Bazar</span>
                </span>
                <span className="block font-mono-label text-[9.5px] tracking-[0.18em] uppercase text-[#66758A] mt-1">
                  Established {BUSINESS.establishedYear}
                </span>
              </div>
            </a>

            <p className="font-serif-editorial italic font-semibold text-[24px] leading-[1.2] text-[#0C1829] max-w-xs">
              {BUSINESS.tagline}
            </p>

            <p className="text-[14px] leading-[1.68] text-[#435266] max-w-sm">
              An established 2nd hand car dealership in Jalandhar offering curated vehicles, exchange, financing, and documentation support since 1993.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono-label text-[10px] font-semibold tracking-[0.22em] uppercase text-[#C62935] mb-5">
              Navigation
            </h3>
            <ul className="space-y-3 text-[13.5px]">
              {FOOTER_NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[#435266] hover:text-[#173F6B] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-mono-label text-[10px] font-semibold tracking-[0.22em] uppercase text-[#173F6B] mb-5">
              Services
            </h3>
            <ul className="space-y-3 text-[13.5px]">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-[#435266] hover:text-[#C62935] transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-5">
            <h3 className="font-mono-label text-[10px] font-semibold tracking-[0.22em] uppercase text-[#C62935]">
              Showroom & Contact
            </h3>

            <div className="space-y-1 text-[13.5px] leading-[1.65] text-[#435266]">
              {BUSINESS.addressLines.map((line) => (
                <div key={line}>{line}</div>
              ))}
            </div>

            <div className="space-y-1.5 text-[14px]">
              <div>
                <a
                  href={BUSINESS.phoneHref}
                  className="font-mono-label text-[15.5px] font-semibold text-[#173F6B] hover:text-[#C62935] transition-colors tabular-nums"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </div>
              <p className="font-mono-label text-[10.5px] text-[#66758A]">
                {BUSINESS.openingHoursDays} · {BUSINESS.openingHoursTime}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-2 font-mono-label text-[10px] font-semibold uppercase tracking-[0.14em]">
              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="scb-btn scb-btn-crimson inline-flex items-center gap-1.5 px-3.5 py-2"
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>Instagram</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>

              <a
                href={BUSINESS.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="scb-btn scb-btn-royal inline-flex items-center gap-1.5 px-3.5 py-2"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Maps</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>

              <a
                href={generalWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="scb-btn scb-btn-emerald inline-flex items-center gap-1.5 px-3.5 py-2"
              >
                <span>WhatsApp</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono-label text-[10.5px] tracking-[0.1em] text-[#66758A]">
          <p>{BUSINESS.copyright}</p>
          <p>Jalandhar, Punjab · Serving Drivers Since 1993</p>
        </div>
      </div>
    </footer>
  );
};
