import { useState, useEffect, useMemo } from 'react';
import {
  Phone,
  ArrowDownRight,
  MapPin,
  ShieldCheck,
  Clock,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { studioData } from '../data/studioData';
import { TropicalLeafBackdrop } from './BotanicalAccent';

// Duration each popular package slide remains visible (30 seconds)
const SLIDE_INTERVAL_MS = 30000;

export function Hero({ hawaiiStatus, onSelectPopularPackage }) {
  const bookHref = studioData.contact.bookingUrl || studioData.contact.phoneHref;

  // Dynamically extract popular packages from studioData.js
  const popularSlides = useMemo(() => {
    return studioData.pricingTabs
      .flatMap((tab) =>
        tab.items
          .filter((item) => item.popular)
          .map((item) => ({
            id: item.id,
            tabId: tab.id,
            badge: item.badge || 'Popular Package',
            title: item.showcaseTitle || `${item.name} — ${item.regular}`,
            cash: item.cash,
            image: item.image || studioData.images.hero,
            popularOrder: item.popularOrder ?? 99,
          }))
      )
      .sort((a, b) => a.popularOrder - b.popularOrder);
  }, []);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Preload all popular package images on mount to prevent blank flashes
  useEffect(() => {
    popularSlides.forEach((slide) => {
      const img = new Image();
      img.src = slide.image;
    });
  }, [popularSlides]);

  // Auto-rotate every SLIDE_INTERVAL_MS; resets cleanly on manual change & pauses on hover/focus
  useEffect(() => {
    if (isPaused || popularSlides.length <= 1) return undefined;

    const timer = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % popularSlides.length);
    }, SLIDE_INTERVAL_MS);

    return () => clearTimeout(timer);
  }, [activeIndex, isPaused, popularSlides.length]);

  const activeSlide = popularSlides[activeIndex] || {
    id: 'combo-60',
    tabId: 'combo',
    badge: 'Special Combo Starting At',
    title: '60 Min Body + Foot Reflexology — $75',
    cash: null,
    image: studioData.images.hero,
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + popularSlides.length) % popularSlides.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % popularSlides.length);
  };

  const handleSeeMenu = () => {
    if (onSelectPopularPackage) {
      onSelectPopularPackage(activeSlide.tabId, activeSlide.id);
    } else {
      const el = document.getElementById('pricing');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#FAF8F5] pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Decorative botanical accent */}
      <TropicalLeafBackdrop className="pointer-events-none absolute -top-12 -right-12 h-72 w-72 text-[#1E4D3B]/[0.06] sm:h-96 sm:w-96" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Copy column */}
          <div className="lg:col-span-6 space-y-6">
            {/* Live Hawaii Status Pill */}
            <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[#1E4D3B]/15 bg-white px-4 py-1.5 text-xs sm:text-sm font-medium text-[#1F2924] shadow-xs">
              <span className="relative flex h-2.5 w-2.5">
                {hawaiiStatus.isOpen && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                )}
                <span
                  className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
                    hawaiiStatus.isOpen ? 'bg-emerald-600' : 'bg-[#D47452]'
                  }`}
                />
              </span>
              <span className="font-semibold text-[#1E4D3B]">{hawaiiStatus.statusLabel}</span>
              <span className="text-[#526058]">· {hawaiiStatus.statusDetail}</span>
            </div>

            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.12] tracking-tight text-[#1E4D3B]">
              {studioData.business.tagline}
            </h1>

            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#526058]">
              {studioData.business.philosophy} From targeted deep tissue chair massage and
              soothing foot reflexology to private-room full body table sessions, unwind at your
              own pace.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <a
                href={bookHref}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#D47452] px-7 py-3.5 text-base font-semibold text-white shadow-md shadow-[#D47452]/20 transition-all duration-200 hover:bg-[#BE5E3C] hover:-translate-y-0.5 active:translate-y-0"
              >
                <Phone className="h-4 w-4" />
                <span>Book Now · {studioData.contact.phoneDisplay}</span>
              </a>

              <a
                href="#pricing"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#1E4D3B]/25 bg-white px-7 py-3.5 text-base font-semibold text-[#1E4D3B] transition-all duration-200 hover:border-[#1E4D3B] hover:bg-[#F2EFE9]"
              >
                <span>View Services &amp; Pricing</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>
            </div>

            {/* Verified Trust Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-[#1E4D3B]/10">
              <div className="flex items-center gap-2.5 text-sm text-[#1F2924]">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F2EFE9] text-[#1E4D3B]">
                  <MapPin className="h-4 w-4" />
                </span>
                <span className="leading-snug">
                  <strong className="block font-semibold text-[#1E4D3B]">Windward Mall</strong>
                  <span className="text-xs text-[#526058]">Kaneohe, HI 96744</span>
                </span>
              </div>

              <div className="flex items-center gap-2.5 text-sm text-[#1F2924]">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F2EFE9] text-[#1E4D3B]">
                  <ShieldCheck className="h-4 w-4" />
                </span>
                <span className="leading-snug">
                  <strong className="block font-semibold text-[#1E4D3B]">Hawaii Licensed</strong>
                  <span className="text-xs text-[#526058]">{studioData.business.licenseLabel}</span>
                </span>
              </div>

              <div className="flex items-center gap-2.5 text-sm text-[#1F2924]">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F2EFE9] text-[#1E4D3B]">
                  <Clock className="h-4 w-4" />
                </span>
                <span className="leading-snug">
                  <strong className="block font-semibold text-[#1E4D3B]">Open 7 Days</strong>
                  <span className="text-xs text-[#526058]">Chair, Foot &amp; Table</span>
                </span>
              </div>
            </div>
          </div>

          {/* Right-side 30-Second Popular Packages Showcase */}
          <div className="lg:col-span-6">
            <div
              className="group relative"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onFocus={() => setIsPaused(true)}
              onBlur={() => setIsPaused(false)}
              role="region"
              aria-roledescription="carousel"
              aria-label="Popular massage packages showcase"
            >
              {/* Soft tropical backdrop shape */}
              <div className="absolute -inset-3 rounded-[2rem] bg-[#F2EFE9] -rotate-1" />

              <div className="relative overflow-hidden rounded-3xl bg-[#1E4D3B] shadow-xl shadow-[#1E4D3B]/10">
                {/* Fixed aspect-ratio image stack for zero layout shift */}
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  {popularSlides.map((slide, index) => {
                    const isCurrent = index === activeIndex;
                    return (
                      <img
                        key={slide.id}
                        src={slide.image}
                        alt={`${slide.title} at Hawaii Massage Company`}
                        aria-hidden={!isCurrent}
                        className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-in-out ${
                          isCurrent
                            ? 'opacity-100 scale-100'
                            : 'opacity-0 scale-[1.03] pointer-events-none'
                        }`}
                      />
                    );
                  })}

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E4D3B]/70 via-[#1E4D3B]/10 to-transparent" />

                  {/* Subtle Prev / Next arrows on hover (and keyboard focus) */}
                  {popularSlides.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Previous popular package"
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF8F5]/85 text-[#1E4D3B] shadow-md backdrop-blur-sm transition-all duration-200 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 hover:bg-[#FAF8F5] hover:scale-105 cursor-pointer"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Next popular package"
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF8F5]/85 text-[#1E4D3B] shadow-md backdrop-blur-sm transition-all duration-200 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 hover:bg-[#FAF8F5] hover:scale-105 cursor-pointer"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </button>
                    </>
                  )}
                </div>

                {/* Floating translucent cream overlay box at bottom */}
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 z-10 rounded-2xl bg-[#FAF8F5]/95 backdrop-blur-md p-4 sm:p-5 shadow-lg border border-white/60">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div
                      key={activeSlide.id}
                      className="min-w-0 flex-1 transition-opacity duration-500"
                    >
                      <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#D47452]">
                        {activeSlide.badge}
                      </p>
                      <p className="font-editorial mt-0.5 truncate text-base sm:text-xl font-semibold leading-snug text-[#1E4D3B]">
                        {activeSlide.title}
                      </p>
                      <p className="mt-0.5 truncate text-xs font-medium text-[#526058]">
                        {activeSlide.cash
                          ? `${activeSlide.cash} Cash Rate Available`
                          : 'Chair or Lay Down + Foot Reflexology'}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={handleSeeMenu}
                      className="shrink-0 rounded-full bg-[#1E4D3B] px-4 py-2 text-xs sm:text-sm font-semibold text-[#FAF8F5] transition-colors hover:bg-[#15372A] cursor-pointer"
                    >
                      See Menu
                    </button>
                  </div>

                  {/* Minimal pagination dots */}
                  {popularSlides.length > 1 && (
                    <div
                      className="mt-3 flex items-center justify-center gap-1.5 pt-2.5 border-t border-[#1E4D3B]/10"
                      role="tablist"
                      aria-label="Choose a popular package slide"
                    >
                      {popularSlides.map((slide, index) => {
                        const isCurrent = index === activeIndex;
                        return (
                          <button
                            key={slide.id}
                            type="button"
                            role="tab"
                            aria-selected={isCurrent}
                            aria-label={`View ${slide.title}`}
                            onClick={() => setActiveIndex(index)}
                            className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                              isCurrent
                                ? 'w-6 bg-[#1E4D3B]'
                                : 'w-1.5 bg-[#1E4D3B]/25 hover:bg-[#D47452]/70'
                            }`}
                          />
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
