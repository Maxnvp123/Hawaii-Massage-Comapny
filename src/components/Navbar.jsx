import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { studioData } from '../data/studioData';
import { BrandLeafIcon } from './BotanicalAccent';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Hours & Contact', href: '#contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const bookHref = studioData.contact.bookingUrl || studioData.contact.phoneHref;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass-nav border-b border-[#1E4D3B]/10 shadow-sm'
          : 'bg-[#FAF8F5]/95 border-b border-transparent'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          {/* Brand */}
          <a
            href="#top"
            className="group flex items-center gap-3 focus:outline-none"
            aria-label={studioData.business.name}
          >
            <BrandLeafIcon className="h-10 w-10 shrink-0 transition-transform duration-300 group-hover:scale-105" />
            <div className="leading-tight">
              <span className="font-editorial block text-lg sm:text-xl font-semibold tracking-tight text-[#1E4D3B]">
                {studioData.business.name}
              </span>
              <span className="block text-[11px] font-medium uppercase tracking-[0.16em] text-[#526058]">
                {studioData.contact.locationName} · Kaneohe
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#1F2924]/85 transition-colors hover:text-[#1E4D3B] relative after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#D47452] after:transition-all hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={bookHref}
              className="inline-flex items-center gap-2 rounded-full bg-[#D47452] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#BE5E3C] hover:shadow-md active:scale-[0.98]"
            >
              <Phone className="h-4 w-4" />
              <span>Book Now</span>
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center rounded-xl p-2.5 text-[#1E4D3B] hover:bg-[#F2EFE9] transition-colors"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#1E4D3B]/10 bg-[#FAF8F5] shadow-lg">
          <div className="mx-auto max-w-6xl px-4 py-5 space-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-xl px-4 py-3 text-base font-medium text-[#1F2924] hover:bg-[#F2EFE9] hover:text-[#1E4D3B] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 border-t border-[#1E4D3B]/10">
              <a
                href={bookHref}
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#D47452] px-5 py-3.5 text-base font-semibold text-white shadow-sm hover:bg-[#BE5E3C] transition-colors"
              >
                <Phone className="h-4 w-4" />
                <span>Book Now · {studioData.contact.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
