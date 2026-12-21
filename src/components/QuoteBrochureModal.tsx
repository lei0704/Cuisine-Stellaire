import React, { useEffect, useMemo } from 'react';
import { Printer, X } from 'lucide-react';
import { MENU_DISHES } from '../data/menuData';
import {
  ALL_COLOR_SHADES,
  BACKDROP_ADDONS,
  CENTERPIECE_OPTIONS,
} from '../data/stylingData';
import { DishItem, PackageId, StylingConfig } from '../types/catering';
import {
  PACKAGES,
  calculatePriceBreakdown,
  countSelectionsByBucket,
  formatPeso,
} from '../utils/bookingLogic';
import { CrestSeal, FloralCornerSwirl, VintageDivider } from './OrnateArtwork';

interface QuoteBrochureModalProps {
  open: boolean;
  packageId: PackageId;
  selectedDishIds: string[];
  styling: StylingConfig;
  onClose: () => void;
}

const GROUP_LABELS: Array<{ key: DishItem['bucket']; label: string }> = [
  { key: 'main', label: 'Main Courses' },
  { key: 'pasta', label: 'Pasta Selections' },
  { key: 'soup', label: 'Soup Appetizers' },
  { key: 'fingerFood', label: 'Canapés & Finger Foods' },
  { key: 'dessert', label: 'Fine Desserts' },
  { key: 'drink', label: 'Refreshments & Drinks' },
  { key: 'side', label: 'Side Dishes' },
];

export const QuoteBrochureModal: React.FC<QuoteBrochureModalProps> = ({
  open,
  packageId,
  selectedDishIds,
  styling,
  onClose,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const pkg = PACKAGES[packageId];
  const price = useMemo(
    () => calculatePriceBreakdown(packageId, styling),
    [packageId, styling]
  );
  const counts = useMemo(
    () => countSelectionsByBucket(selectedDishIds),
    [selectedDishIds]
  );

  const selectedDishes = useMemo(
    () =>
      selectedDishIds
        .map((id) => MENU_DISHES.find((d) => d.id === id))
        .filter((d): d is DishItem => Boolean(d)),
    [selectedDishIds]
  );

  const motifColor =
    ALL_COLOR_SHADES.find((c) => c.id === styling.motifColorId) ?? ALL_COLOR_SHADES[0];
  const centerpiece =
    CENTERPIECE_OPTIONS.find((c) => c.id === styling.centerpieceId) ?? CENTERPIECE_OPTIONS[0];
  const activeAddons = BACKDROP_ADDONS.filter((b) =>
    styling.backdropAddonIds.includes(b.id)
  );

  const issuedDate = useMemo(
    () =>
      new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
    []
  );

  if (!open) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#230508]/80 px-3 py-6 backdrop-blur-sm sm:px-6 sm:py-10"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-brochure-title"
      onClick={onClose}
    >
      <div
        id="printable-quote-sheet"
        className="lace-ruffle-modal relative my-4 w-full max-w-3xl overflow-hidden rounded-3xl bg-[#FBF6EB] p-6 text-[#3B261C] shadow-2xl sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <FloralCornerSwirl position="tl" sizeClass="h-24 w-24 sm:h-32 sm:w-32" opacityClass="opacity-55" />
        <FloralCornerSwirl position="tr" sizeClass="h-24 w-24 sm:h-32 sm:w-32" opacityClass="opacity-55" />
        <FloralCornerSwirl position="bl" sizeClass="h-24 w-24 sm:h-32 sm:w-32" opacityClass="opacity-55" />
        <FloralCornerSwirl position="br" sizeClass="h-24 w-24 sm:h-32 sm:w-32" opacityClass="opacity-55" />

        <div className="relative z-10">
          {/* Top close button (hidden when printing) */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quote brochure"
            className="no-print absolute top-0 right-0 flex h-9 w-9 items-center justify-center rounded-full border border-[#D9AF52] bg-[#FBF6EB] text-[#4A0810] transition-colors hover:bg-[#73121E] hover:text-[#FBF6EB]"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Header */}
          <header className="flex flex-col items-center text-center">
            <CrestSeal size="lg" />
            <h2
              id="quote-brochure-title"
              className="mt-2 font-script text-4xl leading-tight text-[#4E3316] sm:text-5xl"
            >
              Cuisine Stellaire
            </h2>
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#A97A1F] uppercase">
              Bespoke Banquet Proposal &amp; Menu Brochure
            </p>
            <p className="mt-1 text-xs text-[#6E5445]">
              Prepared on {issuedDate} · Est. 1975
            </p>
          </header>

          <VintageDivider className="my-5" />

          {/* Package & Pricing Summary */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#D9AF52]/55 bg-[#F4EAD3]/55 p-5">
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#73121E] uppercase">
                Selected Banquet Package
              </p>
              <p className="mt-1 font-display text-2xl font-semibold text-[#4A0810]">
                {pkg.label} · {styling.guestCount} Guests
              </p>
              <p className="text-xs italic text-[#6E5445]">{pkg.tagline}</p>

              <ul className="mt-3 space-y-1 text-xs text-[#4F382B]">
                {pkg.inclusions.map((inc) => (
                  <li key={inc}>· {inc}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#D9AF52]/55 bg-[#F4EAD3]/55 p-5 text-xs">
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#73121E] uppercase">
                Itemized Estimate
              </p>
              <div className="mt-3 space-y-1.5 border-b border-[#D9AF52]/40 pb-3 text-[#4F382B]">
                <div className="flex justify-between tabular-nums">
                  <span>{pkg.label} ({pkg.pax} pax base)</span>
                  <span className="font-medium">{formatPeso(price.basePackagePrice)}</span>
                </div>
                {price.extraGuests > 0 && (
                  <div className="flex justify-between tabular-nums">
                    <span>+{price.extraGuests} extra guests ({formatPeso(pkg.extraGuestRate)} ea.)</span>
                    <span>{formatPeso(price.extraGuestFee)}</span>
                  </div>
                )}
                {price.tiffanyChairsFee > 0 && (
                  <div className="flex justify-between tabular-nums">
                    <span>Tiffany Chairs ({styling.guestCount} guests)</span>
                    <span>{formatPeso(price.tiffanyChairsFee)}</span>
                  </div>
                )}
                {price.centerpieceFee > 0 && (
                  <div className="flex justify-between tabular-nums">
                    <span>{centerpiece.styleTag} Centerpiece</span>
                    <span>{formatPeso(price.centerpieceFee)}</span>
                  </div>
                )}
                {price.backdropFee > 0 && (
                  <div className="flex justify-between tabular-nums">
                    <span>Backdrop &amp; Stage Enhancements</span>
                    <span>{formatPeso(price.backdropFee)}</span>
                  </div>
                )}
              </div>
              <div className="mt-3 flex items-baseline justify-between font-display text-xl font-semibold text-[#73121E] tabular-nums">
                <span>Estimated Total</span>
                <span>{formatPeso(price.totalAmount)}</span>
              </div>
              <p className="mt-2 text-[11px] text-[#6E5445]">
                Includes Unlimited Steamed White Rice, linen dressing, brass chafers, and uniformed waitstaff service.
              </p>
            </div>
          </div>

          {/* Styling Details */}
          <div className="mt-6 rounded-2xl border border-[#D9AF52]/45 bg-white/75 p-5 text-xs">
            <p className="text-[11px] font-semibold tracking-[0.16em] text-[#73121E] uppercase">
              Dining Setup &amp; Styling Preferences
            </p>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div>
                <span className="block text-[11px] text-[#6E5445]">Motif Color</span>
                <span className="mt-0.5 inline-flex items-center gap-2 font-semibold text-[#4A0810]">
                  <span
                    className="inline-block h-3.5 w-3.5 rounded-full border border-black/20"
                    style={{ backgroundColor: motifColor.hex }}
                  />
                  {motifColor.name}
                </span>
              </div>
              <div>
                <span className="block text-[11px] text-[#6E5445]">Table Centerpiece</span>
                <span className="mt-0.5 block font-semibold text-[#4A0810]">
                  {centerpiece.name}
                </span>
              </div>
              <div>
                <span className="block text-[11px] text-[#6E5445]">Backdrop &amp; Stage</span>
                <span className="mt-0.5 block font-semibold text-[#4A0810]">
                  {activeAddons.length > 0
                    ? activeAddons.map((a) => a.label).join(', ')
                    : 'Classic Draped Panel'}
                </span>
              </div>
            </div>
            {styling.customBackdropText.trim() && (
              <p className="mt-3 border-t border-[#D9AF52]/30 pt-2.5 text-[#4F382B]">
                <strong className="text-[#4A0810]">Custom Monogram / Title:</strong>{' '}
                “{styling.customBackdropText.trim()}”
              </p>
            )}
          </div>

          {/* Selected Menu Breakdown */}
          <div className="mt-6 rounded-2xl border border-[#D9AF52]/45 bg-white/75 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#73121E] uppercase">
                Curated Menu Selections
              </p>
              <p className="text-xs text-[#6E5445] tabular-nums">
                Mains {counts.main}/{pkg.limits.main} · Total Dishes: {selectedDishes.length}
              </p>
            </div>

            {selectedDishes.length === 0 ? (
              <p className="mt-3 text-xs italic text-[#6E5445]">
                No dishes selected yet — choose your preferred viands, pasta, soups, desserts,
                drinks, and sides in the Packages &amp; Menu section to populate this brochure.
              </p>
            ) : (
              <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {GROUP_LABELS.map(({ key, label }) => {
                  const dishesInGroup = selectedDishes.filter((d) => d.bucket === key);
                  if (dishesInGroup.length === 0) return null;
                  return (
                    <div key={key} className="text-xs">
                      <p className="font-semibold text-[#4A0810]">
                        {label}{' '}
                        <span className="font-normal text-[#A97A1F] tabular-nums">
                          ({dishesInGroup.length}/{pkg.limits[key]})
                        </span>
                      </p>
                      <ul className="mt-1 space-y-0.5 text-[#4F382B]">
                        {dishesInGroup.map((d) => (
                          <li key={d.id}>· {d.name}</li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Contact Footer inside brochure */}
          <div className="mt-6 border-t border-[#D9AF52]/45 pt-4 text-center text-xs text-[#5E4436]">
            <p className="font-display text-sm font-semibold text-[#4A0810]">
              Cuisine Stellaire Catering Services
            </p>
            <p className="mt-0.5">
              cuisinestellaire@gmail.com · 0987 - 654 - 3210
            </p>
            <p className="mt-1 text-[11px] italic text-[#7D6553]">
              Final quotation and menu availability are confirmed during your complimentary private food tasting.
            </p>
          </div>

          {/* Action buttons (hidden in print) */}
          <div className="no-print mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handlePrint}
              className="crimson-button inline-flex items-center gap-2 rounded-full px-7 py-2.5 text-xs font-semibold tracking-wider uppercase"
            >
              <Printer className="h-4 w-4" />
              Print / Save as PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-[#D9AF52] bg-[#FBF6EB] px-6 py-2.5 text-xs font-semibold text-[#4A0810] hover:bg-[#F4EAD3]"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
