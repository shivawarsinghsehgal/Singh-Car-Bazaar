/**
 * SINGH CAR BAZAR — PHOTO GALLERY DATA
 * ---------------------------------------------------------------------------
 * Replace or append entries with showroom and vehicle delivery photographs
 * as they are supplied.
 */

import { ASSETS } from './assets';

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  category: 'Showroom Gallery' | 'Studio Showcase' | 'Brand Identity';
  isOfficialAsset?: boolean;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gallery-luxury-showroom',
    src: ASSETS.luxuryShowroom,
    alt: 'Modern luxury car showroom featuring a Range Rover, Land Rover Defender, Toyota Land Cruiser, and Mercedes-Benz lineup',
    title: 'Flagship Luxury Showroom Lineup',
    caption: 'Range Rover, Land Rover Defender, Toyota Land Cruiser, and Mercedes-Benz flagship collection.',
    category: 'Showroom Gallery',
  },
  {
    id: 'gallery-fortuner',
    src: ASSETS.fortuner,
    alt: 'Pearl white Toyota Fortuner photographed in a neutral stone studio',
    title: 'Toyota Fortuner',
    caption: 'Featured full-size SUV — enquire directly for confirmed showroom stock.',
    category: 'Studio Showcase',
  },
  {
    id: 'gallery-thar',
    src: ASSETS.thar,
    alt: 'Obsidian black Mahindra Thar photographed in a neutral stone studio',
    title: 'Mahindra Thar',
    caption: 'Featured lifestyle 4x4 SUV — enquire directly for confirmed showroom stock.',
    category: 'Studio Showcase',
  },
  {
    id: 'gallery-scorpion',
    src: ASSETS.scorpioN,
    alt: 'Midnight blue Mahindra Scorpio-N photographed in a neutral stone studio',
    title: 'Mahindra Scorpio-N',
    caption: 'Featured executive SUV — enquire directly for confirmed showroom stock.',
    category: 'Studio Showcase',
  },
  {
    id: 'gallery-creta',
    src: ASSETS.creta,
    alt: 'Metallic silver Hyundai Creta photographed in a neutral stone studio',
    title: 'Hyundai Creta',
    caption: 'Featured contemporary urban SUV — enquire directly for confirmed showroom stock.',
    category: 'Studio Showcase',
  },
  {
    id: 'gallery-emblem',
    src: ASSETS.logo,
    alt: 'Official Singh Car Bazar emblem — Since 1993',
    title: 'Singh Car Bazar — Est. 1993',
    caption: 'Official dealership identity serving Jalandhar and Punjab for over three decades.',
    category: 'Brand Identity',
    isOfficialAsset: true,
  },
];
