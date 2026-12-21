import React, { useEffect, useMemo, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Lock,
  Minus,
  Plus,
  Printer,
  X,
} from 'lucide-react';
import {
  ALLERGEN_OPTIONS,
  EVENT_TYPE_OPTIONS,
  MENU_DISHES,
  TASTING_TIME_SLOTS,
} from '../data/menuData';
import {
  ALL_COLOR_SHADES,
  CENTERPIECE_OPTIONS,
} from '../data/stylingData';
import {
  CheckoutFormData,
  PackageId,
  SavedBookingRecord,
  StylingConfig,
  TastingScheduleData,
} from '../types/catering';
import {
  PACKAGES,
  calculatePriceBreakdown,
  countSelectionsByBucket,
  formatIsoDate,
  formatPeso,
  generateBookingReference,
  getCalendarDays,
  getDishById,
  validateCheckoutForm,
  validateTastingForm,
} from '../utils/bookingLogic';
import { CrestSeal, DishPlateIllustration, FloralCornerSwirl } from './OrnateArtwork';

interface BookingModalProps {
  open: boolean;
  packageId: PackageId;
  selectedDishIds: string[];
  styling: StylingConfig;
  savedBookings: SavedBookingRecord[];
  onClose: () => void;
  onSaveBooking: (record: SavedBookingRecord) => void;
  onOpenQuote?: () => void;
}

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const PAYMENT_METHODS: CheckoutFormData['paymentMethod'][] = [
  'Bank Transfer / Check',
  'Credit Card',
  'E-Wallet / GCash',
];

export const BookingModal: React.FC<BookingModalProps> = ({
  open,
  packageId,
  selectedDishIds,
  styling,
  savedBookings,
  onClose,
  onSaveBooking,
  onOpenQuote,
}) => {
  const [step, setStep] = useState<'checkout' | 'tasting' | 'confirmed'>('checkout');
  const [checkout, setCheckout] = useState<CheckoutFormData>({
    fullName: '',
    phone: '',
    email: '',
    eventDate: '',
    eventType: EVENT_TYPE_OPTIONS[0],
    paymentMethod: 'Bank Transfer / Check',
    allergies: [],
    ingredientsToAvoid: '',
  });
  const [checkoutErrors, setCheckoutErrors] = useState<Record<string, string>>({});

  // Tasting scheduler defaults to current month + 1 week from today (2026-12-20 in sandbox or real browser date)
  const initialNow = useMemo(() => new Date(), []);
  const [calYear, setCalYear] = useState(initialNow.getFullYear());
  const [calMonth, setCalMonth] = useState(initialNow.getMonth());
  const [tasting, setTasting] = useState<TastingScheduleData>({
    date: '',
    timeSlot: TASTING_TIME_SLOTS[1],
    selectedDishIds: [],
    guestCount: 4,
  });
  const [tastingErrors, setTastingErrors] = useState<Record<string, string>>({});
  const [confirmedRecord, setConfirmedRecord] = useState<SavedBookingRecord | null>(null);

  const pkg = PACKAGES[packageId];
  const price = useMemo(() => calculatePriceBreakdown(packageId, styling), [packageId, styling]);
  const counts = useMemo(() => countSelectionsByBucket(selectedDishIds), [selectedDishIds]);
  const motifColor = ALL_COLOR_SHADES.find((c) => c.id === styling.motifColorId) ?? ALL_COLOR_SHADES[0];
  const centerpiece = CENTERPIECE_OPTIONS.find((c) => c.id === styling.centerpieceId) ?? CENTERPIECE_OPTIONS[0];

  // Candidate dishes to sample during tasting: selected dishes first, padded with signature classics if fewer than 4
  const tastingCandidates = useMemo(() => {
    const chosen = selectedDishIds
      .map((id) => getDishById(id))
      .filter((d): d is NonNullable<typeof d> => Boolean(d));
    const extras = MENU_DISHES.filter(
      (d) => d.isSignature && !selectedDishIds.includes(d.id)
    );
    return [...chosen, ...extras].slice(0, 8);
  }, [selectedDishIds]);

  useEffect(() => {
    if (open && step === 'tasting' && tasting.selectedDishIds.length === 0) {
      setTasting((prev) => ({
        ...prev,
        selectedDishIds: tastingCandidates.slice(0, 4).map((d) => d.id),
      }));
    }
  }, [open, step, tastingCandidates, tasting.selectedDishIds.length]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const calendarDays = getCalendarDays(calYear, calMonth);

  const toggleAllergy = (item: string) => {
    setCheckout((prev) => ({
      ...prev,
      allergies: prev.allergies.includes(item)
        ? prev.allergies.filter((a) => a !== item)
        : [...prev.allergies, item],
    }));
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateCheckoutForm(checkout);
    setCheckoutErrors(errs);
    if (Object.keys(errs).length > 0) return;

    // Seed up to 4 sample dishes when entering the Food Tasting Scheduler
    const initialSamples = tastingCandidates.slice(0, Math.min(4, tastingCandidates.length)).map((d) => d.id);
    setTasting((prev) => ({
      ...prev,
      selectedDishIds: prev.selectedDishIds.length > 0 ? prev.selectedDishIds : initialSamples,
    }));
    setStep('tasting');
  };

  const toggleSampleDish = (id: string) => {
    setTasting((prev) => {
      if (prev.selectedDishIds.includes(id)) {
        return { ...prev, selectedDishIds: prev.selectedDishIds.filter((x) => x !== id) };
      }
      if (prev.selectedDishIds.length >= 4) {
        return prev;
      }
      return { ...prev, selectedDishIds: [...prev.selectedDishIds, id] };
    });
  };

  const handleTastingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateTastingForm(tasting);
    setTastingErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const record: SavedBookingRecord = {
      referenceCode: generateBookingReference(packageId),
      createdAt: new Date().toISOString(),
      packageId,
      selectedDishIds,
      styling,
      checkout,
      tasting,
      totalAmount: price.totalAmount,
    };
    setConfirmedRecord(record);
    onSaveBooking(record);
    setStep('confirmed');
  };

  const changeMonth = (delta: number) => {
    const nextDate = new Date(calYear, calMonth + delta, 1);
    setCalYear(nextDate.getFullYear());
    setCalMonth(nextDate.getMonth());
  };

  const resetAndClose = () => {
    setStep('checkout');
    setCheckoutErrors({});
    setTastingErrors({});
    onClose();
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#2D070C]/80 p-3 backdrop-blur-[2px] sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={resetAndClose}
    >
      <div
        className="lace-ruffle-modal relative my-4 w-full max-w-5xl overflow-hidden rounded-2xl bg-[#FBF6EB] p-5 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Scalloped Vintage Floral & Gold Scroll Corners */}
        <FloralCornerSwirl position="tl" sizeClass="h-28 w-28 sm:h-40 sm:w-40" opacityClass="opacity-65" />
        <FloralCornerSwirl position="tr" sizeClass="h-28 w-28 sm:h-40 sm:w-40" opacityClass="opacity-65" />
        <FloralCornerSwirl position="bl" sizeClass="h-28 w-28 sm:h-40 sm:w-40" opacityClass="opacity-65" />
        <FloralCornerSwirl position="br" sizeClass="h-28 w-28 sm:h-40 sm:w-40" opacityClass="opacity-65" />

        <div className="relative z-10">
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close booking modal"
          className="absolute top-0 right-0 flex h-9 w-9 items-center justify-center rounded-full border border-[#D9AF52] bg-[#FBF6EB] text-[#4A0810] hover:bg-[#73121E] hover:text-[#FBF6EB]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Modal Header & Step Progress */}
        <div className="mb-6 flex flex-col items-center text-center">
          <CrestSeal size="md" />
          <p className="mt-2 text-[11px] font-semibold tracking-[0.2em] text-[#A97A1F] uppercase">
            {step === 'checkout'
              ? 'Step 1 · Booking Details & Allergy Declaration'
              : step === 'tasting'
                ? 'Step 2 · Post-Booking Food Tasting Scheduler'
                : 'Booking & Tasting Confirmed'}
          </p>
          <h2
            id="booking-modal-title"
            className="mt-1 font-display text-2xl font-semibold text-[#4A0810] sm:text-3xl"
          >
            {step === 'checkout'
              ? 'Client Booking & Details'
              : step === 'tasting'
                ? 'Food Tasting Scheduler'
                : 'Reservation Voucher Confirmed'}
          </h2>
          <p className="mt-1 text-xs text-[#6E5445] tabular-nums">
            {pkg.label} · {styling.guestCount} Guests · Estimated Total: {formatPeso(price.totalAmount)}
          </p>
        </div>

        {/* STEP 1: CHECKOUT FORM */}
        {step === 'checkout' && (
          <form onSubmit={handleCheckoutSubmit} noValidate className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <div>
                <label htmlFor="chk-name" className="block text-xs font-semibold text-[#4A0810]">
                  Full Name *
                </label>
                <input
                  id="chk-name"
                  type="text"
                  value={checkout.fullName}
                  onChange={(e) => setCheckout({ ...checkout, fullName: e.target.value })}
                  placeholder="e.g., Lady Victoria Montgomery"
                  className="mt-1 w-full rounded-lg border border-[#D9AF52] bg-white px-3.5 py-2.5 text-sm text-[#3B261C]"
                />
                {checkoutErrors.fullName && (
                  <p className="mt-1 text-xs text-[#9B1B30]">{checkoutErrors.fullName}</p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="chk-phone" className="block text-xs font-semibold text-[#4A0810]">
                    Contact Number *
                  </label>
                  <input
                    id="chk-phone"
                    type="tel"
                    value={checkout.phone}
                    onChange={(e) => setCheckout({ ...checkout, phone: e.target.value })}
                    placeholder="0987 - 654 - 3210"
                    className="mt-1 w-full rounded-lg border border-[#D9AF52] bg-white px-3.5 py-2.5 text-sm text-[#3B261C] tabular-nums"
                  />
                  {checkoutErrors.phone && (
                    <p className="mt-1 text-xs text-[#9B1B30]">{checkoutErrors.phone}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="chk-email" className="block text-xs font-semibold text-[#4A0810]">
                    Email Address *
                  </label>
                  <input
                    id="chk-email"
                    type="email"
                    value={checkout.email}
                    onChange={(e) => setCheckout({ ...checkout, email: e.target.value })}
                    placeholder="you@example.com"
                    className="mt-1 w-full rounded-lg border border-[#D9AF52] bg-white px-3.5 py-2.5 text-sm text-[#3B261C]"
                  />
                  {checkoutErrors.email && (
                    <p className="mt-1 text-xs text-[#9B1B30]">{checkoutErrors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="chk-date" className="block text-xs font-semibold text-[#4A0810]">
                    Event Date *
                  </label>
                  <input
                    id="chk-date"
                    type="date"
                    value={checkout.eventDate}
                    onChange={(e) => setCheckout({ ...checkout, eventDate: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-[#D9AF52] bg-white px-3.5 py-2.5 text-sm text-[#3B261C] tabular-nums"
                  />
                  {checkoutErrors.eventDate && (
                    <p className="mt-1 text-xs text-[#9B1B30]">{checkoutErrors.eventDate}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="chk-type" className="block text-xs font-semibold text-[#4A0810]">
                    Event Type *
                  </label>
                  <select
                    id="chk-type"
                    value={checkout.eventType}
                    onChange={(e) => setCheckout({ ...checkout, eventType: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-[#D9AF52] bg-white px-3.5 py-2.5 text-sm text-[#3B261C]"
                  >
                    {EVENT_TYPE_OPTIONS.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Payment Method */}
              <div className="border-t border-[#D9AF52]/35 pt-4">
                <fieldset>
                  <legend className="text-xs font-semibold tracking-wider text-[#73121E] uppercase">
                    Mode of Payment *
                  </legend>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {PAYMENT_METHODS.map((method) => (
                    <label
                      key={method}
                      className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-xs transition-colors ${
                        checkout.paymentMethod === method
                          ? 'border-[#73121E] bg-[#F4EAD3] font-semibold text-[#4A0810]'
                          : 'border-[#D9AF52]/45 bg-white text-[#4F382B]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        checked={checkout.paymentMethod === method}
                        onChange={() => setCheckout({ ...checkout, paymentMethod: method })}
                        className="accent-[#73121E]"
                      />
                      <span>
                        {method === 'Bank Transfer / Check'
                          ? 'Bank / Check'
                          : method === 'E-Wallet / GCash'
                            ? 'GCash / E-Wallet'
                            : method}
                      </span>
                    </label>
                  ))}
                </div>
                </fieldset>
              </div>

              {/* Dietary & Allergies */}
              <div className="border-t border-[#D9AF52]/35 pt-4">
                <fieldset>
                  <legend className="text-xs font-semibold tracking-wider text-[#73121E] uppercase">
                    Dietary &amp; Allergen Declaration
                  </legend>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {ALLERGEN_OPTIONS.map((opt) => (
                    <label
                      key={opt}
                      className="flex cursor-pointer items-center gap-2 text-xs text-[#4F382B]"
                    >
                      <input
                        type="checkbox"
                        checked={checkout.allergies.includes(opt)}
                        onChange={() => toggleAllergy(opt)}
                        className="h-4 w-4 accent-[#73121E]"
                      />
                      {opt}
                    </label>
                  ))}
                </div>

                <label htmlFor="chk-avoid" className="mt-3 block text-xs font-semibold text-[#4A0810]">
                  Ingredients to strictly exclude or specific allergy notes
                </label>
                <textarea
                  id="chk-avoid"
                  rows={2}
                  value={checkout.ingredientsToAvoid}
                  onChange={(e) =>
                    setCheckout({ ...checkout, ingredientsToAvoid: e.target.value })
                  }
                  placeholder="e.g., Guest allergy to shrimp and crab; exclude shellfish from appetizers."
                  className="mt-1 w-full rounded-lg border border-[#D9AF52] bg-white px-3.5 py-2 text-sm text-[#3B261C]"
                />
                </fieldset>
              </div>
            </div>

            {/* Right: Summary & Submit */}
            <aside className="flex flex-col justify-between rounded-xl border border-[#D9AF52]/55 bg-[#F4EAD3]/75 p-5 lg:col-span-5">
              <div className="space-y-3 text-xs">
                <h3 className="font-display text-lg font-semibold text-[#4A0810]">
                  Banquet Order Summary
                </h3>
                <div className="space-y-1.5 border-b border-[#D9AF52]/35 pb-3 text-[#4F382B]">
                  <div className="flex justify-between tabular-nums">
                    <span>{pkg.label} ({pkg.pax} pax base)</span>
                    <span className="font-semibold">{formatPeso(price.basePackagePrice)}</span>
                  </div>
                  {price.extraGuests > 0 && (
                    <div className="flex justify-between tabular-nums">
                      <span>+{price.extraGuests} extra guests</span>
                      <span>{formatPeso(price.extraGuestFee)}</span>
                    </div>
                  )}
                  {price.tiffanyChairsFee > 0 && (
                    <div className="flex justify-between tabular-nums">
                      <span>Tiffany chairs ({styling.guestCount})</span>
                      <span>{formatPeso(price.tiffanyChairsFee)}</span>
                    </div>
                  )}
                  {price.centerpieceFee > 0 && (
                    <div className="flex justify-between tabular-nums">
                      <span>{centerpiece.styleTag} centerpiece</span>
                      <span>{formatPeso(price.centerpieceFee)}</span>
                    </div>
                  )}
                  {price.backdropFee > 0 && (
                    <div className="flex justify-between tabular-nums">
                      <span>Backdrop &amp; lighting upgrades</span>
                      <span>{formatPeso(price.backdropFee)}</span>
                    </div>
                  )}
                </div>

                <div className="flex justify-between font-display text-lg font-semibold text-[#73121E] tabular-nums">
                  <span>Estimated Total</span>
                  <span>{formatPeso(price.totalAmount)}</span>
                </div>

                <div className="space-y-1 border-t border-[#D9AF52]/35 pt-3 text-[#4F382B]">
                  <p>
                    <span className="font-semibold">Menu:</span>{' '}
                    Mains {counts.main}/{pkg.limits.main} · Pasta {counts.pasta}/{pkg.limits.pasta} · Soup {counts.soup}/{pkg.limits.soup}
                    {pkg.limits.fingerFood > 0 ? ` · Finger Food ${counts.fingerFood}/${pkg.limits.fingerFood}` : ''}
                    {' '}· Dessert {counts.dessert}/{pkg.limits.dessert} · Drinks {counts.drink}/{pkg.limits.drink} · Sides {counts.side}/{pkg.limits.side}
                  </p>
                  <p className="flex items-center gap-1.5">
                    <span className="font-semibold">Motif:</span>
                    <span
                      className="inline-block h-3 w-3 rounded-full border border-black/20"
                      style={{ backgroundColor: motifColor.hex }}
                    />
                    {motifColor.name}
                  </p>
                  <p>
                    <span className="font-semibold">Centerpiece:</span> {centerpiece.name}
                  </p>
                  {styling.customBackdropText.trim() && (
                    <p>
                      <span className="font-semibold">Backdrop Text:</span> “{styling.customBackdropText.trim()}”
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-6 space-y-2">
                <button
                  type="submit"
                  className="crimson-button inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold tracking-wider uppercase whitespace-nowrap"
                >
                  <Lock className="h-3.5 w-3.5 shrink-0" />
                  Book &amp; Schedule Tasting
                </button>
                <p className="text-center text-[11px] text-[#6E5445]">
                  Opens our complimentary Food Tasting date &amp; time scheduler next.
                </p>
              </div>
            </aside>
          </form>
        )}

        {/* STEP 2: FOOD TASTING SCHEDULER */}
        {step === 'tasting' && (
          <form onSubmit={handleTastingSubmit} noValidate className="space-y-6">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Calendar Picker */}
              <div className="rounded-xl border border-[#D9AF52]/60 bg-[#F4EAD3]/65 p-4 lg:col-span-6">
                <div className="mb-3 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => changeMonth(-1)}
                    aria-label="Previous month"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D9AF52] bg-[#FBF6EB] text-[#4A0810] hover:bg-[#73121E] hover:text-[#FBF6EB]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <p className="font-display text-base font-semibold text-[#4A0810]">
                    {MONTH_NAMES[calMonth]} {calYear}
                  </p>
                  <button
                    type="button"
                    onClick={() => changeMonth(1)}
                    aria-label="Next month"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D9AF52] bg-[#FBF6EB] text-[#4A0810] hover:bg-[#73121E] hover:text-[#FBF6EB]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-[#A97A1F]">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
                    <div key={d} className="py-1">
                      {d}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-1 text-center">
                  {calendarDays.map((day, idx) => {
                    if (!day) return <div key={`empty-${idx}`} />;
                    const iso = formatIsoDate(calYear, calMonth, day);
                    const picked = tasting.date === iso;
                    return (
                      <button
                        key={iso}
                        type="button"
                        onClick={() => setTasting({ ...tasting, date: iso })}
                        aria-label={`Select tasting date ${MONTH_NAMES[calMonth]} ${day}, ${calYear}`}
                        aria-pressed={picked}
                        className={`h-9 rounded-full text-xs font-medium tabular-nums transition-colors ${
                          picked
                            ? 'crimson-button'
                            : 'text-[#3B261C] hover:bg-[#F7E5A8]/60'
                        }`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>
                {tastingErrors.date && (
                  <p className="mt-2 text-xs text-[#9B1B30]">{tastingErrors.date}</p>
                )}

                {/* Time Slots */}
                <div className="mt-4 border-t border-[#D9AF52]/35 pt-4">
                  <fieldset>
                    <legend className="text-xs font-semibold text-[#73121E]">
                      Preferred Tasting Time *
                    </legend>
                    <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                      {TASTING_TIME_SLOTS.map((slot) => (
                        <label
                          key={slot}
                          className={`flex cursor-pointer items-center justify-center rounded-lg border px-2.5 py-2 text-center text-[11px] font-medium ${
                            tasting.timeSlot === slot
                              ? 'border-[#73121E] bg-[#73121E] text-[#FBF6EB]'
                              : 'border-[#D9AF52]/60 bg-[#FBF6EB] text-[#3B261C]'
                          }`}
                        >
                          <input
                            type="radio"
                            name="tastingTime"
                            checked={tasting.timeSlot === slot}
                            onChange={() => setTasting({ ...tasting, timeSlot: slot })}
                            className="sr-only"
                          />
                          {slot}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                </div>
              </div>

              {/* Dishes to Sample & Tasting Party Size */}
              <div className="space-y-4 lg:col-span-6">
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#4A0810]">
                    Select Dishes to Sample ({tasting.selectedDishIds.length} / 4)
                  </h3>
                  <p className="text-xs text-[#6E5445]">
                    Choose up to 4 dishes for our chefs to prepare fresh for your private tasting.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {tastingCandidates.map((dish) => {
                    const picked = tasting.selectedDishIds.includes(dish.id);
                    return (
                      <button
                        key={dish.id}
                        type="button"
                        onClick={() => toggleSampleDish(dish.id)}
                        aria-pressed={picked}
                        className={`flex flex-col overflow-hidden rounded-xl border p-1.5 text-center transition-all ${
                          picked
                            ? 'border-2 border-[#73121E] bg-[#F4EAD3]'
                            : 'border-[#D9AF52]/50 bg-white opacity-85 hover:opacity-100'
                        }`}
                      >
                        <div className="aspect-[4/3] w-full overflow-hidden rounded-lg">
                          <DishPlateIllustration dish={dish} slideIndex={0} />
                        </div>
                        <span className="mt-1.5 line-clamp-1 text-[11px] font-semibold text-[#4A0810]">
                          {dish.name}
                        </span>
                        <span className="text-[10px] text-[#73121E]">
                          {picked ? '✓ Selected' : 'Tap to sample'}
                        </span>
                      </button>
                    );
                  })}
                </div>
                {tastingErrors.selectedDishIds && (
                  <p className="text-xs text-[#9B1B30]">{tastingErrors.selectedDishIds}</p>
                )}

                {/* Tasting Guest Count */}
                <div className="flex items-center justify-between rounded-xl border border-[#D9AF52]/50 bg-[#F4EAD3]/65 px-4 py-3">
                  <div>
                    <p className="text-xs font-semibold text-[#4A0810]">Tasting Party Size</p>
                    <p className="text-[11px] text-[#6E5445]">Complimentary for up to 4 guests</p>
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#D9AF52] bg-[#FBF6EB] p-1">
                    <button
                      type="button"
                      onClick={() =>
                        setTasting((p) => ({ ...p, guestCount: Math.max(1, p.guestCount - 1) }))
                      }
                      aria-label="Decrease tasting guests"
                      className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-[#F4EAD3]"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-16 text-center text-xs font-semibold text-[#4A0810] tabular-nums">
                      {tasting.guestCount} {tasting.guestCount === 1 ? 'Guest' : 'Guests'}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setTasting((p) => ({ ...p, guestCount: Math.min(4, p.guestCount + 1) }))
                      }
                      aria-label="Increase tasting guests"
                      className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-[#F4EAD3]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#D9AF52]/40 pt-4">
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="rounded-full border border-[#D9AF52] px-5 py-2.5 text-xs font-semibold text-[#4A0810] hover:bg-[#F4EAD3]"
              >
                Back to Details
              </button>
              <button
                type="submit"
                className="gold-button inline-flex items-center gap-2 rounded-full px-7 py-3 text-xs font-semibold tracking-wider uppercase"
              >
                <Calendar className="h-4 w-4" />
                Confirm Tasting Appointment
              </button>
            </div>
          </form>
        )}

        {/* STEP 3: CONFIRMED VOUCHER */}
        {step === 'confirmed' && confirmedRecord && (
          <div className="space-y-5 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#14493C]/12 text-[#14493C]">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <p className="text-sm text-[#4F382B]">
              Thank you, <span className="font-semibold text-[#4A0810]">{confirmedRecord.checkout.fullName}</span>.
              Your reservation and complimentary tasting appointment have been saved.
            </p>

            <div className="mx-auto max-w-xl rounded-xl border border-[#D9AF52] bg-[#F4EAD3]/80 p-5 text-left text-xs text-[#3B261C]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D9AF52]/40 pb-3">
                <span className="font-semibold text-[#73121E]">Reference Number</span>
                <span className="font-display text-base font-semibold text-[#4A0810] tabular-nums">
                  {confirmedRecord.referenceCode}
                </span>
              </div>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                <p><strong>Package:</strong> {PACKAGES[confirmedRecord.packageId].label} ({confirmedRecord.styling.guestCount} pax)</p>
                <p className="tabular-nums"><strong>Total Estimate:</strong> {formatPeso(confirmedRecord.totalAmount)}</p>
                <p><strong>Event Date:</strong> {confirmedRecord.checkout.eventDate}</p>
                <p><strong>Event Type:</strong> {confirmedRecord.checkout.eventType}</p>
                <p><strong>Payment Mode:</strong> {confirmedRecord.checkout.paymentMethod}</p>
                <p><strong>Tasting Date:</strong> {confirmedRecord.tasting.date}</p>
                <p><strong>Tasting Time:</strong> {confirmedRecord.tasting.timeSlot}</p>
                <p><strong>Tasting Guests:</strong> {confirmedRecord.tasting.guestCount}</p>
              </div>
              {confirmedRecord.checkout.allergies.length > 0 && (
                <p className="mt-2 border-t border-[#D9AF52]/30 pt-2">
                  <strong>Allergies Noted:</strong> {confirmedRecord.checkout.allergies.join(', ')}
                </p>
              )}
              {confirmedRecord.checkout.ingredientsToAvoid.trim() && (
                <p className="mt-1">
                  <strong>Excluded Ingredients:</strong> {confirmedRecord.checkout.ingredientsToAvoid}
                </p>
              )}
              <p className="mt-2 border-t border-[#D9AF52]/30 pt-2">
                <strong>Sample Dishes:</strong>{' '}
                {confirmedRecord.tasting.selectedDishIds
                  .map((id) => getDishById(id)?.name)
                  .filter(Boolean)
                  .join(', ')}
              </p>
            </div>

            {savedBookings.length > 1 && (
              <p className="text-xs text-[#6E5445] tabular-nums">
                You have {savedBookings.length} saved reservations stored locally on this device.
              </p>
            )}

            <div className="flex flex-wrap items-center justify-center gap-3">
              {onOpenQuote && (
                <button
                  type="button"
                  onClick={() => {
                    resetAndClose();
                    onOpenQuote();
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A25B] bg-[#FBF6EB] px-6 py-3 text-xs font-semibold tracking-wider text-[#4A0810] uppercase hover:bg-[#F4EAD3]"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Print Quote &amp; Menu
                </button>
              )}
              <button
                type="button"
                onClick={resetAndClose}
                className="crimson-button rounded-full px-8 py-3 text-xs font-semibold tracking-wider uppercase"
              >
                Return to Cuisine Stellaire
              </button>
            </div>
          </div>
        )}
        </div>
      </div>
    </div>
  );
};
