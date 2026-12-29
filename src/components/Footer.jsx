import { Phone, Mail, MapPin } from 'lucide-react';
import { studioData } from '../data/studioData';
import { BrandLeafIcon } from './BotanicalAccent';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#1E4D3B] text-[#FAF8F5]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <a href="#top" className="inline-flex items-center gap-3">
              <BrandLeafIcon className="h-9 w-9 rounded-xl ring-1 ring-[#FAF8F5]/20" />
              <div>
                <span className="font-editorial block text-xl font-semibold">
                  {studioData.business.name}
                </span>
                <span className="block text-xs text-[#FAF8F5]/75">
                  {studioData.business.tagline}
                </span>
              </div>
            </a>
            <p className="max-w-sm text-sm leading-relaxed text-[#FAF8F5]/80">
              {studioData.business.philosophy}
            </p>
            <p className="inline-block rounded-full bg-[#FAF8F5]/10 px-3.5 py-1 text-xs font-medium text-[#FAF8F5]/90">
              {studioData.business.licenseLabel}
            </p>
          </div>

          {/* Quick Jump Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F3B59B]">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF8F5]/85">
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About &amp; Philosophy
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-white transition-colors">
                  Pricing &amp; Packages
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Hours &amp; Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Summary */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F3B59B]">
              Visit &amp; Contact
            </h3>
            <ul className="space-y-3 text-sm text-[#FAF8F5]/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F3B59B]" />
                <span>
                  {studioData.contact.locationName}
                  <br />
                  {studioData.contact.fullAddress}
                </span>
              </li>
              <li>
                <a
                  href={studioData.contact.phoneHref}
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#F3B59B]" />
                  <span>{studioData.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={studioData.contact.emailHref}
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#F3B59B]" />
                  <span>{studioData.contact.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[#FAF8F5]/15 pt-6 text-xs text-[#FAF8F5]/70">
          <p>
            © {year} {studioData.business.legalName}. All rights reserved.
          </p>
          <p>{studioData.business.licenseLabel} · Kaneohe, Hawaii</p>
        </div>
      </div>
    </footer>
  );
}
