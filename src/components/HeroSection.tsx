import React, { useCallback } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  ArrowDownRight,
  ArrowUpRight,
  MessageCircle,
  Phone,
  Users,
} from 'lucide-react';
import { ASSETS } from '../data/assets';
import { BRANDS_DEALT_IN, BUSINESS, buildWhatsAppUrl } from '../data/business';

const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const HeroSection: React.FC = () => {
  const prefersReduced = useReducedMotion();

  // Subtle pointer-driven depth for the Range Rover on desktop
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 90, damping: 24, mass: 0.6 });
  const smoothY = useSpring(pointerY, { stiffness: 90, damping: 24, mass: 0.6 });
  const carShiftX = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const carShiftY = useTransform(smoothY, [-0.5, 0.5], [-7, 7]);
  const shadowShiftX = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (prefersReduced) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      pointerX.set(nx);
      pointerY.set(ny);
    },
    [prefersReduced, pointerX, pointerY]
  );

  const handleMouseLeave = useCallback(() => {
    pointerX.set(0);
    pointerY.set(0);
  }, [pointerX, pointerY]);

  const enquireWhatsAppHref = buildWhatsAppUrl(
    'Hello Singh Car Bazar, I would like to enquire about your pre-owned automobile collection in Jalandhar.'
  );

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[100svh] bg-[#FAF9F5] text-[#0C1829] overflow-hidden flex flex-col justify-between pt-[70px] lg:pt-[84px]"
    >
      {/* Full-Width Dual-Tone Architectural Stage (Ivory Left ~66% + Deep Royal Blue Right ~34%) */}
      <div className="relative flex-1 flex flex-col justify-between overflow-hidden">
        {/* Right-Side Deep Royal Blue Dual-Tone Architectural Panel */}
        <motion.div
          aria-hidden="true"
          initial={prefersReduced ? false : { x: '100%' }}
          animate={{ x: '0%' }}
          transition={{ duration: 0.95, ease: LUXURY_EASE }}
          className="hidden md:block absolute inset-y-0 right-0 w-[32%] lg:w-[34%] bg-gradient-to-br from-[#0D2545] via-[#0B1F3A] to-[#071426] z-0"
        >
          <div
            className="absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full opacity-35 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle, rgba(59, 130, 206, 0.34) 0%, transparent 70%)',
              filter: 'blur(48px)',
            }}
          />
          {/* Crisp Vertical Split Highlight Seam */}
          <div className="absolute inset-y-0 left-0 w-[2px] bg-gradient-to-b from-[#C62935] via-[#173F6B] to-transparent opacity-85" />
        </motion.div>

        {/* Subtle Warm Ivory Studio Halo on Left Canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[54%] left-[40%] -translate-x-1/2 -translate-y-1/2 w-[680px] h-[380px] rounded-full z-0"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(23, 63, 107, 0.065) 0%, rgba(198, 41, 53, 0.035) 48%, transparent 74%)',
            filter: 'blur(46px)',
          }}
        />

        {/* Left-Edge Vertical "Discover Models" Interactive Tab */}
        <motion.a
          href="#featured"
          initial={prefersReduced ? false : { x: -48, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.32, ease: LUXURY_EASE }}
          className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 z-30 group items-center justify-center w-11 lg:w-12 py-7 bg-[#0B1F3A] text-white hover:bg-[#C62935] hover:w-13 transition-all duration-300 shadow-[4px_12px_28px_rgba(11,31,58,0.22)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C62935]"
          aria-label="Discover Models — jump to featured automobiles"
        >
          <span className="absolute top-0 inset-x-0 h-[3px] bg-[#C62935] group-hover:bg-white transition-colors duration-300" />
          <span className="font-mono-label text-[10.5px] font-semibold tracking-[0.22em] uppercase [writing-mode:vertical-rl] rotate-180 whitespace-nowrap select-none">
            Discover Models
          </span>
        </motion.a>

        {/* Main Hero Content Container */}
        <div className="relative z-20 flex-1 w-full max-w-[1680px] mx-auto px-5 sm:px-10 md:pl-20 md:pr-10 lg:pl-24 lg:pr-14 py-7 sm:py-9 lg:py-10 flex flex-col justify-between min-h-[calc(100svh-138px)]">
          {/* TOP BAR: Brand Name Left + Official Dealership Crest Center-Right + Minimal Scroll Cue Far Right */}
          <div className="relative z-20 flex items-start justify-between gap-4">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.78, delay: 0.08, ease: LUXURY_EASE }}
            >
              <div className="flex items-center gap-2.5 mb-2">
                <span className="inline-block w-7 h-[2px] bg-[#C62935]" aria-hidden="true" />
                <span className="font-mono-label text-[10px] font-semibold tracking-[0.24em] uppercase text-[#173F6B]">
                  Jalandhar · Since 1993
                </span>
              </div>
              <h1 className="font-display font-bold text-[#0B1F3A] text-[clamp(2rem,3.6vw,3.35rem)] leading-[1.03] tracking-[-0.02em]">
                Singh Car{' '}
                <span className="text-[#C62935] font-serif-editorial italic">Bazaar</span>
              </h1>
              <p className="mt-1.5 text-[13.5px] sm:text-[15px] font-medium tracking-[0.02em] text-[#435266]">
                Pre-Owned Luxury &amp; Trusted Automobiles
              </p>
            </motion.div>

            {/* Official Singh Car Bazar Crest Framed Like a Marque Emblem */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.9, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.82, delay: 0.16, ease: LUXURY_EASE }}
              className="shrink-0 flex items-center gap-6 lg:gap-10"
            >
              <div className="flex flex-col items-center">
                <div className="relative p-[3px] bg-gradient-to-b from-[#173F6B]/45 via-[#0B1F3A]/25 to-[#C62935]/55 rounded-[8px] shadow-[0_14px_34px_rgba(11,31,58,0.18)]">
                  <div className="bg-[#0A0B0E] rounded-[6px] p-2 sm:p-2.5 flex flex-col items-center justify-center">
                    <img
                      src={ASSETS.logo}
                      alt="Singh Car Bazar — Established 1993 Official Emblem"
                      referrerPolicy="no-referrer"
                      className="w-14 h-14 sm:w-16 sm:h-16 lg:w-[76px] lg:h-[76px] object-contain block"
                    />
                  </div>
                </div>
                <span className="mt-2 font-mono-label text-[9px] font-semibold tracking-[0.22em] uppercase text-[#0B1F3A]/70 md:text-white/80">
                  Est. 1993
                </span>
              </div>

              <a
                href="#showroom"
                className="hidden lg:inline-flex scb-btn scb-btn-outline-light group/btn rounded-full items-center gap-2 px-5 py-2.5 font-mono-label text-[10px] font-semibold tracking-[0.18em] uppercase whitespace-nowrap"
              >
                <span>Our Showroom</span>
                <ArrowDownRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:translate-y-0.5" />
              </a>
            </motion.div>
          </div>

          {/* CENTER SHOWCASE STAGE: Monumental "EXCELLENCE" Backdrop + Oversized Glossy Black Range Rover PNG */}
          <div className="relative flex-1 flex items-center justify-center my-4 sm:my-6 lg:my-2 min-h-[42vh] sm:min-h-[50vh] lg:min-h-[54vh]">
            {/* Monumental Editorial "EXCELLENCE" Backdrop Fully Visible Behind the Car */}
            <motion.div
              aria-hidden="true"
              initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.05, delay: 0.2, ease: LUXURY_EASE }}
              className="pointer-events-none select-none absolute inset-y-0 -inset-x-4 sm:-inset-x-8 lg:-inset-x-10 z-0 flex items-center justify-center"
            >
              <span className="font-marque font-extrabold uppercase whitespace-nowrap leading-none tracking-[-0.01em] text-[clamp(2.85rem,12.2vw,14.5rem)] scale-y-[1.18] sm:scale-y-[1.24] -translate-y-[24%] sm:-translate-y-[28%] bg-gradient-to-r from-[#0B1F3A]/24 via-[#173F6B]/28 to-white/30 bg-clip-text text-transparent">
                EXCELLENCE
              </span>
            </motion.div>

            {/* Enlarged Glossy Black Range Rover PNG with Realistic Studio Shadow */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, x: -72, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 1.05, delay: 0.24, ease: LUXURY_EASE }}
              style={prefersReduced ? undefined : { x: carShiftX, y: carShiftY }}
              className="relative z-20 w-full max-w-[1060px] xl:max-w-[1220px] 2xl:max-w-[1320px] mx-auto px-0 sm:px-2 flex flex-col items-center translate-y-[6%] sm:translate-y-[8%]"
            >
              <img
                src={ASSETS.heroRangeRover}
                alt="Glossy Black Range Rover Luxury SUV — Singh Car Bazaar, Jalandhar"
                referrerPolicy="no-referrer"
                className="relative z-20 w-full h-auto max-h-[44vh] sm:max-h-[52vh] lg:max-h-[58vh] object-contain select-none pointer-events-none [filter:drop-shadow(0_30px_28px_rgba(7,20,38,0.48))_drop-shadow(0_10px_14px_rgba(7,20,38,0.34))]"
              />

              {/* Dual-Layer Studio Contact & Ambient Floor Shadow Beneath Tires */}
              <motion.div
                aria-hidden="true"
                initial={prefersReduced ? false : { opacity: 0, scaleX: 0.72 }}
                animate={{ opacity: 1, scaleX: 1 }}
                transition={{ duration: 1.05, delay: 0.36, ease: LUXURY_EASE }}
                style={prefersReduced ? undefined : { x: shadowShiftX }}
                className="pointer-events-none relative -mt-4 sm:-mt-6 lg:-mt-8 w-[90%] flex flex-col items-center"
              >
                {/* Tight Dark Undercarriage & Tire Contact Shadow */}
                <div
                  className="w-[88%] h-4 sm:h-6 rounded-[100%]"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(4, 12, 24, 0.72) 0%, rgba(7, 20, 38, 0.42) 52%, transparent 78%)',
                    filter: 'blur(6px)',
                  }}
                />
                {/* Soft Wide Studio Floor Ambient Shadow */}
                <div
                  className="-mt-3 sm:-mt-4 w-full h-7 sm:h-10 rounded-[100%]"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(7, 20, 38, 0.44) 0%, rgba(11, 31, 58, 0.18) 54%, transparent 78%)',
                    filter: 'blur(16px)',
                  }}
                />
              </motion.div>
            </motion.div>
          </div>

          {/* BOTTOM INTERACTIVE ACTION BAR */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.42, ease: LUXURY_EASE }}
            className="relative z-20 flex flex-col md:flex-row items-center justify-between gap-4 pt-3"
          >
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
              <a
                href="#contact"
                className="scb-btn scb-btn-outline group/btn rounded-full inline-flex items-center justify-center gap-2.5 px-9 sm:px-11 py-3 font-mono-label text-[11px] font-semibold tracking-[0.18em] uppercase whitespace-nowrap bg-[#FAF9F5]/80"
              >
                <span>Contact</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </a>

              <a
                href="#featured"
                className="scb-btn scb-btn-crimson group/btn rounded-full inline-flex items-center justify-center gap-2 px-7 py-3 font-mono-label text-[10.5px] font-semibold tracking-[0.16em] uppercase whitespace-nowrap"
              >
                <span>Explore Collection</span>
                <ArrowDownRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:translate-y-0.5" />
              </a>

              <a
                href="#testimonials"
                className="scb-btn scb-btn-navy rounded-full inline-flex items-center justify-center gap-2 px-6 py-3 font-mono-label text-[10.5px] font-semibold tracking-[0.16em] uppercase whitespace-nowrap"
              >
                <Users className="w-3.5 h-3.5" />
                <span>Happy Customers</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <a
                href={enquireWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="scb-btn scb-btn-emerald rounded-full inline-flex items-center justify-center gap-2 px-6 py-3 font-mono-label text-[10.5px] font-semibold tracking-[0.16em] uppercase whitespace-nowrap"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
              <a
                href={BUSINESS.phoneHref}
                className="scb-btn scb-btn-outline-light md:border-white/40 border-[#0B1F3A]/40 text-[#0B1F3A] md:text-white rounded-full inline-flex items-center justify-center gap-2 px-5 py-3 font-mono-label text-[10.5px] font-semibold tracking-[0.15em] uppercase whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5" />
                <span className="tabular-nums">{BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Royal Blue & Crimson Accented Marques Ticker */}
      <div className="relative z-30 border-t-2 border-[#C62935] bg-[#FFFFFF]">
        <div className="scb-container py-3 flex items-center gap-6 overflow-hidden">
          <span className="hidden md:inline-flex items-center gap-2 font-mono-label text-[10px] font-semibold tracking-[0.2em] uppercase text-[#0B1F3A] whitespace-nowrap shrink-0 pr-5 border-r border-[#0B1F3A]/20">
            <span className="w-2 h-2 rounded-full bg-[#C62935]" aria-hidden="true" />
            <span>Marques Dealt In</span>
          </span>
          <div className="scb-marquee-wrap overflow-hidden flex-1">
            <div className="scb-marquee-track items-center gap-10">
              {[...BRANDS_DEALT_IN, ...BRANDS_DEALT_IN].map((brand, idx) => (
                <span
                  key={`${brand}-${idx}`}
                  className="font-mono-label text-[11px] font-medium tracking-[0.16em] uppercase text-[#0B1F3A]/85 whitespace-nowrap shrink-0 flex items-center gap-10"
                >
                  <span>{brand}</span>
                  <span className="text-[#C62935]/75" aria-hidden="true">
                    /
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
