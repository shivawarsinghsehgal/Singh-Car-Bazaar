/**
 * SINGH CAR BAZAR — STATIC DEALERSHIP DATA & FORMATTERS
 * Pure Vanilla JavaScript — Zero Framework Dependencies
 */
(function (global) {
  'use strict';

  var BUSINESS = {
    name: 'Singh Car Bazar',
    establishedYear: 1993,
    experienceLabel: '33+ Years',
    tagline: 'A Legacy of Trust. A Standard of Excellence.',
    locationShort: 'Jalandhar, India',
    addressSingleLine:
      '10, Grand Trunk Road, Near Desh Bhagat Hall, BMC Chowk, Civil Line, Jalandhar, Punjab 144001, India',
    phoneDisplay: '+91 8303100001',
    phoneHref: 'tel:+918303100001',
    whatsappNumber: '918303100001',
    instagramHandle: '@singh_car_bazar_official',
    instagramUrl: 'https://www.instagram.com/singh_car_bazar_official/',
    googleMapsUrl: 'https://maps.app.goo.gl/awfLmUhx4Dn5RKWb6',
    openingHoursDays: 'Monday – Sunday',
    openingHoursTime: '9:30 AM – 8:00 PM',
  };

  var SECTION_CHAPTERS = [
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

  var INVENTORY_VEHICLES = [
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
      images: ['./assets/images/featured-fortuner.jpg', './assets/images/showroom-suv.jpg'],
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
      images: ['./assets/images/featured-thar.jpg'],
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
      images: ['./assets/images/featured-scorpion.jpg'],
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
      images: ['./assets/images/featured-creta.jpg'],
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
      images: ['./assets/images/featured-fortuner.jpg'],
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

  var HAPPY_CUSTOMERS = [
    {
      id: 'delivery-toyota-fortuner-evening',
      src: './assets/customers/customer-toyota-suv-evening.png',
      title: 'Toyota SUV Handover',
      category: 'Happy Customers',
      caption: 'Evening key handover ceremony with happy buyers at our Jalandhar showroom.',
      alt: 'Happy family receiving the ceremonial Singh Car Bazar key for their white Toyota SUV',
    },
    {
      id: 'delivery-mahindra-thar',
      src: './assets/customers/customer-mahindra-thar.png',
      title: 'Mahindra Thar Delivery',
      category: 'Happy Customers',
      caption: 'Delivering a black Mahindra Thar outside Singh Car Bazar on Grand Trunk Road.',
      alt: 'Happy customers receiving keys to their black Mahindra Thar outside Singh Car Bazar',
    },
    {
      id: 'delivery-mahindra-scorpio',
      src: './assets/customers/customer-mahindra-scorpio.png',
      title: 'Mahindra Scorpio Delivery',
      category: 'Happy Customers',
      caption: 'Key handover celebration for a white Mahindra Scorpio at our Jalandhar showroom.',
      alt: 'Happy buyers holding the Singh Car Bazar key in front of their white Mahindra Scorpio',
    },
    {
      id: 'delivery-toyota-fortuner-day',
      src: './assets/customers/customer-toyota-fortuner.png',
      title: 'Toyota Fortuner Delivery',
      category: 'Happy Customers',
      caption: 'A proud family taking delivery of their white Toyota Fortuner from Singh Car Bazar.',
      alt: 'Family celebrating the delivery of their white Toyota Fortuner at Singh Car Bazar',
    },
    {
      id: 'delivery-toyota-innova',
      src: './assets/customers/customer-toyota-innova.png',
      title: 'Toyota Innova Crysta Delivery',
      category: 'Happy Customers',
      caption: 'Handing over a silver Toyota Innova Crysta to happy customers in Jalandhar.',
      alt: 'Happy customers posing with the Singh Car Bazar key in front of their silver Toyota Innova',
    },
    {
      id: 'delivery-hyundai-creta',
      src: './assets/customers/customer-hyundai-creta.png',
      title: 'Hyundai Creta Delivery',
      category: 'Happy Customers',
      caption: 'Another memorable showroom handover of a grey Hyundai Creta at Singh Car Bazar.',
      alt: 'Happy customers celebrating the delivery of their grey Hyundai Creta outside Singh Car Bazar',
    },
  ];

  var GALLERY_ITEMS = [
    {
      id: 'gallery-luxury-showroom',
      src: './assets/images/luxury-showroom.jpg',
      alt: 'Modern luxury car showroom featuring a Range Rover, Land Rover Defender, Toyota Land Cruiser, and Mercedes-Benz lineup',
      title: 'Flagship Luxury Showroom Lineup',
      caption:
        'Range Rover, Land Rover Defender, Toyota Land Cruiser, and Mercedes-Benz flagship collection.',
      category: 'Showroom Gallery',
    },
    {
      id: 'gallery-fortuner',
      src: './assets/images/featured-fortuner.jpg',
      alt: 'Pearl white Toyota Fortuner photographed in a neutral stone studio',
      title: 'Toyota Fortuner',
      caption: 'Featured full-size SUV — enquire directly for confirmed showroom stock.',
      category: 'Studio Showcase',
    },
    {
      id: 'gallery-thar',
      src: './assets/images/featured-thar.jpg',
      alt: 'Obsidian black Mahindra Thar photographed in a neutral stone studio',
      title: 'Mahindra Thar',
      caption: 'Featured lifestyle 4x4 SUV — enquire directly for confirmed showroom stock.',
      category: 'Studio Showcase',
    },
    {
      id: 'gallery-scorpion',
      src: './assets/images/featured-scorpion.jpg',
      alt: 'Midnight blue Mahindra Scorpio-N photographed in a neutral stone studio',
      title: 'Mahindra Scorpio-N',
      caption: 'Featured executive SUV — enquire directly for confirmed showroom stock.',
      category: 'Studio Showcase',
    },
    {
      id: 'gallery-creta',
      src: './assets/images/featured-creta.jpg',
      alt: 'Metallic silver Hyundai Creta photographed in a neutral stone studio',
      title: 'Hyundai Creta',
      caption: 'Featured contemporary urban SUV — enquire directly for confirmed showroom stock.',
      category: 'Studio Showcase',
    },
    {
      id: 'gallery-emblem',
      src: './assets/images/logo.jpg',
      alt: 'Official Singh Car Bazar emblem — Since 1993',
      title: 'Singh Car Bazar — Est. 1993',
      caption:
        'Official dealership identity serving Jalandhar and Punjab for over three decades.',
      category: 'Brand Identity',
    },
  ];

  function buildWhatsAppUrl(message) {
    return (
      'https://wa.me/' + BUSINESS.whatsappNumber + '?text=' + encodeURIComponent(message)
    );
  }

  function buildVehicleWhatsAppMessage(vehicleName, mode) {
    if (mode === 'test-drive') {
      return (
        'Hello Singh Car Bazar, I would like to request a test drive or showroom viewing for the ' +
        vehicleName +
        '. Please share available timings.'
      );
    }
    return (
      'Hello Singh Car Bazar, I am interested in enquiring about the ' +
      vehicleName +
      ' listed on your website. Please share more details and current availability.'
    );
  }

  function formatIndianPrice(amountInr) {
    if (amountInr >= 100000) {
      var lakhs = amountInr / 100000;
      var formatted = Number.isInteger(lakhs)
        ? lakhs.toFixed(0)
        : lakhs.toFixed(2).replace(/0$/, '');
      return '₹ ' + formatted + ' Lakh';
    }
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amountInr);
  }

  function formatKilometres(km) {
    return new Intl.NumberFormat('en-IN').format(km) + ' km';
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  global.SCB = global.SCB || {};
  global.SCB.BUSINESS = BUSINESS;
  global.SCB.SECTION_CHAPTERS = SECTION_CHAPTERS;
  global.SCB.INVENTORY_VEHICLES = INVENTORY_VEHICLES;
  global.SCB.HAPPY_CUSTOMERS = HAPPY_CUSTOMERS;
  global.SCB.GALLERY_ITEMS = GALLERY_ITEMS;
  global.SCB.buildWhatsAppUrl = buildWhatsAppUrl;
  global.SCB.buildVehicleWhatsAppMessage = buildVehicleWhatsAppMessage;
  global.SCB.formatIndianPrice = formatIndianPrice;
  global.SCB.formatKilometres = formatKilometres;
  global.SCB.escapeHtml = escapeHtml;
})(window);
