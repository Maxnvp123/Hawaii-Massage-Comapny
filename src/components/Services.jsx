import { useState } from 'react';
import { Clock, ArrowRight, Check } from 'lucide-react';
import { studioData } from '../data/studioData';

export function Services({ onSelectPricingTab }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredServices =
    activeCategory === 'all'
      ? studioData.services
      : studioData.services.filter((s) => s.category === activeCategory);

  const handleViewPricing = (categoryId) => {
    if (onSelectPricingTab) {
      onSelectPricingTab(categoryId);
    }
    const el = document.getElementById('pricing');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="bg-[#FAF8F5] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#D47452]">
            Massage &amp; Reflexology
          </span>
          <h2 className="font-editorial mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#1E4D3B]">
            Our Signature Services
          </h2>
          <p className="mt-3 text-base text-[#526058]">
            Choose from deep tissue chair massage, foot reflexology, value combos, or private-room
            full body table massage.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div
          className="mt-8 flex flex-wrap items-center justify-center gap-2.5"
          role="tablist"
          aria-label="Filter massage services by category"
        >
          {studioData.serviceCategories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#1E4D3B] text-[#FAF8F5] shadow-sm'
                    : 'bg-[#F2EFE9] text-[#1F2924] hover:bg-[#1E4D3B]/10'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Service Cards Grid */}
        <div
          className={`mt-10 grid gap-6 ${
            filteredServices.length === 1
              ? 'mx-auto max-w-xl grid-cols-1'
              : 'grid-cols-1 md:grid-cols-2'
          }`}
        >
          {filteredServices.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col overflow-hidden rounded-2xl bg-white border border-[#1E4D3B]/10 shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-[#1E4D3B]/8 hover:-translate-y-0.5"
            >
              {/* Image */}
              <div className="relative h-56 sm:h-60 overflow-hidden bg-[#F2EFE9]">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1F2924]/45 via-transparent to-transparent" />
                {service.badge && (
                  <span className="absolute top-4 left-4 rounded-full bg-[#FAF8F5]/95 px-3.5 py-1 text-xs font-semibold text-[#1E4D3B] shadow-xs backdrop-blur-xs">
                    {service.badge}
                  </span>
                )}
                <div className="absolute bottom-4 right-4 rounded-xl bg-[#1E4D3B]/92 px-3.5 py-1.5 text-right text-[#FAF8F5] backdrop-blur-xs">
                  <span className="block text-sm font-semibold">{service.priceRange}</span>
                  {service.cashRange && (
                    <span className="block text-[11px] text-[#FAF8F5]/80">
                      {service.cashRange}
                    </span>
                  )}
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-editorial text-2xl font-semibold text-[#1E4D3B]">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#526058]">
                  {service.description}
                </p>

                {/* Highlights */}
                {service.highlights && service.highlights.length > 0 && (
                  <ul className="mt-4 space-y-1.5">
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-[#1F2924]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D47452]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Durations & Action */}
                <div className="mt-auto pt-5">
                  <div className="flex flex-wrap items-center gap-1.5 border-t border-[#1E4D3B]/10 pt-4">
                    <Clock className="mr-1 h-4 w-4 text-[#526058]" />
                    {service.durations.map((dur) => (
                      <span
                        key={dur}
                        className="rounded-lg bg-[#F2EFE9] px-2.5 py-1 text-xs font-medium text-[#1E4D3B]"
                      >
                        {dur}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleViewPricing(service.category)}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#D47452] transition-colors hover:text-[#BE5E3C] cursor-pointer"
                  >
                    <span>View full duration &amp; price list</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
