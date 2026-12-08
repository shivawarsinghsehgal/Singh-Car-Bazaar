import React from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { FEATURED_MODELS } from '../data/vehicles';
import { buildVehicleWhatsAppMessage, buildWhatsAppUrl } from '../data/business';
import { SectionDivider } from './SectionDivider';
import { useReveal } from '../hooks/useReveal';

export const FeaturedSection: React.FC = () => {
  const { ref, isVisible } = useReveal<HTMLDivElement>(0.1);

  return (
    <section id="featured" className="bg-[#FFFFFF] text-[#0C1829]">
      <SectionDivider index="02" label="Featured Automobiles" tone="white" />

      <div className="scb-container pb-[var(--scb-sec-pad-l)] pt-6 md:pt-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 md:mb-16">
          <div className="max-w-2xl">
            <h2 className="font-display font-semibold text-[#0C1829] text-[clamp(2rem,3.6vw,3.3rem)] leading-[1.08] tracking-[-0.02em] text-balance mb-4">
              Explore Our{' '}
              <span className="font-serif-editorial italic font-semibold text-[#173F6B]">
                Collection
              </span>
            </h2>
            <p className="text-[15.5px] leading-[1.68] text-[#435266]">
              A thoughtfully presented selection of pre-owned automobiles across leading brands and categories.
            </p>
          </div>

          <p className="font-mono-label text-[10.5px] leading-[1.7] text-[#66758A] max-w-sm lg:text-right">
            Signature models showcasing the calibre of vehicles we deal in. Enquire directly for confirmed showroom stock.
          </p>
        </div>

        <div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-7"
        >
          {FEATURED_MODELS.map((vehicle, idx) => {
            const fullName = `${vehicle.brand} ${vehicle.model}`;
            const whatsappHref = buildWhatsAppUrl(buildVehicleWhatsAppMessage(fullName));

            return (
              <article
                key={vehicle.id}
                style={{ transitionDelay: `${idx * 90}ms` }}
                className={`scb-reveal ${isVisible ? 'is-visible' : ''} group flex flex-col bg-[#F3F6FA] border border-[#173F6B]/14 border-t-2 border-t-[#173F6B] overflow-hidden transition-all duration-400 hover:-translate-y-0.5 hover:border-t-[#C62935] hover:shadow-[0_14px_34px_rgba(23,63,107,0.1)]`}
              >
                <div className="relative aspect-[4/3] bg-[#E8EEF5] overflow-hidden">
                  <img
                    src={vehicle.image}
                    alt={vehicle.imageAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="scb-img-zoom w-full h-full object-cover"
                  />
                </div>

                <div className="p-6 flex flex-col flex-1 justify-between gap-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono-label text-[10px] font-semibold tracking-[0.16em] uppercase text-[#66758A] mb-2.5">
                      <span className="text-[#C62935]">{vehicle.brand}</span>
                      <span className="text-[#173F6B]">Featured</span>
                    </div>

                    <h3 className="font-serif-editorial font-semibold text-[23px] tracking-[-0.01em] text-[#0C1829] group-hover:text-[#173F6B] transition-colors mb-1">
                      {vehicle.model}
                    </h3>
                    <p className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#66758A] mb-3.5">
                      {vehicle.category}
                    </p>

                    <p className="text-[14px] leading-[1.65] text-[#435266]">
                      {vehicle.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#173F6B]/12 flex flex-col gap-2.5">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="scb-btn scb-btn-royal group/btn w-full inline-flex items-center justify-between px-4 py-3 font-mono-label text-[10.5px] font-semibold tracking-[0.16em] uppercase"
                    >
                      <span>Enquire on WhatsApp</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </a>
                    <a
                      href="#inventory"
                      className="scb-btn scb-btn-outline-crimson group/btn w-full inline-flex items-center justify-between px-4 py-2.5 font-mono-label text-[10px] font-semibold tracking-[0.16em] uppercase"
                    >
                      <span>Check Showroom Stock</span>
                      <ArrowDownRight className="w-3.5 h-3.5 shrink-0 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:translate-y-0.5" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-12 md:mt-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-8 border-t border-[#173F6B]/12">
          <p className="text-[14.5px] text-[#435266]">
            Looking for a specific marque or body style? Browse our filterable inventory view below or connect with our showroom.
          </p>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="#inventory"
              className="scb-btn scb-btn-crimson group/btn inline-flex items-center gap-2.5 px-6 py-3.5 font-mono-label text-[10.5px] font-semibold tracking-[0.18em] uppercase whitespace-nowrap shrink-0"
            >
              <span>View All Vehicles</span>
              <ArrowDownRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="scb-btn scb-btn-navy group/btn inline-flex items-center gap-2 px-5 py-3.5 font-mono-label text-[10.5px] font-semibold tracking-[0.16em] uppercase whitespace-nowrap shrink-0"
            >
              <span>Book a Viewing</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
