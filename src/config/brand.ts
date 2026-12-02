/**
 * QWERYO brand source of truth.
 * Every component reads names, slogan, colors and the QWER Control rule from here.
 */
import { normalizeWhatsAppNumber } from '@/lib/whatsapp';

export interface BrandColors {
  /** Cerulean Blue — outer arc of the Q emblem. */
  blue: string;
  /** Solar Gold — inner ring + connector node. */
  gold: string;
  /** Emerald Green — diagonal tail. */
  green: string;
}

export interface ContactConfig {
  /**
   * Business inbox for the project inquiry form. When set, submitting the form
   * also opens a pre-filled email to this address. Leave empty to only show
   * the in-page confirmation.
   */
  email: string;
  /**
   * WhatsApp number, already normalised to international digits (see `whatsappNumber`).
   * When set it takes priority over email and opens a pre-filled WhatsApp chat.
   */
  whatsapp: string;
  /** The same number as shown on the page (local format); links use the international digits. */
  phone: string;
}

export interface BrandAssets {
  /**
   * Optional logo override served from /public/brand (e.g. "/brand/qweryo-logo.svg").
   * The inline SVG emblem is always used as the fallback, so a missing file never
   * shows a broken image on Vercel previews.
   */
  logoSrc?: string;
}

export interface FounderConfig {
  nameHe: string;
  nameEn: string;
  roleHe: string;
  roleEn: string;
  /**
   * Transparent cut-out portrait served from /public (PNG fallback + WebP).
   * If the files are missing, a branded fallback renders instead.
   */
  portraitSrc: string;
  portraitWebp: string;
  portraitWidth: number;
  portraitHeight: number;
  /** Small round face crop from the same photo; falls back to his initial if missing. */
  avatarSrc: string;
}

export interface BrandConfig {
  brandNameHe: string;
  brandNameEn: string;
  slogan: string;
  /** One-line positioning used in meta copy and the founder section. */
  mission: string;
  colors: BrandColors;
  /** QWER Control is included for every website project from this price (₪). */
  qwerControlMinPrice: number;
  productName: string;
  founder: FounderConfig;
  contact: ContactConfig;
  assets: BrandAssets;
}

/**
 * QWERYO's phone / WhatsApp number, written the way people read it. Any usual format works
 * ("058-595-4005", "+972 58-595-4005", "972585954005"): it is normalised to the digits wa.me and
 * tel: links need, and a value that isn't a valid number is ignored rather than producing a broken link.
 * Powers the WhatsApp buttons (contact card, savings calculator), the inquiry form and the call links.
 * Leave empty to hide them; the WhatsApp button then focuses the phone field instead.
 */
const PHONE = '058-595-4005';
export const whatsappNumber = normalizeWhatsAppNumber(PHONE);

export const brand: BrandConfig = {
  brandNameHe: 'קווריו',
  brandNameEn: 'QWERYO',
  slogan: 'תחשוב קדימה, תחשוב קווריו.',
  mission: 'אתרים ואפליקציות ברמה של חברות הייטק, ישירות מהמפתח ובלי לשלם על משרדים מנופחים.',
  colors: { blue: '#2B88D8', gold: '#F2CA38', green: '#5AC15A' },
  qwerControlMinPrice: 10000,
  productName: 'QWER Control',
  founder: {
    nameHe: 'אברהם רוקני',
    nameEn: 'Avraham Rokni',
    roleHe: 'מייסד ומפתח ראשי',
    roleEn: 'Founder & Lead Developer',
    portraitSrc: '/images/founder.png',
    portraitWebp: '/images/founder.webp',
    portraitWidth: 1110,
    portraitHeight: 1147,
    avatarSrc: '/images/founder-avatar.webp',
  },
  contact: { email: 'qweryo156dev@gmail.com', whatsapp: whatsappNumber, phone: whatsappNumber ? PHONE : '' },
  assets: {},
};

export type BrandColorKey = keyof BrandColors;
