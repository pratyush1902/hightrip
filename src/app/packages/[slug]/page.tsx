import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Image from 'next/image';
import { travelPackages } from '@/data/packages';
import { PackageDetailHero } from '@/components/packages/PackageDetailHero';
import { ItineraryTimeline } from '@/components/packages/ItineraryTimeline';
import { InclusionsExclusions } from '@/components/packages/InclusionsExclusions';
import { PackageInquiryCard } from '@/components/packages/PackageInquiryCard';
import { RelatedPackages } from '@/components/packages/RelatedPackages';
import { Check, Calendar, Backpack, Info } from 'lucide-react';

export async function generateStaticParams() {
  return (travelPackages || [])
    .filter((pkg) => Boolean(pkg && pkg.slug))
    .map((pkg) => ({
      slug: String(pkg.slug),
    }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pkg = travelPackages.find((p) => p.slug === slug);
  if (!pkg) return { title: 'Package Not Found' };

  return {
    title: `${pkg.title} | High Trip Holidays`,
    description: pkg.overview,
    alternates: {
      canonical: `/packages/${slug}`,
    },
    openGraph: {
      title: `${pkg.title} · High Trip Holidays`,
      description: pkg.tagline,
      url: `/packages/${slug}`,
      images: [{ url: pkg.heroImage }],
    },
  };
}

export default async function PackageDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pkg = travelPackages.find((p) => p.slug === slug);

  if (!pkg) {
    notFound();
  }

  return (
    <div className="bg-obsidian min-h-screen text-parchment">
      {/* 1. Panoramic Detail Header */}
      <PackageDetailHero pkg={pkg} />

      {/* 2. Main Content Layout (Left: Itinerary & Specs, Right: Sticky Inquiry Card) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Itinerary, Story, Inclusions */}
          <div className="lg:col-span-8 space-y-12">
            {/* Overview Section */}
            <div className="space-y-4">
              <span className="font-mono text-xs uppercase tracking-widest text-bronze-light block">
                The Expedition Overview
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-parchment">
                The Narrative of the Journey
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed font-light">
                {pkg.overview}
              </p>
            </div>

            {/* Key Highlights Grid */}
            <div className="bg-obsidian-surface border border-obsidian-border rounded-2xl p-6 sm:p-8 space-y-4">
              <h3 className="font-serif text-xl text-parchment">Signature Highlights</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-sand/90 font-light">
                {pkg.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-bronze flex-shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Photo Gallery Grid */}
            {pkg.gallery && pkg.gallery.length > 0 && (
              <div className="space-y-4">
                <span className="font-mono text-xs uppercase tracking-widest text-bronze-light block">
                  Perspectives & Atmosphere
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {pkg.gallery.map((imgUrl, i) => (
                    <div
                      key={i}
                      className="relative aspect-[4/3] rounded-xl overflow-hidden bg-obsidian-surface border border-obsidian-border"
                    >
                      <Image
                        src={imgUrl}
                        alt={`${pkg.title} scenery ${i + 1}`}
                        fill
                        sizes="(max-width: 640px) 100vw, 33vw"
                        className="object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Day-by-Day Interactive Itinerary */}
            <ItineraryTimeline itinerary={pkg.itinerary} />

            {/* Inclusions and Exclusions side-by-side */}
            <InclusionsExclusions
              inclusions={pkg.inclusions}
              exclusions={pkg.exclusions}
            />

            {/* Scheduled Fixed Departure Dates */}
            {pkg.departureDates && pkg.departureDates.length > 0 && (
              <div className="bg-obsidian-surface border border-obsidian-border rounded-2xl p-6 sm:p-8 space-y-4">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-obsidian-border">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-bronze" />
                    <h3 className="font-serif text-xl text-parchment">
                      Scheduled Departure Dates ({pkg.departureDates.length} Batches)
                    </h3>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {pkg.departureDates.map((dateStr, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 rounded-lg bg-obsidian border border-obsidian-border text-xs font-mono text-sand"
                    >
                      {dateStr}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Things to Carry */}
            {pkg.thingsToCarry && pkg.thingsToCarry.length > 0 && (
              <div className="bg-obsidian-surface border border-obsidian-border rounded-2xl p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-2 pb-3 border-b border-obsidian-border">
                  <Backpack className="w-4 h-4 text-bronze" />
                  <h3 className="font-serif text-xl text-parchment">Things to Carry</h3>
                </div>
                <ul className="space-y-2.5 text-xs sm:text-sm text-sand/90 font-light">
                  {pkg.thingsToCarry.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-bronze flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Important Notes */}
            {pkg.notes && pkg.notes.length > 0 && (
              <div className="bg-obsidian-surface border border-obsidian-border rounded-2xl p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-2 pb-3 border-b border-obsidian-border">
                  <Info className="w-4 h-4 text-bronze" />
                  <h3 className="font-serif text-xl text-parchment">Important Notes &amp; Riding Guidelines</h3>
                </div>
                <ul className="space-y-2.5 text-xs sm:text-sm text-muted-foreground font-light">
                  {pkg.notes.map((note, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="font-mono text-[11px] text-bronze font-bold mt-0.5 flex-shrink-0">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right Column: Sticky Reservation & Inquiry Card */}
          <div className="lg:col-span-4">
            <PackageInquiryCard pkg={pkg} />
          </div>
        </div>

        {/* 3. Related Escapes */}
        <RelatedPackages currentSlug={pkg.slug} />
      </div>
    </div>
  );
}
