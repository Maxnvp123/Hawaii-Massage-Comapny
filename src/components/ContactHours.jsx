import { MapPin, Phone, Mail, Clock, Navigation, ShieldCheck } from 'lucide-react';
import { studioData } from '../data/studioData';

export function ContactHours({ hawaiiStatus }) {
  return (
    <section id="contact" className="bg-[#FAF8F5] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#D47452]">
            Visit Us in Kaneohe
          </span>
          <h2 className="font-editorial mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#1E4D3B]">
            Location, Hours &amp; Contact
          </h2>
          <p className="mt-3 text-base text-[#526058]">
            Find us at {studioData.contact.locationName}. Call or email to inquire about
            appointments and therapeutic full body sessions.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left: Operating Hours with Live Hawaii Standard Time Highlight */}
          <div className="lg:col-span-5 flex flex-col rounded-3xl bg-white p-6 sm:p-8 shadow-md shadow-[#1E4D3B]/6 border border-[#1E4D3B]/10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F2EFE9] text-[#1E4D3B]">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-editorial text-xl font-semibold text-[#1E4D3B]">
                    Operating Hours
                  </h3>
                  <p className="text-xs text-[#526058]">
                    {studioData.hours.timezoneLabel} · {hawaiiStatus.timeFormatted}
                  </p>
                </div>
              </div>

              {/* Live Open / Closed Badge */}
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                  hawaiiStatus.isOpen
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : 'bg-[#D47452]/12 text-[#BE5E3C] border border-[#D47452]/25'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    hawaiiStatus.isOpen ? 'bg-emerald-600' : 'bg-[#D47452]'
                  }`}
                />
                {hawaiiStatus.statusLabel}
              </span>
            </div>

            <p className="mt-3 text-xs font-medium text-[#526058]">{hawaiiStatus.statusDetail}</p>

            {/* Day-by-Day Table */}
            <ul className="mt-5 divide-y divide-[#1E4D3B]/10" aria-label="Weekly operating hours">
              {studioData.hours.schedule.map((item) => {
                const isToday = item.dayIndex === hawaiiStatus.dayIndex;
                return (
                  <li
                    key={item.day}
                    className={`flex items-center justify-between py-3 px-3 rounded-xl transition-colors ${
                      isToday
                        ? 'bg-[#1E4D3B] text-[#FAF8F5] font-semibold my-1'
                        : 'text-[#1F2924]'
                    }`}
                  >
                    <span className="flex items-center gap-2 text-sm">
                      <span>{item.day}</span>
                      {isToday && (
                        <span className="rounded-full bg-[#D47452] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                          Today
                        </span>
                      )}
                    </span>
                    <span className={`text-sm ${isToday ? 'text-[#FAF8F5]' : 'text-[#526058]'}`}>
                      {item.display}
                    </span>
                  </li>
                );
              })}
            </ul>

            <div className="mt-auto pt-5 border-t border-[#1E4D3B]/10 flex items-center gap-2 text-xs text-[#526058]">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#1E4D3B]" />
              <span>
                {studioData.business.legalName} · {studioData.business.licenseLabel}
              </span>
            </div>
          </div>

          {/* Right: Contact Details + Embedded Google Map */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Contact Info Card */}
            <div className="rounded-3xl bg-[#F2EFE9] p-6 sm:p-8 border border-[#1E4D3B]/10">
              <div className="grid gap-6 sm:grid-cols-2">
                {/* Address */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D47452]">
                    <MapPin className="h-4 w-4" />
                    <span>Location</span>
                  </div>
                  <p className="font-editorial text-xl font-semibold text-[#1E4D3B]">
                    {studioData.contact.locationName}
                  </p>
                  <p className="text-sm leading-relaxed text-[#1F2924]">
                    {studioData.contact.streetAddress}
                    <br />
                    {studioData.contact.cityStateZip}
                  </p>
                  <a
                    href={studioData.contact.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-2 rounded-full bg-[#1E4D3B] px-5 py-2.5 text-sm font-semibold text-[#FAF8F5] transition-colors hover:bg-[#15372A]"
                  >
                    <Navigation className="h-4 w-4" />
                    <span>Get Directions</span>
                  </a>
                </div>

                {/* Direct Contact */}
                <div className="space-y-4">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#D47452]">
                    Direct Contact
                  </div>

                  <a
                    href={studioData.contact.phoneHref}
                    className="flex items-center gap-3 rounded-2xl bg-white p-3.5 shadow-xs border border-[#1E4D3B]/10 transition-all hover:border-[#D47452] hover:shadow-sm"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D47452]/12 text-[#D47452]">
                      <Phone className="h-5 w-5" />
                    </span>
                    <div>
                      <span className="block text-xs text-[#526058]">Call to Book</span>
                      <span className="block text-base font-semibold text-[#1E4D3B]">
                        {studioData.contact.phoneDisplay}
                      </span>
                    </div>
                  </a>

                  <a
                    href={studioData.contact.emailHref}
                    className="flex items-center gap-3 rounded-2xl bg-white p-3.5 shadow-xs border border-[#1E4D3B]/10 transition-all hover:border-[#1E4D3B] hover:shadow-sm"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1E4D3B]/10 text-[#1E4D3B]">
                      <Mail className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-xs text-[#526058]">Email Us</span>
                      <span className="block truncate text-sm sm:text-base font-semibold text-[#1E4D3B]">
                        {studioData.contact.email}
                      </span>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="flex-1 min-h-[260px] overflow-hidden rounded-3xl border border-[#1E4D3B]/10 shadow-md shadow-[#1E4D3B]/6 bg-[#F2EFE9]">
              <iframe
                title="Hawaii Massage Company location at Windward Mall, Kaneohe, HI"
                src={studioData.contact.googleMapsEmbedUrl}
                className="h-full min-h-[260px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
