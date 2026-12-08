import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import { BRANDS_DEALT_IN, BUSINESS, buildWhatsAppUrl } from '../data/business';
import { SectionDivider } from './SectionDivider';

interface SellCarFormState {
  name: string;
  phone: string;
  manufacturer: string;
  model: string;
  year: string;
  kilometres: string;
  expectedPrice: string;
  additionalInfo: string;
}

const INITIAL_STATE: SellCarFormState = {
  name: '',
  phone: '',
  manufacturer: '',
  model: '',
  year: '',
  kilometres: '',
  expectedPrice: '',
  additionalInfo: '',
};

export const SellCarSection: React.FC = () => {
  const [form, setForm] = useState<SellCarFormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<Partial<Record<keyof SellCarFormState, string>>>({});
  const [preparedWhatsAppUrl, setPreparedWhatsAppUrl] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof SellCarFormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (preparedWhatsAppUrl) {
      setPreparedWhatsAppUrl(null);
    }
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof SellCarFormState, string>> = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!form.manufacturer.trim()) {
      nextErrors.manufacturer = 'Please specify the car manufacturer.';
    }
    if (!form.model.trim()) {
      nextErrors.model = 'Please enter the car model.';
    }
    const yearNum = Number(form.year);
    if (!form.year.trim() || Number.isNaN(yearNum) || yearNum < 1995 || yearNum > 2027) {
      nextErrors.year = 'Enter a valid manufacturing year.';
    }
    if (!form.kilometres.trim()) {
      nextErrors.kilometres = 'Enter approximate kilometres driven.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const lines = [
      'Hello Singh Car Bazar, I would like to submit a Sell / Exchange Car enquiry:',
      `• Name: ${form.name.trim()}`,
      `• Phone: ${form.phone.trim()}`,
      `• Manufacturer: ${form.manufacturer.trim()}`,
      `• Model: ${form.model.trim()}`,
      `• Manufacturing Year: ${form.year.trim()}`,
      `• Approx. Kilometres: ${form.kilometres.trim()}`,
      form.expectedPrice.trim() ? `• Expected Price: ${form.expectedPrice.trim()}` : null,
      form.additionalInfo.trim() ? `• Additional Info: ${form.additionalInfo.trim()}` : null,
    ].filter(Boolean);

    const url = buildWhatsAppUrl(lines.join('\n'));
    setPreparedWhatsAppUrl(url);
  };

  return (
    <section id="sell-your-car" className="bg-[#FFFFFF] text-[#0C1829]">
      <SectionDivider index="06" label="Sell or Exchange" tone="white" />

      <div className="scb-container pb-[var(--scb-sec-pad-l)] pt-6 md:pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <h2 className="font-display font-semibold text-[#0C1829] text-[clamp(2rem,3.5vw,3.2rem)] leading-[1.08] tracking-[-0.02em] text-balance mb-5">
              Looking to Sell{' '}
              <span className="font-serif-editorial italic font-semibold text-[#173F6B]">
                Your Car?
              </span>
            </h2>
            <p className="text-[15.5px] leading-[1.68] text-[#435266] mb-8 max-w-md">
              Connect with Singh Car Bazar for a convenient vehicle evaluation and selling enquiry.
            </p>

            <div className="space-y-6 pt-6 border-t border-[#173F6B]/15 text-[14.5px] leading-[1.68]">
              <div>
                <h3 className="font-mono-label text-[11px] font-semibold tracking-[0.16em] uppercase text-[#C62935] mb-1.5">
                  Direct Showroom Evaluation
                </h3>
                <p className="text-[#435266]">
                  Share your car’s essential details below. Submitting prepares a complete WhatsApp message directly to our dealership desk.
                </p>
              </div>
              <div>
                <h3 className="font-mono-label text-[11px] font-semibold tracking-[0.16em] uppercase text-[#173F6B] mb-1.5">
                  Seamless Upgrade & Exchange
                </h3>
                <p className="text-[#435266]">
                  Planning to exchange your existing vehicle for another automobile? Mention your preferred next car in the additional information field.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={BUSINESS.phoneHref}
                  className="scb-btn scb-btn-amber inline-flex items-center gap-2 px-5 py-3 font-mono-label text-[10.5px] font-semibold tracking-[0.15em] uppercase"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call for Valuation</span>
                </a>
                <a
                  href={buildWhatsAppUrl(
                    'Hello Singh Car Bazar, I would like to get a valuation for selling or exchanging my car.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="scb-btn scb-btn-emerald inline-flex items-center gap-2 px-5 py-3 font-mono-label text-[10.5px] font-semibold tracking-[0.15em] uppercase"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Quick WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#F3F6FA] border border-[#173F6B]/16 border-t-2 border-t-[#173F6B] p-6 sm:p-8 lg:p-10">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="sell-name"
                    className="block font-mono-label text-[10px] font-semibold tracking-[0.16em] uppercase text-[#173F6B] mb-2"
                  >
                    Customer Name <span className="text-[#C62935]">*</span>
                  </label>
                  <input
                    id="sell-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className={`w-full h-11 px-3.5 text-[14.5px] bg-[#FFFFFF] border text-[#0C1829] placeholder:text-[#66758A]/70 focus:outline-none focus:border-[#173F6B] transition-colors ${
                      errors.name ? 'border-[#C62935]' : 'border-[#173F6B]/18'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-[12px] text-[#C62935]">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="sell-phone"
                    className="block font-mono-label text-[10px] font-semibold tracking-[0.16em] uppercase text-[#173F6B] mb-2"
                  >
                    Phone Number <span className="text-[#C62935]">*</span>
                  </label>
                  <input
                    id="sell-phone"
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
                    <p className="mt-1.5 text-[12px] text-[#C62935]">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="sell-manufacturer"
                    className="block font-mono-label text-[10px] font-semibold tracking-[0.16em] uppercase text-[#173F6B] mb-2"
                  >
                    Car Manufacturer <span className="text-[#C62935]">*</span>
                  </label>
                  <input
                    id="sell-manufacturer"
                    name="manufacturer"
                    list="scb-brand-suggestions"
                    type="text"
                    value={form.manufacturer}
                    onChange={handleChange}
                    placeholder="e.g., Toyota, Mahindra, Hyundai"
                    className={`w-full h-11 px-3.5 text-[14.5px] bg-[#FFFFFF] border text-[#0C1829] placeholder:text-[#66758A]/70 focus:outline-none focus:border-[#173F6B] transition-colors ${
                      errors.manufacturer ? 'border-[#C62935]' : 'border-[#173F6B]/18'
                    }`}
                  />
                  <datalist id="scb-brand-suggestions">
                    {BRANDS_DEALT_IN.map((brand) => (
                      <option key={brand} value={brand} />
                    ))}
                  </datalist>
                  {errors.manufacturer && (
                    <p className="mt-1.5 text-[12px] text-[#C62935]">
                      {errors.manufacturer}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="sell-model"
                    className="block font-mono-label text-[10px] font-semibold tracking-[0.16em] uppercase text-[#173F6B] mb-2"
                  >
                    Car Model <span className="text-[#C62935]">*</span>
                  </label>
                  <input
                    id="sell-model"
                    name="model"
                    type="text"
                    value={form.model}
                    onChange={handleChange}
                    placeholder="e.g., Fortuner, Creta, Thar"
                    className={`w-full h-11 px-3.5 text-[14.5px] bg-[#FFFFFF] border text-[#0C1829] placeholder:text-[#66758A]/70 focus:outline-none focus:border-[#173F6B] transition-colors ${
                      errors.model ? 'border-[#C62935]' : 'border-[#173F6B]/18'
                    }`}
                  />
                  {errors.model && (
                    <p className="mt-1.5 text-[12px] text-[#C62935]">{errors.model}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label
                    htmlFor="sell-year"
                    className="block font-mono-label text-[10px] font-semibold tracking-[0.16em] uppercase text-[#173F6B] mb-2"
                  >
                    Manufacturing Year <span className="text-[#C62935]">*</span>
                  </label>
                  <input
                    id="sell-year"
                    name="year"
                    type="number"
                    min={1995}
                    max={2027}
                    value={form.year}
                    onChange={handleChange}
                    placeholder="e.g., 2021"
                    className={`w-full h-11 px-3.5 text-[14.5px] bg-[#FFFFFF] border text-[#0C1829] placeholder:text-[#66758A]/70 focus:outline-none focus:border-[#173F6B] transition-colors tabular-nums ${
                      errors.year ? 'border-[#C62935]' : 'border-[#173F6B]/18'
                    }`}
                  />
                  {errors.year && (
                    <p className="mt-1.5 text-[12px] text-[#C62935]">{errors.year}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="sell-km"
                    className="block font-mono-label text-[10px] font-semibold tracking-[0.16em] uppercase text-[#173F6B] mb-2"
                  >
                    Approx. Kilometres <span className="text-[#C62935]">*</span>
                  </label>
                  <input
                    id="sell-km"
                    name="kilometres"
                    type="text"
                    value={form.kilometres}
                    onChange={handleChange}
                    placeholder="e.g., 42,000 km"
                    className={`w-full h-11 px-3.5 text-[14.5px] bg-[#FFFFFF] border text-[#0C1829] placeholder:text-[#66758A]/70 focus:outline-none focus:border-[#173F6B] transition-colors tabular-nums ${
                      errors.kilometres ? 'border-[#C62935]' : 'border-[#173F6B]/18'
                    }`}
                  />
                  {errors.kilometres && (
                    <p className="mt-1.5 text-[12px] text-[#C62935]">
                      {errors.kilometres}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="sell-price"
                    className="block font-mono-label text-[10px] font-semibold tracking-[0.16em] uppercase text-[#173F6B] mb-2"
                  >
                    Expected Selling Price
                  </label>
                  <input
                    id="sell-price"
                    name="expectedPrice"
                    type="text"
                    value={form.expectedPrice}
                    onChange={handleChange}
                    placeholder="e.g., ₹ 12.5 Lakh"
                    className="w-full h-11 px-3.5 text-[14.5px] bg-[#FFFFFF] border border-[#173F6B]/18 text-[#0C1829] placeholder:text-[#66758A]/70 focus:outline-none focus:border-[#173F6B] transition-colors tabular-nums"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="sell-info"
                  className="block font-mono-label text-[10px] font-semibold tracking-[0.16em] uppercase text-[#173F6B] mb-2"
                >
                  Additional Information
                </label>
                <textarea
                  id="sell-info"
                  name="additionalInfo"
                  rows={3}
                  value={form.additionalInfo}
                  onChange={handleChange}
                  placeholder="Variant, fuel type, transmission, ownership count, or exchange preferences..."
                  className="w-full px-3.5 py-3 text-[14.5px] bg-[#FFFFFF] border border-[#173F6B]/18 text-[#0C1829] placeholder:text-[#66758A]/70 focus:outline-none focus:border-[#173F6B] transition-colors resize-y"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="submit"
                  className="scb-btn scb-btn-crimson group/btn inline-flex items-center justify-center gap-2.5 px-7 py-3.5 font-mono-label text-[10.5px] font-semibold tracking-[0.18em] uppercase whitespace-nowrap"
                >
                  <span>Submit Enquiry</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </button>
                <span className="font-mono-label text-[10.5px] text-[#66758A]">
                  Prepares a direct WhatsApp message to {BUSINESS.phoneDisplay}
                </span>
              </div>
            </form>

            {/* Honest WhatsApp handoff panel — never displays a fake server submission */}
            {preparedWhatsAppUrl && (
              <div
                role="status"
                className="mt-6 p-5 bg-[#FFFFFF] border border-[#173F6B]/35 space-y-3"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-[15.5px] text-[#0C1829]">
                      Your enquiry message is ready to send via WhatsApp
                    </h4>
                    <p className="text-[13.5px] text-[#435266] mt-1 leading-relaxed">
                      Nothing has been transmitted automatically yet. Click below to open WhatsApp with your vehicle details pre-filled for Singh Car Bazar.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-4 pl-8">
                  <a
                    href={preparedWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="scb-btn scb-btn-emerald inline-flex items-center gap-2 px-5 py-2.5 font-mono-label text-[10.5px] font-semibold tracking-[0.16em] uppercase"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Open WhatsApp & Send Enquiry</span>
                  </a>
                  <a
                    href={BUSINESS.phoneHref}
                    className="font-mono-label text-[11px] font-medium text-[#173F6B] hover:text-[#C62935] underline underline-offset-4 transition-colors"
                  >
                    Or call {BUSINESS.phoneDisplay}
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
