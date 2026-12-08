import React from 'react';
import {
  ArrowUpRight,
  CarFront,
  FileCheck2,
  KeyRound,
  Landmark,
  RefreshCcw,
  ShieldCheck,
} from 'lucide-react';
import { SERVICES, buildWhatsAppUrl } from '../data/business';
import { SectionDivider } from './SectionDivider';
import { useReveal } from '../hooks/useReveal';

const SERVICE_ICONS = [
  CarFront,
  KeyRound,
  RefreshCcw,
  Landmark,
  ShieldCheck,
  FileCheck2,
];

export const ServicesSection: React.FC = () => {
  const { ref, isVisible } = useReveal<HTMLDivElement>(0.1);

  return (
    <section id="services" className="bg-[#F3F6FA] text-[#0C1829]">
      <SectionDivider index="05" label="Our Services" tone="surface" />

      <div className="scb-container pb-[var(--scb-sec-pad-l)] pt-6 md:pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-14 md:mb-16">
          <div className="lg:col-span-7">
            <h2 className="font-display font-semibold text-[#0C1829] text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] tracking-[-0.02em] text-balance">
              More Than Just{' '}
              <span className="font-serif-editorial italic font-semibold text-[#173F6B]">
                Buying a Car.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15.5px] leading-[1.68] text-[#435266]">
              From choosing the right pre-owned automobile to exchange evaluation, financing guidance, and ownership paperwork, our team supports every stage of the journey.
            </p>
          </div>
        </div>

        <div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#173F6B]/15"
        >
          {SERVICES.map((service, idx) => {
            const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
            const href =
              service.actionType === 'whatsapp' && service.whatsappMessage
                ? buildWhatsAppUrl(service.whatsappMessage)
                : service.target;
            const isExternal = service.actionType === 'whatsapp';

            return (
              <div
                key={service.id}
                style={{ transitionDelay: `${idx * 70}ms` }}
                className={`scb-reveal ${isVisible ? 'is-visible' : ''} group p-7 sm:p-8 lg:p-9 border-r border-b border-[#173F6B]/15 bg-[#FFFFFF] hover:bg-[#FAFBFD] hover:shadow-[inset_0_3px_0_0_#C62935] transition-all duration-300 flex flex-col justify-between gap-8`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-8">
                    <div className="w-11 h-11 bg-[#F3F6FA] border border-[#173F6B]/18 flex items-center justify-center text-[#173F6B] group-hover:bg-[#C62935] group-hover:text-white group-hover:border-[#C62935] group-hover:scale-110 transition-all duration-300">
                      <Icon className="w-5 h-5" strokeWidth={1.5} />
                    </div>
                    <span className="font-serif-editorial italic font-semibold text-[22px] leading-none text-[#C62935] group-hover:text-[#173F6B] transition-colors duration-300 tabular-nums">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="font-serif-editorial font-semibold text-[22px] tracking-[-0.01em] text-[#0C1829] group-hover:text-[#173F6B] transition-colors mb-3">
                    {service.title}
                  </h3>
                  <p className="text-[14px] leading-[1.68] text-[#435266]">
                    {service.description}
                  </p>
                </div>

                <div>
                  <a
                    href={href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className={`scb-btn group/btn inline-flex items-center gap-2 px-4 py-2.5 font-mono-label text-[10px] font-semibold tracking-[0.16em] uppercase ${
                      idx % 2 === 0 ? 'scb-btn-outline' : 'scb-btn-outline-crimson'
                    }`}
                  >
                    <span>{service.ctaLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
