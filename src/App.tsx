import { MessageCircle, Phone } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ShowroomStatementSection } from './components/ShowroomStatementSection';
import { HeritageSection } from './components/HeritageSection';
import { FeaturedSection } from './components/FeaturedSection';
import { InventorySection } from './components/InventorySection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { ServicesSection } from './components/ServicesSection';
import { SellCarSection } from './components/SellCarSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { AboutSection } from './components/AboutSection';
import { GallerySection } from './components/GallerySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { SectionNavigator } from './components/SectionNavigator';
import { SectionTransition } from './components/SectionTransition';
import { BUSINESS, buildWhatsAppUrl } from './data/business';

export default function App() {
  const quickWhatsAppHref = buildWhatsAppUrl(
    'Hello Singh Car Bazar, I would like to enquire about your pre-owned automobiles.'
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#0C1829]">
      <SectionNavigator />
      <Navbar />

      <main className="flex-1">
        <HeroSection />

        <div className="bg-[#0B1F3A]">
          <SectionTransition>
            <ShowroomStatementSection />
          </SectionTransition>
        </div>

        <div className="bg-[#F3F6FA]">
          <SectionTransition>
            <HeritageSection />
          </SectionTransition>
        </div>

        <div className="bg-[#FFFFFF]">
          <SectionTransition>
            <FeaturedSection />
          </SectionTransition>
        </div>

        <div className="bg-[#F3F6FA]">
          <SectionTransition>
            <InventorySection />
          </SectionTransition>
        </div>

        <div className="bg-[#FFFFFF]">
          <SectionTransition>
            <WhyChooseSection />
          </SectionTransition>
        </div>

        <div className="bg-[#F3F6FA]">
          <SectionTransition>
            <ServicesSection />
          </SectionTransition>
        </div>

        <div className="bg-[#FFFFFF]">
          <SectionTransition>
            <SellCarSection />
          </SectionTransition>
        </div>

        <div className="bg-[#F3F6FA]">
          <SectionTransition>
            <TestimonialsSection />
          </SectionTransition>
        </div>

        <div className="bg-[#FFFFFF]">
          <SectionTransition>
            <AboutSection />
          </SectionTransition>
        </div>

        <div className="bg-[#F3F6FA]">
          <SectionTransition>
            <GallerySection />
          </SectionTransition>
        </div>

        <div className="bg-[#FFFFFF]">
          <SectionTransition>
            <ContactSection />
          </SectionTransition>
        </div>
      </main>

      <Footer />

      {/* Floating Interactive Quick-Contact Dock */}
      <div className="fixed right-5 bottom-5 z-40 flex flex-col items-end gap-2.5">
        <a
          href={BUSINESS.phoneHref}
          aria-label="Call Singh Car Bazar"
          className="scb-btn scb-btn-royal inline-flex items-center justify-center w-12 h-12 rounded-full shadow-[0_10px_28px_rgba(11,31,58,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173F6B]"
        >
          <Phone className="w-5 h-5" strokeWidth={1.7} />
        </a>
        <div className="relative">
          <span
            aria-hidden="true"
            className="scb-pulse-ring pointer-events-none absolute inset-0 rounded-full bg-[#15803D]"
          />
          <a
            href={quickWhatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Message Singh Car Bazar on WhatsApp"
            className="scb-btn scb-btn-emerald relative inline-flex items-center justify-center w-12 h-12 rounded-full shadow-[0_10px_28px_rgba(21,128,61,0.34)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
          >
            <MessageCircle className="w-5 h-5" strokeWidth={1.7} />
          </a>
        </div>
      </div>
    </div>
  );
}
