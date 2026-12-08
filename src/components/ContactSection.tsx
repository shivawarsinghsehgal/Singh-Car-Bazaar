import React, { useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Instagram,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl } from '../data/business';
import { SectionDivider } from './SectionDivider';

interface ContactFormState {
  name: string;
  phone: string;
  interest: string;
  message: string;
}

const INITIAL_CONTACT: ContactFormState = {
  name: '',
  phone: '',
  interest: 'Buying a Pre-Owned Car',
  message: '',
};

export const ContactSection: React.FC = () => {
  const [form, setForm] = useState<ContactFormState>(INITIAL_CONTACT);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormState, string>>>({});
  const [preparedWhatsAppUrl, setPreparedWhatsAppUrl] = useState<string | null>(null);

  const generalWhatsAppUrl = buildWhatsAppUrl(
    'Hello Singh Car Bazar, I would like to connect with your team regarding pre-owned cars.'
  );

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactFormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (preparedWhatsAppUrl) {
      setPreparedWhatsAppUrl(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<Record<keyof ContactFormState, string>> = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (form.phone.replace(/\D/g, '').length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!form.message.trim()) {
      nextErrors.message = 'Please share a brief message so we can assist you.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const text = [
      'Hello Singh Car Bazar, I have an enquiry from your website:',
      `• Name: ${form.name.trim()}`,
      `• Phone: ${form.phone.trim()}`,
      `• Topic: ${form.interest}`,
      `• Message: ${form.message.trim()}`,
    ].join('\n');

    setPreparedWhatsAppUrl(buildWhatsAppUrl(text));
  };

  return (
    <section id="contact" className="bg-[#FFFFFF] text-[#0C1829]">
      <SectionDivider index="10" label="Contact & Location" tone="white" />

      <div className="scb-container pb-[var(--scb-sec-pad-l)] pt-6 md:pt-10">
        <div className="max-w-2xl mb-12 md:mb-14">
          <h2 className="font-display font-semibold text-[#0C1829] text-[clamp(2rem,3.6vw,3.3rem)] leading-[1.08] tracking-[-0.02em] text-balance mb-4">
            Let’s Find{' '}
            <span className="font-serif-editorial italic font-semibold text-[#173F6B]">
              Your Next Car.
            </span>
          </h2>
          <p className="text-[15.5px] leading-[1.68] text-[#435266]">
            Visit our showroom on Grand Trunk Road in Jalandhar or reach our team directly by phone or WhatsApp seven days a week.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="p-7 sm:p-8 bg-[#F3F6FA] border border-[#173F6B]/16 border-t-2 border-t-[#173F6B] space-y-6">
              <div>
                <h3 className="font-marque font-bold text-[20px] tracking-[0.08em] uppercase text-[#173F6B] mb-1">
                  {BUSINESS.name}
                </h3>
                <p className="font-mono-label text-[10px] font-semibold tracking-[0.18em] uppercase text-[#C62935]">
                  Established {BUSINESS.establishedYear} · Jalandhar
                </p>
              </div>

              <div className="space-y-5 pt-4 border-t border-[#173F6B]/12">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#C62935] shrink-0 mt-0.5" strokeWidth={1.5} />
                  <div className="text-[14px] leading-[1.65] text-[#0C1829]">
                    {BUSINESS.addressLines.map((line) => (
                      <div key={line}>{line}</div>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#173F6B] shrink-0 mt-0.5" strokeWidth={1.5} />
                  <div>
                    <span className="block font-mono-label text-[9.5px] font-semibold tracking-[0.16em] uppercase text-[#66758A] mb-0.5">
                      Phone & WhatsApp
                    </span>
                    <a
                      href={BUSINESS.phoneHref}
                      className="font-mono-label text-[15px] font-semibold text-[#173F6B] hover:text-[#C62935] transition-colors tabular-nums"
                    >
                      {BUSINESS.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-[#C62935] shrink-0 mt-0.5" strokeWidth={1.5} />
                  <div>
                    <span className="block font-mono-label text-[9.5px] font-semibold tracking-[0.16em] uppercase text-[#66758A] mb-0.5">
                      Opening Hours
                    </span>
                    <p className="text-[14px] text-[#0C1829]">
                      {BUSINESS.openingHoursDays} · {BUSINESS.openingHoursTime}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Instagram className="w-5 h-5 text-[#173F6B] shrink-0 mt-0.5" strokeWidth={1.5} />
                  <div>
                    <span className="block font-mono-label text-[9.5px] font-semibold tracking-[0.16em] uppercase text-[#66758A] mb-0.5">
                      Instagram
                    </span>
                    <a
                      href={BUSINESS.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[14px] font-medium text-[#0C1829] hover:text-[#C62935] transition-colors"
                    >
                      {BUSINESS.instagramHandle}
                    </a>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-[#173F6B]/12">
                <a
                  href={BUSINESS.phoneHref}
                  className="scb-btn scb-btn-royal inline-flex items-center justify-center gap-2 px-4 py-3 font-mono-label text-[10.5px] font-semibold tracking-[0.16em] uppercase"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Now</span>
                </a>
                <a
                  href={generalWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="scb-btn scb-btn-emerald inline-flex items-center justify-center gap-2 px-4 py-3 font-mono-label text-[10.5px] font-semibold tracking-[0.16em] uppercase"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={BUSINESS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sm:col-span-2 scb-btn scb-btn-amber inline-flex items-center justify-center gap-2 px-4 py-3 font-mono-label text-[10.5px] font-semibold tracking-[0.16em] uppercase"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Get Directions on Google Maps</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <div className="p-6 sm:p-8 bg-[#F3F6FA] border border-[#173F6B]/16 border-t-2 border-t-[#C62935]">
              <h3 className="font-serif-editorial font-semibold text-[23px] text-[#0C1829] mb-1.5">
                Send an Enquiry
              </h3>
              <p className="text-[14px] text-[#435266] mb-6">
                Fill in your details to prepare a direct WhatsApp conversation with our showroom team.
              </p>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono-label text-[10px] font-semibold tracking-[0.16em] uppercase text-[#173F6B] mb-1.5"
                    >
                      Your Name <span className="text-[#C62935]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Full name"
                      className={`w-full h-11 px-3.5 text-[14.5px] bg-[#FFFFFF] border text-[#0C1829] placeholder:text-[#66758A]/70 focus:outline-none focus:border-[#173F6B] transition-colors ${
                        errors.name ? 'border-[#C62935]' : 'border-[#173F6B]/18'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-[12px] text-[#C62935]">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block font-mono-label text-[10px] font-semibold tracking-[0.16em] uppercase text-[#173F6B] mb-1.5"
                    >
                      Phone Number <span className="text-[#C62935]">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 98XXXXXXXX"
                      className={`w-full h-11 px-3.5 text-[14.5px] bg-[#FFFFFF] border text-[#0C1829] placeholder:text-[#66758A]/70 focus:outline-none focus:border-[#173F6B] transition-colors tabular-nums ${
                        errors.phone ? 'border-[#C62935]' : 'border-[#173F6B]/18'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-[12px] text-[#C62935]">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-interest"
                    className="block font-mono-label text-[10px] font-semibold tracking-[0.16em] uppercase text-[#173F6B] mb-1.5"
                  >
                    How Can We Assist?
                  </label>
                  <select
                    id="contact-interest"
                    name="interest"
                    value={form.interest}
                    onChange={handleChange}
                    className="w-full h-11 px-3.5 text-[14.5px] bg-[#FFFFFF] border border-[#173F6B]/18 text-[#0C1829] focus:outline-none focus:border-[#173F6B] transition-colors"
                  >
                    <option>Buying a Pre-Owned Car</option>
                    <option>Scheduling a Test Drive / Showroom Visit</option>
                    <option>Car Exchange Assistance</option>
                    <option>Financing or Warranty Enquiry</option>
                    <option>Selling My Car</option>
                    <option>General Showroom Enquiry</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono-label text-[10px] font-semibold tracking-[0.16em] uppercase text-[#173F6B] mb-1.5"
                  >
                    Message <span className="text-[#C62935]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={3}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Share the vehicle you are looking for or your preferred visiting time..."
                    className={`w-full px-3.5 py-3 text-[14.5px] bg-[#FFFFFF] border text-[#0C1829] placeholder:text-[#66758A]/70 focus:outline-none focus:border-[#173F6B] transition-colors resize-y ${
                      errors.message ? 'border-[#C62935]' : 'border-[#173F6B]/18'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-[12px] text-[#C62935]">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="scb-btn scb-btn-crimson group/btn inline-flex items-center justify-center gap-2.5 px-7 py-3.5 font-mono-label text-[10.5px] font-semibold tracking-[0.18em] uppercase"
                >
                  <span>Prepare Enquiry</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </button>
              </form>

              {preparedWhatsAppUrl && (
                <div
                  role="status"
                  className="mt-5 p-4 bg-[#FFFFFF] border border-[#173F6B]/35 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0 mt-1" />
                    <p className="text-[13.5px] text-[#435266]">
                      Ready to send via WhatsApp. Click the button to launch your pre-filled message.
                    </p>
                  </div>
                  <a
                    href={preparedWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="scb-btn scb-btn-emerald inline-flex items-center justify-center gap-2 px-4 py-2.5 font-mono-label text-[10.5px] font-semibold tracking-[0.14em] uppercase whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Open WhatsApp</span>
                  </a>
                </div>
              )}
            </div>

            {/* Embedded Google Maps */}
            <div className="overflow-hidden border border-[#173F6B]/20 bg-[#F3F6FA]">
              <iframe
                title="Singh Car Bazar Jalandhar Location Map"
                src={BUSINESS.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-[300px] sm:h-[340px] border-0 block"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
