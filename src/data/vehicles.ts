/**
 * SINGH CAR BAZAR — EDITABLE VEHICLE CATALOG & INVENTORY DATA
 * ---------------------------------------------------------------------------
 * How to update live dealership inventory manually:
 * 1. To add a new vehicle: Copy one object in `INVENTORY_VEHICLES`, assign a
 *    unique `id`, update the details, replace `images` with your car photos
 *    (placed in `/public/images/cars/...` using relative `./images/cars/...`),
 *    and set `isSampleListing: false`.
 * 2. To mark a car as SOLD: Change `status: 'available'` to `status: 'sold'`.
 *    Sold vehicles automatically display a clear SOLD label and disable active
 *    availability CTAs.
 * 3. To remove an outdated listing: Delete its object from `INVENTORY_VEHICLES`.
 */

import { ASSETS } from './assets';

export interface FeaturedModel {
  id: string;
  brand: string;
  model: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
}

/**
 * SECTION 4: FEATURED AUTOMOBILES
 * Signature models representing the calibre of vehicles we deal in.
 */
export const FEATURED_MODELS: FeaturedModel[] = [
  {
    id: 'featured-toyota-fortuner',
    brand: 'Toyota',
    model: 'Fortuner',
    category: 'Full-Size SUV',
    description:
      'Commanding road presence, enduring mechanical composure, and spacious highway refinement valued by families across Punjab.',
    image: ASSETS.fortuner,
    imageAlt: 'Studio photograph of a pearl white Toyota Fortuner SUV',
  },
  {
    id: 'featured-mahindra-thar',
    brand: 'Mahindra',
    model: 'Thar',
    category: 'Lifestyle 4x4 SUV',
    description:
      'Distinctive silhouette and unmistakable character blending modern cabin comfort with rugged all-terrain capability.',
    image: ASSETS.thar,
    imageAlt: 'Studio photograph of a deep obsidian black Mahindra Thar SUV',
  },
  {
    id: 'featured-mahindra-scorpion',
    brand: 'Mahindra',
    model: 'Scorpio-N',
    category: 'Executive SUV',
    description:
      'Assertive proportions paired with composed long-distance comfort and strong presence for urban and highway journeys.',
    image: ASSETS.scorpioN,
    imageAlt: 'Studio photograph of a midnight blue Mahindra Scorpio-N SUV',
  },
  {
    id: 'featured-hyundai-creta',
    brand: 'Hyundai',
    model: 'Creta',
    category: 'Contemporary Urban SUV',
    description:
      'Poised everyday versatility offering refined driving manners, balanced ergonomics, and modern executive appeal.',
    image: ASSETS.creta,
    imageAlt: 'Studio photograph of a metallic titanium silver Hyundai Creta SUV',
  },
];

export type FuelType = 'Diesel' | 'Petrol' | 'Hybrid' | 'Electric';
export type TransmissionType = 'Automatic' | 'Manual';
export type VehicleStatus = 'available' | 'sold';

export interface InventoryVehicle {
  id: string;
  brand: string;
  model: string;
  variant?: string;
  year: number;
  priceInr: number;
  kilometres: number;
  fuelType: FuelType;
  transmission: TransmissionType;
  ownership: string;
  colour: string;
  status: VehicleStatus;
  images: string[];
  description: string;
  highlights: string[];
  /**
   * Set to `false` once populated with confirmed live dealership stock.
   */
  isSampleListing: boolean;
}

export const INVENTORY_VEHICLES: InventoryVehicle[] = [
  {
    id: 'sample-fortuner-01',
    brand: 'Toyota',
    model: 'Fortuner',
    variant: 'Showroom Preview',
    year: 2022,
    priceInr: 3650000,
    kilometres: 38000,
    fuelType: 'Diesel',
    transmission: 'Automatic',
    ownership: '1st Owner',
    colour: 'Pearl White',
    status: 'available',
    images: [ASSETS.fortuner, ASSETS.heroShowroom],
    description:
      'Contact our showroom on Grand Trunk Road or message us on WhatsApp for today’s confirmed available Toyota Fortuner vehicles, verified history, and pricing.',
    highlights: [
      'Full-size SUV specification overview',
      'Financing & exchange assistance available',
      'Documentation & ownership transfer support',
    ],
    isSampleListing: true,
  },
  {
    id: 'sample-thar-02',
    brand: 'Mahindra',
    model: 'Thar',
    variant: 'Showroom Preview',
    year: 2023,
    priceInr: 1480000,
    kilometres: 19500,
    fuelType: 'Diesel',
    transmission: 'Automatic',
    ownership: '1st Owner',
    colour: 'Napoli Black',
    status: 'available',
    images: [ASSETS.thar],
    description:
      'Complete listing overview covering transmission, fuel type, colour, and ownership record. Reach out to Singh Car Bazar directly to check live showroom availability.',
    highlights: [
      'Hard-top lifestyle 4x4 configuration',
      'Exchange evaluation supported',
      'Test drive scheduling via showroom enquiry',
    ],
    isSampleListing: true,
  },
  {
    id: 'sample-scorpion-03',
    brand: 'Mahindra',
    model: 'Scorpio-N',
    variant: 'Showroom Preview',
    year: 2023,
    priceInr: 1925000,
    kilometres: 24000,
    fuelType: 'Diesel',
    transmission: 'Automatic',
    ownership: '1st Owner',
    colour: 'Deep Forest / Midnight Blue',
    status: 'available',
    images: [ASSETS.scorpioN],
    description:
      'Executive SUV presented with clear specification details. Enquire with our Jalandhar showroom for current Mahindra Scorpio-N stock.',
    highlights: [
      'Executive 3-row SUV showcase',
      'Financing & warranty guidance available',
      'Transparent paperwork assistance',
    ],
    isSampleListing: true,
  },
  {
    id: 'sample-creta-04',
    brand: 'Hyundai',
    model: 'Creta',
    variant: 'Showroom Preview',
    year: 2022,
    priceInr: 1390000,
    kilometres: 29000,
    fuelType: 'Petrol',
    transmission: 'Automatic',
    ownership: '1st Owner',
    colour: 'Titan Grey / Metallic Silver',
    status: 'available',
    images: [ASSETS.creta],
    description:
      'Refined petrol urban SUV with clear fuel type, pricing, and odometer details. Message or call Singh Car Bazar for today’s verified Creta availability.',
    highlights: [
      'Refined city & family SUV',
      'Car exchange options available',
      'Guided RC transfer assistance',
    ],
    isSampleListing: true,
  },
  {
    id: 'sample-fortuner-sold-05',
    brand: 'Toyota',
    model: 'Fortuner',
    variant: 'Recently Delivered',
    year: 2021,
    priceInr: 3350000,
    kilometres: 46000,
    fuelType: 'Diesel',
    transmission: 'Manual',
    ownership: '1st Owner',
    colour: 'Pearl White',
    status: 'sold',
    images: [ASSETS.fortuner],
    description:
      'Sold vehicles are clearly labelled SOLD and removed from active availability prompts while allowing you to enquire about sourcing a similar automobile.',
    highlights: [
      'Clear SOLD status presentation',
      'Active purchase & test-drive actions disabled',
      'Similar vehicle sourcing enquiry supported',
    ],
    isSampleListing: true,
  },
];

export function formatIndianPrice(amountInr: number): string {
  if (amountInr >= 100000) {
    const lakhs = amountInr / 100000;
    const formatted = Number.isInteger(lakhs) ? lakhs.toFixed(0) : lakhs.toFixed(2).replace(/0$/, '');
    return `₹ ${formatted} Lakh`;
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amountInr);
}

export function formatKilometres(km: number): string {
  return `${new Intl.NumberFormat('en-IN').format(km)} km`;
}
