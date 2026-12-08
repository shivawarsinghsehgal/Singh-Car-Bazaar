import React, { useEffect, useRef, useState } from 'react';
import { SectionDivider } from './SectionDivider';
import { useReveal } from '../hooks/useReveal';

const MANIFESTO_TEXT =
  'Since 1993, Singh Car Bazar has grown from humble beginnings into an established 2nd hand car dealership. Built through experience, dedication and the support of family, our journey continues with a commitment to quality vehicles and lasting customer relationships.';

const MILESTONES = [
  {
    figure: '33+',
    label: 'Years of Experience',
    detail: 'Serving generations of drivers across Jalandhar and Punjab.',
  },
  {
    figure: '1993',
    label: 'Established',
    detail: 'Over three decades of continuity as a trusted 2nd hand car dealership.',
  },
  {
    figure: 'Jalandhar',
    label: 'Our Home',
    detail: 'Grand Trunk Road, Near Desh Bhagat Hall, BMC Chowk, Civil Line.',
  },
];

export const HeritageSection: React.FC = () => {
  const manifestoRef = useRef<HTMLParagraphElement | null>(null);
  const [litWordCount, setLitWordCount] = useState<number>(0);
  const { ref: statsRef, isVisible: statsVisible } = useReveal<HTMLDivElement>(0.2);

  const words = MANIFESTO_TEXT.split(' ');

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setLitWordCount(words.length);
      return;
    }

    let ticking = false;
    const handleScroll = () => {
      ticking = false;
      const node = manifestoRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const viewportH = window.innerHeight;
      const progress = Math.min(1, Math.max(0, (viewportH * 0.92 - rect.top) / (viewportH * 0.65)));
      setLitWordCount(Math.round(progress * words.length));
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(handleScroll);
      }
    };

    handleScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [words.length]);

  return (
    <section id="heritage" className="bg-[#F3F6FA] text-[#0C1829]">
      <SectionDivider index="01" label="Heritage & Experience" tone="surface" />

      <div className="scb-container pb-[var(--scb-sec-pad-l)] pt-6 md:pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_44px] gap-8 lg:gap-12 items-start">
          <div>
            <h2 className="font-display font-semibold text-[#0C1829] text-[clamp(2rem,3.6vw,3.35rem)] leading-[1.1] tracking-[-0.02em] text-balance max-w-4xl mb-8 md:mb-10">
              Three Decades of Trust.{' '}
              <span className="font-serif-editorial italic font-semibold text-[#173F6B]">
                A Legacy Built on Relationships.
              </span>
            </h2>

            <p
              ref={manifestoRef}
              className="font-normal text-[clamp(1.15rem,1.95vw,1.65rem)] leading-[1.6] tracking-[-0.01em] max-w-4xl"
            >
              {words.map((word, idx) => {
                const isLit = idx < litWordCount;
                return (
                  <span
                    key={`${word}-${idx}`}
                    className={`inline-block mr-[0.28em] transition-colors duration-300 ${
                      isLit ? 'text-[#0C1829]' : 'text-[#173F6B]/25'
                    }`}
                  >
                    {word}
                  </span>
                );
              })}
            </p>
          </div>

          <div className="flex lg:flex-col items-center lg:items-end gap-3 lg:pt-2 font-mono-label text-[10px] font-semibold tracking-[0.22em] uppercase text-[#C62935]">
            <span className="hidden lg:block w-px h-9 bg-[#173F6B]/30" aria-hidden="true" />
            <span className="lg:[writing-mode:vertical-rl] whitespace-nowrap">
              Singh Car Bazar · 1993
            </span>
            <span className="hidden lg:block w-px h-5 bg-[#C62935]" aria-hidden="true" />
          </div>
        </div>

        <div
          ref={statsRef}
          className="mt-14 md:mt-20 pt-10 md:pt-12 border-t border-[#173F6B]/15 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
        >
          {MILESTONES.map((item, idx) => (
            <div
              key={item.label}
              style={{ transitionDelay: `${idx * 110}ms` }}
              className={`scb-reveal ${statsVisible ? 'is-visible' : ''} group bg-[#FFFFFF] border border-[#173F6B]/14 border-t-[3px] border-t-[#173F6B] hover:border-t-[#C62935] p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_16px_34px_rgba(11,31,58,0.1)]`}
            >
              <div className="font-serif-editorial italic font-semibold text-[clamp(2.5rem,3.6vw,3.5rem)] leading-none tracking-[-0.02em] text-[#173F6B] group-hover:text-[#C62935] transition-colors duration-300 tabular-nums mb-3">
                {item.figure}
              </div>
              <div className="font-mono-label text-[10.5px] font-semibold tracking-[0.18em] uppercase text-[#C62935] group-hover:text-[#173F6B] transition-colors duration-300 mb-2.5">
                {item.label}
              </div>
              <p className="text-[14.5px] leading-[1.65] text-[#435266] max-w-xs">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-3.5">
          <a
            href="#featured"
            className="scb-btn scb-btn-royal inline-flex items-center justify-center px-6 py-3 font-mono-label text-[10.5px] font-semibold tracking-[0.16em] uppercase"
          >
            Explore Featured Cars
          </a>
          <a
            href="#testimonials"
            className="scb-btn scb-btn-crimson inline-flex items-center justify-center px-6 py-3 font-mono-label text-[10.5px] font-semibold tracking-[0.16em] uppercase"
          >
            See Happy Customers
          </a>
          <a
            href="#sell-your-car"
            className="scb-btn scb-btn-amber inline-flex items-center justify-center px-6 py-3 font-mono-label text-[10.5px] font-semibold tracking-[0.16em] uppercase"
          >
            Sell or Exchange Your Car
          </a>
        </div>
      </div>
    </section>
  );
};
