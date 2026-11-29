/**
 * QWERYO brand source of truth.
 * Every component reads names, slogan, colors and the QWER Control rule from here.
 */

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
   * WhatsApp number in international format, digits only (e.g. "9725XXXXXXXX").
   * When set it takes priority over email and opens a pre-filled WhatsApp chat.
   */
  whatsapp: string;
}

export interface BrandAssets {
  /**
   * Optional logo override served from /public/brand (e.g. "/brand/qweryo-logo.svg").
   * The inline SVG emblem is always used as the fallback, so a missing file never
   * shows a broken image on Vercel previews.
   */
  logoSrc?: string;
}

export interface BrandConfig {
  brandNameHe: string;
  brandNameEn: string;
  slogan: string;
  colors: BrandColors;
  /** QWER Control is included for every website project from this price (₪). */
  qwerControlMinPrice: number;
  productName: string;
  contact: ContactConfig;
  assets: BrandAssets;
}

export const brand: BrandConfig = {
  brandNameHe: 'קווריו',
  brandNameEn: 'QWERYO',
  slogan: 'תחשוב קדימה, תחשוב קווריו.',
  colors: { blue: '#2B88D8', gold: '#F2CA38', green: '#5AC15A' },
  qwerControlMinPrice: 10000,
  productName: 'QWER Control',
  contact: { email: '', whatsapp: '' },
  assets: {},
};

export type BrandColorKey = keyof BrandColors;
