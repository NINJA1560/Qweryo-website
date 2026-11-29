import { brand } from '@/config/brand';

const numberFormatter = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });

/** 10000 → "10,000" (Western digits, as used in Hebrew pricing). */
export function formatNumber(value: number): string {
  return numberFormatter.format(value);
}

/** 10000 → "10,000 ₪" */
export function formatILS(value: number): string {
  return `${formatNumber(value)} ₪`;
}

/** "QWER Control" joined with a no-break space, for use inside running Hebrew text. */
export const productNameNoBreak = brand.productName.replace(/ /g, '\u00A0');

/** The QWER Control threshold, formatted once for copy: "10,000 ₪". */
export const qwerControlThreshold = formatILS(brand.qwerControlMinPrice);
