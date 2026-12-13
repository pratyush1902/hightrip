import { Suspense } from 'react';
import type { Metadata } from 'next';
import { FixedDeparturesListing } from '@/components/fixed-departures/FixedDeparturesListing';
import { SHOW_PRICES, SHOW_FIXED_DEPARTURE_PRICES } from '@/utils/pricing';

export const metadata: Metadata = {
  title: 'Fixed departure group tours | High Trip Holidays',
  description:
    SHOW_PRICES || SHOW_FIXED_DEPARTURE_PRICES
      ? 'Group tours on set dates to Vietnam, Thailand, and Singapore with High Trip Holidays, with the published departure dates and prices per person.'
      : 'Group tours on set dates to Vietnam, Thailand, and Singapore with High Trip Holidays, with published departure dates and bespoke pricing on request.',
  alternates: {
    canonical: '/fixed-departures',
  },
  openGraph: {
    title: 'Fixed departure group tours | High Trip Holidays',
    description:
      SHOW_PRICES || SHOW_FIXED_DEPARTURE_PRICES
        ? 'Group tours on set dates to Vietnam, Thailand, and Singapore with High Trip Holidays, with the published departure dates and prices per person.'
        : 'Group tours on set dates to Vietnam, Thailand, and Singapore with High Trip Holidays, with published departure dates and bespoke pricing on request.',
    type: 'website',
  },
};

export default function FixedDeparturesPage() {
  return (
    <Suspense
      fallback={
        <div className="py-24 text-center text-sand font-mono text-xs">
          Loading fixed departures...
        </div>
      }
    >
      <FixedDeparturesListing />
    </Suspense>
  );
}
