import { Suspense } from 'react';
import type { Metadata } from 'next';
import { PackagesListing } from '@/components/packages/PackagesListing';
import { SHOW_PRICES } from '@/utils/pricing';

export const metadata: Metadata = {
  title: 'Holidays & Packages',
  description: SHOW_PRICES
    ? 'Explore curated travel packages by High Trip Holidays. Transparent prices, guaranteed validity dates, and inspected luxury accommodations.'
    : 'Explore curated travel packages by High Trip Holidays. Bespoke pricing on request, verified departure dates, and inspected luxury accommodations.',
  alternates: {
    canonical: '/packages',
  },
};

export default function PackagesPage() {
  return (
    <Suspense
      fallback={
        <div className="py-24 text-center text-sand font-mono text-xs">
          Loading holiday packages...
        </div>
      }
    >
      <PackagesListing />
    </Suspense>
  );
}
