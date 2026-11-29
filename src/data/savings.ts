/**
 * Savings calculator & quote-breaker banner — single source for the numbers.
 *
 * QWERYO's price = agency quote × (1 − SAVINGS_RATE). Results at or above
 * brand.qwerControlMinPrice (10,000 ₪) unlock the QWER Control gift.
 */
import { brand } from '@/config/brand';
import { plansFor, planStartPrice, type Plan, type PricingMode } from './pricing';

export const SAVINGS_RATE = 0.25;

/** DOM id of the calculator surface (the banner CTA scrolls to and focuses it). */
export const SAVINGS_CALCULATOR_ID = 'savings-calculator';

export const SLIDER = { min: 4000, max: 60000, step: 500 } as const;
/** Bounds for the free-typed quote (users may paste quotes outside the slider range). */
export const INPUT_BOUNDS = { min: 1000, max: 999500 } as const;

export type SavingsProjectType = 'branding' | 'store' | 'mobileApp' | 'system';

export interface SavingsProjectOption {
  value: SavingsProjectType;
  label: string;
  /** Realistic average agency quote in Israel for this kind of project (₪). */
  agencyBaseline: number;
  /** Which pricing mode the inquiry form should open in. */
  mode: PricingMode;
}

export const savingsProjectOptions: readonly SavingsProjectOption[] = [
  { value: 'branding', label: 'אתר תדמית', agencyBaseline: 12000, mode: 'websites' },
  { value: 'store', label: 'חנות אונליין', agencyBaseline: 20000, mode: 'websites' },
  { value: 'mobileApp', label: 'אפליקציית מובייל', agencyBaseline: 28000, mode: 'software' },
  { value: 'system', label: 'מערכת ניהול / תוכנה', agencyBaseline: 24000, mode: 'software' },
];

/** Example shown in the quote-breaker banner's comparison capsule. */
export const BANNER_MARKET_QUOTE = 20000;

export interface SavingsResult {
  agencyPrice: number;
  qweryoPrice: number;
  savedAmount: number;
  savingsPercent: number;
  includesQwerControl: boolean;
}

export function computeSavings(agencyPrice: number): SavingsResult {
  const qweryoPrice = Math.round(agencyPrice * (1 - SAVINGS_RATE));
  return {
    agencyPrice,
    qweryoPrice,
    savedAmount: agencyPrice - qweryoPrice,
    savingsPercent: Math.round(SAVINGS_RATE * 100),
    includesQwerControl: qweryoPrice >= brand.qwerControlMinPrice,
  };
}

/** The plan in `mode` that best matches an estimated price (highest starting price ≤ estimate). */
export function suggestPlan(mode: PricingMode, estimate: number): Plan | undefined {
  const candidates = [...plansFor(mode)].sort((a, b) => planStartPrice(a.price) - planStartPrice(b.price));
  let match = candidates[0];
  for (const plan of candidates) {
    if (planStartPrice(plan.price) <= estimate) match = plan;
  }
  return match;
}

export function clampQuote(value: number): number {
  return Math.min(INPUT_BOUNDS.max, Math.max(INPUT_BOUNDS.min, Math.round(value)));
}
