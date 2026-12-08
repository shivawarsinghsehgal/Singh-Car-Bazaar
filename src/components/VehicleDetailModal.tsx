import React, { useEffect, useState } from 'react';
import { Calendar, Check, ChevronLeft, ChevronRight, MessageCircle, Phone, X } from 'lucide-react';
import {
  InventoryVehicle,
  formatIndianPrice,
  formatKilometres,
} from '../data/vehicles';
import {
  BUSINESS,
  buildVehicleWhatsAppMessage,
  buildWhatsAppUrl,
} from '../data/business';

interface VehicleDetailModalProps {
  vehicle: InventoryVehicle | null;
  onClose: () => void;
}

export const VehicleDetailModal: React.FC<VehicleDetailModalProps> = ({
  vehicle,
  onClose,
}) => {
  const [activeImgIdx, setActiveImgIdx] = useState(0);

  useEffect(() => {
    setActiveImgIdx(0);
  }, [vehicle?.id]);

  useEffect(() => {
    if (!vehicle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && vehicle.images.length > 1) {
        setActiveImgIdx((prev) => (prev + 1) % vehicle.images.length);
      }
      if (e.key === 'ArrowLeft' && vehicle.images.length > 1) {
        setActiveImgIdx((prev) => (prev - 1 + vehicle.images.length) % vehicle.images.length);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [vehicle, onClose]);

  if (!vehicle) return null;

  const isSold = vehicle.status === 'sold';
  const fullName = `${vehicle.year} ${vehicle.brand} ${vehicle.model}`;
  const enquireHref = buildWhatsAppUrl(
    isSold
      ? `Hello Singh Car Bazar, I saw the sold ${fullName} on your website. Please let me know if a similar vehicle becomes available.`
      : buildVehicleWhatsAppMessage(fullName, 'enquire')
  );
  const testDriveHref = buildWhatsAppUrl(
    buildVehicleWhatsAppMessage(fullName, 'test-drive')
  );

  const specs = [
    { label: 'Manufacturer', value: vehicle.brand },
    { label: 'Model', value: vehicle.model },
    { label: 'Manufacturing Year', value: String(vehicle.year) },
    { label: 'Kilometres Driven', value: formatKilometres(vehicle.kilometres) },
    { label: 'Fuel Type', value: vehicle.fuelType },
    { label: 'Transmission', value: vehicle.transmission },
    { label: 'Ownership History', value: vehicle.ownership },
    { label: 'Exterior Colour', value: vehicle.colour },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#0C1829]/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="vehicle-detail-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-[#FFFFFF] text-[#0C1829] border border-[#173F6B]/20 shadow-[0_32px_90px_rgba(12,24,41,0.3)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-[3px] w-full bg-gradient-to-r from-[#173F6B] to-[#C62935]" aria-hidden="true" />

        {/* Top bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-6 py-4 bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#173F6B]/12">
          <div className="flex items-center gap-3 font-mono-label text-[10.5px] font-semibold text-[#66758A] min-w-0">
            <span className="tracking-[0.18em] uppercase text-[#C62935] shrink-0">
              {vehicle.brand}
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate text-[#173F6B]">Showroom Inventory</span>
            {isSold && (
              <>
                <span aria-hidden="true">·</span>
                <span className="tracking-[0.18em] uppercase text-[#C62935]">
                  SOLD
                </span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close vehicle details"
            className="inline-flex items-center justify-center w-10 h-10 border border-[#173F6B]/20 text-[#173F6B] hover:bg-[#173F6B] hover:text-white transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Large image gallery */}
          <div className="lg:col-span-7 bg-[#F3F6FA] p-5 sm:p-7 flex flex-col justify-between gap-4 border-b lg:border-b-0 lg:border-r border-[#173F6B]/12">
            <div className="relative aspect-[4/3] overflow-hidden bg-[#E8EEF5] border border-[#173F6B]/12">
              <img
                src={vehicle.images[activeImgIdx] ?? vehicle.images[0]}
                alt={`${fullName} photograph ${activeImgIdx + 1}`}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover ${isSold ? 'grayscale-[55%] opacity-85' : ''}`}
              />

              {isSold && (
                <div className="absolute inset-0 bg-[#0C1829]/55 flex items-center justify-center">
                  <span className="px-6 py-2.5 bg-[#C62935] text-white font-mono-label text-xs font-semibold tracking-[0.28em] uppercase border border-white/30">
                    SOLD
                  </span>
                </div>
              )}

              {vehicle.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveImgIdx(
                        (prev) => (prev - 1 + vehicle.images.length) % vehicle.images.length
                      )
                    }
                    aria-label="Previous vehicle photograph"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#FFFFFF]/90 border border-[#173F6B]/20 text-[#173F6B] hover:bg-[#173F6B] hover:text-white flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveImgIdx((prev) => (prev + 1) % vehicle.images.length)
                    }
                    aria-label="Next vehicle photograph"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#FFFFFF]/90 border border-[#173F6B]/20 text-[#173F6B] hover:bg-[#173F6B] hover:text-white flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {vehicle.images.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-1">
                {vehicle.images.map((img, idx) => (
                  <button
                    key={`${vehicle.id}-thumb-${idx}`}
                    type="button"
                    onClick={() => setActiveImgIdx(idx)}
                    aria-label={`View image ${idx + 1}`}
                    className={`relative w-20 h-14 overflow-hidden shrink-0 border-2 transition-all ${
                      idx === activeImgIdx
                        ? 'border-[#C62935] opacity-100'
                        : 'border-[#173F6B]/15 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            <div className="pt-2">
              <h4 className="font-mono-label text-[10px] font-semibold tracking-[0.2em] uppercase text-[#173F6B] mb-2">
                Overview
              </h4>
              <p className="text-[14.5px] leading-[1.7] text-[#435266]">
                {vehicle.description}
              </p>
            </div>
          </div>

          {/* Right: Contiguous details & enquiry panel */}
          <div className="lg:col-span-5 p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div>
              {vehicle.isSampleListing && (
                <p className="text-[12px] text-[#173F6B] bg-[#173F6B]/[0.06] border border-[#173F6B]/18 px-3.5 py-2.5 mb-5 leading-relaxed">
                  Please contact Singh Car Bazar directly to confirm today’s live showroom availability and exact pricing.
                </p>
              )}

              <h3
                id="vehicle-detail-title"
                className="font-serif-editorial font-semibold text-[26px] sm:text-[28px] tracking-[-0.015em] text-[#0C1829] leading-tight mb-2"
              >
                {fullName}
              </h3>

              <div className="flex items-baseline justify-between gap-4 pb-5 mb-5 border-b border-[#173F6B]/12">
                <div>
                  <span className="block font-mono-label text-[10px] font-semibold tracking-[0.16em] uppercase text-[#66758A] mb-1">
                    {isSold ? 'Status' : 'Reference Price'}
                  </span>
                  <span
                    className={`font-serif-editorial italic font-semibold text-[30px] leading-none tabular-nums ${
                      isSold ? 'text-[#C62935]' : 'text-[#173F6B]'
                    }`}
                  >
                    {isSold ? 'Sold' : formatIndianPrice(vehicle.priceInr)}
                  </span>
                </div>
                <span className="font-mono-label text-[11px] text-[#66758A] tabular-nums">
                  {vehicle.fuelType} · {vehicle.transmission}
                </span>
              </div>

              {/* Specifications grid */}
              <dl className="grid grid-cols-2 gap-x-4 gap-y-4 mb-6">
                {specs.map((spec) => (
                  <div key={spec.label} className="border-b border-[#173F6B]/10 pb-2.5">
                    <dt className="font-mono-label text-[9.5px] font-semibold tracking-[0.14em] uppercase text-[#66758A] mb-1">
                      {spec.label}
                    </dt>
                    <dd className="text-[13.5px] font-medium text-[#0C1829] tabular-nums">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {/* Key notes */}
              {vehicle.highlights.length > 0 && (
                <ul className="space-y-2 mb-2">
                  {vehicle.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[13.5px] text-[#435266]"
                    >
                      <Check className="w-4 h-4 text-[#C62935] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Action buttons */}
            <div className="space-y-2.5 pt-4 border-t border-[#173F6B]/12">
              {!isSold ? (
                <>
                  <a
                    href={enquireHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 bg-[#173F6B] text-white font-mono-label text-[10.5px] font-medium tracking-[0.16em] uppercase hover:bg-[#0E2B4D] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Enquiry</span>
                  </a>

                  <a
                    href={testDriveHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 bg-[#C62935] text-white font-mono-label text-[10.5px] font-medium tracking-[0.16em] uppercase hover:bg-[#A61D28] transition-colors"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Request Test Drive / Viewing</span>
                  </a>
                </>
              ) : (
                <a
                  href={enquireHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 bg-[#173F6B] text-white font-mono-label text-[10.5px] font-medium tracking-[0.16em] uppercase hover:bg-[#C62935] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Enquire About Similar Vehicles</span>
                </a>
              )}

              <a
                href={BUSINESS.phoneHref}
                className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 border border-[#173F6B]/25 text-[#173F6B] font-mono-label text-[10.5px] font-semibold tracking-[0.14em] uppercase hover:bg-[#F3F6FA] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#C62935]" />
                <span>Call Dealership · {BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
