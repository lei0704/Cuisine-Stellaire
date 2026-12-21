import React, { useMemo, useState } from 'react';
import { AlertCircle, Check, ChevronLeft, ChevronRight, Maximize2, Plus, Printer, Trash2 } from 'lucide-react';
import { MENU_DISHES, MENU_TABS } from '../data/menuData';
import { DishItem, MenuTabId, PackageId } from '../types/catering';
import {
  PACKAGE_LIST,
  PACKAGES,
  countSelectionsByBucket,
  formatPeso,
} from '../utils/bookingLogic';
import {
  CornerFlourish,
  CrestSeal,
  LaceDividerBand,
  LaceSectionDecor,
  VintageDivider,
  getDishPhotoMeta,
} from './OrnateArtwork';

interface PackagesMenuSectionProps {
  selectedPackageId: PackageId;
  selectedDishIds: string[];
  totalAmount: number;
  limitNotice: string | null;
  onSelectPackage: (pkgId: PackageId) => void;
  onToggleDish: (dish: DishItem) => void;
  onClearMenu: () => void;
  onProceedToBooking: () => void;
  onInspectDish?: (dish: DishItem) => void;
  onOpenQuote?: () => void;
}

interface FloatingPlateProps {
  dish: DishItem;
  size: 'center' | 'flank' | 'thumb';
  isSelected: boolean;
  isFocused?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
}

const FloatingRoundPlate: React.FC<FloatingPlateProps> = ({
  dish,
  size,
  isSelected,
  isFocused = false,
  onClick,
  ariaLabel,
}) => {
  const { url, isSeamlessPlate } = getDishPhotoMeta(dish);

  const dims =
    size === 'center'
      ? 'h-60 w-60 sm:h-76 sm:w-76 md:h-80 md:w-80'
      : size === 'flank'
        ? 'h-44 w-44 sm:h-52 sm:w-52 md:h-56 md:w-56'
        : 'h-16 w-16 sm:h-20 sm:w-20';

  const imgScale = isSeamlessPlate
    ? 'scale-[1.24] object-center'
    : 'scale-[1.06] object-center';

  const focusClasses =
    size === 'center'
      ? 'opacity-100 blur-0 scale-100 z-20'
      : size === 'flank'
        ? 'opacity-55 blur-[3.5px] scale-90 hover:opacity-80 hover:blur-[1.5px] z-10 cursor-pointer'
        : isFocused
          ? 'opacity-100 blur-0 scale-105 ring-2 ring-[#73121E] ring-offset-2 ring-offset-[#F4EAD3]'
          : isSelected
            ? 'opacity-95 blur-0 hover:scale-105 ring-2 ring-[#D9AF52] ring-offset-2 ring-offset-[#F4EAD3]'
            : 'opacity-65 blur-[0.8px] hover:opacity-100 hover:blur-0 hover:scale-105';

  const plateRimShadow =
    size === 'center'
      ? 'drop-shadow-[0_26px_30px_rgba(62,14,20,0.28)]'
      : size === 'flank'
        ? 'drop-shadow-[0_14px_20px_rgba(62,14,20,0.16)]'
        : 'drop-shadow-[0_6px_10px_rgba(62,14,20,0.18)]';

  const rimBorder = isSelected
    ? 'ring-[3px] ring-[#73121E] border-[3px] border-[#F7E5A8]'
    : size === 'center'
      ? 'border-[3px] border-[#E5BC5E]'
      : 'border-2 border-[#D9AF52]/75';

  const innerContent = (
    <div className={`relative flex items-center justify-center rounded-full ${dims} ${plateRimShadow}`}>
      {/* Decorative antique gold outer halo on center active plate only */}
      {size === 'center' && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-3 rounded-full border border-dashed border-[#D9AF52]/70"
        />
      )}

      <div
        className={`relative h-full w-full overflow-hidden rounded-full bg-[#FBF6EB] transition-all duration-500 ${rimBorder}`}
      >
        <img
          src={url}
          alt={size === 'center' ? dish.name : `${dish.name} plate preview`}
          referrerPolicy="no-referrer"
          className={`h-full w-full object-cover transition-transform duration-500 ${imgScale} ${
            size === 'center' ? 'group-hover:scale-[1.28]' : ''
          }`}
        />
        {/* Subtle inner specular rim highlight */}
        <div className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_18px_rgba(60,34,14,0.14)]" />
      </div>

      {/* Selected crimson-gold seal badge */}
      {isSelected && size !== 'flank' && (
        <span
          aria-hidden="true"
          className={`absolute flex items-center justify-center rounded-full border border-[#F7E5A8] bg-[#73121E] text-[#FBF6EB] shadow-md ${
            size === 'center' ? 'top-2 right-2 h-10 w-10' : '-top-1 -right-1 h-5 w-5'
          }`}
        >
          <Check className={size === 'center' ? 'h-5 w-5' : 'h-3 w-3'} />
        </span>
      )}
      {size === 'center' && onClick && (
        <span
          aria-hidden="true"
          className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-full border border-[#D9AF52] bg-[#FBF6EB]/90 text-[#4A0810] opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100"
        >
          <Maximize2 className="h-3.5 w-3.5" />
        </span>
      )}
    </div>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={ariaLabel ?? `Focus ${dish.name}`}
        className={`group shrink-0 rounded-full bg-transparent transition-all duration-500 ease-out focus-visible:outline-2 focus-visible:outline-[#D9AF52] ${focusClasses}`}
      >
        {innerContent}
      </button>
    );
  }

  return (
    <div className={`group relative shrink-0 transition-all duration-500 ease-out ${focusClasses}`}>
      {innerContent}
    </div>
  );
};

interface RoundPlateSpotlightProps {
  dishes: DishItem[];
  selectedDishIds: string[];
  getDisabledReason: (dish: DishItem) => string | null;
  onToggleDish: (dish: DishItem) => void;
  onInspectDish?: (dish: DishItem) => void;
  heading?: string;
  subtitle?: string;
}

const RoundPlateSpotlight: React.FC<RoundPlateSpotlightProps> = ({
  dishes,
  selectedDishIds,
  getDisabledReason,
  onToggleDish,
  onInspectDish,
  heading,
  subtitle,
}) => {
  const [focusIndex, setFocusIndex] = useState(0);

  if (dishes.length === 0) return null;

  const safeIdx = ((focusIndex % dishes.length) + dishes.length) % dishes.length;
  const prevIdx = (safeIdx + dishes.length - 1) % dishes.length;
  const nextIdx = (safeIdx + 1) % dishes.length;

  const focusedDish = dishes[safeIdx];
  const prevDish = dishes[prevIdx];
  const nextDish = dishes[nextIdx];

  const isSelected = selectedDishIds.includes(focusedDish.id);
  const disabledReason = getDisabledReason(focusedDish);

  const categoryLabel =
    focusedDish.bucket === 'soup'
      ? 'Soup Appetizer'
      : focusedDish.bucket === 'fingerFood'
        ? 'Finger Food / Canapé'
        : focusedDish.bucket === 'main'
          ? `Main Course · ${focusedDish.category.charAt(0).toUpperCase()}${focusedDish.category.slice(1)}`
          : focusedDish.category.charAt(0).toUpperCase() + focusedDish.category.slice(1);

  return (
    <div className="pt-4">
      {(heading || subtitle) && (
        <div className="mb-4 text-center">
          {heading && (
            <h3 className="font-display text-2xl font-semibold text-[#4A0810]">{heading}</h3>
          )}
          {subtitle && (
            <p className="mt-1 text-xs text-[#6E5445] tabular-nums">{subtitle}</p>
          )}
        </div>
      )}

      {/* Seamless Floating Round-Plate Spotlight Stage (No Heavy Box Background) */}
      <div className="relative mx-auto flex max-w-5xl items-center justify-center gap-4 px-2 py-6 sm:gap-10">
        {/* Left blurred flanking plate (hidden on very small screens) */}
        {dishes.length > 1 && (
          <div className="hidden flex-col items-center sm:flex">
            <FloatingRoundPlate
              dish={prevDish}
              size="flank"
              isSelected={selectedDishIds.includes(prevDish.id)}
              onClick={() => setFocusIndex(prevIdx)}
              ariaLabel={`View previous dish ${prevDish.name}`}
            />
            <span className="mt-3 max-w-[140px] truncate text-xs text-[#6E5445]/75">
              {prevDish.name}
            </span>
          </div>
        )}

        {/* Left Arrow Button */}
        <button
          type="button"
          onClick={() => setFocusIndex(prevIdx)}
          aria-label={`Previous dish`}
          className="z-30 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D9AF52] bg-[#FBF6EB] text-[#4A0810] shadow-md transition-all hover:scale-105 hover:bg-[#73121E] hover:text-[#FBF6EB]"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        {/* Center Crisp Spotlight Round Plate */}
        <div key={focusedDish.id} className="relative flex flex-col items-center animate-slide-swap">
          <FloatingRoundPlate
            dish={focusedDish}
            size="center"
            isSelected={isSelected}
            onClick={onInspectDish ? () => onInspectDish(focusedDish) : undefined}
            ariaLabel={`Inspect ${focusedDish.name} full-size`}
          />
          <p className="mt-4 text-xs font-medium tracking-wide text-[#A97A1F] tabular-nums">
            {safeIdx + 1} / {dishes.length} · {categoryLabel}
            {focusedDish.isSignature ? ' · House Signature' : ''}
          </p>
        </div>

        {/* Right Arrow Button */}
        <button
          type="button"
          onClick={() => setFocusIndex(nextIdx)}
          aria-label={`Next dish`}
          className="z-30 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D9AF52] bg-[#FBF6EB] text-[#4A0810] shadow-md transition-all hover:scale-105 hover:bg-[#73121E] hover:text-[#FBF6EB]"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Right blurred flanking plate */}
        {dishes.length > 1 && (
          <div className="hidden flex-col items-center sm:flex">
            <FloatingRoundPlate
              dish={nextDish}
              size="flank"
              isSelected={selectedDishIds.includes(nextDish.id)}
              onClick={() => setFocusIndex(nextIdx)}
              ariaLabel={`View next dish ${nextDish.name}`}
            />
            <span className="mt-3 max-w-[140px] truncate text-xs text-[#6E5445]/75">
              {nextDish.name}
            </span>
          </div>
        )}
      </div>

      {/* Focused Dish Details (Directly Below Floating Center Plate — Invisible Canvas) */}
      <div className="mx-auto max-w-xl px-4 text-center">
        <h3 className="font-display text-2xl font-semibold text-[#4A0810] sm:text-3xl [text-wrap:balance]">
          {focusedDish.name}
        </h3>
        <p className="mt-1 font-display text-sm italic text-[#6E5445] sm:text-base">
          {focusedDish.subtitle}
        </p>

        <p className="mx-auto mt-3 max-w-lg text-xs leading-relaxed text-[#4F3528] sm:text-sm">
          <span className="font-semibold text-[#73121E]">Main ingredients: </span>
          {focusedDish.ingredients.join(', ')}
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => onToggleDish(focusedDish)}
            aria-pressed={isSelected}
            aria-label={isSelected ? `Remove ${focusedDish.name} from menu` : `Select ${focusedDish.name}`}
            className={`inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-xs font-semibold tracking-wider uppercase transition-transform hover:scale-[1.02] active:scale-[0.98] ${
              isSelected
                ? 'crimson-button'
                : disabledReason
                  ? 'border border-[#D9AF52]/65 bg-[#EAE0CC] text-[#7D6857] hover:border-[#73121E]/60'
                  : 'gold-button'
            }`}
          >
            {isSelected ? (
              <>
                <Check className="h-4 w-4" />
                Selected in Menu
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" />
                Add to Menu
              </>
            )}
          </button>
        </div>
      </div>

      {/* Quick-Select Round Plate Selector Row (Invisible Background) */}
      <div
        className="mx-auto mt-8 flex max-w-4xl items-start justify-center gap-3 overflow-x-auto px-4 pt-2 pb-3 sm:flex-wrap sm:gap-5"
        role="group"
        aria-label="Browse all dishes in category"
      >
        {dishes.map((dish, idx) => {
          const isFocused = idx === safeIdx;
          const dishSelected = selectedDishIds.includes(dish.id);
          return (
            <div key={dish.id} className="flex w-20 shrink-0 flex-col items-center text-center sm:w-24">
              <FloatingRoundPlate
                dish={dish}
                size="thumb"
                isSelected={dishSelected}
                isFocused={isFocused}
                onClick={() => setFocusIndex(idx)}
                ariaLabel={`Focus ${dish.name}`}
              />
              <span
                className={`mt-2 line-clamp-2 text-[11px] leading-tight transition-colors ${
                  isFocused
                    ? 'font-semibold text-[#4A0810]'
                    : dishSelected
                      ? 'font-medium text-[#73121E]'
                      : 'text-[#6E5445]/80'
                }`}
              >
                {dish.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const PackagesMenuSection: React.FC<PackagesMenuSectionProps> = ({
  selectedPackageId,
  selectedDishIds,
  totalAmount,
  limitNotice,
  onSelectPackage,
  onToggleDish,
  onClearMenu,
  onProceedToBooking,
  onInspectDish,
  onOpenQuote,
}) => {
  const [activeTab, setActiveTab] = useState<MenuTabId>('beef');

  const activePackage = PACKAGES[selectedPackageId];
  const counts = useMemo(() => countSelectionsByBucket(selectedDishIds), [selectedDishIds]);

  const tabDishes = useMemo(
    () => MENU_DISHES.filter((d) => d.category === activeTab),
    [activeTab]
  );

  const soupDishes = useMemo(
    () => tabDishes.filter((d) => d.bucket === 'soup'),
    [tabDishes]
  );
  const fingerFoodDishes = useMemo(
    () => tabDishes.filter((d) => d.bucket === 'fingerFood'),
    [tabDishes]
  );

  const getDisabledReason = (dish: DishItem): string | null => {
    if (selectedDishIds.includes(dish.id)) return null;
    const limit = activePackage.limits[dish.bucket];
    if (limit === 0) return 'Not included in this package';
    if (counts[dish.bucket] >= limit) return 'Limit reached';
    return null;
  };

  const mainFull = counts.main >= activePackage.limits.main;

  return (
    <section
      id="packages"
      className="relative overflow-hidden bg-transparent py-16 sm:py-24"
      aria-labelledby="packages-heading"
    >
      {/* Subtle damask lace wash, side filigree rails & floral corner swirls */}
      <LaceSectionDecor showDamaskWash floralSize="h-44 w-44 sm:h-56 sm:w-56" floralOpacity="opacity-55" />

      <div className="relative z-10 mx-auto max-w-[1200px] px-8 sm:px-10 lg:px-12">
        <div className="text-center">
          <p className="font-display text-sm italic text-[#A97A1F]">Curated Banquet Offerings</p>
          <h2
            id="packages-heading"
            className="mt-1 font-display text-[clamp(2rem,3.4vw,2.75rem)] font-semibold text-[#4A0810] [text-wrap:balance]"
          >
            Packages &amp; Menu Selection
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-[#5E4436] sm:text-base">
            Choose your banquet package below. Main courses share one combined total across Beef,
            Pork, Chicken, Seafood, and Vegetables.
          </p>
        </div>

        {/* Three Ornate Package Cards */}
        <div className="mt-10 grid grid-cols-1 gap-7 lg:grid-cols-3 lg:items-stretch">
          {PACKAGE_LIST.map((pkg) => {
            const isActive = pkg.id === selectedPackageId;
            return (
              <div
                key={pkg.id}
                className={`relative flex flex-col rounded-2xl bg-[#FBF6EB] p-6 text-center transition-transform duration-200 sm:p-7 ${
                  pkg.featured
                    ? 'gilded-frame-featured lg:-my-2'
                    : 'gilded-frame'
                } ${isActive ? 'ring-2 ring-[#73121E] ring-offset-2 ring-offset-[#F4EAD3]' : ''}`}
              >
                <CornerFlourish className="absolute top-1.5 left-1.5 h-9 w-9 opacity-85" />
                <CornerFlourish className="absolute top-1.5 right-1.5 h-9 w-9 rotate-90 opacity-85" />
                <CornerFlourish className="absolute bottom-1.5 left-1.5 h-9 w-9 -rotate-90 opacity-85" />
                <CornerFlourish className="absolute right-1.5 bottom-1.5 h-9 w-9 rotate-180 opacity-85" />
                <div className="-mt-11 mb-3 flex justify-center">
                  <CrestSeal size="md" />
                </div>

                {pkg.featured && (
                  <p className="mb-1 text-[11px] font-semibold tracking-[0.18em] text-[#73121E] uppercase">
                    Most Requested
                  </p>
                )}

                <h3 className="font-display text-2xl font-semibold text-[#4A0810]">
                  {pkg.label} · {pkg.pax} Pax
                </h3>
                <p className="mt-1 text-xs italic text-[#6E5445]">{pkg.tagline}</p>

                <p className="mt-4 font-display text-4xl font-semibold text-[#73121E] tabular-nums">
                  {formatPeso(pkg.price)}
                </p>

                <VintageDivider className="my-4" />

                <ul className="flex-1 space-y-2 text-sm text-[#4F382B]">
                  {pkg.inclusions.map((item) => (
                    <li key={item} className="leading-snug">
                      {item}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onSelectPackage(pkg.id)}
                  aria-pressed={isActive}
                  className={`mt-6 inline-flex w-full items-center justify-center gap-1.5 rounded-full px-5 py-3 text-xs font-semibold tracking-wider uppercase transition-transform hover:scale-[1.01] ${
                    isActive ? 'crimson-button' : 'gold-button'
                  }`}
                >
                  {isActive && <Check className="h-3.5 w-3.5" />}
                  {isActive ? `${pkg.label} Selected` : `Select ${pkg.label}`}
                </button>
              </div>
            );
          })}
        </div>

        {/* Single Unified Combined Counter Strip */}
        <div
          className="gilded-frame relative mt-12 rounded-2xl bg-[#FBF6EB] p-5 sm:p-6"
          aria-live="polite"
        >
          <CornerFlourish className="absolute top-1 left-1 h-8 w-8 opacity-75" />
          <CornerFlourish className="absolute top-1 right-1 h-8 w-8 rotate-90 opacity-75" />
          <CornerFlourish className="absolute bottom-1 left-1 h-8 w-8 -rotate-90 opacity-75" />
          <CornerFlourish className="absolute right-1 bottom-1 h-8 w-8 rotate-180 opacity-75" />
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D9AF52]/35 pb-4">
            <div>
              <p className="text-xs font-medium tracking-wider text-[#A97A1F] uppercase">
                Active Plan · {activePackage.label} ({activePackage.pax} Pax · {formatPeso(activePackage.price)})
              </p>
              <p
                data-testid="combined-main-counter"
                className="mt-1 font-display text-xl font-semibold text-[#4A0810] tabular-nums"
              >
                Main Courses (All Viands Combined):{' '}
                <span className={mainFull ? 'text-[#73121E]' : 'text-[#A97A1F]'}>
                  {counts.main} / {activePackage.limits.main}
                </span>
              </p>
              <p className="text-xs text-[#6E5445]">
                Shared across Beef, Pork, Chicken, Seafood &amp; Vegetables combined + Unlimited Steamed White Rice
              </p>
            </div>

            <div className="flex items-center gap-2">
              {selectedDishIds.length > 0 && (
                <button
                  type="button"
                  onClick={onClearMenu}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D9AF52]/70 bg-[#FBF6EB] px-4 py-2 text-xs font-medium text-[#73121E] hover:bg-[#F4EAD3]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Clear Choices
                </button>
              )}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 text-xs sm:grid-cols-3 lg:grid-cols-6">
            <div className="rounded-lg border border-[#D9AF52]/35 bg-[#F4EAD3]/65 px-3 py-2">
              <span className="text-[#6E5445]">Pasta</span>
              <p className="font-display text-base font-semibold text-[#4A0810] tabular-nums">
                {counts.pasta} / {activePackage.limits.pasta}
              </p>
            </div>
            <div className="rounded-lg border border-[#D9AF52]/35 bg-[#F4EAD3]/65 px-3 py-2">
              <span className="text-[#6E5445]">Soup</span>
              <p className="font-display text-base font-semibold text-[#4A0810] tabular-nums">
                {counts.soup} / {activePackage.limits.soup}
              </p>
            </div>
            <div className="rounded-lg border border-[#D9AF52]/35 bg-[#F4EAD3]/65 px-3 py-2">
              <span className="text-[#6E5445]">Finger Food</span>
              <p className="font-display text-base font-semibold text-[#4A0810] tabular-nums">
                {activePackage.limits.fingerFood === 0
                  ? '— (B/C only)'
                  : `${counts.fingerFood} / ${activePackage.limits.fingerFood}`}
              </p>
            </div>
            <div className="rounded-lg border border-[#D9AF52]/35 bg-[#F4EAD3]/65 px-3 py-2">
              <span className="text-[#6E5445]">Dessert</span>
              <p className="font-display text-base font-semibold text-[#4A0810] tabular-nums">
                {counts.dessert} / {activePackage.limits.dessert}
              </p>
            </div>
            <div className="rounded-lg border border-[#D9AF52]/35 bg-[#F4EAD3]/65 px-3 py-2">
              <span className="text-[#6E5445]">Drinks</span>
              <p className="font-display text-base font-semibold text-[#4A0810] tabular-nums">
                {counts.drink} / {activePackage.limits.drink}
              </p>
            </div>
            <div className="rounded-lg border border-[#D9AF52]/35 bg-[#F4EAD3]/65 px-3 py-2">
              <span className="text-[#6E5445]">Sides</span>
              <p className="font-display text-base font-semibold text-[#4A0810] tabular-nums">
                {counts.side} / {activePackage.limits.side}
              </p>
            </div>
          </div>

          {limitNotice && (
            <div
              role="alert"
              className="mt-4 flex items-center gap-2 rounded-lg border border-[#73121E]/45 bg-[#73121E]/8 px-4 py-2.5 text-xs font-medium text-[#4A0810]"
            >
              <AlertCircle className="h-4 w-4 shrink-0 text-[#73121E]" />
              <span>{limitNotice}</span>
            </div>
          )}
        </div>

        {/* Intricate Lace Band above Category Tabs */}
        <LaceDividerBand className="mt-10 w-full" />

        {/* Category Filter Tabs */}
        <div
          id="menu-tabs-bar"
          className="mt-4 flex items-center gap-2 overflow-x-auto pb-2 lg:flex-wrap lg:justify-center"
          role="tablist"
          aria-label="Menu categories"
        >
          {MENU_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            const selectedInTab = MENU_DISHES.filter(
              (d) => d.category === tab.id && selectedDishIds.includes(d.id)
            ).length;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'crimson-button'
                    : 'border border-[#D9AF52]/65 bg-[#FBF6EB] text-[#3B261C] hover:border-[#73121E] hover:text-[#73121E]'
                }`}
              >
                {tab.label}
                {selectedInTab > 0 ? ` (${selectedInTab})` : ''}
              </button>
            );
          })}
        </div>

        {/* Seamless Floating Round-Plate Spotlight Carousels */}
        {activeTab !== 'appetizers' ? (
          <RoundPlateSpotlight
            key={activeTab}
            dishes={tabDishes}
            selectedDishIds={selectedDishIds}
            getDisabledReason={getDisabledReason}
            onToggleDish={onToggleDish}
            onInspectDish={onInspectDish}
            subtitle={
              MENU_TABS.find((t) => t.id === activeTab)?.isMain
                ? `${tabDishes.length} dishes · Shares your combined main course total (${counts.main}/${activePackage.limits.main})`
                : `${tabDishes.length} selections in ${MENU_TABS.find((t) => t.id === activeTab)?.label}`
            }
          />
        ) : (
          <div className="mt-4 space-y-12">
            <RoundPlateSpotlight
              key="appetizers-soup"
              dishes={soupDishes}
              selectedDishIds={selectedDishIds}
              getDisabledReason={getDisabledReason}
              onToggleDish={onToggleDish}
              onInspectDish={onInspectDish}
              heading="Soups"
              subtitle={`Choose ${activePackage.limits.soup} soup (${counts.soup} / ${activePackage.limits.soup} selected)`}
            />
            <VintageDivider className="mx-auto max-w-md" />
            <RoundPlateSpotlight
              key="appetizers-fingerfood"
              dishes={fingerFoodDishes}
              selectedDishIds={selectedDishIds}
              getDisabledReason={getDisabledReason}
              onToggleDish={onToggleDish}
              onInspectDish={onInspectDish}
              heading="Canapés & Bite-Sized Finger Foods"
              subtitle={
                activePackage.limits.fingerFood === 0
                  ? 'Included in Package B & Package C'
                  : `Choose ${activePackage.limits.fingerFood} finger food (${counts.fingerFood} / ${activePackage.limits.fingerFood} selected)`
              }
            />
          </div>
        )}

        {/* Current Selection Action Bar */}
        <div className="gilded-frame mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl bg-[#FBF6EB] px-6 py-4 sm:flex-row">
          <div className="text-center sm:text-left">
            <p className="font-display text-lg font-semibold text-[#4A0810] tabular-nums">
              {activePackage.label} ({activePackage.pax} Pax) · Estimated Total: {formatPeso(totalAmount)}
            </p>
            <p className="text-xs text-[#6E5445] tabular-nums">
              {selectedDishIds.length} dishes chosen · Combined Mains {counts.main}/{activePackage.limits.main} · Rice Unlimited
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {onOpenQuote && (
              <button
                type="button"
                onClick={onOpenQuote}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A25B] bg-[#FBF6EB] px-5 py-3 text-xs font-semibold tracking-wider text-[#4A0810] uppercase whitespace-nowrap transition-colors hover:bg-[#F4EAD3]"
              >
                <Printer className="h-3.5 w-3.5" />
                Print Quote
              </button>
            )}
            <button
              type="button"
              onClick={onProceedToBooking}
              className="crimson-button rounded-full px-6 py-3 text-xs font-semibold tracking-wider uppercase whitespace-nowrap"
            >
              Proceed to Setup &amp; Booking
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
