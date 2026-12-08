import React, { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, Instagram, X } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem } from '../data/gallery';
import { BUSINESS } from '../data/business';
import { SectionDivider } from './SectionDivider';
import { useReveal } from '../hooks/useReveal';

export const GallerySection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const { ref, isVisible } = useReveal<HTMLDivElement>(0.1);

  const activeItem: GalleryItem | null =
    activeIndex !== null ? GALLERY_ITEMS[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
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
    <section id="gallery" className="bg-[#F3F6FA] text-[#0C1829]">
      <SectionDivider index="09" label="Visual Showcase" tone="surface" />

      <div className="scb-container pb-[var(--scb-sec-pad-l)] pt-6 md:pt-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <h2 className="font-display font-semibold text-[#0C1829] text-[clamp(2rem,3.5vw,3.2rem)] leading-[1.08] tracking-[-0.02em] text-balance mb-4">
              Automotive Showcase{' '}
              <span className="font-serif-editorial italic font-semibold text-[#173F6B]">
                Gallery
              </span>
            </h2>
            <p className="text-[15.5px] leading-[1.68] text-[#435266]">
              Explore flagship SUVs, luxury marques, and our official dealership emblem. Follow our Instagram for real-time showroom arrivals and customer handovers.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0 self-start lg:self-end">
            <a
              href={BUSINESS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="scb-btn scb-btn-crimson group/btn inline-flex items-center gap-2.5 px-5 py-3 font-mono-label text-[10.5px] font-semibold tracking-[0.16em] uppercase whitespace-nowrap shrink-0"
            >
              <Instagram className="w-4 h-4" />
              <span>{BUSINESS.instagramHandle}</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
            </a>
            <a
              href="#testimonials"
              className="scb-btn scb-btn-outline inline-flex items-center gap-2 px-5 py-3 font-mono-label text-[10.5px] font-semibold tracking-[0.16em] uppercase whitespace-nowrap shrink-0"
            >
              <span>Customer Handovers</span>
            </a>
          </div>
        </div>

        <div
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7"
        >
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              style={{ transitionDelay: `${idx * 60}ms` }}
              className={`scb-reveal ${isVisible ? 'is-visible' : ''} group text-left bg-[#FFFFFF] border border-[#173F6B]/14 border-t-2 border-t-[#173F6B] overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173F6B] transition-all duration-300 hover:-translate-y-1.5 hover:border-t-[#C62935] hover:shadow-[0_18px_38px_rgba(11,31,58,0.12)]`}
              aria-label={`Enlarge ${item.title}`}
            >
              <div
                className={`relative aspect-[4/3] overflow-hidden ${
                  item.category === 'Brand Identity' ? 'bg-[#0B0C0F]' : 'bg-[#E8EEF5]'
                }`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className={`scb-img-zoom w-full h-full ${
                    item.category === 'Brand Identity'
                      ? 'object-contain p-8'
                      : 'object-cover'
                  }`}
                />
                <div className="absolute right-3.5 bottom-3.5 w-9 h-9 bg-[#C62935] text-white flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <Expand className="w-4 h-4" />
                </div>
              </div>

              <div className="p-5">
                <div className="flex items-center justify-between gap-2 font-mono-label text-[9.5px] font-semibold tracking-[0.16em] uppercase text-[#66758A] mb-2">
                  <span className="text-[#C62935]">{item.category}</span>
                  <span className="text-[#173F6B]">
                    {item.isOfficialAsset ? 'Official' : 'Showcase'}
                  </span>
                </div>
                <h3 className="font-serif-editorial font-semibold text-[19px] text-[#0C1829] mb-1">
                  {item.title}
                </h3>
                <p className="text-[13.5px] leading-[1.6] text-[#435266]">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Keyboard-accessible Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#0C1829]/92 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setActiveIndex(null)}
        >
          <div className="flex items-center justify-between gap-4 text-white max-w-6xl w-full mx-auto">
            <span className="font-mono-label text-[11px] tracking-[0.2em] uppercase text-[#86A0C6] tabular-nums">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(GALLERY_ITEMS.length).padStart(2, '0')} · {activeItem.category}
            </span>
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close gallery viewer"
              className="w-11 h-11 border border-white/25 text-white hover:border-[#C62935] hover:bg-[#C62935] flex items-center justify-center transition-colors"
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
                  (activeIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                )
              }
              aria-label="Previous image"
              className="absolute left-0 sm:-left-14 z-10 w-11 h-11 bg-[#173F6B]/85 border border-white/20 text-white hover:bg-[#C62935] flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <img
              src={activeItem.src}
              alt={activeItem.alt}
              referrerPolicy="no-referrer"
              className="max-h-[70vh] max-w-full border border-white/15 object-contain"
            />

            <button
              type="button"
              onClick={() =>
                setActiveIndex((activeIndex + 1) % GALLERY_ITEMS.length)
              }
              aria-label="Next image"
              className="absolute right-0 sm:-right-14 z-10 w-11 h-11 bg-[#173F6B]/85 border border-white/20 text-white hover:bg-[#C62935] flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div
            className="max-w-3xl w-full mx-auto text-center text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-serif-editorial italic font-semibold text-2xl mb-1 text-white">
              {activeItem.title}
            </h3>
            <p className="text-sm text-white/70">{activeItem.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
};
