import { Phone, Sparkles, Banknote, Info } from 'lucide-react';
import { studioData } from '../data/studioData';
import { TropicalLeafBackdrop } from './BotanicalAccent';

export function Pricing({ activeTab, setActiveTab, highlightedItemId }) {
  const currentTab =
    studioData.pricingTabs.find((t) => t.id === activeTab) || studioData.pricingTabs[0];

  const bookHref = studioData.contact.bookingUrl || studioData.contact.phoneHref;

  return (
    <section id="pricing" className="relative overflow-hidden bg-[#F2EFE9] py-20 sm:py-24">
      <TropicalLeafBackdrop className="pointer-events-none absolute top-8 -right-16 h-72 w-72 text-[#1E4D3B]/[0.05]" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#D47452]">
            Transparent Menu
          </span>
          <h2 className="font-editorial mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#1E4D3B]">
            Pricing &amp; Packages
          </h2>
          <p className="mt-3 text-base text-[#526058]">
            Exact menu rates for Chair Massage, Foot Reflexology, Special Combos, and Private Room
            Full Body Table Massage. Cash discount rates are available on individual treatments.
          </p>
        </div>

        {/* Pricing Tabs */}
        <div
          className="mt-8 flex flex-wrap items-center justify-center gap-2"
          role="tablist"
          aria-label="Pricing menu categories"
        >
          {studioData.pricingTabs.map((tab) => {
            const isSelected = tab.id === currentTab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-[#1E4D3B] text-[#FAF8F5] shadow-md shadow-[#1E4D3B]/15'
                    : 'bg-white text-[#1F2924] border border-[#1E4D3B]/10 hover:border-[#1E4D3B]/30 hover:bg-[#FAF8F5]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Active Pricing Table Card */}
        <div className="mt-8 overflow-hidden rounded-3xl bg-white shadow-lg shadow-[#1E4D3B]/8 border border-[#1E4D3B]/10">
          {/* Card Header */}
          <div className="bg-[#1E4D3B] px-6 py-6 sm:px-8 sm:py-7 text-[#FAF8F5]">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h3 className="font-editorial text-2xl sm:text-3xl font-semibold">
                  {currentTab.heading}
                </h3>
                {currentTab.subtitle && (
                  <p className="mt-1 text-sm sm:text-base text-[#FAF8F5]/85">
                    {currentTab.subtitle}
                  </p>
                )}
              </div>
              {currentTab.hasCashColumn && (
                <div className="inline-flex items-center gap-2 self-start sm:self-center rounded-full bg-[#FAF8F5]/15 px-3.5 py-1.5 text-xs font-medium text-[#FAF8F5]">
                  <Banknote className="h-4 w-4 text-[#F3B59B]" />
                  <span>Cash Discount Available</span>
                </div>
              )}
            </div>
          </div>

          {/* Column Headers */}
          <div className="border-b border-[#1E4D3B]/10 bg-[#FAF8F5] px-6 py-3 sm:px-8">
            <div className="grid grid-cols-12 items-center text-xs font-semibold uppercase tracking-wider text-[#526058]">
              <div className={currentTab.hasCashColumn ? 'col-span-6 sm:col-span-7' : 'col-span-8 sm:col-span-9'}>
                Treatment &amp; Duration
              </div>
              <div className={currentTab.hasCashColumn ? 'col-span-3 sm:col-span-2 text-right' : 'col-span-4 sm:col-span-3 text-right'}>
                {currentTab.hasCashColumn ? 'Regular' : 'Price'}
              </div>
              {currentTab.hasCashColumn && (
                <div className="col-span-3 sm:col-span-3 text-right text-[#1E4D3B]">
                  Cash
                </div>
              )}
            </div>
          </div>

          {/* Pricing Rows */}
          <div className="divide-y divide-[#1E4D3B]/10">
            {currentTab.items.map((item) => {
              const isHighlighted = highlightedItemId === item.id;
              return (
              <div
                key={item.id || item.name}
                id={`pricing-item-${item.id}`}
                className={`px-6 py-5 sm:px-8 transition-all duration-500 ${
                  isHighlighted
                    ? 'bg-[#D47452]/12 ring-2 ring-inset ring-[#D47452]'
                    : item.featured
                      ? 'bg-[#FAF8F5]/60 hover:bg-[#FAF8F5]/80'
                      : 'bg-white hover:bg-[#FAF8F5]/80'
                }`}
              >
                <div className="grid grid-cols-12 items-center gap-2">
                  <div className={currentTab.hasCashColumn ? 'col-span-6 sm:col-span-7' : 'col-span-8 sm:col-span-9'}>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-base sm:text-lg font-semibold text-[#1F2924]">
                        {item.name}
                      </span>
                      {item.featured && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#D47452]/12 px-2.5 py-0.5 text-[11px] font-semibold text-[#D47452]">
                          <Sparkles className="h-3 w-3" />
                          Popular
                        </span>
                      )}
                    </div>
                    {item.detail && (
                      <p className="mt-0.5 text-xs sm:text-sm text-[#526058]">{item.detail}</p>
                    )}
                  </div>

                  <div
                    className={
                      currentTab.hasCashColumn
                        ? 'col-span-3 sm:col-span-2 text-right'
                        : 'col-span-4 sm:col-span-3 text-right'
                    }
                  >
                    <span className="text-base sm:text-lg font-semibold text-[#1F2924]">
                      {item.regular}
                    </span>
                  </div>

                  {currentTab.hasCashColumn && (
                    <div className="col-span-3 sm:col-span-3 text-right">
                      <span className="inline-block rounded-lg bg-[#1E4D3B]/10 px-2.5 py-1 text-base sm:text-lg font-bold text-[#1E4D3B]">
                        {item.cash}
                      </span>
                    </div>
                  )}
                </div>
              </div>
              );
            })}
          </div>

          {/* Optional Menu Note + CTA Bar */}
          <div className="border-t border-[#1E4D3B]/10 bg-[#FAF8F5] px-6 py-5 sm:px-8">
            {currentTab.note && (
              <div className="mb-4 flex items-center gap-2.5 rounded-xl bg-[#1E4D3B]/[0.06] px-4 py-3 text-sm font-medium text-[#1E4D3B]">
                <Info className="h-4 w-4 shrink-0 text-[#D47452]" />
                <span>{currentTab.note}</span>
              </div>
            )}

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <p className="text-sm text-[#526058]">
                Ready to reserve your session or check same-day availability? Call us directly.
              </p>
              <a
                href={bookHref}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#D47452] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#BE5E3C] hover:shadow-md"
              >
                <Phone className="h-4 w-4" />
                <span>Call {studioData.contact.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
