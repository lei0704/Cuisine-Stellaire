import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import {
  ALL_COLOR_SHADES,
  BACKDROP_ADDONS,
  CENTERPIECE_OPTIONS,
  COLOR_FAMILIES,
  SETUP_SHOWCASE_CARDS,
} from '../data/stylingData';
import { PackageId, StylingConfig } from '../types/catering';
import { PACKAGES, TIFFANY_CHAIR_FEE_PER_GUEST, formatPeso } from '../utils/bookingLogic';
import {
  BanquetSceneIllustration,
  CornerFlourish,
  CrestSeal,
  LaceSectionDecor,
  VintageDivider,
} from './OrnateArtwork';

interface SetupStylingSectionProps {
  packageId: PackageId;
  styling: StylingConfig;
  onChangeStyling: (next: StylingConfig) => void;
}

export const SetupStylingSection: React.FC<SetupStylingSectionProps> = ({
  packageId,
  styling,
  onChangeStyling,
}) => {
  const [selectedFamilyId, setSelectedFamilyId] = useState<string>('all');
  const pkg = PACKAGES[packageId];

  const activeColor =
    ALL_COLOR_SHADES.find((c) => c.id === styling.motifColorId) ?? ALL_COLOR_SHADES[0];

  const visibleFamilies =
    selectedFamilyId === 'all'
      ? COLOR_FAMILIES
      : COLOR_FAMILIES.filter((f) => f.id === selectedFamilyId);

  const adjustGuests = (delta: number) => {
    const next = Math.max(50, Math.min(500, styling.guestCount + delta));
    onChangeStyling({ ...styling, guestCount: next });
  };

  const toggleAddon = (id: string) => {
    const exists = styling.backdropAddonIds.includes(id);
    const next = exists
      ? styling.backdropAddonIds.filter((item) => item !== id)
      : [...styling.backdropAddonIds, id];
    onChangeStyling({ ...styling, backdropAddonIds: next });
  };

  return (
    <section
      id="setup"
      className="relative overflow-hidden bg-transparent py-16 sm:py-24"
      aria-labelledby="setup-heading"
    >
      <LaceSectionDecor floralSize="h-44 w-44 sm:h-56 sm:w-56" floralOpacity="opacity-55" />
      <div className="relative z-10 mx-auto max-w-[1200px] px-8 sm:px-10 lg:px-12">
        <div className="text-center">
          <p className="font-display text-sm italic text-[#A97A1F]">
            Bespoke Banquet Architecture
          </p>
          <h2
            id="setup-heading"
            className="mt-1 font-display text-[clamp(2rem,3.4vw,2.75rem)] font-semibold text-[#4A0810] [text-wrap:balance]"
          >
            Dining Setup &amp; Event Styling Configurator
          </h2>
          <VintageDivider className="mx-auto my-4 max-w-md" />
        </div>

        {/* Main 2-Column Split */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Interactive Configurator Controls */}
          <div className="gilded-frame relative space-y-6 rounded-2xl bg-[#FBF6EB] p-5 sm:p-7 lg:col-span-6">
            <CornerFlourish className="absolute top-1.5 left-1.5 h-8 w-8 opacity-80" />
            <CornerFlourish className="absolute top-1.5 right-1.5 h-8 w-8 rotate-90 opacity-80" />
            <CornerFlourish className="absolute bottom-1.5 left-1.5 h-8 w-8 -rotate-90 opacity-80" />
            <CornerFlourish className="absolute right-1.5 bottom-1.5 h-8 w-8 rotate-180 opacity-80" />
            {/* Guest Count + Tiffany Upgrade */}
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#D9AF52]/35 pb-5">
              <div>
                <label
                  htmlFor="guest-count-input"
                  className="font-display text-lg font-semibold text-[#4A0810]"
                >
                  Guest Count
                </label>
                <p className="mt-0.5 text-xs text-[#6E5445] tabular-nums">
                  {pkg.label} base covers {pkg.pax} guests ({formatPeso(pkg.extraGuestRate)} per extra guest)
                </p>

                <div className="mt-3 inline-flex items-center rounded-full border border-[#D9AF52] bg-[#F4EAD3] p-1">
                  <button
                    type="button"
                    onClick={() => adjustGuests(-10)}
                    aria-label="Decrease guest count by 10"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FBF6EB] text-[#4A0810] hover:bg-[#73121E] hover:text-[#FBF6EB]"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <input
                    id="guest-count-input"
                    type="number"
                    min={50}
                    max={500}
                    value={styling.guestCount}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      if (!Number.isNaN(val)) {
                        onChangeStyling({
                          ...styling,
                          guestCount: Math.max(1, Math.min(500, val)),
                        });
                      }
                    }}
                    className="w-24 bg-transparent text-center font-display text-lg font-semibold text-[#4A0810] tabular-nums focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => adjustGuests(10)}
                    aria-label="Increase guest count by 10"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FBF6EB] text-[#4A0810] hover:bg-[#73121E] hover:text-[#FBF6EB]"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <label className="mt-3 flex cursor-pointer items-center gap-2.5 text-xs font-medium text-[#4F382B]">
                  <input
                    type="checkbox"
                    checked={styling.tiffanyChairs}
                    onChange={(e) =>
                      onChangeStyling({ ...styling, tiffanyChairs: e.target.checked })
                    }
                    className="h-4 w-4 accent-[#73121E]"
                  />
                  Tiffany Chairs Upgrade ({formatPeso(TIFFANY_CHAIR_FEE_PER_GUEST)} / guest)
                </label>
              </div>
              <CrestSeal size="lg" className="hidden sm:inline-flex" />
            </div>

            {/* Motif & Color Scheme (ALL basic colors & shades) */}
            <div className="border-b border-[#D9AF52]/35 pb-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-[#4A0810]">
                  Motif &amp; Color Scheme
                </h3>
                <span className="inline-flex items-center gap-2 text-xs font-medium text-[#4F382B]">
                  <span
                    className="h-4 w-4 rounded-full border border-[#3B261C]/30"
                    style={{ backgroundColor: activeColor.hex }}
                  />
                  {activeColor.name}
                </span>
              </div>

              <p className="mt-1 text-xs text-[#6E5445]">
                Browse all basic colors and curated banquet shades below.
              </p>

              {/* Color family filter buttons */}
              <div className="mt-3 flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedFamilyId('all')}
                  className={`rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${
                    selectedFamilyId === 'all'
                      ? 'crimson-button'
                      : 'border border-[#D9AF52]/50 bg-[#F4EAD3] text-[#4F382B] hover:border-[#73121E]'
                  }`}
                >
                  All Colors (48)
                </button>
                {COLOR_FAMILIES.map((family) => (
                  <button
                    key={family.id}
                    type="button"
                    onClick={() => setSelectedFamilyId(family.id)}
                    className={`rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${
                      selectedFamilyId === family.id
                        ? 'crimson-button'
                        : 'border border-[#D9AF52]/50 bg-[#F4EAD3] text-[#4F382B] hover:border-[#73121E]'
                    }`}
                  >
                    {family.name.split(' & ')[0]}
                  </button>
                ))}
              </div>

              {/* Scrollable swatch directory */}
              <div className="mt-3 max-h-56 space-y-3 overflow-y-auto rounded-xl border border-[#D9AF52]/40 bg-[#F4EAD3]/55 p-3">
                {visibleFamilies.map((family) => (
                  <div key={family.id}>
                    <p className="mb-1.5 text-[11px] font-semibold tracking-wider text-[#73121E] uppercase">
                      {family.name}
                    </p>
                    <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                      {family.shades.map((shade) => {
                        const isPicked = shade.id === styling.motifColorId;
                        return (
                          <button
                            key={shade.id}
                            type="button"
                            onClick={() =>
                              onChangeStyling({ ...styling, motifColorId: shade.id })
                            }
                            aria-pressed={isPicked}
                            className={`flex items-center gap-2 rounded-lg border px-2 py-1.5 text-left text-xs transition-all ${
                              isPicked
                                ? 'border-[#73121E] bg-[#FBF6EB] font-semibold text-[#4A0810] shadow-sm'
                                : 'border-[#D9AF52]/35 bg-[#FBF6EB]/80 text-[#4F382B] hover:border-[#C6932E]'
                            }`}
                          >
                            <span
                              className="h-4 w-4 shrink-0 rounded-full border border-black/15"
                              style={{ backgroundColor: shade.hex }}
                            />
                            <span className="truncate">{shade.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Table Centerpieces */}
            <div className="border-b border-[#D9AF52]/35 pb-5">
              <label
                htmlFor="centerpiece-select"
                className="font-display text-lg font-semibold text-[#4A0810]"
              >
                Table Centerpieces
              </label>
              <select
                id="centerpiece-select"
                value={styling.centerpieceId}
                onChange={(e) =>
                  onChangeStyling({ ...styling, centerpieceId: e.target.value })
                }
                className="mt-2 w-full rounded-lg border border-[#D9AF52] bg-[#FBF6EB] px-3.5 py-2.5 text-sm text-[#3B261C]"
              >
                {CENTERPIECE_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.name} {opt.fee === 0 ? '(Included)' : `(+${formatPeso(opt.fee)})`}
                  </option>
                ))}
              </select>

              <div className="mt-3 space-y-2">
                {CENTERPIECE_OPTIONS.map((opt) => (
                  <label
                    key={opt.id}
                    className={`flex cursor-pointer items-start gap-2.5 rounded-lg border px-3 py-2 text-xs transition-colors ${
                      styling.centerpieceId === opt.id
                        ? 'border-[#73121E] bg-[#F4EAD3]/90'
                        : 'border-[#D9AF52]/30 hover:bg-[#F4EAD3]/40'
                    }`}
                  >
                    <input
                      type="radio"
                      name="centerpiece-radio"
                      checked={styling.centerpieceId === opt.id}
                      onChange={() =>
                        onChangeStyling({ ...styling, centerpieceId: opt.id })
                      }
                      className="mt-0.5 accent-[#73121E]"
                    />
                    <span>
                      <span className="font-semibold text-[#4A0810]">{opt.name}</span>{' '}
                      <span className="text-[#A97A1F]">
                        · {opt.fee === 0 ? 'Included' : `+${formatPeso(opt.fee)}`}
                      </span>
                      <span className="mt-0.5 block text-[#6E5445]">{opt.description}</span>
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Backdrop & Stage Customizer + Custom Monogram Input */}
            <div>
              <h3 className="font-display text-lg font-semibold text-[#4A0810]">
                Backdrop &amp; Stage Customizer
              </h3>
              <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {BACKDROP_ADDONS.map((addon) => (
                  <label
                    key={addon.id}
                    className="flex cursor-pointer items-center gap-2 text-xs text-[#4F382B]"
                  >
                    <input
                      type="checkbox"
                      checked={styling.backdropAddonIds.includes(addon.id)}
                      onChange={() => toggleAddon(addon.id)}
                      className="h-4 w-4 accent-[#73121E]"
                    />
                    <span>
                      {addon.label}{' '}
                      <span className="text-[#A97A1F]">
                        {addon.fee === 0 ? '(Incl.)' : `(+${formatPeso(addon.fee)})`}
                      </span>
                    </span>
                  </label>
                ))}
              </div>

              <label
                htmlFor="backdrop-text-input"
                className="mt-4 block text-xs font-semibold text-[#73121E]"
              >
                Custom Backdrop Text / Monogram
              </label>
              <input
                id="backdrop-text-input"
                type="text"
                maxLength={60}
                placeholder="e.g., Celebrate Our Golden Union"
                value={styling.customBackdropText}
                onChange={(e) =>
                  onChangeStyling({ ...styling, customBackdropText: e.target.value })
                }
                className="mt-1.5 w-full rounded-lg border border-[#D9AF52] bg-[#FBF6EB] px-3.5 py-2.5 text-sm text-[#3B261C] placeholder:text-[#9A8574]"
              />

              {/* Live Motif & Monogram Backdrop Preview */}
              <div
                className="mt-4 overflow-hidden rounded-xl border-2 border-[#D9AF52] p-5 text-center transition-colors"
                style={{
                  backgroundColor: activeColor.hex,
                  color: activeColor.textOnColor === 'light' ? '#FBF6EB' : '#3B261C',
                }}
                aria-label="Live backdrop monogram preview"
              >
                <p className="text-[11px] tracking-[0.2em] uppercase opacity-80">
                  Live Stage Preview · {activeColor.name}
                </p>
                <p className="mt-2 font-display text-2xl font-semibold italic leading-snug">
                  {styling.customBackdropText.trim() || 'Cuisine Stellaire Banquet'}
                </p>
                <p className="mt-1 text-xs opacity-85 tabular-nums">
                  {styling.guestCount} Guests ·{' '}
                  {CENTERPIECE_OPTIONS.find((c) => c.id === styling.centerpieceId)?.styleTag}
                </p>
              </div>
            </div>
          </div>

          {/* Right: 3 Tall Arched Dining & Decor Showcase Cards */}
          <div className="space-y-6 lg:col-span-6">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {SETUP_SHOWCASE_CARDS.map((card) => (
                <div
                  key={card.id}
                  className="gilded-frame flex h-full flex-col rounded-t-[96px] rounded-b-xl bg-[#FBF6EB] p-2.5 text-center"
                >
                  <div className="aspect-[3/4] w-full overflow-hidden rounded-t-[86px] rounded-b-lg border border-[#D9AF52]/45 sm:aspect-[3/4] lg:aspect-[16/7] xl:aspect-[3/4]">
                    <BanquetSceneIllustration kind={card.kind} accentHex={activeColor.hex} />
                  </div>
                  <h3 className="mt-3 font-display text-base font-semibold text-[#4A0810]">
                    {card.title}
                  </h3>
                  <p className="mt-1 px-1 pb-2 text-xs leading-relaxed text-[#6E5445]">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Event Styling & Decor Notes Card */}
            <div className="gilded-frame relative rounded-2xl bg-[#FBF6EB] p-6">
              <CornerFlourish className="absolute top-1.5 left-1.5 h-8 w-8 opacity-75" />
              <CornerFlourish className="absolute top-1.5 right-1.5 h-8 w-8 rotate-90 opacity-75" />
              <CornerFlourish className="absolute bottom-1.5 left-1.5 h-8 w-8 -rotate-90 opacity-75" />
              <CornerFlourish className="absolute right-1.5 bottom-1.5 h-8 w-8 rotate-180 opacity-75" />
              <h3 className="font-display text-xl font-semibold text-[#4A0810]">
                Event Styling &amp; Decor Inclusions
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4F382B]">
                Every Cuisine Stellaire reception is styled from arrival arch to last dessert coupe,
                coordinating damask table linens, brass chafers, floral risers, satin chair ribbons,
                and printed calligraphy menus directly to your chosen motif shade.
              </p>
              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#D9AF52]/35 pt-4 text-xs text-[#4F382B]">
                <div>· Dressed Buffet &amp; Risers</div>
                <div>· Antique Gold Charger Plates</div>
                <div>· Custom Stage Backdrop Panel</div>
                <div>· Dedicated Cake &amp; Gift Salon</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
