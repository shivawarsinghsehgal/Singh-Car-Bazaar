import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl } from '../data/business';
import {
  HAPPY_CUSTOMER_DELIVERIES,
  HappyCustomerDelivery,
  VERIFIED_GOOGLE_REVIEWS,
} from '../data/testimonials';
import { SectionDivider } from './SectionDivider';

const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const TestimonialsSection: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const hasVerifiedReviews = VERIFIED_GOOGLE_REVIEWS.length > 0;

  const activeDelivery: HappyCustomerDelivery | null =
    activeIndex !== null ? HAPPY_CUSTOMER_DELIVERIES[activeIndex] ?? null : null;

  const bookDeliveryWhatsAppUrl = buildWhatsAppUrl(
    'Hello Singh Car Bazar, I saw your Happy Customers deliveries on your website and would like to enquire about buying a car.'
  );

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % HAPPY_CUSTOMER_DELIVERIES.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + HAPPY_CUSTOMER_DELIVERIES.length) %
              HAPPY_CUSTOMER_DELIVERIES.length
        );
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex]);

  return (
    <section id="testimonials" className="bg-[#F3F6FA] text-[#0C1829]">
      <SectionDivider index="07" label="Happy Customers & Reviews" tone="surface" />

      <div className="scb-container pb-[var(--scb-sec-pad-l)] pt-6 md:pt-10">
        {/* Header Row: Happy Customers */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 md:mb-14">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: LUXURY_EASE }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-2.5 mb-3">
              <HeartHandshake className="w-4 h-4 text-[#C62935]" />
              <span className="font-mono-label text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#C62935]">
                Real Handovers · Jalandhar Showroom
              </span>
            </div>
            <h2 className="font-display font-semibold text-[#0C1829] text-[clamp(2.1rem,3.8vw,3.4rem)] leading-[1.06] tracking-[-0.02em] text-balance mb-4">
              Happy{' '}
              <span className="font-serif-editorial italic font-semibold text-[#173F6B]">
                Customers
              </span>
            </h2>
            <p className="text-[15.5px] leading-[1.7] text-[#435266]">
              Every key handover at Singh Car Bazar represents a relationship built on honesty and care. Celebrate real delivery moments with families and drivers across Punjab.
            </p>
          </motion.div>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.1, ease: LUXURY_EASE }}
            className="flex flex-wrap items-center gap-3 shrink-0"
          >
            <a
              href={BUSINESS.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="scb-btn scb-btn-royal group/btn inline-flex items-center gap-2.5 px-6 py-3.5 font-mono-label text-[10.5px] font-semibold tracking-[0.16em] uppercase whitespace-nowrap"
            >
              <span>Read Google Reviews</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
            </a>
            <a
              href={bookDeliveryWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="scb-btn scb-btn-emerald group/btn inline-flex items-center gap-2 px-5 py-3.5 font-mono-label text-[10.5px] font-semibold tracking-[0.16em] uppercase whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Book Your Car</span>
            </a>
          </motion.div>
        </div>

        {/* 6 Real Happy Customer Delivery Photos Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 mb-14 md:mb-16">
          {HAPPY_CUSTOMER_DELIVERIES.map((delivery, idx) => (
            <motion.button
              key={delivery.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              initial={prefersReduced ? false : { opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.72,
                delay: (idx % 3) * 0.08,
                ease: LUXURY_EASE,
              }}
              whileHover={prefersReduced ? undefined : { y: -6 }}
              className="group relative text-left bg-[#FFFFFF] border border-[#173F6B]/14 overflow-hidden shadow-[0_6px_22px_rgba(11,31,58,0.05)] hover:shadow-[0_20px_42px_rgba(11,31,58,0.14)] hover:border-[#173F6B]/45 transition-shadow duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173F6B] flex flex-col"
              aria-label={`View full photo: ${delivery.vehicleLabel}`}
            >
              {/* Animated top color accent stripe */}
              <span
                aria-hidden="true"
                className="block h-[3px] w-full bg-gradient-to-r from-[#0B1F3A] via-[#173F6B] to-[#C62935] origin-left scale-x-100 group-hover:from-[#C62935] group-hover:to-[#173F6B] transition-all duration-500"
              />

              {/* Photo Container */}
              <div className="relative aspect-[4/3] w-full bg-[#E8EEF5] overflow-hidden">
                <img
                  src={delivery.image}
                  alt={delivery.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="scb-img-zoom w-full h-full object-cover object-top"
                />

                {/* Soft bottom vignette on hover */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/65 via-transparent to-transparent opacity-40 group-hover:opacity-75 transition-opacity duration-300"
                />

                {/* Corner Tag */}
                <span className="absolute left-3.5 top-3.5 px-3 py-1 bg-[#0B1F3A]/85 backdrop-blur-xs text-white font-mono-label text-[9.5px] font-semibold tracking-[0.16em] uppercase border border-white/15 group-hover:bg-[#C62935] transition-colors duration-300">
                  Happy Customers
                </span>

                {/* Expand Trigger */}
                <span className="absolute right-3.5 bottom-3.5 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FFFFFF]/95 text-[#0B1F3A] font-mono-label text-[9.5px] font-semibold tracking-[0.14em] uppercase opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-sm">
                  <Expand className="w-3.5 h-3.5 text-[#C62935]" />
                  <span>Inspect</span>
                </span>
              </div>

              {/* Honest Delivery Caption */}
              <div className="p-5 flex-1 flex flex-col justify-between gap-2">
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono-label text-[9.5px] font-semibold tracking-[0.16em] uppercase mb-1.5">
                    <span className="text-[#C62935]">{delivery.tag}</span>
                    <span className="text-[#173F6B] tabular-nums">
                      {String(idx + 1).padStart(2, '0')} /{' '}
                      {String(HAPPY_CUSTOMER_DELIVERIES.length).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="font-serif-editorial font-semibold text-[20px] leading-snug text-[#0C1829] group-hover:text-[#173F6B] transition-colors">
                    {delivery.vehicleLabel}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#435266]">
                    {delivery.caption}
                  </p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Customer Reviews & Verified Google Listing Band */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.78, ease: LUXURY_EASE }}
            className="lg:col-span-5 bg-[#0B1F3A] text-white p-8 sm:p-10 flex flex-col justify-between gap-8 relative overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -right-20 w-64 h-64 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(198, 41, 53, 0.28) 0%, transparent 70%)',
                filter: 'blur(36px)',
              }}
            />
            <div className="relative z-10">
              <span className="inline-block w-10 h-[2px] bg-[#C62935] mb-5" aria-hidden="true" />
              <p className="font-mono-label text-[10px] font-semibold tracking-[0.22em] uppercase text-[#93B4DC] mb-3">
                Customer Reviews
              </p>
              <h3 className="font-display font-semibold text-[clamp(1.65rem,2.6vw,2.35rem)] leading-[1.15] text-white mb-4">
                Trusted by Families.{' '}
                <span className="font-serif-editorial italic text-[#93B4DC]">
                  Remembered for the Experience.
                </span>
              </h3>
              <p className="text-[14.5px] leading-[1.72] text-white/75">
                Authentic client feedback is the strongest endorsement of our 33+ year heritage. Read firsthand public reviews posted directly by buyers and sellers on Google Maps.
              </p>
            </div>

            <div className="relative z-10 flex flex-wrap items-center gap-3 pt-4 border-t border-white/15">
              <a
                href={BUSINESS.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="scb-btn scb-btn-crimson group/btn inline-flex items-center gap-2 px-5 py-3 font-mono-label text-[10.5px] font-semibold tracking-[0.16em] uppercase whitespace-nowrap"
              >
                <span>View Google Reviews</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </a>
              <a
                href={BUSINESS.phoneHref}
                className="scb-btn scb-btn-outline-light inline-flex items-center gap-2 px-5 py-3 font-mono-label text-[10.5px] font-semibold tracking-[0.16em] uppercase whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Showroom</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.78, delay: 0.08, ease: LUXURY_EASE }}
            className="lg:col-span-7"
          >
            {hasVerifiedReviews ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full">
                {VERIFIED_GOOGLE_REVIEWS.map((review) => (
                  <blockquote
                    key={review.id}
                    className="p-7 bg-[#FFFFFF] border border-[#173F6B]/14 flex flex-col justify-between gap-6"
                  >
                    <p className="text-[15px] leading-[1.7] text-[#0C1829]">
                      “{review.quote}”
                    </p>
                    <footer className="pt-4 border-t border-[#173F6B]/12 flex items-center justify-between gap-3 text-[13px]">
                      <span className="font-semibold text-[#0C1829]">
                        {review.authorName}
                      </span>
                      <a
                        href={review.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono-label text-[10.5px] text-[#66758A] hover:text-[#C62935] transition-colors"
                      >
                        Google Review · {review.dateLabel}
                      </a>
                    </footer>
                  </blockquote>
                ))}
              </div>
            ) : (
              <div className="h-full bg-[#FFFFFF] border border-[#173F6B]/16 border-t-[3px] border-t-[#C62935] p-8 sm:p-10 shadow-[0_10px_28px_rgba(23,63,107,0.06)] flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-4 pb-6 mb-6 border-b border-[#173F6B]/12">
                    <div>
                      <p className="font-mono-label text-[10px] font-semibold tracking-[0.2em] uppercase text-[#C62935] mb-2">
                        Verified Public Listing
                      </p>
                      <h3 className="font-serif-editorial font-semibold text-[23px] tracking-[-0.01em] text-[#0C1829]">
                        Singh Car Bazar on Google Maps
                      </h3>
                    </div>
                    <div className="w-11 h-11 bg-[#173F6B] text-white flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" strokeWidth={1.5} />
                    </div>
                  </div>

                  <p className="text-[15px] leading-[1.72] text-[#435266] mb-6">
                    Alongside our real showroom delivery moments above, we link visitors directly to our public Google Business profile rather than displaying synthetic quotes or unverified claims. Explore genuine buyer reviews and directions on Google Maps.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div className="p-4 bg-[#F3F6FA] border border-[#173F6B]/14">
                      <span className="block font-mono-label text-[9.5px] font-semibold tracking-[0.16em] uppercase text-[#173F6B] mb-1.5">
                        Showroom Address
                      </span>
                      <p className="text-[13.5px] leading-[1.58] text-[#0C1829]">
                        10, Grand Trunk Road, Near Desh Bhagat Hall, BMC Chowk, Civil Line, Jalandhar
                      </p>
                    </div>
                    <div className="p-4 bg-[#F3F6FA] border border-[#173F6B]/14">
                      <span className="block font-mono-label text-[9.5px] font-semibold tracking-[0.16em] uppercase text-[#C62935] mb-1.5">
                        Showroom Hours
                      </span>
                      <p className="text-[13.5px] leading-[1.58] text-[#0C1829]">
                        {BUSINESS.openingHoursDays}
                        <br />
                        {BUSINESS.openingHoursTime}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-7 pt-5 border-t border-[#173F6B]/12 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={BUSINESS.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="scb-btn scb-btn-outline group/btn inline-flex items-center gap-2 px-5 py-2.5 font-mono-label text-[10.5px] font-semibold tracking-[0.15em] uppercase whitespace-nowrap"
                    >
                      <span>Open Google Profile</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </a>
                    <a
                      href={BUSINESS.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="scb-btn scb-btn-outline-crimson group/btn inline-flex items-center gap-2 px-5 py-2.5 font-mono-label text-[10.5px] font-semibold tracking-[0.15em] uppercase whitespace-nowrap"
                    >
                      <span>More Deliveries on Instagram</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Animated Lightbox for Happy Customer Delivery Photos */}
      <AnimatePresence>
        {activeDelivery && activeIndex !== null && (
          <motion.div
            key="happy-customer-lightbox"
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-[#071426]/94 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activeDelivery.vehicleLabel}
            onClick={() => setActiveIndex(null)}
          >
            <div className="flex items-center justify-between gap-4 text-white max-w-6xl w-full mx-auto">
              <span className="font-mono-label text-[11px] tracking-[0.2em] uppercase text-[#93B4DC] tabular-nums">
                Happy Customers · {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(HAPPY_CUSTOMER_DELIVERIES.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close customer photo viewer"
                className="scb-btn scb-btn-outline-light w-11 h-11 flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div
              className="relative flex-1 flex items-center justify-center max-w-5xl w-full mx-auto my-4"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (activeIndex - 1 + HAPPY_CUSTOMER_DELIVERIES.length) %
                      HAPPY_CUSTOMER_DELIVERIES.length
                  )
                }
                aria-label="Previous customer delivery"
                className="scb-btn scb-btn-royal absolute left-0 sm:-left-14 z-10 w-11 h-11 flex items-center justify-center"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <motion.img
                key={activeDelivery.id}
                initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: LUXURY_EASE }}
                src={activeDelivery.image}
                alt={activeDelivery.alt}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] max-w-full border border-white/20 object-contain shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
              />

              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex + 1) % HAPPY_CUSTOMER_DELIVERIES.length)
                }
                aria-label="Next customer delivery"
                className="scb-btn scb-btn-royal absolute right-0 sm:-right-14 z-10 w-11 h-11 flex items-center justify-center"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div
              className="max-w-3xl w-full mx-auto text-center text-white"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="font-serif-editorial italic font-semibold text-2xl mb-1 text-white">
                {activeDelivery.vehicleLabel}
              </h3>
              <p className="text-sm text-white/75">{activeDelivery.caption}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
