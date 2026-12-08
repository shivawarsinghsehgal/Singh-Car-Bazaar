export const BUSINESS = {
  name: 'Singh Car Bazar',
  establishedYear: 1993,
  experienceLabel: '33+ Years',
  tagline: 'A Legacy of Trust. A Standard of Excellence.',
  locationShort: 'Jalandhar, India',
  addressLines: [
    '10, Grand Trunk Road,',
    'Near Desh Bhagat Hall,',
    'BMC Chowk, Civil Line,',
    'Jalandhar, Punjab 144001, India',
  ],
  addressSingleLine:
    '10, Grand Trunk Road, Near Desh Bhagat Hall, BMC Chowk, Civil Line, Jalandhar, Punjab 144001, India',
  phoneDisplay: '+91 8303100001',
  phoneHref: 'tel:+918303100001',
  whatsappNumber: '918303100001',
  instagramHandle: '@singh_car_bazar_official',
  instagramUrl: 'https://www.instagram.com/singh_car_bazar_official/',
  googleMapsUrl: 'https://maps.app.goo.gl/awfLmUhx4Dn5RKWb6',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=Singh+Car+Bazar,+10,+Grand+Trunk+Road,+Near+Desh+Bhagat+Hall,+BMC+Chowk,+Civil+Line,+Jalandhar,+Punjab+144001&output=embed',
  openingHoursDays: 'Monday – Sunday',
  openingHoursTime: '9:30 AM – 8:00 PM',
  copyright: '© 2026 Singh Car Bazar. All Rights Reserved.',
} as const;

export const BRANDS_DEALT_IN = [
  'Toyota',
  'Hyundai',
  'Kia',
  'Mahindra',
  'Honda',
  'Mercedes-Benz',
  'Porsche',
  'Škoda',
  'Maruti Suzuki',
] as const;

export interface WhyChooseItem {
  number: string;
  title: string;
  description: string;
}

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    number: '01',
    title: 'Established Since 1993',
    description:
      'Over three decades of dedicated presence in Jalandhar’s pre-owned automobile market, shaped by consistent ethics and industry depth.',
  },
  {
    number: '02',
    title: 'Quality-Focused Selection',
    description:
      'A careful, quality-conscious approach to every vehicle we present—prioritising well-maintained automobiles with transparent backgrounds.',
  },
  {
    number: '03',
    title: 'Multiple Automobile Brands',
    description:
      'Access to vehicles across leading domestic and international marques, from everyday family cars to premium and luxury automobiles.',
  },
  {
    number: '04',
    title: 'Customer Relationships',
    description:
      'A trusted 2nd hand car dealership built on personal guidance, honest conversations, and relationships that extend across generations of drivers.',
  },
  {
    number: '05',
    title: 'Exchange Assistance',
    description:
      'Straightforward evaluation and exchange support for motorists looking to transition smoothly from their current car to their next.',
  },
  {
    number: '06',
    title: 'Financing Assistance',
    description:
      'Practical assistance in exploring suitable pre-owned vehicle financing options tailored around your ownership requirements.',
  },
];

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  ctaLabel: string;
  actionType: 'scroll' | 'whatsapp';
  target: string;
  whatsappMessage?: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'buy-pre-owned',
    number: '01',
    title: 'Buy a Pre-Owned Car',
    description:
      'Browse a thoughtfully selected range of pre-owned sedans, SUVs, and luxury automobiles backed by over three decades of dealership expertise.',
    ctaLabel: 'Explore Collection',
    actionType: 'scroll',
    target: '#inventory',
  },
  {
    id: 'sell-your-car',
    number: '02',
    title: 'Sell Your Car',
    description:
      'Share your vehicle details for a convenient evaluation and a straightforward, transparent selling experience directly with our team.',
    ctaLabel: 'Submit Details',
    actionType: 'scroll',
    target: '#sell-your-car',
  },
  {
    id: 'exchange-vehicle',
    number: '03',
    title: 'Exchange Your Vehicle',
    description:
      'Upgrade seamlessly by exchanging your existing automobile towards another vehicle from our collection with guided valuation support.',
    ctaLabel: 'Enquire About Exchange',
    actionType: 'whatsapp',
    target: '',
    whatsappMessage:
      'Hello Singh Car Bazar, I would like to enquire about exchanging my current car. Please guide me on the process.',
  },
  {
    id: 'financing-assistance',
    number: '04',
    title: 'Financing Assistance',
    description:
      'Receive dedicated assistance in understanding and arranging suitable vehicle financing options to make ownership effortless.',
    ctaLabel: 'Discuss Financing',
    actionType: 'whatsapp',
    target: '',
    whatsappMessage:
      'Hello Singh Car Bazar, I would like to know more about car financing assistance for purchasing a pre-owned vehicle.',
  },
  {
    id: 'warranty-assistance',
    number: '05',
    title: 'Warranty Assistance',
    description:
      'Guidance on available warranty assistance options where applicable so you can drive forward with clarity and confidence.',
    ctaLabel: 'Ask About Warranty',
    actionType: 'whatsapp',
    target: '',
    whatsappMessage:
      'Hello Singh Car Bazar, please share details regarding warranty assistance options available on pre-owned vehicles.',
  },
  {
    id: 'documentation-transfer',
    number: '06',
    title: 'Documentation & Transfer Assistance',
    description:
      'End-to-end assistance with vehicle paperwork and ownership transfer formalities where applicable for a smooth, properly documented handover.',
    ctaLabel: 'Enquire Now',
    actionType: 'whatsapp',
    target: '',
    whatsappMessage:
      'Hello Singh Car Bazar, I have a query regarding vehicle documentation and ownership transfer assistance.',
  },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildVehicleWhatsAppMessage(vehicleName: string, mode: 'enquire' | 'test-drive' = 'enquire'): string {
  if (mode === 'test-drive') {
    return `Hello Singh Car Bazar, I would like to request a test drive or showroom viewing for the ${vehicleName}. Please share available timings.`;
  }
  return `Hello Singh Car Bazar, I am interested in enquiring about the ${vehicleName} listed on your website. Please share more details and current availability.`;
}
