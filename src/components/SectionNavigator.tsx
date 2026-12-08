import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'motion/react';

export interface SectionChapter {
  id: string;
  index: string;
  label: string;
}

export const SECTION_CHAPTERS: SectionChapter[] = [
  { id: 'home', index: '00', label: 'Home' },
  { id: 'showroom', index: '01', label: 'Showroom' },
  { id: 'heritage', index: '02', label: 'Heritage' },
  { id: 'featured', index: '03', label: 'Collection' },
  { id: 'inventory', index: '04', label: 'Inventory' },
  { id: 'why-choose', index: '05', label: 'Experience' },
  { id: 'services', index: '06', label: 'Services' },
  { id: 'sell-your-car', index: '07', label: 'Sell Your Car' },
  { id: 'testimonials', index: '08', label: 'Happy Customers' },
  { id: 'about', index: '09', label: 'About Us' },
  { id: 'gallery', index: '10', label: 'Gallery' },
  { id: 'contact', index: '11', label: 'Contact' },
];

const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const SectionNavigator: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [activeId, setActiveId] = useState<string>('home');
  const [transitionChapter, setTransitionChapter] = useState<SectionChapter | null>(null);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const elements = SECTION_CHAPTERS.map((ch) => document.getElementById(ch.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-32% 0px -48% 0px',
        threshold: [0.05, 0.2, 0.45],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (prefersReduced) return;

    let timerA: number | undefined;
    let timerB: number | undefined;

    const onAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;
      const destId = hash.slice(1);
      const destEl = document.getElementById(destId);
      if (!destEl) return;

      const chapter = SECTION_CHAPTERS.find((c) => c.id === destId);
      if (!chapter) return;

      e.preventDefault();
      window.clearTimeout(timerA);
      window.clearTimeout(timerB);

      setTransitionChapter(chapter);

      timerA = window.setTimeout(() => {
        const navOffset = window.innerWidth <= 900 ? 70 : 84;
        const top =
          destId === 'home'
            ? 0
            : Math.max(0, destEl.getBoundingClientRect().top + window.scrollY - navOffset + 4);
        window.scrollTo({ top, behavior: 'auto' });
        if (window.history.replaceState) {
          window.history.replaceState(null, '', hash);
        }
      }, 240);

      timerB = window.setTimeout(() => {
        setTransitionChapter(null);
      }, 540);
    };

    document.addEventListener('click', onAnchorClick);
    return () => {
      document.removeEventListener('click', onAnchorClick);
      window.clearTimeout(timerA);
      window.clearTimeout(timerB);
    };
  }, [prefersReduced]);

  return (
    <>
      {/* Top 3px royal-blue to crimson scroll-progress bar */}
      <div
        className="fixed top-0 left-0 right-0 z-[60] h-[3px] pointer-events-none"
        aria-hidden="true"
      >
        <motion.div
          style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
          className="h-full w-full bg-gradient-to-r from-[#173F6B] via-[#173F6B] to-[#C62935]"
        />
      </div>

      {/* Minimalist right-edge chapter rail on wide screens */}
      <aside
        aria-label="Section navigation progress"
        className="hidden 2xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-2.5 pointer-events-auto"
      >
        {SECTION_CHAPTERS.map((chapter) => {
          const isActive = chapter.id === activeId;
          return (
            <a
              key={chapter.id}
              href={`#${chapter.id}`}
              aria-label={`Jump to ${chapter.label}`}
              className="group flex items-center gap-2.5 py-0.5 focus-visible:outline-2 focus-visible:outline-[#173F6B]"
            >
              <span
                className={`font-mono-label text-[9.5px] font-semibold tracking-[0.18em] uppercase transition-all duration-200 whitespace-nowrap ${
                  isActive
                    ? 'opacity-100 text-[#173F6B] translate-x-0'
                    : 'opacity-0 group-hover:opacity-80 text-[#435266] translate-x-1 group-hover:translate-x-0'
                }`}
              >
                {chapter.label}
              </span>
              <span
                className={`block h-[2px] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isActive
                    ? 'w-7 bg-[#C62935]'
                    : 'w-3 bg-[#173F6B]/25 group-hover:w-5 group-hover:bg-[#173F6B]'
                }`}
              />
            </a>
          );
        })}
      </aside>

      {/* Architectural Light Curtain Veil on Section Change */}
      <AnimatePresence>
        {transitionChapter && (
          <motion.div
            key="scb-section-curtain"
            aria-hidden="true"
            initial={{ y: '100%' }}
            animate={{ y: '0%' }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.34, ease: LUXURY_EASE }}
            className="fixed inset-0 z-[70] bg-[#FFFFFF] pointer-events-none flex flex-col items-center justify-center px-6 border-t border-[#173F6B]/15"
          >
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#173F6B] to-[#C62935]" />

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.24, ease: LUXURY_EASE }}
              className="text-center"
            >
              <span className="block font-mono-label text-[10.5px] font-semibold tracking-[0.26em] uppercase text-[#C62935] tabular-nums mb-2">
                {transitionChapter.index} · Singh Car Bazar
              </span>
              <span className="block font-serif-editorial italic text-4xl sm:text-6xl font-semibold tracking-[-0.01em] text-[#173F6B]">
                {transitionChapter.label}
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
