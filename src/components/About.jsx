import { Leaf, Sparkles, ShieldCheck } from 'lucide-react';
import { studioData } from '../data/studioData';
import { TropicalLeafBackdrop } from './BotanicalAccent';

const STUDIO_PILLARS = [
  {
    icon: Leaf,
    title: 'Deep Tissue Expertise',
    text: 'Customized deep tissue chair, lay-down, and table massage programs tailored to relieve muscular tension and soreness.',
  },
  {
    icon: Sparkles,
    title: 'Private Rooms & Lounge',
    text: 'Choose a quick chair session, relax in our foot reflexology lounge with an optional 5-minute foot spa bath, or unwind in a private room.',
  },
  {
    icon: ShieldCheck,
    title: 'Licensed Hawaii Studio',
    text: `Conveniently located inside ${studioData.contact.locationName} in Kaneohe, operating under Hawaii Establishment ${studioData.business.licenseLabel}.`,
  },
];

export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-[#F2EFE9] py-20 sm:py-24">
      <TropicalLeafBackdrop className="pointer-events-none absolute -bottom-16 -left-16 h-80 w-80 text-[#1E4D3B]/[0.06] rotate-45" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Authentic Studio Photos Collage */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="overflow-hidden rounded-2xl shadow-md">
                  <img
                    src={studioData.images.chairMassage}
                    alt="Deep tissue chair massage stations inside Hawaii Massage Company at Windward Mall"
                    className="aspect-[3/4] w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="overflow-hidden rounded-2xl shadow-md">
                  <img
                    src={studioData.images.footMassage}
                    alt="Foot massage and reflexology chairs at Hawaii Massage Company"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="rounded-2xl bg-[#1E4D3B] p-5 text-[#FAF8F5] shadow-md">
                  <p className="text-xs font-medium uppercase tracking-widest text-[#FAF8F5]/70">
                    Hawaii Establishment
                  </p>
                  <p className="font-editorial mt-1 text-2xl font-semibold">
                    {studioData.business.license}
                  </p>
                  <p className="mt-1 text-xs text-[#FAF8F5]/80">
                    {studioData.contact.locationName}, Kaneohe
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Philosophy & Story Copy */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#D47452]">
                {studioData.business.philosophyTitle}
              </span>
              <h2 className="font-editorial mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#1E4D3B]">
                A Warm Hawaii Setting Dedicated to Natural Renewal
              </h2>
            </div>

            <blockquote className="rounded-2xl border-l-4 border-[#D47452] bg-white/80 p-5 sm:p-6 text-lg sm:text-xl font-medium leading-relaxed text-[#1F2924] shadow-xs">
              “{studioData.business.philosophy}”
            </blockquote>

            <p className="text-base leading-relaxed text-[#526058]">
              Whether you are stopping by {studioData.contact.locationName} for a restorative
              20-minute chair massage, soothing tired feet with reflexology, or booking a full
              60-to-120-minute private table session, {studioData.business.name} offers
              approachable, effective bodywork designed to help you relax, renew, and rejuvenate
              naturally.
            </p>

            <div className="grid gap-4 pt-2 sm:grid-cols-3">
              {STUDIO_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-2xl bg-white p-5 shadow-xs border border-[#1E4D3B]/5 transition-shadow hover:shadow-md"
                  >
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#F2EFE9] text-[#1E4D3B]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-editorial text-base font-semibold text-[#1E4D3B]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#526058]">
                      {pillar.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
