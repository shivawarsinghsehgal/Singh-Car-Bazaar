import { ASSETS } from './assets';

/**
 * SINGH CAR BAZAR — HAPPY CUSTOMERS & VERIFIED GOOGLE REVIEWS DATA
 * ---------------------------------------------------------------------------
 * Authentic customer delivery photographs from Singh Car Bazar, Jalandhar.
 * Do NOT add fabricated reviews, names, ratings, or counts.
 * Genuine public reviews remain linked directly to https://maps.app.goo.gl/awfLmUhx4Dn5RKWb6.
 */

export interface HappyCustomerDelivery {
  id: string;
  image: string;
  vehicleLabel: string;
  tag: string;
  caption: string;
  alt: string;
}

export const HAPPY_CUSTOMER_DELIVERIES: HappyCustomerDelivery[] = [
  {
    id: 'delivery-toyota-fortuner-evening',
    image: ASSETS.happyCustomers[0],
    vehicleLabel: 'Toyota SUV Handover',
    tag: 'Family Delivery',
    caption: 'Evening key handover ceremony with happy buyers at our Jalandhar showroom.',
    alt: 'Happy family receiving the ceremonial Singh Car Bazar key for their white Toyota SUV',
  },
  {
    id: 'delivery-mahindra-thar',
    image: ASSETS.happyCustomers[1],
    vehicleLabel: 'Mahindra Thar Delivery',
    tag: 'Showroom Handover',
    caption: 'Delivering a black Mahindra Thar outside Singh Car Bazar on Grand Trunk Road.',
    alt: 'Happy customers receiving keys to their black Mahindra Thar outside Singh Car Bazar',
  },
  {
    id: 'delivery-mahindra-scorpio',
    image: ASSETS.happyCustomers[2],
    vehicleLabel: 'Mahindra Scorpio Delivery',
    tag: 'Happy Buyers',
    caption: 'Key handover celebration for a white Mahindra Scorpio at our Jalandhar showroom.',
    alt: 'Happy buyers holding the Singh Car Bazar key in front of their white Mahindra Scorpio',
  },
  {
    id: 'delivery-toyota-fortuner-day',
    image: ASSETS.happyCustomers[3],
    vehicleLabel: 'Toyota Fortuner Delivery',
    tag: 'Trusted Legacy',
    caption: 'A proud family taking delivery of their white Toyota Fortuner from Singh Car Bazar.',
    alt: 'Family celebrating the delivery of their white Toyota Fortuner at Singh Car Bazar',
  },
  {
    id: 'delivery-toyota-innova',
    image: ASSETS.happyCustomers[4],
    vehicleLabel: 'Toyota Innova Crysta Delivery',
    tag: 'Showroom Handover',
    caption: 'Handing over a silver Toyota Innova Crysta to happy customers in Jalandhar.',
    alt: 'Happy customers posing with the Singh Car Bazar key in front of their silver Toyota Innova',
  },
  {
    id: 'delivery-hyundai-creta',
    image: ASSETS.happyCustomers[5],
    vehicleLabel: 'Hyundai Creta Delivery',
    tag: 'Happy Buyers',
    caption: 'Another memorable showroom handover of a grey Hyundai Creta at Singh Car Bazar.',
    alt: 'Happy customers celebrating the delivery of their grey Hyundai Creta outside Singh Car Bazar',
  },
];

export interface VerifiedReview {
  id: string;
  authorName: string;
  dateLabel: string;
  quote: string;
  sourceUrl: string;
}

export const VERIFIED_GOOGLE_REVIEWS: VerifiedReview[] = [];
