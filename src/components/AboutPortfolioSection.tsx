import React, { useState } from 'react';
import { X, ArrowDown } from 'lucide-react';
import { PORTFOLIO_EVENTS } from '../data/stylingData';
import { PortfolioEvent } from '../types/catering';
import {
  BanquetSceneIllustration,
  CornerFlourish,
  FloralCornerSwirl,
  LaceDividerBand,
  LaceSectionDecor,
  VintageDivider,
} from './OrnateArtwork';

const CATEGORIES = ['All', 'Weddings', 'Galas', 'Debuts', 'Corporate'] as const;

export const AboutPortfolioSection: React.FC = () => {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All');
  const [activeEvent, setActiveEvent] = useState<PortfolioEvent | null>(null);

  const visibleEvents =
    filter === 'All'
      ? PORTFOLIO_EVENTS
      : PORTFOLIO_EVENTS.filter((evt) => evt.category === filter);

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-transparent py-16 sm:py-24"
      aria-labelledby="about-heading"
    >
      <LaceSectionDecor />
      <div className="relative z-10 mx-auto max-w-[1200px] px-8 sm:px-10 lg:px-12">
        {/* Story Split */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="text-center lg:col-span-6 lg:text-left">
            <p className="font-display text-sm italic tracking-wide text-[#A97A1F]">
              A Legacy of Elegance
            </p>
            <h2
              id="about-heading"
              className="mt-2 font-display text-[clamp(2rem,3.4vw,2.75rem)] font-semibold text-[#4A0810] [text-wrap:balance]"
            >
              Our Story — Since 1975
            </h2>
            <p className="mt-2 font-display text-base italic text-[#6E5445]">
              A Legacy of Timeless Gastronomy &amp; Aristocratic Hospitality
            </p>

            <VintageDivider className="my-5 lg:justify-start" />

            <p className="text-sm leading-relaxed text-[#4F382B] sm:text-base">
              Founded in 1975 on the principles of haute cuisine and warm, attentive hospitality,
              Cuisine Stellaire has orchestrated Manila’s most memorable banquets and grand
              celebrations for over five decades.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#4F382B] sm:text-base">
              From heirloom family recipes passed down across generations to bespoke crimson-and-gold
              event styling, our commitment remains timeless—turning milestone occasions into works
              of culinary art.
            </p>

            {/* Heritage Stats */}
            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-b border-[#D9AF52]/40 py-5 text-center">
              <div>
                <p className="font-display text-2xl font-semibold text-[#73121E] tabular-nums sm:text-3xl">
                  50+
                </p>
                <p className="mt-1 text-xs text-[#6E5445]">Years of Excellence</p>
              </div>
              <div className="border-x border-[#D9AF52]/35 px-2">
                <p className="font-display text-2xl font-semibold text-[#73121E] tabular-nums sm:text-3xl">
                  1,500+
                </p>
                <p className="mt-1 text-xs text-[#6E5445]">Banquets Hosted</p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-[#73121E] tabular-nums sm:text-3xl">
                  4.9★
                </p>
                <p className="mt-1 text-xs text-[#6E5445]">Client Rating</p>
              </div>
            </div>
          </div>

          {/* Arched Gilded Frame */}
          <div className="lg:col-span-6">
            <div className="gilded-frame relative mx-auto max-w-lg rounded-t-[180px] rounded-b-2xl bg-[#FBF6EB] p-3">
              <CornerFlourish className="absolute right-2 bottom-2 rotate-180" />
              <CornerFlourish className="absolute bottom-2 left-2 -rotate-90" />
              <div className="aspect-[4/3] overflow-hidden rounded-t-[168px] rounded-b-xl border border-[#D9AF52]/50">
                <BanquetSceneIllustration kind="about" accentHex="#73121E" />
              </div>
            </div>
          </div>
        </div>

        {/* Portfolio Lace Divider Band */}
        <div className="mt-20">
          <LaceDividerBand label="A Portfolio of Celebrated Moments" className="mb-8" />

          <div className="flex flex-wrap items-center justify-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  filter === cat
                    ? 'crimson-button'
                    : 'border border-[#D9AF52]/60 bg-[#FBF6EB] text-[#4F382B] hover:border-[#73121E] hover:text-[#73121E]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {visibleEvents.map((evt) => (
              <button
                key={evt.id}
                type="button"
                onClick={() => setActiveEvent(evt)}
                className="gilded-frame group relative flex h-full flex-col rounded-t-[110px] rounded-b-xl bg-[#FBF6EB] p-2.5 text-center transition-transform duration-200 hover:-translate-y-1"
              >
                <CornerFlourish className="absolute right-1.5 bottom-1.5 h-7 w-7 rotate-180 opacity-75" />
                <CornerFlourish className="absolute bottom-1.5 left-1.5 h-7 w-7 -rotate-90 opacity-75" />
                <div className="aspect-[4/3] w-full overflow-hidden rounded-t-[100px] rounded-b-lg border border-[#D9AF52]/40">
                  <BanquetSceneIllustration
                    kind={
                      evt.category === 'Weddings'
                        ? 'hero'
                        : evt.category === 'Galas'
                          ? 'buffet'
                          : evt.category === 'Debuts'
                            ? 'auxiliary'
                            : 'seating'
                    }
                    accentHex={evt.accentHex}
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between px-2 pt-4 pb-2">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[#4A0810] group-hover:text-[#73121E]">
                      {evt.category}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#3B261C]">{evt.title}</p>
                  </div>
                  <p className="mt-2 text-xs text-[#6E5445] tabular-nums">
                    {evt.venue} · {evt.guests} Guests
                  </p>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-8 text-center">
            <a
              href="#packages"
              className="gold-button inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-semibold tracking-wide"
            >
              Explore Packages &amp; Menus
              <ArrowDown className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Event Detail Modal */}
      {activeEvent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A060A]/75 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
          onClick={() => setActiveEvent(null)}
        >
          <div
            className="lace-ruffle-modal relative w-full max-w-lg overflow-hidden rounded-2xl bg-[#FBF6EB] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <FloralCornerSwirl position="tl" sizeClass="h-24 w-24" opacityClass="opacity-65" />
            <FloralCornerSwirl position="br" sizeClass="h-24 w-24" opacityClass="opacity-65" />
            <div className="relative z-10">
            <button
              type="button"
              onClick={() => setActiveEvent(null)}
              aria-label="Close event preview"
              className="absolute top-0 right-0 flex h-9 w-9 items-center justify-center rounded-full border border-[#D9AF52]/60 bg-[#FBF6EB] text-[#4A0810] hover:bg-[#F4EAD3]"
            >
              <X className="h-4 w-4" />
            </button>
            <p className="text-xs font-medium tracking-wider text-[#A97A1F] uppercase">
              {activeEvent.category} · {activeEvent.year}
            </p>
            <h3 id="portfolio-modal-title" className="mt-1 font-display text-2xl font-semibold text-[#4A0810]">
              {activeEvent.title}
            </h3>
            <p className="mt-1 text-xs text-[#6E5445] tabular-nums">
              {activeEvent.venue} · {activeEvent.guests} Guests · {activeEvent.motif}
            </p>
            <div className="mt-4 aspect-[16/9] overflow-hidden rounded-xl border border-[#D9AF52]/50">
              <BanquetSceneIllustration kind="about" accentHex={activeEvent.accentHex} />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#4F382B]">{activeEvent.summary}</p>
            <div className="mt-4 border-t border-[#D9AF52]/35 pt-3">
              <p className="text-xs font-semibold text-[#73121E]">Featured Culinary Highlights</p>
              <ul className="mt-1.5 space-y-1 text-sm text-[#4F382B]">
                {activeEvent.highlights.map((h) => (
                  <li key={h}>· {h}</li>
                ))}
              </ul>
            </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
