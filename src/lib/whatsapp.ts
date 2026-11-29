/**
 * WhatsApp helpers. wa.me only accepts the full international number as plain digits
 * (no "+", spaces, dashes or a local leading zero), so the number typed in brand.ts is
 * normalised once, and a value that still isn't a phone number turns the WhatsApp links
 * off instead of rendering a broken one.
 */

/**
 * "050-123-4567", "+972 50 123 4567", "00972501234567", "972-050-1234567" → "972501234567".
 * Returns "" for anything that isn't a plausible international number.
 */
export function normalizeWhatsAppNumber(input: string): string {
  let digits = input.replace(/\D/g, '');
  if (digits.startsWith('00')) digits = digits.slice(2);
  // Israeli local format (0 + 8–9 digits, e.g. 050-1234567) → country code 972.
  if (/^0\d{8,9}$/.test(digits)) digits = `972${digits.slice(1)}`;
  // A local zero kept after the country code (+972 050…) breaks wa.me links.
  if (/^9720\d{8,9}$/.test(digits)) digits = `972${digits.slice(4)}`;
  return /^[1-9]\d{7,14}$/.test(digits) ? digits : '';
}

/** https://wa.me/<number>?text=<message>, or "" when no number is configured. */
export function whatsappHref(number: string, message?: string): string {
  if (!number) return '';
  return `https://wa.me/${number}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
}

/** tel:+<number> for click-to-call (same international digits), or "" when no number is configured. */
export function telHref(number: string): string {
  return number ? `tel:+${number}` : '';
}
