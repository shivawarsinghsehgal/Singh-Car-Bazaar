import React, { useMemo, useState } from 'react';
import { ArrowUpRight, MessageCircle, RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import {
  FuelType,
  INVENTORY_VEHICLES,
  InventoryVehicle,
  formatIndianPrice,
  formatKilometres,
} from '../data/vehicles';
import { buildVehicleWhatsAppMessage, buildWhatsAppUrl } from '../data/business';
import { SectionDivider } from './SectionDivider';
import { VehicleDetailModal } from './VehicleDetailModal';

type PriceRange = 'all' | 'under-15' | '15-to-25' | 'above-25';
type SortOption = 'featured' | 'price-asc' | 'price-desc';

const FUEL_OPTIONS: Array<'All' | FuelType> = ['All', 'Diesel', 'Petrol', 'Hybrid', 'Electric'];

export const InventorySection: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState<PriceRange>('all');
  const [fuelFilter, setFuelFilter] = useState<'All' | FuelType>('All');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [hideSold, setHideSold] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState<InventoryVehicle | null>(null);

  const hasSampleData = INVENTORY_VEHICLES.some((v) => v.isSampleListing);

  const filteredVehicles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = INVENTORY_VEHICLES.filter((vehicle) => {
      if (hideSold && vehicle.status === 'sold') return false;

      if (query) {
        const hay = `${vehicle.brand} ${vehicle.model} ${vehicle.colour} ${vehicle.year}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }

      if (fuelFilter !== 'All' && vehicle.fuelType !== fuelFilter) {
        return false;
      }

      if (priceRange === 'under-15' && vehicle.priceInr >= 1500000) return false;
      if (
        priceRange === '15-to-25' &&
        (vehicle.priceInr < 1500000 || vehicle.priceInr > 2500000)
      ) {
        return false;
      }
      if (priceRange === 'above-25' && vehicle.priceInr <= 2500000) return false;

      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.priceInr - b.priceInr);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.priceInr - a.priceInr);
    }
    // Keep available vehicles first, sold vehicles last by default
    return [...list].sort((a, b) => {
      if (a.status === b.status) return 0;
      return a.status === 'sold' ? 1 : -1;
    });
  }, [searchQuery, priceRange, fuelFilter, sortBy, hideSold]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    priceRange !== 'all' ||
    fuelFilter !== 'All' ||
    sortBy !== 'featured' ||
    hideSold;

  const resetFilters = () => {
    setSearchQuery('');
    setPriceRange('all');
    setFuelFilter('All');
    setSortBy('featured');
    setHideSold(false);
  };

  const liveStockWhatsAppUrl = buildWhatsAppUrl(
    'Hello Singh Car Bazar, please share the list of pre-owned cars currently available at your Jalandhar showroom.'
  );

  return (
    <section id="inventory" className="bg-[#F3F6FA] text-[#0C1829]">
      <SectionDivider index="03" label="Vehicle Inventory" tone="surface" />

      <div className="scb-container pb-[var(--scb-sec-pad-l)] pt-6 md:pt-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <h2 className="font-display font-semibold text-[#0C1829] text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] tracking-[-0.02em] text-balance mb-4">
              Curated Dealership{' '}
              <span className="font-serif-editorial italic font-semibold text-[#173F6B]">
                Inventory
              </span>
            </h2>
            <p className="text-[15.5px] leading-[1.68] text-[#435266]">
              Our showroom typically maintains a carefully chosen floor of 5–6 vehicles at any time, ensuring every automobile receives dedicated attention.
            </p>
          </div>

          <a
            href={liveStockWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="scb-btn scb-btn-emerald group/btn inline-flex items-center justify-center gap-2.5 px-6 py-3.5 font-mono-label text-[10.5px] font-semibold tracking-[0.16em] uppercase whitespace-nowrap shrink-0 self-start lg:self-end"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Request Live Stock on WhatsApp</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </a>
        </div>

        {hasSampleData && (
          <div className="mb-8 px-5 py-4 bg-[#173F6B]/[0.06] border border-[#173F6B]/20 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <p className="text-[13.5px] leading-[1.65] text-[#0C1829]">
              <span className="font-mono-label text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#C62935] mr-2.5">
                Showroom Note:
              </span>
              Inventory moves quickly across our showroom floor. Confirm current availability and pricing directly with Singh Car Bazar before visiting.
            </p>
            <span className="font-mono-label text-[10px] font-medium text-[#173F6B] whitespace-nowrap shrink-0">
              Updated Directly via Showroom Desk
            </span>
          </div>
        )}

        {/* Filter & Search Toolbar */}
        <div className="bg-[#FFFFFF] border border-[#173F6B]/15 p-4 sm:p-5 mb-8 shadow-[0_4px_18px_rgba(23,63,107,0.04)]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            {/* Search by brand or model */}
            <div className="md:col-span-4 relative">
              <Search className="w-4 h-4 text-[#173F6B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by brand or model..."
                aria-label="Search vehicles by brand or model"
                className="w-full h-11 pl-10 pr-4 text-[14px] bg-[#F3F6FA] border border-[#173F6B]/18 text-[#0C1829] placeholder:text-[#66758A] focus:outline-none focus:border-[#173F6B] focus:bg-[#FFFFFF] transition-colors"
              />
            </div>

            {/* Price filter */}
            <div className="md:col-span-3">
              <select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value as PriceRange)}
                aria-label="Filter by price range"
                className="w-full h-11 px-3.5 text-[14px] bg-[#F3F6FA] border border-[#173F6B]/18 text-[#0C1829] focus:outline-none focus:border-[#173F6B] focus:bg-[#FFFFFF] transition-colors"
              >
                <option value="all">All Price Ranges</option>
                <option value="under-15">Under ₹ 15 Lakh</option>
                <option value="15-to-25">₹ 15 Lakh – ₹ 25 Lakh</option>
                <option value="above-25">Above ₹ 25 Lakh</option>
              </select>
            </div>

            {/* Sort by price */}
            <div className="md:col-span-3">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort vehicles by price"
                className="w-full h-11 px-3.5 text-[14px] bg-[#F3F6FA] border border-[#173F6B]/18 text-[#0C1829] focus:outline-none focus:border-[#173F6B] focus:bg-[#FFFFFF] transition-colors"
              >
                <option value="featured">Sort: Availability First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>

            {/* Available only toggle */}
            <div className="md:col-span-2 flex items-center md:justify-end">
              <button
                type="button"
                onClick={() => setHideSold((prev) => !prev)}
                className={`h-11 w-full md:w-auto px-4 font-mono-label text-[10.5px] font-medium tracking-[0.14em] uppercase border transition-colors whitespace-nowrap ${
                  hideSold
                    ? 'bg-[#C62935] text-white border-[#C62935]'
                    : 'bg-[#F3F6FA] text-[#173F6B] border-[#173F6B]/25 hover:border-[#173F6B]'
                }`}
              >
                {hideSold ? 'Available Only' : 'Include Sold'}
              </button>
            </div>
          </div>

          {/* Interactive Fuel Type Segmented Controls */}
          <div className="mt-4 pt-4 border-t border-[#173F6B]/12 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 font-mono-label text-[10px] font-semibold uppercase tracking-[0.16em] text-[#173F6B] mr-1">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#C62935]" />
                <span>Fuel:</span>
              </span>
              <div className="inline-flex items-center gap-1 p-1 bg-[#F3F6FA] border border-[#173F6B]/12">
                {FUEL_OPTIONS.map((fuel) => (
                  <button
                    key={fuel}
                    type="button"
                    onClick={() => setFuelFilter(fuel)}
                    className={`px-3 py-1.5 font-mono-label text-[10px] font-medium tracking-[0.14em] uppercase transition-colors whitespace-nowrap ${
                      fuelFilter === fuel
                        ? 'bg-[#173F6B] text-white'
                        : 'text-[#435266] hover:text-[#173F6B]'
                    }`}
                  >
                    {fuel}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4 font-mono-label text-[10.5px] text-[#66758A]">
              <span className="tabular-nums">
                Showing {filteredVehicles.length} of {INVENTORY_VEHICLES.length}
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#C62935] hover:text-[#173F6B] uppercase transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Inventory Grid */}
        {filteredVehicles.length === 0 ? (
          <div className="bg-[#FFFFFF] border border-[#173F6B]/15 p-12 text-center">
            <h3 className="font-serif-editorial font-semibold text-2xl text-[#0C1829] mb-2">
              No vehicles match your current filters
            </h3>
            <p className="text-[14.5px] text-[#435266] max-w-md mx-auto mb-6">
              Try broadening your search criteria or message our team directly—we frequently source specific models on request.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={resetFilters}
                className="scb-btn scb-btn-outline px-5 py-3 font-mono-label text-[10.5px] font-semibold tracking-[0.16em] uppercase"
              >
                Clear All Filters
              </button>
              <a
                href={liveStockWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="scb-btn scb-btn-crimson px-5 py-3 font-mono-label text-[10.5px] font-semibold tracking-[0.16em] uppercase"
              >
                Enquire for Specific Model
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
            {filteredVehicles.map((vehicle) => {
              const isSold = vehicle.status === 'sold';
              return (
                <article
                  key={vehicle.id}
                  className={`group flex flex-col bg-[#FFFFFF] border border-[#173F6B]/14 overflow-hidden transition-all duration-300 ${
                    isSold
                      ? 'opacity-80'
                      : 'hover:-translate-y-0.5 hover:border-[#173F6B]/60 hover:shadow-[0_14px_34px_rgba(23,63,107,0.1)]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedVehicle(vehicle)}
                    className="relative aspect-[4/3] w-full bg-[#E8EEF5] overflow-hidden text-left block focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#173F6B]"
                    aria-label={`View details for ${vehicle.year} ${vehicle.brand} ${vehicle.model}`}
                  >
                    <img
                      src={vehicle.images[0]}
                      alt={`${vehicle.year} ${vehicle.brand} ${vehicle.model} in ${vehicle.colour}`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className={`scb-img-zoom w-full h-full object-cover ${
                        isSold ? 'grayscale-[60%]' : ''
                      }`}
                    />
                    {isSold && (
                      <div className="absolute inset-0 bg-[#0C1829]/55 flex items-center justify-center">
                        <span className="px-5 py-2 bg-[#C62935] text-white font-mono-label text-xs font-semibold tracking-[0.28em] uppercase border border-white/30">
                          SOLD
                        </span>
                      </div>
                    )}
                  </button>

                  <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                    <div>
                      <div className="flex items-center justify-between gap-2 font-mono-label text-[10px] font-semibold tracking-[0.16em] uppercase text-[#66758A] mb-2">
                        <span className="text-[#C62935]">
                          {vehicle.brand} · {vehicle.year}
                        </span>
                        <span className={isSold ? 'text-[#C62935]' : 'text-[#173F6B]'}>
                          {isSold ? 'Sold' : 'Showroom Listing'}
                        </span>
                      </div>

                      <div className="flex items-baseline justify-between gap-3 mb-3.5">
                        <h3 className="font-serif-editorial font-semibold text-[22px] tracking-[-0.01em] text-[#0C1829]">
                          {vehicle.model}
                        </h3>
                        <span
                          className={`font-mono-label text-[14.5px] font-semibold tabular-nums whitespace-nowrap ${
                            isSold ? 'line-through text-[#66758A]' : 'text-[#173F6B]'
                          }`}
                        >
                          {formatIndianPrice(vehicle.priceInr)}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-y-2.5 gap-x-4 pt-3.5 border-t border-[#173F6B]/12 text-[13px]">
                        <div className="flex justify-between gap-2">
                          <span className="text-[#66758A]">Driven</span>
                          <span className="font-medium text-[#0C1829] tabular-nums">
                            {formatKilometres(vehicle.kilometres)}
                          </span>
                        </div>
                        <div className="flex justify-between gap-2">
                          <span className="text-[#66758A]">Fuel</span>
                          <span className="font-medium text-[#0C1829]">
                            {vehicle.fuelType}
                          </span>
                        </div>
                        <div className="flex justify-between gap-2">
                          <span className="text-[#66758A]">Gearbox</span>
                          <span className="font-medium text-[#0C1829]">
                            {vehicle.transmission}
                          </span>
                        </div>
                        <div className="flex justify-between gap-2">
                          <span className="text-[#66758A]">Colour</span>
                          <span className="font-medium text-[#0C1829] truncate">
                            {vehicle.colour}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#173F6B]/12 flex items-center justify-between gap-2.5">
                      <span className="font-mono-label text-[10px] text-[#66758A] truncate">
                        {vehicle.ownership}
                      </span>
                      <div className="flex items-center gap-2 shrink-0">
                        {!isSold && (
                          <a
                            href={buildWhatsAppUrl(
                              buildVehicleWhatsAppMessage(
                                `${vehicle.year} ${vehicle.brand} ${vehicle.model}`
                              )
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`WhatsApp enquiry for ${vehicle.brand} ${vehicle.model}`}
                            className="scb-btn scb-btn-emerald inline-flex items-center justify-center px-2.5 py-2"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => setSelectedVehicle(vehicle)}
                          className={`scb-btn group/btn inline-flex items-center gap-1.5 px-4 py-2 font-mono-label text-[10px] font-semibold tracking-[0.16em] uppercase whitespace-nowrap shrink-0 ${
                            isSold ? 'scb-btn-outline' : 'scb-btn-royal'
                          }`}
                        >
                          <span>{isSold ? 'Record' : 'Details'}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Dedicated Vehicle Detail View */}
      <VehicleDetailModal
        vehicle={selectedVehicle}
        onClose={() => setSelectedVehicle(null)}
      />
    </section>
  );
};
