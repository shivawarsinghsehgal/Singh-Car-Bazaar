import React from 'react';
import { ASSETS } from '../data/assets';
import { BRANDS_DEALT_IN, BUSINESS } from '../data/business';
import { SectionDivider } from './SectionDivider';
import { useReveal } from '../hooks/useReveal';

export const AboutSection: React.FC = () => {
  const { ref, isVisible } = useReveal<HTMLDivElement>(0.15);

  return (
    <section id="about" className="bg-[#FFFFFF] text-[#0C1829]">
      <SectionDivider index="08" label="About Us" tone="white" />

      <div className="scb-container pb-[var(--scb-sec-pad-l)] pt-6 md:pt-10">
        <div
          ref={ref}
          className={`scb-reveal ${isVisible ? 'is-visible' : ''} grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center`}
        >
          <div className="lg:col-span-7 space-y-6">
            <p className="font-mono-label text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#C62935]">
              Established 1993 · 2nd Hand Car Dealership
            </p>

            <h2 className="font-display font-semibold text-[#0C1829] text-[clamp(2rem,3.6vw,3.3rem)] leading-[1.08] tracking-[-0.02em] text-balance">
              Rooted in Experience.{' '}
              <span className="font-serif-editorial italic font-semibold text-[#173F6B]">
                Built on Trust.
              </span>
            </h2>

            <div className="space-y-4 text-[15.5px] leading-[1.78] text-[#435266] max-w-2xl">
              <p>
                Singh Car Bazar began in 1993 as a modest automobile venture in Jalandhar, guided by a straightforward belief: every customer deserves honest advice, transparent dealings, and a well-kept vehicle they can rely on for years.
              </p>
              <p>
                Over the decades, with the dedication, contribution, and shared stewardship of the brothers, that modest beginning steadily grew into an established 2nd hand car dealership recognised across Jalandhar and the surrounding region.
              </p>
              <p>
                Whether welcoming a first-time car buyer, assisting a family upgrading to a spacious SUV, or guiding a discerning enthusiast toward a luxury marque, we continue to operate with the same personal attention that has defined our name for over thirty-three years.
              </p>
            </div>

            <div className="pt-6 border-t border-[#173F6B]/15">
              <p className="font-mono-label text-[10px] font-semibold tracking-[0.2em] uppercase text-[#173F6B] mb-4">
                Automobiles We Deal In
              </p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-medium text-[#0C1829] mb-7">
                {BRANDS_DEALT_IN.map((brand, idx) => (
                  <React.Fragment key={brand}>
                    <span className="font-mono-label tracking-[0.08em]">{brand}</span>
                    {idx < BRANDS_DEALT_IN.length - 1 && (
                      <span className="text-[#C62935]/65" aria-hidden="true">
                        /
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#testimonials"
                  className="scb-btn scb-btn-royal inline-flex items-center justify-center px-6 py-3 font-mono-label text-[10.5px] font-semibold tracking-[0.16em] uppercase"
                >
                  Meet Happy Customers
                </a>
                <a
                  href={BUSINESS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="scb-btn scb-btn-outline-crimson inline-flex items-center justify-center px-6 py-3 font-mono-label text-[10.5px] font-semibold tracking-[0.16em] uppercase"
                >
                  Directions to Showroom
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative bg-[#0B1422] text-white border border-[#173F6B]/30 border-t-4 border-t-[#C62935] p-8 sm:p-10 lg:p-12 flex flex-col items-center text-center overflow-hidden shadow-[0_20px_50px_rgba(12,24,41,0.16)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[78%] h-[58%] rounded-full"
                style={{
                  background:
                    'radial-gradient(circle, rgba(23, 63, 107, 0.35) 0%, transparent 72%)',
                  filter: 'blur(50px)',
                }}
              />

              <div className="relative z-10 w-full max-w-[290px] aspect-square flex items-center justify-center mb-6">
                <img
                  src={ASSETS.logo}
                  alt="Singh Car Bazar — Established 1993 official dealership emblem"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="relative z-10 w-16 h-[2px] bg-gradient-to-r from-[#86A0C6] to-[#C62935] mb-5" aria-hidden="true" />

              <p className="relative z-10 font-marque text-[14px] font-bold tracking-[0.22em] uppercase text-white mb-2">
                {BUSINESS.name}
              </p>
              <p className="relative z-10 font-mono-label text-[10.5px] tracking-[0.18em] uppercase text-[#86A0C6] mb-4">
                Established {BUSINESS.establishedYear} · {BUSINESS.locationShort}
              </p>
              <p className="relative z-10 font-serif-editorial italic text-[16px] leading-[1.6] text-white/75 max-w-xs">
                {BUSINESS.tagline}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
