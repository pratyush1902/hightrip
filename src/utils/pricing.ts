/**
 * Central Pricing Utility for HighTrip Holidays
 * - SHOW_PRICES controls regular custom packages and destination starting prices.
 * - SHOW_FIXED_DEPARTURE_PRICES controls group fixed-departure packages.
 */

export const SHOW_PRICES = false;
export const SHOW_FIXED_DEPARTURE_PRICES = true;

export type PackageType = 'international' | 'india' | 'fixed-departure';

export function shouldShowPackagePrice(packageType?: PackageType): boolean {
  if (SHOW_PRICES) return true;
  return SHOW_FIXED_DEPARTURE_PRICES && packageType === 'fixed-departure';
}

export function formatPriceDisplay(
  priceInr?: number,
  options: {
    fallbackText?: string;
    prefix?: string;
    suffix?: string;
    packageType?: PackageType;
  } = {}
): string {
  const {
    fallbackText = 'Price On Request',
    prefix = 'Starting from ',
    suffix = '',
    packageType,
  } = options;

  const isVisible = packageType ? shouldShowPackagePrice(packageType) : SHOW_PRICES;

  if (!isVisible || typeof priceInr !== 'number' || isNaN(priceInr)) {
    return fallbackText;
  }

  return `${prefix}₹${priceInr.toLocaleString('en-IN')}${suffix}`;
}
