import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowDownRight,
  ArrowUpRight,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl } from '../data/business';

const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const SHOWROOM_METRICS = [
  {
    figure: '33+',
    label: 'Years Legacy',
    detail: 'Serving Jalandhar and Punjab with continuity since 1993.',
  },
  {
    figure: '1993',
    label: 'Established',
    detail: 'Trusted 2nd hand car dealership serving drivers across generations.',
  },
  {
    figure: '7 Days',
    label: 'Open Daily',
    detail: 'Visit our showroom Monday through Sunday, 9:30 AM – 8:00 PM.',
  },
  {
    figure: 'GT Road',
    label: 'Jalandhar',
    detail: 'Near Desh Bhagat Hall, BMC Chowk, Civil Line, Jalandhar.',
  },
];

export const ShowroomStatementSection: React.FC = () => {
  const prefersReduced = useReducedMotion();

  const enquireWhatsAppHref = buildWhatsAppUrl(
    'Hello Singh Car Bazar, I would like to enquire about your pre-owned automobile collection in Jalandhar.'
  );

  return (
    <section
      id="showroom"
      className="relative overflow-hidden bg-gradient-to-br from-[#0D2545] via-[#0B1F3A] to-[#071426] text-white"
    >
      {/* Top Crimson-to-Blue Accent Hairline */}
      <div
        aria-hidden="true"
        className="h-[3px] w-full bg-gradient-to-r from-[#C62935] via-[#173F6B] to-[#93B4DC]"
      />

      {/* Ambient Studio Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-24 w-[480px] h-[480px] rounded-full opacity-30"
        style={{
          background:
            'radial-gradient(circle, rgba(59, 130, 206, 0.36) 0%, transparent 70%)',
          filter: 'blur(55px)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-24 w-[420px] h-[420px] rounded-full opacity-25"
        style={{
          background:
            'radial-gradient(circle, rgba(198, 41, 53, 0.32) 0%, transparent 70%)',
          filter: 'blur(55px)',
        }}
      />

      <div className="relative z-10 scb-container py-16 sm:py-20 lg:py-24">
        {/* Chapter Header Strip */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: LUXURY_EASE }}
          className="flex items-center justify-between gap-4 border-b border-white/14 pb-5 mb-12 lg:mb-16"
        >
          <div className="flex items-center gap-3">
            <span className="inline-block w-7 h-[2px] bg-[#C62935]" aria-hidden="true" />
            <span className="font-mono-label text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#93B4DC]">
              2nd Hand Car Dealership · Jalandhar
            </span>
          </div>
          <span className="font-mono-label text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#F4A6AC]">
            01 / Showroom
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Editorial Statement */}
          <div className="lg:col-span-6">
            <div className="flex items-stretch gap-5 sm:gap-6 mb-7">
              <motion.div
                aria-hidden="true"
                initial={prefersReduced ? false : { scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.85, ease: LUXURY_EASE }}
                style={{ transformOrigin: 'top center' }}
                className="w-[3px] shrink-0 bg-gradient-to-b from-[#C62935] via-[#E55B65] to-[#93B4DC] rounded-full"
              />

              <motion.div
                initial={prefersReduced ? false : { opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.82, delay: 0.08, ease: LUXURY_EASE }}
              >
                <p className="font-mono-label text-[10px] font-semibold tracking-[0.24em] uppercase text-[#93B4DC] mb-3">
                  Singh Car Bazaar Legacy
                </p>
                <h2 className="font-display font-semibold text-white text-[clamp(1.85rem,3.1vw,2.95rem)] leading-[1.15] tracking-[-0.015em] text-balance">
                  Driven by trust,{' '}
                  <span className="font-serif-editorial italic text-[#93B4DC]">
                    defined by excellence,
                  </span>{' '}
                  <span className="text-white">established in 1993.</span>
                </h2>
              </motion.div>
            </div>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.78, delay: 0.16, ease: LUXURY_EASE }}
              className="text-[15.5px] leading-[1.8] text-white/78 mb-9 pl-6 sm:pl-7 max-w-xl"
            >
              For over three decades on Grand Trunk Road, Jalandhar, Singh Car Bazar has paired handpicked pre-owned luxury and everyday automobiles with honest guidance, transparent documentation, and relationships that last for generations.
            </motion.p>

            {/* Colorful Interactive Action Buttons */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.78, delay: 0.24, ease: LUXURY_EASE }}
              className="flex flex-wrap items-center gap-3.5 pl-6 sm:pl-7"
            >
              <a
                href="#featured"
                className="scb-btn scb-btn-crimson group/btn inline-flex items-center justify-center gap-2.5 px-6 py-3.5 font-mono-label text-[10.5px] font-semibold tracking-[0.18em] uppercase whitespace-nowrap"
              >
                <span>Explore Collection</span>
                <ArrowDownRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:translate-y-0.5" />
              </a>

              <a
                href={enquireWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="scb-btn scb-btn-emerald inline-flex items-center justify-center gap-2 px-6 py-3.5 font-mono-label text-[10.5px] font-semibold tracking-[0.16em] uppercase whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Desk</span>
              </a>

              <a
                href={BUSINESS.phoneHref}
                className="scb-btn scb-btn-outline-light inline-flex items-center justify-center gap-2 px-5 py-3.5 font-mono-label text-[10.5px] font-semibold tracking-[0.16em] uppercase whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Showroom</span>
              </a>
            </motion.div>
          </div>

          {/* Right Credentials Grid */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {SHOWROOM_METRICS.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.7,
                    delay: idx * 0.08,
                    ease: LUXURY_EASE,
                  }}
                  whileHover={prefersReduced ? undefined : { y: -4 }}
                  className="group bg-white/[0.045] backdrop-blur-xs border border-white/12 border-t-2 border-t-[#93B4DC]/40 hover:border-t-[#C62935] hover:bg-white/[0.08] p-6 transition-all duration-300"
                >
                  <span className="block font-serif-editorial italic font-semibold text-3xl sm:text-[34px] leading-none text-white group-hover:text-[#F4A6AC] transition-colors tabular-nums mb-2.5">
                    {item.figure}
                  </span>
                  <span className="block font-mono-label text-[10px] font-semibold tracking-[0.18em] uppercase text-[#93B4DC] mb-2">
                    {item.label}
                  </span>
                  <p className="text-[13.5px] leading-[1.6] text-white/70">
                    {item.detail}
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.3, ease: LUXURY_EASE }}
              className="mt-5 flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-white/12"
            >
              <span className="font-mono-label text-[10px] tracking-[0.16em] uppercase text-white/65">
                10, Grand Trunk Road · Civil Line, Jalandhar
              </span>
              <a
                href={BUSINESS.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="scb-btn scb-btn-outline-light group/btn inline-flex items-center gap-2 px-4 py-2 font-mono-label text-[10px] font-semibold tracking-[0.15em] uppercase whitespace-nowrap"
              >
                <MapPin className="w-3.5 h-3.5 text-[#F4A6AC]" />
                <span>Open in Google Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
