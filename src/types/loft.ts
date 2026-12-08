export type Language = 'en' | 'ta';

export type PigeonCategory = 'racing' | 'fancy';
export type PigeonStatus = 'available' | 'sold';

export interface PigeonListing {
  id: string;
  nameEn: string;
  nameTa: string;
  breedEn: string;
  breedTa: string;
  category: PigeonCategory;
  ageEn: string;
  ageTa: string;
  priceLkr: number;
  descriptionEn: string;
  descriptionTa: string;
  status: PigeonStatus;
  photoUrl: string;
  ringNumber?: string;
  plumageColor?: string;
  isDemo: boolean;
  createdBy?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface SiteContent {
  heroTitleEn: string;
  heroTitleTa: string;
  heroSubtitleEn: string;
  heroSubtitleTa: string;
  heroTaglineEn: string;
  heroTaglineTa: string;
  aboutTitleEn: string;
  aboutTitleTa: string;
  aboutBodyEn: string;
  aboutBodyTa: string;
  racingIntroEn: string;
  racingIntroTa: string;
  fancyIntroEn: string;
  fancyIntroTa: string;
  ownerName: string;
  phone: string;
  whatsappNumber: string;
  locationEn: string;
  locationTa: string;
  announcementEn?: string;
  announcementTa?: string;
  updatedBy?: string;
  updatedAt?: unknown;
}

export interface BreedGuideItem {
  id: string;
  category: PigeonCategory;
  nameEn: string;
  nameTa: string;
  originEn: string;
  originTa: string;
  specialtyEn: string;
  specialtyTa: string;
  plumageEn: string;
  plumageTa: string;
  filterKey: string;
  image?: string;
}

/**
 * Volumetric field boundaries synchronized verbatim with firebase-blueprint.json
 */
export const PIGEON_FIELD_LIMITS = {
  nameEn: 120,
  nameTa: 160,
  breedEn: 100,
  breedTa: 140,
  ageEn: 60,
  ageTa: 80,
  priceLkrMax: 10000000,
  descriptionEn: 1200,
  descriptionTa: 1600,
  photoUrl: 2048,
  ringNumber: 40,
  plumageColor: 80,
} as const;

export const SITE_CONTENT_LIMITS = {
  heroTitleEn: 140,
  heroTitleTa: 200,
  heroSubtitleEn: 200,
  heroSubtitleTa: 260,
  heroTaglineEn: 400,
  heroTaglineTa: 500,
  aboutTitleEn: 160,
  aboutTitleTa: 220,
  aboutBodyEn: 2000,
  aboutBodyTa: 2500,
  racingIntroEn: 800,
  racingIntroTa: 1000,
  fancyIntroEn: 800,
  fancyIntroTa: 1000,
  ownerName: 100,
  phone: 24,
  whatsappNumber: 24,
  locationEn: 160,
  locationTa: 200,
  announcementEn: 240,
  announcementTa: 300,
} as const;

export function sanitizeField(value: string, maxLen: number): string {
  return value.trim().slice(0, maxLen);
}

export function formatLkr(amount: number): string {
  return `LKR ${new Intl.NumberFormat('en-LK').format(Math.max(0, Math.round(amount)))}`;
}

export const OWNER_WHATSAPP_DISPLAY = '+94770108615';
export const OWNER_WHATSAPP_URL = 'https://wa.me/94770108615';

export function buildWhatsAppUrl(message?: string): string {
  if (!message || !message.trim()) {
    return OWNER_WHATSAPP_URL;
  }
  return `${OWNER_WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}
