import React from 'react';
import { Award, BadgeCheck, Car, Handshake, Landmark, RefreshCw } from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../data/business';
import { SectionDivider } from './SectionDivider';
import { useReveal } from '../hooks/useReveal';

const PILLAR_ICONS = [Award, BadgeCheck, Car, Handshake, RefreshCw, Landmark];

export const WhyChooseSection: React.FC = () => {
  const { ref, isVisible } = useReveal<HTMLDivElement>(0.1);

  return (
    <section id="why-choose" className="bg-[#FFFFFF] text-[#0C1829]">
      <SectionDivider index="04" label="Why Choose Singh Car Bazar" tone="white" />

      <div className="scb-container pb-[var(--scb-sec-pad-l)] pt-6 md:pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="font-mono-label text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#C62935] mb-4">
              The Singh Car Bazar Standard
            </p>
            <h2 className="font-display font-semibold text-[#0C1829] text-[clamp(2rem,3.4vw,3.15rem)] leading-[1.08] tracking-[-0.02em] text-balance mb-6">
              Experience That Makes{' '}
              <span className="font-serif-editorial italic font-semibold text-[#173F6B]">
                the Difference.
              </span>
            </h2>
            <p className="text-[15.5px] leading-[1.7] text-[#435266] max-w-md mb-8">
              Acquiring a pre-owned automobile is an exercise in confidence. Every pillar of our dealership reflects thirty-three years of standing behind our word in Jalandhar.
            </p>

            <div className="p-6 bg-[#0B1F3A] text-white border-t-[3px] border-t-[#C62935] flex items-center gap-8 font-mono-label text-[10.5px] tracking-[0.16em] uppercase mb-6">
              <div>
                <span className="block font-serif-editorial italic font-semibold text-3xl text-white tracking-[-0.01em] tabular-nums mb-1">
                  1993
                </span>
                <span className="text-[#93B4DC]">Year Founded</span>
              </div>
              <div className="w-px h-10 bg-white/20" aria-hidden="true" />
              <div>
                <span className="block font-serif-editorial italic font-semibold text-2xl sm:text-3xl text-white tracking-[-0.01em] mb-1">
                  2nd Hand Cars
                </span>
                <span className="text-[#93B4DC]">Jalandhar Dealership</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="scb-btn scb-btn-crimson inline-flex items-center justify-center px-5 py-3 font-mono-label text-[10.5px] font-semibold tracking-[0.16em] uppercase"
              >
                Visit Showroom
              </a>
              <a
                href="#testimonials"
                className="scb-btn scb-btn-outline inline-flex items-center justify-center px-5 py-3 font-mono-label text-[10.5px] font-semibold tracking-[0.16em] uppercase"
              >
                Happy Customers
              </a>
            </div>
          </div>

          <div
            ref={ref}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6"
          >
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <div
                  key={item.number}
                  style={{ transitionDelay: `${idx * 75}ms` }}
                  className={`scb-reveal ${isVisible ? 'is-visible' : ''} group relative bg-[#F3F6FA] border border-[#173F6B]/14 border-t-2 border-t-transparent p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#173F6B]/30 hover:border-t-[#C62935] hover:bg-[#FFFFFF] hover:shadow-[0_18px_38px_rgba(11,31,58,0.1)]`}
                >
                  <div className="flex items-start justify-between gap-4 mb-7">
                    <div className="w-11 h-11 bg-[#173F6B] text-white flex items-center justify-center group-hover:bg-[#C62935] group-hover:scale-110 transition-all duration-300">
                      <Icon className="w-5 h-5" strokeWidth={1.5} />
                    </div>
                    <span className="font-serif-editorial italic font-semibold text-[22px] leading-none text-[#C62935] group-hover:text-[#173F6B] transition-colors duration-300 tabular-nums">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="font-serif-editorial font-semibold text-[21px] tracking-[-0.01em] text-[#0C1829] group-hover:text-[#173F6B] transition-colors mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-[14px] leading-[1.68] text-[#435266]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
