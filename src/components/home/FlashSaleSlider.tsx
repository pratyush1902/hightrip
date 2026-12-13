'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Check,
  Calendar,
  ArrowUpRight,
  Users,
  ShieldCheck,
  Plane,
} from 'lucide-react';
import { InquiryModal } from '@/components/common/InquiryModal';
import { travelPackages } from '@/data/packages';
import { destinations } from '@/data/destinations';
import { shouldShowPackagePrice, formatPriceDisplay, SHOW_PRICES, SHOW_FIXED_DEPARTURE_PRICES } from '@/utils/pricing';

const destinationAirports = new Map(destinations.map((d) => [d.slug, d.airportCode]));

// Show fixed departures in newest-added-first order so newly launched group trips lead the edit.
const fixedDepartureOffers = [...travelPackages]
  .reverse()
  .filter((pkg) => pkg.type === 'fixed-departure');

export function FlashSaleSlider() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeInquiry, setActiveInquiry] = useState<{ title: string; destination: string } | null>(null);

  // Live Countdown Timer (Simulated active flash window)
  const [timeLeft, setTimeLeft] = useState({
    days: 1,
    hours: 18,
    minutes: 36,
    seconds: 45,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: 59, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return { days: 2, hours: 14, minutes: 30, seconds: 0 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Update arrow states based on scroll position
  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, []);

  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const cardWidth = 560;
      const amount = direction === 'left' ? -cardWidth : cardWidth;
      scrollRef.current.scrollBy({ left: amount, behavior: 'smooth' });
    }
  };

  return (
    <section className="relative py-24 sm:py-32 bg-[#0c0808] text-[#fbf9f5] border-y border-[#2a1313] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header with Dim-to-Bright Red Pill & Countdown */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="max-w-3xl">
            {/* Crisp Dim-to-Bright Red Flash Banner Pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-xs font-mono font-bold tracking-wider uppercase mb-5 border dim-bright-red">
              <span className="relative flex h-2.5 w-2.5">
                <span className="beacon-pulse inline-flex h-full w-full rounded-full bg-red-400"></span>
              </span>
              <span>The High Trip Edit</span>
              <span className="opacity-40">•</span>
              <span>Fixed Departures</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white tracking-tight leading-tight">
              Exceptional Journeys.{' '}
              <br />
              <span className="inline-block italic font-light text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-rose-400 to-red-500 pr-3 pb-1">
                Exceptional Rates.
              </span>
            </h2>
            <p className="mt-4 text-stone-300 text-sm sm:text-base max-w-xl font-light leading-relaxed">
              Curated group fixed departures ordered with our newest expeditions first.
            </p>
          </div>

          {/* Clean Red Countdown & Slider Arrows */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-5">
            {/* Live Ticking Countdown Box in Red */}
            <div className="flex items-center gap-3 bg-[#170c0c] border border-red-900/80 rounded-2xl px-5 py-3.5">
              <Clock className="w-5 h-5 text-red-400 dim-bright-badge" />
              <div className="flex items-center gap-2.5 font-mono text-center">
                <div>
                  <span className="text-lg sm:text-xl font-bold text-red-400">{String(timeLeft.days).padStart(2, '0')}</span>
                  <span className="block text-[9px] uppercase tracking-wider text-stone-400">Days</span>
                </div>
                <span className="text-red-500 font-bold -mt-2 dim-bright-badge">:</span>
                <div>
                  <span className="text-lg sm:text-xl font-bold text-red-400">{String(timeLeft.hours).padStart(2, '0')}</span>
                  <span className="block text-[9px] uppercase tracking-wider text-stone-400">Hours</span>
                </div>
                <span className="text-red-500 font-bold -mt-2 dim-bright-badge">:</span>
                <div>
                  <span className="text-lg sm:text-xl font-bold text-red-400">{String(timeLeft.minutes).padStart(2, '0')}</span>
                  <span className="block text-[9px] uppercase tracking-wider text-stone-400">Mins</span>
                </div>
                <span className="text-red-500 font-bold -mt-2 dim-bright-badge">:</span>
                <div>
                  <span className="text-lg sm:text-xl font-bold text-red-400 dim-bright-badge">{String(timeLeft.seconds).padStart(2, '0')}</span>
                  <span className="block text-[9px] uppercase tracking-wider text-stone-400">Secs</span>
                </div>
              </div>
            </div>

            {/* Slider Navigation Buttons */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => handleScroll('left')}
                disabled={!canScrollLeft}
                aria-label="Previous offers"
                className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-300 ${
                  canScrollLeft
                    ? 'border-red-900/80 bg-[#170c0c] text-stone-200 hover:border-red-500 hover:text-red-400 active:scale-95'
                    : 'border-stone-900 bg-[#100808] text-stone-700 cursor-not-allowed'
                }`}
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => handleScroll('right')}
                disabled={!canScrollRight}
                aria-label="Next offers"
                className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-300 ${
                  canScrollRight
                    ? 'border-red-900/80 bg-[#170c0c] text-stone-200 hover:border-red-500 hover:text-red-400 active:scale-95'
                    : 'border-stone-900 bg-[#100808] text-stone-700 cursor-not-allowed'
                }`}
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Big Cards Horizontal Slider Track */}
        <div
          ref={scrollRef}
          onScroll={checkScroll}
          className="flex gap-8 overflow-x-auto snap-x snap-mandatory scrollbar-none pb-8 pt-2 -mx-4 px-4 sm:mx-0 sm:px-0"
          style={{ scrollBehavior: 'smooth' }}
        >
          {fixedDepartureOffers.map((pkg, index) => {
            const showPrice = shouldShowPackagePrice(pkg.type);
            const hasValidSavings =
              showPrice && typeof pkg.originalPriceINR === 'number' && pkg.originalPriceINR > pkg.priceINR;
            const savings = hasValidSavings && pkg.originalPriceINR ? pkg.originalPriceINR - pkg.priceINR : 0;
            const discountPercent =
              hasValidSavings && pkg.originalPriceINR
                ? Math.round((savings / pkg.originalPriceINR) * 100)
                : 0;
            const includesFlight =
              pkg.slug.includes('with-flights') ||
              pkg.slug.includes('flights-included') ||
              pkg.inclusions.some((inc) => /\b(airfare|airfares|flight|flights|air tickets)\b/i.test(inc));
            const airportCode = destinationAirports.get(pkg.destinationSlug) || 'IN';
            const highlights = (
              pkg.cardFeatures && pkg.cardFeatures.length > 0 ? pkg.cardFeatures : pkg.highlights
            ).slice(0, 3);
            const departureSummary =
              pkg.departureDates && pkg.departureDates.length > 0
                ? pkg.departureDates.length > 1
                  ? `Next: ${pkg.departureDates[0]} · ${pkg.departureDates.length} Batches`
                  : pkg.departureDates[0]
                : 'Guaranteed Group Departure';

            return (
              <div
                key={pkg.slug}
                className="snap-start flex-none w-[88vw] sm:w-[500px] md:w-[540px] lg:w-[580px] rounded-3xl bg-[#140c0c] border border-[#2b1616] hover:border-red-500/80 transition-all duration-500 flex flex-col justify-between overflow-hidden group hover:shadow-2xl"
              >
                <div>
                  {/* Big Photo & Crisp Dim-to-Bright Red Badges */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-stone-950">
                    <Image
                      src={pkg.heroImage}
                      alt={pkg.title}
                      fill
                      sizes="(max-width: 640px) 88vw, 580px"
                      className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#140c0c] via-black/35 to-black/25" />

                    {/* Top Dim-to-Bright Badges in Red */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-3 z-10">
                      <span className="dim-bright-red px-3.5 py-1.5 rounded-full text-xs font-mono font-bold tracking-wider uppercase border backdrop-blur-md">
                        {index === 0 ? '🔥 NEWEST DEPARTURE' : '⚡ FIXED DEPARTURE'}
                      </span>

                      <span className="dim-bright-badge px-3 py-1.5 rounded-full text-xs font-mono font-bold tracking-tight bg-red-950/85 text-red-200 border border-red-500 backdrop-blur-md">
                        {hasValidSavings ? `SAVE ₹${savings.toLocaleString('en-IN')}` : 'LIMITED SEATS'}
                      </span>
                    </div>

                    {/* Bottom Image Badges: Duration & Flights */}
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-mono">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-white/10 text-stone-200">
                        <Clock className="w-3.5 h-3.5 text-red-400" />
                        <span>
                          {pkg.durationDays} Days / {pkg.durationNights} Nights
                        </span>
                      </span>

                      {includesFlight && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-950/90 backdrop-blur-md border border-red-800 text-red-300 font-semibold">
                          <Plane className="w-3.5 h-3.5 text-red-400" />
                          <span>Return Flights Included</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Big Card Content Details */}
                  <div className="p-6 sm:p-8 space-y-5">
                    {/* Slots / Schedule Info Bar in Red */}
                    <div className="flex items-center justify-between text-xs sm:text-sm font-mono text-red-300 bg-red-950/40 border border-red-900/60 px-4 py-2 rounded-xl">
                      <span className="flex items-center gap-2">
                        <span className="beacon-pulse inline-flex h-2.5 w-2.5 rounded-full bg-red-500"></span>
                        <span>
                          {pkg.departureDates && pkg.departureDates.length > 0
                            ? `${pkg.departureDates.length} Scheduled Departure${pkg.departureDates.length > 1 ? 's' : ''}`
                            : 'Limited Group Departure Slots'}
                        </span>
                      </span>
                      <span className="text-[11px] text-stone-400 uppercase font-semibold">{airportCode}</span>
                    </div>

                    {/* Title & Destination */}
                    <div>
                      <div className="text-xs font-mono uppercase tracking-wider text-red-400 font-semibold mb-1.5">
                        {pkg.destinationName}
                      </div>
                      <h3 className="text-xl sm:text-2xl font-serif text-white font-medium line-clamp-1 group-hover:text-red-200 transition-colors">
                        {pkg.title}
                      </h3>
                    </div>

                    {/* Inclusions Highlights with Red Checkmarks */}
                    <div className="space-y-2.5 pt-2 border-t border-[#261414]">
                      {highlights.map((h, i) => (
                        <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-stone-300">
                          <Check className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />
                          <span className="line-clamp-1">{h}</span>
                        </div>
                      ))}
                    </div>

                    {/* Departure Dates Note */}
                    <div className="text-xs font-mono text-stone-400 flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-red-400" />
                      <span className="truncate">{departureSummary}</span>
                    </div>
                  </div>
                </div>

                {/* Big Card Footer: Pricing & Dual CTA */}
                <div className="p-6 sm:p-8 pt-0 border-t border-[#261414] mt-2">
                  <div className="flex items-baseline justify-between pt-5 pb-5">
                    <div>
                      {hasValidSavings && pkg.originalPriceINR && (
                        <span className="text-sm text-stone-400 line-through font-mono">
                          ₹{pkg.originalPriceINR.toLocaleString('en-IN')}
                        </span>
                      )}
                      <div className="flex items-baseline gap-2">
                        {showPrice && (
                          <span className="text-xs font-mono text-stone-400">Starting from</span>
                        )}
                        <span
                          className={`${
                            showPrice ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl'
                          } font-serif font-bold text-red-400 tracking-tight`}
                        >
                          {formatPriceDisplay(pkg.priceINR, {
                            packageType: pkg.type,
                            prefix: '',
                            suffix: pkg.hasStarMark ? '*' : '',
                          })}
                        </span>
                        {showPrice && (
                          <span className="text-xs font-mono text-stone-400">/ person</span>
                        )}
                      </div>
                    </div>

                    <span className="dim-bright-badge text-xs sm:text-sm font-mono font-bold px-3 py-1 rounded-lg bg-red-950/80 text-red-300 border border-red-500/80">
                      {hasValidSavings ? `${discountPercent}% OFF` : 'GROUP DEPARTURE'}
                    </span>
                  </div>

                  {/* Big Action Buttons */}
                  <div className="grid grid-cols-2 gap-3.5">
                    <button
                      type="button"
                      onClick={() => setActiveInquiry({ title: pkg.title, destination: pkg.destinationName })}
                      className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-semibold text-sm tracking-wide transition-all active:scale-95 flex items-center justify-center cursor-pointer"
                    >
                      <span>Claim Offer</span>
                    </button>

                    <Link
                      href={`/packages/${pkg.slug}`}
                      className="w-full py-3.5 px-4 rounded-xl border border-red-950/80 hover:border-red-500/60 bg-[#1a0e0e] text-stone-200 hover:text-white text-sm font-medium transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <span>Itinerary</span>
                      <ArrowUpRight className="w-4 h-4 text-stone-400" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Trust Guarantee Strip */}
        <div className="mt-12 pt-8 border-t border-[#261414] flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-stone-400">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-red-400" />
            <span>
              {SHOW_PRICES || SHOW_FIXED_DEPARTURE_PRICES
                ? 'Guaranteed published rates · No hidden surcharges'
                : 'Guaranteed transparent quotes · No hidden surcharges'}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-red-400" />
            <span>Dedicated concierge coordinator for every booking</span>
          </div>
          <Link
            href="/fixed-departures"
            className="text-red-400 hover:text-red-300 flex items-center gap-1 underline underline-offset-4 font-sans font-medium"
          >
            <span>Browse all fixed departures</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Claim Offer Inquiry Modal */}
      {activeInquiry && (
        <InquiryModal
          isOpen={!!activeInquiry}
          onClose={() => setActiveInquiry(null)}
          defaultPackageTitle={activeInquiry.title}
          defaultDestination={activeInquiry.destination}
        />
      )}
    </section>
  );
}
